const test = require("node:test"),
  assert = require("node:assert/strict");
const {
  job,
  deliver,
  ingest,
  postingRights,
  newer,
  cloudOrigin,
  telegram,
  releases,
} = require("../app/core.cjs");
test("Only accept newer stable releases", () => {
  for (const v of ["v0.1.0", "v0.0.9", "0.2.0-beta", "bogus"])
    assert.equal(newer(v, "0.1.0"), false);
  assert.equal(newer("v1.10.0", "1.9.9"), true);
});
test("No local delivery without an approved due job", async () => {
  let s = { posts: [] },
    j = job({ when: 100, body: "hello", approval: true }, 0);
  const unexpected = async () => assert.fail();
  await deliver(s, j, unexpected, () => {}, 88);
  assert.equal(j.state, "waiting");
  await deliver(s, j, unexpected, () => {}, 101);
  assert.equal(j.state, "review");
});
test("Daily post runs once after a long sleep and is claimed before delivery", async () => {
  let count = 0,
    s = { posts: [] },
    j = job({ when: 100, body: "hello", repeat: "day" }, 0);
  const now = 7 * 86400000;
  async function send() {
    assert.equal(j.state, "sending");
    count++;
    return { date: 111, message_id: 4 };
  }
  await Promise.all([
    deliver(s, j, send, () => {}, now),
    deliver(s, j, send, () => {}, now),
  ]);
  assert.equal(count, 1);
  assert(j.when > now);
  assert.equal(s.posts[0].id, 4);
});
test("An uncertain send is not retried", async () => {
  let j = job({ when: 100, body: "a" }, 0);
  await deliver(
    { posts: [] },
    j,
    async () => {
      throw Error("network");
    },
    () => {},
    101,
  );
  assert.equal(j.state, "failed");
});
test("Reject unsafe cloud endpoints", () => {
  for (const u of [
    "https://foo.workers.dev/path",
    "https://127.0.0.1",
    "https://relay.demo.workers.dev.evil.test",
    "http://relay.demo.workers.dev",
  ])
    assert.throws(() => cloudOrigin(u));
  assert.equal(
    cloudOrigin("https://relay.example.workers.dev/"),
    "https://relay.example.workers.dev",
  );
});
test("Permissions and updated channel posts", () => {
  const c = { id: -1002, type: "channel", title: "Test" };
  assert.throws(() => postingRights(c, { status: "administrator" }));
  const channel = postingRights(c, {
    status: "administrator",
    can_post_messages: true,
  });
  const b = { id: "bot" },
    s = { channels: [{ ...channel, bot: b.id }], posts: [] },
    m = { date: 100, message_id: 1, chat: c, text: "before" };
  ingest(s, b, [
    { update_id: 1, channel_post: m },
    { update_id: 2, edited_channel_post: { ...m, text: "after" } },
  ]);
  assert.equal(s.posts.length, 1);
  assert.equal(s.posts[0].body, "after");
  assert.equal(b.offset, 3);
});
test("Telegram and GitHub response handling without external requests", async (t) => {
  const token = "123456:" + "x".repeat(32);
  t.mock.method(global, "fetch", async (url, opts) => {
    if (url.includes("github.com"))
      return Response.json({ tag_name: "v0.8.0" });
    assert.equal(opts.redirect, "error");
    return url.endsWith("getMe")
      ? Response.json({ ok: true, result: { is_bot: true } })
      : Response.json({ ok: false }, { status: 403 });
  });
  assert.equal((await telegram(token, "getMe")).is_bot, true);
  await assert.rejects(telegram(token, "sendMessage"), /telegram/);
  assert.equal((await releases("0.1.0")).status, "available");
});
test("Translation parity", () => {
  const vm = require("node:vm"),
    code = require("node:fs").readFileSync("app/locale.js", "utf8");
  const list = vm.runInNewContext(code + ";translations");
  assert(list.length > 100);
  assert(list.every((row) => row.length === 4 && row.every(Boolean)));
});
test("Cloud worker denies incorrect credentials", async () => {
  let { default: worker } = await import("../cloud/worker.mjs");
  let res = await worker.fetch(
    new Request("https://relay.example.workers.dev/status", { method: "POST" }),
    { ACCESS_KEY: "a".repeat(32) },
  );
  assert.equal(res.status, 403);
});
