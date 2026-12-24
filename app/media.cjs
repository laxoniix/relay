const path = require("node:path"),
  fs = require("node:fs"),
  { randomUUID } = require("node:crypto");
const { must } = require("./core.cjs");
const types = {
  jpg: "photo",
  jpeg: "photo",
  png: "photo",
  mp4: "video",
  gif: "animation",
  mp3: "audio",
  m4a: "audio",
};
function info(file) {
  const name = path.basename(file),
    ext = path.extname(name).toLowerCase().slice(1),
    type = types[ext] || "document",
    stats = fs.statSync(file);
  must(
    stats.isFile() &&
      stats.size > 0 &&
      stats.size <= (type === "photo" ? 10 : 50) * 1000 * 1000,
    "mediaLimit",
  );
  return { name, type, size: stats.size };
}
function validate(items) {
  must(items.length >= 1 && items.length <= 10, "mediaLimit");
  if (items.length === 1) return;
  const group = (k) => (["photo", "video"].includes(k) ? "visual" : k);
  must(
    items.every(
      (x) => x.type !== "animation" && group(items[0].type) === group(x.type),
    ),
    "albumError",
  );
}
function library(folder) {
  fs.mkdirSync(folder, { recursive: true, mode: 0o700 });
  const active = new Map();
  function location(item) {
    must(/^[0-9a-f-]{36}$/.test(item.id), "mediaLimit");
    return path.join(folder, item.id);
  }
  function selected(files) {
    let result = files.map(info);
    validate(result);
    return result.map((item, i) => {
      item.id = randomUUID();
      active.set(item.id, { item, path: files[i] });
      return item;
    });
  }
  async function retain(ids) {
    const list = ids.map((id) => active.get(id));
    must(list.every(Boolean), "mediaLimit");
    validate(list.map((x) => x.item));
    for (const x of list) {
      const stats = info(x.path);
      must(stats.size === x.item.size, "mediaLimit");
      await fs.promises.copyFile(
        x.path,
        location(x.item),
        fs.constants.COPYFILE_EXCL,
      );
      await fs.promises.chmod(location(x.item), 0o600);
    }
    return list.map((x) => x.item);
  }
  function clean(jobs) {
    let keep = new Set(
      jobs
        .filter((j) => j.state !== "sent")
        .flatMap((j) => (j.media || []).map((x) => x.id)),
    );
    for (let id of fs.readdirSync(folder))
      if (/^[0-9a-f-]{36}$/.test(id) && !keep.has(id))
        fs.rmSync(path.join(folder, id), { force: true });
  }
  async function send(j, invoke) {
    const form = new FormData(),
      items = j.media;
    validate(items);
    form.set("chat_id", j.chat);
    let album = items.length > 1,
      parts = [];
    for (let [i, item] of items.entries()) {
      const key = album ? "asset" + i : item.type;
      const file = location(item);
      must(fs.statSync(file).size === item.size, "mediaLimit");
      const blob = await fs.openAsBlob(file);
      form.set(key, blob, item.name);
      parts.push({
        type: item.type,
        media: "attach://" + key,
        ...(i === 0 && j.body ? { caption: j.body } : {}),
      });
    }
    if (album) form.set("media", JSON.stringify(parts));
    else if (j.body) form.set("caption", j.body);
    const method = album
      ? "sendMediaGroup"
      : "send" + items[0].type[0].toUpperCase() + items[0].type.slice(1);
    return invoke(method, form);
  }
  return { selected, retain, clean, send, clear: () => active.clear() };
}
module.exports = { library, validate, info };
