const {
  app,
  BrowserWindow,
  ipcMain,
  safeStorage,
  shell,
  session,
  Menu,
} = require("electron");
const fs = require("node:fs"),
  path = require("node:path"),
  { pathToFileURL } = require("node:url");
const {
  must,
  repo,
  telegram,
  releases,
  job,
  postingRights,
  ingest,
  deliver,
  cloudOrigin,
  request,
} = require("./core.cjs");
const entry = pathToFileURL(path.join(__dirname, "index.html")).href;
const links = {
  repo,
  releases: repo + "/releases",
  hosting: repo + "/blob/main/cloud/README.md",
  father: "https://t.me/BotFather",
  manager: "https://core.telegram.org/bots/features#managed-bots",
  gemini: "https://aistudio.google.com/apikey",
};
const version = app.getVersion();
let win,
  file,
  state,
  busy = false,
  checking = false;
app.setName("Relay");
if (!app.requestSingleInstanceLock()) {
  app.quit();
  return;
}
app.on("second-instance", () => {
  if (win) {
    win.show();
    win.focus();
  }
});
function seal(raw) {
  must(
    safeStorage.isEncryptionAvailable() &&
      !(
        process.platform === "linux" &&
        safeStorage.getSelectedStorageBackend() === "basic_text"
      ),
    "keychain",
  );
  return safeStorage.encryptString(raw).toString("base64");
}
const openSecret = (secret) =>
  safeStorage.decryptString(Buffer.from(secret, "base64"));
function persist() {
  fs.writeFileSync(file + ".tmp", JSON.stringify(state), { mode: 0o600 });
  fs.renameSync(file + ".tmp", file);
}
function snapshot() {
  const { bots, cloud, ai, ...rest } = state;
  return {
    ...rest,
    bots: bots.map(({ secret, ...bot }) => bot),
    cloud: cloud && { url: cloud.url, chat: cloud.chat, bot: cloud.bot },
    ai: !!ai,
    version,
    arch: process.arch,
    platform: process.platform,
  };
}
function ping() {
  if (win && !win.isDestroyed()) win.webContents.send("changed");
}
const findBot = (id) => {
  let b = state.bots.find((x) => x.id === id);
  must(b, "token");
  return b;
};
const tg = (b, method, args) => telegram(openSecret(b.secret), method, args);
async function addBot(token) {
  const u = await telegram(token, "getMe"),
    hook = await telegram(token, "getWebhookInfo");
  must(u.is_bot && u.username, "token");
  let bot = {
    id: String(u.id),
    name: u.first_name,
    handle: "@" + u.username,
    hook: !!hook.url,
    listen: false,
    secret: seal(token),
  };
  const existing = state.bots.find((x) => x.id === bot.id);
  if (existing) Object.assign(existing, bot);
  else state.bots.push(bot);
  persist();
  return bot.id;
}
async function check() {
  if (checking) return;
  checking = true;
  try {
    state.update = await releases(version);
  } catch {
    state.update = { status: "network", at: Date.now() };
  } finally {
    checking = false;
    persist();
    ping();
  }
}
async function worker(config, action, input) {
  let { status, data } = await request(config.url + "/" + action, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + openSecret(config.secret),
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input || {}),
  });
  must(status === 200 && data.ok, "cloudError");
  return data;
}
function destination(input) {
  const b = findBot(input.bot),
    c = state.channels.find((x) => x.bot === b.id && x.id === input.chat);
  if (!c)
    must(
      state.posts.some(
        (x) => x.private && !x.out && x.chat === input.chat && x.bot === b.id,
      ),
      "permissions",
    );
  return { bot: b.id, chat: input.chat, private: !c };
}
const send = (j) =>
  tg(findBot(j.bot), "sendMessage", { chat_id: j.chat, text: j.body });
