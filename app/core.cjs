const { randomUUID } = require("node:crypto");
const repo = "https://github.com/laxoniix/teleforge";
function must(ok, code = "invalid") {
  if (!ok) throw new Error(code);
}
function newer(tag, installed) {
  const parts = (v) =>
    /^v?\d+\.\d+\.\d+$/.test(v)
      ? v.replace(/^v/, "").split(".").map(Number)
      : null;
  let a = parts(tag),
    b = parts(installed);
  if (!a || !b) return false;
  for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
  return false;
}
async function request(url, options = {}) {
  let response;
  try {
    response = await fetch(url, {
      redirect: "error",
      signal: AbortSignal.timeout(18000),
      ...options,
    });
  } catch {
    throw Error("network");
  }
  let data = await response.json().catch(() => ({}));
  return { status: response.status, data };
}
async function telegram(token, method, params = {}) {
  must(/^\d{5,16}:[\w-]{25,100}$/.test(token), "token");
  let { status, data } = await request(
    "https://api.telegram.org/bot" + token + "/" + method,
    {
      method: "POST",
      ...(params instanceof FormData
        ? { body: params, signal: AbortSignal.timeout(180000) }
        : {
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(params),
          }),
    },
  );
  must(
    data.ok,
    status === 401
      ? "token"
      : status === 409
        ? "conflict"
        : status === 429
          ? "limited"
          : status >= 500
            ? "network"
            : "telegram",
  );
  return data.result;
}
async function releases(version) {
  let { status, data } = await request(
    "https://api.github.com/repos/laxoniix/teleforge/releases/latest",
    {
      headers: {
        "User-Agent": "Teleforge-Desktop/" + version,
        Accept: "application/vnd.github+json",
      },
    },
  );
  if (status === 404) return { status: "noRelease", at: Date.now() };
  must(status === 200 && /^v?\d+\.\d+\.\d+$/.test(data.tag_name), "network");
  return {
    status: newer(data.tag_name, version) ? "available" : "current",
    tag: data.tag_name,
    at: Date.now(),
  };
}
function job(input, now = Date.now()) {
  const { body, when, repeat = "once", approval = false } = input;
  must(
    typeof body === "string" &&
      (input.media?.length
        ? body.length <= 1024
        : body.trim() && body.length <= 4096),
  );
  must(
    Number.isSafeInteger(when) &&
      when >= now - 60000 &&
      when <= now + 366 * 86400000,
  );
  must(["once", "day", "week"].includes(repeat));
  return {
    id: randomUUID(),
    body,
    when,
    repeat,
    approval: !!approval,
    state: "waiting",
  };
}
function advance(j, now) {
  if (j.repeat === "once") {
    j.state = "sent";
    return;
  }
  const d = new Date(j.when);
  do {
    d.setDate(d.getDate() + (j.repeat === "week" ? 7 : 1));
  } while (+d <= now);
  j.when = +d;
  j.state = "waiting";
}
function cloudOrigin(str) {
  let u;
  try {
    u = new URL(str);
  } catch {
    throw Error("invalid");
  }
  must(
    u.protocol === "https:" &&
      /^[a-z\d-]+\.[a-z\d-]+\.workers\.dev$/.test(u.hostname) &&
      !u.port &&
      !u.username &&
      !u.password &&
      u.pathname === "/" &&
      !u.search &&
      !u.hash,
  );
  return u.origin;
}
function postingRights(user, member) {
  must(
    user.type === "channel" &&
      member.status === "administrator" &&
      member.can_post_messages,
    "permissions",
  );
  return {
    id: String(user.id),
    title: user.title,
    handle: user.username ? "@" + user.username : String(user.id),
    edit: !!member.can_edit_messages,
    del: !!member.can_delete_messages,
  };
}
function ingest(state, bot, updates) {
  for (let u of updates) {
    let m = u.channel_post || u.edited_channel_post || u.message;
    if (m?.chat && ["private", "channel"].includes(m.chat.type)) {
      let chat = String(m.chat.id);
      if (
        m.chat.type === "private" ||
        state.channels.some((c) => c.id === chat && c.bot === bot.id)
      ) {
        let post = {
          id: m.message_id,
          bot: bot.id,
          chat,
          body: m.text || m.caption || "[…] ",
          at: m.date * 1000,
          private: m.chat.type === "private",
          name: m.chat.first_name || m.chat.title || chat,
        };
        let old = state.posts.find(
          (x) => x.id === post.id && x.chat === chat && x.bot === bot.id,
        );
        const kind = ["photo", "video", "animation", "document", "audio"].find(
          (k) => m[k],
        );
        if (kind)
          post.media = old?.media || {
            type: kind,
            name: m[k].file_name || kind,
          };
        if (old) Object.assign(old, post);
        else state.posts.unshift(post);
      }
    }
    bot.offset = Math.max(bot.offset || 0, u.update_id + 1);
  }
  state.posts.sort((a, b) => b.at - a.at);
  state.posts.length = Math.min(1500, state.posts.length);
}
async function deliver(s, j, send, persist, now = Date.now()) {
  if (j.state !== "waiting" || j.when > now) return;
  if (j.approval) {
    j.state = "review";
    persist();
    return;
  }
  j.state = "sending";
  persist();
  try {
    const response = await send(j);
    for (const [i, m] of [response].flat().entries()) {
      s.posts.unshift({
        id: m.message_id,
        bot: j.bot,
        chat: j.chat,
        body: i ? "" : j.body,
        media: j.media?.[i],
        at: m.date * 1000,
        out: true,
        private: !!j.private,
      });
    }
    s.posts = s.posts.slice(0, 1500);
    advance(j, now);
  } catch (err) {
    j.state = "failed";
    j.error = err.message;
  }
  persist();
}
function channelId(input) {
  const raw = String(input).trim();
  if (/^(@[a-zA-Z0-9_]{4,}|-100\d+)$/.test(raw)) return raw;
  const match =
    /^(?:https?:\/\/)?(?:www\.)?t\.me\/(?:c\/(\d+)\/\d+(?:\/\d+)?|(?:s\/)?([A-Za-z0-9_]{4,})(?:\/\d+)?)(?:\/)?(?:[?#].*)?$/i.exec(
      raw,
    );
  must(
    match &&
      !["joinchat", "share", "proxy", "login", "addstickers"].includes(
        match[2]?.toLowerCase(),
      ),
  );
  return match[1] ? String(-1000000000000n - BigInt(match[1])) : "@" + match[2];
}
module.exports = {
  channelId,
  must,
  repo,
  telegram,
  releases,
  newer,
  job,
  advance,
  cloudOrigin,
  postingRights,
  ingest,
  deliver,
  request,
};
