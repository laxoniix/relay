let studio = null,
  view = "prompt",
  ask = "",
  result = "",
  attachments = [],
  dragIndex = -1;
const triggers = ["rss", "daily", "keyword", "welcome", "webhook"],
  tasks = ["summarize", "translate", "rewrite", "rank", "moderate"],
  delivery = ["review", "draft", "publish"];
const words = (keys) => keys.map(t);
function template(kind = "daily") {
  let c = current(),
    r = {
      kind,
      title: t(kind),
      source: "08:30",
      minutes: 15,
      delay: 0,
      include: "",
      exclude: "",
      tasks: [],
      language: "",
      instructions: "",
      message: t("exampleMessage"),
      dedupe: true,
      delivery: "review",
      branch: "",
      alternate: "review",
      combine: true,
      volume: 1,
      kept: 1,
      bot: c?.bot || state.bots[0]?.id || "",
      target: c?.id || "",
      provider: state.provider,
    };
  if (kind === "rss")
    Object.assign(r, {
      source: "",
      message: "{title}\n\n{body}\n\n{link}",
      volume: 500,
      kept: 20,
      tasks: ["summarize", "translate"],
      language: "Turkish",
    });
  if (kind === "keyword")
    Object.assign(r, { source: "help", message: t("helpReply") });
  if (kind === "welcome")
    Object.assign(r, { source: "", message: t("welcomeReply") });
  if (kind === "webhook")
    Object.assign(r, { source: "", message: "{title}\n{body}" });
  return r;
}
function startStudio(flow, mode = "prompt") {
  latestSample = null;
  studio = structuredClone(flow || template());
  view = mode;
  ask = result = "";
  page = "flows";
  close();
  render();
  $("main").scrollTop = 0;
}
function flowHome() {
  if (studio) return studioView();
  return (
    heading(
      "flows",
      row(
        b(lib("library"), "nav", "", "templates"),

        b("schedule", "schedule"),
        b("create", "newFlow", "primary"),
      ),
    ) +
    `<div class=flowIntro><div>${title("builder") + note("builderIntro")}</div>${b("promptStart", "newFlow", "primary")}</div>` +
    panel(
      title("recipes"),
      `<div class=recipes>${triggers.map((k, i) => b(k, "recipe", "", i)).join("")}</div>`,
    ) +
    state.flows
      .map((f) =>
        panel(
          row(
            title(f.title),
            "<small>" + t(f.on ? "enabled" : "paused") + "</small>",
          ),
          short(f.kind, bot(f.bot)?.handle || "—"),
          f.error ? note(f.error) : f.last ? note(f.last) : "",
          row(
            b("edit", "openFlow", "", f.id),
            b("duplicateFlow", "cloneFlow", "", f.id),
            b("exportFlow", "exportFlow", "quiet", f.id),
            f.on
              ? b("pause", "stopFlow", "", f.id)
              : b("enable", "reviewFlow", "", f.id),
            f.kind === "webhook" ? b("hookDetails", "details", "", f.id) : "",
            b("remove", "removeFlow", "danger", f.id),
          ),
        ),
      )
      .join("") +
    state.jobs
      .filter((j) => j.repeat !== "once")
      .map((j) =>
        panel(
          short(j.repeat, date(j.when)),
          note(j.body),
          b("queue", "nav", "", "queue"),
        ),
      )
      .join("")
  );
}
function providerPicker(k, p) {
  return pick(
    k,
    Object.values(providerNames),
    providerIds.indexOf(p),
    "provider",
  );
}
function estimate(r) {
  const count = r.combine ? Number(!!r.tasks.length) : r.tasks.length;
  const daily = Math.min(+r.kept || 0, +r.volume || 0) * count;
  return `<div class=estimate><div class="row between"><b>${daily} ${t("perDay")}</b></div><p>${h(r.volume)} → ${Math.min(r.kept, r.volume)} × ${count} · ${t("oneCall")}</p></div>`;
}
function fields(r) {
  return panel(
    field("fTitle", "flowTitle", r.title),
    pick("fKind", words(triggers), triggers.indexOf(r.kind), "trigger"),
    r.kind === "rss"
      ? "<label>" +
          t("feedURL") +
          text("fSource", r.source) +
          "</label>" +
          field("fMinutes", "every", r.minutes, "number") +
          note("firstFeed")
      : r.kind === "daily"
        ? field("fSource", "when", r.source, "time")
        : r.kind === "keyword"
          ? field("fSource", "keyword", r.source)
          : note(r.kind === "welcome" ? "welcomeNote" : "webhookNote"),
    `<div class=pair>${field("fInclude", "include", r.include) + field("fExclude", "exclude", r.exclude)}</div>`,
    check("fDedupe", "dedupe", r.dedupe),
    field("fDelay", "delay", r.delay, "number"),
    title("aiSteps"),
    row(...tasks.map((k) => check("task" + k, k, r.tasks.includes(k)))),
    ...r.tasks
      .map((k, i) =>
        k.startsWith("custom:") ? b(k.slice(7), "editCustom", "", i) : "",
      )
      .filter(Boolean),
    b("+ " + t("customStep"), "newCustom", "quiet"),
    r.tasks.includes("translate") ? langField(r.language) : "",
    r.tasks.length
      ? field("fInstructions", "style", r.instructions) +
          check("fCombine", "combine", r.combine)
      : "",
    "<label>" +
      t("message") +
      text("fMessage", r.message) +
      "</label><small dir=ltr>{title} · {body} · {link} · {name} · {date}</small>",
    pick("fDelivery", words(delivery), delivery.indexOf(r.delivery), "mode"),
    `<div class=pair>${field("fBranch", "branch", r.branch) + pick("fAlternate", words(delivery), delivery.indexOf(r.alternate), "alternate")}</div>`,
  );
}
function flowGraph(r) {
  let nodes = [
    [r.kind, r.source || t(r.kind), "fKind"],
    [
      "filters",
      [r.include, r.exclude].filter(Boolean).join(" / ") ||
        t(r.dedupe ? "dedupe" : "all"),
      "fInclude",
    ],
    ["delay", r.delay + " min", "fDelay"],
    ...r.tasks.map((k, i) => [
      k.startsWith("custom:") ? "customStep" : k,
      k === "translate"
        ? r.language || t("chooseLanguage")
        : k.startsWith("custom:")
          ? k.slice(7)
          : "AI · " + t(k),
      k.startsWith("custom:") ? "editCustom" + i : "task" + k,
      i,
    ]),
    ["message", r.message, "fMessage"],
    [r.delivery, bot(r.bot)?.handle || t("target"), "fDelivery"],
  ];
  return `<div class="graph ${view === "visual" ? "canvas" : ""}">${nodes.map(([k, d, focus, i], n) => `<div class=step ${i != null ? "draggable=true data-drag=" + i : ""}><button data-act="node" data-id="${focus}"><small>${String(n + 1).padStart(2, "0")}</small><span><b>${h(t(k))}</b><small dir=auto>${h(d)}</small></span></button>${i != null ? row(i ? b("↑", "up", "quiet", i) : "", i < r.tasks.length - 1 ? b("↓", "down", "quiet", i) : "", b("×", "dropStep", "quiet", i)) : ""}</div>`).join("")}${r.branch ? `<div class=branch>↳ ${h(r.branch)} → ${h(t(r.alternate))}</div>` : ""}</div>`;
}
function targetSelector(r) {
  const direct = ["keyword", "welcome"].includes(r.kind);
  return direct
    ? pick(
        "fBot",
        state.bots.map((x) => x.handle),
        state.bots.findIndex((x) => x.id === r.bot),
        "bot",
      ) + note("directNote")
    : pick(
        "fTarget",
        state.channels.map(label),
        state.channels.findIndex((x) => x.bot === r.bot && x.id === r.target),
        "target",
      );
}
function studioView() {
  let r = studio;
  const promptBox = panel(
    title(r.id || r.kind !== "daily" ? "followup" : "aiReady"),
    "<label>" +
      t("promptHint") +
      text("flowPrompt", ask).replace(h(t("write")), h(t("newsPromptHint"))) +
      "</label>",
    '<div id="quickPick">' + quickPick() + "</div>",
    row(
      b("newsExample", "newsExample"),
      b("daily", "samplePrompt"),
      b("generatePlan", "generatePlan", "primary"),
    ),
    note("aiPlanNote"),
    b("pickSources", "pickFeeds", "quiet"),
  );
  const visualBox = panel(
    title("visual"),
    note("dragNote"),
    flowGraph(r),
    row(
      ...tasks
        .filter((k) => !r.tasks.includes(k))
        .map((k) => b("+ " + t(k), "addStep", "", k)),
    ),
    row(
      b("+ " + t("customStep"), "newCustom"),
      b("branch", "node", "", "fBranch"),
    ),
  );
  const left =
    view === "prompt"
      ? promptBox + sourceList(r) + studioPreview(r)
      : view === "simple"
        ? fields(r)
        : visualBox;
  const right = `<div class=stack>${panel("<div id=budgetPreview>" + estimate(r) + "</div>", `<div class=pair>${field("fVolume", "volume", r.volume, "number") + field("fKept", "kept", r.kept, "number")}</div>`, b("noAI", "noAI", "quiet"))}${view === "visual" ? studioPreview(r) : "<div id=graph>" + flowGraph(r) + "</div>"}${result}</div>`;
  return (
    heading(
      "builder",
      row(
        b("back", "backFlows"),
        b("saveDraft", "saveFlow"),
        b("test", "testFlow"),
        b("enable", "reviewFlow", "primary"),
      ),
    ) +
    `<div class="row between">${row(...["prompt", "simple", "visual"].map((k, i) => b(i ? t(k) : t("aiBuilder"), "view", view === k ? "active" : "quiet", k)))}<small>${h(r.title)}</small></div><div class=studio><div class=stack>${panel(providerPicker("fProvider", r.provider), targetSelector(r))}${left}</div>${right}</div>`
  );
}
function syncForm() {
  if (!studio) return;
  let r = studio;
  for (let k of [
    "Title",
    "Source",
    "Minutes",
    "Delay",
    "Include",
    "Exclude",
    "Language",
    "Instructions",
    "Message",
    "Branch",
    "Volume",
    "Kept",
  ]) {
    let el = $("#f" + k);
    if (el)
      r[k[0].toLowerCase() + k.slice(1)] =
        el.type === "number" ? Math.max(0, Number(el.value)) : el.value;
  }
  if ($("#quickDelivery")) r.delivery = delivery[+val("quickDelivery")];
  if ($("#quickLanguage")) r.language = val("quickLanguage");
  if ($("#flowPrompt")) ask = $("#flowPrompt").value;
  if ($("#fTarget") && $("#fTarget").selectedIndex >= 0) {
    let c = state.channels[+val("fTarget")];
    r.target = c.id;
    r.bot = c.bot;
  }
  if ($("#fBot")) r.bot = state.bots[+val("fBot")]?.id || "";
  if ($("#fProvider")) r.provider = providerValue("fProvider");
  if ($("#fDelivery")) {
    r.delivery = delivery[+val("fDelivery")];
    r.alternate = delivery[+val("fAlternate")];
    r.dedupe = on("fDedupe");
    if ($("#fCombine")) r.combine = on("fCombine");
  }
}
document.addEventListener("input", (ev) => {
  if (!studio || !ev.target.closest("main")) return;
  syncForm();
  if (ev.target.id === "flowPrompt") {
    $("#quickPick").innerHTML = quickPick();
    return;
  }
  if (["fMinutes", "quickDelivery"].includes(ev.target.id) && $(".plainPlan")) {
    $(".plainPlan").outerHTML = summaryFor(studio);
  }
  if (ev.target.id === "fKind") {
    const kind = triggers[+ev.target.value];
    Object.assign(studio, { kind, source: template(kind).source });
    render();
    syncForm();
    return;
  }
  if (ev.target.id === "fSource") latestSample = null;
  if (ev.target.id.startsWith("task")) {
    let k = ev.target.id.slice(4);
    studio.tasks = studio.tasks.filter((v) => v !== k);
    if (ev.target.checked) {
      studio.tasks.push(k);
      addBody(studio);
    }
    render();
    return;
  }
  if ($("#budgetPreview")) $("#budgetPreview").innerHTML = estimate(studio);
  if ($("#graph") && ev.target.id !== "flowPrompt")
    $("#graph").innerHTML = flowGraph(studio);
});
document.addEventListener("dragstart", (e) => {
  let el = e.target.closest("[data-drag]");
  if (el) {
    dragIndex = +el.dataset.drag;
    e.dataTransfer.setData("text/plain", String(dragIndex));
  }
});
document.addEventListener("dragover", (e) => {
  if (e.target.closest("[data-drag]")) e.preventDefault();
});
document.addEventListener("drop", (e) => {
  let el = e.target.closest("[data-drag]");
  if (el && studio && dragIndex >= 0) {
    e.preventDefault();
    studio.tasks.splice(
      +el.dataset.drag,
      0,
      studio.tasks.splice(dragIndex, 1)[0],
    );
    dragIndex = -1;
    render();
  }
});
document.addEventListener("dragend", () => (dragIndex = -1));
function managedPanel() {
  modal(
    "managed",
    note("managerNote"),
    row(link("BotFather", "father"), link("guide", "manager")),
    state.bots.length
      ? pick(
          "manager",
          state.bots.map((b) => b.handle),
          0,
          "manager",
        ) +
          field("childName", "displayName", "News Desk") +
          field("childUsername", "username", "") +
          b("openTelegram", "openTelegram", "primary")
      : b("connect"),
    b("refreshManaged"),
    ...state.pending.map((r, i) =>
      panel(
        title(r.handle),
        short("owner", r.by + " · " + r.owner),
        short("manager", bot(r.manager)?.handle),
        b("importBot", "claim", "", i),
      ),
    ),
  );
}
function mediaList(items, editable = false) {
  return (items || [])
    .map(
      (v, i) =>
        `<div class="row media">${v.preview ? '<img src="' + h(v.preview) + '" alt="">' : ""}<bdi>${h(v.name)}</bdi><small>${h(t(v.type))} ${v.size ? (v.size / 1000000).toFixed(2) + " MB" : ""}</small>${editable ? b("×", "removeMedia", "quiet", i) : ""}</div>`,
    )
    .join("");
}
function mediaRefresh() {
  $("#files").innerHTML = mediaList(attachments, true);
  $("#body").maxLength = attachments.length ? 1024 : 4096;
  if ($("#remote")) {
    $("#remote").disabled = !!attachments.length;
    if (attachments.length) $("#remote").checked = false;
  }
}
async function studioAction(a, id) {
  if (studio) syncForm();
  const r = studio,
    f = state.flows.find((x) => x.id === id);
  switch (a) {
    case "exportFlow":
      transferTemplate(f);
      break;
    case "importFlow":
      modal(
        "importFlow",
        note("templatePrivacy"),
        text("blueprint"),
        b("review", "parseFlow", "primary"),
      );
      break;
    case "parseFlow":
      importTemplate();
      break;
    case "copyFlow":
      $("#blueprint").select();
      if (document.execCommand("copy")) toast("copied");
      break;
    case "newFlow":
      startStudio();
      break;
    case "recipe":
      startStudio(template(triggers[id]), "simple");
      break;
    case "openFlow":
      startStudio(f, "simple");
      break;
    case "cloneFlow":
      startStudio({ ...f, id: undefined, title: f.title + " · 2" }, "simple");
      break;
    case "backFlows":
      studio = null;
      navTo("flows");
      break;
    case "view":
      view = id;
      render();
      $("main").scrollTop = 0;
      break;
    case "quickStart":
      addNewsPreset(
        r,
        suggestions(ask).map((x) => x[1]),
      );
      r.message = "{title}\n{link}";
      ask = "";
      latestSample = null;
      render();
      break;
    case "newsExample":
      ask = t("newsPrompt");
      render();
      $("#flowPrompt").focus();
      break;
    case "newCustom":
      customEditor(r.tasks.length);
      break;
    case "editCustom":
      customEditor(+id);
      break;
    case "saveCustom": {
      const value = val("stepPrompt");
      if (!value) throw Error("invalid");
      r.tasks[+id] = "custom:" + value;
      addBody(r);
      close();
      render();
      break;
    }
    case "saveTranslation": {
      const language = val("modalLanguage");
      if (!language) throw Error("invalid");
      r.language = language;
      if (!r.tasks.includes("translate")) r.tasks.push("translate");
      addBody(r);
      close();
      render();
      break;
    }
    case "pickFeeds":
      chooseSources(r);
      break;
    case "applyFeeds": {
      const selected = feedCatalog
        .filter((_, i) => on("feed" + i))
        .map((a) => a[1]);
      const urls = [
        ...new Set([
          ...selected,
          ...val("manualFeeds")
            .split(",")
            .map((v) => v.trim())
            .filter(Boolean),
        ]),
      ];
      if (
        !urls.length ||
        urls.length > 6 ||
        urls.some((u) => !u.startsWith("https://"))
      )
        throw Error("feedError");
      addNewsPreset(r, urls);
      latestSample = null;
      close();
      render();
      break;
    }
    case "checkFeeds":
      await checkSources(r);
      break;
    case "storyTest":
      close();
      await studioAction("testFlow", "real");
      break;
    case "samplePrompt":
      ask = t("promptSample");
      render();
      break;
    case "generatePlan": {
      if (!ask.trim()) throw Error("invalid");
      const generated = await call("plan", { prompt: ask, old: r });
      const changed = Object.keys(generated).filter(
        (k) => JSON.stringify(generated[k]) !== JSON.stringify(r[k]),
      );
      studio = { ...r, ...generated };
      latestSample = null;
      if (r.kind !== "rss" && generated.kind === "rss") {
        studio.volume = 30;
        studio.kept = 30;
      }
      state = await call("read");
      ask = "";
      render();
      syncForm();
      modal(
        "changes",
        shownPlan(studio, changed),
        row(
          b("undo", "undoPlan"),
          studio.kind === "rss" ? b("editSources", "pickFeeds") : "",
          studio.kind === "rss" && studio.source
            ? b("checkSources", "checkFeeds", "primary")
            : b("review", "close", "primary"),
        ),
      );
      studioAction.previous = r;
      break;
    }
    case "undoPlan":
      studio = studioAction.previous;
      close();
      render();
      break;
    case "noAI":
      r.tasks = [];
      render();
      break;
    case "node":
      if (id === "tasktranslate") {
        translationEditor(r);
        break;
      }
      if (id.startsWith("editCustom")) {
        customEditor(Number(id.slice(10)));
        break;
      }
      if (id === "fKind" && r.kind === "rss" && view === "visual") {
        chooseSources(r);
        break;
      }
      view = "simple";
      render();
      $("#" + id)?.focus();
      break;
    case "addStep":
      if (id === "translate") {
        translationEditor(r);
        break;
      }
      r.tasks.push(id);
      addBody(r);
      render();
      break;
    case "dropStep":
      r.tasks.splice(+id, 1);
      render();
      break;
    case "up":
    case "down":
      r.tasks.splice(+id + (a === "up" ? -1 : 1), 0, r.tasks.splice(+id, 1)[0]);
      render();
      break;
    case "testFlow":
      if (id !== "real" && r.kind !== "rss") latestSample = null;
      modal(
        "test",
        field(
          "event",
          "sample",
          latestSample
            ? latestSample.title
            : r.kind === "keyword"
              ? r.source
              : r.include.split(",")[0] + " · " + t("exampleMessage"),
        ),
        pick(
          "scenario",
          words(["normal", "duplicate", "withdrawn", "quota"]),
          0,
          "scenario",
        ),
        check("liveTest", "liveTest", false),
        b("runTest", "runTest", "primary"),
      );
      break;
    case "runTest": {
      const value = val("event");
      const res = await call("tryFlow", {
        flow: r,
        live: on("liveTest"),
        event:
          latestSample && latestSample.title === value
            ? latestSample
            : {
                title: value,
                body: value,
                link: "https://example.com/story",
                name: "Sam",
              },
        scenario: ["normal", "duplicate", "withdrawn", "quota"][
          +val("scenario")
        ],
      });
      const live = on("liveTest");
      state = await call("read");
      close();
      render();
      modal(
        "test",
        note(live ? "liveResult" : "dryResult"),
        short("mode", t(res.skip || res.delivery)),
        short("aiSteps", res.calls),
        "<div class=copy>" + h(res.body) + "</div>",
        b("close", "close", "primary"),
      );
      break;
    }
    case "reviewFlow": {
      if (f) {
        startStudio(f, "simple");
        syncForm();
      }
      const v = studio;
      if (v.tasks.includes("translate") && !v.language.trim()) {
        translationEditor(v);
        return;
      }
      if (!v.bot || (!v.target && !["welcome", "keyword"].includes(v.kind))) {
        modal(
          "target",
          note("setupFirst"),
          b("saveDraft", "saveFlow", "primary"),
        );
        return;
      }
      modal(
        "review",
        estimate(v),
        short("bot", bot(v.bot)?.handle || "—"),
        short(
          "target",
          ["keyword", "welcome"].includes(v.kind)
            ? t("directNote")
            : state.channels.find((c) => c.id === v.target)?.title || "—",
        ),
        flowGraph(v),
        note("activation"),
        b("enable", "activateFlow", "primary"),
      );
      break;
    }
    case "saveFlow":
    case "activateFlow": {
      if (
        r.id &&
        state.flows.find((x) => x.id === r.id)?.on &&
        !confirm(t("stopNote"))
      )
        return;
      const flowId = await call("saveFlow", {
        flow: r,
        id: r.id,
        activate: a === "activateFlow",
      });
      state = await call("read");
      studio = null;
      navTo("flows");
      toast("done");
      if (r.kind === "webhook" && a === "activateFlow")
        await studioAction("details", flowId);
      break;
    }
    case "stopFlow":
    case "removeFlow":
      if (confirm(t("stopNote")))
        await update("stopFlow", { id, remove: a === "removeFlow" });
      break;
    case "details": {
      let data = await call("flowHook", id);
      modal(
        "hookDetails",
        note("hookHelp"),
        field("endpoint", "URL", data.url),
        field("auth", "Authorization", "Bearer " + data.key),
      );
      break;
    }
    case "setProvider":
      await update("provider", {
        provider: providerValue("engine"),
        fallback: on("fallback"),
        caching: on("caching"),
      });
      break;
    case "testCLI":
      try {
        await call("cli", id);
        toast(providerNames[id] + " · " + t("cliOK"));
      } catch (err) {
        modal(
          providerNames[id],
          note(err.message),
          '<code dir="ltr">' +
            {
              codex: "codex login",
              agy: "agy login",
              claude: "claude auth login",
            }[id] +
            "</code>",
          link("setupCLI", id),
        );
      }
      break;
    case "attach": {
      const files = await call("pickMedia");
      if (files.length) {
        attachments = files;
        mediaRefresh();
      }
      break;
    }
    case "removeMedia":
      attachments.splice(+id, 1);
      mediaRefresh();
      break;
    case "openTelegram": {
      const manager = state.bots[+val("manager")];
      if (!manager.listen) throw Error("needsListen");
      if (confirm(t("trust") + " " + manager.handle + "?")) {
        await call("createManaged", {
          manager: manager.id,
          name: val("childName"),
          username: val("childUsername").replace(/^@/, ""),
        });
        $("#childName").insertAdjacentHTML(
          "beforebegin",
          "<small>" + h(t("afterConfirm")) + "</small>",
        );
      }
      break;
    }
    case "refreshManaged":
      state = await call("scanManaged");
      managedPanel();
      break;
    case "claim": {
      const record = state.pending[id];
      if (!confirm(t("importBot") + " " + record.handle + "?")) return;
      let uid = await call("claimManaged", record);
      state = await call("read");
      ui.bot = state.bots.findIndex((b) => b.id === uid);
      close();
      render();
      add();
      break;
    }
    case "reviewText": {
      const j = state.jobs.find((x) => x.id === id);
      modal(
        "review",
        j.error ? note(j.error) : "",
        text("reviewBody", j.body),
        b("save", "resolveText", "primary", id),
      );
      break;
    }
    case "resolveText":
      await update("reviewJob", { id, body: val("reviewBody") });
      break;
  }
}
function safeTemplate(r) {
  const out = {
    format: "relay-v2",
    kind: triggers.includes(r.kind) ? r.kind : "daily",
    tasks: tasks
      .filter((k) => r.tasks?.includes(k))
      .sort((a, b) => r.tasks.indexOf(a) - r.tasks.indexOf(b)),
    dedupe: r.dedupe !== false,
    combine: r.combine !== false,
  };
  for (const k of ["delay", "minutes", "kept", "volume"])
    if (Number.isInteger(r[k]) && r[k] >= 0 && r[k] <= 100000) out[k] = r[k];
  return out;
}
function transferTemplate(r) {
  modal(
    "exportFlow",
    note("templatePrivacy"),
    text("blueprint", JSON.stringify(safeTemplate(r), null, 2)),
    b("copy", "copyFlow", "primary"),
  );
}
function importTemplate() {
  let obj;
  try {
    obj = JSON.parse(val("blueprint"));
  } catch {
    throw Error("invalid");
  }
  if (obj?.format !== "relay-v2" || !Array.isArray(obj.tasks))
    throw Error("invalid");
  const clean = safeTemplate(obj);
  startStudio(
    { ...template(clean.kind), ...clean, delivery: "review" },
    "simple",
  );
}
function studioPreview(r) {
  const sample = {
    title: latestSample?.title || t("exampleHeadline"),
    body:
      latestSample?.body?.slice(0, 240) ||
      (r.kind === "rss" ? t("storyBody") : t("exampleMessage")),
    link: latestSample?.link || "https://example.com",
    name: "Sam",
    date: new Date().toLocaleDateString(lang()),
  };
  return panel(
    short("sample", bot(r.bot)?.handle || "Teleforge"),
    '<div class="copy" dir=auto>' +
      h(
        r.message.replace(
          /\{(title|body|link|name|date)\}/g,
          (_, k) => sample[k],
        ),
      ) +
      "</div>",
    note("dryResult"),
  );
}
