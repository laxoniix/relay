// One private deployment per channel. Only the Worker holds the remote bot token.
import { timingSafeEqual } from "node:crypto";
async function telegram(env, method, data = {}) {
  const response = await fetch(
    "https://api.telegram.org/bot" + env.BOT_TOKEN + "/" + method,
    {
      method: "POST",
      redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000),
    },
  );
  const json = await response.json();
  if (!json.ok) throw Error("Telegram rejected request");
  return json.result;
}
export default {
  async fetch(req, env) {
    const deny = () => new Response("Denied", { status: 403 });
    const auth = req.headers.get("Authorization") || "";
    const expected = "Bearer " + env.ACCESS_KEY;
    if (
      req.method !== "POST" ||
      !(env.ACCESS_KEY?.length >= 32) ||
      Buffer.byteLength(auth) !== Buffer.byteLength(expected) ||
      !timingSafeEqual(Buffer.from(auth), Buffer.from(expected))
    )
      return deny();
    const path = new URL(req.url).pathname;
    try {
      if (path === "/verify") {
        const bot = await telegram(env, "getMe");
        const member = await telegram(env, "getChatMember", {
          chat_id: env.CHANNEL_ID,
          user_id: bot.id,
        });
        if (!member.can_post_messages) return deny();
        return Response.json({ ok: true, bot: bot.id, chat: env.CHANNEL_ID });
      }
      if (path === "/status") {
        const { results } = await env.DB.prepare(
          "SELECT id,due,state FROM jobs ORDER BY due DESC LIMIT 1000",
        ).all();
        return Response.json({ ok: true, jobs: results });
      }
      const j = await req.json();
      if (!/^[0-9a-f-]{36}$/.test(j.id)) return deny();
      if (
        path === "/schedule" &&
        String(j.chat) === env.CHANNEL_ID &&
        typeof j.body === "string" &&
        j.body.trim() &&
        j.body.length <= 4096 &&
        Number.isSafeInteger(j.when) &&
        j.when > Date.now() &&
        ["once", "day", "week"].includes(j.repeat)
      ) {
        await env.DB.prepare(
          "INSERT INTO jobs (id,body,due,period,state) VALUES (?,?,?,?,'waiting')",
        )
          .bind(j.id, j.body, j.when, j.repeat)
          .run();
      } else if (path === "/cancel") {
        const { meta } = await env.DB.prepare(
          "DELETE FROM jobs WHERE id=? AND state='waiting'",
        )
          .bind(j.id)
          .run();
        if (!meta.changes) return deny();
      } else return deny();
      return Response.json({ ok: true });
    } catch {
      return new Response("Check configuration", { status: 400 });
    }
  },
  async scheduled(event, env) {
    const { results } = await env.DB.prepare(
      "SELECT * FROM jobs WHERE state='waiting' AND due<=? ORDER BY due LIMIT 8",
    )
      .bind(Date.now())
      .all();
    for (const j of results) {
      const { meta } = await env.DB.prepare(
        "UPDATE jobs SET state='sending' WHERE id=? AND state='waiting' AND due=?",
      )
        .bind(j.id, j.due)
        .run();
      if (!meta.changes) continue;
      let state = "failed",
        due = j.due;
      try {
        await telegram(env, "sendMessage", {
          chat_id: env.CHANNEL_ID,
          text: j.body,
        });
        state = "sent";
        if (j.period !== "once") {
          const ms = (j.period === "day" ? 1 : 7) * 86400000;
          due += (1 + Math.floor((Date.now() - due) / ms)) * ms;
          state = "waiting";
        }
      } catch {
        /* Never retry an ambiguous delivery automatically. */
      }
      await env.DB.prepare(
        "UPDATE jobs SET state=?,due=?,body=CASE WHEN ?='sent' THEN '' ELSE body END WHERE id=?",
      )
        .bind(state, due, state, j.id)
        .run();
    }
  },
};
