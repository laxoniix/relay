const test = require("node:test"),
  assert = require("node:assert/strict"),
  fs = require("node:fs"),
  vm = require("node:vm");
const { channelId } = require("../app/core.cjs");
const ctx = vm.createContext({ document: { addEventListener() {} } });
vm.runInContext(fs.readFileSync("app/inbox.js", "utf8"), ctx);
test("conversations combine sent and received messages but never cross bot accounts", () => {
  const posts = [
    {
      id: 8,
      bot: "a",
      chat: "65",
      private: true,
      at: 1,
      body: "hello",
      name: "Ren",
    },
    {
      id: 9,
      bot: "a",
      chat: "65",
      private: true,
      at: 3,
      out: true,
      body: "Hi",
    },
    {
      id: 10,
      bot: "b",
      chat: "65",
      private: true,
      at: 2,
      body: "help",
      name: "Ren",
    },
    { id: 11, bot: "b", chat: "-112", at: 7, body: "public" },
  ];
  const groups = ctx.chats(posts, [{ id: "a" }, { id: "b" }], { "a:65": 8 });
  assert.equal(groups.length, 2);
  assert.equal(groups[0].name, "Ren");
  assert.equal(groups[0].messages.length, 2);
  assert.equal(groups[0].contact.id, 8);
  assert.equal(groups[0].last.body, "Hi");
  assert.equal(groups[0].unread, 0);
  assert.equal(groups[1].unread, 1);
});
test("post links resolve to the channel, not the message or topic", () => {
  assert.equal(
    channelId("https://t.me/c/1234567890/121/33?single"),
    "-1001234567890",
  );
  assert.equal(channelId("t.me/c/12345678/12"), "-1000012345678");
  assert.equal(channelId("https://t.me/news_desk/423"), "@news_desk");
  assert.equal(channelId("https://t.me/s/news_desk/88"), "@news_desk");
  assert.equal(channelId("@news_desk"), "@news_desk");
  assert.equal(channelId("-1001234567890"), "-1001234567890");
  for (let link of [
    "https://example.org/name/45",
    "https://t.me/+secret",
    "t.me/joinchat/token",
    "https://t.me/c/12",
  ])
    assert.throws(() => channelId(link));
});

test("a newly opened chat clears its badge in the current render and on reload", () => {
  const local = { seen: {} };
  ctx.ui = local;
  ctx.save = () => {};
  const thread = { key: "1:11", contact: { id: 23 }, unread: 2 };
  ctx.markChat(thread);
  assert.equal(thread.unread, 0);
  assert.equal(local.seen["1:11"], 23);
  const rerender = ctx.chats(
    [{ id: 23, bot: "1", chat: "11", private: true }],
    [],
    local.seen,
  );
  assert.equal(rerender[0].unread, 0);
});
