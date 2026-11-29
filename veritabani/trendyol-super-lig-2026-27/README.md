# Trendyol Süper Lig 2026-27 Sezon Kadro Paketi

Bu paket, Trendyol Süper Lig 2026-27 sezonunda mücadele eden 18 takımın **güncel kadrolarını**
[Transfermarkt](https://www.transfermarkt.com.tr) verilerinden derleyerek JSON formatında sunar.
Veriler **28 Ağustos 2026** tarihi itibarıyla çekilmiştir.

Her oyuncu için **45 stat** tanımlanmıştır (15 Teknik + 15 Fiziksel + 15 Mental) ve
**tümü doldurulmuştur**: 564 oyuncu × 45 stat = **25.380 değer** (1-99 tam sayı,
null yok). Ayrıca her oyuncuya **potansiyel** (potential), **playstyle rozetleri**
ve **uzman olduğu roller** eklenmiştir (aşağıda detay).

## Paket Yapısı

```
trendyol-super-lig-2026-27/
├── league.json                  ← Lig özeti + takım indeksi (ID tabanlı)
├── stats_schema.json            ← 45 stat şema tanımı (saha oyuncusu / kaleci)
├── README.md                    ← Bu dosya
└── teams/
    ├── 141-galatasaray/         ← Takım klasörü: {Transfermarkt-ID}-{takım-adı}
    │   ├── team.json            ← Takım bilgisi + TAM KADRO (tüm oyuncular)
    │   ├── logo.png             ← Takım logosu (Transfermarkt)
    │   └── players/
    │       ├── 401923-victor-osimhen/    ← {TM-ID}-{oyuncu-adı}
    │       │   ├── player.json  ← Oyuncunun tüm verileri (45 stat dahil)
    │       │   └── photo.png     ← Oyuncu fotoğrafı (300x390 veya 100x130)
    │       └── ...
    └── ... (18 takım)
```

## Oyuncu JSON Alanları (player.json)

| Alan | Açıklama |
|------|----------|
| `id`, `transfermarkt_id` | Transfermarkt oyuncu ID'si (klasör adıyla aynı) |
| `name` | Oyuncu adı |
| `name_in_home_country` | Anavatanındaki adı |
| `jersey_number` | Forma numarası (yoksa null) |
| `position` | Kaba mevki: Kaleci / Stoper / Bek / Orta Saha / Kanat / Forvet |
| `position_detail` | Detaylı mevki (örn. "Ön Libero", "Sağ Kanat") |
| `position_full` | Transfermarkt tam mevki bilgisi (örn. "Orta saha - Ön Libero") |
| `birth_date` / `birth_date_iso` | Doğum tarihi (TR / ISO format) |
| `age` | Yaş — **28 Ağustos 2026 itibarıyla** hesaplanmıştır |
| `height_cm` | Boy (örn. 1,85m → 185) |
| `birthplace` | Doğum yeri: "Şehir, Ülke" |
| `nationality` | Birincil uyruk |
| `nationalities` | Tüm uyruklar (çift uyruklular dahil) |
| `foot` | Tercih ettiği ayak |
| `joined` / `joined_from` / `transfer_fee` | Takıma katılım tarihi / kaynak kulüp / bonservis |
| `contract_until` | Sözleşme bitişi |
| `market_value_eur` | Güncel piyasa değeri (EUR, sayısal) |
| `loan` | **Kiralık durumu** (aşağıda detay) |
| `returned_from_loan` | Varsa "kiralıktan döndü" bilgisi |
| `photo_url` / `photo_path` | Transfermarkt fotoğraf URL'si / paket içi dosya yolu |
| `profile_url` | Transfermarkt profil linki |
| `positions_playable` | **Sıralı oynanabilir mevki listesi** (FM+FC+SM konsensüsü, aşağıda detay) |
| `source_positions` | Ham kaynak verisi (FM pozisyon/CA, FC pozisyon/OVR, SM pozisyon/rating) |
| `ovr` / `ovr_detail` | **Hesaplanmış genel reyting** (40-99) + hesap detayı |
| `potential` / `potential_detail` | **Potansiyel reyting** + hesap detayı (aşağıda) |
| `playstyles` | **Playstyle rozetleri** + EA FC 27 yetenek yıldızları (aşağıda) |
| `specialist_roles` | **Uzman olduğu roller** — FM rol taksonomisi, uyum yüzdeli (aşağıda) |
| `gizli_statlar` | **4 gizli özellik** (aşağıda detay) |
| `stats` | **45 oyuncu statı** (aşağıda detay) |

## Oynanabilir Mevkiler (`positions_playable`) — FM + FC + SM Konsensüsü

Her oyuncu için üç büyük futbol oyununun veritabanı taranarak **sıralı oynanabilir
mevki listesi** oluşturulmuştur:

| Kaynak | Veritabanı | Sağladığı veri |
|--------|-----------|----------------|
| **FM** | Football Manager 26 (FMInside + sortitoutsi) | Pozisyonlar (ör. `DC, DM, MC`), CA/PA (1-200) |
| **FC** | EA SPORTS FC 27 (ea.com resmi reytingleri) | Ana mevki + alternatif pozisyonlar + OVR |
| **SM** | Soccer Manager (SoccerWiki) | Pozisyonlar (ör. `D(C), DM, M(C)`), rating |

- **Kulüp kadro sayfaları** (18 takım × 3 kaynak) tarandı; eşleşmeyen oyuncular için
  ek yöntemler uygulandı (doğum tarihi / yaş doğrulamasıyla):
  - **Çapraz-kulüp eşleştirmesi:** FM26 verisi 2025-26 sezonundan olduğundan, lig
    içinde transfer olan oyuncular eski kulüplerinin FM/FC/SM listelerinde bulundu.
  - **Eski kulüp EA sayfaları:** yurt dışından gelenler için eski kulübünün
    EA FC 27 takım sayfası çekildi (ör. Lukaku → Napoli, Masuaku → Sunderland).
  - **SoccerWiki oyuncu araması:** SM kadro sayfasında olmayanlar isimle arandı.
  - **İsim-düzeltme geçişi:** tek kelimelik / kısaltılmış isimler (ör. TM "Juan" ↔
    kaynak "Juan Santos") esnek eşleştirmeyle yakalandı.
  - **sortitoutsi FM26 oyuncu sayfaları:** FMInside kadro listelerinde olmayanlar
    (eski kulüpleri küçük kulüp olanlar + yeni transferler) sortitoutsi'nin FM26
    veritabanından tek tek bulundu (125 oyuncu; ör. Yira Sor → Genk `AM RL`).
- Her oyuncunun önerisi **futbol analisti incelemesinden** geçti (564/564 oyuncu;
  111 oyuncuda liste düzeltmesi yapıldı — sıralama, şişirilmiş liste kırpma,
  kaleci saflığı, kaynak-dışı pozisyon temizliği). İnceleme sonrasında kaynağa
  yalnızca **ekleme** yapıldıysa (ör. sortitoutsi FM verisi geldi) mevcut
  inceleme korunur; kaynak **silindiyse** inceleme devre dışı bırakılıp yeni
  konsensüs geçerli olur.
- **sortitoutsi.net FM26 geçişi (3. faz):** FM kaynağı eksik 151 oyuncu, sortitoutsi
  FM26 oyuncu sayfalarından doğum tarihi doğrulamasıyla tek tek arandı; 125 oyuncu
  bulundu (ör. Salah → Liverpool, AM RL + ST). Bu geçişte FM kapsamı %73'ten %95'e
  çıktı ve kaynak-dışı oyuncu kalmadı.

`positions_playable` alan yapısı:

| Alan | Açıklama |
|------|----------|
| `primary` | Birincil (en iyi uyduğu) mevki — Türkçe ad |
| `primary_code` | Birincil mevki kodu (ör. `ST`, `CDM`) |
| `primary_category` | Kaba kategori (Kaleci/Stoper/Bek/Orta Saha/Kanat/Forvet) |
| `confidence` | `yüksek` / `orta` / `düşük` — kaynak uyumuna göre |
| `ranked[]` | **Sıralı** oynanabilir mevki listesi (rank, kod, Türkçe ad, kategori, kaynaklar) |
| `note` | Analist notu (düzeltilen oyuncularda) |

**Mevki kodları:** `GK` Kaleci, `CB` Stoper, `RB` Sağ Bek, `LB` Sol Bek,
`RWB` Sağ Kanat Beki, `LWB` Sol Kanat Beki, `CDM` Ön Libero, `CM` Merkez Orta Saha,
`CAM` Ofansif Orta Saha, `RM` Sağ Orta Saha, `LM` Sol Orta Saha, `RW` Sağ Kanat,
`LW` Sol Kanat, `CF` Forvet Arkası, `ST` Santrafor.

Ham kaynak verisi her oyuncuda `source_positions` altında korunur
(`fm.positions/ca/pa`, `fc.position/alt_positions/ovr`, `sm.positions/rating`).

## OVR Hesaplaması (`ovr`)

OVR **hesaplanmış** bir değerdir (kopyalanmamıştır). Yöntem:

1. **FC (EA FC 27):** overallRating doğrudan bileşen olarak alınır.
2. **FM (CA 1-200):** FC ölçeğine **2. derece kalibrasyonla** çevrilir
   (375 oyuncu üzerinde: `OVR ≈ 0.00185·CA² − 0.076·CA + 52.17`, R²=0.86;
   ör. CA 160 → 87, CA 140 → 78, CA 100 → 63). FM'in 1-20 ölçekli özellikleri
   için eşdeğer kural ×5'tir (16/20 → 80/100); CA 1-200 olduğundan dönüşüm
   FC OVR'larına göre kalibre edilmiştir.
3. **SM (rating):** FC ölçeğine 2. derece kalibrasyonla çevrilir
   (418 oyuncu üzerinde: `OVR ≈ 0.0304·R² − 3.743·R + 171.15`, R²=0.87).
   Doğrusal uyum üst segmentde sistemli düşük kalibre ediyordu (ör. SM 93 →
   80 iken FC gerçekte 85); eğri uyum bu sapmayı düzeltir.
4. **Nihai OVR** = mevcut bileşenlerin ağırlıklı ortalaması
   (**FC 0.45 / FM 0.40 / SM 0.15**; kaynak eksikse ağırlıklar yeniden normalize edilir).
5. Hiç kullanılabilir OVR kaynağı olmayan oyuncularda piyasa değeri + yaştan
   **tahmin** yapılır ve `ovr_detail.method = "tahmini"` olarak işaretlenir
   (13 oyuncu — ağırlıkla 2003-2010 doğumlu gençler; FM/FC/SM veritabanlarında
   bulunmuyorlar).
   sortitoutsi FM26 sayfalarındaki yıldız-CA (5 kademeli kaba ölçek) yalnızca
   başka OVR kaynağı olmayan oyuncularda kullanılır; hassas FC/SM değerlerini
   bozmamak için diğerlerinde yalnızca pozisyon verisi alınır.

**Kaynak kapsamı** (564 oyuncu): FM %95 (538), SM %97 (545), FC %85 (480) —
FM26 veritabanı 2025-26 sezonunu yansıttığından 2026 yaz transferlerinin bir
kısmı FM'de eski kulüplerinde görünür; bu oyuncular çapraz-kulüp eşleştirmesi,
eski kulüp sayfaları ve **sortitoutsi.net FM26 oyuncu sayfaları** (doğum tarihi
doğrulamalı bireysel arama — 125 oyuncu bulundu) ile kapatıldı. **564 oyuncunun
tamamında en az bir pozisyon kaynağı mevcut**; 10 altyapı genç yalnızca TM
mevkisiyle listelenir. Kalan FM açığı (26 oyuncu) FM26 veritabanında bulunmayan
gençlerdir (FC+SM ile hesaplanır).

Ölçek: **40-99**. Hesap detayları her oyuncunun `ovr_detail` alanındadır
(yöntem, bileşenler, ağırlıklar). Takım ortalamaları `team.json → ovr_summary`
içinde, lig özeti `league.json` içinde yer alır.

## Oyuncu Statları (`stats`) — 51 / 50 Stat (DOLDURULDU)

Saha oyuncusu için toplam **51 stat** (17 Teknik + 17 Fiziksel + 17 Mental),
kaleci için **50 stat** (16 Teknik + 17 Fiziksel + 17 Mental) vardır:

| Kategori | Saha Oyuncusu | Kaleci | Açıklama |
|----------|---------------|--------|----------|
| `stats.teknik` | 17 | 16 | Topla ilgili beceriler |
| `stats.fiziksel` | 17 | 17 | Atletik / fiziksel özellikler |
| `stats.mental` | 17 | 17 | Zihinsel ve karakter özellikleri |

**Tüm değerler doldurulmuştur** (1-99 tam sayı, null yok). Değerler FM ölçek
disipliniyle üretilmiştir (aşağıda); Eylül 2026 göçünde `mükavemet` ve
`sakatlik_direnci` kaldırılmış, savunma ve atletizm odaklı yeni statlar eklenmiştir.

İki şablon vardır (`stats.template` alanı):

### 1) Saha Oyuncusu Şablonu (`outfield`)
Stoper, Bek, Orta Saha, Kanat ve Forvet için geçerlidir.

- **Teknik (17):** `pas`, `uzun_pas`, `ara_pas`, `sut`, `bitiricilik`, `kafa_vurusu`,
  `vole`, `dripling`, `top_kontrolu`, `ilk_dokunus`, `calim`, `top_kapma`, `markaj`,
  `ortalar`, `duran_top`, `korner`, `penalti`
- **Fiziksel (17):** `hiz`, `hizlanma`, `patlayici_guc`, `dayaniklilik`, `guc`,
  `ziplama`, `ceviklik`, `denge`, `reaksiyon`, `esneklik`, `koordinasyon`,
  `hava_topu_gucu`, `toparlanma`, `sprint_dayanikliligi`, `mucadele_gucu`,
  `hava_mucadelesi`, `vucut_kontrolu`
- **Mental (17):** `pozisyon_alma`, `oyun_gorusu`, `karar_alma`, `konsantrasyon`,
  `sogukkanlilik`, `agresiflik`, `liderlik`, `calisma_azmi`, `caliskanlik`, `cesaret`,
  `takim_oyunu`, `tutarlilik`, `saha_okuma`, `kararlilik`, `bos_alan_bulma`,
  `baski_yonetimi`, `onsezi`

### 2) Kaleci Şablonu (`goalkeeper`)
Kalecilerde bazı statlar mevkinin doğası gereği **farklıdır** (14 stat farklı,
fiziksel blok ise evrensel olduğu için ortaktır):

- **Teknik (16) — 12'si kaleciye özel:** `pas`, `uzun_degaj`, `degaj_isabeti`,
  `oyun_kurma`, `top_tutma`, `kurtaris` (uçarak kurtarış), `refleks_kurtaris`,
  `cizgi_kurtarisi`, `duran_top_kurtarma`, `penalti_kurtarma`, `top_kapma` (birebir),
  `markaj`, `yumruklama`, `ortalar_hakimiyeti`, `ilk_dokunus`, `top_kontrolu`
- **Fiziksel (17):** saha oyuncusu ile aynı (`sprint_dayanikliligi` dahil)
- **Mental (17) — 2'si kaleciye özel:** saha oyuncusunun aynısı, yalnızca
  `takim_oyunu` → `defans_orgutleme` (defans organizasyonu) ve
  `bos_alan_bulma` → `cikis_zamanlamasi` (çıkış zamanlaması) farklıdır

Statların tam listesi, Türkçe etiketleri ve kaleci-saha farkları paket kökündeki
**`stats_schema.json`** dosyasında makine tarafından okunabilir biçimde de yer alır.

### Stat Değerleri Nasıl Dolduruldu? (Yöntem)

Değerler **FM ölçek disipliniyle** üretilmiştir — temel kural: **FM özellikleri
1-20 ölçeğindedir → 100'lük ölçeğe ×5 ile çevrilir (1 FM puanı = 5 puan)**.
Motor: `scripts/tm_stats_engine.py` (deterministik — tohum = Transfermarkt ID;
aynı oyuncu her çalıştırmada birebir aynı değerleri üretir).

1. **Çapa (anchor):** Görev 3-5'te FC/FM/SM konsensüsünden hesaplanan **OVR**
   (40-99) her oyuncunun seviyesini belirler: FM seviyesi `L = OVR / 5`.
2. **Rol arketipleri:** 11 rol profili (GK, CB, FB, WB, DM, CM, AM, WM, W, CF, ST)
   her stat için (ağırlık, seviyeden sapma) tanımlar — ör. stoperde zıplama/güç
   primli, kanatta hız/çalım primli, ön liberoda pozisyon alma/saha okuma primli.
   İkincil mevkiler **%72 / %18 / %7 / %3** ile harmanlanır (ör. CB+DM oynayan
   stoper pas/oyun görüşü primli çıkar).
3. **Bireyselleştirme (gerçek verilerle):**
   - **Yaş eğrisi:** 27 sonrası hız/hızlanma düşer (yılda ~0.2 FM puanı), 31 sonrası
     toparlanma/sprint dayanıklılığı düşer; buna karşılık liderlik, saha okuma, karar
     alma deneyimle artar. 22 yaş altında mental ceza, 21 altında atletik prim vardır.
     **Kalecilerde eğri +4 yıl kayar** (geç olgunlaşır, geç düşer).
   - **Boy:** 190+ boyda zıplama/güç/hava topu artar, çeviklik düşer; 174 altında
     çeviklik/denge/hız artar, güç/zıplama düşer.
   - **FM26 PA primi:** 21 yaş altı ve PA ≥ 140 olan genç yeteneklere küçük teknik prim.
   - **Oyuncu kimliği:** her oyuncuya deterministik (md5 tohumlu) blok kaymaları ve
     stat bazlı gürültü — uzman statlarında (duran top, penaltı, liderlik, agresiflik...)
     gürültü ×2 (kişisel farklılık büyük olur).
4. **OVR uzlaştırması:** statların rol ağırlıklı ortalaması araştırılan OVR çapasına
   **ağırlık-orantılı** düzeltmeyle oturtulur — OVR'yi taşıyan anahtar statlar
   (kanatta hız/çalım, forvette şut) düzeltmeyi alır; zayıf statlar ve karakter
   statları pozitif düzeltmeden korunur (şişme koruması).
5. **Üst uç sıkıştırma:** yıldız oyuncuların rekor statları gerçekçi seviyeye çekilir —
   teknik/fiziksel statlarda yumuşak tavan 90, sert tavan 92; mental statlarda yumuşak
   87, sert 90. Örnek: Osimhen bitiricilik 97 → 92, Salah çalım 96 → 92.
6. **×5 dönüşümü:** değerler FM ölçeğinde (1-20) üretildikten sonra ×5 ile
   1-99 aralığına yuvarlanır ve kelepçelenir.

### 3 Turlu Gerçeklik Kalibrasyonu (fiziksel + mental — 31 Ağustos 2026)

Kullanıcı incelemesinde bazı oyuncuların fiziksel/mental statları gerçek değerlere
göre yüksek bulundu; üç turda sistematik olarak düzeltildi:

- **TUR 1 (denetim):** Lig geneli dağılım gerçek FC/FM kıyaslama hedefleriyle ölçüldü.
  Bulgular: agresiflik +7.2, liderlik +8.4, cesaret +8.8 puan hedefin üzerinde;
  yıldızlarda uç değerler (Salah agresiflik 89 / gerçek 48, Osimhen liderlik 88 /
  gerçek ~55, Salah zıplama 83 / gerçek 55).
- **TUR 2 (motor kalibrasyonu):**
  - **Karakter statları** (agresiflik / liderlik / cesaret) OVR çapasından **bağımsız
    mutlak tabanda** üretilir (~57/55/58 lig ortalaması — gerçek futbolda bu statlar
    oyuncu kalitesiyle ölçeklenmez; Messi'nin agresifliği 48'dir). Rol ve yaş etkileri
    korunur: stoperler/DM'ler daha agresif, kaleciler daha cesur, 33+ kaptanlar daha
    yüksek liderlik. 84+ karakter statı çok nadir (84 kelepçe).
  - **OVR eğimi:** zayıf oyuncularda mental/ikincil fiziksel statlar kademeli düşürülür
    (65 OVR'lik oyuncunun mentalı ~58-62; 55 OVR'likin ~50-55 — gerçek oyun böyle).
  - **Yıldız yayılımı:** üst segmentte zayıf-stat farkı derinleşir (negatif rol
    ofsetleri yıldızlarda büyütülür): 86 OVR'lik forvetin pası ~70, 65 OVR'likin ~56.
  - **Zayıf alan ofsetleri:** kanat/forvet arkasının zıplama/güç/mücadele gücü gerçekte
    OVR'nin 10-20 puan altındadır (Salah zıplama 55, güç 63) — ofsetler derinleştirildi;
    stoper/DM çekirdek fiziksel prime'ları (kaba değerlerle) gerçek seviyeye çekildi.
- **TUR 3 (yıldız kalibrasyonu):** 13 marquee oyuncu (Osimhen, Salah, Lukaku, Kanté,
  Ederson, Leão, Kerem Aktürkoğlu, Torreira, Škriniar, Uğurcan Çakır, Barış Alper
  Yılmaz, İlkay Gündoğan, Onana) bilinen gerçek FC 26/FM 26 değerleriyle **tekil kalibre
  edildi** (`STAR_TUNES` tablosu) — arketip motoru bireysel farklılığı yakalayamaz
  (Lukaku'nun gücü 84, Kanté'nin zıplaması 58, Ederson'un hızı 46 gibi).
  Bu oyuncularda gerçek değer dağılımı OVR ağırlık formülünden sapabilir
  (doğrulayıcıda bu oyuncular için sapma toleransı 3.5'tur; diğerleri için 2.0).

Her oyuncunun `stats.meta` bloğunda çapa OVR, türetilen OVR, rol profili
(ör. `ST100`, `CB72+DM18+FB7+W3`) ve yöntem notu saklanır.

**Kalite kontrolü sonuçları (3 tur sonrası):**
- Değer aralığı 23-92, lig ortalaması 63.1 (n=25.380)
- Karakter statları hedefte: agresiflik lig ort. 56.5 (hedef 57), liderlik 54.1
  (hedef 55), cesaret 57.3 (hedef 58); 78+ liderlik 0 oyuncu
- Yıldız kontrolü: Osimhen agresiflik 60 (gerçek 62), Salah zıplama 58 (gerçek 55),
  Lukaku güç 84 (gerçek 84), Kanté dayanıklılık 88 (gerçek 88), Ederson hız 46
  (gerçek 46), Kerem güç 61 (gerçek 60), Škriniar hız 66 (gerçek 62)
- Yaş eğrisi korunur: 18-21 yaş liderlik 50.9 → 33+ yaş 59.6 (FM gerçeğiyle uyumlu)
- Kaleci hızı lig ort. ~40 (gerçek FC'de 38-48 bandı)

## Potansiyel (`potential`)

Her oyuncunun **potansiyel reytingi** hesaplanmıştır (ölçek: OVR ile aynı, 40-99):

1. **FM PA (1-200)** FC ölçeğine CA ile aynı 2. derece eğriyle kalibre edilir
   (`OVR ≈ 0.00185·PA² − 0.076·PA + 52.17`).
2. **Yaş çürümesi:** FM potansiyelinin ne kadarı gerçekleşir?
   ≤21 yaş %85, 22-23 %70, 24-25 %50, 26-27 %30, 28-29 %15, 30+ %5
   (kalecilerde pencere +4 yıl kayar).
   `potential = OVR + (kalibre_PA − OVR) × yaş_faktörü`
3. **Kısıtlar:** potential ≥ OVR; büyüme ≤ +14; potential ≤ 94; 33+ yaşta
   (kalecide 37+) potential = OVR.

Kaynak dağılımı: **413 oyuncu** sayısal FM PA (FMInside), **125 oyuncu** yıldız-PA
(sortitoutsi FM26; yıldız orta noktası + yaş tahmini harmanı), **26 oyuncu** yaş +
piyasa değeri tahmini. Detaylar her oyuncunun `potential_detail` alanındadır
(yöntem, ham FM PA, yaş faktörü, büyüme). Örnekler: Osimhen 86→88, Berat Luş
(19 yaş) 61→75, Salah (34) 88→88. Takım özeti: `team.json → potential_summary`.

## Playstyle Rozetleri (`playstyles`) ve Uzman Roller (`specialist_roles`)

### `playstyles` — EA FC PlayStyles esinli rozetler

EA takım sayfalarında PlayStyles alanı **boş** yayınlanır ve bireysel oyuncu
sayfaları erişilebilir değildir; bu yüzden rozetler üç kaynaklı OVR çapasına bağlı
statlardan **eşik tabanlı** üretilir (kaynak etiketi: `çıkarım (stat eşiği)`).
Rozet kataloğu EA FC PlayStyles adlandırmasını izler: Hız Ustası (Rapid),
Teknik Çalım (Technical), Klinik Bitirici (Clinical Finisher), Hava Kralı
(Power Header), Ölü Top Ustası (Dead Ball), Penaltı Ustası (Power Penalty),
Kırbaç Ortası (Whipped Pass), Keskin Pas (Incisive Pass), Yorulmak Bilmez
(Relentless), Pres Makinesi (Presser), Lider (Leader)… kalecilerde Refleks
Kahramanı (Quick Reflexes), Uçaran Kaleci (Acrobat), Süpürücü Kaleci (Rush Out)
gibi. Her oyuncuda en fazla 5 rozet.

**Gerçek EA FC 27 verisi:** 473 oyuncuda **yetenek hareketi (skill moves) ve
zayıf ayak (weak foot) yıldızları** EA takım sayfalarından çekilmiştir — 4★/5★
olanlar rozet olarak da eklenir (kaynak: EA FC 27) ve `playstyles.fc_abilities`
altında ham değerleriyle saklanır (ör. Osimhen: SM 3★ / WF 4★).

### `specialist_roles` — Uzman olduğu roller (FM rol taksonomisi)

Her oyuncunun statları, FM rol taksonomisindeki rollerle skorlanır: her rolün
tanımladığı stat setinin ağırlıklı ortalaması **uyum yüzdesi** verir. Oyuncunun
oynanabilir mevkilerine uygun roller arasından en uygun 2-3 tanesi listelenir
(uyum ≥ 60). Rol kataloğu (27 rol): Bitirici Santrafor (Advanced Forward), Hedef
Adam (Target Forward), Akan Forvet (Poacher), Derin Forvet (Deep-Lying Forward),
Basınç Forveti (Pressing Forward), İçe Kat Eden Kanat (Inverted Winger), Klasik
Kanat (Traditional Winger), Oyun Kuran Kanat (Wide Playmaker), Top Süren Stoper
(Ball Playing Defender), Fiziksel Stoper (No-Nonsense CB), Konumcu Stoper
(Positional Defender), Kat Eden Bek (Wing-Back), İçe Kat Eden Bek (Inverted
Wing-Back), Yıkıcı Ön Libero (Ball-Winning Midfielder), Çapa (Anchor Man), Derin
Oyun Kurucu (Deep-Lying Playmaker), Kutu-Kutuya Orta Saha (Box-to-Box), Oyun
Kurucu Orta Saha (Advanced Playmaker), Serbest Rol (Trequartista), Gölge Forvet
(Shadow Striker), Çizgi Kalecisi (Shot Stopper), Süpürücü Kaleci (Sweeper
Keeper), Hava Hakimi Kaleci (Aerial Keeper), Ayaklı Kaleci (Ball Playing
Keeper)… Örnek: Salah → İçe Kat Eden Kanat %91, Bitirici Santrafor %90; Uğurcan
Çakır → Hava Hakimi Kaleci %85.

## Gizli Statlar (`gizli_statlar`) — 4 Gizli Özellik

Her oyuncuya FM tarzı **4 gizli stat** eklenmiştir. Bunlar yetenekle (OVR)
ölçeklenmez — kişilik/karar özellikleridir; FM'de olduğu gibi oyuncunun stat
sayfasında görünmeyip yalnızca bu alanda saklanır. Ölçek 1-99 (FM 1-20 × 5);
üretim deterministiktir (tohum = oyuncu ID). TFF 1. Lig paketiyle **aynı
motor** kullanılır, böylece iki paket arasında değerler karşılaştırılabilir
farkla üretilir.

| Stat | Tanım | Üretim sinyalleri |
|------|-------|-------------------|
| `profesyonellik` | Antrenmana ve hayat tarzına profesyonel yaklaşım; düşükse gelişim yavaşlar | yaşla olgunlaşır |
| `uyum` | Yeni kulüp/şehir/ülkeye uyum sağlama hızı | yurt dışından gelenler yüksek |
| `baski_direnci` | Önemli maçlarda ve baskı altında performansını koruma | yaş; kalecilere prim |
| `sadakat` | Kulübüne bağlılık; transfer tekliflerine karşı direnç | kulüpte geçirilen yıl |

Her oyuncunun alanında `aciklama`, `yontem` ve `tanimlar` blokları da yer alır.
Lig özeti: `league.json → player_stats.hidden_attributes`; şema:
`stats_schema.json → hidden_attributes`. Not: bu paketin kaynağında sezon
dakikası ve kariyer kulüp sayısı bulunmadığından bu iki sinyal yalnızca
1. Lig paketinde kullanılır.

## Kiralık Durumu Alanı (`loan`)

Tam kiralık taraması yapılmıştır (profil şeritleri + 2026-27 transfer kayıtları çapraz kontrol):

| Alan | Açıklama |
|------|----------|
| `is_loaned` | Oyuncu şu an kirada mı? (bu takımda kiralık oynuyor mu) |
| `parent_club` | Kiralığın yapıldığı (sahip) kulüp |
| `loan_end` | Kiralığın bitiş tarihi |
| `buy_option` | Satın alma opsiyonu var mı (true/false/null) |
| `obligation_to_buy` | Zorunlu satın alma opsiyonu var mı (true/false/null) |
| `option_conditional` | Opsiyon şarta bağlı mı (örn. maç sayısı koşulu) |
| `contract_options_raw` | Transfermarkt'taki ham opsiyon metni |
| `parent_club_contract_until` | Ana kulüpteki sözleşme bitişi |
| `loan_fee_note` | Kiralama bedeli (varsa) |

**Not:** Transfermarkt, opsiyon bilgilerini her oyuncu için yayınlamaz; yayınlamayanlarda
alanlar `null` olarak bırakılmıştır (veri yok ≠ opsiyon yok).

## Veri Kaynağı ve Kapsam

- **Kaynak:** Transfermarkt (transfermarkt.com.tr) — kadro sayfaları, oyuncu profilleri,
  2026-27 transfer kayıtları
- **Çekim tarihi:** 31.08.2026 (28.08.2026 çekiminden sonra transferler güncellendi)
- **Kapsam:** 18 takım × 564 oyuncu (geniş kadro: A takım + kadroda listelenen genç oyuncular)
- Yaş değerleri 31.08.2026 referans tarihine göre hesaplanmıştır.
- Bazı genç/yeni oyuncularda doğum yeri, boy veya piyasa değeri Transfermarkt'ta boş olabilir;
  bu alanlar `null` bırakılmıştır.
- Kiraya verilen oyuncular (başka kulüplerde oynayanlar) kadro listesinde yer almaz;
  bunun yerine her `team.json` içinde `loaned_out_players` özet listesi bulunur.

## Transfer Güncellemesi (31.08.2026)

28 Ağustos çekiminden sonra Transfermarkt kadroları yeniden çekildi ve farklar işlendi
(**11 gelen / 11 giden**, 17 oyuncuda forma no / piyasa değeri / sözleşme alanı güncellendi):

**Gelenler:** Rafael Leão (Galatasaray ← AC Milan, OVR 83 — 5★ yetenek hareketleri),
Fabio Miretti (Beşiktaş ← Juventus, OVR 75), Kojo Peprah Oppong (Fenerbahçe ← OGC Nice,
OVR 74), Jean-Luc Dompé (Konyaspor ← Hamburger SV, OVR 74), Ermin Mahmic (Çorum FK ←
Slovan Liberec), Florian Ayé (Kocaelispor ← Servette FC, OVR 70), Prince Martor Jr. +
Erk Aslan (Gençlerbirliği U19), Muhammed Damar (Amed SFK U19), lig içi: Cengiz Ünder +
Göktan Gürpüz (Çorum FK).

**Gidenler:** Sofyan Amrabat, Moatasem Al-Musrati, Amir Hadziahmetovic, Richie Omorowa,
Mohamed Hassan Fofana, Berkay Kumlu, Emrullah Ertuş, Semih Akyıldız, Mert Önal,
lig içi: Cengiz Ünder ve Göktan Gürpüz (→ Çorum FK).

Yeni gelenlere tam veri hattı uygulandı: TM profil + fotoğraf çekimi, FM (sortitoutsi
FM26 — doğum tarihi doğrulamalı), FC (eski kulüplerin EA FC 27 sayfaları: Milan, Juventus,
Nice, Servette, Hamburg), SM (SoccerWiki kulüp/oyuncu sayfaları) kaynak araştırması,
konsensüs pozisyon + OVR, 45 stat, potansiyel ve playstyle üretimi. Lig içi transferlerde
(Ünder, Gürpüz) mevcut kaynak verileri yeni kulübe taşındı.

## Transfer Güncellemesi (19.11.2026)

31.08.2026 anlık görüntüsünden bugüne kadro hareketleri güncellendi. Kaynak:
FotMob güncel kadroları + transfer kayıtları (18 takımın tamamı tarandı; her
ayrılık transfer kaydıyla doğrulandı).

**Lig içi transferler (3)** — oyuncu klasörü ve kadro kaydı yeni kulübüne taşındı:
- **Çağlar Söyüncü**: Fenerbahçe → Çorum FK (04.09.2026, 2 yıllık sözleşme, forma 2)
- **Ümit Akdağ**: Alanyaspor → Beşiktaş (04.09.2026)
- **Dilhan Demir**: Gençlerbirliği → Amed SFK (06.02.2026 — Şubat'ta gerçekleşen, pakete işlenmemiş transfer)

**TFF 1. Lig paketine gidenler (12)** — SL paketinden çıkarıldı (1. Lig paketinde
kadrolarda zaten güncel — Murat Akpınar da FotMob taramasında zaten
Kayserispor kadrosundaydı; kaydına transfer bilgisi işlendi): Mamadou Fall (→İstanbulspor), Batuhan Yavuz (→İstanbulspor), Emrecan
Uzunhan (→İstanbulspor), Samet Yalçın (→Antalyaspor), Mame Mor Faye (→Esenler
Erokspor), Ebrima Ceesay (→Sivasspor), Serdar Gürler (→Iğdır FK), Kenan Fakılı
(→Bodrum FK), İlkan Sever (→Vanspor), Fernando Andrade (→Bodrum FK), Nuno da
Costa (→Antalyaspor), Ensar Kemaloğlu (→Kayserispor), Murat Cem Akpınar (→Kayserispor).

**Serbest oyuncular (10)** — kulüpsüz; `teams/serbest-oyuncular/` klasöründe,
`current_club` alanı **null** bırakıldı, veriden çıkarılmadılar: Talisca (Fenerbahçe),
Victor Nelsson (Galatasaray), John Lundstram ve Denis Drăguș (Trabzonspor),
Habib Keïta (Kocaelispor), Moussa Kyabou (Gençlerbirliği), Florin Ștefan
(Gaziantep FK), Alper Efe Pazar (Samsunspor), Hasan Yıldırım (Amed SFK),
Erdem Çalık (Eyüpspor).

**İki lig dışına gidenler (25)** — `teams/lig-disi-oyuncular/` klasöründe;
`current_club` gerçek yeni kulüp adı: Diego Carlos (Parma), João Mário (AEK
Athens), Rodrigo Becão (Rodina), Calegari (LA Galaxy), Amin Cherni (Nantes),
Marius Mouandilmadji (Olympiacos), Blaz Kramer ve Zan Zuzek (NK Celje), Ali
Badra Diabaté ve Cheick Tidiane Diabate (Al Qadsiah / Rudeš), Toni Borevković
(Vitória de Guimarães), Élan Ricardo (Györi ETO), René Mitongo (Estrela da
Amadora) ile Türkiye alt liglerine: Veysel Ünal, Adem Yeşilyurt (Kütahyaspor),
Yusuf Can Karademir (Yalovaspor), Arda Kılıç, Utku Eriş (Kırklarelispor),
Siraçhan Nas (Adanaspor), Enes Karakaş (Karşıyaka), Eyüp Değirmenci
(Malatyaspor), Tahsin Bülbül (Şanlıurfaspor), Ali Tarkan (Ağrı 1970 Spor),
Kaan Akyazı (Inegölspor), Eren Yağmur (Laçi).

**Yeni transferler (28)** — kadrolara eklendi (bio + piyasa değeri FotMob'tan;
statlar paket motorundan; fotoğraflar FotMob CDN): Youssoufa Moukoko (Çorum,
kiralık), Collins Sor (Amed), Lawrence Agyekum (Erzurumspor, kiralık), El
Chadaille Bitshiabu (Galatasaray, kiralık), Deniz Gül (Galatasaray), Abakar
Sylla, Ataberk Dadakdeniz, Efe Sarıkaya (Gaziantep FK), Rafael Luís, Pedro
Mendes, Victor Orakpo (kiralık), Hasan Oğul (Gençlerbirliği), Mehmet Öztürk,
Tino Anjorin (kiralık) (Göztepe), Ömer Bayram (Sarıyer'den), Jesurun Rak-Sakyi
(kiralık) (Kasımpaşa), Tobias Gulliksen (kiralık) (Kocaelispor), Ahmet Oğuz,
Mostafa Mohamed (Konyaspor), Strahinja Eraković, Mohamed Bayo (Samsunspor),
Franculino, Ali Habeşoğlu (Trabzonspor), Can Bozdoğan, Gennaro Borrelli
(kiralık) (Çaykur Rizespor), Feyttullah Gürlük (Çorum FK).

**Dokunulmayanlar (71)** — FotMob güncel kadro listelerinde görünmeyen ancak
transfer kaydı bulunmayan 71 oyuncu (çoğunlukla genç oyuncular) kulüplerinde
bırakıldı; liste dışı/gençlik durumu olabilir, çıkarılmaları yanıltıcı olurdu.

Notlar:
- Lig kadroları: **545 oyuncu** (18 takım); ayrıca 10 serbest + 25 lig dışı
  oyuncu veride tutuluyor (lig dışı klasörler `team.json` içermeyen nötr
  arşiv klasörleridir).
- Yeni transferlerin `id` alanı **FotMob kimliğidir** ve `transfermarkt_id`
  null'dur; paketin geri kalanı Transfermarkt kimliği kullanır.
- Yeni transferlerin OVR'ı paket içi **piyasa değeri → OVR medyan eğrisiyle**
  hesaplandı (fc/fm/sm konsensüs verisi bu oyuncular için bulunamadı);
  `ovr_detail` içinde işaretlendi.
- FotMob'un "Joe Mendes"/"Josafat Mendes" ve "Jaurès/Kouadou Assoumou" id
  değişiklikleri tespit edilip mevcut kayıtlarla eşleştirildi (çift kayıt
  oluşmadı).

### Düzeltme turu (19.11.2026, v3.1)

**Serbest oyuncu düzeltmesi:** İlk geçişte "serbest" işaretlenen 10 oyuncudan 7'si
web doğrulamasında kulüplü çıktı ve yerlerine taşındı — Talisca → Al Jazira (BAE),
Victor Nelsson → FC Nordsjælland (02.09.2026), John Lundstram → Leicester City
(bedelsiz), Erdem Çalık → Fatsa Belediyespor (TFF kaydı, 28.08.2026) lig-dışı
klasörüne; Denis Drăguș → Gaziantep FK (Trabzonspor'dan **kiralık**) ve Florin
Ștefan → Gaziantep FK (sözleşme yenileme, 30.06.2027) doğrudan lig kadrosuna geri
alındı; Hasan Yıldırım → Amed SFK'nın kendi oyuncusu olduğu için Amed kadrosuna
döndü (Özçamdibispor'a **kiralık** giden, `loaned_out_players` listesinde). Gerçekten
kulüpsüz kalanlar (3): Habib Keïta, Moussa Kyabou, Alper Efe Pazar.

**80+ OVR dengelemesi:** Oyun içinde görünen OVR, `ovrl.js`'teki gibi oyuncunun
statlarından mevki ağırlıklarıyla hesaplanıyor (`player.ovr` alanı yalnız yedek).
Paketin tüm oyuncuları bu hesapla tarandı; 25 oyuncu oyun-içi 80+ çıktı ve
EA FC ratingleriyle karşılaştırıldı. FC ratinginden **≥2 puan yüksek** 7 oyuncunun
statları oransal ölçeklendi ve `ovr` alanları yeni değere eşitlendi: Davinson
Sánchez 84→80, Nathan Aké 84→80, Milan Škriniar 85→81, Jayden Oosterwolde 80→76,
Emmanuel Agbadou 80→77, Leroy Sané 82→80, Abdülkerim Bardakcı 81→79. Karakter
statları (agresiflik/liderlik/cesaret) korunmuştur; playstyle rozetleri yeniden
değerlendirilmiştir. Salah, Vlahović, Fabinho (kaynakları FC verisi içermeyen
SM-konsensüs kayıtlar) ile Franculino (MV-tabanlı) ve farkı ≤1 olan oyunculara
dokunulmadı — kalanların oyun-içi OVR'ları zaten FC ratinglerinin altındaydı.

## Takım Klasörleri

| ID | Takım | ID | Takım |
|----|-------|----|-------|
| 11282 | Alanyaspor | 1467 | Göztepe |
| 12382 | Amed SFK | 6890 | İstanbul Başakşehir |
| 114 | Beşiktaş | 10484 | Kasımpaşa |
| 126 | Çaykur Rizespor | 120 | Kocaelispor |
| 37951 | Çorum FK | 2293 | Konyaspor |
| 39722 | Erzurumspor FK | 152 | Samsunspor |
| 7160 | Eyüpspor | 449 | Trabzonspor |
| 36 | Fenerbahçe | 141 | Galatasaray |
| 2832 | Gaziantep FK | 820 | Gençlerbirliği |
