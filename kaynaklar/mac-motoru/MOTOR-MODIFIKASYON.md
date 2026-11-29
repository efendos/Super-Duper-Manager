# Maç Motoru — Modifikasyon Rehberi

Bu dosya, `kaynaklar/mac-motoru/` altındaki maç motorunu ileride değiştirecek geliştirici için hazırlanmıştır. Amaç: minify çekirdeği bozmadan yeni taktik, istatistik, olay veya grafik eklemek.

## 1. Dosya haritası

| Dosya | Görev |
|---|---|
| `js/mac-motoru/mac-motoru.engine.js` | Minify edilmiş çekirdek: `MatchEngine`, oyuncu/fizik, taktik, olay, istatistik, enerji/moral. |
| `kaynaklar/mac-motoru/mac-motoru.js` | Maç ekranı UI: skorbord, saha, canlı paneller, sonuç ekranı, maç oturumu. |
| `kaynaklar/mac-taktik/mac-taktik.js` | Ana Taktik Tahtası ile maç oturumu arasındaki köprü. Kalıcı depo yok. |
| `kaynaklar/taktik-tahtasi/taktik-tahtasi.js` | 11+7 maç kadrosu, canlı kilitler, diziliş/şablon/ayarlar. |
| `js/main.js` | Maç öncesi vitals, form, kondisyon, fikstür sonucu, basın ve ekonomi köprüleri. |

## 2. Genel API sözleşmesi

Motor `window.MACMOTORU` üzerinden şunları açar:

- `FORMATIONS`: Hazır diziliş listesi (`name`, `positions[{role,x,y}]`).
- `MatchEngine(seed, homeSheet, awaySheet, weatherKind)`: Maçı adım adım çalıştırır.
- `buildTeamSheet(team, folder, teamIdx)`: Ham takımdan motor takım sayfası üretir.
- Takım sayfası `formation` (top bizdeyken) ve `formationAlt` (top rakipteyken) taşır; ikisi de `FORMATIONS` içinde kayıtlı olmalıdır. `formationAlt` yoksa motor ana şekli kullanır.
- AI takım sayfaları artık statik rating bandı yerine `team.aiManagerProfile` (TD kişiliği) ile üretilir: `MACMOTORU_UI.aiPlanFor(team, opponent, isHome)` formasyon + iki faz talimatı + XI döndürür. Önizleme ve maç aynı deterministik planı kullanır; profil yoksa eski rating bandı fallback'tir.
- `mapPlayer(rawPlayer, teamIdx, slot, role)`: Ham oyuncuyu motor oyuncusuna çevirir.
- `statsAt(result, time)`: O ana kadarki istatistikler (`shots`, `onTarget`, `xg`, `passesAttempted`, `passesCompleted`, `corners`, `fouls`, `offsides`, `yellowCards`, `redCards`, `bigChances`, `saves`).
- `playerVitalsAt(result, player, time)`: `{ energy, morale, rating }`.
- `possessionAt(result, time)`: Ev sahibi topla oynama yüzdesi.
- `phaseAt`, `scoreAt`, `minuteLabelAt`, `computeRatings`, `fmtXg`.

Yeni kod eklerken bu isimleri koru; UI bu API'ye bağlıdır.

## 3. Ana tahta → motor dönüşümü

1. `TAKTIK_TAHTASI.matchPlan(team)` iki fazın `{formation, slots, template, vals, xiIds}` planını verir. İki fazın **oyuncu seti ortaktır**; yalnız formasyon/talimatlar ayrıdır.
2. `ensureEngineFormation(name, slots, keySuffix)` ana tahtadaki slotları motor `positions` yapısına çevirir:
   - Ana tahta `{k,x,y,pk}`: `x` genişlik, `y` hücum hattı, `pk` kullanıcı/TD mevki seçimi.
   - Motor `{role,x,y}`: `x` kendi kalesinden uzaklık (0–1), `y` genişlik (0–1).
   - Bizde ve rakipte için ayrı ayrı çağrılır; isimler `__MTK__<takım>_<faz>__…` olarak `FORMATIONS` listesine eklenir (iki takım aynı diziliş adını kullansa bile birbirini ezmez).
3. `engineSlotRole(slot, slots, idx)` önce `slot.pk` seçimini kullanır; `pk` yoksa yuva türünden rol üretir (`GK`, `CB`, `LB`, `DM`, `CM`, `AM`, `W`, `ST`). OOS satırı (y=35.71) AM sayılır.
4. `convertMainTactics(bizdeVals, rakipteVals)` 11 hücum + 11 savunma ayarını motor `tactics` değerlerine çevirir.
5. `formationShapeMods(slots, tactics)` yalnız ana (top bizde) dizilişin şeklini `attack`, `defLine`, `width`, `pressing`, `tempo` değerlerine yansıtır.
6. `buildSheet(team, idx, isMine, opponentTeam)`: `bizde → formation`, `rakipte → formationAlt` olarak motora girer; ilk 11 ana diziliş sırasına göre seçilir. `isMine=false` için TD profilli `aiPlanFor` planı uygulanır; `formationAlt` boşsa motor savunma fazında ana şekli kullanır.

