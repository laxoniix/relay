// Private chats are scoped to the receiving bot, even for the same Telegram user.
const chatState = {
  key: "",
  filter: "",
  query: "",
  drafts: new Map(),
  scroll: new Map(),
  listTop: 0,
};
function chats(posts, bots, seen = {}) {
  const groups = new Map();
  for (const p of posts) {
    if (!p.private) continue;
    const key = p.bot + ":" + p.chat;
    if (!groups.has(key))
      groups.set(key, {
        key,
        chat: p.chat,
        bot: p.bot,
        messages: [],
        agent: bots.find((b) => b.id === p.bot),
      });
    groups.get(key).messages.push(p);
  }
  return [...groups.values()]
    .map((g) => {
      g.messages.sort((a, b) => a.at - b.at || a.id - b.id);
      g.last = g.messages.at(-1);
      const inbound = g.messages.filter((p) => !p.out);
      g.contact = inbound.at(-1);
      g.name = inbound.findLast((p) => p.name)?.name || g.last.name || g.chat;
      g.unread = inbound.filter((p) => p.id > (seen[g.key] || 0)).length;
      return g;
    })
    .sort((a, b) => b.last.at - a.last.at || b.last.id - a.last.id);
}
function chatList() {
  let query = chatState.query.trim().toLocaleLowerCase();
  return chats(state.posts, state.bots, ui.seen).filter(
    (g) =>
      (!chatState.filter || g.bot === chatState.filter) &&
      (!query ||
        [
          g.name,
          g.chat,
          g.agent?.handle,
          ...g.messages.map((p) => p.body),
        ].some((x) => x?.toLocaleLowerCase().includes(query))),
  );
}
function chatAvatar(g) {
  const initials = g.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => Array.from(w)[0])
    .join("")
    .toLocaleUpperCase();
  return `<span class="chatAvatar" aria-hidden="true">${h(initials)}</span>`;
}
function chatClock(at) {
  return new Date(at).toLocaleTimeString(lang(), {
    hour: "2-digit",
    minute: "2-digit",
  });
}
function chatDay(at) {
  return new Date(at).toLocaleDateString(lang(), {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
function chatLabel(at) {
  return chatDay(at) === chatDay(Date.now())
    ? chatClock(at)
    : new Date(at).toLocaleDateString(lang(), {
        month: "short",
        day: "numeric",
      });
}
function rememberChat() {
  const el = $("#chatLog");
  if (!el) return;
  const distance = el.scrollHeight - el.clientHeight - el.scrollTop;
  chatState.scroll.set(el.dataset.key, distance < 28 ? null : el.scrollTop);
  chatState.listTop = $("#chatList")?.scrollTop || 0;
}
function markChat(g) {
  if (!g?.contact) return;
  g.unread = 0;
  ui.seen ??= {};
  if (ui.seen[g.key] === g.contact.id) return;
  ui.seen[g.key] = g.contact.id;
  save();
}
function chatRow(g) {
  const preview = g.last.body || g.last.media?.name || "…";
  return `<button data-act="chatThread" data-id="${h(g.key)}" aria-pressed="${g.key === chatState.key}" class="chatRow">${chatAvatar(g)}<span class="summary"><span class="subject"><b dir=auto>${h(g.name)}</b><time>${h(chatLabel(g.last.at))}</time></span><span class="subject"><span dir=auto>${g.last.out ? h(t("you")) + " · " : ""}${h(preview)}</span>${g.unread ? "<b class=badge>" + g.unread + "</b>" : ""}</span><small dir=ltr>${h(g.agent?.handle)}</small></span></button>`;
}
function chatBody(g) {
  let lastDay = "";
  const messages = g.messages
    .map((p) => {
      const day = chatDay(p.at);
      const br = day === lastDay ? "" : `<div class=dayStamp>${h(day)}</div>`;
      lastDay = day;
      return (
        br +
        `<div class="bubbleRow ${p.out ? "out" : ""}"><div class=chatBubble>${p.media ? mediaList([p.media]) : ""}<span dir=auto>${h(p.body)}</span><time title="${h(date(p.at))}">${h(chatClock(p.at))}${p.out ? " ✓" : ""}</time></div></div>`
      );
    })
    .join("");
  return `<div class="chatTop">${chatAvatar(g)}<div><b dir=auto>${h(g.name)}</b><small><bdi>${h(g.agent?.handle)}</bdi> · ${h(t(g.agent?.listen ? "receiving" : "publishingOnly"))}</small></div>${b("bots", "settings", "quiet", "bots")}</div><div id=chatLog data-key="${h(g.key)}" role=log>${messages}</div>
 ${g.contact ? `<div class="chatCompose">${b("+", "chatMore", "quiet")}<textarea id="quickReply" rows=1 maxlength=4096 dir=auto placeholder="${h(t("replyAs") + " " + g.agent?.handle)}">${h(chatState.drafts.get(g.key) || "")}</textarea>${b("sendMessage", "chatSend", "primary", g.key)}</div>` : ""}`;
}
function chatPanels() {
  let groups = chatList(),
    group = groups.find((g) => g.key === chatState.key) || groups[0];
  if (group) {
    chatState.key = group.key;
    if (chatState.scroll.get(group.key) == null && !chatState.query)
      markChat(group);
  }
  return `<div id=chatList>${groups.map(chatRow).join("") || "<p>" + h(t(chatState.query ? "notFound" : "noChats")) + "</p>"}</div><div class=conversation>${group ? chatBody(group) : "<div class=chatEmpty>" + glyph("inbox") + note(chatState.query ? "notFound" : "noChats") + "</div>"}</div>`;
}
function inboxView() {
  if (!state.bots.some((x) => x.id === chatState.filter)) chatState.filter = "";
  const scope = state.bots.filter(
    (x) => !chatState.filter || x.id === chatState.filter,
  );
  const listening = scope.some((x) => x.listen);
  const controls = state.bots.length
    ? `<select aria-label="${h(t("bots"))}" dir=ltr id="chatScope"><option value="">${h(t("allBots"))}</option>${state.bots.map((x) => `<option value="${h(x.id)}" ${chatState.filter === x.id ? "selected" : ""}>${h(x.handle)}</option>`).join("")}</select>`
    : b("connect", "connect", "primary");
  return (
    heading("inbox", controls) +
    (!listening && scope.length
      ? `<div class="inboxNotice row between">${note(scope.every((b) => b.hook) ? "hook" : "inboxNote") + b("bots", "settings", "quiet", "bots")}</div>`
      : "") +
    `<section class="chatDesk"><div class="chatSearch"><input type=search id="chatSearch" aria-label="${h(t("searchChats"))}" placeholder="${h(t("searchChats"))}" value="${h(chatState.query)}"></div>${chatPanels()}</section>`
  );
}
function restoreChat() {
  const log = $("#chatLog"),
    list = $("#chatList");
  if (list) list.scrollTop = chatState.listTop;
  if (log)
    log.scrollTop = chatState.scroll.get(log.dataset.key) ?? log.scrollHeight;
  const more = $("[data-act=chatMore]");
  if (more) {
    more.title = t("moreReply");
    more.setAttribute("aria-label", t("moreReply"));
  }
  const input = $("#quickReply");
  if (input) {
    input.style.height = "auto";
    input.style.height = Math.min(138, input.scrollHeight + 2) + "px";
  }
}
function refreshChat(focus) {
  const currentInput = document.activeElement;
  const id = focus || currentInput?.id,
    start = currentInput?.selectionStart,
    end = currentInput?.selectionEnd;
  render();
  if (id && ["chatSearch", "quickReply", "chatScope"].includes(id)) {
    const el = $("#" + id);
    el?.focus();
    if (el?.setSelectionRange && start != null)
      el.setSelectionRange(start, end);
  }
}
document.addEventListener("input", (ev) => {
  if (ev.target.id === "chatSearch") {
    chatState.query = ev.target.value;
    chatState.listTop = 0;
    refreshChat("chatSearch");
  }
  if (ev.target.id === "quickReply") {
    const el = ev.target;
    chatState.drafts.set(chatState.key, el.value);
    el.style.height = "auto";
    el.style.height = Math.min(138, el.scrollHeight + 2) + "px";
  }
});
document.addEventListener("keydown", (ev) => {
  if (
    ev.target.id === "quickReply" &&
    ev.key === "Enter" &&
    !ev.shiftKey &&
    !ev.isComposing
  ) {
    ev.preventDefault();
    $("[data-act=chatSend]")?.click();
  }
});
function chatOpen(key) {
  rememberChat();
  chatState.key = key;
  chatState.scroll.delete(key);
  const thread = chatList().find((g) => g.key === key);
  if (thread) markChat(thread);
  refreshChat("quickReply");
}
async function chatSend(key, more) {
  let g = chatList().find((x) => x.key === key);
  if (!g?.contact || chatState.key !== key) return;
  const body = val("quickReply");
  if (more) return compose(false, body, g.contact);
  if (!body) return;
  const textarea = $("#quickReply");
  textarea.readOnly = true;
  try {
    state = await call("schedule", {
      bot: g.bot,
      chat: g.chat,
      body,
      when: Date.now(),
      repeat: "once",
      approval: false,
      remote: false,
      media: [],
    });
    chatState.drafts.delete(key);
    chatState.scroll.delete(key);
    chatState.listTop = 0;
    refreshChat("quickReply");
  } finally {
    textarea.readOnly = false;
  }
}
document.addEventListener(
  "scroll",
  (ev) => {
    if (ev.target.id !== "chatLog" || chatState.query) return;
    const el = ev.target;
    if (el.scrollHeight - el.scrollTop - el.clientHeight > 30) return;
    const active = $('.chatRow[aria-pressed="true"] .badge');
    if (!active) return;
    const g = chatList().find((x) => x.key === el.dataset.key);
    if (g) {
      markChat(g);
      active.remove();
      chatState.scroll.delete(g.key);
    }
  },
  true,
);
