const {
  app,
  dialog,
  nativeImage,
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

  father: "https://t.me/BotFather",
  codex: "https://developers.openai.com/codex/cli/",
  claude: "https://code.claude.com/docs/en/setup",
  agy: "https://antigravity.google/docs/cli/",
  manager: "https://core.telegram.org/bots/features#managed-bots",
  gemini: "https://aistudio.google.com/apikey",
};
const version = app.getVersion();
let win,
  file,
  state,
  busy = false,
  checking = false;
// Preserve the storage path and OS credential identity of existing installations.
const legacyProfile = path.join(app.getPath("appData"), "Relay");
if (
  !app.commandLine.hasSwitch("user-data-dir") &&
  fs.existsSync(path.join(legacyProfile, "workspace.json"))
) {
  app.setPath("userData", legacyProfile);
  app.setName("Relay");
} else app.setName("Teleforge");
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
  resetUsage();
  const { bots, cloud, ai, cache, flows: rules, ...rest } = state;
  return {
    ...rest,
    flows: rules.map(({ secret, seen, baseline, ...r }) => r),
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
const cli = require("./providers.cjs"),
  flows = require("./flows.cjs"),
  managed = require("./managed.cjs");
const { randomUUID, randomBytes } = require("node:crypto");
let media,
  engineBusy = false,
  webhook;
function resetUsage() {
  const day = new Date().toISOString().slice(0, 10);
  if (day !== state.day)
    Object.assign(state, { day, used: 0, usage: [], cache: {}, hits: 0 });
}
async function generate(prompt, provider, task, schema) {
  resetUsage();
  must(typeof prompt === "string" && prompt.length <= 32000);
  const key = flows.digest(
    JSON.stringify([prompt, provider, state.model, schema]),
  );
  if (state.caching && Object.hasOwn(state.cache, key)) {
    state.hits++;
    persist();
    return state.cache[key];
  }
  const ask = async (p) => {
    must(cli.clis.includes(p) || (p === "gemini" && state.ai), "aiError");

    state.used++;
    const usage = state.usage.find((x) => x.provider === p && x.task === task);
    if (usage) usage.count = (usage.count || 1) + 1;
    else state.usage.push({ provider: p, task, count: 1 });
    persist();
    if (cli.clis.includes(p)) return cli.draft(p, prompt, schema);
    const { status, data } = await request(
      "https://generativelanguage.googleapis.com/v1beta/models/" +
        state.model +
        ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": openSecret(state.ai),
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          ...(schema
            ? {
                generationConfig: {
                  responseMimeType: "application/json",
                  responseJsonSchema: schema,
                },
              }
            : {}),
        }),
      },
    );
    must(
      status === 200 && data.candidates?.[0]?.content?.parts?.[0]?.text,
      status === 429 ? "limited" : "aiError",
    );
    return data.candidates[0].content.parts[0].text.slice(
      0,
      schema ? 16000 : 4096,
    );
  };
  let out;
  try {
    out = await ask(provider);
  } catch (err) {
    if (
      !state.fallback ||
      !cli.clis.includes(provider) ||
      !state.ai ||
      err.message === "limited"
    )
      throw err;
    out = await ask("gemini");
  }
  if (state.caching) {
    state.cache[key] = out;
    const keys = Object.keys(state.cache);
    if (keys.length > 100) delete state.cache[keys[0]];
    persist();
  }
  return out;
}
const runAI = (prompt, r) => generate(prompt, r.provider, r.title);
function updateWebhook() {
  const active = state.flows.some((f) => f.on && f.kind === "webhook");
  if (active && !webhook) {
    webhook = require("./webhook.cjs").listen(
      (id) => {
        const flow = state.flows.find(
          (x) => x.id === id && x.kind === "webhook" && x.on,
        );
        if (flow) return { flow, key: openSecret(flow.secret) };
      },
      (flow, event) => {
        if (flow.on) {
          flows.enqueue(state, flow, event);
          persist();
          ping();
        }
      },
    );
    webhook.on("error", () => {
      webhook = null;
      for (let f of state.flows.filter((x) => x.kind === "webhook")) {
        f.error = "hookFailed";
        f.on = false;
      }
      persist();
      ping();
    });
    webhook.listen(47825, "127.0.0.1");
  } else if (!active && webhook) {
    webhook.close();
    webhook = null;
  }
}
async function engine() {
  if (engineBusy) return;
  engineBusy = true;
  try {
    for (const r of state.flows.filter(
      (x) => x.on && ["daily", "rss"].includes(x.kind) && x.next <= Date.now(),
    )) {
      await flows.poll(state, r);
      persist();
      ping();
    }
    for (const j of state.jobs
      .filter((x) => x.state === "preparing" && x.when <= Date.now())
      .reverse()
      .slice(0, 20)) {
      await flows.prepare(state, j, runAI);
      persist();
      ping();
    }
  } finally {
    engineBusy = false;
  }
}
function validateDestination(r) {
  const b = findBot(r.bot);
  if (["welcome", "keyword"].includes(r.kind)) must(b.listen, "needsListen");
  else
    must(
      state.channels.some((c) => c.bot === r.bot && c.id === r.target),
      "permissions",
    );
}
function resetPending(id) {
  state.jobs = state.jobs.filter(
    (j) => !(j.flow === id && ["preparing", "waiting"].includes(j.state)),
  );
}

