# Serie A 2026-27 Sezon Kadro Paketi

Bu paket, Serie A 2026-27 sezonunda mücadele eden 20 takımın **güncel kadrolarını** JSON formatında
sunar ve **Süper Lig 2026-27 paketiyle aynı stat modelini ve dosya yapısını** kullanır. Veriler
**30 Kasım 2026** tarihi itibarıyla çekilmiştir; yaşlar bu referans tarihine göre hesaplanmıştır.

Her oyuncu için **45 stat** (15 Teknik + 15 Fiziksel + 15 Mental) değil, **51/50 stat**
(17 Teknik + 17 Fiziksel + 17 Mental; kalecide 16 Teknik) tanımlanmıştır ve **tümü doldurulmuştur**:
613 oyuncu × 51/50 stat = **31.187 değer** (1-99 tam sayı, null yok). Ayrıca her oyuncuda
**potansiyel**, **playstyle rozetleri**, **uzman roller** ve **4 gizli stat** bulunur.

## Paket Yapısı

```
serie-a-2026-27/
├── league.json                  ← Lig özeti + takım indeksi (ID tabanlı)
├── stats_schema.json            ← 51/50 stat şema tanımı (saha oyuncusu / kaleci)
├── README.md                    ← Bu dosya
└── teams/
    ├── 506-juventus/            ← Takım klasörü: {Transfermarkt-ID}-{takım-adı}
    │   ├── team.json            ← Takım bilgisi + TAM KADRO (tüm oyuncular)
    │   ├── logo.png             ← Takım logosu (Transfermarkt CDN)
    │   └── players/
    │       ├── 690230-lautaro-martinez/   ← {FotMob-ID}-{oyuncu-adı}
    │       │   ├── player.json  ← Oyuncunun tüm verileri (51/50 stat dahil)
    │       │   └── photo.webp   ← Oyuncu fotoğrafı (128×128 WebP, minimize)
    │       └── ...
    └── ... (20 takım)
```

## Oyuncu JSON Alanları (player.json)

| Alan | Açıklama |
|------|----------|
| `id` | FotMob oyuncu ID'si (klasör adıyla aynı) |
| `transfermarkt_id` | Transfermarkt ID — bu pakette oyuncular FotMob kimliğiyle listelenir, **null** |
| `name` | Oyuncu adı |
| `name_in_home_country` | Anavatanındaki adı — kaynakta bulunmadığı için null |
| `jersey_number` | Forma numarası (yoksa null) |
| `position` | Kaba mevki: Kaleci / Stoper / Bek / Orta Saha / Kanat / Forvet |
| `position_detail` | Detaylı mevki (örn. "Ön Libero", "Sağ Kanat") |
| `position_full` | Tam mevki bilgisi (örn. "Orta Saha - Ön Libero") |
| `birth_date` / `birth_date_iso` | Doğum tarihi (TR / ISO format) |
| `age` | Yaş — **30 Kasım 2026 itibarıyla** hesaplanmıştır |
| `height_cm` | Boy (cm); FotMob'ta boş gençlerde null |
| `birthplace` / `birthplace_city` / `birthplace_country` | Doğum ülkesi (Türkçe); kaynak şehir verisi yayınlamadığından şehir null |
| `nationality` / `nationalities` | Birincil uyruk (Türkçe ülke adı) |
| `foot` | Tercih edilen ayak ("Sağ ayak" / "Sol ayak") |
| `joined` / `joined_from` / `transfer_fee` | Takıma katılım tarihi / kaynak kulüp / bonservis (FotMob transfer kayıtları) |
| `contract_until` | Sözleşme bitişi |
| `market_value_eur` | Güncel piyasa değeri (EUR, sayısal; Transfermarkt kaynaklı FotMob verisi) |
| `loan` | **Kiralık durumu** (aşağıda detay) |
| `photo_url` / `photo_file` / `photo_path` | FotMob CDN fotoğraf URL'si / paket içi dosya yolu — fotoğraflar **128×128 WebP** olarak paketlenmiştir (kaynakta fotoğrafı olmayan 10 genç oyuncuda `photo_file` null ve `photo_note` var) |
| `profile_url` | FotMob oyuncu profil linki |
| `positions_playable` | **Sıralı oynanabilir mevki listesi** (FC+SM+FotMob konsensüsü, aşağıda detay) |
| `source_positions` | Ham kaynak verisi (FC pozisyon/alt-mevki/OVR/yetenek yıldızları, SM pozisyon/rating, FotMob pozisyon geçmişi) |
| `ovr` / `ovr_detail` | **Hesaplanmış genel reyting** (40-99) + hesap detayı |
| `stats` | **51/50 oyuncu statı** (aşağıda detay) |
| `potential` / `potential_detail` | **Potansiyel reyting** + hesap detayı |
| `playstyles` | **Playstyle rozetleri** + EA FC 27 yetenek yıldızları |
| `specialist_roles` | **Uzman olduğu roller** — FM rol taksonomisi, uyum yüzdeli |
| `gizli_statlar` | **4 gizli özellik** |

