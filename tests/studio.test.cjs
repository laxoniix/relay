const test = require("node:test"),
  assert = require("node:assert/strict");
const {
  normalize,
  parsePlan,
  poll,
  prepare,
  enqueue,
  evaluate,
  incoming,
  nextDaily,
  transform,
} = require("../app/flows.cjs");
const { parseFeed, publicFeed } = require("../app/sources.cjs");
const { capture, creation, obtain } = require("../app/managed.cjs");
const { library, validate } = require("../app/media.cjs");
const { telegram, deliver } = require("../app/core.cjs");
const fs = require("node:fs"),
  os = require("node:os"),
  path = require("node:path");
const base = {
  id: "flow",
  title: "News",
  kind: "rss",
  target: "-10042",
  bot: "123",
  source: "https://example.com/feed.xml",
  message: "{body} {link}",
  minutes: 15,
  on: true,
  next: 0,
  baseline: {},
  tasks: [],
  include: "",
  exclude: "",
  delivery: "publish",
  dedupe: true,
};
const flow = (overrides) => ({ ...base, baseline: {}, ...overrides });
test("AI cannot change the account, channel or provider", () => {
  const old = flow({ provider: "codex" });
  const plan = parsePlan(
    JSON.stringify({
      ...old,
      target: "-1009",
      bot: "900",
      provider: "gemini",
      tasks: ["unknown", "translate", "translate"],
    }),
    old,
  );
  assert.equal(plan.bot, "123");
  assert.equal(plan.target, base.target);
  assert.equal(plan.provider, "codex");
  assert.deepEqual(plan.tasks, ["translate"]);
  assert.throws(() => parsePlan("not a workflow", old));
});
test("RSS and Atom parsing, filtering and branch matching", () => {
  const [item] = parseFeed(
    "<rss><channel><item><title>AI news</title><link>https://example.org</link><description><![CDATA[<b>Text</b>]]></description></item></channel></rss>",
  );
  assert.equal(item.body, "Text");
  const [atom] = parseFeed(
    '<feed><entry><title>Article</title><link href="https://example.org/a"/></entry></feed>',
  );
  assert.equal(atom.link, "https://example.org/a");
  assert.equal(evaluate(flow({ include: "sports" }), item).skip, "filtered");
  assert.equal(
    evaluate(flow({ branch: "news", alternate: "draft" }), item).delivery,
    "draft",
  );
  assert.throws(() => parseFeed("<!DOCTYPE rss><rss/>"));
  for (let url of [
    "http://example.org",
    "https://localhost",
    "https://127.0.0.1",
    "https://x:y@example.com",
  ])
    assert.throws(() => publicFeed(url));
});
test("First sync stages just one item. Delayed feed recheck skips withdrawn items", async () => {
  const s = { jobs: [] },
    r = flow({ delay: 1 });
  s.flows = [r];
  const data = [
    { key: "1", title: "today", body: "hello" },
    { key: "2", title: "older" },
  ];
  await poll(s, r, async () => data);
  assert.equal(s.jobs.length, 1);
  assert.equal(s.jobs[0].delivery, "review");
  r.next = 0;
  await poll(s, r, async () => data);
  assert.equal(s.jobs.length, 1);
  s.jobs[0].when = 0;
  await prepare(s, s.jobs[0], null, async () => []);
  assert.equal(s.jobs[0].state, "withdrawn");
});
test("Quota failures hold unfinished posts, leaving fixed replies runnable", async () => {
  const r = flow({ tasks: ["translate"], language: "Turkish" }),
    s = { flows: [r], jobs: [] };
  enqueue(s, r, { body: "Hello" });
  await prepare(s, s.jobs[0], async () => {
    throw Error("limited");
  });
  assert.equal(s.jobs[0].state, "held");
  assert.equal(s.jobs[0].error, "limited");
  r.tasks = [];
  enqueue(s, r, { body: "Hello again" });
  await prepare(s, s.jobs[0], null);
  assert.equal(s.jobs[0].state, "waiting");
});
test("Tasks can be combined, reordered and deduplicated", async () => {
  const r = flow({ tasks: ["summarize", "translate"], combine: true }),
    event = { title: "story", link: "url" };
  let n = 0;
  assert.equal(
    await transform(r, event, async () => {
      n++;
      return "summary";
    }),
    "summary url",
  );
  assert.equal(n, 1);
  r.combine = false;
  await transform(r, event, async () => {
    n++;
    return "text";
  });
  assert.equal(n, 3);
  assert.equal(
    evaluate(r, event, [evaluate(r, event).fingerprint]).skip,
    "duplicate",
  );
});
test("Keyword and welcome replies stay in the source chat", () => {
  const s = {
    jobs: [],
    flows: [
      flow({ kind: "keyword", source: "help" }),
      flow({ kind: "welcome" }),
    ],
  };
  const event = {
    from: { id: 5 },
    chat: { id: 88, type: "private" },
    text: "help",
  };
  incoming(s, { id: "123" }, [
    { message: event },
    { message: { ...event, text: "/start" } },
  ]);
  assert.equal(s.jobs.length, 2);
  assert(s.jobs.every((j) => j.chat === "88"));
  assert(nextDaily("11:55") > Date.now());
  assert.throws(() => normalize({ ...base, kind: "daily", source: "25:78" }));
});
test("Managed creation encodes Unicode names and requires capability. Import verifies child identity", async () => {
  const manager = {
    id: "12",
    username: "my_manager_bot",
    can_manage_bots: true,
  };
  const url = new URL(creation(manager, "خەۋەر", "news_wire_bot"));
  assert.equal(url.searchParams.get("name"), "خەۋەر");
  assert.throws(() =>
    creation({ ...manager, can_manage_bots: false }, "Hello", "new_bot"),
  );
  const s = { pending: [] },
    u = {
      managed_bot: {
        bot: { id: 92, username: "test_bot", is_bot: true },
        user: { id: 43 },
      },
    };
  capture(s, manager, [u, u]);
  assert.equal(s.pending.length, 1);
  const fetchToken = async (m, k, v) => {
    assert.equal(k, "getManagedBotToken");
    assert.equal(v.user_id, 92);
    return "fake";
  };
  await assert.rejects(
    obtain(manager, s.pending[0], fetchToken, async () => ({
      id: 91,
      is_bot: true,
    })),
  );
  assert.equal(
    await obtain(manager, s.pending[0], fetchToken, async () => ({
      id: 92,
      is_bot: true,
    })),
    "fake",
  );
});
test("Multipart uploads retain local files, group media, preserve IDs and remove completed copies", async (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "relay-test-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const files = ["a.png", "b.mp4", "c.pdf", "d.gif", "e.mp3"].map((n) =>
    path.join(root, n),
  );
  files.forEach((f) => fs.writeFileSync(f, "sample"));
  const dir = path.join(root, "attachments"),
    store = library(dir);
  assert.throws(() => store.selected([files[0], files[2]]));
  assert.throws(() => validate([]));
  const pick = async (paths) =>
    store.retain(store.selected(paths).map((x) => x.id));
  for (const [i, type] of [
    "Photo",
    "Video",
    "Document",
    "Animation",
    "Audio",
  ].entries()) {
    const media = await pick([files[i]]);
    await store.send(
      { media, chat: "123", body: "caption" },
      async (method, data) => {
        assert.equal(method, "send" + type);
        assert.equal(data.get("caption"), "caption");
        assert.equal(await data.get(media[0].type).text(), "sample");
      },
    );
  }
  const media = await pick(files.slice(0, 2));
  fs.unlinkSync(files[0]);
  const j = {
      media,
      bot: "test",
      chat: "123",
      body: "first",
      repeat: "once",
      state: "waiting",
      when: 0,
    },
    s = { posts: [] };
  t.mock.method(global, "fetch", async (url, o) => {
    assert(url.endsWith("/sendMediaGroup"));
    assert(o.body instanceof FormData);
    assert.equal(JSON.parse(o.body.get("media"))[0].caption, "first");
    return Response.json({
      ok: true,
      result: [
        { message_id: 1, date: 2 },
        { message_id: 2, date: 2 },
      ],
    });
  });
  await deliver(
    s,
    j,
    (item) =>
      store.send(item, (method, form) =>
        telegram("123456:" + "x".repeat(30), method, form),
      ),
    () => {},
  );
  assert.equal(s.posts.length, 2);
  assert.equal(s.posts[1].body, "first");
  assert.equal(s.posts[0].media.type, "video");
  store.clean([j]);
  assert.deepEqual(fs.readdirSync(dir), []);
});
test("Webhook requires a private bearer key and limits the event fields", async (t) => {
  const seen = [],
    api = require("../app/webhook.cjs").listen(
      (id) => (id === "flow" ? { key: "test", flow: {} } : null),
      (_, ev) => seen.push(ev),
    );
  await new Promise((resolve) => api.listen(0, "127.0.0.1", resolve));
  t.after(() => api.close());
  const send = (key) =>
    new Promise((resolve, reject) => {
      let r = require("node:http").request(
        {
          host: "127.0.0.1",
          port: api.address().port,
          method: "POST",
          path: "/flow",
          headers: {
            host: "127.0.0.1:47825",
            authorization: "Bearer " + key,
            "content-type": "application/json",
          },
        },
        (res) => {
          res.resume();
          resolve(res.statusCode);
        },
      );
      r.on("error", reject);
      r.end(JSON.stringify({ title: "OK", chat: "not-allowed" }));
    });
  assert.equal(await send("wrong"), 403);
  assert.equal(await send("test"), 202);
  assert.equal(seen[0].chat, undefined);
});
