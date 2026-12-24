const translations = `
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
managedInfo|Managed creation needs a trusted Telegram manager. This build has no central manager. Create your own bot with BotFather or read the managed setup guide.|Yönetilen bot için güvenilir bir Telegram yöneticisi gerekir. Bu sürümde merkezi yönetici yok. BotFather ile bot oluşturabilir veya rehberi okuyabilirsin.|باشقۇرۇلىدىغان بوتقا ئىشەنچلىك باشقۇرغۇچى كېرەك. بۇ نەشرىدە مەركىزىي باشقۇرغۇچى يوق. BotFather بىلەن بوت قۇرۇڭ ياكى قوللانمىنى ئوقۇڭ.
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
generate|Draft with Gemini|Gemini ile taslak oluştur|Gemini بىلەن لايىھەلەش
prompt|Describe what to write|Ne yazılacağını tarif et|نېمە يېزىشنى چۈشەندۈرۈڭ
budget|Daily request limit|Günlük istek sınırı|كۈندىلىك تەلەپ چېكى
model|Gemini model|Gemini modeli|Gemini مودېلى
used|Requests today|Bugünkü istekler|بۈگۈنكى تەلەپلەر
aiNote|Optional. Only the prompt you submit is sent to Google using your own project. The local budget resets at midnight UTC. No shared key.|İsteğe bağlı. Yalnızca gönderdiğin istem kendi projen üzerinden Google’a gider. Yerel sınır UTC gece yarısı sıfırlanır. Ortak anahtar yok.|ئىختىيارىي. پەقەت سىز يوللىغان كۆرسەتمە ئۆز تۈرىڭىز ئارقىلىق Google غا يوللىنىدۇ. يەرلىك چەك UTC يېرىم كېچىدە يېڭىلىنىدۇ. ئورتاق ئاچقۇچ يوق.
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