## Oynanabilir Mevkiler (`positions_playable`) — FC + SM + FotMob Konsensüsü

| Kaynak | Sağladığı veri |
|--------|----------------|
| **FC** | EA FC 27 takım reyting sayfaları — ana mevki + alternatif pozisyonlar |
| **SM** | SoccerWiki kulüp kadroları — pozisyon kodları (örn. `DM,M(C)`) + rating |
| **FotMob** | Oyuncu sayfası mevki geçmişi — pozisyon başına maç sayısı (occurrences) |

- Birincil mevki önceliği: **FC → FotMob (en çok oynanan) → SM → FotMob ilk**.
- `ranked[]` sıralı listede her mevkinin `sources` kümesi verilir (FC / SM / FotMob).
- `confidence`, kaynak sayısına göre `yüksek / orta / düşük` olarak etiketlenir.
- **Analist düzeltmeleri:** konsensüs gerçek profile uymadığında düzeltildi
  (El Bilal Touré LM→ST, Riccardo Orsolini RM→RW, Junior Messias CM→CAM, Assane Diao RM→RW —
  dördünde de FotMob mevki geçmişi düzeltmeyi doğruluyor).

**Mevki kodları:** `GK` Kaleci, `CB` Stoper, `RB` Sağ Bek, `LB` Sol Bek, `RWB` Sağ Kanat Beki,
`LWB` Sol Kanat Beki, `CDM` Ön Libero, `CM` Merkez Orta Saha, `CAM` Ofansif Orta Saha,
`RM` Sağ Orta Saha, `LM` Sol Orta Saha, `RW` Sağ Kanat, `LW` Sol Kanat, `CF` Forvet Arkası,
`ST` Santrafor.

## OVR Hesaplaması (`ovr`)

OVR **hesaplanmış** bir değerdir (kopyalanmamıştır). Süper Lig paketinde kullanılan üçlü konsensüsün
bu paketteki karşılığı **FC + SM + MV** üçlüsüdür (aşağıda FM notuna bakınız):

1. **FC (EA FC 27):** ea.com resmi reyting sayfalarından `overallRating` — ağırlık **0.55**.
2. **SM (SoccerWiki):** kulüp kadro rating'i, Süper Lig paketiyle aynı 2. derece kalibrasyon eğrisiyle
   çevrilir: `OVR ≈ 0.0304·R² − 3.743·R + 171.15` — ağırlık **0.25**.
3. **MV (piyasa değeri):** Süper Lig paketinin 540 oyuncusundan (MV ↔ konsensüs-OVR çiftleri)
   öğrenilen **log-MV medyan eğrisi** (kuadratik + bin-medyan kelepçesi) — ağırlık **0.20**.
4. Kaynak eksikse ağırlıklar yeniden normalize edilir; hiç kaynak yoksa MV+yaş tahmini
   `ovr_detail.method = "mv tahmini"` ile işaretlenir.

**FM notu:** Süper Lig paketi FM (FMInside/sortitoutsi) bileşeni içeriyordu; FM26/27 veritabanları
bu derlemede erişilemedi (bot koruması/üyelik gereksinimi). Bu yüzden FM CA/PA alanları yoktur ve
OVR konsensüsü FC+SM+MV ile hesaplanmıştır; yöntem farkı `league.json → positions_and_ovr` içinde
belgelenmiştir.