async function check() {
  if (checking) return;
  checking = true;
  try {
    state.update = await releases(version);
  } catch {
    state.update = { status: "network", at: Date.now() };
  } finally {
    if (state.update?.status === "available" && win && !win.isDestroyed())
      win.webContents.send("update-ready", state.update.tag);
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
  j.media?.length
    ? media.send(j, (method, form) => tg(findBot(j.bot), method, form))
    : tg(findBot(j.bot), "sendMessage", { chat_id: j.chat, text: j.body });
async function run(j) {
  await deliver(state, j, send, persist);
  if (j.media && j.state === "sent") media.clean(state.jobs);
  ping();
}
async function tick() {
  if (busy) return;
  busy = true;
  try {
    for (const j of state.jobs.slice())
      if (
        j.state === "waiting" &&
        j.when <= Date.now() &&
        state.jobs.includes(j)
      )
        await run(j);
    for (const b of state.bots.filter((b) => b.listen)) {
      try {
        const updates = await tg(b, "getUpdates", {
          offset: b.offset || 0,
          limit: 70,
          timeout: 0,
          allowed_updates: [
            "channel_post",
            "edited_channel_post",
            "message",
            "managed_bot",
          ],
        });
        if (!b.listen) continue;
        if (updates.length || b.problem) {
          managed.capture(state, b, updates);
          flows.incoming(state, b, updates);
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
      x.chat = require("./core.cjs").channelId(x.chat);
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
      state.flows = state.flows.filter((f) => f.bot !== x);
      state.pending = state.pending.filter((r) => r.manager !== x);
      updateWebhook();
      media.clean(state.jobs);
      break;
    }
    case "schedule": {
      const j = { ...job(x), ...destination(x) };
      if (x.media?.length) {
        must(!x.remote, "localMedia");
        j.media = await media.retain(x.media);
        media.clear();
      }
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
      if (
        j.state === "waiting" &&
        j.when <= Date.now() &&
        state.jobs.includes(j)
      )
        await run(j);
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
      if (j.media) media.clean(state.jobs);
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
      if (x.method === "editMessageText" && p.media) {
        must(args.text.length <= 1024);
        args.caption = args.text;
        delete args.text;
        await tg(b, "editMessageCaption", args);
      } else await tg(b, x.method, args);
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
    case "pickMedia": {
      const result = await dialog.showOpenDialog(win, {
        properties: ["openFile", "multiSelections"],
      });
      if (result.canceled) return [];
      const items = media.selected(result.filePaths);
      for (const [i, item] of items.entries())
        if (item.type === "photo") {
          try {
            item.preview = (
              await nativeImage.createThumbnailFromPath(result.filePaths[i], {
                width: 220,
                height: 156,
              })
            ).toDataURL();
          } catch {}
        }
      return items;
    }
    case "cli":
      must(cli.clis.includes(x || "codex"));
      await cli.status(x || "codex");
      return true;
    case "provider": {
      must([...cli.clis, "gemini"].includes(x.provider));
      state.provider = x.provider;
      state.fallback = !!x.fallback;
      state.caching = !!x.caching;
      if (!state.caching) state.cache = {};
      break;
    }
    case "generate":
      return generate(x.prompt, x.provider || state.provider, "compose");
    case "feedSample": {
      const { readFeed } = require("./sources.cjs");
      must(Array.isArray(x) && x.length && x.length <= 6, "feedError");
      return Promise.all(
        x.map(async (url) => {
          try {
            const items = await readFeed(url);
            if (!items.length) throw Error();
            return { url, item: items[0] };
          } catch {
            return { url, error: true };
          }
        }),
      );
    }
    case "plan": {
      must(
        typeof x.prompt === "string" &&
          x.prompt.trim() &&
          x.prompt.length <= 4096,
      );
      const old = flows.normalize(x.old, false);
      const out = await generate(
        flows.planPrompt(x.prompt, old),
        old.provider,
        "workflow",
        flows.schema,
      );
      return flows.parsePlan(out, old, x.prompt);
    }
    case "tryFlow": {
      const r = flows.normalize(x.flow, false);
      const result = flows.evaluate(r, x.event);
      if (x.scenario === "duplicate" && r.dedupe) result.skip = "duplicate";
      if (x.scenario === "withdrawn") result.skip = "withdrawn";
      if (x.scenario === "quota" && r.tasks.length) result.skip = "limited";
      if (result.skip) return { ...result, calls: 0 };
      return {
        ...result,
        body: x.live
          ? await flows.transform(r, x.event, runAI)
          : flows.fill(r, x.event),
      };
    }
    case "saveFlow": {
      const r = flows.normalize(x.flow, !!x.activate);
      const old = state.flows.find((f) => f.id === x.id);
      if (x.id) must(old);
      if (x.activate) {
        validateDestination(r);
        if (r.tasks.length && r.provider === "gemini")
          must(state.ai, "aiError");
        if (
          r.tasks.length &&
          cli.clis.includes(r.provider) &&
          !(state.fallback && state.ai)
        )
          await cli.status(r.provider);
      }
      r.id = old?.id || randomUUID();
      if (r.kind === "webhook")
        r.secret = old?.secret || seal(randomBytes(32).toString("hex"));
      r.on = !!x.activate;
      r.next = r.kind === "daily" ? flows.nextDaily(r.source) : Date.now();
      r.seen = old?.seen || [];
      r.baseline = old?.source === r.source ? old.baseline : {};
      if (old) {
        old.on = false;
        resetPending(old.id);
      }
      state.flows = [r, ...state.flows.filter((f) => f.id !== r.id)];
      updateWebhook();
      persist();
      return r.id;
    }
    case "flowHook": {
      const f = state.flows.find((f) => f.id === x && f.kind === "webhook");
      must(f);
      return {
        url: "http://127.0.0.1:47825/" + f.id,
        key: openSecret(f.secret),
      };
    }
    case "stopFlow": {
      let f = state.flows.find((f) => f.id === x.id);
      must(f);
      f.on = false;
      resetPending(f.id);
      if (x.remove) state.flows = state.flows.filter((r) => r !== f);
      updateWebhook();
      break;
    }
    case "reviewJob": {
      const j = state.jobs.find((j) => j.id === x.id);
      must(
        j &&
          ["held", "draft", "review"].includes(j.state) &&
          x.body.trim() &&
          x.body.length <= (j.media ? 1024 : 4096),
      );
      j.body = x.body;
      j.state = "review";
      j.when = Date.now();
      delete j.error;
      break;
    }
    case "createManaged": {
      const b = findBot(x.manager);
      must(b.listen, "needsListen");
      const me = await tg(b, "getMe");
      const url = managed.creation(me, x.name, x.username);
      await shell.openExternal(url);
      break;
    }
    case "scanManaged":
      await tick();
      break;
    case "claimManaged": {
      const r = state.pending.find(
        (a) => a.manager === x.manager && a.id === x.id && a.owner === x.owner,
      );
      must(r);
      const token = await managed.obtain(findBot(r.manager), r, tg, telegram);
      const child = await addBot(token);
      findBot(child).manager = r.manager;
      state.pending = state.pending.filter((y) => y !== r);
      persist();
      return child;
    }

    case "configureGemini":
      must(/^gemini-[a-z0-9.-]+$/.test(x.model) && (x.key || state.ai));
      if (x.key) {
        must(typeof x.key === "string" && x.key.length > 15, "aiError");
        state.ai = seal(x.key);
      }
      state.model = x.model;
      break;
    case "exportKit": {
      const dir = await dialog.showOpenDialog(win, {
        properties: ["openDirectory", "createDirectory"],
      });
      if (dir.canceled) return false;
      const target = fs.mkdtempSync(
        path.join(dir.filePaths[0], "teleforge-worker-"),
      );
      const source = path.join(__dirname, "..", "cloud");
      for (const file of ["schema.sql", "worker.mjs", "wrangler.toml"])
        fs.copyFileSync(
          path.join(source, file),
          path.join(target, file),
          fs.constants.COPYFILE_EXCL,
        );
      await shell.openPath(target);
      return true;
    }
    default:
      throw Error("invalid");
  }
  persist();
  return snapshot();
}
app.whenReady().then(() => {
  app.setName("Teleforge");
  file = path.join(app.getPath("userData"), "workspace.json");
  state = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, "utf8"))
    : {
        bots: [],
        channels: [],
        posts: [],
        jobs: [],
        auto: true,

        used: 0,
        model: "gemini-flash-latest",
      };
  delete state.cap;
  state.flows ??= [];
  state.pending ??= [];
  state.caching ??= true;
  state.provider ??= state.ai ? "gemini" : "codex";
  state.usage ??= [];
  state.cache ??= {};
  state.hits ??= 0;
  media = require("./media.cjs").library(
    path.join(app.getPath("userData"), "attachments"),
  );
  media.clean(state.jobs);
  for (let j of state.jobs) if (j.state === "sending") j.state = "failed";
  session.defaultSession.setPermissionRequestHandler((wc, p, cb) => cb(false));
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      ...(process.platform === "darwin"
        ? [
            {
              label: "Teleforge",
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
          "mediaLimit",
          "albumError",
          "cliMissing",
          "cliError",
          "cliTimeout",
          "enableManager",
          "needsListen",
          "localMedia",
          "feedError",
          "held",
          "hookFailed",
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
  updateWebhook();
  setInterval(() => engine().catch(() => {}), 5000);
  engine().catch(() => {});
  setInterval(() => tick().catch(() => {}), 12000);
  tick().catch(() => {});
  if (
    state.update?.tag &&
    !require("./core.cjs").newer(state.update.tag, version) &&
    state.update.status === "available"
  )
    state.update.status = "current";
  const auto = () => {
    if (state.auto && Date.now() - (state.update?.at || 0) >= 86400000)
      check().catch(() => {});
  };
  if (state.auto) check().catch(() => {});
  setInterval(auto, 3600000);
});
app.on("window-all-closed", () => app.quit());