Yeni bir diziliş eklemek için:
- Ana tahtada `TAC_FORMATIONS` içine `{name, slots}` ekle.
- `engineSlotRole` ve gerekirse `formationShapeMods` eşlemelerini kontrol et.
- 11 slot ve 1 GK kuralını bozma.

## 4. Motorun ana döngüsü

- `constructor`: takımları, slotları, ilk pozisyonları, moral/enerji dizilerini kurar.
- `step()`: `phase` durumuna göre `kickoff`, `play`, `celebration`, `halftime`, `fulltime` ilerletir.
- `playTick()`: top sahibinin kararını, pas/şut/dribling seçimini, baskıyı işler.
- `decide(slot)`: pas, şut, orta, dribling kararları.
- `tryTackles`, `checkFlight`, `onGoal`, `doSubstitution`, `resetKickoff`, `executeKickoff`: maç olayları.
- `recordFrame` / `recordVitals` / `possessionTimeline`: UI grafikleri ve `playerVitalsAt` için zaman serisi.
- `endFirstHalf` / `endMatch`: devre ve maç sonu.
- `applyPhaseShape()`: top kimdeyse o takımı `formation` (baseLX/baseLY), diğer takımı `formationAlt` (altLX/altLY) pozisyonlarına geçirir. `updateTargets` ve `resetKickoff` içinde çağrılır; top değişiminde şekil anında değişir. Yeni faz kuralı eklerken bu fonksiyonu tek nokta olarak kullan.

Canlı maç sonucu **önceden tamamlanır** (`beginSim` motoru bitirir), UI sonra `live.t` ile oynatır. Bu nedenle canlı tahtada yapılan değişiklik cari sonucu değiştirmez; yalnız görünüm/oturum durumudur.

## 5. Minify çekirdeği güvenli değiştirme

`mac-motoru.engine.js` tek satırdır. Doğrudan geniş çaplı düzenleme yapma.

1. Değiştirilecek davranışı **birebir string** olarak bul (ör. `this.bumpMorale(i,-7)`).
2. Yalnız o stringi değiştir; çevresindeki minify koduna dokunma.
3. `node --check js/mac-motoru/mac-motoru.engine.js` çalıştır.
4. Tam bir maç simüle et (`MatchEngine` + `run`), skor/istatistik/olay üretimini kontrol et.
5. `index.html` içindeki `mac-motoru.engine.js?v=` sürümünü artır.
6. Değişikliği geri alman gerekirse eski stringi aynı yöntemle geri yaz.

Örnek güvenli değişiklikler:
- Gol sonrası moral: `this.bumpMorale(e,5,...),this.bumpMorale(i,-4)` + `goalPulse/goalCooldown/goalResponse`.
- Moralın performansa etkisi: `form()` içindeki `0.14` ve `1+pulse` katsayısı.
- Yedek enerjisi: `m.energy=97`.
- Enerji alt sınırı: `Math.max(8, ...)`.
- Maç şansı: `this.matchLuck` (0.70–1.30) ve `ratingDiff` dönüşüm düzeltmesi; sürpriz galibiyetler buradan gelir.
- Otomatik değişiklik: `subPlan` üretimi/tüketimi kaldırıldı; `doSubstitution` yalnız kaleci kırmızı kartı istisnasında yaşayan yardımcı olarak duruyor.

## 6. Yeni istatistik / olay / grafik ekleme

### Yeni istatistik
- `Q()` fabrikasına alan ekle (ör. `bigChances` gibi).
- İlgili olayda (`shoot`, `tackle`, `onGoal`, `penaltySaved`) alanı artır.
- `statsAt` otomatik olarak aynı alanı döndürür.
- `shotSaved` olayında olay takımı **kaleci**, şutör ise karşı takımdır; `penaltySaved` olayında olay takımı **şutör**, kurtarış karşı kalecidir. `statsAt` bu atamayı özel olarak yapar; yeni kurtarış olayı eklersen aynı kuralı uygula.
- `mac-motoru.js` içindeki `updateLiveStats` ve sonuç ekranına `statRow(...)` satırı ekle. Pas yüzdesi olay sayaçlarından değil, `passesCompleted / passesAttempted` oranından hesaplanmalıdır.

