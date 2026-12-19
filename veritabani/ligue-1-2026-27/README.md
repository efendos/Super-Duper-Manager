# Ligue 1 2026-27 Sezon Kadro Paketi

Bu paket, Ligue 1 2026-27 sezonunda mücadele eden 18 takımın **güncel kadrolarını** JSON formatında
sunar ve **Süper Lig 2026-27 / Serie A 2026-27 paketleriyle aynı stat modelini ve dosya yapısını** kullanır.
Veriler **30 Kasım 2026** referans tarihiyle derlenmiştir; yaşlar bu tarihe göre hesaplanmıştır.

Her oyuncu için **51/50 stat** (17 Teknik + 17 Fiziksel + 17 Mental; kalecide 16 Teknik) tanımlanmıştır ve
**tümü doldurulmuştur**: 512 oyuncu × 51/50 stat = **26,052 değer** (1-99 tam sayı, null yok).
Ayrıca her oyuncuda **potansiyel**, **playstyle rozetleri**, **uzman roller** ve **4 gizli stat** bulunur.

## Paket Yapısı

```
ligue-1-2026-27/
├── league.json                  ← Lig özeti + takım indeksi + DNCG bütçeleri (ID tabanlı)
├── stats_schema.json            ← 51/50 stat şema tanımı (saha oyuncusu / kaleci)
├── logo.png                     ← Ligue 1 logosu (Vikipedi)
├── README.md                    ← Bu dosya
└── teams/
    ├── 583-paris-saint-germain/  ← Takım klasörü: {Transfermarkt-ID}-{takım-adı}
    │   ├── team.json            ← Takım bilgisi + kadro indeksi + kiralık gidenler
    │   ├── logo.png             ← Takım logosu (Vikipedi madde görselinden)
    │   └── players/
    │       ├── 9727460-ousmane-dembele/   ← {Vikipedi pageid}-{oyuncu-adı} (madde yoksa 9xxxxx deterministik ID)
    │       │   ├── player.json  ← Oyuncunun tüm verileri (51/50 stat dahil)
    │       │   └── photo.webp   ← Oyuncu fotoğrafı (96×96 WebP)
    │       └── ...
    └── ... (18 takım)
```

## Veri Kaynağı ve Yöntem Farkları (SA/SL paketlerine göre)

Bu derlemede **FotMob, Transfermarkt, EA FC 27, SoccerWiki ve FM veritabanlarına erişilemedi**
(bot koruması / bölge engeli). Kaynaklar ve yöntem farkları açıkça belgelenmiştir:

