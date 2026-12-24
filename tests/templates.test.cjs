const test = require("node:test"),
  assert = require("node:assert/strict"),
  vm = require("node:vm"),
  fs = require("node:fs");
const { normalize } = require("../app/flows.cjs");
const source = ["locale", "studio", "templates"]
  .map((n) => fs.readFileSync("app/" + n + ".js", "utf8"))
  .join("\n");
for (let lang = 0; lang < 3; lang++)
  test("Template catalog works offline for locale " + lang, () => {
    const ctx = vm.createContext({
      structuredClone,
      document: { addEventListener() {} },
      ui: { lang },
      state: { bots: [], provider: "codex" },
      current: () => null,
    });
    vm.runInContext(source + ";const t=k=>strings[k][ui.lang]", ctx);
    const copies = vm.runInContext(
      "starterFlows.map((_,i)=>instantiate(i))",
      ctx,
    );
    assert.equal(copies.length, 8);
    assert.deepEqual([...new Set(copies.map((x) => x.kind))].sort(), [
      "daily",
      "keyword",
      "rss",
      "webhook",
      "welcome",
    ]);
    for (const r of copies) {
      assert(!r.on);
      assert.notEqual(normalize(r).delivery, "publish");
      assert.equal(r.target, "");
      assert.equal(r.bot, "");
    }
    copies[0].tasks.length = 0;
    assert.equal(vm.runInContext("instantiate(0).tasks.length", ctx), 1);
    assert.equal(
      vm.runInContext(
        "starterMessages.filter(([title,body])=>title[ui.lang]&&body[ui.lang]).length",
        ctx,
      ),
      6,
    );
  });
