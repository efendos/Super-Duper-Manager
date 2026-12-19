# Yapay Zeka Talimatları — Super Duper Manager

Bu dosya, proje üzerinde çalışacak yapay zeka araçlarının dosya yapısını hızlıca anlaması ve tasarım/kod kalitesini bozmadan değişiklik yapması için hazırlanmıştır.

## 1. Kesin Tasarım ve Yazım Kuralları

- **Emoji kullanma.** Arayüzde, butonlarda, başlıklarda, toast mesajlarında, kartlarda ve yeni yazılan metinlerde emoji kullanılmaz.
- **Gereksiz küçük yazılar ve "AI bulamacı" ekleme.** "Kaydırınca açılır", "buradan seçebilirsin", "tıklayarak detayları gör" gibi gereksiz ipucu cümleleri, süs amaçlı alt yazılar ve uzun açıklama blokları yazma. Bilgi net, kısa ve doğrudan olsun.
- **Tema renklerine sadık kal.** Sabit sarı veya temayla uyumsuz renkler yerine `css/style.css` içindeki CSS değişkenlerini (`var(--panel)`, `var(--panel-light)`, `var(--border)`, `var(--text)`, `var(--muted)`, `var(--teal)`) kullan.
- **`#managerPreview` dış boyutunu değiştirme.** Başlangıçtaki menajer kartının yalnızca iç düzeni değiştirilebilir; butonun dış boyutu korunmalıdır.
- **Kaydırılabilir listelerde `js/scroll.js` (`CustomScroll`) kullan.** Uzun listelerde tarayıcı varsayılan scrollbar'ı yerine mevcut `scroll-view` + `scroll-content` + `scrollbar-thumb` yapısını kullan.
- **Sade ve keskin arayüz.** Gereksiz arka plan çizimleri, fazla rozet yığını, karmaşık gradientler ve tekrarlanan başlıklar ekleme.

## 2. Oyun Mekaniği Kuralları

- **Gerçek teknik direktörler ve gerçekçi atama.**
  - Önce kulübün `team.json` içindeki `coach` alanı, yoksa `js/teknik-direktorler.js` içindeki `AI_MANAGER_BY_CLUB` kullanılır.
  - Her teknik direktörün `rep` (itibar) ve `nat` (uyruk) bilgisi bulunmalıdır.
  - Düşük bütçeli / alt lig kulüplerine (ör. Muğlaspor, Bandırmaspor, Laval) elit teknik direktörler (Ancelotti, Guardiola, Klopp vb.) atanmaz.
- **Başlangıçta rastgele kovulma yapma.**
  - Kulüpsüz başlandığında tüm kulüpler kendi gerçek teknik direktörüyle başlar.
  - İş pazarındaki açık kulüpler yalnızca gerçek kovulmalar/ayrılıklar veya gerçekten teknik direktörü olmayan kulüpler üzerinden açılır.
- **Krizde bile katı profil alt sınırı.**
  - `js/yonetim-merkezi.js` içindeki `hardMinProfileFor()` korunmalıdır. Yüksek seviyeli kulüpler (Lille, PSG, Galatasaray, Inter vb.) acil krizde dahi düşük profilli menajerleri kabul etmez.
- **Ülkeye göre gerçek lisans kuralları.**
  - Fransa (`Ligue 1` / `Ligue 2`) ve İtalya (`Serie A` / `Serie B`) liglerinde Türkiye kuralları (`10+4`, `30 oyuncu`, `Ziraat Kupası`) kesinlikle gösterilmez.
  - Federasyonlar: Türkiye `TFF`, İtalya `FIGC`, Fransa `LFP`.
- **Forma numarası çakışması.**
  - Çakışan forma numaraları hem `#jerseyModal` içinde hem kadro listesinde kırmızı (`.conflict`) olarak işaretlenir.

## 3. Klasör ve Dosya Haritası

### Kök Dizin
- `index.html`: Tüm ekranların, modalların ve `<script>` yükleme sırasının bulunduğu ana dosya.
- `Yapay_Zeka_Talimatları.md`: Bu rehber dosya.

### `css/`
- `css/style.css`: Ana oyun stilleri, dashboard, kulüpsüz iş pazarı, transfer, lisans, forma numarası modalı ve tema değişkenleri.
- `css/setup.css`: Oyun başlangıcındaki menajer oluşturma ve `#managerPreview` ekranı stilleri.
- `css/sezon-sonu.css`: Sezon sonu değerlendirme ekranı stilleri.

