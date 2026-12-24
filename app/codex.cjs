const fs = require("node:fs"),
  path = require("node:path"),
  os = require("node:os"),
  { spawn } = require("node:child_process");
function binary() {
  const win = process.platform === "win32",
    home = os.homedir();
  const dirs = win
    ? [path.join(process.env.APPDATA || home, "npm")]
    : [
        "/opt/homebrew/bin",
        "/usr/local/bin",
        path.join(home, ".local/bin"),
        path.join(home, ".npm-global/bin"),
        "/Applications/Codex.app/Contents/Resources",
      ];
  for (const dir of [
    ...dirs,
    ...(process.env.PATH || "").split(path.delimiter),
  ]) {
    if (!path.isAbsolute(dir)) continue;
    for (const name of win
      ? ["codex.exe", "node_modules/@openai/codex/bin/codex.js"]
      : ["codex"]) {
      const file = path.join(dir, name);
      if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
    }
  }
  throw Error("cliMissing");
}
function execute(args, input, cwd, timeout) {
  const file = binary(),
    env = {
      ...process.env,
      PATH: [
        path.dirname(file),
        process.env.PATH,
        "/opt/homebrew/bin",
        "/usr/local/bin",
      ].join(path.delimiter),
    };
  for (const k of Object.keys(env))
    if (
      /^(CODEX_THREAD|CODEX_INTERNAL|ELECTRON_RUN_AS_NODE|NODE_OPTIONS|OPENAI_API_KEY|GEMINI_API_KEY|TELEGRAM_)/.test(
        k,
      )
    )
      delete env[k];
  const js = file.endsWith(".js");
  if (js) env.ELECTRON_RUN_AS_NODE = "1";
  return new Promise((resolve, reject) => {
    let child = spawn(
      js ? process.execPath : file,
      js ? [file, ...args] : args,
      {
        env,
        cwd,
        windowsHide: true,
        shell: false,
        stdio: ["pipe", "ignore", "ignore"],
      },
    );
    let timer = setTimeout(() => {
      child.kill();
      reject(Error("cliTimeout"));
    }, timeout);
    child.once("error", () => {
      clearTimeout(timer);
      reject(Error("cliMissing"));
    });
    child.once("close", (code) => {
      clearTimeout(timer);
      code === 0 ? resolve() : reject(Error("cliError"));
    });
    child.stdin.on("error", () => {});
    child.stdin.end(input);
  });
}
async function status() {
  return execute(["login", "status"], "", os.tmpdir(), 12000);
}
async function codex(prompt, schema) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "relay-draft-"));
  try {
    let out = path.join(dir, "reply.txt");
    const args = [
      "exec",
      "--ignore-user-config",
      "--ephemeral",
      "--skip-git-repo-check",
      "--no-subagents",
      "--sandbox",
      "read-only",
      "--disable",
      "shell_tool",
      "-c",
      'web_search="disabled"',
      "-c",
      'model_reasoning_effort="low"',
      "--output-last-message",
      out,
    ];
    if (schema) {
      let f = path.join(dir, "schema.json");
      fs.writeFileSync(f, JSON.stringify(schema));
      args.push("--output-schema", f);
    }
    await execute(
      [...args, "-"],
      "Answer only the text request below. Do not use tools, inspect files or execute commands.\n" +
        prompt,
      dir,
      150000,
    );
    let reply = fs.readFileSync(out, "utf8").trim();
    if (!reply) throw Error("cliError");
    return reply.slice(0, 16000);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
module.exports = { codex, status, binary };
