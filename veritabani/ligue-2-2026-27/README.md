# Ligue 2 2026-27 Sezon Kadro Paketi

Bu paket, Ligue 2 2026-27 sezonunda mücadele eden 18 takımın **güncel kadrolarını** JSON formatında
sunar ve **Süper Lig / Serie A / Ligue 1 2026-27 paketleriyle aynı stat modelini ve dosya yapısını** kullanır.
Veriler **30 Kasım 2026** referans tarihiyle derlenmiştir; yaşlar bu tarihe göre hesaplanmıştır.

Her oyuncu için **51/50 stat** (17 Teknik + 17 Fiziksel + 17 Mental; kalecide 16 Teknik) tanımlanmıştır ve
**tümü doldurulmuştur**: 492 oyuncu × 51/50 stat = **25,039 değer** (1-99 tam sayı, null yok).
Ayrıca her oyuncuda **potansiyel**, **playstyle rozetleri**, **uzman roller** ve **4 gizli stat** bulunur.

## Paket Yapısı

```
ligue-2-2026-27/
├── league.json                  ← Lig özeti + takım indeksi + bütçe bantları (ID tabanlı)
├── stats_schema.json            ← 51/50 stat şema tanımı (saha oyuncusu / kaleci)
├── logo.png                     ← Ligue 2 logosu
├── README.md                    ← Bu dosya
└── teams/
    ├── 7xxxxx-fc-nantes/         ← Takım klasörü: {deterministik-ID}-{takım-adı}
    │   ├── team.json            ← Takım bilgisi + kadro indeksi + kiralık gidenler
    │   ├── logo.png             ← Takım logosu
    │   └── players/
    │       ├── <pageid>-<oyuncu-adı>/   ← {Vikipedi pageid}-{oyuncu-adı} (madde yoksa 9xxxxx deterministik ID)
    │       │   ├── player.json  ← Oyuncunun tüm verileri (51/50 stat dahil)
    │       │   └── photo.webp   ← Oyuncu fotoğrafı (96×96 WebP) — yalnız doğrulanmışsa
    │       └── ...
    └── ... (18 takım)
```

## Veri Kaynağı ve Yöntem Farkları (L1 paketine göre)