Ölçek: **40-99**. Hesap detayları her oyuncunun `ovr_detail` alanındadır (yöntem, bileşenler,
ağırlıklar). Takım ortalamaları `team.json → ovr_summary`, lig özeti `league.json` içindedir.

## Oyuncu Statları (`stats`) — 51 / 50 Stat (DOLDURULDU)

Saha oyuncusu için toplam **51 stat** (17 Teknik + 17 Fiziksel + 17 Mental), kaleci için **50 stat**
(16 Teknik + 17 Fiziksel + 17 Mental). Stat adları, kategori yerleşimi ve kaleci-saha farkları
paket kökündeki **`stats_schema.json`** dosyasında makine-okunur biçimde durur; **Süper Lig
paketindeki 51/50 stat modeliyle birebir aynıdır** (karşılaştırılabilirlik korunur).

### Stat Değerleri Nasıl Üretildi? (Yöntem)

Motor `scripts/stats_engine.py` içinde deterministiktir (tohum = oyuncu ID; aynı oyuncu her
çalıştırmada birebir aynı değerleri üretir).

1. **Çapa (anchor):** FC+SM+MV konsensüs OVR her oyuncunun seviyesini belirler (FM seviyesi = OVR/5).
2. **Rol arketipleri — SL'den öğrenildi:** Süper Lig paketinin 540 oyuncusu (45 stat × rol-profil
   ağırlıkları) üzerinden **NNLS regresyonu** ile 11 rol (GK, CB, FB, WB, DM, CM, AM, WM, W, CF, ST)
   için stat-başı sapma tabloları ve yaş/boy kovaryat katsayıları öğrenildi. Böylece Süper Lig
   paketinin kullanıcı incelemesinden geçmiş kalibrasyon davranışı (karakter statları mutlak tabanı,
   zayıf alan ofsetleri, yaş eğrisi) Serie A'ya taşındı. İkincil mevkiler %72/%18/%7/%3 ile harmanlanır.
3. **Gerçek EA FC 27 attribute harmanı:** EA takım sayfalarındaki gerçek attribute değerleri
   (acceleration, sprint speed, finishing, passing, defending, gk… 40 alan) paket statlarına
   **%60 EA / %40 arketip** ağırlıkla harmanlanır — haritalama motor içinde tanımlıdır
   (örn. `sprintSpeed → hiz`, `finishing → bitiricilik`, `gkReflexes → refleks_kurtaris`).
4. **OVR uzlaştırması:** statların rol ağırlıklı ortalaması çapa OVR'ye analitik tek adımda
   oturtulur (koruma listesi dışındaki statlar ağırlık-orantılı düzeltilir; korumalılar:
   agresiflik/liderlik/cesaret + penaltı/duran top/korner).
5. **Üst uç sıkıştırma:** teknik/fiziksel statlarda soft tavan 90, sert tavan 92; mentalde 87/90.
6. **Karakter statları (TUR-2 kalibrasyonu):** agresiflik/liderlik/cesaret OVR'den bağımsız mutlak
   tabanda üretilir (rol primleri + yaş etkisi; 84 sert kelepçe; lig ortalamaları ~57/54/58).
7. **Kaleci özel kalibrasyonu:** kaleci hız/hızlanma lig ortalaması ~37-40 (SL gerçek FC bandıyla
   uyumlu); kaleci teknik bloğu EA `gk*` attribute'larıyla harmanlanır.

### 2 Turlu Gerçeklik Kalibrasyonu

- **TUR 1 (motor denetimi):** Lig geneli dağılım hedefleri ölçüldü — stat ortalaması, karakter
  statları, GK hız bandı, OVR-drift. İki motor hatası (ölçek karışımı, GK tablo araması)
  bulundu ve düzeltildi; aralık 28-92, OVR-drift <0.5'e indi.