async function run(j) {
  await deliver(state, j, send, persist);
  ping();
}
async function tick() {
  if (busy) return;
  busy = true;
  try {
    for (const j of state.jobs.slice())
      if (j.state === "waiting" && j.when <= Date.now()) await run(j);
    for (const b of state.bots.filter((b) => b.listen)) {
      try {
        const updates = await tg(b, "getUpdates", {
          offset: b.offset || 0,
          limit: 70,
          timeout: 0,
          allowed_updates: ["channel_post", "edited_channel_post", "message"],
        });
        if (!b.listen) continue;
        if (updates.length || b.problem) {
          ingest(state, b, updates);
          delete b.problem;
          persist();
          ping();
        }
      } catch (err) {
        b.problem = err.message;
        if (err.message === "conflict") b.listen = false;
        persist();
        ping();
      }
    }
  } finally {
    busy = false;
  }
}
async function handle(action, x) {
  switch (action) {
    case "read":
      return snapshot();
    case "link":
      must(Object.hasOwn(links, x));
      await shell.openExternal(links[x]);
      break;
    case "check":
      await check();
      break;
    case "auto":
      state.auto = !!x;
      break;
    case "connect":
      return addBot(String(x).trim());
    case "listen": {
      const b = findBot(x.bot);
      if (x.value) {
        const hook = await tg(b, "getWebhookInfo");
        must(!hook.url, "conflict");
      }
      b.listen = !!x.value;
      delete b.problem;
      break;
    }
    case "channel": {
      const b = findBot(x.bot);
      must(/^(@[a-zA-Z0-9_]{4,}|-100\d+)$/.test(x.chat), "invalid");
      const chat = await tg(b, "getChat", { chat_id: x.chat }),
        member = await tg(b, "getChatMember", {
          chat_id: chat.id,
          user_id: Number(b.id),
        });
      const c = { ...postingRights(chat, member), bot: b.id };
      state.channels = state.channels.filter(
        (y) => y.bot !== c.bot || y.id !== c.id,
      );
      state.channels.unshift(c);
      break;
    }
    case "disconnect": {
      const b = findBot(x);
      must(!state.jobs.some((j) => j.bot === x && j.state === "sending"));
      must(
        !state.jobs.some((j) => j.bot === x && j.state === "remote"),
        "cloudBusy",
      );
      b.listen = false;
      state.bots = state.bots.filter((a) => a.id !== x);
      state.channels = state.channels.filter((c) => c.bot !== x);
      state.jobs = state.jobs.filter((j) => j.bot !== x);
      state.posts = state.posts.filter((p) => p.bot !== x);
      if (state.cloud?.bot === x) delete state.cloud;
      break;
    }
    case "schedule": {
      const j = { ...job(x), ...destination(x) };
      if (x.remote) {
        let c = state.cloud;
        must(
          c &&
            c.bot === j.bot &&
            c.chat === j.chat &&
            !j.approval &&
            !j.private,
          "cloudError",
        );
        await worker(c, "schedule", j);
        j.state = "remote";
      }
      state.jobs.unshift(j);
      persist();
      if (j.state === "waiting" && j.when <= Date.now()) await run(j);
      if (j.state === "failed") throw Error(j.error);
      break;
    }
    case "approve": {
      const j = state.jobs.find((j) => j.id === x);
      must(j?.state === "review");
      j.state = "waiting";
      j.approval = false;
      await run(j);
      j.approval = true;
      persist();
      if (j.state === "failed") throw Error(j.error);
      break;
    }
    case "cancel": {
      const j = state.jobs.find((j) => j.id === x);
      must(j && j.state !== "sending");
      if (j.state === "remote") {
        must(
          state.cloud &&
            state.cloud.bot === j.bot &&
            state.cloud.chat === j.chat,
          "cloudError",
        );
        await worker(state.cloud, "cancel", { id: j.id });
      }
      state.jobs = state.jobs.filter((a) => a !== j);
      break;
    }
    case "post": {
      const p = state.posts.find(
        (p) =>
          p.bot === x.bot && p.chat === x.chat && p.id === x.id && !p.private,
      );
      must(p);
      const b = findBot(x.bot);
      must(
        [
          "editMessageText",
          "deleteMessage",
          "pinChatMessage",
          "unpinChatMessage",
        ].includes(x.method),
      );
      const args = { chat_id: x.chat, message_id: x.id };
      if (x.method === "editMessageText") {
        must(x.body?.trim() && x.body.length <= 4096);
        args.text = x.body;
      }
      if (x.method === "pinChatMessage") args.disable_notification = true;
      await tg(b, x.method, args);
      if (x.method === "deleteMessage")
        state.posts = state.posts.filter((z) => z !== p);
      else if (x.method === "editMessageText") p.body = x.body;
      else p.pinned = x.method === "pinChatMessage";
      break;
    }
    case "cloud": {
      const dest = destination(x);
      must(
        !dest.private && typeof x.key === "string" && x.key.length >= 32,
        "cloudError",
      );
      const c = { url: cloudOrigin(x.url), secret: seal(x.key), ...dest };
      let r = await worker(c, "verify");
      must(String(r.chat) === c.chat && String(r.bot) === c.bot, "cloudError");
      must(
        !state.jobs.some(
          (j) => j.state === "remote" && state.cloud?.url !== c.url,
        ),
        "cloudBusy",
      );
      state.cloud = c;
      break;
    }
    case "unlink":
      must(!state.jobs.some((j) => j.state === "remote"), "cloudBusy");
      delete state.cloud;
      break;
    case "sync": {
      must(state.cloud, "cloudError");
      const { jobs } = await worker(state.cloud, "status");
      for (const j of state.jobs.filter((j) => j.state === "remote")) {
        let remote = jobs.find((z) => z.id === j.id);
        if (remote && ["sent", "failed", "waiting"].includes(remote.state)) {
          if (remote.state !== "waiting") j.state = remote.state;
          if (Number.isSafeInteger(remote.due)) j.when = remote.due;
        }
      }
      break;
    }
    case "key":
      if (x) {
        must(typeof x === "string" && x.length > 15);
        state.ai = seal(x);
      } else delete state.ai;
      break;
    case "generate": {
      must(state.ai && typeof x.prompt === "string" && x.prompt.length <= 6000);
      let day = new Date().toISOString().slice(0, 10);
      if (day !== state.day) {
        state.day = day;
        state.used = 0;
      }
      must(state.used < state.cap, "limited");
      state.used++;
      persist();
      let { status, data } = await request(
        "https://generativelanguage.googleapis.com/v1beta/models/" +
          state.model +
          ":generateContent",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": openSecret(state.ai),
          },
          body: JSON.stringify({ contents: [{ parts: [{ text: x.prompt }] }] }),
        },
      );
      must(
        status === 200 && data.candidates?.[0]?.content?.parts?.[0]?.text,
        status === 429 ? "limited" : "aiError",
      );
      return data.candidates[0].content.parts[0].text.slice(0, 4096);
    }
    case "budget":
      must(
        Number.isInteger(x.cap) &&
          x.cap >= 0 &&
          x.cap < 100000 &&
          /^gemini-[a-z0-9.-]+$/.test(x.model),
      );
      state.cap = x.cap;
      state.model = x.model;
      break;
    default:
      throw Error("invalid");
  }
  persist();
  return snapshot();
}
app.whenReady().then(() => {
  file = path.join(app.getPath("userData"), "workspace.json");
  state = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : {
        bots: [],
        channels: [],
        posts: [],
        jobs: [],
        auto: true,
        cap: 20,
        used: 0,
        model: "gemini-flash-latest",
      };
  for (let j of state.jobs) if (j.state === "sending") j.state = "failed";
  session.defaultSession.setPermissionRequestHandler((wc, p, cb) => cb(false));
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      ...(process.platform === "darwin"
        ? [
            {
              label: "Relay",
              submenu: [
                { role: "about" },
                { type: "separator" },
                {
                  label: "Settings…",
                  accelerator: "Command+,",
                  click: () => win.webContents.send("settings"),
                },
                { type: "separator" },
                { role: "hide" },
                { role: "hideOthers" },
                { role: "quit" },
              ],
            },
          ]
        : []),
      { role: "editMenu" },
      { role: "windowMenu" },
    ]),
  );
  win = new BrowserWindow({
    titleBarStyle: process.platform === "darwin" ? "hiddenInset" : "default",
    show: false,
    width: 1280,
    height: 835,
    minWidth: 920,
    minHeight: 660,
    backgroundColor: "#121214",
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      sandbox: true,
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
  win.webContents.on("will-navigate", (event) => event.preventDefault());
  ipcMain.handle("relay", async (event, action, x) => {
    try {
      must(
        event.senderFrame === win.webContents.mainFrame &&
          event.senderFrame.url === entry,
      );
      return { ok: true, value: await handle(action, x) };
    } catch (err) {
      return {
        ok: false,
        code: [
          "invalid",
          "permissions",
          "token",
          "keychain",
          "conflict",
          "limited",
          "network",
          "telegram",
          "cloudBusy",
          "cloudError",
          "aiError",
        ].includes(err.message)
          ? err.message
          : "storage",
      };
    }
  });
  win.once("ready-to-show", () => win.show());
  win.loadURL(entry);
  setInterval(() => tick().catch(() => {}), 12000);
  tick().catch(() => {});
  const auto = () => {
    if (state.auto && Date.now() - (state.update?.at || 0) >= 86400000)
      check().catch(() => {});
  };
  auto();
  setInterval(auto, 3600000);
});
app.on("window-all-closed", () => app.quit());