| Bileşen | Kaynak | Not |
|---|---|---|
| Kadro listeleri, forma no, doğum tarihi, uyruk, sözleşme, kiralıklar | fr.wikipedia kulüp sayfaları effectif tabloları (Feff) | REST v1 kanalıyla alındı (action API kısıtlaması aşıldı) |
| Boy, ayak, detaylı mevki, doğum yeri | Vikipedi oyuncu madde infobox'ları (fr + en) | Boş alanlarda null |
| **Oyuncu fotoğrafları** | **EA FC 27 resmi portreleri** (ea.com ratings CDN, ea_id birebir eşleşme) + TheSportsDB (kulüp eşleşmeli kimlik + VLM ikinci doğrulama) + web görsel araması (VLM doğrulamalı) | **Wiki görselleri kullanılmadı.** Tekrar koruması: (1) aynı URL iki oyuncuya verilmez, (2) md5 tekrarı reddedilir, (3) siluet/yer tutucular elenir; kimliği doğrulanamayanlar fotosuz kalır (`photo_note`) |
| Takım logoları / lig logosu | TheSportsDB kulüp armaları (14/18; TSDB'de olmayan 4 kulüpte paket fallback'i) | PNG, 160/256 px |
| **OVR + potansiyel piyasa değerleri** | **EA FC 27 resmi player ratings** (ea.com ratings veritabanı; ~%84 oyuncuda OVR + ~30 özellik doğrudan EA'den) + analist EXPLICIT/auto katmanı (EA olmayan akademi/gençlerde) | **MV↔OVR medyan eğrisi** yeni OVR'a göre MV üretir; FM26 veri tabanlarına erişilemedi (bot koruması) — dürüst not |
| **Kulüp bütçeleri** | Analist tahmini bantlar | DNCG'nin 2026-27 L2 yayınları derleme tarihinde doğrulanamadı — değerler L2 gerçek bantlarıyla hizalı TAHMİNdir ve league.json'da böyle işaretlidir |
| Stat değerleri | SL-kalibrasyonlu arketip motoru | Ligue 1 paketiyle aynı motor (L2 tuzlu tohum) |
| Takım ID'leri | Deterministik 7xxxxx | Transfermarkt erişilemedi; `transfermarkt_id: null` + not team.json'da |

**Güç dengesi hedefi:** küme düşen L1 kulüpleri ve büyükler üst bantta — Nantes (~63.9 OVR ort),
Saint-Étienne (~63), Metz (~63), Montpellier (~62), Reims (~62); orta bant Sochaux/Dijon (~59-60);
alt bant Rodez/Annecy/Pau (~57) ve Boulogne (~56). Bu sıralama bütçe bantlarıyla hizalıdır ve
L1 zayıf bandının (Troyes ~59) biraz altı/üstü ile L2 gerçeğine uygun kesişim sağlar.

## Oyuncu JSON Alanları (player.json)

| Alan | Açıklama |
|------|----------|
| `id` | Vikipedi pageid (madde yoksa deterministik 9xxxxx; klasör adıyla aynı) |
| `transfermarkt_id` | TM erişilemedi — null |
| `name` / `slug` | Oyuncu adı (Feff `complet` alanı varsa tam ad) / klasör adıyla aynı slug |
| `jersey_number` | Forma numarası (yoksa null) |
| `position` / `position_detail` / `position_full` | Kaba mevki / detaylı mevki / tam mevki |
| `birth_date` / `birth_date_iso` / `age` | Doğum tarihi (TR/ISO) ve yaş — 30 Kasım 2026 itibarıyla |
| `height_cm` | Boy (infobox); boşsa null |
| `birthplace` | Doğum ülkesi (TR adı) |
| `nationality` / `nationalities` | Birincil uyruk (TR ülke adı) |
| `foot` | "Sağ ayak" / "Sol ayak" (infobox); boşsa null |
| `joined` / `joined_from` | Sözleşme başlangıcından türetilen katılım (01.07.YYYY) / Feff `ancien club` |
| `transfer_fee` | Kaynakta yayınlanmadığından null |
| `contract_until` | Sözleşme bitişi (Feff `contrat` → 30.06.YYYY) |
| `market_value_eur` | Piyasa değeri (EUR) — analist tahmini, SL eğrisiyle hizalı |
| `loan` | Kiralık durumu (aşağıda detay) |
| `photo_url` / `photo_file` / `photo_path` / `photo_note` | Kaynak URL / paket içi 96×96 WebP; doğrulanamayanlarda `photo_note` |
| `profile_url` | Vikipedi oyuncu madde linki |
| `positions_playable` | Sıralı oynanabilir mevki listesi (tek kaynaklı) |
| `ovr` | **Analist kalibrasyon OVR** (L2 bandı ~52-70) |
| `stats` | **51/50 oyuncu statı** (L1 paketiyle aynı şema) |
| `potential` / `potential_detail` | Potansiyel reyting + hesap detayı |
| `playstyles` | Playstyle rozetleri (çıkarım) + ayak/yıldız tahminleri |
| `specialist_roles` | FM rol taksonomisi ilk 3 |
| `gizli_statlar` | 4 gizli özellik |

## Stat Üretimi (Özet)

1. **Çapa:** analist OVR (EXPLICIT tek tek atama; AN dışı auto_l2 formülü — takım baz + forma no
   1-11 → +3 / 12-16 → +1, kaptan +2, yaş eğrisi ≤19 −2 / ≥33 −2, md5 gürültü ±1.6, kelepçe baz±8).
2. **Rol arketipleri:** SL paketinden ölçülen rol sapmaları (L1 paketiyle aynı offsetler, L2 tuz).
3. **Yaş eğrisi ve boy düzeltmeleri:** L1 paketiyle birebir aynı kurallar.
4. **OVR uzlaştırması + üst uç sıkıştırma:** rol ağırlıklı; teknik/fiziksel soft 90 → hard 92,
   mental soft 87 → hard 90.
5. **Karakter statları:** agresiflik/liderlik/cesaret mutlak taban (84 kelepçe); kaptanlara analist primi.

## Fotoğraf Tekrarı Koruması (L1 dersleri)

L1 paketinde 159 fotoğrafın yanlış eşleşen ortak wiki görselleri olduğu tespit edilip temizlendi.
Bu pakette üretim sırasında üç katmanlı koruma uygulanır: (1) aynı kaynak URL'si iki oyuncuya
verilemez, (2) indirilen görselin md5'i daha önce kabul edilmiş görselle birebir aynıysa reddedilir,
(3) düz/tek renk görseller (siluet yer tutucular) piksel varyansı denetimiyle elenir. Fotoğrafı
doğrulanamayan oyuncular `photo_note` ile işaretlenir — yanlış fotoğraf atanmaz.

## Kiralık Durumu Alanı (`loan`)

`is_loaned` / `parent_club` / `loan_end` / `buy_option` / `obligation_to_buy` / `option_conditional` /
`loan_fee_note` / `source` — L1 paketiyle aynı yapı. Kiralık gidenler ana kadro listesinde yer almaz;
her `team.json` içinde `loaned_out_players` özeti vardır (27 kayıt).

## Kulüp Bütçeleri (analist tahmini) ve Takım Listesi

| ID | Takım | Bütçe | Oyuncu | OVR ort. |
|---|---|---|---|---|
| 778079 | Nantes | 45 M€ | 33 | 67.2 |
| 763433 | Saint-Étienne | 40 M€ | 26 | 66.9 |
| 793093 | Metz | 35 M€ | 29 | 65.6 |
| 714483 | Montpellier | 32 M€ | 26 | 63.6 |
| 725206 | Reims | 25 M€ | 25 | 65.5 |
| 727225 | Dijon | 15 M€ | 32 | 61.5 |
| 736459 | Clermont | 12 M€ | 31 | 62.3 |
| 721361 | Guingamp | 12 M€ | 28 | 62.8 |
| 781709 | Sochaux | 12 M€ | 29 | 62.1 |
| 779904 | Grenoble | 12 M€ | 27 | 63.0 |
| 783508 | Nancy | 10 M€ | 31 | 62.8 |
| 764449 | Red Star | 10 M€ | 25 | 63.7 |
| 703598 | Dunkerque | 10 M€ | 22 | 62.3 |
| 706166 | Pau | 9 M€ | 27 | 63.0 |
| 736056 | Annecy | 8 M€ | 26 | 62.9 |
| 797384 | Rodez | 7 M€ | 25 | 62.3 |
| 798314 | Laval | 7 M€ | 25 | 62.8 |
| 792207 | Boulogne | 6 M€ | 25 | 63.4 |

Toplam **307 M€**, medyan **12 M€**. Bütçeler analist tahminidir; DNCG'nin 2026-27
Ligue 2 yayınları derleme tarihinde doğrulanamadı. Kadro OVR ortalamaları bütçe sıralamasıyla hizalıdır.
