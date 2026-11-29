# TFF 1. Lig 2026-27 Sezon Kadro Paketi

Bu paket, TFF 1. Lig 2026-27 sezonunda mücadele eden **20 takımın güncel kadrolarını**
[FotMob](https://www.fotmob.com) verilerinden derleyerek JSON formatında sunar.
Veriler **19 Kasım 2026** tarihi itibarıyla çekilmiştir; yaş değerleri sezon başı
(31 Ağustos 2026) referansına göre hesaplanmıştır (Süper Lig paketiyle aynı referans).

Her oyuncu için **51 stat** tanımlanmıştır (17 Teknik + 17 Fiziksel + 17 Mental;
kalecide 50: 16 + 17 + 17) ve **tümü doldurulmuştur**: 447 oyuncu × 51 stat.
Ayrıca her oyuncuya **potansiyel** (potential), **playstyle rozetleri** ve
**uzman olduğu roller** (specialist_roles) eklenmiştir (aşağıda detay).

> **Kaynak notu:** Süper Lig paketi Transfermarkt kaynaklıyken, bu paketin biyografi
> verileri **FotMob**'dan alınmıştır (Transfermarkt bu ortamdan erişilemez durumdadır).
> Şema alan adları iki paket arasında birebir uyumlu tutulmuştur; sadece
> `transfermarkt_id` → `fotmob_id`, `tm_full_name` → `full_name` olarak değişmiştir.

## Paket Yapısı

```
tff-1-lig-2026-27/
├── league.json                  ← Lig özeti + takım indeksi (ID tabanlı)
├── stats_schema.json            ← 51/50 stat şema tanımı (saha oyuncusu / kaleci)
├── README.md                    ← Bu dosya
├── logo.png                     ← Paket logosu
└── teams/
    ├── 6265-sivasspor/          ← Takım klasörü: {FotMob-ID}-{takım-adı}
    │   ├── team.json            ← Takım bilgisi + TAM KADRO (tüm oyuncular)
    │   ├── logo.png             ← Takım logosu (FotMob)
    │   └── players/
    │       ├── 566753-rey-manaj/   ← {FotMob-ID}-{oyuncu-adı}
    │       │   ├── player.json  ← Oyuncunun tüm verileri (51/50 stat dahil)
    │       │   └── photo.webp   ← Oyuncu fotoğrafı (192×192, FotMob CDN)
    │       └── ...
    └── ... (20 takım)
```

## Oyuncu JSON Alanları (player.json)

| Alan | Açıklama |
|------|----------|
| `id`, `fotmob_id` | FotMob oyuncu ID'si (klasör adıyla aynı) |
| `name` | Oyuncu adı |
| `name_in_home_country` | Anavatanındaki adı (kaynakta yok — null) |
| `jersey_number` | Forma numarası (FotMob) |
| `position` | Kaba mevki: Kaleci / Stoper / Bek / Orta Saha / Kanat / Forvet |
| `position_detail` | Detaylı mevki (örn. "Ön Libero", "Sağ Bek") |
| `position_full` | Tam mevki bilgisi (örn. "Orta Saha - Ön Libero") |
| `birth_date` / `birth_date_iso` | Doğum tarihi (TR / ISO format) |
| `age` | Yaş — **31 Ağustos 2026 itibarıyla** hesaplanmıştır |
| `height_cm` | Boy (kaynakta eksikse null — 26 oyuncu) |
| `birthplace` | FotMob kaynağında doğum yeri alanı bulunmadığından null |
| `nationality` | Birincil uyruk (FotMob, Türkçe'ye çevrilmiş) |
| `nationalities` | Uyruklar (kaynak tek uyruk veriyor) |
| `foot` | Tercih edilen ayak (Sol ayak / Sağ ayak; kaynağı eksikse null) |
| `joined` / `joined_from` / `transfer_fee` | Takıma katılım / kaynak kulüp / bonservis (FotMob transfer kayıtları) |
| `contract_until` | Sözleşme bitişi (kaynakta eksikse null) |
| `market_value_eur` | Güncel piyasa değeri (FotMob/scisports; 18 oyuncuda null) |
| `loan` | **Kiralık durumu** (aşağıda detay) |
| `photo_url` / `photo_file` / `photo_path` | FotMob fotoğraf URL'si / paket içi dosya yolu |
| `profile_url` | FotMob profil linki |
| `positions_playable` | **Sıralı oynanabilir mevki listesi** (aşağıda detay) |
| `source_positions` | Ham kaynak verisi (FotMob mevkileri + dakika + rating) |
| `ovr` / `ovr_detail` | **Hesaplanmış genel reyting** (44-70) + hesap detayı |
| `potential` / `potential_detail` | **Potansiyel reyting** + hesap detayı |
| `playstyles` | **Playstyle rozetleri** (aşağıda detay) |
| `specialist_roles` | **Uzman olduğu roller** — FM rol taksonomisi, uyum yüzdeli |
| `gizli_statlar` | **4 gizli özellik** (aşağıda detay) |
| `stats` | **51/50 oyuncu statı** (aşağıda detay) |

## Oynanabilir Mevkiler (`positions_playable`)

Birincil mevki **FotMob** oyuncu profilinden alınır; alternatif mevkiler mevki
akrabalığından **türetilir** (örn. RB → RWB/RM/CM, CDM → CM/CB, CM → CDM/CAM).

| Alan | Açıklama |
|------|----------|
| `primary` | Birincil (en iyi uyduğu) mevki — Türkçe ad |
| `primary_code` | Birincil mevki kodu (örn. `ST`, `CDM`) |
| `primary_category` | Kaba kategori (Kaleci/Stoper/Bek/Orta Saha/Kanat/Forvet) |
| `confidence` | `yüksek` (≥300 dakika) / `orta` — FotMob dakika verisine göre |
| `ranked[]` | **Sıralı** oynanabilir mevki listesi (rank, kod, Türkçe ad, kategori, kaynaklar) |
| `note` | Sınırlı süreli oyuncularda yöntem notu |

**Mevki kodları:** `GK` Kaleci, `CB` Stoper, `RB` Sağ Bek, `LB` Sol Bek, `RWB` Sağ
Kanat Beki, `LWB` Sol Kanat Beki, `CDM` Ön Libero, `CM` Merkez Orta Saha, `CAM`
Ofansif Orta Saha, `RM` Sağ Orta Saha, `LM` Sol Orta Saha, `RW` Sağ Kanat, `LW`
Sol Kanat, `CF` Forvet Arkası, `ST` Santrafor.

Ham kaynak verisi her oyuncuda `source_positions.fotmob` altında korunur
(mevkiler, dakika, maç sayısı, sezon rating'i).

## OVR Hesaplaması (`ovr`)

OVR **hesaplanmış** bir değerdir (kopyalanmamıştır). Yöntem:

1. **Piyasa değeri çapası:** FotMob/scisports piyasa değeri, parça-bölümlü log
   dönüşümüyle OVR'ye çevrilir (1. Lig kalibrasyonu v2 — yükseltilmiş): 50 bin € → 51.5, 100 bin € → 55,
   200 bin € → 58.5, 500 bin € → 63, 1 M€ → 66.5, 2 M€ → 70, 3 M€ → 72.
2. **Yaş düzeltmesi:** 20 yaş ve altı −1.5, 21 yaş −0.5, 33+ −1.0, 35+ −2.0;
   kalecilerde +0.5 (piyasa değeri olanlarda).
3. **Piyasa değeri yoksa** (18 oyuncu): sezon dakikası + yaş tahmini kullanılır ve
   `ovr_detail.method` içinde `dakika + yaş tahmini` olarak işaretlenir.
4. Ölçek: **46-74** — Süper Lig paketinden (~63 lig ortalaması) bilinçli olarak
   ~5 puan aşağıda: Süper Lig'e çıkan bir takım her mevkide takviye zorunluluğu
   hissetmez, ancak üst düzey mevki farkları korunur (kalibrasyon v2).
5. Hesap detayları her oyuncunun `ovr_detail` alanındadır (yöntem, bileşenler,
   çapa/türetilen OVR ve drift). Takım ortalamaları `team.json → ovr_summary`
   içinde, lig özeti `league.json` içinde yer alır.

Lig geneli: **ortalama OVR 58.0** (min 47, max 69).

## Oyuncu Statları (`stats`) — 51 / 50 Stat (DOLDURULDU)

Saha oyuncusu için toplam **51 stat** (17 Teknik + 17 Fiziksel + 17 Mental),
kaleci için **50 stat** (16 Teknik + 17 Fiziksel + 17 Mental) vardır. Şema Süper Lig
paketinin `stats_schema.json` dosyasıyla **birebir aynıdır** (aynı stat anahtarları,
aynı kaleci-saha farkları). Değer aralığı 1-99 tam sayı, null yok.

### Stat Değerleri Nasıl Dolduruldu? (Yöntem)

Değerler **FM ölçek disipliniyle** üretilmiştir — temel kural: **FM özellikleri
1-20 ölçeğindedir → 100'lük ölçeğe ×5 ile çevrilir (1 FM puanı = 5 puan)**.
Motor deterministiktir (tohum = fotmob ID; aynı oyuncu her çalıştırmada birebir
aynı değerleri üretir).

1. **Çapa (anchor):** FotMob piyasa değeri + dakika verisinden hesaplanan **OVR**
   (44-70) her oyuncunun seviyesini belirler: FM seviyesi `L = OVR / 5`.
2. **Rol arketipleri:** 10 rol profili (GK, CB, FB, WB, DM, CM, AM, WM, W, ST) her
   stat için (ağırlık, seviyeden sapma) tanımlar — ör. stoperde markaj/hava
   mücadelesi primli, kanatta hız/çalım primli, ön liberoda pozisyon alma/saha
   okuma primli. İkincil mevkiler **%20** ile harmanlanır.
3. **Bireyselleştirme (gerçek verilerle):**
   - **Yaş eğrisi:** 27 sonrası hız/hızlanma düşer (yılda ~0.2 FM puanı), 31 sonrası
     toparlanma/sprint dayanıklılığı düşer; buna karşılık liderlik, saha okuma,
     karar alma deneyimle artar. 22 yaş altında mental ceza, 21 altında atletik
     prim vardır. **Kalecilerde eğri +4 yıl kayar.**
   - **Boy:** 190+ boyda zıplama/güç/hava topu artar, çeviklik düşer; 174
     altında çeviklik/denge/hız artar, güç/zıplama düşer.
   - **Oyuncu kimliği:** her oyuncuya deterministik (md5 tohumlu) stat bazlı
     gürültü — uzman statlarında (duran top, penaltı, liderlik, agresiflik...)
     gürültü ×2 (kişisel farklılık büyük olur).
4. **OVR uzlaştırması:** statların rol ağırlıklı ortalaması OVR çapasına
   **anahtar-stat ağırlıklı** düzeltmeyle oturtulur — OVR'yi taşıyan anahtar
   statlar düzeltmeyi alır.
5. **Üst uç sıkıştırma:** teknik/fiziksel statlarda sert tavan 92, mentalde 90.
6. **×5 dönüşümü:** değerler FM ölçeğinde (1-20) üretildikten sonra ×5 ile
   1-99 aralığına yuvarlanır ve kelepçelenir.

### Karakter Statları (agresiflik / liderlik / cesaret)

Süper Lig paketindeki gerçeklik kalibrasyonunun aynısı: karakter statları OVR'den
**bağımsız mutlak tabanda** üretilir (lig ort. agresiflik ~57, liderlik ~54,
cesaret ~57 — gerçek futbolda bu statlar oyuncu kalitesiyle ölçeklenmez).
Rol etkileri korunur: stoperler/DM'ler daha agresif, kaleciler daha cesur,
30+ yaş liderlik primi. Tavan 84.

### Kalite kontrolü sonuçları

- Değer aralığı 23-92, lig ortalaması ~58 (Süper Lig paketinde 63.1)
- Kaleci sayısı: 38 (takım başına 1-3)
- Yıldız kontrolü: lig max OVR 69 (Bursaspor'un 27 yaşındaki Brezilyalı ön libero Lincoln) — 1. Lig gerçekçiliği
- Yaş eğrisi korunur: 17-38 yaş aralığı

## Potansiyel (`potential`)

Her oyuncunun **potansiyel reytingi** hesaplanmıştır (ölçek: OVR ile aynı):

1. **Yaş eğrisi:** ≤18 yaş +9…14, 19-20 +7…12, 21 +6…10, 22-23 +3…7, 24-25 +1…4,
   26-27 0…2, 28-29 0…1, 30+ 0 (kalecilerde pencere +4 yıl kayar).
2. **Süre sinyali:** 200 dakika altı genç oyuncularda +1 büyüme primi.
3. **Kısıtlar:** potential ≥ OVR; potential ≤ 82 (1. Lig kalibrasyonu v2).

FM PA kaynağı (FMInside/sortitoutsi) bu pakette kullanılmamıştır — potansiyeller
yaş + süre sinyalinden **hesaplanmıştır**; `potential_detail` alanında yaş ve
büyüme yer alır. Takım özeti: `team.json → potential_summary`.

## Playstyle Rozetleri (`playstyles`) ve Uzman Roller (`specialist_roles`)

### `playstyles` — EA FC PlayStyles esinli rozetler

Rozetler OVR çapasına bağlı statlardan **eşik tabanlı** üretilir (1. Lig
kalibrasyonlu eşikler; kaynak: `çıkarım (stat eşiği)`). Katalog Süper Lig paketiyle
aynıdır: Hız Ustası (Rapid), Teknik Çalım (Technical), Klinik Bitirici (Clinical
Finisher), Hava Kralı (Power Header), Ölü Top Ustası (Dead Ball), Penaltı Ustası
(Power Penalty), Kırbaç Ortası (Whipped Pass), Keskin Pas (Incisive Pass),
Yorulmak Bilmez (Relentless), Pres Makinesi (Presser), Lider (Leader)… kalecilerde
Refleks Kahramanı, Uçaran Kaleci, Süpürücü Kaleci, Ayaklı Kaleci. Her oyuncuda en
fazla 5 rozet. **`fc_abilities` alanı null'dur** — EA FC verisi bu pakette
bulunmuyor.

### `specialist_roles` — Uzman olduğu roller (FM rol taksonomisi)

Her oyuncunun statları, FM rol taksonomisindeki 24 rolle skorlanır: her rolün
tanımladığı stat setinin ortalaması **uyum yüzdesi** verir. Oyuncunun oynanabilir
mevkilerine uygun roller arasından en uygun 2-3 tanesi listelenir (uyum ≥ 54).
Örnek roller: Bitirici Santrafor, Hedef Adam, İçe Kat Eden Kanat, Top Süren
Stoper, Kat Eden Bek, Yıkıcı Ön Libero, Derin Oyun Kurucu, Kutu-Kutuya Orta Saha,
Çizgi Kalecisi, Süpürücü Kaleci…

## Gizli Statlar (`gizli_statlar`) — 4 Gizli Özellik

Her oyuncuya FM tarzı **4 gizli stat** eklenmiştir. Bunlar yetenekle (OVR)
ölçeklenmez — kişilik/karar özellikleridir; FM'de olduğu gibi oyuncunun stat
sayfasında görünmeyip yalnızca bu alanda saklanır. Ölçek 1-99 (FM 1-20 × 5);
üretim deterministiktir (tohum = oyuncu ID) ve gerçek sinyallerle
bireyselleştirilir: yaş, kulüpte geçirilen yıl, sezon dakikası, uyruk
(yurt dışı) ve kariyer kulüp sayısı.

| Stat | Tanım | Üretim sinyalleri |
|------|-------|-------------------|
| `profesyonellik` | Antrenmana ve hayat tarzına profesyonel yaklaşım; düşükse gelişim yavaşlar | yaşla olgunlaşır, düzenli süre oynayanlarda yüksek (lig ort. ~60) |
| `uyum` | Yeni kulüp/şehir/ülkeye uyum sağlama hızı | yurt dışından gelenler + kariyerinde çok kulüp görenler yüksek (ort. ~56) |
| `baski_direnci` | Önemli maçlarda ve baskı altında performansını koruma | dakika + yaş; kalecilere prim (ort. ~59) |
| `sadakat` | Kulübüne bağlılık; transfer tekliflerine karşı direnç | kulüpte yıl, az kulüp gezenler yüksek (ort. ~53) |

Her oyuncunun alanında `aciklama`, `yontem` ve `tanimlar` blokları da yer alır.
Lig özeti: `league.json → player_stats.hidden_attributes`.

## Kiralık Durumu Alanı (`loan`)

| Alan | Açıklama |
|------|----------|
| `is_loaned` | Oyuncu bu takıma kirada geldi mi (FotMob transfer kaydı "on loan") |
| `parent_club` | Kiralığın yapıldığı (sahip) kulüp |
| `contract_options_raw` | Ham opsiyon/ücret metni ("on loan" vb.) |
| `loan_end` / `buy_option` / `obligation_to_buy` | Kaynakta sağlanmıyor — null |

23 kiralık oyuncu `loan.is_loaned = true` ile işaretlenmiştir. Kiraya verilen
oyuncular (başka kulüplerde oynayanlar) kadro listesinde yer almaz;
`team.json → loaned_out_players` bu sürümde boştur (kaynak takım bazında
kiralık-giden listesi sağlamıyor).

## Kadro Kapsamı ve Yöntem Notları

- **Kadro listesi:** FotMob sezon istatistik dosyaları (33 stat kategorisi) +
  takımların 2026 yaz transfer kayıtları birleştirilerek oluşturuldu; oyuncunun
  aktif kulübü FotMob `primaryTeam` alanıyla doğrulandı. Maç dakikası olmayan
  yaz dönemi transferleri transfer kaydından eklendi.
- **Kapsam:** 20 takım × 447 oyuncu (takım başına 16-27). Maç kadrosuna hiç
  girmemiş çok derin altyapı oyuncuları kaynakta kadro listesi olarak
  yayınlanmadığından pakette yoktur.
- **Fotoğraflar:** 424 oyuncunun FotMob CDN fotoğrafı vardır. 23 oyuncunun
  kaynakta fotoğrafı bulunmamaktadır; bu oyunculara nötr silüet yer tutucusu
  verilmiştir (Transfermarkt'un "fotoğraf yok" görseliyle aynı yaklaşım).
- **Eksik biyografi alanları:** doğum yeri (kaynakta alan yok), 26 oyuncuda boy,
  25 oyuncuda ayak, 40 oyuncuda sözleşme bitişi null bırakılmıştır
  (veri yok ≠ alan unutuldu).
- `age_reference_date` = 2026-08-31 (Süper Lig paketiyle uyumlu).

## Takım Klasörleri

| ID | Takım | ID | Takım |
|----|-------|----|-------|
| 1931 | Antalyaspor | 3601 | Bursaspor |
| 162975 | Bandırmaspor | 163008 | Batman Petrolspor |
| 658811 | Bodrum FK | 4675 | Boluspor |
| 2088 | Fatih Karagümrük | 863838 | Esenler Erokspor |
| 1281818 | Iğdır FK | 106560 | İstanbulspor |
| 10182 | Kayserispor | 8387 | Ankara Keçiörengücü |
| 658812 | Manisa FK | 1088486 | Mardin 1969 Spor |
| 178387 | Muğlaspor | 95745 | Pendikspor |
| 2090 | Sarıyer | 6265 | Sivasspor |
| 146408 | Vanspor FK | 281460 | Ümraniyespor |
