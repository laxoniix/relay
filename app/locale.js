const translations = `
newsPlan|Every {minutes} minutes, check {count} sources for new stories.|Her {minutes} dakikada {count} kaynağı yeni haberler için kontrol et.|ھەر {minutes} مىنۇتتا {count} مەنبەنى يېڭى خەۋەرلەر ئۈچۈن تەكشۈرۈڭ.
reviewPlan|I’ll put each post in your queue for approval.|Her gönderiyi onayın için kuyruğa alacağım.|ھەر يازمىنى تەستىقلىشىڭىز ئۈچۈن نۆۋەتكە قوياي.
draftPlan|I’ll keep the results as drafts.|Sonuçları taslak olarak saklayacağım.|نەتىجىلەرنى لايىھە سۈپىتىدە ساقلايمەن.
publishPlan|New posts will go out automatically once you enable this.|Etkinleştirdiğinde yeni gönderiler otomatik yayımlanır.|قوزغاتقاندىن كېيىن يېڭى يازمىلار ئاپتوماتىك يوللىنىدۇ.
newsPromptHint|Try “Check AI sources for news” or “Welcome new members”.|“Yapay zekâ haberlerine bak” veya “Yeni üyeleri karşıla” yazmayı dene.|«سۈنئىي ئەقىل خەۋەرلىرىنى تەكشۈر» ياكى «يېڭى ئەزالارنى قارشى ئال» دەپ سىناپ بېقىڭ.
quickStart|Use suggested sources|Önerilen kaynakları kullan|تەۋسىيە قىلىنغان مەنبەلەرنى ئىشلىتىش
followup|What would you like to change?|Neyi değiştirmek istersin?|نېمىنى ئۆزگەرتمەكچىسىز؟
aiReady|Start with an idea|Bir fikirle başla|بىر پىكىردىن باشلاڭ
storyBody|A short preview of the story will appear here.|Haberin kısa önizlemesi burada görünür.|خەۋەرنىڭ قىسقىچە مەزمۇنى بۇ يەردە كۆرۈنىدۇ.
setupCLI|Install or sign in|Kurulum veya giriş|قاچىلاش ياكى كىرىش
requested|Your chosen provider will process this request.|Bu istek seçtiğin sağlayıcıya gönderilecek.|بۇ تەلەپ تاللىغان تەمىنلىگۈچىگە يوللىنىدۇ.
translateTo|Translate into|Çeviri dili|تەرجىمە تىلى
chooseLanguage|Choose a language|Dil seç|تىل تاللاڭ
otherLang|Other language…|Diğer dil…|باشقا تىل…
planning|Building your workflow…|Akış oluşturuluyor…|جەريان قۇرۇلۇۋاتىدۇ…
drafting|Writing your draft…|Taslak yazılıyor…|لايىھە يېزىلىۋاتىدۇ…
trying|Testing your workflow…|Akış deneniyor…|جەريان سىنىلىۋاتىدۇ…
checkingAuth|Checking sign-in…|Oturum kontrol ediliyor…|ھېسابات تەكشۈرۈلۈۋاتىدۇ…
readingFeeds|Checking the latest stories…|Son haberler kontrol ediliyor…|ئەڭ يېڭى خەۋەرلەر تەكشۈرۈلۈۋاتىدۇ…
validating|Checking setup…|Kurulum denetleniyor…|تەڭشەك تەكشۈرۈلۈۋاتىدۇ…
checkingRelease|Checking for updates…|Güncellemeler denetleniyor…|يېڭى نەشرى تەكشۈرۈلۈۋاتىدۇ…
stillWorking|Still waiting for a response|Yanıt bekleniyor|جاۋاب كۈتۈلۈۋاتىدۇ
installed|Installed|Yüklü sürüm|قاچىلانغان نەشرى
later|Later|Daha sonra|كېيىن
pickSources|Choose news sources|Haber kaynaklarını seç|خەۋەر مەنبەلىرىنى تاللاڭ
pickHelp|Pick up to six feeds. You can also paste your own public RSS or Atom URL.|En fazla altı kaynak seç veya kendi açık RSS ya da Atom adresini gir.|ئالتە مەنبە تاللاڭ ياكى ئاممىۋى RSS ياكى Atom ئادرېسىنى چاپلاڭ.
extraFeed|Other HTTPS feeds, separated by commas|Diğer HTTPS kaynakları, virgülle ayır|باشقا HTTPS مەنبەلىرىنى پەش بىلەن ئايرىڭ
useSources|Use these sources|Bu kaynakları kullan|تاللانغان مەنبەلەرنى ئىشلىتىش
needSources|Which sites should I check? Choose from the list or add a feed.|Hangi sitelere bakayım? Listeden seç veya bir kaynak ekle.|قايسى تور بېكەتلىرىنى تەكشۈرەي؟ تىزىملىكتىن تاللاڭ ياكى مەنبە قوشۇڭ.
editSources|Change sources|Kaynakları değiştir|مەنبەلەرنى ئۆزگەرتىش
checkSources|Check live headlines|Son başlıkları getir|يېڭى ماۋزۇلارنى تەكشۈرۈش
sampleSafe|Latest headline from each feed. Nothing is sent to Telegram or an AI provider.|Her kaynağın son başlığı. Telegram’a veya AI sağlayıcısına iletilmez.|ھەر مەنبەنىڭ ئاخىرقى ماۋزۇسى. تېلېگرامغا ياكى ئەقلىي مۇلازىمەتكە يوللانمايدۇ.
testStory|Test the first story|İlk haberi dene|تۇنجى خەۋەرنى سىناش
noTasks|No AI during runs|Çalışırken AI kullanılmaz|ئىجرا قىلغاندا ئەقلىي مۇلازىمەت ئىشلىتىلمەيدۇ
yes|Yes|Evet|ھەئە
no|No|Hayır|ياق
details|See all changes|Tüm değişiklikleri gör|بارلىق ئۆزگىرىشلەرنى كۆرۈش
customStep|Custom AI step|Özel AI adımı|خاس ئەقلىي باسقۇچ
customHelp|Describe how to change the text from the previous step. For example, keep only the three most important facts and end with a question.|Önceki adımın metnini nasıl değiştireceğini anlat. Örneğin en önemli üç bilgiyi tut ve bir soruyla bitir.|ئالدىنقى باسقۇچتىكى تېكىستنى قانداق ئۆزگەرتىشنى يېزىڭ. مەسىلەن، ئەڭ مۇھىم ئۈچ نۇقتىنى ساقلاپ، سوئال بىلەن ئاخىرلاشتۇرۇڭ.
newsExample|AI news|Yapay zekâ haberleri|سۈنئىي ئەقىل خەۋەرلىرى
newsPrompt|Check AI sources for news every 30 minutes. Summarize new stories, link the original and let me review before posting.|Her 30 dakikada yapay zekâ haberlerini kontrol et. Yeni haberleri Türkçe özetle, kaynak bağlantısını ekle ve yayımlamadan önce onayıma sun.|ھەر 30 مىنۇتتا سۈنئىي ئەقىل خەۋەرلىرىنى تەكشۈرۈڭ. يېڭى خەۋەرلەرنى ئۇيغۇرچە خۇلاسىلەپ، ئەسلى ئۇلانمىنى قوشۇپ، يوللاشتىن بۇرۇن ماڭا تەستىقلاتقۇزۇڭ.
testCLI|Check sign-in|Oturumu kontrol et|ھېساباتنى تەكشۈرۈش
cliOK|Signed in|Oturum açık|كىرىلدى
cliMissing|CLI not found. Install the selected provider’s CLI and restart Teleforge.|CLI bulunamadı. Seçtiğin sağlayıcının CLI aracını kurup uygulamayı yeniden başlat.|CLI تېپىلمىدى. تاللانغان مۇلازىمەتنىڭ CLI قورالىنى قاچىلاپ ئەپنى قايتا قوزغىتىڭ.
cliError|Check the selected CLI’s sign-in and version.|Seçili CLI oturumunu ve sürümünü kontrol et.|تاللانغان CLI ھېساباتى ۋە نەشرىنى تەكشۈرۈڭ.
cliTimeout|The CLI timed out. Try a shorter prompt.|CLI zaman aşımına uğradı. İstemi kısalt.|ۋاقىت توشتى. قىسقا كۆرسەتمە بىلەن سىناڭ.
promptHint|What should I do for you? You can start with a topic and refine the steps later.|Senin için ne yapayım? Bir konu yaz, adımları sonra düzenle.|سىز ئۈچۈن نېمە قىلاي؟ ئاۋۋال تېمىنى يېزىڭ، كېيىن باسقۇچلارنى ئۆزگەرتەلەيسىز.
every|Check every (minutes)|Kontrol sıklığı (dakika)|تەكشۈرۈش ئارىلىقى (مىنۇت)
suggested|Suggested workflow|Önerilen akış|تەۋسىيە قىلىنغان جەريان
listeningHistory|New posts will appear here as the bot receives them.|Bot yeni gönderileri aldıkça burada görünecek.|بوت يېڭى يازمىلارنى قوبۇل قىلغاندا بۇ يەردە كۆرۈنىدۇ.
searchChats|Search chats and messages|Sohbet ve mesaj ara|سۆھبەت ۋە ئۇچۇر ئىزدەش
allBots|All bots|Tüm botlar|بارلىق بوتلار
you|You|Sen|سىز
receiving|Updates on|Güncellemeler açık|يېڭىلانمىلار ئوچۇق
publishingOnly|Incoming updates off|Gelen güncellemeler kapalı|يېڭىلانمىلار تاقاق
notFound|No matching conversations|Eşleşen sohbet yok|ماس سۆھبەت تېپىلمىدى
noChats|New conversations will appear here.|Yeni sohbetler burada görünecek.|يېڭى سۆھبەتلەر بۇ يەردە كۆرۈنىدۇ.
replyAs|Reply as|Yanıtlayan|جاۋاب بەرگۈچى
moreReply|Attach media or draft with AI|Medya ekle veya AI ile yaz|مېدىيا قوشۇش ياكى ئەقلىي لايىھە يېزىش
sendMessage|Send|Gönder|يوللاش
connected|Connected bots|Bağlı botlar|ئۇلانغان بوتلار
another|Add another bot|Başka bot ekle|يەنە بوت قوشۇش
postLink|Paste a public or private Telegram post link, @handle or numeric ID. Invite links cannot identify a channel.|Herkese açık veya özel gönderi bağlantısını, @adını veya sayısal kimliği yapıştır. Davet bağlantıları kullanılamaz.|ئاشكارا ياكى شەخسىي يازما ئۇلانمىسى، @نامى ياكى رەقەملىك كىملىكنى چاپلاڭ. تەكلىپ ئۇلانمىسى بولمايدۇ.
codexAuth|Uses your desktop CLI sign-in.|Bilgisayarındaki CLI oturumunu kullanır.|كومپيۇتېردىكى CLI ھېساباتىنى ئىشلىتىدۇ.
keySaved|API key saved on this device.|API anahtarı bu cihazda kayıtlı.|API ئاچقۇچى بۇ ئۈسكۈنىگە ساقلاندى.
ownKey|Bring your own Google project key.|Kendi Google proje anahtarını kullan.|ئۆز Google تۈرىڭىزنىڭ ئاچقۇچىنى ئىشلىتىڭ.
configure|Set up|Kur|تەڭشەش
geminiConfig|Gemini settings|Gemini ayarları|Gemini تەڭشىكى
routeNote|AI steps send their input to the selected provider.|AI adımlarının girdileri seçilen sağlayıcıya gider.|ئەقلىي باسقۇچ مەزمۇنى تاللانغان تەمىنلىگۈچىگە يوللىنىدۇ.
today|Today’s activity|Bugünkü etkinlik|بۈگۈنكى پائالىيەت
providerLimits|Counts are informational. Your provider’s rates and limits still apply.|Sayılar bilgi amaçlıdır. Sağlayıcının ücretleri ve sınırları geçerlidir.|سانلار پەقەت ئۇچۇر ئۈچۈن. تەمىنلىگۈچىنىڭ ھەق ۋە چەكلىمىسى يەنىلا كۈچكە ئىگە.
getKit|Export the scheduler files|Zamanlayıcı dosyalarını çıkar|پىلانلاش ھۆججەتلىرىنى چىقىرىش
kitHelp|You need a Cloudflare account and Node.js 24 or newer. Choose a folder below, then open a terminal inside the new folder. No GitHub download is needed.|Cloudflare hesabı ve Node.js 24 veya üstü gerekir. Klasör seç, ardından yeni klasörde terminal aç. GitHub’dan indirme gerekmez.|Cloudflare ھېساباتى ۋە Node.js 24 ياكى يېڭى نەشرى كېرەك. ھۆججەت قىسقۇچىنى تاللاپ، يېڭى قىسقۇچتا تېرمىنال ئېچىڭ.
exportKit|Save setup files…|Kurulum dosyalarını kaydet…|قاچىلاش ھۆججەتلىرىنى ساقلاش…
kitSaved|Setup files saved|Kurulum dosyaları kaydedildi|قاچىلاش ھۆججەتلىرى ساقلاندى
createDB|Sign in and create the database|Oturum aç ve veritabanını oluştur|كىرىش ۋە سانلىق مەلۇمات ئامبىرى قۇرۇش
dbHelp|Run each command separately. Approve Wrangler in your browser, then copy the database ID from the second command.|Komutları sırayla çalıştır. Tarayıcıdan Wrangler’ı onayla ve ikinci komuttaki veritabanı kimliğini kopyala.|بۇيرۇقلارنى ئايرىم ئىجرا قىلىڭ. توركۆرگۈدە Wrangler نى تەستىقلاپ، ئىككىنچى بۇيرۇقتىن ئامبار كىملىكىنى كۆچۈرۈڭ.
deploy|Deploy your private Worker|Kendi Worker’ını dağıt|شەخسىي Worker نى ئورۇنلاشتۇرۇش
deployHelp|Open wrangler.toml in a text editor. Replace REPLACE_WITH_YOUR_DATABASE_ID with that ID, save, then run both commands. Keep the HTTPS workers.dev address.|wrangler.toml içinde REPLACE_WITH_YOUR_DATABASE_ID yerine kimliği yaz ve kaydet. İki komutu çalıştır. HTTPS workers.dev adresini sakla.|wrangler.toml ھۆججىتىدىكى REPLACE_WITH_YOUR_DATABASE_ID نى ئامبار كىملىكىگە ئالماشتۇرۇپ ساقلاڭ، ئاندىن ئىككى بۇيرۇقنى ئىجرا قىلىڭ. HTTPS workers.dev ئادرېسىنى ساقلاڭ.
secrets|Set three secrets|Üç gizli değer tanımla|ئۈچ مەخپىي قىممەتنى بەلگىلەش
secretsHelp|At the hidden prompts enter the channel ID including its minus sign, the matching BotFather token, then a new random access key of at least 32 characters. Keep these private. Use one Worker per channel.|Gizli istemlerde eksi işaretiyle kanal kimliğini, ilgili BotFather anahtarını ve en az 32 karakterlik rastgele yeni erişim anahtarını gir. Gizli tut. Her kanal için bir Worker kullan.|مەخپىي كىرگۈزۈش ئورنىغا مىنۇس بەلگىسى بار قانال كىملىكى، ماس BotFather ئاچقۇچى ۋە ئاز دېگەندە 32 ھەرپلىك ئىختىيارىي يېڭى ئاچقۇچنى كىرگۈزۈڭ. مەخپىي ساقلاڭ. ھەر قانالغا بىر Worker ئىشلىتىڭ.
finishCloud|Select the channel below. Enter the Worker URL and access key. Connect, then schedule a private test with cloud delivery selected and approval off. Refresh status in Queue.|Aşağıdan kanalı seç. Worker adresini ve erişim anahtarını gir. Bağlan, onayı kapatıp bulutta özel bir deneme planla. Kuyrukta durumu yenile.|تۆۋەندىن قانالنى تاللاپ، Worker ئادرېسى ۋە ئاچقۇچنى كىرگۈزۈڭ. ئۇلانغاندىن كېيىن بۇلۇتنى تاللاپ تەستىقنى تاقاپ سىناق قىلىڭ. نۆۋەت بېتىدە ھالەتنى يېڭىلاڭ.
cloudLimits|Cloud jobs store scheduled text in D1. Recurring jobs use UTC intervals. Media and workflows stay local. Cancel remote schedules before disconnecting.|Planlanan metinler D1’de saklanır. Tekrarlar UTC aralıklarıyla çalışır. Medya ve akışlar yerelde kalır. Bağlantıyı kesmeden önce bulut planlarını iptal et.|پىلانلانغان تېكىست D1 دا ساقلىنىدۇ. تەكرار ۋەزىپە UTC بويىچە ئىجرا بولىدۇ. مېدىيا ۋە جەريان يەرلىكتە قالىدۇ. ئۈزۈشتىن ئىلگىرى بۇلۇت پىلانىنى بىكار قىلىڭ.
copyCommand|Copy|Kopyala|كۆچۈرۈش
aiNote|Use a key from your own Google project. Leave the key blank to keep the saved key.|Kendi Google projenin anahtarını kullan. Kayıtlı anahtarı korumak için alanı boş bırak.|ئۆز Google تۈرىڭىزنىڭ ئاچقۇچىنى ئىشلىتىڭ. ساقلانغان ئاچقۇچنى ساقلاپ قېلىش ئۈچۈن بوش قويۇڭ.
importFlow|Import template|Şablon içe aktar|قېلىپ كىرگۈزۈش
exportFlow|Export template|Şablon dışa aktar|قېلىپ چىقىرىش
copy|Copy JSON|JSON kopyala|JSON نى كۆچۈرۈش
copied|Copied|Kopyalandı|كۆچۈرۈلدى
templatePrivacy|Only step types, order and counts are shared. Re-enter your sources, message and destination. Imports default to review.|Yalnızca adım türleri, sırası ve sayılar paylaşılır. Kaynak, mesaj ve hedefi yeniden gir. İçe aktarılanlar onay bekler.|پەقەت باسقۇچ تۈرى، تەرتىپى ۋە سانى ئورتاقلىشىدۇ. مەنبە، ئۇچۇر ۋە نىشاننى قايتا كىرگۈزۈڭ.
exampleHeadline|Morning briefing|Sabah özeti|ئەتىگەنلىك خەۋەرلەر
setupFirst|Save the draft, then connect your bot and channel before enabling.|Önce taslağı kaydet. Etkinleştirmeden önce botu ve kanalı bağla.|ئاۋۋال لايىھەنى ساقلاپ، قوزغىتىشتىن بۇرۇن بوت ۋە قانالنى ئۇلاڭ.
builder|Automation studio|Otomasyon stüdyosu|ئاپتوماتلاشتۇرۇش
builderIntro|Describe a workflow or choose a trigger. Test it with sample data before enabling it.|Bir akış tarif et veya tetikleyici seç. Etkinleştirmeden önce örnek veriyle dene.|جەرياننى تەسۋىرلەڭ ياكى قوزغاتقۇچ تاللاڭ. ئاۋۋال ئۈلگە سانلىق مەلۇماتتا سىناڭ.
promptStart|Build with AI|Yapay zekâ ile kur|سۈنئىي ئەقىل بىلەن قۇرۇش
recipes|Start with a trigger|Tetikleyiciyle başla|قوزغاتقۇچ تاللاش
rss|RSS / Atom|RSS / Atom|RSS / Atom
daily|Daily schedule|Günlük plan|كۈندىلىك پىلان
keyword|Keyword reply|Anahtar kelime yanıtı|ئاچقۇچلۇق سۆزگە جاۋاب
welcome|Welcome|Karşılama|قارشى ئېلىش
webhook|Local webhook|Yerel webhook|يەرلىك webhook
exampleMessage|Good morning!|Günaydın!|خەيرلىك ئەتىگەن!
helpReply|How can we help?|Nasıl yardımcı olabiliriz?|قانداق ياردەم كېرەك؟
welcomeReply|Welcome, {name}!|Hoş geldin, {name}!|خۇش كەلدىڭىز، {name}!
aiBuilder|AI builder|AI oluşturucu|ئەقلىي قۇرغۇچ
simple|Simple|Basit|ئاددىي
visual|Visual|Görsel|كۆرۈنۈشلۈك
back|Back|Geri|قايتىش
saveDraft|Save paused|Duraklatılmış kaydet|توختىتىپ ساقلاش
enable|Enable|Etkinleştir|قوزغىتىش
enabled|Active|Etkin|ئىجرا بولۇۋاتىدۇ
paused|Paused|Duraklatıldı|توختىتىلدى
pause|Pause|Duraklat|توختىتىش
test|Test run|Test et|سىناق
sample|Sample event|Örnek olay|ئۈلگە ۋەقە
samplePrompt|Every day at 09:00 prepare a short welcome message for review.|Her gün 09:00’da kısa bir hoş geldin mesajı hazırlayıp onaya gönder.|ھەر كۈنى 09:00 دا قىسقا سالام خېتى تەييارلاپ تەستىققا سۇنۇڭ.
generatePlan|Generate workflow|Akış oluştur|جەريان قۇرۇش
aiPlanNote|One AI request. Review the proposed changes before enabling. Never paste secrets.|Bir AI isteği. Açmadan önce değişiklikleri incele. Gizli anahtar girme.|بىر قېتىملىق تەلەپ. ئاۋۋال ئۆزگىرىشلەرنى تەكشۈرۈڭ. مەخپىي ئاچقۇچ كىرگۈزمەڭ.
changes|Proposed changes|Önerilen değişiklikler|تەكلىپ قىلىنغان ئۆزگىرىشلەر
checkDraft|Check sources, message and destination. Nothing is active yet.|Kaynağı, iletiyi ve hedefi denetle. Öneri henüz etkin değil.|مەنبە، ئۇچۇر ۋە نىشاننى تەكشۈرۈڭ. تەكلىپ تېخى قوزغىتىلمىدى.
undo|Undo|Geri al|بىكار قىلىش
flowTitle|Workflow name|Akış adı|جەريان ئىسمى
trigger|Trigger|Tetikleyici|قوزغاتقۇچ
feedURL|Feed URLs · one HTTPS address per line|Akış adresleri · her satıra bir HTTPS adresi|ھەر قۇرغا بىر HTTPS مەنبە ئادرېسى
firstFeed|First sync holds one preview and skips older items. Use public HTTPS feeds only.|İlk kontrolde bir örnek onaya gelir, eski öğeler atlanır. Herkese açık HTTPS kullan.|تۇنجى تەكشۈرۈشتە بىر ئەۋرىشكە تەستىققا سۇنۇلىدۇ. ئاممىۋى HTTPS ئىشلىتىڭ.
welcomeNote|Runs on private /start and new group members.|Özel /start ve gruba yeni katılanlar için çalışır.|شەخسىي /start ۋە يېڭى گۇرۇپپا ئەزالىرى ئۈچۈن.
webhookNote|Enable to get a private loopback URL and access key.|Yerel adres ve erişim anahtarı için etkinleştir.|يەرلىك ئادرېس ۋە ئاچقۇچ ئېلىش ئۈچۈن قوزغىتىڭ.
include|Include any · commas|Şunlardan biri · virgülle|ئۆز ئىچىگە ئالغانلار
exclude|Exclude any · commas|Hariç tut · virgülle|چىقىرىۋېتىش
filters|Filters|Filtreler|سۈزگۈچ
all|All events|Tüm olaylar|بارلىق ۋەقەلەر
dedupe|Skip duplicates|Tekrarları atla|تەكرارنى ئاتلاش
delay|Wait in minutes|Bekleme (dakika)|كۈتۈش (مىنۇت)
aiSteps|AI steps|AI adımları|ئەقلىي باسقۇچلار
summarize|Summarize|Özetle|خۇلاسىلەش
translate|Translate|Çevir|تەرجىمە
rewrite|Rewrite|Yeniden yaz|قايتا يېزىش
rank|Rank|Puanla|باھالاش
moderate|Moderate|Denetle|تەكشۈرۈش
combine|Combine tasks into one call|Tek istekte birleştir|بىر تەلەپكە بىرلەشتۈرۈش
style|Style and instructions|Üslup ve talimatlar|ئۇسلۇب ۋە كۆرسەتمە
message|Message template|Mesaj şablonu|ئۇچۇر قېلىپى
branch|If text contains|Metin şunu içerirse|تېكىست ئۆز ئىچىگە ئالسا
alternate|Alternate action|Diğer işlem|باشقا مەشغۇلات
target|Destination|Hedef|نىشان
directNote|Reply in the originating chat. Requires incoming updates.|Gelen sohbete yanıt verir. Güncellemeler açık olmalı.|ئەسلى سۆھبەتتە جاۋاب بېرىدۇ. يېڭىلانمىلارنى ئېچىڭ.
draft|Draft|Taslak|دەسلەپكى نۇسخا
dragNote|Drag AI steps to reorder them. Click a step to edit its settings.|AI adımlarını sürükleyerek sırala. Düzenlemek için tıkla.|ئەقلىي باسقۇچلارنى سۆرەپ رەتلەڭ. تەھرىرلەش ئۈچۈن چېكىڭ.
volume|Events per day|Günlük olay|كۈندىلىك سان
kept|After filters|Filtreden sonra|سۈزۈلگەندىن كېيىن
noAI|Remove AI steps|AI adımlarını kaldır|ئەقلىي باسقۇچنى چىقىرىش
perDay|AI requests / day|AI isteği / gün|كۈندىلىك ئەقلىي تەلەپ
oneCall|Estimated before caching. Prompt edits count separately.|Önbellek öncesi tahmin. İstemler ayrı sayılır.|غەملەشتىن ئىلگىرىكى مۆلچەر. كۆرسەتمە ئايرىم ھېسابلىنىدۇ.
provider|AI provider|AI sağlayıcısı|سۈنئىي ئەقىل تەمىنلىگۈچى
cliNote|Codex uses your desktop CLI sign-in. Prompts and enabled AI inputs go to the selected provider. No fallback unless enabled.|Codex masaüstü CLI oturumunu kullanır. İstemler ve AI verisi seçilen sağlayıcıya gönderilir. Yedek varsayılan olarak kapalıdır.|Codex كومپيۇتېردىكى CLI ھېسابىڭىزنى ئىشلىتىدۇ. مەزمۇن تاللانغان تەمىنلىگۈچىگە يوللىنىدۇ.
fallback|Allow fallback to my Gemini project|Gerekirse Gemini projeme geç|زۆرۈر بولسا Gemini غا ئالماشتۇرۇش
caching|Reuse identical AI results today|Aynı AI sonuçlarını bugün tekrar kullan|تەكرار نەتىجىنى قايتا ئىشلىتىش
hits|Cache hits|Önbellek isabeti|غەملەنگەن نەتىجە
normal|Normal|Normal|نورمال
duplicate|Duplicate|Tekrar|تەكرار
withdrawn|Withdrawn|Kaldırıldı|قايتۇرۇۋېلىندى
quota|AI limit|AI sınırı|ئەقلىي چەك
scenario|Scenario|Senaryo|سىنارىيە
liveTest|Run real AI steps against this sample|Örneği gerçek AI adımlarıyla çalıştır|ئۈلگىدە ھەقىقىي ئەقلىي باسقۇچلارنى ئىجرا قىلىش
runTest|Run test|Testi çalıştır|سىناش
liveResult|AI test only. No message sent.|Yalnızca AI testi. Mesaj gönderilmedi.|پەقەت ئەقلىي سىناق. يوللانمىدى.
dryResult|Preview only. No AI calls or delivery.|Önizleme. AI isteği veya gönderim yok.|پەقەت كۆرۈپ بېقىش. تەلەپ ۋە يوللاش يوق.
keywordMiss|Keyword not found|Anahtar kelime yok|ئاچقۇچلۇق سۆز يوق
filtered|Filtered out|Filtrelendi|سۈزۈلدى
needsListen|Enable incoming updates for this bot first.|Önce bu bot için güncellemeleri aç.|ئاۋۋال بوتنىڭ يېڭىلانمىسىنى ئېچىڭ.
activation|Runs locally while Teleforge is open. AI inputs go to your provider. Automatic publishing skips manual review.|Teleforge açıkken çalışır. AI verisi sağlayıcıya gider. Otomatik gönderim onayı atlar.|Teleforge ئوچۇق ۋاقتىدا ئىشلەيدۇ. مەزمۇن تەمىنلىگۈچىگە يوللىنىدۇ. ئاپتوماتىك يوللاش تەستىقتىن ئۆتمەيدۇ.
duplicateFlow|Duplicate|Kopyala|كۆپەيتىش
stopNote|Discard pending unsent events for this workflow? Existing reviews remain.|Bekleyen olaylar silinsin mi? Onaydakiler kalır.|كۈتۈۋاتقان ۋەقەلەر ئۆچۈرۈلسۇنمۇ؟ تەستىقتىكىلەر ساقلىنىدۇ.
preparing|Preparing|Hazırlanıyor|تەييارلىنىۋاتىدۇ
held|Held for manual review|Elle inceleme gerekiyor|قولدا تەكشۈرۈش كېرەك
feedError|Check the public HTTPS feed address.|Açık HTTPS akışını denetle.|ئاممىۋى HTTPS ئادرېسىنى تەكشۈرۈڭ.
hookFailed|Local port 47825 is unavailable.|47825 bağlantı noktası kullanılamıyor.|47825 ئېغىزى بوش ئەمەس.
hookDetails|Webhook details|Webhook bilgileri|Webhook ئۇچۇرى
hookHelp|Send POST JSON with title, body and link. Keep the authorization value secret.|title, body, link içeren JSON gönder. Anahtarı gizli tut.|title، body، link بىلەن JSON يوللاڭ. ئاچقۇچنى مەخپىي ساقلاڭ.
manager|Manager bot|Yönetici bot|باشقۇرغۇچى بوت
managerNote|Connect your own manager bot, enable Bot Management Mode in BotFather and turn on incoming updates. Only trust a manager you control. It can retrieve the new bot’s token.|BotFather’da Bot Management Mode ve gelen güncellemeleri aç. Kendi yöneticini bağla. Yönetici yeni botun anahtarını alabilir.|ئۆزىڭىزنىڭ باشقۇرغۇچى بوتىنى ئۇلاپ BotFather دا Bot Management Mode ۋە يېڭىلانمىلارنى ئېچىڭ. باشقۇرغۇچى يېڭى بوتنىڭ ئاچقۇچىنى ئالالايدۇ.
displayName|Display name|Görünen ad|كۆرۈنمە ئىسىم
username|Username|Kullanıcı adı|ئىشلەتكۈچى نامى
openTelegram|Confirm in Telegram|Telegram’da onayla|Telegram دا تەستىقلاش
refreshManaged|Refresh managed bots|Yönetilen botları yenile|باشقۇرۇلىدىغان بوتلارنى يېڭىلاش
enableManager|Enable Bot Management Mode in BotFather.|BotFather’da Bot Management Mode’u etkinleştir.|BotFather دا باشقۇرۇش ھالىتىنى ئېچىڭ.
trust|Grant management access to|Yönetim yetkisini ver|باشقۇرۇش ھوقۇقى بېرىش
afterConfirm|Refresh after Telegram confirms creation.|Telegram onayından sonra yenile.|Telegram تەستىقلىغاندىن كېيىن يېڭىلاڭ.
owner|Owner|Sahip|ئىگىسى
importBot|Connect this bot|Bu botu bağla|بۇ بوتنى ئۇلاش
attach|Attach media|Medya ekle|مېدىيا قوشۇش
mediaNote|Up to 10 items. Photos 10 MB, other files 50 MB each. Captions up to 1,024 characters.|En fazla 10 öğe. Fotoğraf 10 MB, diğer dosyalar 50 MB. Açıklama en fazla 1.024 karakter.|10 دانىگىچە. سۈرەت 10 MB، باشقا ھۆججەت 50 MB. چۈشەندۈرۈش 1024 ھەرپ.
mediaLimit|Check attachment size, count and file access.|Dosya boyutu, sayısı ve erişimi denetle.|ھۆججەت چوڭلۇقى، سانى ۋە ھوقۇقىنى تەكشۈرۈڭ.
albumError|Group photos and videos, audio only or documents only. Send GIFs separately.|Fotoğraf ve videoları, sesleri veya belgeleri kendi gruplarında gönder. GIF ayrı olmalı.|سۈرەت ۋە سىن، ئاۋاز ياكى ھۆججەتنى ئايرىم گۇرۇپپىلاڭ. GIF نى ئايرىم يوللاڭ.
localMedia|Media schedules run locally.|Medya planları yerel çalışır.|مېدىيا يەرلىكتە يوللىنىدۇ.
photo|Photo|Fotoğraf|سۈرەت
document|File|Dosya|ھۆججەت
video|Video|Video|سىن
audio|Audio|Ses|ئاۋاز
animation|GIF|GIF|GIF
close|Close|Kapat|تاقاش
channels|Channels|Kanallar|قاناللار
queue|Queue|Kuyruk|نۆۋەت
flows|Automations|Otomasyonlar|ئاپتوماتلاشتۇرۇش
inbox|Inbox|Gelen kutusu|خەت ساندۇقى
templates|Templates|Şablonlar|قېلىپلار
settings|Settings|Ayarlar|تەڭشەك
general|General|Genel|ئومۇمىي
appearance|Appearance|Görünüm|كۆرۈنۈش
bots|Bots|Botlar|بوتلار
hosting|Hosting|Barındırma|مۇلازىمېتىر
updates|Updates|Güncellemeler|يېڭىلانمىلار
ai|AI usage|Yapay zekâ kullanımı|سۈنئىي ئەقىل ئىشلىتىش
language|Language|Dil|تىل
interface|Interface language|Arayüz dili|ئارايۈز تىلى
rtl|Changes apply immediately on this device.|Değişiklikler bu cihazda hemen uygulanır.|ئۆزگەرتىشلەر بۇ ئۈسكۈنىدە دەرھال كۈچكە ئىگە بولىدۇ.
local|Local|Yerel|يەرلىك
remote|24/7 cloud|7/24 bulut|24 سائەتلىك بۇلۇت
localNote|Runs on this computer while Teleforge is open and awake. No cloud account required.|Teleforge açıkken ve bilgisayar uyumuyorken çalışır. Bulut hesabı gerekmez.|Teleforge ئوچۇق، كومپيۇتېر ئويغاق بولغاندا ئىشلەيدۇ. بۇلۇت ھېسابى ھاجەتسىز.
cloudNote|Optional. Run scheduled text posts on your own Cloudflare Worker when your computer sleeps. Only posts explicitly sent to the cloud leave this device for hosting.|İsteğe bağlı. Bilgisayar uyurken zamanlanmış metinleri kendi Cloudflare Worker servisinle gönder. Yalnızca seçilen iletiler buluta yüklenir.|ئىختىيارىي. كومپيۇتېر تاقالغاندا ئۆزىڭىزنىڭ Cloudflare Worker مۇلازىمىتىدە ۋاقىتلىق يازمىلارنى يوللاڭ. پەقەت تاللانغان يازمىلار بۇلۇتقا يوللىنىدۇ.
guide|Setup guide|Kurulum rehberi|قاچىلاش قوللانمىسى
connect|Connect bot|Bot bağla|بوت ئۇلاش
connectNow|Connect an existing bot|Mevcut botu bağla|بار بولغان بوتنى ئۇلاش
managed|Create a managed bot|Yönetilen bot oluştur|باشقۇرۇلىدىغان بوت قۇرۇش
tokenLabel|BotFather token|BotFather anahtarı|BotFather بەلگىسى
secret|Encrypted using the system credential store. Teleforge checks identity and webhook status without replacing an existing webhook.|Sistem anahtarlığıyla şifrelenir. Teleforge kimliği ve webhook durumunu kontrol eder, mevcut webhook değişmez.|سىستېما ئاچقۇچ ئامبىرى بىلەن شىفىرلىنىدۇ. Teleforge كىملىك ۋە webhook ھالىتىنى تەكشۈرىدۇ، ئەسلى تەڭشەك ئۆزگەرمەيدۇ.
channel|Channel|Kanal|قانال
add|Add channel|Kanal ekle|قانال قوشۇش
verify|Verify access|Erişimi doğrula|ھوقۇقنى تەكشۈرۈش
admin|Add this bot as an administrator with Post Messages enabled. Enter a public @username or private numeric channel ID.|Botu mesaj gönderme hakkıyla yönetici yap. Kanalın @kullanıcı adını veya sayısal kimliğini gir.|بوتنى ئۇچۇر يوللاش ھوقۇقى بار باشقۇرغۇچى قىلىڭ. قانالنىڭ @نامى ياكى سانلىق كىملىكىنى كىرگۈزۈڭ.
bot|Publishing bot|Gönderen bot|يوللىغۇچى بوت
empty|Your channel desk|Kanal masan|قانال ئۈستىلى
intro|Connect a bot, choose a channel and publish from your desktop.|Bir bot bağla, kanal seç ve masaüstünden yayınla.|بوت ئۇلاڭ، قانال تاللاڭ ۋە ئۈستەل يۈزىدىن يوللاڭ.
demo|Explore sample channel|Örnek kanalı incele|ئۈلگە قانالنى كۆرۈش
demoNote|Sample data · No Telegram messages will be sent|Örnek veri · Telegram’a mesaj gönderilmez|ئۈلگە سانلىق مەلۇمات · Telegram غا يوللانمايدۇ
exit|Exit preview|Önizlemeden çık|ئالدىن كۆرۈشتىن چىقىش
compose|New post|Yeni gönderi|يېڭى يازما
write|Write a post…|Gönderi yaz…|يازما يېزىڭ…
publish|Publish now|Şimdi yayınla|ھازىر يوللاش
confirm|Publish this message to|Bu mesajı yayınla|بۇ ئۇچۇرنى تۆۋەندىكى ئورۇنغا يوللامسىز
schedule|Schedule|Planla|ۋاقىت بەلگىلەش
review|Review|İncele|تەكشۈرۈش
cancel|Cancel|Vazgeç|ۋاز كېچىش
remove|Remove|Kaldır|ئۆچۈرۈش
save|Save|Kaydet|ساقلاش
edit|Edit|Düzenle|تەھرىرلەش
pin|Pin|Sabitle|چوققىلاش
unpin|Unpin|Sabitlemeyi kaldır|چوققىدىن چۈشۈرۈش
delete|Delete|Sil|ئۆچۈرۈش
confirmChange|Apply this change on Telegram?|Telegram’da bu değişikliği uygula?|بۇ ئۆزگەرتىش Telegram دا قوللىنىلسۇنمۇ؟
history|Channel history starts with posts sent or received by Teleforge. Enable incoming updates in Settings for new activity.|Geçmiş, Teleforge üzerinden gönderilen veya alınan iletilerle başlar. Yeni etkinlikler için ayarlardan güncellemeleri aç.|تارىخ Teleforge ئارقىلىق يوللانغان ياكى قوبۇل قىلىنغان يازمىلاردىن باشلىنىدۇ. تەڭشەكتىن يېڭىلانمىلارنى ئېچىڭ.
none|Nothing here yet|Henüz bir şey yok|ھازىرچە يوق
listening|Receive updates|Güncellemeleri al|يېڭىلانمىلارنى قوبۇل قىلىش
hook|Another app has a webhook. Publishing only.|Başka bir uygulamanın webhook’u var. Yalnızca gönderim.|باشقا ئەپتە webhook بار. پەقەت يوللاشقا بولىدۇ.
listenNote|Only enable if no other app polls this bot. Teleforge will consume pending updates and store incoming messages locally.|Yalnızca başka uygulama bu botu dinlemiyorsa aç. Teleforge bekleyen güncellemeleri alır ve mesajları yerel olarak saklar.|باشقا ئەپ بۇ بوتنى ئىشلەتمىگەندىلا ئېچىڭ. Teleforge كۈتۈۋاتقان ئۇچۇرلارنى قوبۇل قىلىپ يەرلىكتە ساقلايدۇ.
disconnect|Disconnect|Bağlantıyı kes|ئۇلىنىشنى ئۈزۈش
forget|Remove this bot, its local posts and schedules? Remote jobs are not removed.|Botu, yerel iletileri ve planları kaldır? Buluttaki işler silinmez.|بوت ۋە يەرلىك يازما، پىلانلار ئۆچۈرۈلسۇنمۇ؟ بۇلۇتتىكى ۋەزىپىلەر ئۆچمەيدۇ.
inboxNote|Private messages appear after you enable updates in Settings → Bots.|Özel mesajlar Ayarlar → Botlar bölümünden güncellemeleri açtıktan sonra görünür.|تەڭشەك ← بوتلار بۆلىكىدە يېڭىلانمىلارنى ئاچقاندىن كېيىن شەخسىي ئۇچۇرلار كۆرۈنىدۇ.
reply|Reply|Yanıtla|جاۋاب بېرىش
once|Once|Bir kez|بىر قېتىم
day|Daily|Her gün|ھەر كۈنى
week|Weekly|Her hafta|ھەر ھەپتە
repeat|Repeat|Tekrar|تەكرارلاش
when|Date and time|Tarih ve saat|چېسلا ۋە ۋاقىت
approval|Hold for approval|Onay bekle|تەستىق كۈتۈش
waiting|Scheduled|Planlandı|پىلانلاندى
sending|Sending|Gönderiliyor|يوللىنىۋاتىدۇ
sent|Sent|Gönderildi|يوللاندى
failed|Check Telegram before retrying|Tekrar denemeden Telegram’ı kontrol et|قايتا سىناشتىن ئىلگىرى Telegram نى تەكشۈرۈڭ
approve|Approve and send|Onayla ve gönder|تەستىقلاپ يوللاش
sync|Refresh cloud status|Bulut durumunu yenile|بۇلۇت ھالىتىنى يېڭىلاش
create|Create automation|Otomasyon oluştur|ئاپتوماتلاشتۇرۇش قۇرۇش
flowNote|Schedule a fixed message once, daily or weekly. Local schedules follow your computer’s clock. Missed runs send once on wake.|Sabit bir mesajı tek seferlik, günlük veya haftalık planla. Yerel planlar bilgisayar saatini izler. Kaçırılanlar uyanınca bir kez gönderilir.|مۇقىم ئۇچۇرنى بىر قېتىم، ھەر كۈن ياكى ھەر ھەپتە يوللاڭ. يەرلىك ۋاقىت ئىشلىتىلىدۇ. ئۆتكۈزۈۋەتكەنلىرى ئويغاندا بىر قېتىم يوللىنىدۇ.
template|Save template|Şablon kaydet|قېلىپ ساقلاش
use|Use|Kullan|ئىشلىتىش
mode|Delivery|Gönderim|يوللاش
themes|Theme|Tema|ئۇسلۇب
dark|Dark|Koyu|قارا
white|White|Beyaz|ئاق
paper|Paper|Kâğıt|قەغەز
accent|Accent color|Vurgu rengi|ئۇرغۇ رەڭگى
restore|Restore|Sıfırla|ئەسلىگە كەلتۈرۈش
density|Compact layout|Sıkı görünüm|ئىخچام كۆرۈنۈش
glass|Glass surfaces|Cam yüzeyler|ئەينەك يۈزلەر
font|Text size|Metin boyutu|خەت چوڭلۇقى
check|Check now|Şimdi denetle|ھازىر تەكشۈرۈش
auto|Check GitHub Releases daily|GitHub sürümlerini her gün denetle|GitHub نەشرىنى ھەر كۈنى تەكشۈرۈش
updateNote|Checks for stable releases. Downloads and installation are always manual.|Kararlı sürümleri denetler. İndirme ve kurulum elle yapılır.|مۇقىم نەشرىنى تەكشۈرىدۇ. چۈشۈرۈش ۋە قاچىلاش قولدا بولىدۇ.
available|Update available|Yeni sürüm var|يېڭى نەشرى بار
noRelease|No stable release published yet|Henüz kararlı sürüm yok|مۇقىم نەشرى تېخى يوق
current|Up to date|Güncel|ئەڭ يېڭى نەشرى
open|Open releases|Sürümleri aç|نەشرىنى كۆرۈش
connectCloud|Connect Worker|Worker bağla|Worker ئۇلاش
key|Private access key|Özel erişim anahtarı|شەخسىي ئۇلىنىش ئاچقۇچى
generate|Draft with AI|Yapay zekâ ile yaz|سۈنئىي ئەقىل بىلەن يېزىش
prompt|Describe what to write|Ne yazılacağını tarif et|نېمە يېزىشنى چۈشەندۈرۈڭ
model|Gemini model|Gemini modeli|Gemini مودېلى
used|Requests today|Bugünkü istekler|بۈگۈنكى تەلەپلەر
invalid|Check the fields and try again.|Alanları kontrol edip tekrar dene.|كىرگۈزگەنلەرنى تەكشۈرۈپ قايتا سىناڭ.
token|Check your BotFather token.|BotFather anahtarını kontrol et.|BotFather بەلگىسىنى تەكشۈرۈڭ.
keychain|Unlock your system keychain or enable a secure credential store.|Sistem anahtarlığını aç veya güvenli anahtar deposunu etkinleştir.|سىستېما ئاچقۇچ ئامبىرىنى ئېچىڭ.
permissions|Check the channel and the bot’s administrator permissions.|Kanalı ve botun yönetici yetkilerini kontrol et.|قانال ۋە بوتنىڭ باشقۇرۇش ھوقۇقىنى تەكشۈرۈڭ.
conflict|Another service receives updates. Use publishing only.|Başka bir servis güncellemeleri alıyor. Yalnızca yayınla.|باشقا مۇلازىمەت ئۇچۇر قوبۇل قىلىۋاتىدۇ. پەقەت يوللاشنى ئىشلىتىڭ.
limited|Limit reached. Try later.|Sınıra ulaşıldı. Sonra dene.|چەككە يەتتى. كېيىن سىناڭ.
network|Unable to verify the result. Check your connection.|Sonuç doğrulanamadı. Bağlantını kontrol et.|نەتىجىنى تەكشۈرەلمىدى. ئۇلىنىشنى تەكشۈرۈڭ.
telegram|Telegram rejected the request. Check bot access and message details.|Telegram isteği reddetti. Yetkileri ve mesajı denetle.|Telegram تەلەپنى رەت قىلدى. ھوقۇق ۋە ئۇچۇرنى تەكشۈرۈڭ.
cloudBusy|Cancel remote jobs before changing hosting.|Sunucuyu değiştirmeden önce bulut işlerini iptal et.|مۇلازىمېتىرنى ئۆزگەرتىشتىن بۇرۇن بۇلۇت ۋەزىپىلىرىنى بىكار قىلىڭ.
cloudError|Check the Worker URL, key, bot and channel.|Worker adresini, anahtarı, botu ve kanalı kontrol et.|Worker ئادرېسى، ئاچقۇچ، بوت ۋە قانالنى تەكشۈرۈڭ.
storage|Could not access local data.|Yerel verilere erişilemedi.|يەرلىك سانلىق مەلۇماتنى زىيارەت قىلالمىدى.
aiError|Check your Gemini API key and model.|Gemini anahtarını ve modeli kontrol et.|Gemini ئاچقۇچى ۋە مودېلىنى تەكشۈرۈڭ.
workflow|Plan with Gemini|Gemini ile planla|Gemini بىلەن پىلانلاش
instruction|Describe a text post, the time and how often it should run. Review before scheduling.|Gönderiyi, saati ve sıklığı tarif et. Planlamadan önce gözden geçir.|يازما، ۋاقىت ۋە قېتىم سانىنى تەسۋىرلەڭ. پىلانلاشتىن بۇرۇن تەكشۈرۈڭ.
aiCost|One request to draft. Recurring sends use no AI.|Taslak için bir istek. Tekrarlanan gönderimler yapay zekâ kullanmaz.|لايىھەگە بىر تەلەپ كېتىدۇ. تەكرار يوللاشتا سۈنئىي ئەقىل ئىشلىتىلمەيدۇ.
done|Saved|Kaydedildi|ساقلاندى
`
  .trim()
  .split("\n")
  .map((row) => row.split("|"));
const strings = Object.fromEntries(
  translations.map(([key, ...values]) => [key, values]),
);