### `js/` — Çekirdek ve Ayrılmış Mekanik Modülleri
- `js/main.js`: Ana oyun döngüsü, ekran geçişleri, maç akışı, transferler, mesajlar, haberler ve diğer modüllerin bağlanması.
- `js/forma-numarasi.js`: (`window.FORMA_NUMARASI`) 1–99 forma numarası seçici modalı, `CustomScroll` bağlantısı ve çakışma tespiti.
- `js/lisans-kurallari.js`: (`window.LISANS_KURALLARI`) Türkiye (TFF), İtalya (FIGC) ve Fransa (LFP) lisans kuralları hesaplama ve HTML üretimi.
- `js/kariyer-gecis.js`: (`window.KARIYER_GECIS`) Kulüp değişimi/kovulma sonrası eski açık mesajları kapatma, yeni kulüp karşılama mesajları ve kulüpsüz üst bar yönetimi.
- `js/yonetim-merkezi.js`: (`window.YONETIM_MERKEZI`) Çalışanlar (doktor, antrenör, yardımcı antrenör), kulüpsüz iş pazarı, başvuru değerlendirme, alt sınır ve rakip aday sistemi.
- `js/teknik-direktorler.js`: (`window.TEKNIK_DIREKTORLER`) Tüm liglerin teknik direktör eşleşmeleri, taktik arketipleri, başkanlar ve `FREE_MANAGER_POOL`.
- `js/scroll.js`: (`window.CustomScroll`) Oyun genelinde kullanılan özel kaydırma çubuğu bileşeni.
- `js/ovrl.js`, `js/value.js`: Oyuncu reyting (OVR) ve piyasa değeri hesaplamaları.
- `js/oyuncu-temsilcileri.js`, `js/serbest-oyuncular.js`, `js/haber-sistemi.js`, `js/baskan-degerlendirme.js`, `js/otorite-motoru.js`: İlgili alt sistemler.
- `js/sezon-onu-kupa.js`, `js/ziraat-kupasi.js`, `js/coppa-italia.js`: Kupa ve hazırlık turnuvası modülleri.
- `js/menajer-duzenle.js`, `js/mac-blok-talimat.js`, `js/ui-scale.js`, `js/ui-ses.js`: Menajer düzenleme, maç içi talimatlar ve arayüz yardımcıları.

### `js/` — Veritabanı ve Fikstür Dosyaları (`file://` Uyumlu)
- `js/database.js`: Trendyol Süper Lig veritabanı.
- `js/database-1lig.js`: TFF 1. Lig veritabanı.
- `js/database-2lig.js`: TFF 2. Lig veritabanı.
- `js/database-serie-a.js`, `js/database-serie-b.js`: İtalya ligleri veritabanı.
- `js/database-ligue-1.js`, `js/database-ligue-2.js`: Fransa ligleri veritabanı.
- `js/fikstur-data*.js`: İlgili liglerin fikstür verileri.
- `js/basin-data*.js`: Basın toplantısı soru havuzları.

> Not: Oyun yerel `file://` protokolünde CORS hatası olmadan çalıştığı için veritabanlarının `js/database*.js` biçiminde tutulması bilinçli bir tercihtir.

### `veritabani/`
Her lig kendi klasöründe (`trendyol-super-lig-2026-27`, `tff-1-lig-2026-27`, `tff-2-lig-2026-27`, `serie-a-2026-27`, `serie-b-2026-27`, `ligue-1-2026-27`, `ligue-2-2026-27`) yer alır. İçinde `league.json`, lig logosu ve `teams/<takim>/team.json` + oyuncu klasörleri bulunur.

### `kaynaklar/`
- `kaynaklar/bayraklar/`: Ülke bayrakları (`tr.svg`, `it.svg`, `fr.svg` vb.).
- `kaynaklar/fikstur/`: Fikstür ekranı modülü (`fikstur.js`).
- `kaynaklar/ulkeler.js`: Ülke tanımları.

## 4. Script Yükleme Sırası (`index.html`)

Yeni bir modül eklendiğinde `js/main.js` öncesinde yüklenmelidir:
1. `js/ovrl.js`, `js/value.js`, `js/scroll.js`
2. Veritabanı ve fikstür dosyaları (`database*.js`, `fikstur-data*.js`)
3. `js/teknik-direktorler.js`, `js/yonetim-merkezi.js`
4. `js/forma-numarasi.js`, `js/lisans-kurallari.js`, `js/kariyer-gecis.js`
5. `js/main.js`

## 5. Yeni Kod Eklerken İzlenecek Yol

- `js/main.js` zaten çok büyüktür. Yeni bir mekanik eklerken kodu mümkünse `js/<mekanik-adi>.js` içinde IIFE (`(function () { "use strict"; ... })();`) olarak yaz, `window.<MODUL_ADI>` ile dışa aç ve `main.js` içinden yalnızca çağrı yap.
- Teslim etmeden önce şu kontrolleri çalıştır:
  - Tüm JS dosyalarında `node -c` sözdizimi kontrolü.
  - `css/style.css` ve `css/setup.css` içinde `{` ve `}` parantez dengesi kontrolü.
  - Değiştirilen modülün Node VM ile temel işlev testi.

## Güncel Modül ve Klasör Notları
- Veritabanı JS dosyaları `veritabani/js/` altındadır (`index.html` bu yoldan yükler).
- `js/rezerv-ligler.js`: Serie C (4 takım), National (4 takım), kupa puanı bonusu ve küme düşme ayrılık talepleri.
- `js/coupe-de-france.js`: Coupe de France (FFF formatı, National takımları dahil).
- `js/pazarlik-motoru.js`: Kiralık/bonservis takas değerlemesi ve mevkiye duyarlı sözleşme prim ağırlıkları.
