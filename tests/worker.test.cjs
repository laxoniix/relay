const test = require("node:test"),
  assert = require("node:assert/strict");
const fs = require("node:fs"),
  { DatabaseSync } = require("node:sqlite");
test("Worker verifies its channel and only dispatches claimed jobs once", async (t) => {
  const { default: w } = await import("../cloud/worker.mjs");
  let db = new DatabaseSync(":memory:");
  db.exec(fs.readFileSync("cloud/schema.sql", "utf8"));
  let env = {
    CHANNEL_ID: "-1001",
    ACCESS_KEY: "k".repeat(40),
    BOT_TOKEN: "TEST",
    DB: {
      prepare(sql) {
        let stmt = db.prepare(sql);
        return {
          bind(...p) {
            return {
              run: () => ({ meta: stmt.run(...p) }),
              all: () => ({ results: stmt.all(...p) }),
            };
          },
          all: () => ({ results: stmt.all() }),
        };
      },
    },
  };
  let count = 0;
  t.mock.method(global, "fetch", async (url, opt) => {
    if (url.endsWith("getMe"))
      return Response.json({ ok: true, result: { id: 20 } });
    if (url.endsWith("getChatMember"))
      return Response.json({ ok: true, result: { can_post_messages: true } });
    assert.equal(JSON.parse(opt.body).chat_id, env.CHANNEL_ID);
    count++;
    return Response.json({ ok: true, result: { message_id: 3 } });
  });
  const api = async (path, data = {}) =>
    w.fetch(
      new Request("https://test.example/" + path, {
        method: "POST",
        headers: { Authorization: "Bearer " + env.ACCESS_KEY },
        body: JSON.stringify(data),
      }),
      env,
    );
  assert.equal((await (await api("verify")).json()).bot, 20);
  let j = {
    id: crypto.randomUUID(),
    when: Date.now() + 60000,
    chat: "-1001",
    repeat: "once",
    body: "Scheduled",
  };
  assert.equal((await api("schedule", { ...j, chat: "wrong" })).status, 403);
  assert.equal((await api("schedule", j)).status, 200);
  await w.scheduled({}, env);
  assert.equal(count, 0);
  db.exec("UPDATE jobs SET due=1");
  await Promise.all([w.scheduled({}, env), w.scheduled({}, env)]);
  assert.equal(count, 1);
  assert.equal((await (await api("status")).json()).jobs[0].state, "sent");
  db.close();
});