### Yeni olay
- `this.emit("yeniOlay", team, player, null, x, y, importance, text, meta)` kullan.
- `resEvents`/`renderSideEvents` filtrelerine tipi ekle.
- `statsAt`/`computeRatings` etkisini gerekiyorsa işle.

### Yeni grafik
- Veriyi motorda zaman serisi olarak kaydet (`recordVitals`, `possessionTimeline` örnekleri).
- UI'da SVG `viewBox="0 0 100 32"` + `chartPath` benzeri yardımcıyla çiz.
- 1366×768 kompakt modda grafiği gizle; taşma yaratma.

## 7. Enerji ve moral

- Enerji her oyuncuda `energy` (0–100). Motor hareket/aksiyon yoğunluğuna göre düşürür.
- Kaleci/az koşan oyuncular motor enerjisinde yüksek kalabilir; UI `effectiveEnergyAt` ile dakika tabanlı yorgunluk gösterir.
- Moral `morale` (5–100); gol, faul, galibiyet/mağlubiyet ve devre arası etkiler.
- `bumpMorale` / `moraleShift` / `form` moralin performansa etkisini belirler. Golde atan takım +4, atan oyuncu +8, yiyen takım -3 alır; formda moral ağırlığı `0.90 + morale/100*0.14` bandındadır.
- Kaleci de saha oyuncuları gibi yorulur: kaleciye `3e-4` taban drenaj uygulanır; enerji tabanı `8`, maç başı enerjisi `45 + kondisyon*0.55` ile sınırlıdır.
- Kaleci maç sonu puanı, gol yediği takımın skoruna göre `9.4 - 0.5*yenilen_gol` ile üstten sınırlanır; aşırı yüksek kaleci ratinglerini engeller.
- Gol sonrası 150 sn `goalCooldown` (atan takım), 300 sn `goalResponse` (yiyen takım) ve 300 sn sönen `goalPulse` uygulanır; art arda gol kümeleri yumuşatılır.
- Maç başına `matchLuck` 0.88–1.12 aralığında iki takıma ayrı atanır; `ratingDiff` monoton biçimde favori lehine uygulanır (`1 + (ev?1:-1)*bal*0.05`) ve ev sahibi +%6 / deplasman −%6 alır. Eski 8+ eşikli favori cezası kaldırıldı. Aşırı hücum dizilişleri `formationShapeMods` ve `attack>80 && defLine<38` şut cezasıyla dengelenir.
- `shoot` kaleci kurtarış formülü `(this.form(u) - y)*.22` olmalıdır; şutör formu golü, kaleci formu kurtarışı artırır. Kaleci kırmızı kartında `subbedOffAt` atanır; yedek kaleci yoksa sahadaki oyuncu acil kaleciye çevrilir.
- Maç sonrası kalıcı kondisyon `js/main.js → applyMatchRatings / matchDrainOf` içinde hesaplanır; günlük toparlanma `dailyRecoveryOf` ile uygulanır.
- **Yeni nesil statlar (Eylül 2026):** `top_kapma` + `markaj` saha `defending` bileşenine, tackle duel'ine ve markaj atamasına; `mucadele_gucu`/`vucut_kontrolu` fizik/dribling bileşenlerine; `hava_mucadelesi` orta-hava duel'ine; `sprint_dayanikliligi` enerji/ikinci devre toparlanmasına; `caliskanlik` efor drenajına; `onsezi` savunma okumasına girer. `mükavemet`/`sakatlik_direnci` motordan tamamen çıkarıldı.
- **Teknik direktör bonusu:** `__macBridge.managerInfoOf(team)` son 5 lig formundan + TD taban puanından 0-99 taktik puanı üretir. `buildSheet` dönen `rating` değeri `1 + puan*0.0003` ile çarpılır (her puan %0,03); AI-AI Poisson gücü de aynı çarpanı kullanır. Maç sonuç ekranındaki "Kadro gücü" bu bonusu içerir.
- **Gizli form**: `js/main.js → playerHiddenFormOf(p)` son 5 maç puanının ortalamasından 0–100 arası bir endeks üretir. `mac-motoru.js → stampHiddenForm(team)` bunu oyuncunun `_hf` alanına yazar; motor `mapPlayer` çıktısında `hiddenForm` olarak taşınır ve `form()` içinde ±%9 performans çarpanına dönüşür. Arayüzde sayı olarak gösterilmez.
- **Simülasyon seçenekleri**: `MACMOTORU_UI.openSimMenu("preview"|"live")` iki aşamalı menüyü açar. `simulateFromPreview("goals"|"full"|"live", tacticKey)` önizlemede seçilen taktiği motor başlamadan `applyTacticPresetToSheet` ile uygular; canlıda ise önceden hesaplanmış sonucun kalan gollerini `LIVE_TACTIC_MUL` ile yeniden ağırlıklandırır. "Sadece goller" modunda sonuç ekranı yalnız gol olaylarını listeler.
- **Sadakat / yeni transfer**: `js/main.js → transferBlockReason(p, buyerTeam, sourceTeam)` üç engel döndürür: `new` (son 120 gün içinde transfer oldu), `ultra` (Sadık Kaptan / çok yüksek sadakat + sözleşme sürüyor), `rival` (ezeli rakip + sadakat ≥35). AI transfer/kiralama, gelen teklifler ve kullanıcı satın alma yolları bu fonksiyonu kullanır.
- **Taktik tabanı**: `buildSheet` kullanıcı taktiğine kadro rating'ine göre `attack` tabanı verir (78+ → 60, 72+ → 56, 66+ → 52…); AI attack seviyeleri 76+ → 60, 69+ → 54, 62+ → 48. Tiki Taka gibi düşük risk/şut şablonlarının kullanıcıyı AI'dan zayıf bırakması engellenir.
- **Ceza golleri**: `scoreAt`, uzatma hesabı ve gol sonrası başlama takımı artık `penaltyGoal` olayını da sayar.
- **Sadece goller**: `simulateFromPreview("goals")` rastgele değil, her golün 8 sn öncesinden 7 sn sonrasına atlayan bir özet oynatır; gol yoksa doğrudan sonuç ekranına geçer.

