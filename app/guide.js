const providerNames = {
  codex: "Codex CLI",
  gemini: "Gemini API",
  claude: "Claude Code CLI",
  agy: "AGY · Antigravity CLI",
};
const providerIds = Object.keys(providerNames);
function providerValue(id) {
  return providerIds[+val(id)] || "codex";
}
const languages = [
  "English",
  "Turkish",
  "Uyghur",
  "Arabic",
  "Chinese (Simplified)",
  "Chinese (Traditional)",
  "French",
  "German",
  "Hindi",
  "Indonesian",
  "Italian",
  "Japanese",
  "Kazakh",
  "Korean",
  "Kyrgyz",
  "Malay",
  "Persian",
  "Portuguese",
  "Russian",
  "Spanish",
  "Urdu",
  "Uzbek",
];
function langField(value, id = "fLanguage") {
  const index = languages.findIndex(
      (l) => l.toLowerCase() === value?.toLowerCase(),
    ),
    other = !!value && index < 0;
  return `<div class="languageBox"><label>${h(t("translateTo"))}<select class=languageSelect id="${id}Select"><option value="">${h(t("chooseLanguage"))}</option>${languages.map((l, i) => `<option value="${l}" ${index === i ? "selected" : ""}>${h(i < 3 ? ["English", "Türkçe", "ئۇيغۇرچە"][i] : l)}</option>`).join("")}<option value="*" ${other ? "selected" : ""}>${h(t("otherLang"))}</option></select></label><input aria-label="${h(t("otherLang"))}" placeholder="${h(t("otherLang"))}" id="${id}" value="${h(value)}" ${other ? "" : "hidden"}></div>`;
}
document.addEventListener("input", (ev) => {
  if (!ev.target.matches(".languageSelect")) return;
  const select = ev.target,
    input = select.parentNode.nextElementSibling;
  input.hidden = select.value !== "*";
  input.value = input.hidden ? select.value : "";
  if (!input.hidden) input.focus();
});
function waitNotice(action, x) {
  const label = {
    plan: "planning",
    generate: "drafting",
    tryFlow: "trying",
    cli: "checkingAuth",
    feedSample: "readingFeeds",
    saveFlow: "validating",
    check: "checkingRelease",
  }[action];
  if (!label || (action === "saveFlow" && !x.activate)) return () => {};
  const provider =
    action === "cli"
      ? x
      : x?.old?.provider || x?.flow?.provider || x?.provider || state?.provider;
  const node = document.createElement("div"),
    dialog = $("dialog");
  const host = dialog.open ? dialog : document.body;
  const started = Date.now();
  node.className = "waitNotice";
  node.setAttribute("role", "status");
  node.innerHTML = `<i></i><div><b>${h(t(label))}</b><small>${["feedSample", "check"].includes(action) || (action === "tryFlow" && !x?.live) ? "" : h(providerNames[provider]) + " · "}<span>0s</span></small></div>`;
  host.append(node);
  host.setAttribute("aria-busy", "true");
  const pending = host.querySelectorAll(
    "input:not(:disabled),textarea:not(:disabled),select:not(:disabled),button:not(:disabled)",
  );
  pending.forEach((el) => (el.disabled = true));
  const prevent = (e) => e.preventDefault();
  dialog.addEventListener("cancel", prevent);
  const timer = setInterval(() => {
    const secs = Math.floor((Date.now() - started) / 1000);
    node.querySelector("span").textContent =
      secs + "s" + (secs >= 12 ? " · " + t("stillWorking") : "");
  }, 500);
  return () => {
    clearInterval(timer);
    node.remove();
    pending.forEach((el) => (el.disabled = false));
    host.removeAttribute("aria-busy");
    dialog.removeEventListener("cancel", prevent);
  };
}
function showUpdate(tag) {
  if (!/^v?\d+\.\d+\.\d+$/.test(tag) || !state) return;
  const prior = state.version.split(".").map(Number),
    next = tag.replace(/^v/, "").split(".").map(Number);
  const diff = next.findIndex((v, i) => v !== prior[i]);
  if (diff < 0 || next[diff] < prior[diff]) return;
  state.update = { ...state.update, status: "available", tag };
  const old = $("#releaseNotice");
  if (old?.dataset.tag === tag) return;
  old?.remove();
  if (ui.snooze?.tag === tag && Date.now() - ui.snooze.at < 86400000) return;
  const n = document.createElement("div");
  n.setAttribute("role", "alert");
  n.id = "releaseNotice";
  n.dataset.tag = tag;
  n.innerHTML = `<div><b>${h(t("available"))} · Teleforge ${h(tag)}</b><small>${h(t("installed"))} ${h(state.version)}</small></div>${row(b("later", "dismissRelease", "quiet"), link("open", "releases"))}`;
  document.body.append(n);
}
let latestSample = null;
function chooseSources(r) {
  const urls =
    r.kind === "rss"
      ? r.source
          .split(/[\n,]+/)
          .map((x) => x.trim())
          .filter(Boolean)
      : [];
  const separate = urls.filter((u) => !feedCatalog.some((f) => f[1] === u));
  modal(
    "pickSources",
    note("pickHelp"),
    '<div class="feeds">' +
      feedCatalog
        .map(([name, url], i) => check("feed" + i, name, urls.includes(url)))
        .join("") +
      "</div>",
    field("manualFeeds", "extraFeed", separate.join(", ")),
    b("useSources", "applyFeeds", "primary"),
  );
}
function sourceList(r) {
  if (r.kind !== "rss") return "";
  const urls = r.source
    .split(/[\n,]+/)
    .map((x) => x.trim())
    .filter(Boolean);
  return panel(
    title("suggested"),
    summaryFor(r),
    urls.length
      ? `<div class="selectedFeeds">${urls.map((url) => `<span>${h(feedCatalog.find((f) => f[1] === url)?.[0] || url)}</span>`).join("")}</div>`
      : note("needSources"),
    row(
      b("editSources", "pickFeeds"),
      urls.length ? b("checkSources", "checkFeeds") : "",
    ),
    field("fMinutes", "every", r.minutes, "number"),
    pick(
      "quickDelivery",
      words(delivery),
      delivery.indexOf(r.delivery),
      "mode",
    ),
    r.tasks.includes("translate")
      ? langField(r.language, "quickLanguage")
      : b("+ " + t("translate"), "addStep", "", "translate"),
    note("firstFeed"),
  );
}
function shownPlan(r, changed) {
  const names = {
    title: "flowTitle",
    source: "pickSources",
    kind: "trigger",
    tasks: "aiSteps",
    instructions: "style",
    minutes: "every",
    message: "message",
    include: "include",
    exclude: "exclude",
    delay: "delay",
    language: "translateTo",
    delivery: "mode",
    branch: "branch",
    alternate: "alternate",
    dedupe: "dedupe",
    combine: "combine",
  };
  const rows = changed
    .filter(
      (k) => names[k] && k !== "delivery" && k !== "tasks" && k !== "source",
    )
    .map((k) =>
      short(
        names[k],
        typeof r[k] === "boolean" ? t(r[k] ? "yes" : "no") : r[k] || "—",
      ),
    )
    .join("");
  const src =
    r.kind === "rss"
      ? r.source
          .split(/[\n,]+/)
          .map((u) => feedCatalog.find((a) => a[1] === u)?.[0] || u)
          .join(" · ")
      : r.source;
  return [
    summaryFor(r),
    note("checkDraft"),
    short("trigger", t(r.kind)),
    src
      ? short(
          r.kind === "daily"
            ? "when"
            : r.kind === "rss"
              ? "pickSources"
              : "keyword",
          src,
        )
      : "",
    r.kind === "rss" && !src ? note("needSources") : "",
    short("aiSteps", r.tasks.map(taskName).join(" → ") || t("noTasks")),
    short("mode", t(r.delivery)),
    rows
      ? "<details><summary>" +
        h(t("details")) +
        "</summary>" +
        rows +
        "</details>"
      : "",
  ].join("");
}
function taskName(k) {
  return k.startsWith("custom:") ? k.slice(7) : t(k);
}
function customEditor(i) {
  const k = studio.tasks[i];
  modal(
    "customStep",
    note("customHelp"),
    text("stepPrompt", k?.startsWith("custom:") ? k.slice(7) : ""),
    b("save", "saveCustom", "primary", i),
  );
  $("#stepPrompt").maxLength = 1000;
}
function translationEditor(r) {
  modal(
    "translate",
    langField(r.language, "modalLanguage"),
    b("save", "saveTranslation", "primary"),
  );
}
function addBody(r) {
  if (r.kind !== "daily" && !r.message.includes("{body}"))
    r.message += "\n{body}";
}
function addNewsPreset(r, urls) {
  const start = r.kind !== "rss";
  Object.assign(r, { kind: "rss", source: urls.join("\n") });
  if (start)
    Object.assign(r, {
      title: t("newsExample"),
      minutes: 30,
      delivery: "review",
      message: "{title}\n\n{body}\n\n{link}",
      volume: 30,
      kept: 30,
    });
}
async function checkSources(r) {
  const urls = r.source
    .split(/[\n,]+/)
    .map((x) => x.trim())
    .filter(Boolean);
  const checks = await call("feedSample", urls);
  latestSample = checks.find((x) => x.item)?.item || null;
  modal(
    "checkSources",
    note("sampleSafe"),
    ...checks.map((x) =>
      panel(
        title(feedCatalog.find((a) => a[1] === x.url)?.[0] || x.url),
        x.item ? note(x.item.title) : note("feedError"),
      ),
    ),
    row(
      b("editSources", "pickFeeds"),
      latestSample ? b("testStory", "storyTest", "primary") : "",
    ),
  );
}

function summaryFor(r) {
  if (r.kind !== "rss" || !r.source) return "";
  const count = r.source.split(/[\n,]+/).filter((v) => v.trim()).length;
  const text = t("newsPlan")
    .replace("{minutes}", r.minutes)
    .replace("{count}", count);
  return (
    "<p class=plainPlan>" + h(text) + " " + h(t(r.delivery + "Plan")) + "</p>"
  );
}
function quickPick() {
  const matches = suggestions(ask);
  if (!matches.length || /https?:\/\//i.test(ask)) return "";
  return (
    '<div class="selectedFeeds">' +
    matches.map(([name]) => "<span>" + h(name) + "</span>").join("") +
    "</div>" +
    b("quickStart", "quickStart", "quiet")
  );
}
