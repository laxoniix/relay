// Built-ins are factories so editing a copy never changes the catalog or personal templates.
const catalogText = {
  workflows: ["Workflows", "Akışlar", "جەريانلار"],
  messages: ["Messages", "Mesajlar", "ئۇچۇرلار"],
  saved: ["My messages", "Mesajlarım", "ئۇچۇرلىرىم"],
  customize: ["Customize", "Özelleştir", "خاسلاشتۇرۇش"],
  library: ["Browse templates", "Şablonlara göz at", "قېلىپلارنى كۆرۈش"],
  newMessage: ["New template", "Yeni şablon", "يېڭى قېلىپ"],
  free: ["No AI", "Yapay zekâ yok", "ئەقلىي تەلەپ يوق"],
  safe: [
    "Start with a copy. Nothing runs until you enable it.",
    "Bir kopyayla başla. Sen açana kadar hiçbir şey çalışmaz.",
    "كۆپەيتمىسىدىن باشلاڭ. قوزغاتمىغۇچە ئىجرا بولمايدۇ.",
  ],
  draftInfo: [
    "Edit and save a copy now. Connect a channel to publish.",
    "Şimdi düzenleyip kaydedebilirsin. Yayınlamak için kanal bağla.",
    "ھازىر تەھرىرلەپ ساقلىيالايسىز. يوللاش ئۈچۈن قانال ئۇلاڭ.",
  ],
  noSaved: [
    "Save a message here or from the composer to reuse it.",
    "Tekrar kullanmak için buradan veya yazma ekranından mesaj kaydet.",
    "قايتا ئىشلىتىش ئۈچۈن بۇ يەردە ياكى يېزىش بېتىدە ئۇچۇر ساقلاڭ.",
  ],
};
const localCopy = (a) => a[ui.lang] || a[0];
const lib = (k) => localCopy(catalogText[k]);
const nasaFeed = "https://www.nasa.gov/feed/";
const starterFlows = [
  [
    "rss",
    ["News roundup", "Haber özeti", "خەۋەرلەر قىسقىچە بايانى"],
    [
      "Check NASA every 15 minutes. Summarize each new story and keep its link.",
      "NASA’yı 15 dakikada bir kontrol et. Yeni haberleri bağlantılarıyla özetle.",
      "ھەر 15 مىنۇتتا NASA خەۋەرلىرىنى تەكشۈرۈپ، مەنبەسى بىلەن قىسقارتىڭ.",
    ],
    {
      source: nasaFeed,
      tasks: ["summarize"],
      instructions:
        "Write a two-sentence factual summary. Preserve names and dates.",
      message: "{title}\n\n{body}\n\n{link}",
      volume: 12,
      kept: 12,
    },
  ],
  [
    "rss",
    ["Translate a feed", "Haber akışını çevir", "خەۋەرلەرنى تەرجىمە قىلىش"],
    [
      "Translate new articles into Turkish. Change the feed and language in Simple.",
      "Haberleri Türkçeye çevir. Kaynağı ve dili Basit görünümde değiştir.",
      "ماقالىلەرنى تۈركچىگە تەرجىمە قىلىڭ. مەنبە ۋە تىلنى ئاددىي كۆرۈنۈشتە ئالماشتۇرۇڭ.",
    ],
    {
      source: nasaFeed,
      tasks: ["translate"],
      language: "Turkish",
      message: "{body}\n\n{link}",
      volume: 12,
      kept: 12,
    },
  ],
  [
    "daily",
    ["Morning digest", "Sabah bülteni", "ئەتىگەنلىك خەۋەرلەر"],
    [
      "Open a fresh draft at 08:00 each day to fill in the headlines.",
      "Her sabah 08:00’de başlıkları doldurmak için taslak oluştur.",
      "ھەر كۈنى سائەت 08:00 دە ماۋزۇلارنى تولدۇرىدىغان لايىھە قۇرۇڭ.",
    ],
    {
      source: "08:00",
      delivery: "draft",
      message: [
        "Morning digest · {date}\n\n1. …\n2. …\n3. …",
        "Sabah bülteni · {date}\n\n1. …\n2. …\n3. …",
        "ئەتىگەنلىك خەۋەرلەر · {date}\n\n1. …\n2. …\n3. …",
      ],
    },
  ],
  [
    "keyword",
    ["Student resources", "Ders kaynakları", "دەرس مەنبەلىرى"],
    [
      "Reply to /lesson with directions to the class materials.",
      "/lesson yazan öğrencilere ders kaynaklarının yerini bildir.",
      "/lesson دەپ يازغان ئوقۇغۇچىلارغا دەرس مەنبەلىرىنى كۆرسىتىڭ.",
    ],
    {
      source: "/lesson",
      dedupe: false,
      message: [
        "Hi {name}! Today’s lesson and practice files are in the pinned post.",
        "Merhaba {name}! Bugünkü ders ve alıştırma dosyaları sabitlenmiş gönderide.",
        "ياخشىمۇسىز {name}، بۈگۈنكى دەرس ۋە مەشىق ھۆججەتلىرى چوققىلانغان يازمىدا.",
      ],
    },
  ],
  [
    "welcome",
    ["Welcome members", "Üyeleri karşıla", "يېڭى ئەزالارنى قارشى ئېلىش"],
    [
      "Greet new group members and people who send /start.",
      "Gruba katılanları ve /start yazanları adıyla karşıla.",
      "يېڭى ئەزالار ۋە /start يوللىغانلارنى ئىسمى بىلەن قارشى ئېلىڭ.",
    ],
    {
      message: [
        "Welcome, {name}! Read the pinned guide and introduce yourself.",
        "Hoş geldin {name}! Sabitlenmiş rehberi oku ve kendini tanıt.",
        "خۇش كەلدىڭىز {name}، چوققىلانغان قوللانمىنى ئوقۇپ ئۆزىڭىزنى تونۇشتۇرۇڭ.",
      ],
    },
  ],
  [
    "keyword",
    ["Support intake", "Destek talebi", "ياردەم تەلىپى"],
    [
      "Ask anyone who sends /help for details without collecting passwords.",
      "/help mesajına yanıt verip parola istemeden sorun ayrıntılarını sor.",
      "/help يوللىغانلاردىن مەخپىي نومۇر سورىماي مەسىلىنى چۈشەندۈرۈشنى تەلەپ قىلىڭ.",
    ],
    {
      source: "/help",
      dedupe: false,
      message: [
        "Hi {name}, what happened and what did you expect? Please leave out passwords and access codes.",
        "Merhaba {name}, ne oldu ve ne bekliyordun? Parola veya erişim kodu gönderme.",
        "ياخشىمۇسىز {name}، نېمە بولدى؟ قانداق نەتىجە كۈتكەنىدىڭىز؟ مەخپىي نومۇر ياكى كود ئەۋەتمەڭ.",
      ],
    },
  ],
  [
    "rss",
    ["Launch alerts", "Fırlatma bildirimleri", "ئالەمگە قويۇپ بېرىش ئۇقتۇرۇشى"],
    [
      "Filter NASA headlines for launches. Wait 10 minutes and check the story still exists.",
      "NASA akışında fırlatma haberlerini bul. 10 dakika bekleyip haberi tekrar kontrol et.",
      "NASA دىكى قويۇپ بېرىش خەۋەرلىرىنى سۈزۈپ، 10 مىنۇتتىن كېيىن قايتا تەكشۈرۈڭ.",
    ],
    {
      source: nasaFeed,
      include: "launch, liftoff",
      delay: 10,
      tasks: [],
      language: "",
      message: "{title}\n{link}",
      volume: 12,
      kept: 2,
    },
  ],
  [
    "webhook",
    ["Website updates", "Site güncellemeleri", "تور بېكەت يېڭىلانمىلىرى"],
    [
      "Turn a local webhook into a post. Route urgent updates to review and save the rest as drafts.",
      "Yerel webhook ile gönderi oluştur. Acil haberleri onaya, diğerlerini taslağa gönder.",
      "يەرلىك webhook ئارقىلىق يازما قۇرۇڭ. جىددىي ئۇچۇرلارنى تەستىققا، باشقىلىرىنى لايىھەگە يوللاڭ.",
    ],
    {
      branch: "urgent",
      alternate: "review",
      delivery: "draft",
      message: "{title}\n\n{body}\n{link}",
    },
  ],
];
const starterMessages = [
  [
    ["News update", "Haber", "خەۋەر"],
    [
      "[Headline]\n\nWhat happened: [Summary]\nWhy it matters: [Context]\n\nSource: [Link]",
      "[Başlık]\n\nNe oldu: [Özet]\nNeden önemli: [Bağlam]\n\nKaynak: [Bağlantı]",
      "[ماۋزۇ]\n\nنېمە بولدى؟ [قىسقىچە بايان]\nنېمىشقا مۇھىم؟ [سەۋەب]\n\nمەنبە: [ئۇلانما]",
    ],
  ],
  [
    ["Class reminder", "Ders hatırlatması", "دەرس ئەسكەرتمىسى"],
    [
      "Our next class is [date] at [time].\nTopic: [topic]\nJoin here: [link]",
      "Sonraki ders [tarih] saat [saat].\nKonu: [konu]\nKatılım: [bağlantı]",
      "كېيىنكى دەرس [چېسلا] سائەت [ۋاقىت] تا.\nتېما: [تېما]\nقاتنىشىش: [ئۇلانما]",
    ],
  ],
  [
    ["Event invitation", "Etkinlik daveti", "پائالىيەت تەكلىپى"],
    [
      "Join us for [event]!\nWhen: [date and time]\nWhere: [location]\nRegister: [link]",
      "[Etkinlik] için bize katıl!\nZaman: [tarih ve saat]\nYer: [konum]\nKayıt: [bağlantı]",
      "[پائالىيەت] كە قاتنىشىڭ!\nۋاقىت: [چېسلا ۋە سائەت]\nئورۇن: [ئادرېس]\nتىزىملىتىش: [ئۇلانما]",
    ],
  ],
  [
    ["Release notes", "Sürüm notları", "نەشر خاتىرىسى"],
    [
      "[Product] [version] is ready.\n\nNew: [feature]\nFixed: [issue]\nDownload: [link]",
      "[Ürün] [sürüm] hazır.\n\nYeni: [özellik]\nDüzeltme: [sorun]\nİndir: [bağlantı]",
      "[مەھسۇلات] [نەشر] تەييار.\n\nيېڭىلىق: [ئىقتىدار]\nتۈزىتىلگەن: [مەسىلە]\nچۈشۈرۈش: [ئۇلانما]",
    ],
  ],
  [
    ["Community question", "Topluluk sorusu", "جامائەت سوئالى"],
    [
      "What should we cover next?\nA. [Option]\nB. [Option]\nC. [Option]\nShare your pick in the comments.",
      "Sırada ne olsun?\nA. [Seçenek]\nB. [Seçenek]\nC. [Seçenek]\nYorumlarda paylaş.",
      "كېيىنكى تېما نېمە بولسۇن؟\nA. [تاللاش]\nB. [تاللاش]\nC. [تاللاش]\nپىكرىڭىزنى يېزىڭ.",
    ],
  ],
  [
    ["Schedule change", "Program değişikliği", "ۋاقىت ئۆزگىرىشى"],
    [
      "[Event] has moved from [old time] to [new time]. The updated details are here: [link]",
      "[Etkinlik] saati [eski saat] yerine [yeni saat] oldu. Ayrıntılar: [bağlantı]",
      "[پائالىيەت] ۋاقتى [كونا ۋاقىت] تىن [يېڭى ۋاقىت] قا ئۆزگەردى. تەپسىلاتى: [ئۇلانما]",
    ],
  ],
];
function instantiate(i) {
  const [kind, name, , settings] = starterFlows[i];
  const flow = {
    ...template(kind),
    ...structuredClone(settings),
    title: localCopy(name),
  };
  if (Array.isArray(flow.message)) flow.message = localCopy(flow.message);
  return flow;
}
let libraryTab = 0;
function templatesView() {
  const tabs = [
    ["workflows", starterFlows.length],
    ["messages", starterMessages.length],
    ["saved", ui.templates.length],
  ];
  const items =
    libraryTab === 0
      ? starterFlows.map(([kind, name, description], i) => {
          const r = instantiate(i);
          return `<article class="panel starter"><div class="row between"><small>${h(t(kind))}</small><small class="${r.tasks.length ? "usesAI" : ""}">${r.tasks.length ? r.kept + " " + h(t("perDay")) : h(lib("free"))}</small></div>${title(localCopy(name))}${note(localCopy(description))}<div class="row between"><small>${h(t(r.delivery))}</small>${b(lib("customize"), "starterFlow", "", i)}</div></article>`;
        })
      : libraryTab === 1
        ? starterMessages.map(
            ([name, copy], i) =>
              `<article class="panel starter">${title(localCopy(name))}<div class="copy" dir=auto>${h(localCopy(copy))}</div>${row(b("use", "starterMessage", "", i))}</article>`,
          )
        : ui.templates.map((x, i) =>
            panel(
              "<div dir=auto class=copy>" + h(x) + "</div>",
              row(b("use", "use", "", i), b("remove", "remove", "quiet", i)),
            ),
          );
  return (
    heading(
      "templates",
      row(b("importFlow"), b(lib("newMessage"), "template", "primary")),
    ) +
    `<div class="row libTabs">${tabs.map(([k, n], i) => b(lib(k) + " · " + n, "libraryTab", i === libraryTab ? "active" : "quiet", i)).join("")}</div>` +
    (libraryTab === 0 ? note(lib("safe")) : "") +
    (items.length
      ? "<div class=catalog>" + items.join("") + "</div>"
      : panel(note(lib("noSaved"))))
  );
}
function useCopy(body) {
  if (current()) return compose(false, body);
  modal(
    "templates",
    note(lib("draftInfo")),
    text("body", body),
    row(b("template", "saveText", "primary"), b("connect")),
  );
}
