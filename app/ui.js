const $ = (s) => document.querySelector(s),
  h = (v) =>
    String(v ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
const ui = {
  lang: 0,
  theme: "laxoniix",
  colors: {},
  glass: true,
  size: 14,
  templates: [],
  ...JSON.parse(localStorage.preferences || "{}"),
};
const t = (k) => strings[k]?.[ui.lang] ?? k,
  lang = () => ["en", "tr", "ug"][ui.lang],
  save = () => (localStorage.preferences = JSON.stringify(ui));
const glyphs = {
  channels: "M4 10v4h4l10 5V5L8 10zm4 4 2 6H7l-2-6M21 10v4",
  queue: "M3 7l9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4",
  flows: "M3 3h6v6H3zM15 15h6v6h-6zM6 9v6q0 3 3 3h6M15 5h5m-2.5-2.5v5",
  inbox: "M3 13l3-9h12l3 9v6H3zM3 13h6l1 2h4l1-2h6",
  templates: "M5 3h14v18H5zM5 9h14M10 9v12",
  settings: "M3 7h4m5 0h9M3 17h9m5 0h4M7 5h5v4H7zM12 15h5v4h-5z",
};
const glyph = (k) =>
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
  glyphs[k] +
  '"/></svg>';
const nav = ["channels", "queue", "flows", "inbox", "templates", "settings"],
  config = ["general", "appearance", "bots", "hosting", "ai", "updates"];
let state,
  page = "channels",
  pane = "general",
  preview = false,
  selected = ui.last || 0,
  draft = "",
  timer,
  working = false;
const current = () => state.channels[selected] || state.channels[0],
  bot = (id) => state.bots.find((x) => x.id === id);
const label = (x) => (x ? x.title + " · " + bot(x.bot)?.handle : ""),
  date = (n) =>
    new Date(n).toLocaleString(lang(), {
      dateStyle: "medium",
      timeStyle: "short",
    });
const val = (id) => $("#" + id)?.value?.trim() || "",
  on = (id) => !!$("#" + id)?.checked;
const b = (k, action = k, cls = "", id = "") =>
  `<button type="button" class="${cls}" data-act="${action}" data-id="${h(id)}">${h(t(k))}</button>`;
const row = (...children) => '<div class="row">' + children.join("") + "</div>",
  note = (k) => "<p>" + h(t(k)) + "</p>",
  title = (k) => "<h2>" + h(t(k)) + "</h2>",
  panel = (...contents) =>
    '<div class="panel stack">' + contents.join("") + "</div>",
  pick = (id, items, n, caption) =>
    `<label>${h(t(caption))}<select id="${id}">${items.map((x, i) => `<option value="${i}" ${i == n ? "selected" : ""}>${h(x)}</option>`).join("")}</select></label>`;
const field = (id, k, v = "", type = "text") =>
  `<label>${h(t(k))}<input id="${id}" type="${type}" dir="ltr" autocomplete="off" value="${h(v)}"></label>`;
const check = (id, k, v) =>
  `<label class="row check"><input id="${id}" type=checkbox ${v ? "checked" : ""}>${h(t(k))}</label>`;
const text = (id, v = "") =>
  `<textarea dir=auto maxlength=4096 id="${id}" placeholder="${h(t("write"))}">${h(v)}</textarea>`;
const short = (k, v) =>
  `<div class="between row"><small>${h(t(k))}</small><bdi>${h(v)}</bdi></div>`;
const channelSelect = () =>
  pick("channel", state.channels.map(label), selected, "channel");
const link = (k, id) => b(k, "link", "quiet", id);
function toast(k) {
  $("output").textContent = t(k);
  clearTimeout(timer);
  timer = setTimeout(() => ($("output").textContent = ""), 4800);
}
async function call(a, x) {
  let r = await window.relay.call(a, x);
  if (!r.ok) throw Error(r.code);
  return r.value;
}
function close() {
  $("dialog").close();
  $("dialog").innerHTML = "";
}
function modal(k, ...content) {
  close();
  $("dialog").innerHTML =
    '<div class=stack><div class="row between">' +
    title(k) +
    b("×", "close", "quiet") +
    "</div>" +
    content.join("") +
    "</div>";
  $("dialog").showModal();
}
function appearance() {
  const root = document.documentElement;
  root.lang = lang();
  root.dir = ui.lang === 2 ? "rtl" : "ltr";
  root.dataset.theme = ui.theme;
  root.dataset.glass = ui.glass;
  root.dataset.dense = !!ui.dense;
  const color =
    ui.colors[ui.theme] ||
    {
      laxoniix: "#8A6CEF",
      dark: "#92B6F5",
      white: "#355DCD",
      paper: "#90512B",
    }[ui.theme];
  root.style.setProperty("--accent", color);
  root.style.setProperty("--size", ui.size + "px");
  const [r, g, b] = color
    .slice(1)
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  root.style.setProperty(
    "--fg",
    r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.179 ? "#050505" : "white",
  );
  return color;
}
function heading(k, extra = "") {
  return `<div class="row heading between"><h1>${h(t(k))}</h1>${extra}</div>`;
}
function render() {
  appearance();
  document.body.dataset.os = state.platform;
  $("header").innerHTML =
    `<div class=brand><img src="../assets/relay.svg">Relay</div><nav>${nav.map((k) => b(k, "nav", k === page ? "active" : "quiet", k).replace(">" + t(k), ">" + glyph(k) + t(k))).join("")}</nav><div class=sideList>${state.channels.map((c, i) => b(c.title, "switch", i === selected && page === "channels" ? "active" : "quiet", i)).join("")}</div>${state.update?.status === "available" ? b("available", "settings", "primary", "updates") : ""}<div class="mode row"><i></i>${h(t(preview ? "demoNote" : state.cloud ? "remote" : "local"))}</div>`;
  $("main").innerHTML = {
    channels: channelsView,
    queue: queueView,
    flows: flowView,
    inbox: inboxView,
    templates: templatesView,
    settings: settingsView,
  }[page]();
}
function settingsView() {
  let color = appearance();
  const connected = state.bots
    .map((x, i) =>
      panel(
        title(x.name),
        short("bot", x.handle),
        x.hook ? note("hook") : check("listen" + i, "listening", x.listen),
        x.problem ? note(x.problem) : "",
        b("disconnect", "disconnect", "danger", i),
      ),
    )
    .join("");
  const pages = {
    general: () =>
      panel(
        title("language"),
        pick(
          "language",
          ["English", "Türkçe", "ئۇيغۇرچە"],
          ui.lang,
          "interface",
        ),
        note("rtl"),
        "<hr>",
        title("local"),
        note("localNote"),
        row(
          b("connect", "connect", "primary"),
          b("hosting", "settings", "", "hosting"),
        ),
      ),
    appearance: () =>
      panel(
        title("themes"),
        `<div class=looks>${["laxoniix", "dark", "white", "paper"].map((k) => `<button class="skin ${k} ${ui.theme === k ? "chosen" : ""}" data-act="theme" data-id="${k}"><span>Aa</span>${h(t(k))}</button>`).join("")}</div>`,
        title("accent"),
        row(
          ...[
            "#8A6CEF",
            "#738599",
            "#237FA7",
            "#289579",
            "#EEA740",
            "#D75472",
          ].map(
            (v) =>
              `<button aria-label="${v}" class=dot data-act="color" data-id="${v}" style="background:${v}"></button>`,
          ),
          `<input id="color" aria-label="${t("accent")}" type=color value="${color}">`,
          `<input id=hex dir=ltr maxlength=7 value="${color}">`,
          b("restore"),
        ),
        pick("font", ["13", "14", "15", "16", "17"], ui.size - 13, "font"),
        check("dense", "density", ui.dense),
        check("glass", "glass", ui.glass),
      ),
    bots: () =>
      panel(
        title("bots"),
        row(
          b("connect", "connect", "primary"),
          b("managed"),
          state.bots.length ? b("add") : "",
        ),
        note("listenNote"),
      ) + connected,
    hosting: () =>
      panel(
        title("local"),
        note("localNote"),
        "<hr>",
        title("remote"),
        note("cloudNote"),
        link("guide", "hosting"),
        state.cloud
          ? short("channel", state.cloud.url) + b("disconnect", "unlink")
          : state.channels.length
            ? pick(
                "channel",
                state.channels.map((c) => label(c) + " · " + c.id),
                selected,
                "channel",
              ) +
              field("url", "Worker URL", "", "url") +
              field("key", "key", "", "password") +
              b("connectCloud", "connectCloud", "primary")
            : b("add"),
      ),
    ai: () =>
      panel(
        title("ai"),
        note("aiNote"),
        link("Google AI Studio", "gemini"),
        state.ai
          ? b("disconnect", "forgetKey")
          : field("gemini", "Gemini API key", "", "password") +
              b("save", "saveKey"),
        short(
          "used",
          state.day === new Date().toISOString().slice(0, 10) ? state.used : 0,
        ),
        field("cap", "budget", state.cap, "number"),
        field("model", "model", state.model),
        b("save", "budget", "primary"),
      ),
    updates: () =>
      panel(
        title("Relay " + state.version),
        note(state.platform + " · " + state.arch),
        note("updateNote"),
        check("auto", "auto", state.auto),
        state.update
          ? short(
              state.update.status,
              (state.update.tag || "") + "  " + date(state.update.at),
            )
          : "",
        row(
          b("check", "check", "primary"),
          link("open", "releases"),
          link("GitHub", "repo"),
        ),
      ),
  };
  return (
    heading("settings") +
    '<div class="config"><div class="stack subnav">' +
    config
      .map((k) => b(k, "settings", pane === k ? "active" : "quiet", k))
      .join("") +
    "</div><div class=stack>" +
    pages[pane]() +
    "</div></div>"
  );
}
function welcome() {
  return (
    heading("channels", b("demo", "demo", "quiet")) +
    `<div class=welcome><img src="../assets/relay.svg"><h2>${t("empty")}</h2>${note("intro")}${row(b(state.bots.length ? "add" : "connect", state.bots.length ? "add" : "connect", "primary"), b("settings", "settings", "quiet", "bots"))}</div><div class=three>${panel(short("01", t("connect")), note("secret")) + panel(short("02", t("channel")), note("admin")) + panel(short("03", t("local")), note("localNote"))}</div>`
  );
}
const sample = [
  [
    "Earth after dark",
    "City lights follow the coastline beneath the thin glow of Earth’s atmosphere. A view from the International Space Station.",
  ],
  [
    "Gece Dünya",
    "Şehir ışıkları atmosferin ince parıltısının altında kıyıyı izliyor. Uluslararası Uzay İstasyonu’ndan bir kare.",
  ],
  [
    "كېچىدىكى يەر شارى",
    "شەھەر چىراغلىرى دېڭىز قىرغىقىنى بويلاپ سوزۇلغان. خەلقئارا ئالەم پونكىتىدىن تارتىلغان كۆرۈنۈش.",
  ],
];
function channelsView() {
  if (!preview && !current()) return welcome();
  let c = current(),
    posts = preview
      ? []
      : state.posts.filter((p) => p.chat === c.id && p.bot === c.bot),
    [headline, body] = sample[ui.lang];
  let feed = preview
    ? `<article><img src="../assets/earth.jpg" alt="Earth · NASA ISS040-E-090540"><div class=caption><h2>${headline}</h2>${note(body)}<small>NASA · ISS040-E-090540</small></div></article>`
    : posts
        .map(
          (p) =>
            `<article class=caption>${short(p.pinned ? "pin" : bot(p.bot).handle, date(p.at))}<div class=copy dir=auto>${h(p.body)}</div>${row(...["edit", p.pinned ? "unpin" : "pin", "delete"].map((k) => b(k, k, "quiet", state.posts.indexOf(p))))}</article>`,
        )
        .join("") || panel(note("history"));
  return (
    heading(
      preview ? "Pulse Daily" : c.title,
      preview ? b("exit") : row(b("add"), b("compose", "compose", "primary")),
    ) +
    `<div class=split><div class=stack>${feed}</div><div class=stack>${preview ? panel(title("channel"), note("demoNote"), short("channel", "@pulse_daily"), short("bot", "@pulse_news_bot"), b("connect", "connect", "primary")) : panel(channelSelect(), short("bot", bot(c.bot).handle), short("channel", c.handle), short("queue", state.jobs.filter((j) => j.bot === c.bot && j.chat === c.id && j.state !== "sent").length), b("create", "nav", "", "flows"))}${panel(title("local"), note("localNote"), b("hosting", "settings", "quiet", "hosting"))}</div></div>`
  );
}
function queueView() {
  return (
    heading(
      "queue",
      row(state.cloud ? b("sync") : "", b("schedule", "schedule", "primary")),
    ) +
    (state.jobs
      .map((j) =>
        panel(
          short(j.state, date(j.when)),
          short(bot(j.bot)?.handle || "", j.chat),
          "<div class=copy dir=auto>" + h(j.body) + "</div>",
          row(
            j.state === "review"
              ? b("approve", "approve", "primary", j.id)
              : "",
            j.state !== "sending"
              ? b(j.state === "sent" ? "remove" : "cancel", "cancel", "", j.id)
              : "",
          ),
        ),
      )
      .join("") || panel(note("none")))
  );
}
function flowView() {
  return (
    heading(
      "flows",
      row(state.ai ? b("workflow") : "", b("create", "schedule", "primary")),
    ) +
    panel(
      title("repeat"),
      note("flowNote"),
      short("mode", t("local") + " / " + t("remote")),
      note("aiCost"),
      !state.ai ? b("ai", "settings", "quiet", "ai") : "",
    ) +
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
function inboxView() {
  return (
    heading("inbox") +
    panel(note("inboxNote"), b("bots", "settings", "quiet", "bots")) +
    state.posts
      .map((p, i) =>
        p.private
          ? panel(
              short(p.name || p.chat, date(p.at)),
              note(p.body),
              p.out ? "" : b("reply", "reply", "", i),
            )
          : "",
      )
      .join("")
  );
}
function templatesView() {
  return (
    heading("templates", b("template", "template", "primary")) +
    (ui.templates
      .map((x, i) =>
        panel(
          "<div dir=auto class=copy>" + h(x) + "</div>",
          row(b("use", "use", "", i), b("remove", "remove", "quiet", i)),
        ),
      )
      .join("") || panel(note("none")))
  );
}
function connect() {
  modal(
    "connectNow",
    note("secret"),
    link("BotFather", "father"),
    field("token", "tokenLabel", "", "password"),
    b("connect", "submitBot", "primary"),
  );
}
function add() {
  if (!state.bots.length) return connect();
  modal(
    "add",
    note("admin"),
    pick(
      "bot",
      state.bots.map((b) => b.handle),
      ui.bot || 0,
      "bot",
    ),
    field("chat", "channel"),
    b("verify", "verify", "primary"),
  );
}
function compose(schedule = false, body = "", reply = null) {
  if (!current() && !reply) return add();
  const date = new Date(Date.now() + 3600000);
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  modal(
    schedule ? "schedule" : reply ? "reply" : "compose",
    reply ? note(reply.name || reply.chat) : channelSelect(),
    text("body", body),
    state.ai ? row(field("prompt", "prompt"), b("generate")) : "",
    schedule
      ? field(
          "when",
          "when",
          date.toISOString().slice(0, 16),
          "datetime-local",
        ) +
          pick(
            "repeat",
            ["once", "day", "week"].map(t),
            page === "flows" ? 1 : 0,
            "repeat",
          ) +
          check("approval", "approval", false) +
          (state.cloud ? check("remote", "remote", false) : "") +
          note("flowNote")
      : "",
    row(
      b("template", "saveText"),
      b(
        schedule ? "schedule" : "publish",
        schedule ? "saveJob" : "send",
        "primary",
        reply ? state.posts.indexOf(reply) : "",
      ),
    ),
  );
}
function navTo(k) {
  $("main").scrollTop = 0;
  close();
  page = k;
  preview = false;
  render();
  scrollTo(0, 0);
}
async function update(a, x) {
  state = await call(a, x);
  close();
  render();
  toast("done");
}
async function action(a, id) {
  let p = state.posts[Number(id)];
  switch (a) {
    case "switch":
      selected = ui.last = +id;
      save();
      navTo("channels");
      break;
    case "nav":
      state = await call("read");
      navTo(id);
      break;
    case "settings":
      state = await call("read");
      pane = id;
      navTo("settings");
      break;
    case "close":
      close();
      break;
    case "theme":
      ui.theme = id;
      save();
      render();
      break;
    case "restore":
    case "color":
      if (id) ui.colors[ui.theme] = id;
      else delete ui.colors[ui.theme];
      save();
      render();
      break;
    case "link":
      await call("link", id);
      break;
    case "connect":
      connect();
      break;
    case "managed":
      modal(
        "managed",
        note("managedInfo"),
        link("BotFather", "father"),
        link("guide", "manager"),
      );
      break;
    case "submitBot": {
      let uid = await call("connect", val("token"));
      state = await call("read");
      ui.bot = state.bots.findIndex((x) => x.id === uid);
      close();
      preview = false;
      render();
      modal(
        "done",
        note(bot(uid).handle),
        note(bot(uid).hook ? "hook" : "secret"),
        b("add", "add", "primary"),
      );
      break;
    }
    case "add":
      add();
      break;
    case "verify":
      await update("channel", {
        bot: state.bots[+val("bot")].id,
        chat: val("chat"),
      });
      selected = ui.last = 0;
      save();
      navTo("channels");
      break;
    case "disconnect":
      if (confirm(t("forget"))) {
        await update("disconnect", state.bots[+id].id);
        selected = 0;
      }
      break;
    case "demo":
    case "exit":
      preview = a === "demo";
      render();
      break;
    case "compose":
    case "schedule":
    case "reply":
      compose(a === "schedule", "", a === "reply" ? p : null);
      break;
    case "workflow":
      if (!current()) return add();
      modal(
        "workflow",
        note("instruction"),
        text("plan"),
        note("aiCost"),
        b("review", "makePlan", "primary"),
      );
      break;
    case "makePlan": {
      if (!val("plan")) throw Error("invalid");
      const clock = new Date(),
        local = new Date(+clock - clock.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);
      const prompt =
        "Current local time " +
        local +
        ". Return only JSON with body (fixed text to post in the requested language), when (next local YYYY-MM-DDTHH:mm), repeat (once, day or week). Do not claim live data access. Request: " +
        val("plan");
      const raw = await call("generate", { prompt });
      let plan;
      try {
        plan = JSON.parse(
          raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1),
        );
      } catch {
        throw Error("aiError");
      }
      if (
        !plan ||
        typeof plan.body !== "string" ||
        !["once", "day", "week"].includes(plan.repeat) ||
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(plan.when)
      )
        throw Error("aiError");
      compose(true, plan.body);
      $("#when").value = plan.when;
      $("#repeat").value = String(["once", "day", "week"].indexOf(plan.repeat));
      $("#approval").checked = true;
      break;
    }
    case "generate":
      if (val("prompt"))
        $("#body").value = await call("generate", { prompt: val("prompt") });
      break;
    case "send":
    case "saveJob": {
      let c = id !== "" ? p : state.channels[+val("channel")],
        scheduled = a === "saveJob",
        body = val("body");
      if (!body) throw Error("invalid");
      if (
        !confirm(
          t("confirm") +
            " " +
            (c.title || c.name || c.chat) +
            " · " +
            bot(c.bot).handle +
            "?",
        )
      )
        return;
      const when = scheduled ? +new Date(val("when")) : Date.now();
      if (scheduled && !(when > Date.now())) throw Error("invalid");
      await update("schedule", {
        body,
        when,
        chat: c.chat || c.id,
        bot: c.bot,
        repeat: scheduled ? ["once", "day", "week"][+val("repeat")] : "once",
        approval: on("approval"),
        remote: on("remote"),
      });
      if (scheduled) navTo("queue");
      else if (id === "") {
        selected = state.channels.findIndex(
          (x) => x.id === c.id && x.bot === c.bot,
        );
        navTo("channels");
      }
      break;
    }
    case "approve":
    case "cancel":
      if (confirm(t(a) + "?")) await update(a, id);
      break;
    case "edit":
      modal(
        "edit",
        text("editBody", p.body),
        b("save", "editPost", "primary", id),
      );
      break;
    case "editPost":
    case "delete":
    case "pin":
    case "unpin":
      if (confirm(t("confirmChange")))
        await update("post", {
          id: p.id,
          chat: p.chat,
          bot: p.bot,
          body: val("editBody"),
          method: {
            editPost: "editMessageText",
            delete: "deleteMessage",
            pin: "pinChatMessage",
            unpin: "unpinChatMessage",
          }[a],
        });
      break;
    case "template":
      modal("template", text("body"), b("save", "saveText", "primary"));
      break;
    case "saveText":
      if (!val("body")) throw Error("invalid");
      ui.templates.unshift(val("body"));
      save();
      if (page === "templates" && !$("#channel")) {
        close();
        render();
      }
      toast("done");
      break;
    case "remove":
      if (confirm(t("remove") + "?")) {
        ui.templates.splice(+id, 1);
        save();
        render();
      }
      break;
    case "use":
      compose(false, ui.templates[+id]);
      break;
    case "check":
    case "sync":
    case "unlink":
      await update(a);
      break;
    case "connectCloud": {
      let c = state.channels[+val("channel")];
      await update("cloud", {
        bot: c.bot,
        chat: c.id,
        url: val("url"),
        key: val("key"),
      });
      break;
    }
    case "budget":
      await update("budget", { cap: +val("cap"), model: val("model") });
      break;
    case "saveKey":
    case "forgetKey":
      await update("key", a === "saveKey" ? val("gemini") : "");
      break;
  }
}
async function execute(fn) {
  if (working) return;
  working = true;
  document.body.classList.add("working");
  try {
    await fn();
  } catch (err) {
    let k = strings[err.message] ? err.message : "invalid";
    if ($("dialog").open) {
      $("dialog .error")?.remove();
      $("dialog").insertAdjacentHTML(
        "afterbegin",
        "<p class=error>" + h(t(k)) + "</p>",
      );
    } else toast(k);
  } finally {
    working = false;
    document.body.classList.remove("working");
  }
}
document.addEventListener("click", (ev) => {
  let el = ev.target.closest("[data-act]");
  if (el) execute(() => action(el.dataset.act, el.dataset.id));
});
document.addEventListener("change", (ev) =>
  execute(async () => {
    let { id, value, checked } = ev.target;
    if (id === "language") ui.lang = +value;
    else if (id === "font") ui.size = 13 + Number(value);
    else if (["dense", "glass"].includes(id)) ui[id] = checked;
    else if (id === "hex" || id === "color") {
      if (/^#[0-9a-f]{6}$/i.test(value)) ui.colors[ui.theme] = value;
    } else if (id === "channel" && !$("dialog").open && page === "channels")
      selected = ui.last = Number(value);
    else if (id === "auto") return update("auto", checked);
    else if (id.startsWith("listen")) {
      if (checked && !confirm(t("listenNote"))) return render();
      try {
        await update("listen", {
          bot: state.bots[Number(id.slice(6))].id,
          value: checked,
        });
      } catch (e) {
        render();
        throw e;
      }
    } else return;
    save();
    render();
  }),
);
window.relay.settings(() => {
  close();
  navTo("settings");
});
window.relay.listen(async () => {
  if (
    working ||
    $("dialog").open ||
    page === "settings" ||
    document.activeElement.matches("input,select,textarea")
  )
    return;
  state = await call("read");
  render();
});
execute(async () => {
  state = await call("read");
  render();
});
