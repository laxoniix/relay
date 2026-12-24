const { must } = require("./core.cjs");
function creation(manager, name, username) {
  must(manager.can_manage_bots, "enableManager");
  must(
    /^[a-z][a-z0-9_]{1,28}bot$/i.test(username) &&
      name.trim() &&
      name.length <= 64 &&
      /^[a-z0-9_]+$/i.test(manager.username),
    "invalid",
  );
  return (
    "https://t.me/newbot/" +
    manager.username +
    "/" +
    username +
    "?name=" +
    encodeURIComponent(name.trim())
  );
}
function capture(state, b, updates) {
  for (const u of updates) {
    const m = u.managed_bot;
    if (!m?.bot?.is_bot || !m.bot.username || !m.user?.id) continue;
    const record = {
      manager: b.id,
      id: String(m.bot.id),
      handle: "@" + m.bot.username,
      name: m.bot.first_name,
      owner: String(m.user.id),
      by: m.user.username ? "@" + m.user.username : m.user.first_name,
    };
    state.pending = [
      record,
      ...state.pending.filter((x) => x.manager !== b.id || x.id !== record.id),
    ].slice(0, 100);
  }
}
async function obtain(manager, record, invoke, verify) {
  must(manager.id === record.manager && /^\d+$/.test(record.id));
  const token = await invoke(manager, "getManagedBotToken", {
    user_id: Number(record.id),
  });
  const me = await verify(token, "getMe");
  must(String(me.id) === record.id && me.is_bot, "token");
  return token;
}
module.exports = { creation, capture, obtain };