- **TUR 2 (analist denetimi):** **4 bağımsız futbol analist ajanı**, 20 takımın her birinin en üst
  segment oyuncularını (toplam ~200 oyuncu, 45 stat) gerçek futbol bilgisine göre tek tek denetledi.
  **68 manuel kalibrasyon düzeltmesi** uygulandı; her düzeltme `stats.meta.analist_duzeltmeleri`
  içinde (from → to + gerekçe + ajan grubu) saklanır. Örnekler:
  - Lautaro Martínez (1.74 m) — hava_mucadelesi 91→78, hava_topu_gucu 88→75, kafa_vurusu 88→79;
    Inter kaptanının liderliği 54→82
  - Alessandro Bastoni — pozisyon_alma 64→86 (imza gücü)
  - Nick Woltemade (1.98 m) — hiz 84→75, hizlanma 86→74
  - Serie A stoper konumlanma paketi: Saúl Coco 49→74, Comuzzo 52, Scalvini 54, Drăgușin, Hien…
  - Kaptan/liderlik paketi: Modrić 63→85, De Bruyne 59→82, Di Lorenzo 59→80, Dybala 58→76,
    Zaccagni 51→75, Pessina 55→74, Alaba 62→83…
  - İmza düzeltmeleri: Kessié penaltı 69→80, Simeone calisma_azmi 72→85, Dovbyk hiz 81→75,
    Schmid hiz 82→70, Busio denge 87→78

**Kalite kontrolü sonuçları (2 tur sonrası):**
- Değer aralığı 28-92, lig ortalaması 67.5 (OVR ort. 71.9; Süper Lig paketindeki ofset −3.4, burada −4.4)
- Karakter statları hedefte: agresiflik 56.8 (hedef ~57), liderlik 54.1 (~54), cesaret 58.4 (~58); 84+ liderlik yalnızca analist düzeltmeli oyuncularda
- Kaleci hızı lig ort. ~37 (gerçek FC'de 38-48 bandı), kaleci statlarında tam varyans
- Rol ağırlıklı türetilen OVR, çapa ile <0.5 sapmada (0 tutarsızlık)

## Potansiyel (`potential`)

FM PA kaynağı erişilemediğinden Süper Lig paketinin **FM-PA'sız oyuncu yöntemi** (yaş + piyasa
değeri tahmini) genelleştirilmiştir:

1. **Tavan:** oyuncunun güncel piyasa değeri, SL'den öğrenilen MV→OVR medyan eğrisine vurulur
   (genç oyuncunun yüksek MV'si doğal olarak büyüme potansiyeli taşır).
2. **Yaş faktörü:** potential = OVR + (tavan − OVR) × f(yaş); f: ≤21 %100, 22-23 %80, 24-25 %55,
   26-27 %35, 28-29 %15, 30+ %5 (kalecilerde pencere +4 yıl kayar).
3. **Kısıtlar:** potential ≥ OVR; büyüme ≤ +14; potential ≤ 94; 33+ yaşta (kalecide 37+)
   potential = OVR. MV'si olmayan gençlerde yaş bazlı varsayılan tavan kullanılır
   (≤19 +14 … ≤23 +10, detay `potential_detail` içinde).

## Playstyle Rozetleri (`playstyles`) ve Uzman Roller (`specialist_roles`)

### `playstyles` — gerçek EA FC 27 rozetleri + çıkarım

Süper Lig paketinden farklı olarak bu pakette **gerçek EA FC 27 PlayStyle/PlayStyle+ rozetleri**
EA takım reyting sayfalarından alınmıştır (kaynak: `takım sayfası (EA FC 27)`; ör. Bremer
`Bruiser+`). Stat eşikli çıkarım rozetleri (SL yöntemi) yalnızca 5 rozet dolana kadar ve gerçek
rozetle çakışmayacak şekilde eklenir. `fc_abilities` altında **yetenek hareketi (skill moves)**,
**zayıf ayak (weak foot)** yıldızları ve ayak bilgisi EA'den gelir (ör. Lautaro: SM 4★ / WF 4★);
4★+ zayıf ayak rozet olarak eklenir. FC 27'nin yeni rozet adları (Precision Header, Aerial
Fortress, Enforcer, Gamechanger…) EA resmi adlarıyla verilmiştir.

