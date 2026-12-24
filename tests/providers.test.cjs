const test = require("node:test"),
  assert = require("node:assert/strict");
const {
  normalize,
  parsePlan,
  planPrompt,
  transform,
} = require("../app/flows.cjs");
const { spec, decode } = require("../app/providers.cjs");
const { suggestions } = require("../app/catalog.js");
const { parseFeed } = require("../app/sources.cjs");
const old = {
  kind: "daily",
  source: "08:30",
  title: "Daily",
  message: "Hello",
  bot: "b",
  target: "t",
  provider: "agy",
  delivery: "review",
};
test("Claude and AGY use stdin and parse their own structured responses", () => {
  const schema = { type: "object", properties: { name: { type: "string" } } };
  const response = { name: "Example" };
  for (const id of ["claude", "agy"]) {
    const { args, input } = spec(id, "private example", schema);
    assert(!args.join(" ").includes("private example"));
    assert(input.includes("private example"));
    assert(args.includes("--json-schema"));
  }
  assert.equal(
    decode(
      "claude",
      JSON.stringify({ subtype: "success", structured_output: response }),
    ),
    JSON.stringify(response),
  );
  const stream =
    '{"event":"init"}\n' +
    JSON.stringify({
      event: "result",
      result: { status: "SUCCESS", response: JSON.stringify(response) },
    });
  assert.equal(decode("agy", stream), JSON.stringify(response));
  assert.throws(() => decode("agy", '{"event":"init"}'));
  assert.throws(() => decode("claude", '{"is_error":true,"result":"error"}'));
  assert.throws(() => spec("other", "a", {}));
});
test("An informal news request resolves to known feeds and preserves the chosen provider", () => {
  const phrase = "chechk ai sources for news etc";
  const defaults = suggestions(phrase);
  assert.equal(defaults.length, 3);
  assert(planPrompt(phrase, old).includes("https://openai.com/news/rss.xml"));
  const draft = parsePlan(
    JSON.stringify({
      kind: "rss",
      title: "AI",
      provider: "claude",
      source: "https://invented.invalid/news",
      delivery: "publish",
      message: "{body}",
      tasks: ["summarize"],
    }),
    old,
    phrase,
  );
  assert.equal(draft.source, defaults.map((x) => x[1]).join("\n"));
  assert.equal(draft.delivery, "review");
  assert.equal(draft.provider, "agy");
  assert.equal(draft.minutes, 30);
  assert.equal(suggestions("yapay zekâ haberleri").length, 3);
  assert.equal(suggestions("سۈنئىي ئەقىل").length, 3);
});
test("Language and custom AI instructions survive editing and run in user order", async () => {
  const r = normalize({
    ...old,
    provider: "claude",
    tasks: ["custom:Shorten this", "translate", "custom:End with a question"],
    language: "Kazakh in Arabic script",
    message: "{body}",
    combine: false,
  });
  assert.equal(r.provider, "claude");
  const calls = [];
  await transform(r, { body: "Hello" }, async (p) => {
    calls.push(p);
    return "Output";
  });
  assert.equal(calls.length, 3);
  assert.match(calls[0], /Shorten this/);
  assert.match(calls[1], /Kazakh in Arabic script/);
  assert.match(calls[2], /End with a question/);
  assert.throws(() => normalize({ ...r, language: "" }));
});
test("Feed previews decode punctuation without rendering markup", () => {
  const [entry] = parseFeed(
    "<rss><channel><item><title>What&#8217;s new &#x2014; AI</title></item></channel></rss>",
  );
  assert.equal(entry.title, "What’s new — AI");
});
test("Typing a news topic refreshes the no-AI suggestions immediately", () => {
  const vm = require("node:vm"),
    fs = require("node:fs");
  const controls = { "#quickPick": {}, "#flowPrompt": { value: "AI news" } };
  let listeners = [];
  const ctx = vm.createContext({
    document: {
      addEventListener(k, f) {
        if (k === "input") listeners.push(f);
      },
    },
    $: (key) => controls[key] || null,
    h: (s) => s,
    b: (k) => k,
  });
  for (const file of ["catalog", "guide", "studio"])
    vm.runInContext(fs.readFileSync("app/" + file + ".js", "utf8"), ctx);
  vm.runInContext("studio={tasks:[]}", ctx);
  const event = {
    target: { id: "flowPrompt", closest: () => true, matches: () => false },
  };
  for (const phrase of ["AI news", "yapay zekâ haberleri", "سۈنئىي ئەقىل"]) {
    controls["#flowPrompt"].value = phrase;
    listeners.forEach((f) => f(event));
    assert.match(controls["#quickPick"].innerHTML, /OpenAI/);
    controls["#flowPrompt"].value = "";
    listeners.forEach((f) => f(event));
    assert.equal(controls["#quickPick"].innerHTML, "");
  }
});
