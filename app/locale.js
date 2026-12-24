const translations = `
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
promptHint|What should happen? Describe a new flow or edit the current one.|Ne olsun? Yeni bir akış tarif et veya mevcut akışı değiştir.|يېڭى جەرياننى تەسۋىرلەڭ ياكى ھازىرقىنى ئۆزگەرتىڭ.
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
every|Check every (minutes)|Kontrol aralığı (dakika)|تەكشۈرۈش ئارىلىقى (مىنۇت)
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
testCLI|Check Codex sign-in|Codex oturumunu denetle|Codex ھېسابىنى تەكشۈرۈش
cliOK|Codex is signed in|Codex oturumu açık|Codex قا كىرىلدى
cliMissing|Install Codex CLI and restart Relay.|Codex CLI kurup Relay’i yeniden başlat.|Codex CLI نى قاچىلاپ قايتا قوزغىتىڭ.
cliError|Check Codex login and CLI version.|Codex oturumunu ve CLI sürümünü denetle.|Codex ھېسابى ۋە نەشرىنى تەكشۈرۈڭ.
cliTimeout|Codex timed out. Try a shorter prompt.|Codex zaman aşımı. İstemi kısalt.|ۋاقىت توشتى. قىسقا كۆرسەتمە سىناڭ.
fallback|Allow fallback to my Gemini project|Gerekirse Gemini projeme geç|زۆرۈر بولسا Gemini غا ئالماشتۇرۇش
caching|Reuse identical AI results today|Aynı AI sonuçlarını bugün tekrar kullan|تەكرار نەتىجىنى قايتا ئىشلىتىش
remaining|Requests left today|Bugün kalan istek|بۈگۈن قالغان تەلەپ
hits|Cache hits|Önbellek isabeti|غەملەنگەن نەتىجە
limitWarning|80% or more of the local budget used.|Yerel sınırın en az %80’i kullanıldı.|يەرلىك چەكنىڭ 80% ياكى كۆپرەكى ئىشلىتىلدى.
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
activation|Runs locally while Relay is open. AI inputs go to your provider. Automatic publishing skips manual review.|Relay açıkken çalışır. AI verisi sağlayıcıya gider. Otomatik gönderim onayı atlar.|Relay ئوچۇق ۋاقتىدا ئىشلەيدۇ. مەزمۇن تەمىنلىگۈچىگە يوللىنىدۇ. ئاپتوماتىك يوللاش تەستىقتىن ئۆتمەيدۇ.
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
localNote|Runs on this computer while Relay is open and awake. No cloud account required.|Relay açıkken ve bilgisayar uyumuyorken çalışır. Bulut hesabı gerekmez.|Relay ئوچۇق، كومپيۇتېر ئويغاق بولغاندا ئىشلەيدۇ. بۇلۇت ھېسابى ھاجەتسىز.
cloudNote|Optional. Run scheduled text posts on your own Cloudflare Worker when your computer sleeps. Only posts explicitly sent to the cloud leave this device for hosting.|İsteğe bağlı. Bilgisayar uyurken zamanlanmış metinleri kendi Cloudflare Worker servisinle gönder. Yalnızca seçilen iletiler buluta yüklenir.|ئىختىيارىي. كومپيۇتېر تاقالغاندا ئۆزىڭىزنىڭ Cloudflare Worker مۇلازىمىتىدە ۋاقىتلىق يازمىلارنى يوللاڭ. پەقەت تاللانغان يازمىلار بۇلۇتقا يوللىنىدۇ.
guide|Setup guide|Kurulum rehberi|قاچىلاش قوللانمىسى
connect|Connect bot|Bot bağla|بوت ئۇلاش
connectNow|Connect an existing bot|Mevcut botu bağla|بار بولغان بوتنى ئۇلاش
managed|Create a managed bot|Yönetilen bot oluştur|باشقۇرۇلىدىغان بوت قۇرۇش
tokenLabel|BotFather token|BotFather anahtarı|BotFather بەلگىسى
secret|Encrypted using the system credential store. Relay checks identity and webhook status without replacing an existing webhook.|Sistem anahtarlığıyla şifrelenir. Relay kimliği ve webhook durumunu kontrol eder, mevcut webhook değişmez.|سىستېما ئاچقۇچ ئامبىرى بىلەن شىفىرلىنىدۇ. Relay كىملىك ۋە webhook ھالىتىنى تەكشۈرىدۇ، ئەسلى تەڭشەك ئۆزگەرمەيدۇ.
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
history|Channel history starts with posts sent or received by Relay. Enable incoming updates in Settings for new activity.|Geçmiş, Relay üzerinden gönderilen veya alınan iletilerle başlar. Yeni etkinlikler için ayarlardan güncellemeleri aç.|تارىخ Relay ئارقىلىق يوللانغان ياكى قوبۇل قىلىنغان يازمىلاردىن باشلىنىدۇ. تەڭشەكتىن يېڭىلانمىلارنى ئېچىڭ.
none|Nothing here yet|Henüz bir şey yok|ھازىرچە يوق
listening|Receive updates|Güncellemeleri al|يېڭىلانمىلارنى قوبۇل قىلىش
hook|Another app has a webhook. Publishing only.|Başka bir uygulamanın webhook’u var. Yalnızca gönderim.|باشقا ئەپتە webhook بار. پەقەت يوللاشقا بولىدۇ.
listenNote|Only enable if no other app polls this bot. Relay will consume pending updates and store incoming messages locally.|Yalnızca başka uygulama bu botu dinlemiyorsa aç. Relay bekleyen güncellemeleri alır ve mesajları yerel olarak saklar.|باشقا ئەپ بۇ بوتنى ئىشلەتمىگەندىلا ئېچىڭ. Relay كۈتۈۋاتقان ئۇچۇرلارنى قوبۇل قىلىپ يەرلىكتە ساقلايدۇ.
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
budget|Daily request limit|Günlük istek sınırı|كۈندىلىك تەلەپ چېكى
model|Gemini model|Gemini modeli|Gemini مودېلى
used|Requests today|Bugünkü istekler|بۈگۈنكى تەلەپلەر
aiNote|Optional. Gemini uses your project for prompts and enabled AI transformations. The local budget resets at midnight UTC. No shared key.|İsteğe bağlı. Gemini, istemler ve etkin AI adımları için kendi projeni kullanır. Yerel sınır UTC gece yarısı sıfırlanır. Ortak anahtar yok.|ئىختىيارىي. Gemini كۆرسەتمە ۋە ئاپتوماتىك باسقۇچلار ئۈچۈن ئۆز تۈرىڭىزنى ئىشلىتىدۇ. يەرلىك چەك UTC يېرىم كېچىدە يېڭىلىنىدۇ. ئورتاق ئاچقۇچ يوق.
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