### `specialist_roles` — FM rol taksonomisi

Her oyuncunun statları, 24 rollerlik FM rol kataloğu (Bitirici Santrafor, Hedef Adam, Top Süren
Stoper, Yıkıcı Ön Libero, Derin Oyun Kurucu, Süpürücü Kaleci…) ile skorlanır: her rolün tanımlı
stat setinin ağırlıklı ortalaması **uyum yüzdesi** verir. Oyuncunun oynanabilir mevkileriyle
filtrelenir, en uygun ilk 3 rol listelenir (uyum ≥ 60). Örnek: Barella → Derin Oyun Kurucu /
Oyun Kurucu Orta Saha / Kutu-Kutuya; Lautaro → Akan Forvet %87 / Bitirici Santrafor %87.

## Gizli Statlar (`gizli_statlar`) — 4 Gizli Özellik

Süper Lig paketiyle aynı model: `profesyonellik`, `uyum`, `baski_direnci`, `sadakat`
(1-99; FM 1-20 × 5). Yetenekle ölçeklenmez; deterministik üretim (tohum = oyuncu ID), sinyaller:
yaş, kulüpte geçirilen yıl, uyruk (yurt dışından gelenlerde uyum yüksek), kalecilere baskı
direnci primi. Her oyuncunun alanında `aciklama`, `yontem` ve `tanimlar` blokları vardır.

## Kiralık Durumu Alanı (`loan`)

| Alan | Açıklama |
|------|----------|
| `is_loaned` | Oyuncu bu takımda kiralık oynuyor mu |
| `parent_club` | Kiralığın yapıldığı (sahip) kulüp |
| `loan_end` | Kiralığın bitiş tarihi |
| `buy_option` / `obligation_to_buy` / `option_conditional` | Opsiyon bilgisi — kaynak yayınlamadığından null |
| `loan_fee_note` / `source` | Kiralama bedeli / kayıt kaynağı |

Kiralık giden oyuncular ana kulüp kadro listesinde yer almaz; her `team.json` içinde
`loaned_out_players` özet listesi bulunur (FotMob "Players out" kayıtlarından).

## Veri Kaynağı ve Kapsam

- **Kadro/biyografi/piyasa değeri/transfer/foto:** FotMob (imzalı API) — 20 takım × 613 oyuncu, %100
- **OVR + pozisyon + yetenek yıldızları + PlayStyles + gerçek attribute'lar:** EA FC 27 resmi
  reyting sayfaları (ea.com) — 20/20 takım tarandı; 613 oyuncunun 461'i (%75) EA'de eşleşti
  (eşleşmeyenler ağırlıkla EA'de kart bulunmayan altyapı gençleri)
- **Pozisyon kodları + SM rating:** SoccerWiki kulüp kadroları — 20/20 takım; 578 oyuncu (%94) eşleşti
- **Takım klasör ID'leri / logolar:** Transfermarkt (logo: TM wappen CDN)
- Yaş değerleri 30.11.2026 referansına göre hesaplanmıştır.
- Bazı genç oyuncularda boy, ayak veya piyasa değeri kaynağında boştur; bu alanlar null bırakılmıştır
  (77 boy, 42 MV, 25 ayak).
- Kadrolar 30.11.2026 itibarıyla FotMob'un güncel listeleridir; 2026 yaz+kış transferleri (örn.
  Vicario → Juventus, Woltemade → Juventus, Provedel → Inter, Castro → Roma, Kean → Como kiralık)
  kaynağından yansıtır.

## Takım Klasörleri

| ID | Takım | ID | Takım |
|----|-------|----|-------|
| 5 | Milan | 506 | Juventus |
| 12 | Roma | 619 | Napoli |
| 103 | Bologna | 800 | Atalanta |
| 140 | Parma | 813 | Como |
| 396 | Lazio | 398 | Sassuolo |
| 410 | Udinese | 416 | Torino |
| 430 | Fiorentina | 900 | Lecce |
| 902 | Frosinone | 1380 | Cagliari |
| 1404 | Venezia | 252 | Genoa |
| 2919 | Monza | 46 | Inter |