## 8. Test kancaları

- `window.__sdpTest` üzerinden takım, fikstür, kondisyon, transfer ve basın durumları okunabilir; `__sdpTest.aiSquadNeedForOffer(team, player, kind)` transfer ihtiyaç kapısını, `__sdpTest.managerInfoOf(team)` TD form/puan/bonus bilgisini test eder.
- `MACMOTORU_UI.aiPlanFor(team, opponentTeam, isHome)` TD kişiliğine göre AI diziliş/talimat/XI planını döndürür (önizleme ve maç aynı planı kullanır).
- Taktik/faz kancaları: `setMyFormation(phase, name, template, vals)`, `setMyTactics(phase, template, vals)`, `phaseSnapshot()` (aynı XI, farklı formasyon), `tacApplyMove`, `tacBenchOf`.
- Maç kancaları: `openMatchByIndex(idx)`, `startOpenMatchPlayback()`, `simulateOpenMatch()`, `setMatchSpeed(n)`, `MACMOTORU_UI.matchSheet()` (canlı takım sayfası: `formation`, `formationAlt`), `MACMOTORU_UI.simulateFromPreview()`, `MACMOTORU_UI.lastResult()`, `seekLive`, `liveSquadInfo`.
- Sezon kancaları: `SEZONSONU.seasonStatus()`, `checkSeasonComplete()`, `openReview()`, `closeReview()`, `data()`, `validatePresidentTexts()`; testte `__sdpTest.seasonReviewState()`, `seasonHistory()`, `seasonStatsOf(id)`.
- `__sdpTest.careerFast = true`, `__sdpTest.advFast = true` test hızlandırma içindir.
- Beş ajanlı motor denemesi: her ajan ayrı Chrome profili/CDP portu (9331–9335) kullanır; 5 maç `simulateOpenMatch` ile simüle edilir, ardından 1 maç canlı izlenir. Ortak veri: skor, şut/isabet/xG, pas yüzdesi, kaleci enerjisi, sonuç ratingleri, `window.__errs`.
- Tarayıcı testi: `python -m http.server 8000`, ardından 1920×1080 ve 1366×768 kontrolü. Headless CDP yardımcısı: `C:\Users\PC\AppData\Local\Temp\sdp-cdp.mjs`.

## 9. Gelecekte okunabilir motora ayırma

İleride motor yeniden yazılacaksa:
- `engine/` altında `MatchEngine`, `physics`, `tactics`, `events`, `stats`, `vitals` modüllerine böl.
- Yukarıdaki `window.MACMOTORU` API'sini **aynen koru**; UI ve maç öncesi ekranlar bozulmasın.
- `buildTeamSheet`, `mapPlayer`, `statsAt`, `playerVitalsAt`, `possessionAt`, `computeRatings` sözleşmelerini koru.
- Eski minify dosyayı bir süre yedekte tut; yeni motor aynı seed ile aynı/benzer sonuç üretmeli.
- Taktik tahtası dönüşümünü `ensureEngineFormation`/`convertMainTactics` üzerinden koru; UI doğrudan motor iç detaylarına bağlanmasın.
