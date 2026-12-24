function connectionSummary() {
  if (!state.bots.length) return b("connect", "connect", "primary");
  return row(
    short("connected", state.bots.length),
    b("bots", "settings", "quiet", "bots"),
    b("add", "add"),
  );
}
function providerSettings() {
  const currentDay = new Date().toISOString().slice(0, 10);
  const records = state.day === currentDay ? state.usage || [] : [];
  const names = providerNames;
  const groups = Object.create(null);
  for (const entry of records) {
    const key = entry.task;
    groups[key] =
      (Object.hasOwn(groups, key) ? groups[key] : 0) + (entry.count || 1);
  }
  const switches =
    check("fallback", "fallback", state.fallback) +
    check("caching", "caching", state.caching);
  return `<div class="stack aiPrefs">
 <div class="panel stack"><div class="row between">${title("ai")}${providerPicker("engine", state.provider)}</div>
 <div class="providers">${providerIds.map((id) => `<div><b>${h(providerNames[id])}</b>${id === "gemini" ? note(state.ai ? "keySaved" : "ownKey") + b(state.ai ? "edit" : "configure", "geminiSettings", "quiet") : note("codexAuth") + b("testCLI", "testCLI", "quiet", id)}</div>`).join("")}</div>
 ${switches}<div class="row between"><small>${h(t("routeNote"))}</small>${b("save", "setProvider", "primary")}</div></div>
 <div class="panel stack"><div class="row between">${title("today")}<small>UTC · ${currentDay}</small></div>
 <div class=counts>${[...providerIds, "hits"].map((k) => `<div><strong>${k === "hits" ? (state.day === currentDay ? state.hits : 0) : records.filter((x) => x.provider === k).reduce((total, x) => total + (x.count || 1), 0)}</strong><small>${names[k] || h(t(k))}</small></div>`).join("")}</div>
 ${
   Object.keys(groups).length
     ? "<div class=taskCounts>" +
       Object.entries(groups)
         .sort((a, b) => b[1] - a[1])
         .map(([k, n]) => short(k, n))
         .join("") +
       "</div>"
     : ""
 }
 <small>${h(t("providerLimits"))}</small></div></div>`;
}
function geminiSettings() {
  modal(
    "geminiConfig",
    note("aiNote"),
    state.ai ? short("key", "••••••••") : link("Google AI Studio", "gemini"),
    field("gemini", "Gemini API key", "", "password"),
    field("model", "model", state.model),
    row(
      b("save", "saveGemini", "primary"),
      state.ai ? b("disconnect", "forgetKey", "danger") : "",
    ),
  );
}
function copyLine(code) {
  return `<div class="row command"><code dir=ltr>${h(code)}</code>${b("copyCommand", "copyCommand", "quiet", code)}</div>`;
}
function hostingGuide() {
  const steps = [
    [t("getKit"), note("kitHelp") + b("exportKit", "exportKit")],
    [
      t("createDB"),
      note("dbHelp") +
        copyLine("npx wrangler@4 login") +
        copyLine("npx wrangler@4 d1 create teleforge-scheduler"),
    ],
    [
      t("deploy"),
      note("deployHelp") +
        copyLine(
          "npx wrangler@4 d1 execute teleforge-scheduler --remote --file=schema.sql",
        ) +
        copyLine("npx wrangler@4 deploy"),
    ],
    [
      t("secrets"),
      note("secretsHelp") +
        (state.channels.length
          ? state.channels
              .map((c) => short(c.title + " · " + bot(c.bot)?.handle, c.id))
              .join("")
          : "") +
        ["CHANNEL_ID", "BOT_TOKEN", "ACCESS_KEY"]
          .map((k) => copyLine("npx wrangler@4 secret put " + k))
          .join(""),
    ],
    [t("connectCloud"), note("finishCloud") + note("cloudLimits")],
  ];
  return `<details class="guide"><summary>${h(t("guide"))}</summary><div class=stack>${steps.map(([name, inside], i) => `<section><h3>${i + 1}. ${h(name)}</h3>${inside}</section>`).join("")}</div></details>`;
}