| Bileşen | Kaynak | Not |
|---|---|---|
| Kadro listeleri, forma no, doğum tarihi, uyruk, sözleşme, kiralıklar | fr.wikipedia kulüp sayfaları "Effectif professionnel actuel" tabloları (Feff) | 14.12.2026 itibarıyla güncel; Metz/Nantes küme düştü, Le Mans/Troyes geldi |
| Boy, ayak, detaylı mevki, doğum yeri | Vikipedi oyuncu madde infobox'ları (fr + en) | Boy/foot alanı infobox'ta boş olanlarda null; fotoğrafsızlarda `photo_note` |
| **Oyuncu fotoğrafları** | **EA FC 27 resmi portreleri** (ea.com ratings CDN, ea_id birebir eşleşme) + TheSportsDB (kulüp eşleşmeli + VLM kimlik kontrolü) + web görsel araması (VLM doğrulamalı) | **Wiki görselleri kullanılmadı**; kimliği doğrulanamayan görseller reddedildi (yanlış kişi riski), akademi/gençlerde `photo_note` |
| Takım logoları / lig logosu | TheSportsDB kulüp armaları (TSDB erişim dışı kalanlarda paket fallback'i) | PNG, 160/256 px |
| **OVR + potansiyel piyasa değerleri** | **EA FC 27 resmi player ratings** (ea.com ratings veritabanı; ~%90 oyuncuda OVR doğrudan EA'den) + analist kalibrasyonu (EA olmayan akademi/gençlerde) | **MV↔OVR medyan eğrisi** (`log(MV) = 3.124212 + 0.119340·OVR + 0.000576·OVR²`) yeni OVR'a göre MV üretir; FM26 veri tabanlarına erişilemedi (bot koruması) — dürüst not |
| **Kulüp bütçeleri** | DNCG 2026-27 (Sportune/20minutes derlemesi) | Gerçek yayın verisi; toplam 2,29 milyar €, medyan 87,5 M€ |
| Stat değerleri | SL-kalibrasyonlu arketip motoru | Süper Lig paketinin 540 oyuncusundan ölçülen **gerçek rol sapmaları** taban |
| Oyuncu ID'leri | Vikipedi pageid (madde olanlar) | Madde olmayan altyapı oyuncularında deterministik 900000+ ID; `README` bunu açıkça belirtir |

**Güç dengesi hedefi:** takım OVR ortalamaları ve piyasa değeri toplamları bütçe sıralamasına hizalandı —
PSG (900 M€; OVR ort. 76,6) açık ara lider, ardından Marseille (185 M€; 69,0), Monaco (125 M€; 68,5),
Lyon/Lille/Rennes (~67) ve Paris FC (130 M€; 64,9 — 2026-27 başındaki 3. sırasıyla uyumlu) geliyor;
alt yarısı Troyes (59,1), Le Mans (59,9), Angers (60,1) ile kapanıyor. Bu yapı, Ligue 1'in diğer
büyük liglerden farkı olan PSG asimetrisini SL/Serie A paketlerindeki takım içi dağılım kurallarıyla birlikte korur.

## Oyuncu JSON Alanları (player.json)

| Alan | Açıklama |
|------|----------|
| `id` | Vikipedi pageid (madde yoksa deterministik 9xxxxx; klasör adıyla aynı) |
| `transfermarkt_id` | TM erişilemedi — null |
| `name` | Oyuncu adı (Feff `complet` alanı varsa tam ad) |
| `slug` | Klasör adıyla aynı URL-slug |
| `jersey_number` | Forma numarası (yoksa null) |
| `position` | Kaba mevki: Kaleci / Stoper / Bek / Orta Saha / Kanat / Forvet |
| `position_detail` | Detaylı mevki (örn. "Ön Libero", "Sağ Kanat") — infobox pozisyonu + analist |
| `position_full` | Tam mevki (örn. "Defans - Stoper") |
| `birth_date` / `birth_date_iso` | Doğum tarihi (TR / ISO) — Feff gün/ay/yıl alanlarından |
| `age` | Yaş — **30 Kasım 2026** itibarıyla |
| `height_cm` | Boy (infobox `{Taille\|m=…}`); boşsa null |
| `birthplace` | Doğum ülkesi (TR adı; infobox doğum yerinden) |
| `nationality` / `nationalities` | Birincil uyruk (Feff `nat` alanından, TR ülke adı) |
| `foot` | "Sağ ayak" / "Sol ayak" (infobox `pied`); boşsa null |
| `joined` / `joined_from` | Sözleşme başlangıç yılından türetilen katılım tarihi (01.07.YYYY) / Feff `ancien club` |
| `transfer_fee` | Kaynakta yayınlanmadığından null |
| `contract_until` | Sözleşme bitişi (Feff `contrat` 30.06.YYYY) |
| `market_value_eur` | Piyasa değeri (EUR) — analist tahmini, SL eğrisiyle hizalı |
| `loan` | Kiralık durumu (aşağıda detay) |
| `photo_url` / `photo_file` / `photo_path` / `photo_note` | EA FC 27 resmi portre URL'si (ea.com CDN) / paket içi 96×96 WebP; fotoğrafsızlarda `photo_note` |
| `profile_url` | Vikipedi oyuncu madde linki |
| `positions_playable` | Sıralı oynanabilir mevki listesi (tek kaynaklı — yukarıda açıklandı) |
| `ovr` | **Analist kalibrasyon OVR** (53-89; L1 güç dengesi) |
| `stats` | **51/50 oyuncu statı** (aşağıda detay) |
| `potential` / `potential_detail` | Potansiyel reyting + hesap detayı |
| `playstyles` | Playstyle rozetleri (çıkarım) + ayak/yıldız tahminleri |
| `specialist_roles` | FM rol taksonomisi ilk 3 (uyum ≥ 60) |
| `gizli_statlar` | 4 gizli özellik |

## Oyuncu Statları (`stats`) — 51 / 50 Stat (DOLDURULDU)

Stat adları ve kaleci-saha farkları paket kökündeki **`stats_schema.json`** ile **Süper Lig / Serie A
paketlerindeki 51/50 modeliyle birebir aynıdır** (karşılaştırılabilirlik korunur).

### Değerler Nasıl Üretildi?

1. **Çapa (anchor):** her oyuncunun analist OVR'si (MV eğrisiyle çapraz denetimli) seviyeyi belirler.
2. **Rol arketipleri — SL'den ölçüldü:** Süper Lig paketinin 540 oyuncusunda (45 stat) rol-bazlı
   gerçek sapmalar ölçüldü (CB/FB/CM/W/ST/GK); Ligue 1'de 51-stat şemasına genişletildi ve
   detay mevki ince ayarları (DM/AM/WM/CF ayrımı) eklendi. Birincil mevki %100 ağırlıklıdır
   (oynanabilir ikincil mevki verisi bu derlemede yok).
3. **Yaş eğrisi ve boy düzeltmeleri:** ≤20 fiziksel +2 / mental −5; 30+ fiziksel −3 (33+ −6);
   ≤172 cm hız/çeviklik +3, hava statları −5; ≥194 cm tersi.
4. **Gürültü:** deterministik md5 tohumlu (aynı oyuncu her çalıştırmada aynı değerleri üretir);
   rol-imza statlarda ±2, diğerlerinde ±1.
5. **OVR uzlaştırması:** rol ağırlıklı ortalama çapa OVR'ye 3 iterasyonda oturtulur
   (korunanlar: agresiflik/liderlik/cesaret + penaltı/duran top/korner).
6. **Üst uç sıkıştırma:** teknik/fiziksel soft 90 → hard 92; mental soft 87 → hard 90.
7. **Karakter statları:** agresiflik/liderlik/cesaret OVR'den bağımsız mutlak tabanda
   (rol primleri + yaş etkisi; 84 sert kelepçe).

## Potansiyel (`potential`)

MV tavanı + yaş faktörü yöntemi (SA paketiyle aynı):
potential = OVR + (MV eğrisi tavanı − OVR) × f(yaş); f: ≤21 %100, 22-23 %80, 24-25 %55,
26-27 %35, 28-29 %15, 30+ %5 (kalecilerde +4 yıl kayar). Kısıtlar: potential ≥ OVR,
büyüme ≤ +14, potential ≤ 94; 33+ yaşta (kalecide 37+) potential = OVR.

## Playstyle Rozetleri (`playstyles`) ve Uzman Roller (`specialist_roles`)

- **Playstyles:** EA verisi erişilemediğinden SL paketinin **stat eşiği çıkarım yöntemi** kullanıldı
  (Bitirici, Hızlı Rüzgar, Adam Geçen, Maestro, Kaya, Kaba Kuvvet, Hava Kralı, Kedi Refleksi…;
  en fazla 5 rozet). `fc_abilities` içindeki weak_foot/skill_moves yıldızları pozisyon+OVR bazlı
  **tahminidir** ve `kaynak` alanında böyle işaretlidir.
- **specialist_roles:** 24 rollerlik FM rol kataloğu (Bitirici Santrafor, Hedef Adam, Top Süren
  Stoper, Yıkıcı Ön Libero, Derin Oyun Kurucu, Süpürücü Kaleci…) statlarla skorlanır; oynanabilir
  mevkilerle filtrelenir, en uygun ilk 3 rol (uyum ≥ 60) listelenir.

## Gizli Statlar (`gizli_statlar`)

Süper Lig paketiyle aynı model: `profesyonellik`, `uyum`, `baski_direnci`, `sadakat` (1-99; FM 1-20 × 5).
Yetenekle ölçeklenmez; deterministik üretim (tohum = oyuncu ID), sinyaller: yaş, kulüpte yıl,
uyruk (yurt dışından gelenlerde uyum yüksek), kalecilere baskı direnci primi.

## Kiralık Durumu Alanı (`loan`)

| Alan | Açıklama |
|------|----------|
| `is_loaned` | Oyuncu bu takımda kiralık oynuyor mu (örn. Openda → Lyon, Athekame → Lyon, Detourbet → Monaco) |
| `parent_club` | Kiralığın yapıldığı (sahip) kulüp |
| `loan_end` | Kiralığın bitiş tarihi (sözleşme bitiş yılı) |
| `buy_option` / `obligation_to_buy` / `option_conditional` | Kaynak yayınlamıyor — null |
| `loan_fee_note` / `source` | null / kayıt kaynağı |

Kiralık giden oyuncular ana kadro listesinde yer almaz; her `team.json` içinde
`loaned_out_players` özeti vardır (67 kayıt, hedef kulüpler Vikipedi kiralık tablosundan).

## Kulüp Bütçeleri (DNCG 2026-27) ve Güç Dengesi

| Takım | Bütçe | Oyuncu | OVR ort. |
|---|---|---|---|
| 583 | Paris Saint-Germain | 900 M€ | 28 | 79.2 |
| 242 | Marseille | 185 M€ | 25 | 72.0 |
| 170 | Monaco | 125 M€ | 30 | 71.4 |
| 143 | Lyon | 110 M€ | 29 | 73.0 |
| 191 | Lille | 110 M€ | 26 | 72.7 |
| 245 | Rennes | 130 M€ | 26 | 72.7 |
| 7949 | Paris FC | 130 M€ | 30 | 70.4 |
| 655 | Nice | 60 M€ | 29 | 69.9 |
| 196 | Lens | 100 M€ | 29 | 72.5 |
| 1254 | Strasbourg | 100 M€ | 32 | 69.0 |
| 219 | Toulouse | 75 M€ | 32 | 66.9 |
| 343 | Auxerre | 50 M€ | 37 | 65.4 |
| 240 | Brest | 40 M€ | 26 | 68.0 |
| 1130 | Lorient | 60 M€ | 26 | 68.9 |
| 528 | Le Havre | 28 M€ | 28 | 67.1 |
| 423 | Angers | 30 M€ | 25 | 68.4 |
| 678 | Le Mans | 25 M€ | 28 | 67.0 |
| 377 | Troyes | 40 M€ | 26 | 66.3 |

Toplam **2.298 M€**, medyan **87,5 M€**. PSG bütçenin ~%39'unu tek başına taşıdığı için pakette
ligin gerçek asimetrisi korunur: PSG'nin 28 oyuncusunun toplam piyasa değeri ~1,0 milyar € iken
Troyes ~35 M€'dur. Kadro MV toplamları bütçe sıralamasıyla birebir eşleşmeyecek kadar sert
olmamalıdır; bu yüzden MV'ler oyuncu bazında analist ataması yapılmış, takım bazında yalnızca
bütçeyle **orantılı** kalmaları hedeflenmiştir.

## Takım Klasörleri

| ID | Takım | ID | Takım |
|----|-------|----|-------|
| 583 | Paris Saint-Germain | 170 | Monaco |
| 242 | Marseille | 143 | Lyon |
| 191 | Lille | 245 | Rennes |
| 7949 | Paris FC | 655 | Nice |
| 196 | Lens | 1254 | Strasbourg |
| 219 | Toulouse | 343 | Auxerre |
| 240 | Brest | 1130 | Lorient |
| 528 | Le Havre | 423 | Angers |
| 678 | Le Mans | 377 | Troyes |
