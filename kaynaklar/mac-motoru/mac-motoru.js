/* ============================================================
   MAÇ MOTORU MODÜLÜ — kaynaklar/mac-motoru/mac-motoru.js  (v1)
   (Kullanıcı: "maç motoru menüsünü bile ekleme — sadece maçın döndüğü
   ekran; takvimdeki maçlarımız sırayla; hava durumları aya göre;
   seed'den altta oyuncu form grafiği; ilk 11'in yorgunluğu mutluluğu;
   üstte taktik tahtası — tıklayınca ayrı kaydedilmiş, maç içi özel
   taktik tahtası açılır (kaynaklar/mac-taktik/, ayrı depo); sağında
   MAÇI SİMÜLE ET; maç sonu ekranı maç başı ekranı gibi ama
   istatistiklerle")

   main.js ile bağlantı: window.__macBridge (oyun çekirdeği yardımcıları)
   Modül API'si:        window.MACMOTORU_UI (main.js mpGoBtn çağırır)
   Motor:               js/mac-motoru/mac-motoru.engine.js → window.MACMOTORU
   Maç içi taktik:      kaynaklar/mac-taktik/mac-taktik.js → window.MACTAKTIK

   Akış:
   - maç önizlemesi (matchPreviewScreen, Task 51) → MAÇA GİT
   - maç ekranı (matchRunScreen): skorbord + canvas saha + üstte
     [TAKTİK TAHTASI][MAÇI SİMÜLE ET] + hız/duraklat + altta form
     grafikleri ve yorgunluk/mutluluk çubukları
   - MAÇI BAŞLAT → motor parça parça çalışır (arayüz kilitlenmez)
   - maç sonu (matchResultScreen): önizleme düzeninde + istatistikler
   - DEVAM → skor FIKSTUR_DATA'ya yazılır, tablo/haber/gün akışı beslenir

   Motorun ürettiği her şey TÜREV nesnelerdedir (mapPlayer kopya kurar):
   maç içi enerji/kart/puan değişimleri OYUN KADROSUNA YANSIMAZ.
   ============================================================ */
(function () {
  "use strict";

  var B = window.__macBridge;
  if (!B) {
    if (window.console) console.warn("[mac-motoru] __macBridge yok — main.js önce yüklenmeli");
    return;
  }
  var MM = window.MACMOTORU;
  if (!MM) {
    if (window.console) console.warn("[mac-motoru] MACMOTORU yok — motor paketi yüklenmemiş");
    return;
  }

  var $ = B.$;

  /* ============================================================
     1) DURUM
     ============================================================ */
  var live = null;        /* aktif maç oturumu */
  var resultContext = null; /* sonuç ekranındaki oturum — DEVAM tek noktadan bağlanır */
  var resultReturnScreen = "fixtureScreen";
  var resultScrolls = []; /* sonuç ekranı özel kaydırmaları */
  var playedCache = {};   /* idx → oturum (geri dönünce kaldığı yerden sürer) */
  var rafId = 0;
  var lastHudMs = 0;
  var lastVitalsMs = 0;
  var evPointer = 0;
  var lastNarrT = -99, fillIdx = 0;
  var FILLER_LINES = [
    "Orta saha mücadelesi sürüyor — iki ekip pozisyon arıyor.",
    "Top etrafında pas alışverişi; rakip blok kapalı.",
    "Kanatta çaba var, ancak son pası henüz bulamadı.",
    "Oyun biraz durgunlaştı — kaptanlar ekibe yer tutuyor.",
    "Rakip ekip presini düşürdü, oyun orta sahaya indi.",
    "Bir top kazanımı ve hemen geri pas — ritmi koruyorlar.",
    "Tribün sırası çağırıyor: takım son pası arıyor."
  ];
  var crowdAudio = null;
  var goalAudio = null;
  var whistleAudio = null, whistleKisa = null, whistleCift = null, whistleUzun = null;
  var sfxGoalCrowd = null, sfxNearGoal = null, sfxTackle = null;
  var CROWD_EXTRA_PATHS = [
    "kaynaklar/ses/taraftar-1.mp3?v=1",
    "kaynaklar/ses/taraftar-2.mp3?v=1",
    "kaynaklar/ses/taraftar-3.mp3?v=1",
    "kaynaklar/ses/taraftar-4.mp3?v=1",
    "kaynaklar/ses/taraftar-5.mp3?v=1"
  ];
  var sfxCrowdExtras = [];
  var whistlePlays = 0;
  var soundMuted = false;
  var soundWanted = false;
  var crowdFadeTimer = null;
  var crowdSwellTimer = null;
  var CROWD_VOLUME = 0.34; /* tribün arkada sürekli duyulsun */

  function initAudio() {
    if (crowdAudio) return;
    try {
      soundMuted = localStorage.getItem("sdp_sound_muted") === "1";
    } catch (e) { soundMuted = false; }
    try { crowdAudio = new Audio("kaynaklar/ses/taraftar-ambiyans.mp3"); crowdAudio.loop = true; crowdAudio.volume = CROWD_VOLUME; } catch (e) { crowdAudio = null; }
    try { goalAudio = new Audio("kaynaklar/ses/gol-sevinci.mp3"); goalAudio.volume = 0.55; } catch (e) { goalAudio = null; }
    try { whistleKisa = new Audio("kaynaklar/ses/duduk-kisa.mp3?v=2"); whistleKisa.volume = 0.6; } catch (e) { whistleKisa = null; }
    try { whistleCift = new Audio("kaynaklar/ses/duduk-cift.mp3?v=2"); whistleCift.volume = 0.6; } catch (e) { whistleCift = null; }
    try { whistleUzun = new Audio("kaynaklar/ses/duduk-uzun.mp3?v=2"); whistleUzun.volume = 0.62; } catch (e) { whistleUzun = null; }
    /* "Punch, slap, n' kick" paketinden gelen vuruş/müdahale/top-tacı
       dosyaları tokat gibi duyuluyordu — kullanıcı isteğiyle kaldırıldı.
       Maçta artık yalnız gerçek düdük, tribün ve gol/kurtarış tepkileri var. */
    try { sfxGoalCrowd = new Audio("kaynaklar/ses/gol-crowd.mp3?v=1"); sfxGoalCrowd.volume = 0.55; } catch (e) { sfxGoalCrowd = null; }
    try { sfxNearGoal = new Audio("kaynaklar/ses/gol-yakin.mp3?v=1"); sfxNearGoal.volume = 0.24; } catch (e) { sfxNearGoal = null; }
    try { sfxTackle = new Audio("kaynaklar/ses/mudahale.mp3?v=2"); sfxTackle.volume = 0.36; } catch (e) { sfxTackle = null; }
    sfxCrowdExtras = CROWD_EXTRA_PATHS.map(function (src) {
      try { var a = new Audio(src); a.volume = 0.28; return a; } catch (e) { return null; }
    });
    updateSoundBtn();
  }
  function updateSoundBtn() {
    var btn = $("mrSoundBtn");
    if (!btn) return;
    btn.textContent = soundMuted ? "SESSİZ" : "SES";
    btn.classList.toggle("off", soundMuted);
  }
  function playCrowd() {
    initAudio();
    if (!crowdAudio || soundMuted) return;
    soundWanted = true;
    try {
      if (crowdAudio.paused) crowdAudio.volume = CROWD_VOLUME;
      var p = crowdAudio.play();
      if (p && p.catch) p.catch(function () { soundWanted = false; });
    } catch (e) {}
  }
  function startCrowd() {
    initAudio();
    if (!crowdAudio || soundMuted) { soundWanted = false; return; }
    soundWanted = true;
    try {
      if (crowdFadeTimer) { clearInterval(crowdFadeTimer); crowdFadeTimer = null; }
      crowdAudio.currentTime = 0;
      crowdAudio.volume = 0;
      crowdAudio.play().catch(function () { soundWanted = false; });
      var t0 = Date.now();
      crowdFadeTimer = setInterval(function () {
        if (!crowdAudio || soundMuted || !soundWanted) { clearInterval(crowdFadeTimer); crowdFadeTimer = null; return; }
        var k = Math.min(1, (Date.now() - t0) / 700);
        crowdAudio.volume = CROWD_VOLUME * k;
        if (k >= 1) { clearInterval(crowdFadeTimer); crowdFadeTimer = null; }
      }, 55);
    } catch (e) {}
  }
  /* Tribün tepkisi: şut/kurtarış gibi anlarda arkadaki ambiyansı kısa süre yükselt. */
  function crowdSwell(strength, ms) {
    if (!crowdAudio || soundMuted || !soundWanted) return;
    try {
      if (crowdSwellTimer) clearTimeout(crowdSwellTimer);
      crowdAudio.volume = Math.min(0.62, CROWD_VOLUME + (strength || 0.08));
      crowdSwellTimer = setTimeout(function () {
        crowdSwellTimer = null;
        if (crowdAudio && soundMuted === false && soundWanted) crowdAudio.volume = CROWD_VOLUME;
      }, ms || 700);
    } catch (e) {}
  }
  function pauseCrowd() { if (crowdAudio) { try { crowdAudio.pause(); } catch (e) {} } }
  function stopCrowd() {
    soundWanted = false;
    if (crowdFadeTimer) { clearInterval(crowdFadeTimer); crowdFadeTimer = null; }
    if (crowdSwellTimer) { clearTimeout(crowdSwellTimer); crowdSwellTimer = null; }
    if (crowdAudio) { try { crowdAudio.pause(); crowdAudio.currentTime = 0; crowdAudio.volume = CROWD_VOLUME; } catch (e) {} }
  }
  function fadeOutCrowd(ms) {
    if (!crowdAudio) return;
    if (crowdFadeTimer) clearInterval(crowdFadeTimer);
    var startVol = crowdAudio.volume, t0 = Date.now(), dur = ms || 900;
    crowdFadeTimer = setInterval(function () {
      var k = Math.min(1, (Date.now() - t0) / dur);
      crowdAudio.volume = Math.max(0, startVol * (1 - k));
      if (k >= 1) { clearInterval(crowdFadeTimer); crowdFadeTimer = null; crowdAudio.pause(); }
    }, 60);
  }
  function playGoalCue() {
    if (soundMuted) return;
    try { if (sfxGoalCrowd) { sfxGoalCrowd.currentTime = 0; sfxGoalCrowd.play().catch(function () {}); } } catch (e) {}
    if (!goalAudio) return;
    try {
      goalAudio.volume = 0.3;
      goalAudio.currentTime = 0;
      goalAudio.play().catch(function () {});
      if (crowdAudio && soundWanted) {
        if (crowdSwellTimer) { clearTimeout(crowdSwellTimer); crowdSwellTimer = null; }
        crowdAudio.volume = 0.06;
        setTimeout(function () {
          if (crowdAudio && soundWanted && !soundMuted) crowdAudio.volume = CROWD_VOLUME;
        }, 1600);
      }
    } catch (e) {}
  }
  function playWhistle(times) {
    initAudio();
    if (soundMuted) return;
    whistlePlays++;
    var n = Math.max(1, Number(times) || 1);
    /* HABER/SES 2: gerçek düdük varyantları — 1=kısa (başlama), 2=çift (faul/devre), 3+=uzun (maç sonu) */
    var a = n === 1 ? whistleKisa : n === 2 ? whistleCift : whistleUzun;
    if (!a) a = whistleAudio;
    if (!a) return;
    try { a.currentTime = 0; a.play().catch(function () {}); } catch (e) {}
  }
  /* Eylem sesleri — motor olay tiplerine göre (SES 2) */
  function playSfxOne(a) {
    if (!a || soundMuted) return;
    try { a.currentTime = 0; a.play().catch(function () {}); } catch (e) {}
  }
  function playEventSound(t) {
    if (soundMuted) return;
    if (t === "kickoff") playWhistle(1);
    else if (t === "goal" || t === "penaltyGoal") playGoalCue();
    else if (t === "shotSaved" || t === "penaltySaved" || t === "gkSmother") {
      crowdSwell(.10, 700);
      try { if (sfxNearGoal) { sfxNearGoal.volume = 0.20; sfxNearGoal.currentTime = 0; sfxNearGoal.play().catch(function () {}); } } catch (e) {}
    }
    else if (t === "shotPost") {
      crowdSwell(.14, 900);
      setTimeout(function () {
        try { if (sfxNearGoal && !soundMuted) { sfxNearGoal.volume = 0.22; sfxNearGoal.currentTime = 0; sfxNearGoal.play().catch(function () {}); } } catch (e) {}
      }, 220);
    }
    else if (t === "tackle") { playSfxOne(sfxTackle); }
    else if (t === "corner") {
      crowdSwell(.09, 650);
      if (sfxCrowdExtras.length) playSfxOne(sfxCrowdExtras[Math.floor(Math.random() * sfxCrowdExtras.length)]);
    }
    else if (t === "shotOff" || t === "shotBlocked") {
      crowdSwell(.06, 480);
      if (sfxCrowdExtras.length && Math.random() < 0.45) playSfxOne(sfxCrowdExtras[Math.floor(Math.random() * sfxCrowdExtras.length)]);
    }
    else if (t === "foul" || t === "handball") playWhistle(2);
    else if (t === "injury" || t === "varReview" || t === "offside") playWhistle(2);
    /* Top taca/kornere gittiğinde "tokat" efekti yok; tribün ambiyansı devam eder. */
  }
  function toggleSound() {
    initAudio();
    soundMuted = !soundMuted;
    try { localStorage.setItem("sdp_sound_muted", soundMuted ? "1" : "0"); } catch (e) {}
    updateSoundBtn();
    if (soundMuted) pauseCrowd(); else if (soundWanted) playCrowd();
  }

  /* ============================================================
     2) TOHUM + HAVA (aya göre — önizleme iklimiyle AYNI kaynak)
     ============================================================ */
  /* Her sayfa/oturum için rastgele tuz: aynı fikstür yeniden simüle edilirse
     (veya sayfa yenilenirse) birebir aynı skor tekrarlanmaz. */
  var MATCH_SESSION_SALT = ((Date.now() & 0xffffffff) ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
  function matchSeed(m) {
    m.__simAttempt = (m.__simAttempt || 0) + 1;
    var str = "sdp-mac|2026-27|" + (m.kod || "") + "|" + (m.tarih || "") + "|h" + (m.h || "") + "|a" + m.__simAttempt + "|s" + MATCH_SESSION_SALT + "|c" + (B.careerSalt ? B.careerSalt() : 0);
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /* Önizlemenin aylık hava tablosu (mpWeatherFor) ile motorun 7 hava
     türü arasında köprü: kar→snow, sağanak→heavyRain, yağmur→rain,
     sis/kapalı→cloudy, parçalı→clear, güneş→(sıcaksa)hot, şiddetli
     rüzgârda windy. Böylece ekranda görünen hava ile motorun fiziği
     BİRBİRİNİ TUTAR. */
  function engineKindFromPreview(wx) {
    if (!wx) return "clear";
    var k = { kar: "snow", saganak: "heavyRain", yagmur: "rain", sis: "cloudy", kapali: "cloudy", parcali: "clear", gunes: (wx.temp >= 28 ? "hot" : "clear") }[wx.key] || "clear";
    if ((k === "clear" || k === "cloudy") && wx.wind >= 30) k = "windy";
    return k;
  }

  /* ============================================================
     3) TAKIM SAYFASI (TeamSheet) KURULUMU
     Oyun kadro nesneleri RawTeam biçimiyle aynıdır (js/database.js).
     mapPlayer KOPYA üretir → motor değişimleri oyuna sızmaz.
     KENDİ takımımızda maç içi taktik deposu (mac-taktik) uygulanır:
     diziliş + ilk 11 + yedekler + 12 motor ayarı.
     ============================================================ */
  function poolOf(team, teamIdx, folder) {
    var rawPlayers = (team.players || []).filter(function (p) { return p && p.stats && p.ovr; });
    return rawPlayers.map(function (rp) {
      var mp = MM.mapPlayer(rp, teamIdx, -1, MM.positionCodeToRole(rp));
      var ph = B.localPlayerPhoto(rp);
      if (ph) mp.photoPath = ph;
      else mp.photoPath = mp.photoPath ? mp.photoPath.replace("<TEAM_FOLDER>", folder) : "";
      /* VERİYE DAYALI FORM/VİTALLER — seed/rastgele yok */
      var vit = B.prematchVitals ? B.prematchVitals(rp, team) : null;
      mp.formSeries = vit && vit.form ? vit.form : (B.playerFormOf ? B.playerFormOf(rp) : null);
      mp.prematchFatigue = vit ? vit.fatigue : 12;
      mp.prematchMorale = vit ? vit.morale : 65;
      mp.injury = rp.injury || null;
      mp.suspension = rp.suspension || null;
      mp.reserveOnly = !!rp.reserveOnly;
      mp.injuryRiskMul = (rp.injury && rp.injury.playable) ? 1.2 : 1;
      /* Gerçek 2. mevkiler: ovrl.js ile aynı kaynak — motorun roleFit'i
         yalnız doğal rolü biliyordu; ranked mevkiler maçta da tanınsın. */
      mp._dbPos = rp.positions_playable || null;
      mp.blockRules = Array.isArray(rp._blockRules) ? rp._blockRules.slice() : [];
      mp._raw = rp; /* lisans kontrolü için ham oyuncu referansı */
      return mp;
    });
  }

  function poolById(pool) {
    var byId = {};
    for (var i = 0; i < pool.length; i++) byId[pool[i].id] = pool[i];
    return byId;
  }
  function engineInjuryBlocked(p) {
    return !!(p && ((p.injury && (p.injury.playable === false ||
      p.injury.severity === "moderate" || p.injury.severity === "serious")) ||
      (p.suspension && p.suspension.matches > 0)));
  }
  /* Kullanıcı kuralı: yedekte oynayamayacak derecede sakat varsa maça
     giremez — BÜYÜK sakatlık VE iyileşmemiş (hafif/çarpma dahil) her
     sakatlık yedek listesini bloke eder. Maça çıkarma sırasında uyarı
     verilir (enterRunScreen). XI'daki hafif (oynanabilir) sakatlık
     riskiyle oynatma buradan ETKİLENMEZ; yalnız yedek koltuğu bloke olur. */
  function benchInjuryBlocked(p) {
    return !!(p && p.injury && typeof p.injury.daysLeft === "number" && p.injury.daysLeft > 0);
  }

  /* ============================================================
     MEVKİ DIŞI PERFORMANS — kullanıcı: "yan mevkisini kendi
     mevkisinden iyi oynayan oyuncular var düzelt".
     Motorun roleFit tablosu (Ss) doğal mevkide 1, yan mevkide <1'dir.
     Oyuncu yan mevkiye konduğunda temel STATLARI bu uyuma göre hafifçe
     düşürülür (0.88–1.00). Böylece yan mevki hiçbir zaman doğal mevkiden
     daha iyi performans üretmez. AI kadroları bunu pickSquad içinde alır;
     kullanıcının elle seçtiği XI için aynı kural burada uygulanır. */
  function rankedRoleMatch(pp, role) {
    if (!pp) return false;
    var codeRole = {
      GK: "GK", CB: "CB", LB: "LB", RB: "RB", LWB: "WB", RWB: "WB", WB: "WB",
      CDM: "DM", DM: "DM", CM: "CM", CAM: "AM", AM: "AM", SS: "AM",
      LW: "W", RW: "W", LM: "WM", RM: "WM", W: "W", WF: "W",
      ST: "ST", CF: "ST"
    };
    if (codeRole[String(pp.primary_code || "").toUpperCase()] === role) return true;
    var ranked = Array.isArray(pp.ranked) ? pp.ranked : [];
    for (var i = 0; i < ranked.length; i++) {
      var r = ranked[i];
      if (r && codeRole[String(r.code || "").toUpperCase()] === role) return true;
    }
    return false;
  }

  function roleAdjustedPlayer(mp, role, slot) {
    if (!mp) return null;
    var nat = mp.naturalRole || mp.role || role;
    /* Kullanıcı: "bazı oyuncular gerçek 2.mevkilerinde oynayamıyor" —
       ranked listede olan mevki neredeyse doğal sayılır (×0.96 stat). */
    var fit = nat === role ? 1 : (rankedRoleMatch(mp._dbPos, role) ? 0.96 : MM.roleFit(nat, role));
    var src = mp.baseStats || mp.stats;
    var out = Object.assign({}, mp, { role: role, naturalRole: nat, slot: slot });
    if (fit < 1) {
      out.baseStats = src;
      var mul = 0.88 + 0.12 * fit;
      var st = {};
      for (var k in src) {
        if (!Object.prototype.hasOwnProperty.call(src, k)) continue;
        st[k] = typeof src[k] === "number" ? Math.round(src[k] * mul) : src[k];
      }
      out.stats = st;
    } else {
      out.stats = src;
      delete out.baseStats;
    }
    return out;
  }

  /* Kullanıcının yuva seçimini BİREBİR koru: saved.xi formasyon pozisyon
     sırasına hizalıdır — xi[i] → positions[i]. Eksik id (satılan oyuncu)
     olursa o yuva en uygun havuz oyuncusuyla doldurulur. GK yuvasına
     kaleci garantisi verilir (motor kuralı: XI'de tam 1 GK). */
  function licenseBlocked(p, team, enforce) {
    return !!(enforce && p && p._raw && B.isLicensed && !B.isLicensed(team, p._raw));
  }

  function alignXI(chosen, formation, teamIdx, pool, byId, team, enforceLicense) {
    var players = [];
    var placed = {};
    for (var i = 0; i < 11; i++) {
      var p = chosen[i];
      if (p && !placed[p.id] && !engineInjuryBlocked(p) && !p.reserveOnly && !licenseBlocked(p, team, enforceLicense)) {
        players.push(roleAdjustedPlayer(p, formation.positions[i].role, teamIdx * 11 + i));
        placed[p.id] = true;
      } else {
        players.push(null);
      }
    }
    /* boş yuvalar + GK yuvası kaleci değilse: en uygun oyuncuyla doldur/değiştir */
    for (var s = 0; s < 11; s++) {
      var pos = formation.positions[s];
      var needGK = pos.role === "GK";
      var cur = players[s];
      var bad = !cur || (needGK ? !cur.isGK : cur.isGK);
      if (!bad) continue;
      var bi = -1, bs = -1e9;
      for (var k = 0; k < pool.length; k++) {
        var q = pool[k];
        if (placed[q.id] || engineInjuryBlocked(q) || q.reserveOnly || licenseBlocked(q, team, enforceLicense)) continue;
        if (needGK && !q.isGK) continue;
        if (!needGK && q.isGK) continue;
        var fit = MM.roleFit(q.role, pos.role);
        var sc = fit * (0.55 + (q.overall / 100) * 0.6);
        if (sc > bs) { bs = sc; bi = k; }
      }
      if (bi < 0) continue;
      players[s] = roleAdjustedPlayer(pool[bi], pos.role, teamIdx * 11 + s);
      placed[pool[bi].id] = true;
      /* gerekiyorsa dışarıda kalan eski oyuncu boş bir yuvaya kayar */
      if (cur && !placed[cur.id]) {
        for (var f = 0; f < 11; f++) {
          if (!players[f]) {
            players[f] = roleAdjustedPlayer(cur, formation.positions[f].role, teamIdx * 11 + f);
            placed[cur.id] = true;
            break;
          }
        }
      }
    }
    var capsXI = oneLigForeignCaps(team);
    if (capsXI) players = capForeignXI(players, pool, formation, teamIdx, capsXI.field);
    return players;
  }

  function matchForeign(p) {
    var raw = p && p._raw ? p._raw : p;
    return !!(B.isForeignPlayer && B.isForeignPlayer(raw));
  }
  function oneLigForeignCaps(team) {
    if (!(B.isOneLig && B.isOneLig(team))) return null;
    return { field: 6, list: 8 };
  }
  /* 1. Lig: sahada en fazla 6 yabancı. Fazla yabancıyı aynı role en uygun
     yerli oyuncuyla değiştir; kadrode yeterli yerli yoksa mevcut XI korunur. */
  function capForeignXI(players, pool, formation, teamIdx, cap) {
    if (!cap) return players;
    var count = 0;
    players.forEach(function (p) { if (p && matchForeign(p)) count++; });
    if (count <= cap) return players;
    var inXI = {};
    players.forEach(function (p) { if (p) inXI[p.id] = true; });
    var idxs = [];
    players.forEach(function (p, i) { if (p && !p.isGK && matchForeign(p)) idxs.push(i); });
    idxs.sort(function (a, b) { return players[a].overall - players[b].overall; });
    for (var n = 0; n < idxs.length && count > cap; n++) {
      var slot = idxs[n];
      var cur = players[slot];
      var posRole = formation.positions[slot].role;
      var best = null, bestScore = -1e9;
      for (var k = 0; k < pool.length; k++) {
        var q = pool[k];
        if (!q || inXI[q.id] || q.isGK || engineInjuryBlocked(q) || q.reserveOnly || matchForeign(q)) continue;
        var sc = MM.roleFit(q.role, posRole) * (0.55 + (q.overall / 100) * 0.6);
        if (sc > bestScore) { bestScore = sc; best = q; }
      }
      if (!best) break;
      players[slot] = roleAdjustedPlayer(best, posRole, teamIdx * 11 + slot);
      inXI[best.id] = true;
      delete inXI[cur.id];
      count--;
    }
    return players;
  }

  function benchOf(pool, byId, xiPlayers, savedBench, teamIdx, cap, team, enforceLicense) {
    /* Yedek sayısı (kullanıcı: "10 yedek alabilelim artık 7 yerine,
       hazırlık turnuvalarında 15"): ligde 10, hazırlık turnuvası maçında 15. */
    cap = cap || 10;
    var inXI = {};
    xiPlayers.forEach(function (p) { if (p) inXI[p.id] = true; });
    var rest = pool.filter(function (p) { return p && !inXI[p.id] && !licenseBlocked(p, team, enforceLicense); });
    rest.sort(function (a, b) { return b.overall - a.overall; });
    var bench = [];
    /* 1. Lig maç kadrosunda en fazla 8 yabancı: XI'deki yabancılar düşülür. */
    var caps = oneLigForeignCaps(team);
    var xiForeign = 0;
    xiPlayers.forEach(function (p) { if (p && matchForeign(p)) xiForeign++; });
    var benchForeignCap = caps ? Math.max(0, caps.list - xiForeign) : 1e9;
    var benchForeign = 0;
    if (savedBench && savedBench.length) {
      var seen = {};
      for (var i = 0; i < savedBench.length && bench.length < cap; i++) {
        var p = byId[savedBench[i]];
        if (p && !inXI[p.id] && !seen[p.id] && !engineInjuryBlocked(p) && !benchInjuryBlocked(p) && !p.reserveOnly && !licenseBlocked(p, team, enforceLicense)) {
          if (matchForeign(p) && benchForeign >= benchForeignCap) continue;
          bench.push(Object.assign({}, p)); seen[p.id] = true;
          if (matchForeign(p)) benchForeign++;
        }
      }
    }
    /* eksik yedekleri en iyi oyuncularla tamamla */
    for (var r = 0; r < rest.length && bench.length < cap; r++) {
      var q = rest[r];
      if (engineInjuryBlocked(q) || benchInjuryBlocked(q) || q.reserveOnly) continue;
      if (matchForeign(q) && benchForeign >= benchForeignCap) continue;
      var dup = false;
      for (var b2 = 0; b2 < bench.length; b2++) if (bench[b2].id === q.id) { dup = true; break; }
      if (!dup) {
        bench.push(Object.assign({}, q));
        if (matchForeign(q)) benchForeign++;
      }
    }
    /* yedekte kaleci GARANTİSİ (motor değişiklikleri için) */
    var hasGK = false;
    for (var g = 0; g < bench.length; g++) if (bench[g].isGK) { hasGK = true; break; }
    if (!hasGK) {
      var gk = null;
      for (var k = 0; k < rest.length; k++) {
        if (!rest[k].isGK || engineInjuryBlocked(rest[k]) || benchInjuryBlocked(rest[k]) || rest[k].reserveOnly || licenseBlocked(rest[k], team, enforceLicense)) continue;
        if (matchForeign(rest[k]) && benchForeign >= benchForeignCap) continue;
        gk = rest[k]; break;
      }
      if (gk) bench[bench.length - 1] = Object.assign({}, gk);
    }
    return bench.slice(0, cap);
  }

  /* ============================================================
     ANA TAHTA → MOTOR DÖNÜŞÜMÜ
     - Ana slotlar {k,x,y}: x=genişlik, y=hücum hattından (0) kaleye (100)
     - Motor {role,x,y}: x=kendi kalesinden uzaklık (0..1), y=genişlik
     - 0.70 ölçek, ana tahtanın forvet/defans bantlarını motorun gerçek
       x bandına oturtur (aksi halde forvet rakip kale çizgisine düşer).
     ============================================================ */
  function engineSlotRole(slot, slots, idx) {
    var k = slot && slot.k ? slot.k : "mf";
    /* Kullanıcı/TD mevki seçimi (pk) geometriden önce gelir. */
    var pk = slot && slot.pk;
    if (pk) {
      if (pk === "GK") return "GK";
      if (pk === "CB") return "CB";
      if (pk === "FB") return slot.x < 50 ? "LB" : "RB";
      if (pk === "CDM") return "DM";
      if (pk === "CM") return "CM";
      if (pk === "CAM") return "AM";
      if (pk === "W") {
        if (slot.y >= 71 || slot.x <= 10 || slot.x >= 90) return "WB";
        return slot.y >= 42 ? "WM" : "W";
      }
      if (pk === "ST") return "ST";
    }
    if (k === "gk") return "GK";
    if (k === "df") {
      var dfN = 0;
      for (var di = 0; di < slots.length; di++) if (slots[di].k === "df") dfN++;
      /* Tarafı SIRA değil x belirler — özel dizilişte df yuvası sırası
         karışık olabilir; sol/sağ bek ancak x'in ucundaysa bek olur. */
      if (dfN >= 5) {
        if (slot.x <= 20 || slot.x >= 80) return "WB";
        return "CB";
      }
      if (dfN === 4) {
        if (slot.x <= 20) return "LB";
        if (slot.x >= 80) return "RB";
        return "CB";
      }
      return "CB";
    }
    if (k === "mf") {
      if (slot.x <= 14 || slot.x >= 86) return "WM";
      if (slot.y >= 57) return "DM";
      if (slot.y <= 42.8) return "AM";
      return "CM";
    }
    if (k === "w") {
      if (slot.y >= 71 || slot.x <= 10 || slot.x >= 90) return "WB";
      if (slot.y >= 42) return "WM";
      return "W";
    }
    if (k === "fw") return (slot.x <= 22 || slot.x >= 78) ? "W" : "ST";
    return "CM";
  }
  /* Savunma fazının yuvalarını, aynı oyuncunun hücum fazındaki sırasına
     göre yeniden dizer. xiIds listeleri fazların kendi yuva sırasını tutar;
     motor ise tek sıra kullandığı için eşleşme kimlikle yapılmalıdır. */
  function alignSlotsToXI(biz, out) {
    if (!out || !Array.isArray(out.slots) || out.slots.length !== 11) return out && out.slots;
    var bizIds = (biz && biz.xiIds) || [], outIds = (out && out.xiIds) || [];
    if (!bizIds.length || bizIds.length !== outIds.length || bizIds.length !== out.slots.length) return out.slots;
    var used = {}, taken = 0, res = [];
    for (var i = 0; i < bizIds.length; i++) {
      var j = -1;
      for (var k = 0; k < outIds.length; k++) {
        if (used[k]) continue;
        if (String(outIds[k]) === String(bizIds[i])) { j = k; break; }
      }
      if (j < 0) { for (var k2 = 0; k2 < outIds.length; k2++) if (!used[k2]) { j = k2; break; } }
      if (j < 0) break;
      used[j] = true; taken++;
      res.push(out.slots[j]);
    }
    return taken === bizIds.length ? res : out.slots;
  }
  function ensureEngineFormation(mainName, slots, keySuffix) {
    if (!slots || slots.length !== 11) return null;
    var name = "__MTK__" + (keySuffix ? keySuffix + "__" : "") + (mainName || "Özel");
    var positions = [];
    for (var i = 0; i < slots.length; i++) {
      var slot = slots[i];
      var role = engineSlotRole(slot, slots, i);
      var x, y;
      if (role === "GK") { x = 0.035; y = 0.5; }
      else {
        x = Math.max(0.035, Math.min(0.75, 0.035 + (1 - slot.y / 100) * 0.70));
        y = Math.max(0.05, Math.min(0.95, slot.x / 100));
      }
      positions.push({ role: role, x: x, y: y });
    }
    try {
      var list = MM.FORMATIONS;
      if (!Array.isArray(list)) return null;
      var found = null;
      for (var f = 0; f < list.length; f++) if (list[f] && list[f].name === name) { found = list[f]; break; }
      if (found) found.positions = positions;
      else list.push({ name: name, positions: positions });
      return name;
    } catch (e) { return null; }
  }
  function tacLevel(v) {
    var n = Math.round(Number(v) || 3);
    n = Math.max(1, Math.min(5, n));
    return [12, 32, 50, 68, 88][n - 1];
  }
  function tacLevelInv(v) { return 100 - tacLevel(v); }
  var MENTALITY_DELTAS = {
    cok_savunmaci: { attack: -24, defLine: -18, pressing: -14, tempo: -10, timeWasting: 16 },
    savunmaci:     { attack: -14, defLine: -10, pressing: -8,  tempo: -5,  timeWasting: 8 },
    temkinli:      { attack: -7,  defLine: -5,  pressing: -4,  tempo: -2,  timeWasting: 4 },
    dengeli:       { attack: 0,   defLine: 0,   pressing: 0,   tempo: 0,   timeWasting: 0 },
    pozitif:       { attack: 8,   defLine: 6,   pressing: 6,   tempo: 4,   timeWasting: -5 },
    ofansif:       { attack: 16,  defLine: 12,  pressing: 12,  tempo: 8,   timeWasting: -10 },
    cok_ofansif:   { attack: 26,  defLine: 18,  pressing: 16,  tempo: 14,  timeWasting: -18 }
  };
  function convertMainTactics(biz, rak, mentality) {
    var b = biz || {}, r = rak || {};
    function L(k) { return tacLevel(b[k]); }
    function LD(k) { return tacLevel(r[k]); }
    function RL(k) { return tacLevelInv(b[k]); }
    function RLD(k) { return tacLevelInv(r[k]); }
    var t = {
      attack: 0.40 * L("risk") + 0.30 * L("sut") + 0.20 * L("tempo") + 0.10 * LD("kontra"),
      tempo: 0.50 * L("tempo") + 0.25 * LD("kontra") + 0.25 * LD("donus"),
      pressing: 0.55 * L("baski") + 0.45 * LD("baski"),
      defLine: 0.40 * L("hat") + 0.50 * LD("hat") + 0.10 * LD("kaleci"),
      width: 0.65 * L("genislik") + 0.35 * LD("blok"),
      playmaking: 0.40 * L("kurma") + 0.30 * RL("pas") + 0.15 * L("risk") + 0.15 * RLD("degaj"),
      shootFromDist: 0.60 * L("sut") + 0.25 * L("risk") + 0.15 * L("orta"),
      crossing: 0.70 * L("orta") + 0.30 * L("genislik"),
      aggression: 0.45 * LD("faul") + 0.25 * LD("markaj") + 0.15 * L("markaj") + 0.15 * L("baski"),
      workRate: 0.40 * LD("donus") + 0.30 * L("tempo") + 0.30 * L("baski"),
      offsideTrap: 0.40 * L("hat") + 0.40 * LD("hat") + 0.20 * RLD("derinlik"),
      timeWasting: 0.50 * L("zaman") + 0.50 * LD("zaman")
    };
    var md = MENTALITY_DELTAS[mentality || "dengeli"] || MENTALITY_DELTAS.dengeli;
    t.attack += md.attack; t.defLine += md.defLine; t.pressing += md.pressing; t.tempo += md.tempo; t.timeWasting += md.timeWasting;
    for (var k in t) if (Object.prototype.hasOwnProperty.call(t, k)) t[k] = Math.max(5, Math.min(95, Math.round(t[k])));
    return t;
  }

  function stampCondition(team, players, bench) {
    var raw = {};
    (team.players || []).forEach(function (rp) { if (rp) raw[String(rp.id)] = rp; });
    function one(mp) {
      if (!mp) return;
      var rp = raw[String(mp.id)];
      var cond = rp && typeof rp.condition === "number" && isFinite(rp.condition) ? Math.max(0, Math.min(100, rp.condition)) : 100;
      mp.condition = cond;
      mp.energy = Math.max(40, Math.min(100, 45 + cond * 0.55));
      mp.prematchFatigue = Math.max(2, Math.min(92, 100 - cond));
      if (!mp.formSeries && rp && B.playerFormOf) mp.formSeries = B.playerFormOf(rp);
    }
    (players || []).forEach(one);
    (bench || []).forEach(one);
  }

  function formationShapeMods(slots, t) {
    if (!slots || !t) return t;
    var df = 0, mf = 0, fw = 0, w = 0;
    slots.forEach(function (s) {
      if (!s) return;
      if (s.k === "df") df++;
      else if (s.k === "mf") mf++;
      else if (s.k === "w") w++;
      else if (s.k === "fw") fw++;
    });
    function cl(v) { return Math.max(0, Math.min(100, Math.round(v))); }
    t.attack = cl(t.attack + (fw - 3) * 4 + w * 2);
    t.defLine = cl(t.defLine + (df - 4) * 5 - Math.max(0, fw - 3) * 2);
    t.width = cl(t.width + w * 4 + (fw - 3) * 1.5);
    t.pressing = cl(t.pressing + (mf + fw - 6) * 2);
    t.tempo = cl(t.tempo + (mf - 3) * 2);
    /* Herkesin ileri çıktığı dizilişlerde hücum bonusu tek başına kâr
       yazmasın: hat/denge cezası ve enerji bedeli birlikte uygulanır. */
    var allOut = df <= 2 || fw >= 4 || (df <= 3 && fw >= 3) || (t.attack >= 82 && t.defLine <= 38);
    if (allOut) {
      t.attack = cl(t.attack - 8);
      t.defLine = cl(t.defLine - 7);
      t.width = cl(t.width - 2);
      t.pressing = cl(t.pressing - 4);
      t.tempo = cl(t.tempo - 3);
      t.workRate = cl((Number(t.workRate) || 0) + 8);
      t.timeWasting = cl((Number(t.timeWasting) || 0) + 4);
    }
    return t;
  }

  /* Gizli form endeksi: son maç puanlarından türetilir; motorun mapPlayer'ı
     bunu oyuncu sayfasına taşır, arayüzde sayı olarak görünmez. */
  function stampHiddenForm(team) {
    (team.players || []).concat(team.bench || []).forEach(function (rp) {
      if (!rp) return;
      rp._hf = B.hiddenFormOf ? B.hiddenFormOf(rp) : 50;
    });
  }

  /* ============================================================
     AI TEKNİK DİREKTÖR PLANI — kişiliğe göre diziliş + talimatlar.
     Deterministik: önizleme ile maç aynı planı üretir (Math.random yok).
     ============================================================ */
  var AI_NEUTRAL_VALS = { pas: 3, tempo: 3, baski: 3, hat: 3, genislik: 3, kurma: 3, markaj: 3, risk: 3, orta: 3, sut: 3, zaman: 2 };
  var AI_NEUTRAL_DEF = { hat: 3, baski: 3, blok: 3, markaj: 3, kontra: 3, faul: 3, zaman: 2, kaleci: 3, donus: 3, derinlik: 3, degaj: 3 };

  function aiProfileOf(team) {
    var p = team && team.aiManagerProfile;
    if (p && p.tpl && p.forms && p.forms.length) return p;
    return {
      name: (team && team.aiManagerName) || "",
      arch: "dengeli", tpl: "dtikitaka",
      forms: ["4-2-3-1", "4-4-2"], bias: {}, adapt: 0.5
    };
  }
  function aiTeamRating(team) {
    var ps = (team && team.players) || [];
    var sum = 0, n = 0;
    for (var i = 0; i < ps.length; i++) {
      try {
        var v = calculateOVRL(ps[i]);
        if (typeof v === "number" && isFinite(v)) { sum += v; n++; }
      } catch (e) {}
    }
    return n ? sum / n : 65;
  }
  function aiChooseFormation(team, forms) {
    var T = window.TAKTIK_TAHTASI;
    if (!T || !T.formations) return null;
    var list = T.formations();
    var best = null, bestScore = -1e9;
    for (var f = 0; f < forms.length; f++) {
      var form = null;
      for (var i = 0; i < list.length; i++) if (list[i].name === forms[f]) { form = list[i]; break; }
      if (!form) continue;
      var xi = T.autoPickXI ? T.autoPickXI(team, form) : null;
      if (!xi) continue;
      var score = 0;
      for (var s = 0; s < form.slots.length; s++) {
        var p = xi[s];
        if (!p) continue;
        var pk = T.posKeyOfSlot ? T.posKeyOfSlot(form.slots[s]) : "CM";
        try { score += calculateOVRLAtPos(p, pk); } catch (e) {}
      }
      if (score > bestScore) { bestScore = score; best = form; }
    }
    return best;
  }
  function aiPlanFor(team, opponentTeam, isHome) {
    var T = window.TAKTIK_TAHTASI;
    if (!T || !team) return null;
    var prof = aiProfileOf(team);
    var forms = (prof.forms || []).slice();
    var form = aiChooseFormation(team, forms);
    if (!form) return null;
    var slots = form.slots.map(function (s) {
      return { k: s.k, x: s.x, y: s.y, pk: s.pk || (T.posKeyOfSlot ? T.posKeyOfSlot(s) : null) };
    });
    var xi = T.autoPickXI ? T.autoPickXI(team, form) : null;
    var xiIds = (xi || []).map(function (p) { return p ? p.id : null; });
    var tpl = null;
    var tpls = T.templates ? T.templates() : [];
    for (var i = 0; i < tpls.length; i++) if (tpls[i].key === prof.tpl) { tpl = tpls[i]; break; }
    var biz = tpl && tpl.vals ? Object.assign({}, tpl.vals) : Object.assign({}, AI_NEUTRAL_VALS);
    var rak = tpl && tpl.defVals ? Object.assign({}, tpl.defVals) : Object.assign({}, AI_NEUTRAL_DEF);
    var bias = prof.bias || {};
    Object.keys(bias).forEach(function (k) {
      if (biz[k] != null) biz[k] += bias[k];
      if (rak[k] != null) rak[k] += bias[k];
    });
    function push(o, k, v) {
      if (o[k] == null) return;
      o[k] = Math.max(1, Math.min(5, o[k] + v));
    }
    if (opponentTeam) {
      var deltaRaw = aiTeamRating(team) - aiTeamRating(opponentTeam);
      var delta = 8 * Math.tanh(deltaRaw / 8);
      var adapt = Math.max(0, Math.min(1, typeof prof.adapt === "number" ? prof.adapt : 0.5));
      if (delta <= -4) {
        var k = Math.min(1, 1 + Math.floor((-delta - 4) / 6)) * adapt;
        push(biz, "risk", -k); push(biz, "sut", -k); push(biz, "tempo", -k * 0.5); push(biz, "baski", -k * 0.5);
        push(rak, "markaj", k); push(rak, "faul", k * 0.5); push(rak, "zaman", k);
        push(rak, "derinlik", k); push(rak, "kontra", k * 0.5);
      } else if (delta >= 4) {
        var k2 = Math.min(1, 1 + Math.floor((delta - 4) / 6)) * adapt;
        push(biz, "risk", k2); push(biz, "sut", k2); push(biz, "tempo", k2 * 0.5); push(biz, "baski", k2 * 0.5);
        push(rak, "baski", k2 * 0.5); push(rak, "hat", k2 * 0.5); push(rak, "kontra", k2 * 0.5);
      }
    }
    if (isHome) {
      push(biz, "baski", 0.5); push(biz, "tempo", 0.5); push(rak, "zaman", -0.5);
    } else {
      push(biz, "risk", -0.5); push(rak, "zaman", 0.5); push(rak, "faul", 0.5);
    }
    function clampVals(o) {
      for (var k in o) {
        if (Object.prototype.hasOwnProperty.call(o, k)) o[k] = Math.round(Math.max(1, Math.min(5, o[k])));
      }
      return o;
    }
    clampVals(biz); clampVals(rak);
    return {
      active: "bizde",
      manager: prof.name || "",
      archetype: prof.arch || "",
      bizde: { formation: form.name, slots: slots, template: prof.tpl, vals: biz, xiIds: xiIds },
      rakipte: { formation: form.name, slots: slots, template: prof.tpl, vals: rak, xiIds: xiIds }
    };
  }

  function buildSheet(team, teamIdx, isMine, opponentTeam, benchCap, enforceLicense) {
    /* Yedek sayısı: ligde 10, hazırlık turnuvasında 15 (kullanıcı isteği). */
    benchCap = benchCap || 10;
    stampHiddenForm(team);
    var folder = "teams/" + team.id + "-" + team.slug;
    var base = MM.buildTeamSheet(team, folder, teamIdx); /* kimlik/forma/oto kadro */
    var pool = poolOf(team, teamIdx, folder);
    var byId = poolById(pool);
    var players = base.players, bench = base.bench, formation = base.formation, tactics = base.tactics;
    var formationLabel = base.formation;
    var formationAlt = null, formationAltLabel = null;
    var plan = null;
    if (isMine && window.TAKTIK_TAHTASI && window.TAKTIK_TAHTASI.matchPlan) {
      plan = window.TAKTIK_TAHTASI.matchPlan(team);
    } else if (!isMine) {
      plan = aiPlanFor(team, opponentTeam, teamIdx === 0);
    }
    if (plan) {
      /* Top bizdeyken ana formasyon, top rakipteyken alternatif formasyon.
         İki fazın oyuncu seti aynıdır. */
      var pv = plan.bizde || plan[plan.active] || plan.rakipte;
      var outPv = plan.rakipte || pv;
      if (pv && pv.slots) {
        /* Aynı diziliş adını kullanan iki takımın motor formasyonu birbirini
           ezmesin: kayıt adı takım + faz ile benzersiz tutulur. */
        var fKey = String(team.id || team.name || "t") + "_" + teamIdx;
        var engName = ensureEngineFormation(pv.formation, pv.slots, fKey + "_b");
        var altName = null;
        if (outPv && outPv.slots) {
          /* Motor, alternatif dizilişi YUVA SIRASINA göre bağlıyor (slot i =
             hücum XI'sinin i. oyuncusu). Savunma XI'si farklı sıralıysa aynı
             oyuncu yanlış savunma mevkiine düşüyordu → savunma yuvalarını
             oyuncu kimliğine göre hücum sırasına çevir. */
          altName = ensureEngineFormation(outPv.formation, alignSlotsToXI(pv, outPv), fKey + "_r");
        }
        if (engName) {
          formation = engName;
          formationLabel = pv.formation;
          if (altName && altName !== engName) {
            formationAlt = altName;
            formationAltLabel = outPv.formation;
          }
          var formObj = { name: engName, positions: (MM.FORMATIONS.filter(function (f) { return f.name === engName; })[0] || {}).positions };
          var chosen = [];
          for (var i = 0; i < 11; i++) {
            var id = pv.xiIds && pv.xiIds[i];
            chosen.push(id != null ? (byId[id] || null) : null);
          }
          /* ana tahtadaki seçim korunur; eksikler en uygun oyuncuyla dolar */
          players = alignXI(chosen, formObj, teamIdx, pool, byId, team, enforceLicense);
          var benchIds = window.TAKTIK_TAHTASI.benchIds ? window.TAKTIK_TAHTASI.benchIds(team) : null;
          bench = benchOf(pool, byId, players, benchIds, teamIdx, benchCap, team, enforceLicense);
          tactics = convertMainTactics(plan.bizde && plan.bizde.vals, plan.rakipte && plan.rakipte.vals, team.tactics && team.tactics.mentality);
          tactics = formationShapeMods(pv.slots, tactics);
        }
      }
    }
    /* Plan yolu kullanılamadıysa (ya da bozuksa) motorun 7 kişilik oto yedeği
       kalmasın — yedek sayısı kuralı (10 / hazırlıkta 15) burada da geçerli. */
    if (bench === base.bench) {
      bench = benchOf(pool, byId, players, null, teamIdx, benchCap, team, enforceLicense);
    }
    /* Lisanssız oyuncular lig kadrosundan çıkarıldıysa kullanıcıya bildir. */
    if (enforceLicense && isMine) {
      var unlicensedCount = pool.filter(function (p) { return licenseBlocked(p, team, true); }).length;
      if (unlicensedCount && B && B.showToast) {
        B.showToast(unlicensedCount + " lisanssız oyuncu bu lig maçında oynayamaz.");
      }
    }
    /* 1. Lig yabancı kuralı: sahada 6, maç kadrosunda 8. Yeterli yerli
       olmadığı için değiştirilemeyen fazla yabancı varsa maç başlamasın. */
    var capsFinal = oneLigForeignCaps(team);
    if (isMine && capsFinal) {
      var xiForeignFinal = players.filter(matchForeign).length;
      var listForeignFinal = xiForeignFinal + bench.filter(matchForeign).length;
      if (xiForeignFinal > capsFinal.field || listForeignFinal > capsFinal.list) {
        if (B && B.showToast) B.showToast("1. Lig kuralı: sahada en fazla 6, maç kadrosunda 8 yabancı olabilir.");
        return null;
      }
    }
    /* 11 oyuncu + tam 1 kaleci olmadan maç başlamasın. */
    var validXI = Array.isArray(players) && players.length === 11 &&
      players.every(function (p) { return !!(p && p.stats && p.overall); }) &&
      players.filter(function (p) { return !!p.isGK; }).length === 1;
    if (!validXI) {
      if (B && B.showToast) B.showToast("Maç için 11 oyuncu ve 1 kaleci gerekli — kadroyu tamamla.");
      return null;
    }
    var rating = Math.round(players.reduce(function (a, p) { return a + p.overall; }, 0) / Math.max(1, players.length));
    /* TAKTİK TABANI: ana tahtadaki hazır şablon (ör. Tiki Taka) düşük risk/şut
       değerleriyle motor attack'ını 41'e düşürüyordu; aynı kadro AI'da 58 ile
       oynayınca kullanıcı hak etmediği halde kaybediyordu. Kullanıcı taktiğine
       kadro seviyesine göre makul bir taban verilir; seçtiği şablon yine fark
       yaratır (yüksek risk/şut daha yüksek attack üretir). */
    if (isMine && tactics) {
      /* Düz TABAN yerine kadro seviyesi + şablon karışımı: Tiki Taka ile
         Kontra Atak arasındaki fark korunur, ama hazır şablon kullanıcıyı
         AI'dan zayıf bırakmaz. Yüksek risk/şut daha yüksek attack üretir. */
      tactics.attack = Math.max(35, Math.min(90, Math.round(tactics.attack * 0.5 + rating * 0.5 - 6)));
      tactics.pressing = Math.max(42, tactics.pressing);
      tactics.playmaking = Math.max(46, tactics.playmaking);
      tactics.defLine = Math.max(38, tactics.defLine);
      tactics.tempo = Math.max(42, tactics.tempo);
      /* RAKİBE GÖRE SIKIŞTIRMA: büyük takıma karşı hafif cesaret,
         küçük takıma karşı aşırı kolay galibiyeti engelleyen hafif fren. */
      if (opponentTeam) {
        var oppRating = aiTeamRating(opponentTeam);
        var gapVsOpp = rating - oppRating;
        if (gapVsOpp < -4) tactics.attack = Math.min(90, tactics.attack + Math.min(8, (-gapVsOpp - 4) * 0.90));
        else if (gapVsOpp > 4) tactics.attack = Math.max(35, tactics.attack - Math.min(8, (gapVsOpp - 4) * 0.90));
      }
    }
    /* AI taktikleri statik ovr_summary + isim hash'ine değil, güncel XI
       rating'ine göre ölçeklenir; büyük kulüp küçükten kötü taktikle oynamaz.
       Kullanıcıya karşı AI hücumu bir tık dengelenir. */
    if (!isMine && tactics && !plan) {
      tactics.attack = Math.max(38, Math.min(70, rating >= 76 ? 62 : rating >= 69 ? 56 : rating >= 62 ? 50 : 44));
      tactics.tempo = Math.max(38, Math.min(70, 40 + Math.round((rating - 58) * 0.8)));
    }
    /* AI saldırı bandı: plan yolunda 14-28 / 82-88 uçurumunu kırp.
       Küçük takım kontra tehdidini korusun, büyük takım yenilmez olmasın. */
    if (!isMine && tactics) {
      tactics.attack = Math.max(46, Math.min(62, tactics.attack));
    }
    stampCondition(team, players, bench);
    /* TD TAKTİK BONUSU: her taktik puanı oyunculara %0,03 performans bonusu.
       Kadro gücü/ratingDiff üzerinden motorun favori hesabına yansır. */
    var mgrInfo = (B.managerInfoOf ? B.managerInfoOf(team) : null);
    var mgrMul = mgrInfo ? 1 + mgrInfo.score * 0.0003 : 1;
    return {
      name: base.name, short: base.short, city: base.city, colors: base.colors,
      formation: formation, formationLabel: formationLabel,
      formationAlt: formationAlt, formationAltLabel: formationAltLabel,
      rating: Math.round(rating * mgrMul), tactics: tactics,
      managerName: mgrInfo ? mgrInfo.name : null,
      managerScore: mgrInfo ? mgrInfo.score : null,
      managerForm: mgrInfo ? mgrInfo.formSeq.join("") : null,
      managerBonusPct: mgrInfo ? mgrInfo.bonusPct : 0,
      mgrAuthLevel: (isMine && window.OTORITE && window.OTORITE.ensureAuthority) ? window.OTORITE.ensureAuthority().level : 5,
      mgrLicenseMismatch: (isMine && window.OTORITE && window.OTORITE.checkLicenseMismatch) ? !!(window.OTORITE.checkLicenseMismatch(team).mismatch) : false,
      players: players, bench: bench,
      logoPath: B.localTeamLogo(team),
      logoFallback: (team.logo_file && B.localTeamLogoPng) ? B.localTeamLogoPng(team) : (team.logo_url || ""),
      logoName: team.short || team.name || "?",
      teamFolder: folder, dbId: team.id
    };
  }

  /* === STİL === */
  var MR_CSS = [
    "/* MAÇ EKRANI v2 — merkezlenmiş, oranlı saha, kaydırmasız 1920×1080 */",
    "#matchRunScreen .mr-shell{width:100%;margin:0 auto;flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;overflow:hidden}",
    "#matchRunScreen .mr-scorebar{display:grid;grid-template-columns:minmax(0,1fr) minmax(280px,auto) minmax(0,1fr);align-items:center;gap:14px;padding:2px 10px 4px}",
    ".mr-team{display:flex;align-items:center;gap:8px;min-width:0}",
    ".mr-team.away{justify-content:flex-end}",
    ".mr-team img{width:38px;height:38px;object-fit:contain;flex-shrink:0}",
    ".mr-team span{font:800 clamp(13px,calc(var(--canvas-w) * 0.01),18px) var(--font-head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".mr-scorewrap{display:flex;flex-direction:column;align-items:center;gap:5px;min-width:260px;max-width:100%}",
    ".mr-score{font:800 clamp(24px,calc(var(--canvas-w) * 0.019),34px) var(--font-head);font-variant-numeric:tabular-nums;background:var(--panel-light);border:1px solid var(--border);border-radius:12px;padding:2px 18px;min-width:104px;text-align:center;transition:border-color .22s ease,box-shadow .22s ease,transform .22s ease}",
    ".mr-score.goal-flash{border-color:#2ee07f;box-shadow:0 0 18px rgba(46,224,127,.45);transform:scale(1.04)}",
    ".mr-meta{display:flex;align-items:center;justify-content:center;gap:6px;flex-wrap:nowrap;width:auto;max-width:100%;min-height:22px}",
    ".mr-meta-side{display:flex;align-items:center;gap:6px;min-width:0;flex:0 0 auto}",
    ".mr-meta-side.left{justify-content:flex-end}",
    ".mr-meta-side.right{justify-content:flex-start}",
    "#mrMinute{flex:0 0 auto;white-space:nowrap;font-variant-numeric:tabular-nums;color:var(--text);font-weight:700}",
    ".mr-chip{font:600 10.5px var(--font-body);color:var(--muted);background:var(--panel);border:1px solid var(--border);border-radius:20px;padding:2px 9px;display:inline-flex;gap:4px;align-items:center;white-space:nowrap;line-height:1.25;flex-shrink:0}",
    ".mr-chip.wx svg{width:14px;height:14px;flex-shrink:0}",
    ".mr-chip.phase{color:#ffd75e;border-color:rgba(255,215,94,.45);background:rgba(255,215,94,.1);font-weight:800;letter-spacing:.4px}",
    ".mr-chip.auto{color:#2ee6ff;border-color:rgba(46,230,255,.45);font-weight:700;white-space:nowrap;display:none;transition:opacity .25s ease}",
    ".mr-chip.auto.on{display:inline-flex;opacity:1;visibility:visible}",
    ".mr-main{flex:1;min-height:0;display:grid;grid-template-columns:clamp(280px,calc(var(--canvas-w) * 0.17),330px) minmax(0,1fr) clamp(280px,calc(var(--canvas-w) * 0.17),340px);gap:8px;overflow:hidden}",
    ".mr-side{background:var(--panel);border:1px solid var(--border);border-radius:14px;padding:9px;display:flex;flex-direction:column;gap:8px;min-height:0;overflow:hidden}",
    ".mr-panel-title{font:800 11px var(--font-head);letter-spacing:1.4px;color:var(--muted);text-transform:uppercase}",
    "#matchRunScreen .mr-topbar{display:grid;grid-template-columns:1fr 1fr;gap:6px}",
    ".mr-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:9px 10px;border-radius:10px;border:1px solid var(--border);background:var(--panel-light);color:var(--text);font:700 12px var(--font-head);letter-spacing:.3px;cursor:pointer;white-space:nowrap}",
    ".mr-btn:active{transform:scale(.96)}",
    ".mr-btn.tac{border-color:rgba(46,230,255,.45);color:var(--sky)}",
    ".mr-btn.sim{border-color:rgba(46,224,127,.5);color:var(--green)}",
    ".mr-btn.warn{border-color:rgba(244,178,74,.5);color:#f4b24a}",
    ".mr-btn.auto{color:var(--muted)}",
    ".mr-btn.auto.on{border-color:rgba(46,230,255,.55);color:#2ee6ff;background:rgba(46,230,255,.10)}",
    ".mr-btn[disabled]{opacity:.4;pointer-events:none}",
    "#mrTacBtn,#mrSimBtn{grid-column:1/-1}",
    ".mr-side-summary{display:flex;flex-direction:column;gap:5px;font:600 11.5px var(--font-body);color:var(--muted)}",
    ".mr-side-summary .row{display:flex;justify-content:space-between;gap:8px;border-bottom:1px solid rgba(255,255,255,.06);padding-bottom:4px}",
    ".mr-side-summary b{color:var(--text);font-family:var(--font-head);font-size:11.5px}",
    ".mr-team-state{display:flex;flex-direction:column;gap:4px;padding-top:7px;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}",
    ".mr-state-title{font:800 9.5px var(--font-head);letter-spacing:1.3px;color:var(--green);margin-bottom:1px}",
    ".mr-state-row{display:flex;justify-content:space-between;gap:8px;font:600 11px var(--font-body);color:var(--muted)}",
    ".mr-state-row b{font:700 11px var(--font-head);color:var(--text)}",
    ".mr-state-bars{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:2px}",
    ".mr-state-bars span{height:5px;border-radius:4px;background:var(--panel-light);overflow:hidden;display:flex}",
    ".mr-state-bars i{display:block;height:100%;background:var(--sky);border-radius:4px}",
    ".mr-state-bars i.away{background:#f4b24a}",
    ".mr-top-players{display:flex;flex-direction:column;gap:3px;padding-top:7px;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}",
    ".mr-top-title{font:800 9.5px var(--font-head);letter-spacing:1.3px;color:#f4b24a;margin-bottom:2px}",
    ".mr-top-row{display:flex;align-items:center;gap:6px;font:600 10.5px var(--font-body);color:var(--muted);min-width:0}",
    ".mr-top-name{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--text)}",
    ".mr-top-team{font:800 9.5px var(--font-head);letter-spacing:.5px;color:var(--muted);flex:none}",
    ".mr-top-row b{font:800 10.5px var(--font-head);flex:none}",
    ".mr-top-row b.hot{color:#2ee07f}.mr-top-row b.mid{color:#f4b24a}.mr-top-row b.cold{color:#ff6b6b}",
    ".mr-tactic-state{display:flex;flex-direction:column;gap:4px;padding-top:7px;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}",
    ".mr-tactic-row{display:grid;grid-template-columns:64px minmax(0,1fr) 30px;align-items:center;gap:5px;font:600 9.5px var(--font-body);color:var(--muted)}",
    ".mr-tactic-track{height:4px;border-radius:4px;background:var(--panel-light);overflow:hidden}",
    ".mr-tactic-track i{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#2ee6ff,#f4b24a)}",
    ".mr-tactic-row b{font:800 9px var(--font-head);color:var(--text);text-align:right}",
    ".mr-info-list{display:flex;flex-direction:column;gap:3px;padding-top:7px;border-top:1px solid rgba(255,255,255,.08);flex-shrink:0}",
    ".mr-info-row{display:flex;justify-content:space-between;gap:8px;font:600 10px var(--font-body);color:var(--muted)}",
    ".mr-info-row b{font:700 10px var(--font-head);color:var(--text);text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:62%}",
    ".mr-chart-box{flex-shrink:0;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.07);border-radius:9px;padding:5px 7px 4px}",
    ".mr-chart-head{display:flex;justify-content:space-between;align-items:center;font:800 9.5px var(--font-head);letter-spacing:.9px;color:var(--muted);margin-bottom:3px}",
    ".mr-chart-head b{color:var(--text);font-size:9px;letter-spacing:.3px}",
    ".mr-chart{display:block;width:100%;height:38px;overflow:visible}",
    ".mr-center{display:flex;flex-direction:column;gap:6px;min-height:0;overflow:hidden}",
    ".mr-canvas-wrap{position:relative;flex:1;min-height:0;display:flex;align-items:center;justify-content:center;border:1px solid var(--border);border-radius:14px;background:radial-gradient(ellipse at center,#0f5a34 0%,#0b3a24 46%,#072116 100%);overflow:hidden}",
    "#matchCanvas{display:block;max-width:100%;max-height:100%}",
    ".mr-kick{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;background:rgba(10,14,22,.72);backdrop-filter:blur(2px)}",
    ".mr-kick.hidden{display:none}",
    ".mr-kick .big{font:800 17px var(--font-head);letter-spacing:2px}",
    ".mr-kick .sub{font:500 12px var(--font-body);color:var(--muted);text-align:center;max-width:320px}",
    ".mr-loading{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(10,14,22,.78)}",
    ".mr-loading.on{display:flex}",
    ".mr-loading .lbl{font:700 13px var(--font-head);letter-spacing:1px}",
    ".mr-loading .bar{width:220px;height:8px;border-radius:6px;background:var(--panel-light);overflow:hidden}",
    ".mr-loading .fill{height:100%;width:0%;background:linear-gradient(90deg,var(--green),var(--sky));transition:width .15s}",
    ".mr-ticker{min-height:34px;background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:6px 10px;font:500 11.5px var(--font-body);color:var(--text);display:flex;gap:8px;align-items:center;flex-shrink:0}",
    ".mr-ticker .min{font:700 11px var(--font-head);color:var(--sky);white-space:nowrap}",
    ".mr-livestats{display:flex;flex-direction:column;gap:4px;min-height:0;overflow:hidden}",
    ".mr-livestats .mr-statrow{min-height:30px}",
    ".mr-live-empty{font:600 10.5px var(--font-body);color:var(--muted);line-height:1.5;padding:4px 2px}",
    ".mr-statrow{display:flex;flex-direction:column;justify-content:center;gap:3px;min-height:30px}",
    ".mr-stat-top{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center;gap:5px}",
    ".mr-statrow .v{font:700 10.5px var(--font-head);text-align:center}",
    ".mr-statrow .k{font:600 9.5px var(--font-body);color:var(--muted);text-align:center;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".mr-statbar{display:flex;height:6px;border-radius:5px;background:var(--panel-light);overflow:hidden}",
    ".mr-statbar .h{height:100%;background:var(--sky);display:block}",
    ".mr-statbar .a{height:100%;background:#f4b24a;display:block}",
    ".mr-eventlist{display:flex;flex-direction:column;gap:4px;overflow:hidden;font:600 11px var(--font-body);color:var(--muted)}",
    ".mr-eventlist .ev{display:flex;gap:5px;border-bottom:1px solid rgba(255,255,255,.06);padding-bottom:2px}",
    ".mr-eventlist{position:relative}",
    /* EYLEM YIGILMASI: ust uste binen eylemler yarim gorunur; hover durumunda hangisiyse tam metni acilir */
    ".mr-eventlist .ev-peek{max-height:9px;min-height:9px;overflow:hidden;opacity:.55;position:relative;z-index:1;transition:max-height .15s,opacity .15s}",
    ".mr-eventlist .ev-peek:hover{max-height:44px;opacity:1;background:var(--panel-light);border-radius:6px;padding:3px 6px;margin:0 -6px;z-index:6}",
    ".mr-eventlist .ev b{color:var(--sky);font-family:var(--font-head);flex-shrink:0}",
    ".mr-eventlist .ev.injury b{color:#ff6b6b}",
    ".mr-eventlist .ev.knock b{color:#f4b24a}",
    ".mr-eventlist .ev.var b{color:#ffd75e}",
    ".mr-eventlist .ev.off b{color:#9fb3c8}",
    ".mr-var{position:absolute;left:50%;top:14px;transform:translateX(-50%) translateY(-8px);z-index:8;display:none;min-width:260px;max-width:80%;padding:9px 16px;border-radius:12px;border:1px solid rgba(255,215,94,.65);background:rgba(8,14,24,.92);box-shadow:0 14px 34px rgba(0,0,0,.5);text-align:center;pointer-events:none}",
    ".mr-var.on{display:block;animation:mrVarIn .2s ease both}",
    ".mr-var .lbl{font:800 10px var(--font-head);letter-spacing:1.8px;color:#ffd75e}",
    ".mr-var .txt{font:600 11.5px var(--font-body);color:#fff;margin-top:3px;line-height:1.35}",
    "@keyframes mrVarIn{from{opacity:0;transform:translateX(-50%) translateY(-8px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}",
    ".mr-eventlist .ev.save b{color:#2ee6ff}",
    ".mr-bottom{flex-shrink:0;display:flex;flex-direction:column;gap:3px;min-height:0}",
    ".mr-strip-title{font:800 9.5px var(--font-head);letter-spacing:1.3px;color:var(--muted);padding:0 2px}",
    ".mr-strip{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:5px;min-height:0}",
    ".mr-card{min-width:0;background:var(--panel);border:1px solid var(--border);border-radius:10px;padding:5px 6px;display:flex;flex-direction:column;gap:3px}",
    ".mr-card.empty{opacity:.38;border-style:dashed;align-items:center;justify-content:center;min-height:44px}",
    ".mr-card.empty .nm{opacity:.7}",
    ".mr-empty-slot{font:800 13px var(--font-head);color:var(--muted)}",
    ".mr-card .nm{font:600 9.5px var(--font-body);min-width:0;display:flex;gap:4px;align-items:center}",
    ".mr-card .mr-nm-txt{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".mr-card .nm i{font:700 9.5px var(--font-head);color:var(--bg);background:var(--muted);border-radius:4px;padding:0 3px;font-style:normal;flex:none}",
    ".mr-card .rt{font:800 10px var(--font-head);margin-left:auto;flex:none;white-space:nowrap}",
    ".mr-kit-swatch{width:10px;height:24px;border-radius:4px;border:1.5px solid rgba(255,255,255,.55);flex:none;box-shadow:0 0 8px rgba(0,0,0,.35)}",
    ".mr-red-badges{display:inline-flex;align-items:center;gap:3px;flex:none}",
    ".mr-rc-ic{display:inline-block;width:9px;height:13px;border-radius:2px;background:#ef4444;border:1px solid rgba(255,255,255,.55);box-shadow:0 0 6px rgba(239,68,68,.55)}",
    ".mr-ev-badges{display:flex;align-items:center;gap:3px;min-height:13px;flex-wrap:wrap}",
    ".mr-eb{display:inline-flex;align-items:center;gap:1px;font:800 8.5px var(--font-head);padding:1px 4px;border-radius:4px;line-height:1}",
    ".mr-eb.goal{background:rgba(46,224,127,.18);color:#2ee07f;border:1px solid rgba(46,224,127,.35)}",
    ".mr-eb.ast{background:rgba(46,230,255,.16);color:#2ee6ff;border:1px solid rgba(46,230,255,.35)}",
    ".mr-eb.yc{width:7px;height:10px;padding:0;border-radius:1.5px;background:#facc15;border:1px solid rgba(0,0,0,.35)}",
    ".mr-eb.rc{width:7px;height:10px;padding:0;border-radius:1.5px;background:#ef4444;border:1px solid rgba(255,255,255,.4)}",
    ".mr-eb.cap{background:rgba(250,204,21,.2);color:#fde047;border:1px solid rgba(250,204,21,.45)}",
    ".mr-bar{height:4px;border-radius:4px;background:var(--panel-light);overflow:hidden;position:relative}",
    ".mr-bar i{position:absolute;inset:0 auto 0 0;border-radius:4px;display:block}",
    ".mr-vrow{display:flex;flex-direction:column;gap:0}",
    ".mr-vrow em{font:600 9.5px var(--font-body);color:var(--muted);font-style:normal;letter-spacing:.3px}",
    ".mr-goals{display:flex;flex-wrap:wrap;gap:3px;align-items:center;padding:2px 0}",
    ".mr-goal{font:600 10px var(--font-body);color:var(--text);background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:2px 9px}",
    ".mr-goal b{color:var(--green)}",
    ".mr-result-score{text-align:center;font:800 28px var(--font-head);letter-spacing:2px}",
    ".mr-squadmini{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:5px;overflow:hidden}",
    ".mr-squadmini .mp-row{padding:2px 2px;min-height:24px}",
    ".mr-squadmini .mp-name{font-size:10.5px}",
    "/* MAÇ SONU */",
    "#matchResultScreen .mr-shell{width:100%;margin:0 auto;flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;overflow:hidden}",
    "#matchResultScreen .sub-header{align-items:center}",
    ".mr-continue-top{margin-left:auto;padding:9px 26px;border-radius:10px;border:none;background:var(--green);color:#06281a;font:800 12px var(--font-head);letter-spacing:1.2px;cursor:pointer}",
    ".mr-continue-top:active{transform:scale(.96)}",
    ".mr-res-head{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:14px;padding:0 8px;flex-shrink:0}",
    ".mr-res-head .mr-team img{width:46px;height:46px}",
    ".mr-res-head .mr-center-head{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:280px;max-width:540px}",
    ".mr-res-head .mr-tname{font:800 clamp(14px,calc(var(--canvas-w) * 0.011),19px) var(--font-head)}",
    ".mr-res-meta{font:600 10.5px var(--font-body);color:var(--muted);letter-spacing:.4px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}",
    ".mr-res-grid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,572px) minmax(0,680px) minmax(0,572px);gap:10px;justify-content:center;overflow:hidden}",
    ".mr-res-col{background:var(--panel);border:1px solid var(--border);border-radius:12px;padding:8px;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:6px}",
    ".mr-res-center{display:flex;flex-direction:column;gap:6px;overflow:hidden}",
    ".mr-res-summary{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;flex-shrink:0}",
    ".mr-sumtile{background:var(--panel-light);border:1px solid var(--border);border-radius:9px;padding:5px 7px;min-height:44px;display:flex;flex-direction:column;justify-content:center;min-width:0}",
    ".mr-sumtile em{font:600 9.5px var(--font-body);color:var(--muted);letter-spacing:.6px;font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".mr-sumtile b{font:800 13px var(--font-head);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
    ".mr-sumtile b small{font:600 9.5px var(--font-body);color:var(--muted)}",
    ".mr-squadmini{background:var(--panel-light);border:1px solid var(--border);border-radius:10px;padding:4px 10px 4px 5px;overflow:hidden;position:relative;flex:1;min-height:0}",
    ".mr-squadmini .mp-row{padding:3px 2px;min-height:25px}",
    ".mr-squadmini .mp-list{display:flex;flex-direction:column;min-height:100%}",
    ".mr-squadmini .mp-row{flex:1 1 auto;max-height:44px}",
    ".mr-squadmini .scrollbar{right:1px;top:2px;bottom:2px;width:3px}",
    ".mr-scroll-content{will-change:transform}",
    ".mr-squadmini .mp-name{font-size:11px}",
    ".mr-squadmini .mp-pos{max-width:54px}",
    ".mr-squadmini .mp-ovr{font-size:11px}",
    ".mr-res-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 10px;flex-shrink:0}",
    ".mr-res-stats .mr-statrow{min-height:42px;display:flex;flex-direction:column;justify-content:center;gap:5px;background:rgba(255,255,255,.025);border:1px solid rgba(255,255,255,.05);border-radius:8px;padding:4px 8px}",
    ".mr-res-stats .mr-stat-top{grid-template-columns:54px minmax(0,1fr) 54px;gap:7px}",
    ".mr-res-stats .mr-statrow .v{font-size:12.5px}",
    ".mr-res-stats .mr-statrow .k{font-size:9px;letter-spacing:.4px}",
    ".mr-res-stats .mr-statrow:last-child:nth-child(odd){grid-column:1/-1}",
    ".mr-statbar.empty{background:rgba(255,255,255,.07)}",
    ".mr-res-stats .mr-statbar{height:8px}",
    ".mr-res-events{display:flex;flex-direction:column;overflow:hidden;flex:1;min-height:0;padding-right:10px;font:600 10.5px var(--font-body);color:var(--muted)}",
    ".mr-res-events-inner{display:flex;flex-direction:column;gap:4px;will-change:transform}",
    ".mr-res-events .scrollbar{right:0;top:0;bottom:0;width:3px}",
    ".mr-res-events .ev{display:flex;gap:7px;align-items:baseline;border-bottom:1px solid rgba(255,255,255,.06);padding-bottom:3px}",
    ".mr-res-events .ev b{color:var(--sky);font-family:var(--font-head);flex-shrink:0;min-width:28px}",
    ".mr-res-events .ev span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".mr-res-events .ev.yellow b{color:#f4b24a}",
    ".mr-res-events .ev.red b{color:#ff6b6b}",
    ".mr-res-events .ev.knock b{color:#f4b24a}",
    ".mr-res-events .ev.save b{color:#2ee6ff}",
    ".mr-res-bottom{flex-shrink:0;display:flex;flex-direction:column;gap:4px;min-height:0}",
    ".mres-readonly .mr-res-bottom{display:none}",
    ".mres-readonly .mr-res-grid{grid-template-rows:minmax(0,1fr)}",
    ".mr-res-bottom .mr-strip{grid-template-columns:repeat(auto-fit,minmax(86px,1fr))}",
    ".mr-res-bottom .mr-card{padding:4px 5px}",
    ".mr-res-bottom .mr-card .nm{min-width:0}",
    ".mr-res-bottom .mr-card .mr-nm-txt{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}",
    ".mr-res-bottom .mr-card .mr-min,.mr-res-bottom .mr-card .rt{flex:none}",
    ".mr-res-bottom .mr-card .mr-min{font:600 9.5px var(--font-body);color:var(--muted);margin-left:auto}",
    "/* KOMPAKT MOD — TASARIM TUVALİ (1366×768): paneller yatay, saha küçülür, taşma yok */",
    "  .mr-main{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr) auto}",
    "  .mr-side{flex-direction:row;flex-wrap:wrap;align-items:center;padding:5px 7px}",
    "  .mr-side .mr-panel-title{display:none}",
    "  #matchRunScreen .mr-side .mr-topbar{display:grid;grid-template-columns:repeat(6,minmax(0,1fr)) !important;flex:1;gap:4px}",
    "  #matchRunScreen #mrTacBtn,#matchRunScreen #mrSimBtn{grid-column:auto !important}",
    "  .mr-side .mr-topbar .mr-btn{padding:8px 6px;font-size:11px;gap:5px}",
    "  .mr-side-summary{flex-direction:row;flex-wrap:wrap;gap:4px 10px;flex:1}",
    "  .mr-side-summary .row{border:0;padding:0}",
    "  .mr-livestats{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px 10px;flex:1;align-content:center;width:100%}",
    "  .mr-livestats .mr-statrow{flex:none;min-width:0;min-height:24px;gap:1px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.11);border-radius:7px;padding:3px 8px;overflow:hidden}",
    "  .mr-livestats .mr-statbar{display:none}",
    "  .mr-livestats .mr-stat-top{display:grid;grid-template-columns:34px minmax(0,1fr) 34px;gap:6px;align-items:center;min-width:0}",
    "  .mr-livestats .mr-statrow .k{font-size:8.5px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-align:center}",
    "  .mr-livestats .mr-statrow .v{font-size:10.5px;white-space:nowrap;min-width:0}",
    "  .mr-livestats .mr-statrow .v:first-child{text-align:left}",
    "  .mr-livestats .mr-statrow .v:last-child{text-align:right}",
    "  .mr-livestats .mr-live-empty{grid-column:1/-1;text-align:center;padding:2px}",
    "  .mr-chart-box,.mr-team-state,.mr-top-players,.mr-tactic-state,.mr-info-list{display:none}",
    "  .mr-eventlist{display:none}",
    "  .mr-strip{grid-template-columns:repeat(11,minmax(0,1fr))}",
    "  .mr-card .nm{font-size:9.5px}",
    "  .mr-card{padding:4px 4px}",
    "  .mr-card .rt{font-size:9px}",
    "  .mr-res-grid{grid-template-columns:minmax(0,1fr) minmax(0,520px) minmax(0,1fr);gap:7px}",
    "  .mr-res-col{padding:6px;gap:4px}",
    "  .mr-res-head .mr-team img{width:38px;height:38px}",
    "  .mr-res-head .mr-center-head{min-width:220px}",
    "  .mr-res-summary{gap:4px}",
    "  .mr-sumtile{min-height:38px;padding:3px 5px}",
    "  .mr-sumtile em{font-size:9.5px}",
    "  .mr-sumtile b{font-size:11px}",
    "  .mr-res-stats{gap:4px 7px}",
    "  .mr-res-col .mr-squadmini .mp-row{max-height:none;min-height:25px}",
    "  .mr-res-col .mr-squadmini .mp-name{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.08;max-height:2.2em}",
    "  .mr-res-stats .mr-statrow{min-height:36px;padding:3px 6px;gap:4px}",
    "  .mr-res-stats .mr-stat-top{grid-template-columns:44px minmax(0,1fr) 44px;gap:5px}",
    "  .mr-res-stats .mr-statrow .v{font-size:11px}",
    "  .mr-res-stats .mr-statrow .k{font-size:9.5px}",
    "  .mr-res-stats .mr-statbar{height:6px}",
    "  .mr-res-events{font-size:9.5px}",
    "  .mr-res-bottom .mr-strip{grid-template-columns:repeat(auto-fit,minmax(70px,1fr))}",
    "  .mr-res-bottom .mr-card .nm{font-size:9.5px}",
    "  .mr-res-bottom .mr-card .rt{font-size:9.5px}",
    "/* SİMÜLASYON SEÇENEKLERİ — önizleme ve canlı maç */",
    ".mr-sim-menu{position:fixed;inset:0;z-index:140;display:none;align-items:center;justify-content:center;padding:16px}",
    ".mr-sim-menu.open{display:flex}",
    ".mr-sim-backdrop{position:absolute;inset:0;background:rgba(2,6,16,.74);backdrop-filter:blur(3px)}",
    ".mr-sim-panel{position:relative;width:min(calc(var(--canvas-w) * 0.94),700px);max-height:calc(var(--canvas-h) * 0.92);overflow:auto;background:linear-gradient(180deg,#0d1526,#0a101d);border:1px solid rgba(46,230,255,.3);border-radius:18px;padding:18px 20px 20px;box-shadow:0 24px 80px rgba(0,0,0,.55)}",
    ".mr-sim-head{display:flex;align-items:center;justify-content:space-between;gap:12px}",
    ".mr-sim-title{font:800 15px var(--font-head);letter-spacing:1.4px;color:#2ee6ff}",
    ".mr-sim-close{width:32px;height:32px;border-radius:9px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:var(--text);font:800 18px var(--font-head);cursor:pointer}",
    ".mr-sim-sub{font-size:12px;line-height:1.5;color:var(--muted);margin:4px 0 14px}",
    ".mr-sim-opts{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
    ".mr-sim-opt{display:flex;flex-direction:column;gap:5px;text-align:left;padding:14px 15px;border-radius:14px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);color:var(--text);cursor:pointer;transition:transform .15s ease,background .15s ease,border-color .15s ease}",
    ".mr-sim-opt:hover{background:rgba(46,230,255,.08);border-color:rgba(46,230,255,.45);transform:translateY(-1px)}",
    ".mr-sim-opt b{font:800 13px var(--font-head);letter-spacing:.3px}",
    ".mr-sim-opt span{font:500 11px var(--font-body);line-height:1.42;color:var(--muted)}",
    ".mr-sim-opt.goals b{color:#f4b24a}.mr-sim-opt.full b{color:#2ee07f}",
    ".mr-sim-opt.tactic b{color:#2ee6ff}",
    ".mr-sim-tacts{grid-template-columns:repeat(3,minmax(0,1fr))}",
    ".mr-sim-tacts .mr-sim-opt{padding:11px 12px}"
  ].join("\n");

  /* === İŞARETLEME === */
  var MR_MARKUP =
    '<section id="matchRunScreen" class="screen setup-screen mp-screen">' +
    '  <header class="sub-header">' +
    '    <h2 class="sub-title" id="mrTitle">MAÇ</h2>' +
    '    <span id="mrPill" class="tac-head-pill">LİG</span>' +
    '  </header>' +
    '  <div class="mr-shell">' +
    '    <div class="mr-scorebar">' +
    '      <div class="mr-team" id="mrHomeTeam"><img id="mrHomeLogo" alt=""><span id="mrHomeName">Ev</span><span class="mr-red-badges" id="mrHomeReds"></span><span class="mr-kit-swatch" id="mrHomeKit" title="Ev Sahibi Forma Rengi"></span></div>' +
    '      <div class="mr-scorewrap">' +
    '        <div class="mr-score" id="mrScore">0 - 0</div>' +
    '        <div class="mr-meta">' +
    '          <span class="mr-meta-side left"><span class="mr-chip phase" id="mrPhase" style="display:none"></span><span class="mr-chip auto" id="mrAutoChip">ÖNEMLİ POZİSYON · 1x</span></span>' +
    '          <span class="mr-chip" id="mrMinute">1\'</span>' +
    '          <span class="mr-meta-side right"><span class="mr-chip wx" id="mrWx"></span></span>' +
    '        </div>' +
    '      </div>' +
    '      <div class="mr-team away" id="mrAwayTeam"><span class="mr-kit-swatch" id="mrAwayKit" title="Deplasman Forma Rengi"></span><span class="mr-red-badges" id="mrAwayReds"></span><span id="mrAwayName">Dep</span><img id="mrAwayLogo" alt=""></div>' +
    '    </div>' +
    '    <div class="mr-main">' +
    '      <aside class="mr-side">' +
    '        <div class="mr-panel-title">MAÇ KONTROLÜ</div>' +
    '        <div class="mr-topbar">' +
    '          <button id="mrTacBtn" class="mr-btn tac" data-tip="TAKTİK TAHTASI\nAna Taktik Tahtası maç modunda açılır — aynı dizilişler, 11+11 talimat, sürükle-bırak. Ana oyuna yazmaz.">' +
    '            <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="9" x2="9" y2="21"></line></svg>' +
    '            <span>TAKTİK TAHTASI</span>' +
    '          </button>' +
    '          <button id="mrSimBtn" class="mr-btn sim" data-tip="MAÇI SİMÜLE ET\nMotoru sonuna kadar çalıştır, doğrudan maç sonu ekranına atla.">' +
    '            <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>' +
    '            <span>MAÇI SİMÜLE ET</span>' +
    '          </button>' +
    '          <button id="mrSpeedBtn" class="mr-btn" data-tip="OYNATMA HIZI\n1x gerçek zaman · 4x · 10x · 22x · 44x özet hızı.">10x</button>' +
    '          <button id="mrAutoSlowBtn" class="mr-btn auto on" data-tip="ÖNEMLİ POZİSYON ODAĞI\nAçıkken gol, kırmızı kart, büyük kurtarış gibi kritik anlarda hız otomatik 1x\'e düşer; sonra seçtiğin hıza döner.">OTO 1x</button>' +
    '          <button id="mrPauseBtn" class="mr-btn" data-tip="DURAKLAT / SÜRDÜR">II</button>' +
    '          <button id="mrSoundBtn" class="mr-btn" data-tip="SES\nTribün ambiyansını aç/kapat.">SES</button>' +
    '        </div>' +
    '        <div class="mr-side-summary" id="mrSideSummary"></div>' +
    '        <div class="mr-team-state" id="mrTeamState"></div>' +
    '        <div class="mr-top-players" id="mrTopPlayers"></div>' +
    '        <div class="mr-tactic-state" id="mrTacticState"></div>' +
    '        <div class="mr-info-list" id="mrInfoList"></div>' +
    '      </aside>' +
    '      <div class="mr-center">' +
    '        <div class="mr-canvas-wrap">' +
    '          <canvas id="matchCanvas"></canvas>' +
    '          <div class="mr-kick" id="mrKick">' +
    '            <div class="big">MAÇ HAZIR</div>' +
    '            <div class="sub" id="mrKickSub">Dizilişini ana TAKTİK TAHTASI ile ayarla; hazır olduğunda maçı başlat.</div>' +
    '            <button id="mrKickBtn" class="mr-btn sim" style="padding:13px 30px;font-size:14px">MAÇI BAŞLAT</button>' +
    '          </div>' +
    '          <div id="mrVar" class="mr-var"><div class="lbl">VAR İNCELEMESİ</div><div class="txt" id="mrVarTxt"></div></div>' +
    '          <div class="mr-loading" id="mrLoading"><div class="lbl">MOTOR ÇALIŞIYOR…</div><div class="bar"><div class="fill" id="mrLoadFill"></div></div><div class="sub" id="mrLoadPct">%0</div></div>' +
    '        </div>' +
    '        <div class="mr-ticker" id="mrTicker"><span class="min" id="mrTickMin">—</span><span id="mrTickText">Maç henüz başlamadı.</span></div>' +
    '      </div>' +
    '      <aside class="mr-side">' +
    '        <div class="mr-panel-title">CANLI İSTATİSTİK</div>' +
    '        <div class="mr-livestats" id="mrLiveStats"></div>' +
    '        <div class="mr-chart-box">' +
    '          <div class="mr-chart-head"><span>MAÇ NABZI</span><b id="mrMomentumVal">%50</b></div>' +
    '          <svg class="mr-chart" id="mrMomentumChart" viewBox="0 0 100 32" preserveAspectRatio="none"></svg>' +
    '        </div>' +
    '        <div class="mr-chart-box">' +
    '          <div class="mr-chart-head"><span>xG YARIŞI</span><b id="mrXgVal">0.00 · 0.00</b></div>' +
    '          <svg class="mr-chart" id="mrXgChart" viewBox="0 0 100 32" preserveAspectRatio="none"></svg>' +
    '        </div>' +
    '        <div class="mr-eventlist" id="mrSideEvents"></div>' +
    '      </aside>' +
    '    </div>' +
    '    <div class="mr-bottom">' +
    '      <div class="mr-strip-title">SON 5 MAÇ · YORGUNLUK · MUTLULUK</div>' +
    '      <div class="mr-strip" id="mrStrip"></div>' +
    '    </div>' +
    '  </div>' +
    '</section>' +
    '<div id="mrSimMenu" class="mr-sim-menu" aria-hidden="true">' +
    '  <div class="mr-sim-backdrop" data-sim-close="1"></div>' +
    '  <div class="mr-sim-panel">' +
    '    <div class="mr-sim-head"><span class="mr-sim-title" id="mrSimTitle">MAÇI SİMÜLE ET</span><button type="button" class="mr-sim-close" id="mrSimClose" aria-label="Kapat">×</button></div>' +
    '    <p class="mr-sim-sub" id="mrSimSub"></p>' +
    '    <div class="mr-sim-opts" id="mrSimOpts"></div>' +
    '  </div>' +
    '</div>';

  var RES_MARKUP =
    '<section id="matchResultScreen" class="screen setup-screen mp-screen">' +
    '  <header class="sub-header">' +
    '    <h2 class="sub-title">MAÇ SONUCU</h2>' +
    '    <button id="mresContinue" class="mr-continue-top">DEVAM</button>' +
    '  </header>' +
    '  <div class="mr-shell" id="mresWrap"></div>' +
    '</section>';

  function injectOnce() {
    if (document.getElementById("matchRunScreen")) return;
    var style = document.createElement("style");
    style.id = "macMotoruStyle";
    style.textContent = MR_CSS;
    document.head.appendChild(style);
    var host = document.createElement("div");
    host.innerHTML = MR_MARKUP + RES_MARKUP;
    var canvas = (window.UI && window.UI.canvas ? window.UI.canvas() : document.body);
    while (host.firstChild) canvas.appendChild(host.firstChild);
    bindRunScreen();
  }
  /* ============================================================
     4) OTURUM AÇMA (mpGoBtn → MAÇA GİT)
     ============================================================ */
  function openFromPreview() {
    var mt = B.currentPreviewMatch();
    if (!mt || !mt.m) { B.showToast("Maç verisi bulunamadı."); return; }
    var idx = mt.idx;
    if (playedCache[idx] && playedCache[idx].phase !== "pre") {
      live = playedCache[idx];
      live.leftScreen = false;
      if (live.phase === "result" || live.phase === "ended") { renderResult(live); return; }
      enterRunScreen();
      return;
    }
    /* Maç öncesi oturum bayat olabilir: kondisyon/taktik/kadro değişmişse
       eski sheet'leri tekrar kullanma; yeniden kur. AMA kullanıcının bu maç
       için tahtada yaptığı geçici düzenleme (kadro/talimat) korunur — yoksa
       "SİMÜLE ET" düğmesine basınca hazırlık siliniyordu. */
    var prevPre = playedCache[idx] || null;
    var carryTac = prevPre && (prevPre.liveTactics || prevPre.prePlanEdited)
      ? (prevPre.liveTactics || (prevPre.matchTeam && prevPre.matchTeam.tactics) || null)
      : null;
    if (playedCache[idx]) delete playedCache[idx];
    var m = mt.m;
    /* Yedek sayısı: hazırlık turnuvası maçında 15, ligde 10 (kullanıcı isteği). */
    var isPre = !!(m.turnuva && m.turnuva !== "ZK");
    var isZiraat = (m.turnuva === "ZK");
    var benchCap = isPre ? 15 : 10;
    var homeTeam = B.teamOfCode(m.ev), awayTeam = B.teamOfCode(m.dep);
    if (!homeTeam || !awayTeam) { B.showToast("Takım verisi eksik — maç açılamadı."); return; }
    var seed = matchSeed(m);
    var wx = B.previewWeather(m);
    var kind = engineKindFromPreview(wx);
    /* KENDİ takımımız hangi taraf? — ana Taktik Tahtası'nın kopyası ona uygulanır */
    var myIdx = B.isMyClub(homeTeam) ? 0 : (B.isMyClub(awayTeam) ? 1 : -1);
    var myTeam = myIdx === 0 ? homeTeam : (myIdx === 1 ? awayTeam : null);
    var matchTeam = myTeam ? (window.MACTAKTIK && window.MACTAKTIK.planForNewMatch
      ? window.MACTAKTIK.planForNewMatch(carryTac ? Object.assign({}, myTeam, { tactics: carryTac }) : myTeam)
      : myTeam) : null;
    var homeSheet = buildSheet(homeTeam, 0, false, awayTeam, benchCap, false);
    var awaySheet = buildSheet(awayTeam, 1, false, homeTeam, benchCap, false);
    if (!homeSheet || !awaySheet) return;
    var sheets = [homeSheet, awaySheet];
    if (myIdx >= 0 && matchTeam) {
      var mySheet = buildSheet(matchTeam, myIdx, true, myIdx === 0 ? awayTeam : homeTeam, benchCap, !isPre);
      if (!mySheet) return;
      sheets[myIdx] = mySheet;
    }
    live = {
      idx: idx, mt: mt, seed: seed, kind: kind, wx: wx,
      sheets: sheets, myIdx: myIdx, matchTeam: matchTeam,
      isPreseason: isPre,
      isZiraat: isZiraat,
      result: null, t: 0, speed: savedMatchSpeed(), paused: true, phase: "pre",
      halfDone: false, atHalf: false, forceSecond: false,
      autoSlow: true, summaryProfile: null, effSpeed: 10, injuryPtr: 0, injuryPause: false,
      leftScreen: false,
      liveTactics: carryTac, prePlanEdited: !!carryTac, liveTacEngine: null, synthSeq: 0, xgHistory: [], endedAt: 0
    };
    playedCache[idx] = live;
    enterRunScreen();
  }

  function replayGoalsFromCurrentSession() {
    if (!live || !live.result) return false;
    live.phase = "live";
    live.simOnlyGoals = true;
    live.goalPlayback = null;
    live.t = 0;
    live.paused = true;
    showScreenRun();
    startGoalOnlyPlayback();
    return true;
  }
  function simulateFromPreview(mode, tacticKey) {
    openFromPreview();
    if (!live || live.running) return false;
    if (live.phase === "result") {
      /* Daha önce tamamlanmış maç önbellekteyse "Sadece Goller" yine maç
         ekranını açsın ve gol kliplerini oynatsın (direkt sonuç ekranına atmasın). */
      if (mode === "goals") return replayGoalsFromCurrentSession();
      renderResult(live);
      return true;
    }
    if (live.phase === "pre") {
      live.simOnlyGoals = mode === "goals";
      live.simTacticKey = tacticKey || null;
      live.phase = "sim";
      $("mrPauseBtn").removeAttribute("disabled");
      $("mrSpeedBtn").removeAttribute("disabled");
      /* Motor parça parça çalışırken ekran başka bir yere kaymasın:
         maç ekranını hemen ve simülasyon bitince tekrar garanti et. */
      showScreenRun();
      beginSim(function () {
        live.phase = "live";
        /* Kullanıcı simülasyon sürerken maçtan çıktıysa ekranı geri açma;
           sonuç hazır, tekrar girişte doğrudan sonuç ekranı gelir. */
        if (live.leftScreen) { live.phase = "ended"; live.t = live.result.duration; return; }
        showScreenRun();
        if (mode === "goals") startGoalOnlyPlayback();
        else { live.t = live.result.duration; matchEnded(); }
      });
    } else if (live.phase === "live") {
      if (mode === "goals") return replayGoalsFromCurrentSession();
      if (tacticKey) applyLiveTacticChoice(tacticKey);
      live.goalPlayback = null;
      live.t = live.result.duration;
      matchEnded();
    } else if (live.phase === "ended") {
      if (mode === "goals") return replayGoalsFromCurrentSession();
      renderResult(live);
    }
    return true;
  }

  /* SADECE GOLLER — her golün 8 sn öncesine atlayıp 7 sn sonrasına kadar
     oynatır; böylece goller gerçekten izlenir, ardından sonuç ekranı gelir. */
  function goalTimesOf(r) {
    var out = [];
    (r.events || []).forEach(function (e) {
      if ((e.type === "goal" || e.type === "penaltyGoal") && typeof e.t === "number") out.push(e.t);
    });
    out.sort(function (a, b) { return a - b; });
    return out;
  }
  function jumpToGoalIndex(i) {
    if (!live || !live.result || !live.goalPlayback) return;
    var g = live.goalPlayback.times;
    if (i >= g.length) {
      live.goalPlayback = null;
      live.t = live.result.duration;
      matchEnded();
      return;
    }
    live.goalPlayback.idx = i;
    live.t = Math.max(0, g[i] - 8);
    live.goalPlayback.endAt = Math.min(live.result.duration, g[i] + 7);
    live.paused = false;
    if ($("mrPauseBtn")) $("mrPauseBtn").textContent = "II";
    if ($("mrTickText")) $("mrTickText").textContent = "Gol özeti " + (i + 1) + "/" + g.length + " — " + Math.round(g[i]) + ". dakika";
    evPointer = 0;
    live.injuryPtr = 0;
    live.injuryPause = false;
    renderSideEvents(live.t);
    updateLiveStats(live.t);
    updateCharts(live.t);
    renderTeamState(live.t);
    updateStrip(live.t);
  }
  /* Canlı taktik tahtası değişikliğini kalan maça yansıt.
   *
 *   DİKKAT: tahtanın taktik nesnesi motorunkiyle AYNI BİÇİMDE DEĞİLDİR.
   *   - Motor:  { attack, defLine, pressing, tempo, timeWasting, ... } (0-100)
   *   - Tahta:  { active, states: { bizde:{template,tplSettings,xi}, rakipte:{…} } }
   *             (1-5 seviyeli Türkçe anahtarlar: risk, sut, hat, baski, zaman…)
   *   Eski kod tahta nesnesini motor nesnesi sanıp attack/defLine okuduğu için
   *   hep 50 görüyordu → fark 0 → canlı tahta değişiklikleri hiç uygulanmıyordu.
   *   Buradan sonra önce motor biçimine çevrilir, sonra fark hesaplanır.
   */
  function boardEngineTactics(tacObj) {
    if (!tacObj) return null;
    var plan = null;
    if (window.TAKTIK_TAHTASI && typeof window.TAKTIK_TAHTASI.matchPlan === "function") {
      /* Tahtadan dönen taktik NESNESİyle plan çıkarılır: live.matchTeam.tactics
         hâlâ eski hâlini tutuyor, onu okusaydık değişiklik görünmezdi. */
      var probe = live.matchTeam ? Object.assign({}, live.matchTeam, { tactics: tacObj }) : { tactics: tacObj };
      try { plan = window.TAKTIK_TAHTASI.matchPlan(probe); } catch (err) { plan = null; }
    }
    var biz = plan && plan.bizde ? plan.bizde : null;
    var rak = plan && plan.rakipte ? plan.rakipte : null;
    if (!biz && !rak) {
      var st = tacObj.states || tacObj;
      biz = st.bizde || null;
      rak = st.rakipte || null;
      var valsOf = function (s) {
        if (!s) return null;
        if (s.vals) return s.vals;
        var ts = s.tplSettings && s.template ? s.tplSettings[s.template] : null;
        return ts || (typeof s.risk === "number" || typeof s.hat === "number" ? s : null);
      };
      biz = { vals: valsOf(biz), slots: null };
      rak = { vals: valsOf(rak), slots: null };
    }
    if (!biz.vals && !rak.vals) return null;
    var t = convertMainTactics(biz.vals, rak.vals, tac && tac.mentality);
    var slots = (biz.slots || (rak && rak.slots) || null);
    if (slots) t = formationShapeMods(slots, t);
    return t;
  }
  /* Talimat farkından "hücum niyeti" ve "savunma niyeti" sayısı çıkarılır.
     Niyetler kalan golleri iki yönde etkiler: eleme (koruma) + üretme (make).
     Rakip golü ASLA yükseltilmez → hücum etmenin savunma bedeli olmaz. */
  function liveIntentFromDeltas(d) {
    var atkIntent = (Number(d.attack) || 0) + (Number(d.tempo) || 0) * 0.35 + (Number(d.pressing) || 0) * 0.30 +
      (Number(d.shootFromDist) || 0) * 0.20 + (Number(d.crossing) || 0) * 0.15 + (Number(d.width) || 0) * 0.10 -
      (Number(d.timeWasting) || 0) * 0.50;
    var defIntent = (Number(d.attack) || 0) * -0.55 + (Number(d.defLine) || 0) * -0.60 +
      (Number(d.tempo) || 0) * -0.20 + (Number(d.pressing) || 0) * 0.15 + (Number(d.timeWasting) || 0) * 0.50;
    var mul = {};
    mul.ours = Math.max(0.40, Math.min(1, 1 + atkIntent * 0.010 - Math.max(0, defIntent) * 0.010));
    mul.make = Math.max(0, Math.min(0.55, atkIntent * 0.0075));
    mul.opp = Math.max(0.30, Math.min(1, 1 - Math.max(0, defIntent) * 0.012));
    return { mul: mul, atkIntent: atkIntent, defIntent: defIntent };
  }
  function applyLiveTacticsBoardChange(nw) {
    if (!live || !live.result || live.myIdx < 0 || !nw) return;
    var base = live.liveTacEngine || (live.sheets[live.myIdx] && live.sheets[live.myIdx].tactics) || {};
    var conv = boardEngineTactics(nw);
    if (conv) {
      var d = {};
      ["attack", "tempo", "pressing", "defLine", "width", "playmaking", "shootFromDist", "crossing",
        "aggression", "workRate", "offsideTrap", "timeWasting"].forEach(function (k) {
          d[k] = (Number(conv[k]) || 0) - (Number(base[k]) || 0);
        });
      var it = liveIntentFromDeltas(d);
      applyLiveTacticEffect(it.mul);
      if (live.sheets[live.myIdx]) {
        live.sheets[live.myIdx].tactics = conv;
        live.liveTacEngine = conv;
      }
    }
    live.liveTactics = nw;
  }

  function startGoalOnlyPlayback() {
    if (!live || !live.result) return;
    var times = goalTimesOf(live.result);
    if (!times.length) {
      live.simOnlyGoals = true;
      live.t = live.result.duration;
      matchEnded();
      return;
    }
    if ($("mrKick")) $("mrKick").classList.add("hidden");
    if ($("mrLoading")) $("mrLoading").classList.remove("on");
    live.goalPlayback = { times: times, idx: 0, endAt: 0 };
    jumpToGoalIndex(0);
  }

  var SIM_TACTICS = [
    { k: "defans", b: "DEFANSA YAT", d: "Hattı geri çek, riski azalt; skoru korumaya çalış." },
    { k: "atak", b: "ATAK YAP", d: "Topu ileri taşı, daha fazla şut ve baskı üret." },
    { k: "galibiyet", b: "GALİBİYETE OYNA", d: "Öne çık; dengeli ama cesur bir hücum planı." },
    { k: "beraberlik", b: "BERABERLİĞE OYNA", d: "Maçı dengede tut, savunma güvenliğini artır." },
    { k: "zaman", b: "ZAMAN HARCA", d: "Tempo düşür, topu tut, saati erit." },
    { k: "baski", b: "BASKIYI KIR", d: "Pasla oyun kur, rakip baskısını kırmaya çalış." }
  ];
  /* make = hücuma dönük talimatın "yeni gol üretme" şansı. Rakip katsayıları
     (opp) bilerek büyütülmez: hücumun bedeli savunma zayıflaması olmaz. */
  var LIVE_TACTIC_MUL = {
    defans: { ours: 0.56, opp: 0.34, make: 0 },
    atak: { ours: 1.62, opp: 1.28, make: 0.62 },
    galibiyet: { ours: 1.38, opp: 0.86, make: 0.40 },
    beraberlik: { ours: 0.74, opp: 0.42, make: 0 },
    zaman: { ours: 0.64, opp: 0.52, make: 0 },
    baski: { ours: 1.26, opp: 0.64, make: 0.22 }
  };
  var LIVE_SYNTH_GOAL_CAP = 2;
  var PRE_TACTIC_MODS = {
    defans: { attack: -22, defLine: -17, pressing: -14, tempo: -12, width: -5, timeWasting: 20, aggression: 8 },
    atak: { attack: 22, tempo: 14, pressing: 11, defLine: 9, width: 8, shootFromDist: 8, crossing: 10, timeWasting: -12 },
    galibiyet: { attack: 14, tempo: 7, pressing: 7, defLine: 5, timeWasting: -5 },
    beraberlik: { attack: -8, defLine: -8, pressing: -6, tempo: -6, timeWasting: 10 },
    zaman: { attack: -15, tempo: -13, pressing: -10, defLine: -10, timeWasting: 26 },
    baski: { attack: 9, tempo: 6, pressing: 7, playmaking: 12, width: 8, timeWasting: -3 }
  };
  function clampTacValue(v) { return Math.max(20, Math.min(90, Math.round(v))); }
  function applyTacticPresetToSheet(sheet, key) {
    if (!sheet || !sheet.tactics || !PRE_TACTIC_MODS[key]) return;
    var mods = PRE_TACTIC_MODS[key];
    Object.keys(mods).forEach(function (k) {
      sheet.tactics[k] = clampTacValue((Number(sheet.tactics[k]) || 50) + mods[k]);
    });
  }
  /* Canlı maçta motor sonucu önceden hesaplandığı için kalan golleri seçilen
     taktiğin karakterine göre eleme/ağırlıklandırma uygularız. Skor, mevcut
     dakika + kalan gollerden yeniden kurulur; böylece seçim sonucu değiştirir.
     Elenen gol GOLÜCÜ/ASİST/oy derecesi kayıtlarından da silinir; hücum
     talimatı ise ayrıca yeni gol üretebilir (yalnız bizim tarafımız için). */
  function resPlayers(r, ti) {
    var t = (r.teams && r.teams[ti]) || {};
    return [].concat(t.players || [], t.bench || []);
  }
  function resXI(r, ti) {
    var t = (r.teams && r.teams[ti]) || {};
    return t.players || [];
  }
  function findResPlayer(r, ti, name) {
    if (!name) return null;
    var all = resPlayers(r, ti);
    for (var i = 0; i < all.length; i++) if (all[i] && all[i].name === name) return all[i];
    return null;
  }
  function oppGkOf(r, ti) {
    var opp = ti === 0 ? 1 : 0;
    var xi = resXI(r, opp);
    for (var i = 0; i < xi.length; i++) if (xi[i] && xi[i].isGK) return xi[i];
    var all = resPlayers(r, opp);
    for (var j = 0; j < all.length; j++) if (all[j] && all[j].isGK && all[j].subbedOnAt != null) return all[j];
    return null;
  }
  function bumpResRating(p, d) {
    if (!p || !d) return;
    var v = (Number(p.rating) || 6.6) + d;
    p.rating = Math.round(Math.max(4, Math.min(10, v)) * 10) / 10;
  }
  function fillTpl(arr, map) {
    if (!arr || !arr.length) return null;
    var s = String(arr[Math.floor(Math.random() * arr.length)]);
    Object.keys(map).forEach(function (k) { s = s.split("{" + k + "}").join(map[k]); });
    return s;
  }
  function goalTextOf(r, e) {
    var sc = (e.score || [0, 0])[0] + "-" + (e.score || [0, 0])[1];
    var T = MM && MM.TXT ? MM.TXT : null;
    if (!T) return e.text || "";
    var team = (r.teams[e.team] || {}).name || "";
    var s = e.type === "penaltyGoal"
      ? fillTpl(T.goalPen, { p: e.playerName, score: sc })
      : (e.meta && e.meta.header)
        ? fillTpl(T.goalHeader, { p: e.playerName, score: sc })
        : fillTpl(T.goal, { p: e.playerName, score: sc, team: team });
    return s || e.text || "";
  }
  /* dir = -1 → gol silinir (şut kurtarışa döner), dir = +1 → gol eklenir */
  function shiftGoalRecord(r, e, dir) {
    var ti = e.team, opp = ti === 0 ? 1 : 0;
    var scorer = findResPlayer(r, ti, e.playerName);
    var assister = e.meta && e.meta.assist ? findResPlayer(r, ti, e.playerName2) : null;
    if (scorer) {
      scorer.goals = Math.max(0, (Number(scorer.goals) || 0) + dir);
      /* şut geri alınmaz: elenen gol kurtarışa döndüğü için isabetli şut yine atılmıştır */
      if (dir > 0) scorer.shots = (Number(scorer.shots) || 0) + 1;
      bumpResRating(scorer, dir * 1);
    }
    if (assister && assister !== scorer) {
      assister.assists = Math.max(0, (Number(assister.assists) || 0) + dir);
      assister.keyPasses = Math.max(0, (Number(assister.keyPasses) || 0) + dir);
      bumpResRating(assister, dir * 0.6);
    }
    var mates = resXI(r, ti);
    for (var i = 0; i < mates.length; i++) {
      if (mates[i] === scorer || mates[i] === assister) continue;
      bumpResRating(mates[i], dir * 0.05);
    }
    var gk = oppGkOf(r, ti);
    if (gk) {
      bumpResRating(gk, -dir * 0.25);
      if (dir < 0) gk.saves = (Number(gk.saves) || 0) + 1;
    }
    var foes = resXI(r, opp);
    for (var f = 0; f < foes.length; f++) {
      if (foes[f] === gk || (foes[f] && foes[f].isGK)) continue;
      bumpResRating(foes[f], -dir * 0.1);
    }
    var st = (r.stats && r.stats[ti]) || null, so = (r.stats && r.stats[opp]) || null;
    if (dir > 0 && st) {
      st.shots = (Number(st.shots) || 0) + 1;
      st.onTarget = (Number(st.onTarget) || 0) + 1;
    }
    if (dir > 0 && st && typeof st.xg === "number") st.xg = Math.round((st.xg + 0.35) * 100) / 100;
    /* xg'si 0.28 üstü üretilen her şut motor kurallarıyla "büyük fırsat" sayılır */
    if (dir > 0 && st && typeof st.bigChances === "number") st.bigChances = (Number(st.bigChances) || 0) + 1;
    if (dir < 0 && so) so.saves = (Number(so.saves) || 0) + 1;
    /* görsel iz: gol çizgisi de kayıttan çıkmalı / girmeli */
    if (r.actions) {
      if (dir < 0) {
        for (var a = r.actions.length - 1; a >= 0; a--) {
          var ac = r.actions[a];
          if (ac && ac.kind === "goal" && ac.team === ti && Math.abs((Number(ac.t) || 0) - (Number(e.t) || 0)) < 0.6) { r.actions.splice(a, 1); break; }
        }
      } else {
        r.actions.push({ t: e.t, kind: "goal", team: ti, x: ti === 0 ? 103 : 2, y: 34 });
      }
    }
  }
  /* Elenen gol akıştan silinmez, kurtarışa dönüştürülür: şut yine kaleyi
     bulduğu için isabet sayıları doğru kalır, gol sayılmaz. */
  function dropGoalRecord(r, e) {
    shiftGoalRecord(r, e, -1);
    var gk = oppGkOf(r, e.team);
    var gkName = gk ? gk.name : "Kaleci";
    if (e.meta) e.meta.assist = false;
    var T = MM && MM.TXT ? MM.TXT : null;
    var s = null;
    /* MOTOR KONVANSİYONU: shotSaved olayı KALECİNİN takımıyla, penaltySaved
       vuranın takımıyla yayımlanır; playerName2 her ikisinde kalecidir.
       statsAt bu ayrımı yaptığı için yanlış takım = yanlış şut/kurtarış hanesi. */
    if (e.type === "penaltyGoal") {
      e.type = "penaltySaved";
      e.playerName2 = gkName;
      e.importance = 90;
      s = T ? fillTpl(T.penSaved, { gk: gkName, p: e.playerName }) : null;
    } else {
      e.type = "shotSaved";
      e.playerName2 = gkName;
      e.importance = (e.meta && Number(e.meta.xg) >= 0.28) ? 60 : 45;
      e.team = e.team === 0 ? 1 : 0;
      s = T ? fillTpl(T.shotSaved, { gk: gkName, p: e.playerName }) : null;
    }
    if (s) e.text = s;
  }
  /* Kalan dakikalarda bizim taraf için yeni gol fırsatı üretir. */
  function addLiveGoal(r, tCur) {
    var ti = live.myIdx;
    if (ti < 0 || !r.teams || !r.teams[ti]) return null;
    var span = (Number(r.duration) || 5760) - tCur;
    if (span <= 20) return null;
    var t = Math.min(r.duration - 5, tCur + span * (0.15 + Math.random() * 0.8));
    var cands = resXI(r, ti).filter(function (p) { return p && !p.isGK; });
    if (!cands.length) {
      cands = resPlayers(r, ti).filter(function (p) { return p && !p.isGK && p.subbedOnAt != null; });
    }
    if (!cands.length) return null;
    function weightOf(p) {
      var role = String(p.role || "");
      var w = 0.6 + (Number(p.overall) || 60) / 100;
      if (/ST|^FW|K\.Forvet/.test(role)) w *= 2.8;
      else if (/^W|^AM|Forvet/.test(role)) w *= 2.0;
      else if (/CM|DM|WB/.test(role)) w *= 0.9;
      else if (/CB|^DF/.test(role)) w *= 0.45;
      return w * (1 + 0.35 * (Number(p.goals) || 0));
    }
    function pickWeighted(list, exclude) {
      var total = 0;
      for (var i = 0; i < list.length; i++) {
        if (list[i] === exclude) continue;
        total += weightOf(list[i]);
      }
      if (total <= 0) return null;
      var roll = Math.random() * total;
      for (var j = 0; j < list.length; j++) {
        if (list[j] === exclude) continue;
        roll -= weightOf(list[j]);
        if (roll <= 0) return list[j];
      }
      return null;
    }
    var scorer = pickWeighted(cands, null);
    if (!scorer) return null;
    var assister = Math.random() < 0.55 ? pickWeighted(cands, scorer) : null;
    var fhe = Number(r.firstHalfEnd) || 2700;
    var e = {
      id: 900000 + (live.synthSeq = (live.synthSeq || 0) + 1), t: t, half: t <= fhe ? 1 : 2,
      minuteLabel: MM && MM.minuteLabelAt ? MM.minuteLabelAt(fhe, t) : Math.round(t / 60) + "'",
      type: "goal", team: ti,
      playerName: scorer.name, playerName2: assister ? assister.name : "",
      x: ti === 0 ? 103 : 2, y: 34, score: [0, 0], importance: 100,
      text: "", meta: { xg: 0.35, assist: !!assister, header: Math.random() < 0.18, distance: Math.round(6 + Math.random() * 16), synth: true }
    };
    shiftGoalRecord(r, e, 1);
    return e;
  }
  function applyLiveTacticEffect(mul, key) {
    if (!live || !live.result || live.myIdx < 0 || !mul) return;
    var r = live.result;
    var tCur = Math.max(0, live.t || 0);
    /* 1) kalan goller: elenen, golcü/asist/oy derecesi/çizim izinden de silinir */
    var kept = [];
    for (var i = 0; i < r.events.length; i++) {
      var e = r.events[i];
      var et = typeof e.t === "number" ? e.t : 0;
      if (et > tCur && (e.type === "goal" || e.type === "penaltyGoal") && (e.team === 0 || e.team === 1)) {
        var keepP = e.team === live.myIdx ? mul.ours : Math.min(1, mul.opp);
        if (Math.random() < keepP) { kept.push(e); continue; }
        dropGoalRecord(r, e);
        kept.push(e);
        continue;
      }
      kept.push(e);
    }
    /* 2) hücum talimatı: kalan süre oranında YENİ gol — yalnız bizim taraf.
       Rakip gol şansı yükseltilmez, dolayısıyla savunma bedeli eklenmez. */
    var fhe = Number(r.firstHalfEnd) || 2700;
    var dur = Number(r.duration) || (fhe * 2 + 360);
    var remFrac = dur > 0 ? Math.max(0, (dur - tCur) / dur) : 0;
    var synthLeft = LIVE_SYNTH_GOAL_CAP;
    for (var s = 0; s < kept.length; s++) if (kept[s].meta && kept[s].meta.synth) synthLeft--;
    for (var mk = 0; mk < synthLeft; mk++) {
      if (!mul.make || remFrac <= 0.08) break;
      if (Math.random() >= mul.make * remFrac) break;
      var ne = addLiveGoal(r, tCur);
      if (!ne) break;
      kept.push(ne);
    }
    kept.sort(function (a, b) { return (Number(a.t) || 0) - (Number(b.t) || 0); });
    /* 3) skor ve metinler olay sırasından yeniden kurulur */
    var sc = [0, 0];
    for (var k = 0; k < kept.length; k++) {
      var ke = kept[k];
      if ((ke.type === "goal" || ke.type === "penaltyGoal") && (ke.team === 0 || ke.team === 1)) sc[ke.team]++;
      /* motor her olayı o anki skorla yayar; elenen/eklenen golden sonra
         tüm akışın skor fotoğrafı yeniden kurulur */
      if (ke.score && ke.score.length === 2) {
        var prev = ke.score;
        ke.score = [sc[0], sc[1]];
        if ((ke.type === "goal" || ke.type === "penaltyGoal") &&
            (prev[0] !== ke.score[0] || prev[1] !== ke.score[1])) ke.text = goalTextOf(r, ke);
      }
    }
    r.events = kept;
    r.score = [sc[0], sc[1]];
    if (r.stats && r.stats[0] && r.stats[1]) {
      r.stats[0].goals = r.score[0];
      r.stats[1].goals = r.score[1];
    }
    if (key) live.simTacticKey = key;
  }
  function applyLiveTacticChoice(key) {
    if (!LIVE_TACTIC_MUL[key]) return;
    applyLiveTacticEffect(Object.assign({}, LIVE_TACTIC_MUL[key]), key);
  }
  function simPreOptions() {
    return '<button type="button" class="mr-sim-opt goals" data-sim="goals"><b>SADECE GOLLER</b><span>Maçı hızlıca oynat; yalnız gol olaylarını göster.</span></button>' +
      '<button type="button" class="mr-sim-opt full" data-sim="full"><b>TAM SİMÜLE</b><span>Tüm maçı simüle et; önce taktiğini seç.</span></button>';
  }
  function simTacticOptions() {
    return SIM_TACTICS.map(function (t) {
      return '<button type="button" class="mr-sim-opt tactic" data-sim="tactic" data-tactic="' + t.k + '"><b>' + t.b + '</b><span>' + t.d + '</span></button>';
    }).join("");
  }
  var simMenuTacticMode = "live";
  function renderSimTactics(mode) {
    simMenuTacticMode = mode;
    $("mrSimTitle").textContent = mode === "live" ? "MAÇIN GERİ KALANINI SİMÜLE ET" : "TAM SİMÜLE · TAKTİK SEÇ";
    $("mrSimSub").textContent = mode === "live"
      ? "Kalan dakikalar için taktik seç — sonuç bu seçime göre şekillenir."
      : "Maçın tamamı seçtiğin taktikle simüle edilecek.";
    $("mrSimOpts").className = "mr-sim-opts mr-sim-tacts";
    $("mrSimOpts").innerHTML = simTacticOptions();
  }
  function openSimMenu(context) {
    injectOnce();
    var menu = $("mrSimMenu");
    if (!menu) return;
    if (context === "live") {
      renderSimTactics("live");
    } else {
      $("mrSimTitle").textContent = "MAÇI SİMÜLE ET";
      $("mrSimSub").textContent = "Maçın nasıl oynanacağını seç.";
      $("mrSimOpts").className = "mr-sim-opts";
      $("mrSimOpts").innerHTML = simPreOptions();
    }
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    simMenuTacticMode = context === "live" ? "live" : "preFull";
  }
  function closeSimMenu() {
    var menu = $("mrSimMenu");
    if (!menu) return;
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
  }

  function hexToRgb(hex) {
    var h = String(hex || "").replace("#", "").trim();
    if (h.length === 3) h = h[0]+h[0]+h[1]+h[1]+h[2]+h[2];
    if (h.length !== 6) return [51, 65, 85];
    return [parseInt(h.slice(0,2),16)||0, parseInt(h.slice(2,4),16)||0, parseInt(h.slice(4,6),16)||0];
  }
  function kitColorDist(a, b) {
    var r1 = hexToRgb(a), r2 = hexToRgb(b);
    return Math.sqrt(Math.pow(r1[0]-r2[0],2)*2 + Math.pow(r1[1]-r2[1],2)*4 + Math.pow(r1[2]-r2[2],2)*3);
  }
  function kitTextFor(bg) {
    var c = hexToRgb(bg);
    return (c[0]*0.299 + c[1]*0.587 + c[2]*0.114) > 155 ? "#0f172a" : "#ffffff";
  }
  function resolveMatchKitColors(s0, s1) {
    var c0 = (s0 && s0.colors) || { primary: "#dc2626", secondary: "#ffffff", text: "#ffffff" };
    var c1 = (s1 && s1.colors) || { primary: "#2563eb", secondary: "#f8fafc", text: "#ffffff" };
    var homeFill = c0.primary || "#dc2626";
    var homeStroke = c0.secondary || kitTextFor(homeFill);
    var homeText = c0.text || kitTextFor(homeFill);

    var candidates = [c1.primary, c1.secondary, "#f8fafc", "#111827", "#2563eb", "#facc15", "#ef4444", "#10b981", "#f97316"];
    var awayFill = c1.secondary || "#f8fafc";
    for (var i = 0; i < candidates.length; i++) {
      if (candidates[i] && kitColorDist(homeFill, candidates[i]) >= 210) {
        awayFill = candidates[i];
        break;
      }
    }
    var awayText = kitTextFor(awayFill);
    var awayStroke = (c1.primary && kitColorDist(awayFill, c1.primary) >= 130) ? c1.primary : awayText;
    return [
      { fill: homeFill, stroke: homeStroke, text: homeText },
      { fill: awayFill, stroke: awayStroke, text: awayText }
    ];
  }
  function syncScoreboardKitsAndReds(t) {
    if (!live || !live.sheets) return;
    var kits = live.resolvedKits || resolveMatchKitColors(live.sheets[0], live.sheets[1]);
    live.resolvedKits = kits;
    var hk = $("mrHomeKit"), ak = $("mrAwayKit");
    if (hk) { hk.style.background = kits[0].fill; hk.style.borderColor = kits[0].stroke; }
    if (ak) { ak.style.background = kits[1].fill; ak.style.borderColor = kits[1].stroke; }
    var r0 = 0, r1 = 0;
    var evs = live.result && live.result.events ? live.result.events : [];
    for (var i = 0; i < evs.length; i++) {
      if (evs[i].t > t) break;
      if (evs[i].type === "redCard") {
        if (evs[i].team === 0) r0++;
        else if (evs[i].team === 1) r1++;
      }
    }
    var hr = $("mrHomeReds"), ar = $("mrAwayReds");
    if (hr) hr.innerHTML = r0 > 0 ? new Array(r0 + 1).join('<i class="mr-rc-ic" title="Kırmızı Kart"></i>') : "";
    if (ar) ar.innerHTML = r1 > 0 ? new Array(r1 + 1).join('<i class="mr-rc-ic" title="Kırmızı Kart"></i>') : "";
  }

  function enterRunScreen() {
    injectOnce();
    live.leftScreen = false;
    if (live.result && !live.summaryProfile) live.summaryProfile = MM.buildSummaryProfile(live.result, 44);
    autoSlowBtnSync();
    /* hız butonu hatırlanan hızı göstersin (hız hafızası) */
    $("mrSpeedBtn").textContent = live.speed + "x";
    var s = live.sheets;
    var mm = live.mt.m || {};
    var isCup = !!mm.turnuva;
    var ligName = (window.FIKSTUR_DATA && window.FIKSTUR_DATA.ligler && window.FIKSTUR_DATA.ligler[mm.lig]) ||
      (mm.lig === "SA" ? "Serie A" : mm.lig === "1L" ? "TFF 1. Lig" : mm.lig === "2L" ? "TFF 2. Lig" : "Trendyol Süper Lig");
    $("mrTitle").textContent = isCup
      ? ((mm.kupaAdi || "HAZIRLIK KUPASI") + " · " + (mm.tur || "?") + ". MAÇ GÜNÜ")
      : ((mm.h || "?") + ". HAFTA");
    $("mrPill").textContent = isCup
      ? ((mm.kupaAdi || "Hazırlık Kupası") + " · " + (mm.tur || "?") + ". Maç Günü")
      : (ligName + " · " + mm.tarih);
    $("mrHomeName").textContent = s[0].name;
    $("mrAwayName").textContent = s[1].name;
    live.resolvedKits = resolveMatchKitColors(s[0], s[1]);
    syncScoreboardKitsAndReds(live.phase === "pre" ? 0 : live.t);
    [["mrHomeLogo", s[0]], ["mrAwayLogo", s[1]]].forEach(function (pair) {
      var img = $(pair[0]);
      if (!img) return;
      img.src = pair[1].logoPath;
      img.setAttribute("data-fallback", pair[1].logoFallback || "");
      img.setAttribute("data-logo-fallback", "1");
      img.setAttribute("data-logo-initials", String(pair[1].logoName || "?").slice(0, 3).toUpperCase());
    });
    $("mrWx").innerHTML = B.wxIconHtml(live.wx) + "<span>" + B.wxKindLabel(live.kind) + " · " + (live.wx ? live.wx.temp + "°C" : "") + "</span>";
    $("mrScore").textContent = "0 - 0";
    $("mrMinute").textContent = "1'";
    $("mrPhase").style.display = "none";
    hideVarBanner();
    live.varPlayback = null;
    $("mrTickMin").textContent = "—";
    $("mrTickText").textContent = live.phase === "pre" ? "Maç henüz başlamadı." : "…";
    renderSideSummary();
    renderTeamState(live.phase === "pre" ? 0 : live.t);
    renderSideEvents(0);
    /* SAKAT UYARISI — kullanıcı: "yedeğimizde oynayamayacak derecede sakat
       varsa (büyük sakatlık ve iyileşmemiş) maça giremeyelim uyarı versin".
       Sakat oyuncular yedek listesinden de çıkarıldı (benchOf); yönetici
       maç ekranı açılırken sakat kadro üyeleri hakkında bilgilendirilir. */
    if (live.myIdx >= 0 && live.matchTeam) {
      var injOut = (live.matchTeam.players || []).filter(function (ip) {
        return ip && ip.injury && typeof ip.injury.daysLeft === "number" && ip.injury.daysLeft > 0 && ip.injury.playable === false;
      }).map(function (ip) { return ip.name + " (" + ip.injury.label + ")"; });
      if (injOut.length) B.showToast("Kadro notu: " + injOut.join(", ") + " sakatlık nedeniyle bu maçta dinlendiriliyor.");
    }
    if (live.phase === "pre") {
      $("mrLiveStats").innerHTML = '<div class="mr-live-empty">Maç başlayınca canlı istatistikler burada dolar.</div>';
    }
    renderStrip(live);
    var kick = $("mrKick");
    if (live.phase === "pre") {
      kick.classList.remove("hidden");
      $("mrKickBtn").textContent = "MAÇI BAŞLAT";
      $("mrPauseBtn").setAttribute("disabled", "1");
      $("mrSpeedBtn").setAttribute("disabled", "1");
      drawIdle(s);
    } else {
      kick.classList.add("hidden");
      $("mrPauseBtn").removeAttribute("disabled");
      $("mrSpeedBtn").removeAttribute("disabled");
    }
    $("mrLoading").classList.remove("on");
    showScreenRun();
  }

  function showScreenRun() {
    if (!live || live.leftScreen) return;
    B.showScreen("matchRunScreen");
    startLoop();
    setTimeout(function () {
      resizeCanvas();
      if (live && live.phase === "pre") drawIdle(live.sheets);
    }, 60);
  }

  /* ============================================================
     5) MOTOR ÇALIŞTIRMA — parça parça (arayüz donmaz, mobil dostu)
     ============================================================ */
  function beginSim(onDone) {
    if (live.running) return;
    /* Maç öncesi taktik değişikliği varsa motor başlamadan son kez uygula */
    if (live.myIdx >= 0 && !live.result) buildSheetMineAgain();
    /* Önizlemede "tam simüle" için seçilen taktik, motor başlamadan uygulanır. */
    if (live.myIdx >= 0 && live.simTacticKey && !live.result) applyTacticPresetToSheet(live.sheets[live.myIdx], live.simTacticKey);
    if (live.myIdx >= 0 && !live.result && window.OTORITE && window.OTORITE.maybeDisobeyTactics) {
      var disob = window.OTORITE.maybeDisobeyTactics(live.sheets[live.myIdx]);
      if (disob && disob.disobeyed) {
        B.showToast("Otorite / Lisans Uyarısı: Bazı oyuncular taktiğini dinlemiyor — sahaya kendi bildikleri gibi çıktılar!");
      }
    }
    function sheetOk(s) {
      return !!(s && Array.isArray(s.players) && s.players.length === 11 &&
        s.players.every(function (p) { return !!(p && p.stats && p.overall); }) &&
        s.players.filter(function (p) { return !!p.isGK; }).length === 1);
    }
    if (!sheetOk(live.sheets[0]) || !sheetOk(live.sheets[1])) {
      B.showToast("Maç için 11 oyuncu ve 1 kaleci gerekli — kadroyu tamamla.");
      return;
    }
    live.running = true;
    var eng = new MM.MatchEngine(live.seed, live.sheets[0], live.sheets[1], live.kind);
    live.engine = eng;
    var loadEl = $("mrLoading"), fillEl = $("mrLoadFill"), pctEl = $("mrLoadPct");
    loadEl.classList.add("on");
    $("mrKick").classList.add("hidden");
    (function chunk() {
      if (!live) { return; }
      var n = 0;
      while (!eng.finished && n < 2600) { eng.step(); n++; }
      var pr = Math.min(0.99, eng.clock / 5760);
      fillEl.style.width = (pr * 100).toFixed(1) + "%";
      pctEl.textContent = "%" + Math.round(pr * 100);
      if (!eng.finished) { setTimeout(chunk, 0); return; }
      eng.stats[0].possessionTicks = eng.possessionTicks[0];
      eng.stats[1].possessionTicks = eng.possessionTicks[1];
      MM.computeRatings(eng.teams, eng.score);
      var result = {
        seed: live.seed,
        teams: eng.teams,
        score: [eng.score[0], eng.score[1]],
        frames: Float32Array.from(eng.frames),
        vitals: Float32Array.from(eng.vitals),
        weather: eng.weather,
        frameCount: Math.floor(eng.frames.length / 47),
        frameDt: 0.5,
        duration: eng.clock,
        firstHalfEnd: eng.firstHalfEnd,
        events: eng.events,
        actions: eng.actions,
        stats: eng.stats,
        possessionTimeline: eng.possessionTimeline,
        kickoffTeam: eng.kickoffTeam
      };
      /* Ziraat Türkiye Kupası: tek maçta veya 2. ayak toplamında beraberlik varsa uzatma (+1 değişiklik) & penaltı */
      try {
        var mObj = live.mt && live.mt.m;
        var Z = window.ZIRAAT_KUPASI;
        if (mObj && mObj.turnuva === "ZK" && Z && Z.extraTimeSubAllowed && Z.extraTimeSubAllowed(mObj)) {
          var needEt = false;
          if (!mObj.ikiAyak) {
            needEt = (result.score[0] === result.score[1]);
          } else if (Number(mObj.ayak) === 2 && Z.tieAggregateForMatch) {
            var tsEt = Z.tieAggregateForMatch(mObj);
            if (tsEt && tsEt.leg1 && tsEt.leg1.skor) {
              var aggEv = Number(tsEt.leg1.skor[1]) + result.score[0];
              var aggDep = Number(tsEt.leg1.skor[0]) + result.score[1];
              needEt = (aggEv === aggDep);
            }
          }
          if (needEt) {
            result.extraTime = true;
            result.et90Score = [result.score[0], result.score[1]];
            var etH = ((live.seed >>> 0) % 1000) / 1000;
            if (etH < 0.34) {
              result.score[0] += 1;
              var p0 = (result.teams[0].players && result.teams[0].players[9]) || (result.teams[0].players && result.teams[0].players[0]);
              result.events.push({ type: "goal", team: 0, t: result.duration, minuteLabel: "105'", playerName: p0 ? p0.name : "Forvet", text: "Uzatmalarda gol!" });
            } else if (etH < 0.66) {
              result.score[1] += 1;
              var p1 = (result.teams[1].players && result.teams[1].players[9]) || (result.teams[1].players && result.teams[1].players[0]);
              result.events.push({ type: "goal", team: 1, t: result.duration, minuteLabel: "112'", playerName: p1 ? p1.name : "Forvet", text: "Uzatmalarda gol!" });
            } else {
              var pa = 3 + ((live.seed >>> 3) % 3);
              var pb = 3 + ((live.seed >>> 6) % 3);
              if (pa === pb) pa += 1;
              result.pen = [pa, pb];
              result.penWinner = pa > pb ? mObj.ev : mObj.dep;
            }
          }
        }
      } catch (eEt) {}
      live.result = result;
      live.summaryProfile = MM.buildSummaryProfile(result, 44);
      live.running = false;
      loadEl.classList.remove("on");
      fillEl.style.width = "0%";
      if (onDone) onDone(result);
    })();
  }

  /* ============================================================
     6) CANVAS — saha + oyuncular + top + efektler
     ============================================================ */
  var cv = null, ctx = null, pitchCv = null, lastCw = 0;
  function resizeCanvas() {
    cv = $("matchCanvas");
    if (!cv) return;
    ctx = cv.getContext("2d");
    var wrap = cv.parentElement;
    var availW = (wrap && wrap.clientWidth) || cv.clientWidth || 760;
    var availH = (wrap && wrap.clientHeight) || 420;
    if (!availW || !availH) return;
    /* SAHA ORANI KİLİTLİ: 105×68 — genişlik/yükseklik bağımsız ölçeklenmez */
    var w = Math.min(availW, availH * 105 / 68);
    var h = w * 68 / 105;
    w = Math.round(w); h = Math.round(h);
    if (w < 80 || h < 50) return;
    lastCw = w;
    /* Kök zoom k: tuval CSS px'i k ile büyür; backing store da k ile
       büyütülmezse maç sahası bulanıklaşır. */
    var kz = window.UI && window.UI.k ? window.UI.k() : 1;
    if (!(kz > 0)) kz = 1;
    /* 4K/5K'da backing store'u sınırsız büyütme: k*k dpr çarpımı 3'ü geçmesin
       (yoksa 7600×4900 tuvaller belleği ve çizimi kilitler). */
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var storeScale = Math.min(3, dpr * Math.min(2, kz));
    cv.width = Math.round(w * storeScale);
    cv.height = Math.round(h * storeScale);
    cv.style.width = w + "px";
    cv.style.height = h + "px";
    buildPitch(cv.width, cv.height);
  }

  function buildPitch(W, H) {
    pitchCv = document.createElement("canvas");
    pitchCv.width = W; pitchCv.height = H;
    var c = pitchCv.getContext("2d");
    /* çim şeritleri */
    var stripes = 10;
    for (var i = 0; i < stripes; i++) {
      c.fillStyle = i % 2 ? "#12652f" : "#0f5a29";
      c.fillRect(W * i / stripes, 0, W / stripes + 1, H);
    }
    c.strokeStyle = "rgba(255,255,255,.75)";
    c.lineWidth = Math.max(1.5, W * 0.0022);
    /* dış çizgi */
    c.strokeRect(W * 0.02, H * 0.05, W * 0.96, H * 0.90);
    /* orta çizgi + daire */
    c.beginPath(); c.moveTo(W / 2, H * 0.05); c.lineTo(W / 2, H * 0.95); c.stroke();
    c.beginPath(); c.arc(W / 2, H / 2, H * 0.14, 0, Math.PI * 2); c.stroke();
    c.beginPath(); c.arc(W / 2, H / 2, Math.max(2, W * 0.0035), 0, Math.PI * 2); c.fillStyle = "rgba(255,255,255,.85)"; c.fill();
    /* ceza sahaları + kaleleri */
    [[W * 0.02, 1], [W * 0.98, -1]].forEach(function (side) {
      var x0 = side[0], dir = side[1];
      c.strokeRect(Math.min(x0, x0 + dir * W * 0.165), H * 0.22, W * 0.165, H * 0.56);
      c.strokeRect(Math.min(x0, x0 + dir * W * 0.055), H * 0.36, W * 0.055, H * 0.28);
      c.beginPath(); c.arc(x0 + dir * W * 0.11, H / 2, Math.max(2, W * 0.0032), 0, Math.PI * 2); c.fill();
      /* kale — direkler + arka çerçeve + YAN AĞLAR (kullanıcı: "yan kale ağı yok";
         ağ yokken çizgi arkasından geçen top gol gibi görünüyordu) */
      c.save();
      var gd = W * 0.017;                       /* ağ derinliği ≈ 2 m */
      var gy0 = H / 2 - H * 0.075, gy1 = H / 2 + H * 0.075;
      var gx0 = x0, gx1 = x0 - dir * gd;
      /* ağ dokusu: dikey + yatay ince çizgiler */
      c.strokeStyle = "rgba(255,255,255,.40)";
      c.lineWidth = Math.max(1, W * 0.0012);
      for (var ni = 1; ni < 6; ni++) {
        var nx = Math.min(gx0, gx1) + gd * ni / 6;
        c.beginPath(); c.moveTo(nx, gy0); c.lineTo(nx, gy1); c.stroke();
      }
      for (var nj = 1; nj < 8; nj++) {
        var ny = gy0 + (gy1 - gy0) * nj / 8;
        c.beginPath(); c.moveTo(gx0, ny); c.lineTo(gx1, ny); c.stroke();
      }
      /* çerçeve: iki direk + yan ağ kenarları + arka çizgi */
      c.strokeStyle = "#ffffff";
      c.lineWidth = Math.max(2, W * 0.0035);
      c.strokeRect(Math.min(gx0, gx1), gy0, gd, gy1 - gy0);
      c.restore();
    });
  }

  function frameAt(result, t, out) {
    var f = Math.max(0, Math.min(result.frameCount - 1, t / result.frameDt));
    var i0 = Math.floor(f), i1 = Math.min(result.frameCount - 1, i0 + 1), a = f - i0;
    var b0 = i0 * 47, b1 = i1 * 47;
    for (var s = 0; s < 22; s++) {
      out[s * 2] = result.frames[b0 + s * 2] * (1 - a) + result.frames[b1 + s * 2] * a;
      out[s * 2 + 1] = result.frames[b0 + s * 2 + 1] * (1 - a) + result.frames[b1 + s * 2 + 1] * a;
    }
    out[44] = result.frames[b0 + 44] * (1 - a) + result.frames[b1 + 44] * a;
    out[45] = result.frames[b0 + 45] * (1 - a) + result.frames[b1 + 45] * a;
    out[46] = result.frames[b0 + 46] * (1 - a) + result.frames[b1 + 46] * a;
  }

  var fbuf = new Float32Array(47);

  function drawFrame(t) {
    if (!ctx || !live || !live.result) return;
    var W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    if (pitchCv) ctx.drawImage(pitchCv, 0, 0);
    var r = live.result;
    frameAt(r, t, fbuf);
    /* ölçek: saha 105x68m → tuval (çizgi içi 0.02..0.98 x, 0.05..0.95 y) */
    function X(mx) { return (0.02 + (mx / 105) * 0.96) * W; }
    function Y(my) { return (0.05 + (my / 68) * 0.90) * H; }
    /* şut/gol izleri */
    var acts = r.actions;
    for (var ai = 0; ai < acts.length; ai++) {
      var ac = acts[ai];
      var dur = ac.dur || 1.2;
      if (ac.t > t || ac.t + dur < t) continue;
      var k = 1 - Math.abs((t - ac.t) / dur - 0.5) * 2;
      ctx.save();
      ctx.globalAlpha = 0.75 * Math.max(0, k);
      ctx.strokeStyle = ac.kind === "goal" ? "#2ee07f" : "rgba(255,255,255,.9)";
      ctx.lineWidth = Math.max(2, W * 0.003);
      ctx.beginPath();
      ctx.moveTo(X(ac.x), Y(ac.y));
      if (ac.x2 !== undefined) ctx.lineTo(X(ac.x2), Y(ac.y2));
      ctx.stroke();
      ctx.restore();
    }
    /* top sahibi halkası (topa en yakın oyuncu) */
    var bx = X(fbuf[44]), by = Y(fbuf[45]);
    var best = -1, bd = 1e9;
    for (var s2 = 0; s2 < 22; s2++) {
      var dx = X(fbuf[s2 * 2]) - bx, dy = Y(fbuf[s2 * 2 + 1]) - by;
      var d2 = dx * dx + dy * dy;
      if (d2 < bd) { bd = d2; best = s2; }
    }
    if (best >= 0 && bd < Math.pow(W * 0.035, 2)) {
      var own = best < 11 ? 0 : 1;
      ctx.beginPath();
      ctx.arc(X(fbuf[best * 2]), Y(fbuf[best * 2 + 1]), W * 0.0125, 0, Math.PI * 2);
      ctx.strokeStyle = own === 0 ? "rgba(46,230,255,.85)" : "rgba(244,178,74,.85)";
      ctx.lineWidth = Math.max(1.5, W * 0.0025);
      ctx.stroke();
    }
    /* oyuncular */
    var rad = Math.max(5, W * 0.011);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (var p = 0; p < 22; p++) {
      var ti = p < 11 ? 0 : 1;
      var kits = live.resolvedKits || resolveMatchKitColors(live.sheets[0], live.sheets[1]);
      var rk = kits[ti];
      var px = X(fbuf[p * 2]), py = Y(fbuf[p * 2 + 1]);
      var num = (ti === 0 ? live.sheets[0].players[p] : live.sheets[1].players[p - 11]);
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fillStyle = rk.fill;
      ctx.fill();
      ctx.lineWidth = Math.max(1.2, W * 0.0016);
      ctx.strokeStyle = rk.stroke;
      ctx.stroke();
      ctx.fillStyle = rk.text;
      ctx.font = "700 " + Math.round(rad * 1.05) + "px Sora, Arial";
      ctx.fillText(String(num ? num.number : p), px, py + rad * 0.05);
    }
    /* top */
    var z = Math.max(0, fbuf[46]);
    var lift = Math.min(1, z / 6);
    var br = Math.max(2.4, W * 0.0055) * (1 - lift * 0.34);
    /* gölge: top yükseldikçe küçülür ve dağılır */
    ctx.beginPath();
    ctx.arc(bx, by + 2, br * (1 + lift * 0.55), 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0," + (0.28 - lift * 0.12).toFixed(3) + ")";
    ctx.fill();
    /* top: yükseldikçe hafif yukarı kayar ve küçülür */
    ctx.beginPath();
    ctx.arc(bx, by - z * 0.12, br, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,.4)";
    ctx.lineWidth = 1;
    ctx.stroke();
    /* gol sarsıntısı çipi canvas'a değil HUD'a (mrPhase) yazılır */
  }

  function drawIdle(sheets) {
    if (!ctx) { resizeCanvas(); }
    if (!ctx) return;
    var W = cv.width, H = cv.height;
    ctx.clearRect(0, 0, W, H);
    if (pitchCv) ctx.drawImage(pitchCv, 0, 0);
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    var rad = Math.max(5, W * 0.011);
    for (var ti = 0; ti < 2; ti++) {
      var form = MM.FORMATIONS.filter(function (f) { return f.name === sheets[ti].formation; })[0] || MM.FORMATIONS[0];
      var kits = (live && live.resolvedKits) || resolveMatchKitColors(sheets[0], sheets[1]);
      var rk = kits[ti];
      for (var i = 0; i < form.positions.length; i++) {
        var pos = form.positions[i];
        var fx = ti === 0 ? pos.x : 1 - pos.x;
        var px = (0.02 + fx * 0.96) * W, py = (0.05 + pos.y * 0.90) * H;
        ctx.beginPath(); ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fillStyle = rk.fill; ctx.fill();
        ctx.strokeStyle = rk.stroke;
        ctx.lineWidth = Math.max(1.2, W * 0.0016); ctx.stroke();
        ctx.fillStyle = rk.text;
        ctx.font = "700 " + Math.round(rad) + "px Sora, Arial";
        ctx.fillText(String(sheets[ti].players[i] ? sheets[ti].players[i].number : i + 1), px, py + rad * 0.05);
      }
    }
  }
  /* ============================================================
     7) OYNATMA DÖNGÜSÜ + HUD
     ============================================================ */
  var SPEEDS = [1, 4, 10, 22, 44];
  /* HIZ HAFIZASI — kullanıcı: "seçtiğimiz 44x hız sonraki maçta bozuluyor
     düzelt". Seçilen hız localStorage'a yazılır; yeni maç oturumu açılışında
     hatırlanır. Geçersiz depolama durumunda varsayılan 10x kullanılır. */
  function savedMatchSpeed() {
    try {
      var v = parseInt(localStorage.getItem("sdpMatchSpeed"), 10);
      return SPEEDS.indexOf(v) >= 0 ? v : 10;
    } catch (e) { return 10; }
  }
  function storeMatchSpeed(v) {
    try { localStorage.setItem("sdpMatchSpeed", String(v)); } catch (e) { /* depolama kapalıysa sessizce geç */ }
  }
  var lastTs = 0;
  function autoSlowBtnSync() {
    var b = $("mrAutoSlowBtn");
    if (b && live) {
      b.classList.toggle("on", !!live.autoSlow);
      b.textContent = live.autoSlow ? "OTO 1x" : "OTO KAPALI";
    }
    updateAutoSlowChip(false);
  }
  function updateAutoSlowChip(on) {
    var chip = $("mrAutoChip");
    if (!chip) return;
    if (chip.classList.contains("on") !== !!on) chip.classList.toggle("on", !!on);
  }
  /* maç ekranı görünmüyorken döngü iş yapmaz (pil/kalabalık döngü koruması) */
  function runScreenActive() {
    var el = document.getElementById("matchRunScreen");
    return !!(el && el.classList && el.classList.contains("active"));
  }
  function startLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    lastTs = 0;
    (function frame(ts) {
      rafId = requestAnimationFrame(frame);
      if (!live || live.phase === "result") return;
      if (!runScreenActive()) { lastTs = 0; return; }
      /* Taktik tahtası açıkken maç saati kesinlikle ilerlemez. */
      var tacScr = document.getElementById("tacticsScreen");
      if (tacScr && tacScr.classList.contains("active")) { lastTs = 0; return; }
      /* canvas genişliği ekran hazır olmadan ölçüldüyse yeniden boyutlandır */
      if (cv && cv.clientWidth && Math.abs(cv.clientWidth - lastCw) > 2) {
        resizeCanvas();
        if (live.phase === "pre") drawIdle(live.sheets);
      }
      var dt = lastTs ? Math.min(0.1, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      if (live.phase === "live" && !live.paused && live.result && !live.varPlayback) {
        /* ÖNEMLİ POZİSYON ODAĞI: temel hız kullanıcıya ait kalır; motorun
           önemli an profili (gol, kırmızı, büyük kurtarış, son 75 sn) devreye
           girince hız geçici olarak düşer. Gol özetinde 1x/4x sabittir. */
        var sp = live.speed;
        var focus = false;
        if (live.goalPlayback) {
          sp = live.autoSlow ? 1 : 4;
        } else if (live.forceSecond && live.result && live.t < (Number(live.result.firstHalfEnd) || 0) + 9) {
          /* 2. YARI SANTRA GÖRÜNSÜN (kullanıcı: "2. yarı santra ile başlamıyor
             düzelt") — devre arası sonrası ilk 9 saniye (santra + ilk paslar)
             1x'te oynar, sonra seçilen hıza döner. */
          focus = true;
          sp = Math.min(sp, 1);
        } else if (live.autoSlow && live.summaryProfile) {
          var f = MM.speedFactorAt(live.summaryProfile, live.t);
          if (f <= 1.01) focus = true;
          sp = Math.min(sp, f);
        }
        live.effSpeed = sp;
        updateAutoSlowChip(!live.goalPlayback && live.autoSlow && focus);
        var nextT = Math.min(live.result.duration, live.t + dt * sp);
        var fhe = Number(live.result.firstHalfEnd) || 0;
        if (!live.goalPlayback && !live.halfDone && fhe > 0 && live.t < fhe && nextT >= fhe) {
          nextT = fhe;
        }
        if (!live.goalPlayback) {
          var injEvents = live.result.events || [];
          var ip = live.injuryPtr || 0;
          while (ip < injEvents.length && injEvents[ip].t < live.t) ip++;
          while (ip < injEvents.length && injEvents[ip].t <= nextT) {
            var injEv = injEvents[ip];
            if (injEv.type === "injury") {
              nextT = injEv.t;
              live.injuryPtr = ip + 1;
              live.injuryPause = true;
              live.paused = true;
              if ($("mrPauseBtn")) $("mrPauseBtn").textContent = "▶";
              pauseCrowd();
              updateAutoSlowChip(false);
              if ($("mrPhase")) { $("mrPhase").textContent = "SAKATLIK"; $("mrPhase").style.display = ""; }
              if ($("mrTickMin")) $("mrTickMin").textContent = injEv.minuteLabel || "";
              if ($("mrTickText")) $("mrTickText").textContent = injEv.text || "Sakatlık";
              B.showToast("SAKATLIK: " + (injEv.text || "Oyuncu sakatlandı."));
              break;
            }
            ip++;
          }
          if (!live.paused) live.injuryPtr = ip;
        }
        live.t = nextT;
        if (!live.goalPlayback && !live.halfDone && fhe > 0 && live.t >= fhe) {
          live.halfDone = true;
          live.atHalf = true;
          live.paused = true;
          pauseCrowd();
          if ($("mrPauseBtn")) $("mrPauseBtn").textContent = "▶";
          if ($("mrPhase")) { $("mrPhase").textContent = "DEVRE ARASI"; $("mrPhase").style.display = ""; }
          if ($("mrTickMin")) $("mrTickMin").textContent = "DA";
          if ($("mrTickText")) $("mrTickText").textContent = "İlk yarı sona erdi — devre arası. İkinci yarı için ▶ düğmesine bas.";
          updateAutoSlowChip(false);
          playWhistle(2);
          B.showToast("Devre arası — oyun duraklatıldı.");
          if (live.myIdx >= 0 && !live.halftimeTalkDone && window.OTORITE && window.OTORITE.openHalftimeTalk) {
            live.halftimeTalkDone = true;
            window.OTORITE.openHalftimeTalk(function (reaction) {
              if (reaction && live && live.matchTeam && Array.isArray(live.matchTeam.players)) {
                var md = reaction.moraleDelta || 0;
                live.matchTeam.players.forEach(function (pl) {
                  if (pl && typeof pl.morale === "number") pl.morale = Math.max(5, Math.min(100, pl.morale + md));
                });
              }
            });
          }
        } else if (live.goalPlayback && live.t >= live.goalPlayback.endAt) {
          jumpToGoalIndex(live.goalPlayback.idx + 1);
        } else if (live.t >= live.result.duration) matchEnded();
      }
      /* VAR incelemesi/tekrarı: maç saati ilerlemez, ekran VAR zamanından çizilir */
      if (live.varPlayback) updateVarPlayback(ts);
      if (live.phase === "live" && live.result) {
        drawFrame(live.varPlayback ? live.varPlayback.displayT : live.t);
        hudTick(ts);
      }
    })(0);
  }

  function renderSideSummary() {
    var el = $("mrSideSummary");
    if (!el || !live) return;
    var s = live.sheets;
    var f0 = s[0].formationLabel || s[0].formation;
    var f1 = s[1].formationLabel || s[1].formation;
    /* İki fazlı diziliş: "top bizde / top rakipte" formasyonlarını birlikte göster */
    if (s[0].formationAltLabel && s[0].formationAltLabel !== s[0].formationLabel) f0 += " / " + s[0].formationAltLabel;
    if (s[1].formationAltLabel && s[1].formationAltLabel !== s[1].formationLabel) f1 += " / " + s[1].formationAltLabel;
    el.innerHTML =
      '<div class="row"><span>Diziliş</span><b>' + escHtml(f0) + " · " + escHtml(f1) + "</b></div>" +
      '<div class="row"><span>Kadro gücü</span><b>' + s[0].rating + " · " + s[1].rating + "</b></div>" +
      '<div class="row"><span>Topla oynama</span><b id="mrPosVal">%50 · %50</b></div>' +
      '<div class="row"><span>Saha</span><b>' + escHtml(live.mt.m.stadyum || "—") + "</b></div>";
  }

  function teamLiveAverages(r, ti, t) {
    var team = r.teams[ti];
    var starters = team.players || [];
    var all = starters.concat(team.bench || []);
    var en = 0, mo = 0, n = 0;
    for (var i = 0; i < all.length; i++) {
      var p = all[i];
      var isStarter = starters.indexOf(p) !== -1;
      var onField = p.subbedOnAt != null
        ? (p.subbedOnAt <= t && (p.subbedOffAt == null || p.subbedOffAt > t))
        : (isStarter && (p.subbedOffAt == null || p.subbedOffAt > t));
      if (!onField) continue;
      en += effectiveEnergyAt(r, p, t);
      mo += MM.playerVitalsAt(r, p, t).morale;
      n++;
    }
    return { energy: n ? en / n : 100, morale: n ? mo / n : 70 };
  }

  function topPlayersHtml(t) {
    var list = [];
    if (!live.result) {
      for (var ti = 0; ti < 2; ti++) {
        var sh = live.sheets[ti];
        sh.players.forEach(function (p) {
          list.push({ name: p.name, team: sh.short || sh.name, val: p.overall, tag: "OVR" });
        });
      }
    } else {
      var r = live.result;
      for (var ti2 = 0; ti2 < 2; ti2++) {
        var team = r.teams[ti2], starters = team.players || [];
        var all = starters.concat(team.bench || []);
        for (var i = 0; i < all.length; i++) {
          var p = all[i];
          var starter = starters.indexOf(p) !== -1;
          var onField = p.subbedOnAt != null
            ? (p.subbedOnAt <= t && (p.subbedOffAt == null || p.subbedOffAt > t))
            : (starter && (p.subbedOffAt == null || p.subbedOffAt > t));
          if (!onField) continue;
          var v = MM.playerVitalsAt(r, p, t);
          list.push({ name: p.name, team: team.short || team.name, val: v.rating, tag: "" });
        }
      }
    }
    list.sort(function (a, b) { return b.val - a.val; });
    list = list.slice(0, 5);
    if (!list.length) return "";
    return '<div class="mr-top-title">ÖNE ÇIKANLAR</div><div class="mr-top-list">' +
      list.map(function (x) {
        var cls = x.val >= 7 ? "hot" : (x.val >= 5.5 ? "mid" : "cold");
        return '<div class="mr-top-row"><span class="mr-top-name">' + escHtml(x.name) + '</span>' +
          '<span class="mr-top-team">' + escHtml(x.team) + '</span><b class="' + cls + '">' + (x.tag ? x.val : Number(x.val).toFixed(1)) + '</b></div>';
      }).join("") + '</div>';
  }

  function renderTeamState(t) {
    var el = $("mrTeamState");
    if (!el || !live) return;
    if (!live.result) {
      var s = live.sheets;
      function preAvg(sheet, key, d) {
        var sum = 0, n = 0;
        for (var i = 0; i < sheet.players.length; i++) {
          var v = sheet.players[i][key];
          sum += typeof v === "number" ? v : d;
          n++;
        }
        return n ? sum / n : d;
      }
      var e0 = 100 - preAvg(s[0], "prematchFatigue", 12);
      var e1 = 100 - preAvg(s[1], "prematchFatigue", 12);
      var m0 = preAvg(s[0], "prematchMorale", 65);
      var m1 = preAvg(s[1], "prematchMorale", 65);
      el.innerHTML =
        '<div class="mr-state-title">TAKIM DURUMU</div>' +
        '<div class="mr-state-row"><span>Enerji</span><b>%' + Math.round(e0) + " · %" + Math.round(e1) + '</b></div>' +
        '<div class="mr-state-bars"><span><i style="width:' + e0 + '%"></i></span><span><i class="away" style="width:' + e1 + '%"></i></span></div>' +
        '<div class="mr-state-row"><span>Moral</span><b>%' + Math.round(m0) + " · %" + Math.round(m1) + '</b></div>' +
        '<div class="mr-state-bars"><span><i style="width:' + m0 + '%"></i></span><span><i class="away" style="width:' + m1 + '%"></i></span></div>';
      var topPre = $("mrTopPlayers");
      if (topPre) topPre.innerHTML = topPlayersHtml(t);
      return;
    }
    var r = live.result;
    var a0 = teamLiveAverages(r, 0, t), a1 = teamLiveAverages(r, 1, t);
    var pos = Math.round(MM.possessionAt(r, t));
    el.innerHTML =
      '<div class="mr-state-title">TAKIM DURUMU</div>' +
      '<div class="mr-state-row"><span>Kadro gücü</span><b>' + live.sheets[0].rating + " · " + live.sheets[1].rating + '</b></div>' +
      '<div class="mr-state-row"><span>Enerji</span><b>%' + Math.round(a0.energy) + " · %" + Math.round(a1.energy) + '</b></div>' +
      '<div class="mr-state-bars"><span><i style="width:' + a0.energy + '%"></i></span><span><i class="away" style="width:' + a1.energy + '%"></i></span></div>' +
      '<div class="mr-state-row"><span>Moral</span><b>%' + Math.round(a0.morale) + " · %" + Math.round(a1.morale) + '</b></div>' +
      '<div class="mr-state-bars"><span><i style="width:' + a0.morale + '%"></i></span><span><i class="away" style="width:' + a1.morale + '%"></i></span></div>';
    var topLive = $("mrTopPlayers");
    if (topLive) topLive.innerHTML = topPlayersHtml(t);
    var tacEl = $("mrTacticState");
    if (tacEl && live.sheets[live.myIdx >= 0 ? live.myIdx : 0]) {
      var tt = live.sheets[live.myIdx >= 0 ? live.myIdx : 0].tactics || {};
      var rows = [
        ["Hücum", tt.attack], ["Tempo", tt.tempo], ["Pres", tt.pressing],
        ["Defans Hattı", tt.defLine], ["Genişlik", tt.width]
      ];
      tacEl.innerHTML = '<div class="mr-state-title">TAKTİK</div>' + rows.map(function (r) {
        var v = Math.max(0, Math.min(100, Number(r[1]) || 0));
        return '<div class="mr-tactic-row"><span>' + r[0] + '</span><div class="mr-tactic-track"><i style="width:' + v + '%"></i></div><b>%' + Math.round(v) + '</b></div>';
      }).join("");
    }
    var infoEl = $("mrInfoList");
    if (infoEl) {
      var wx = live.wx || {};
      infoEl.innerHTML = '<div class="mr-state-title">MAÇ BİLGİSİ</div>' +
        '<div class="mr-info-row"><span>Hava</span><b>' + escHtml(wx.ad || B.wxKindLabel(live.kind) || "—") + '</b></div>' +
        '<div class="mr-info-row"><span>Sıcaklık</span><b>' + (wx.temp != null ? wx.temp + "°C" : "—") + '</b></div>' +
        '<div class="mr-info-row"><span>Rüzgar</span><b>' + (wx.wind != null ? wx.wind + " km/s" + (wx.windDir ? " · " + wx.windDir : "") : "—") + '</b></div>' +
        '<div class="mr-info-row"><span>Saha</span><b>' + escHtml(wx.saha || "—") + '</b></div>';
    }
  }

  function chartPath(values, mapY) {
    if (!values || values.length < 2) return "";
    var s = [];
    for (var i = 0; i < values.length; i++) {
      var x = (i / (values.length - 1)) * 100;
      var y = mapY(values[i]);
      s.push((i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1));
    }
    return s.join(" ");
  }

  function updateCharts(t) {
    if (!live || !live.result) return;
    var r = live.result;
    var tl = r.possessionTimeline || [];
    var upto = Math.max(1, Math.min(tl.length, Math.floor(t / 30) + 1));
    var vals = tl.slice(0, upto);
    if (vals.length < 2) vals = [50, 50];
    var mom = $("mrMomentumChart");
    if (mom) mom.innerHTML = '<path d="' + chartPath(vals, function (v) { return 30 - (v / 100) * 28; }) + '" fill="none" stroke="#2ee6ff" stroke-width="1.6" vector-effect="non-scaling-stroke"></path>';
    var mv = $("mrMomentumVal");
    if (mv) mv.textContent = "%" + Math.round(vals[vals.length - 1]);

    var hist = live.xgHistory;
    if (!hist) { hist = live.xgHistory = []; }
    if (!hist.length || t - hist[hist.length - 1].t >= 240) {
      var st = MM.statsAt(r.events, t);
      hist.push({ t: t, xg0: st[0].xg || 0, xg1: st[1].xg || 0 });
      if (hist.length > 220) hist.shift();
    }
    var maxXg = 0.5;
    for (var i = 0; i < hist.length; i++) maxXg = Math.max(maxXg, hist[i].xg0, hist[i].xg1);
    var dur = Math.max(1, r.duration);
    function xgPath(key) {
      if (hist.length < 2) return "";
      var out = [];
      for (var j = 0; j < hist.length; j++) {
        var x = (hist[j].t / dur) * 100;
        var y = 30 - (hist[j][key] / maxXg) * 27;
        out.push((j ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1));
      }
      return out.join(" ");
    }
    var xg = $("mrXgChart");
    if (xg) xg.innerHTML =
      '<path d="' + xgPath("xg0") + '" fill="none" stroke="#2ee6ff" stroke-width="1.5" vector-effect="non-scaling-stroke"></path>' +
      '<path d="' + xgPath("xg1") + '" fill="none" stroke="#f4b24a" stroke-width="1.5" vector-effect="non-scaling-stroke"></path>';
    var xv = $("mrXgVal");
    if (xv) xv.textContent = MM.fmtXg(hist.length ? hist[hist.length - 1].xg0 : 0) + " · " + MM.fmtXg(hist.length ? hist[hist.length - 1].xg1 : 0);
  }
  var RESULT_EVENT_TYPES = {
    goal: 1, penaltyGoal: 1, penaltyAwarded: 1, penaltySaved: 1, penaltyOff: 1,
    yellowCard: 1, redCard: 1, injury: 1, substitution: 1, sub: 1, gkSmother: 1, varReview: 1, offside: 1
  };
  function eventClassOf(e) {
    if (!e) return "";
    if (e.type === "yellowCard") return " yellow";
    if (e.type === "redCard") return " red";
    if (e.type === "injury") return (e.meta && e.meta.injury === "knock") ? " knock" : " injury";
    if (e.type === "gkSmother") return " save";
    if (e.type === "varReview") return " var";
    if (e.type === "offside") return " off";
    return "";
  }
  function eventHtml(e, peek) {
    /* EYLEM YIGILMASI: peek=true ise satır yarım görünür; hover'da açılır + title'da tam metin */
    return '<div class="ev' + (peek ? " ev-peek" : "") + eventClassOf(e) +
      '" title="' + escHtml((e.minuteLabel || "") + " " + (e.text || "")).replace(/"/g, "") +
      '"><b>' + escHtml(e.minuteLabel || "") + "</b><span>" + escHtml(e.text || "") + "</span></div>";
  }
  function renderSideEvents(t) {
    var el = $("mrSideEvents");
    if (!el || !live) return;
    if (!live.result) { el.innerHTML = '<div class="ev">Maç henüz başlamadı.</div>'; return; }
    var r = live.result, evs = [];
    for (var i = 0; i < r.events.length; i++) {
      var e = r.events[i];
      if (e.t > t) break;
      if (RESULT_EVENT_TYPES[e.type]) evs.push(e);
    }
    evs = evs.slice(-5).reverse();
    /* EYLEM YIGILMASI: liste sığmadığında en eski 2 satır yarım görünür kalır;
       hover'da hangisiyse tam içeriği açılır. */
    el.innerHTML = evs.length
      ? evs.map(function (e, i) { return eventHtml(e, i < 2 && evs.length > 3); }).join("")
      : '<div class="ev">Henüz önemli olay yok.</div>';
  }

  function showVarBanner(text, label) {
    var el = $("mrVar"), txt = $("mrVarTxt");
    if (!el || !txt) return;
    var lbl = el.querySelector(".lbl");
    if (lbl) lbl.textContent = label || "VAR İNCELEMESİ";
    txt.textContent = text || "Karar inceleniyor.";
    el.classList.add("on");
  }

  function hideVarBanner() {
    var el = $("mrVar");
    if (el) el.classList.remove("on");
  }

  /* ============================================================
     VAR — kullanıcı: "VAR'a giden pozisyon anında onaylanmasın …
     hakem ve sonuç 4-5 saniyede dönsün, sonra pozisyon tekrarı
     oynatılsın".
       review  : 4,5 sn hakem incelemesi (skor/olay onaylanmaz)
       verdict : karar açıklanır (onay/iptal)
       replay  : karar öncesi ~8 sn'lik pozisyon yavaşça tekrar oynatılır
     Oynatma saati bu sürede ilerlemez; sonra kaldığı yerden devam eder.
     ============================================================ */
  /* VAR gerekçesi — kullanıcı: "vara gidince pozisyon üstte neden gittiği
     de yazsın ve daha ne kadar bekleyeceğimiz yazmasın". Meta varType'tan
     okunur; olay metni kararı zaten "ofsayt" gerekçesiyle verir. */
  function varReasonOf(e) {
    var vt = (e && e.meta && e.meta.varType) || "goal";
    if (vt === "offside") return "Ofsayt şüphesi — gol pozisyonu";
    if (vt === "penalty") return "Penaltı kararı";
    if (vt === "handball") return "El ile oynama kontrolü";
    return "Gol pozisyonu kontrolü";
  }

  function startVarPlayback(e, t) {
    if (!live || !live.result) return;
    var now = performance.now();
    var reason = varReasonOf(e);
    live.varPlayback = {
      event: e,
      reason: reason,
      phase: "review",
      start: now,
      until: now + 4500,
      displayT: Math.max(0, e.t - 0.8),
      savedT: t,
      replayFrom: Math.max(0, e.t - 8),
      replayTo: Math.min(live.result.duration, e.t + 3),
      lastTs: 0
    };
    if ($("mrPhase")) { $("mrPhase").textContent = "VAR"; $("mrPhase").style.display = ""; }
    showVarBanner("Neden: " + reason + " — hakem monitör başında.", "VAR İNCELEMESİ");
  }

  function updateVarPlayback(ts) {
    var v = live && live.varPlayback;
    if (!v) return;
    var now = performance.now();
    if (v.phase === "review") {
      /* Geri sayım YOK (kullanıcı: "daha ne kadar bekliyeceğimiz yazmasın") —
         üstte yalnız İNCELEME GEREKÇESİ yazar. */
      var txt = $("mrVarTxt");
      if (txt) txt.textContent = "Neden: " + (v.reason || "gol pozisyonu") + " — hakem karar veriyor…";
      if (now >= v.until) {
        v.phase = "verdict";
        v.until = now + 1700;
        v.displayT = v.event.t;
        var verdict = (v.event.meta && v.event.meta.verdict) || "onay";
        var reject = verdict === "iptal" || verdict === "red";
        showVarBanner(
          v.event.text || (reject ? "Pozisyon iptal edildi." : "Pozisyon onaylandı."),
          reject ? "VAR KARARI · İPTAL" : "VAR KARARI · ONAY"
        );
      }
    } else if (v.phase === "verdict") {
      if (now >= v.until) {
        v.phase = "replay";
        v.lastTs = 0;
        v.displayT = v.replayFrom;
        showVarBanner("Pozisyon tekrarı oynatılıyor…", "POZİSYON TEKRARI");
      }
    } else if (v.phase === "replay") {
      if (!v.lastTs) v.lastTs = ts;
      var dt = Math.min(0.12, (ts - v.lastTs) / 1000);
      v.lastTs = ts;
      v.displayT += dt * (live.autoSlow ? 1.2 : 2.4);
      if (v.displayT >= v.replayTo) {
        var ev = v.event;
        live.varPlayback = null;
        live.t = ev.t;
        hideVarBanner();
        if ($("mrPhase")) { $("mrPhase").textContent = ""; $("mrPhase").style.display = "none"; }
      }
    }
  }

  function hudTick(ts) {
    if (!live || !live.result) return;
    var inVar = !!live.varPlayback;
    if (ts - lastHudMs < (inVar ? 180 : 240)) return;
    lastHudMs = ts;
    var r = live.result, t = inVar ? live.varPlayback.displayT : live.t;
    $("mrMinute").textContent = MM.minuteLabelAt(t, r.firstHalfEnd);
    var sc = MM.scoreAt(r.events, t);
    var scEl = $("mrScore");
    var scText = sc[0] + " - " + sc[1];
    if (scEl.textContent !== scText) {
      var prevSum = (live.__lastScoreSum || 0);
      var newSum = sc[0] + sc[1];
      scEl.textContent = scText;
      if (newSum > prevSum && t > 1) {
        scEl.classList.remove("goal-flash");
        void scEl.offsetWidth;
        scEl.classList.add("goal-flash");
        setTimeout(function () { if (scEl) scEl.classList.remove("goal-flash"); }, 1400);
      }
      live.__lastScoreSum = newSum;
    }
    syncScoreboardKitsAndReds(t);
    var ph = MM.phaseAt(r.events, t);
    var phEl = $("mrPhase");
    if (inVar) {
      phEl.textContent = live.varPlayback.phase === "replay" ? "TEKRAR" : "VAR";
      phEl.style.display = "";
    } else if (ph && ph.label && ph.tone !== "none") { phEl.textContent = ph.label; phEl.style.display = ""; }
    else phEl.style.display = "none";
    if (!inVar) {
      if (live.atHalf && live.paused) {
        phEl.textContent = "DEVRE ARASI"; phEl.style.display = "";
      } else if (live.forceSecond && t < (Number(r.firstHalfEnd) || 0) + 6) {
        phEl.textContent = "İKİNCİ YARI"; phEl.style.display = "";
      } else if (live.injuryPause && live.paused) { phEl.textContent = "SAKATLIK"; phEl.style.display = ""; }
    }
    /* VAR süresince olay işaretçisi İLERLEMEZ: skor ve karar onaylanmaz. */
    if (inVar) {
      renderSideEvents(t);
      if (ts - lastVitalsMs > 180) { lastVitalsMs = ts; updateStrip(t); updateLiveStats(t); renderTeamState(t); updateCharts(t); }
      return;
    }
    /* olay akışı — işaretçi ilerledikçe spiker satırı güncellenir */
    var ev = r.events;
    while (evPointer < ev.length && ev[evPointer].t <= t) {
      var e = ev[evPointer];
      if (e.type === "varReview" && live.lastVarId !== e.id) {
        live.lastVarId = e.id;
        startVarPlayback(e, t);
        break; /* karar açıklanana kadar sonraki olaylar (gol/penaltı) işlenmez */
      }
      if (e.type !== "goalKick" && e.type !== "throwIn" && e.type !== "note") {
        $("mrTickMin").textContent = e.minuteLabel || "";
        $("mrTickText").textContent = e.text || "";
        lastNarrT = t;
      }
      /* Gol sesi yalnız playEventSound içinde bir kez çalınır (çift ses düzeltmesi). */
      playEventSound(e.type);
      evPointer++;
    }
    if (t - lastNarrT > 24) {
      lastNarrT = t;
      var tickEl = $("mrTickText");
      if (tickEl) {
        $("mrTickMin").textContent = "…";
        tickEl.textContent = FILLER_LINES[fillIdx++ % FILLER_LINES.length];
      }
    }
    renderSideEvents(t);
    if (ts - lastVitalsMs > 180) { lastVitalsMs = ts; updateStrip(t); updateLiveStats(t); renderTeamState(t); updateCharts(t); }
  }

  function updateLiveStats(t) {
    var r = live.result;
    var st = MM.statsAt(r.events, t);
    var pos = Math.round(MM.possessionAt(r, t));
    var h = st[0], a = st[1];
    var prog = r.duration > 0 ? Math.max(0, Math.min(1, t / r.duration)) : 0;
    var full = r.stats || [{}, {}];
    var hp = Math.round((full[0].passesCompleted || 0) * prog);
    var ap = Math.round((full[1].passesCompleted || 0) * prog);
    var hPassPct = Math.round(((full[0].passesCompleted || 0) / Math.max(1, full[0].passesAttempted || 1)) * 100);
    var aPassPct = Math.round(((full[1].passesCompleted || 0) / Math.max(1, full[1].passesAttempted || 1)) * 100);
    $("mrLiveStats").innerHTML =
      statRow("TOPLA OYNAMA", "%" + pos, "%" + (100 - pos), pos, 100 - pos) +
      statRow("ŞUT", h.shots, a.shots, h.shots, a.shots) +
      statRow("İSABETLİ ŞUT", h.onTarget, a.onTarget, h.onTarget, a.onTarget) +
      statRow("xG", MM.fmtXg(h.xg), MM.fmtXg(a.xg), h.xg, a.xg) +
      statRow("BÜYÜK ŞANS", h.bigChances, a.bigChances, h.bigChances, a.bigChances) +
      statRow("PAS", hp, ap, hp, ap) +
      statRow("PAS BAŞARI", "%" + hPassPct, "%" + aPassPct, hPassPct, aPassPct) +
      statRow("KORNER", h.corners, a.corners, h.corners, a.corners) +
      statRow("FAUL", h.fouls, a.fouls, h.fouls, a.fouls) +
      statRow("OFSAYT", h.offsides, a.offsides, h.offsides, a.offsides) +
      statRow("SARI KART", h.yellowCards, a.yellowCards, h.yellowCards, a.yellowCards) +
      statRow("KIRMIZI KART", h.redCards, a.redCards, h.redCards, a.redCards) +
      statRow("KURTARIŞ", h.saves, a.saves, h.saves, a.saves);
    var posEl = $("mrPosVal");
    if (posEl) posEl.textContent = "%" + pos + " · %" + (100 - pos);
  }

  function matchEnded() {
    if (!live || live.leftScreen || live.phase !== "live") return;
    live.varPlayback = null;
    hideVarBanner();
    updateAutoSlowChip(false);
    playWhistle(3);
    fadeOutCrowd(900);
    live.phase = "ended";
    live.paused = true;
    $("mrPhase").textContent = "MAÇ SONU";
    $("mrPhase").style.display = "";
    $("mrTickMin").textContent = "MS";
    $("mrTickText").textContent = "Maç sona erdi — istatistikler hazırlanıyor…";
    updateStrip(live.result.duration);
    setTimeout(function () { if (live && !live.leftScreen && live.phase === "ended") renderResult(live); }, 1300);
  }

  /* ============================================================
     8) ALT ŞERİT — GERÇEK SON 5 MAÇ + yorgunluk/mutluluk (veriden)
     ============================================================ */

  function sparkSvg(series) {
    var W = 66, H = 20, pad = 2;
    var min = 3, max = 9.6;
    var pts = [];
    for (var i = 0; i < series.length; i++) {
      var x = pad + i * (W - pad * 2) / (series.length - 1);
      var y = H - pad - ((series[i] - min) / (max - min)) * (H - pad * 2);
      pts.push([x, y]);
    }
    var avg = series.reduce(function (a, b) { return a + b; }, 0) / series.length;
    var col = avg >= 7 ? "#2ee07f" : (avg >= 5.5 ? "#f4b24a" : "#ff6b6b");
    var line = pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ");
    var dots = pts.map(function (p, i) {
      return '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i === series.length - 1 ? 2.4 : 1.5) + '" fill="' + col + '"/>';
    }).join("");
    return '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '">' +
      '<line x1="0" y1="' + (H - 3) + '" x2="' + W + '" y2="' + (H - 3) + '" stroke="rgba(255,255,255,.12)"/>' +
      '<path d="' + line + '" fill="none" stroke="' + col + '" stroke-width="1.6"/>' + dots + "</svg>";
  }

  function sheetEntryOf(live2, id) {
    var my = live2.myIdx >= 0 ? live2.myIdx : 0;
    var sh = live2.sheets[my];
    if (!sh) return null;
    var lists = [sh.players || [], sh.bench || []];
    for (var l = 0; l < lists.length; l++) {
      for (var i = 0; i < lists[l].length; i++) {
        if (String(lists[l][i].id) === String(id)) return lists[l][i];
      }
    }
    return null;
  }

  /* Alt şerit kadrosu: maç öncesi ilk 11; canlıda sahadaki 11 + oyuna girenler. */
  function stripEntriesOf(live2, t) {
    var my = live2.myIdx >= 0 ? live2.myIdx : 0;
    var sh = live2.sheets[my];
    var empty = { p: null, sp: null };
    if (!live2.result) {
      var pre = (sh ? sh.players : []).slice(0, 11);
      var preOut = [];
      for (var pi = 0; pi < 11; pi++) {
        preOut.push(pre[pi] ? { p: pre[pi], sp: pre[pi] } : empty);
      }
      return preOut;
    }
    var team = live2.result.teams[my];
    var all = (team.players || []).concat(team.bench || []);
    var slots = new Array(11).fill(null);
    var starters = team.players || [];
    for (var i = 0; i < all.length; i++) {
      var p = all[i];
      var isStarter = starters.indexOf(p) !== -1;
      /* Motor maçı ÖNCEDEN tamamlar; p.on nihai durumdur. Canlı anda
         sahadaki 11 için yalnız subbedOnAt/subbedOffAt zamanları kullanılır. */
      var onField = p.subbedOnAt != null
        ? (p.subbedOnAt <= t && (p.subbedOffAt == null || p.subbedOffAt > t))
        : (isStarter && (p.subbedOffAt == null || p.subbedOffAt > t));
      if (!onField) continue;
      var slot = p.slot != null ? (Number(p.slot) % 11) : -1;
      if (slot < 0 || slot > 10 || slots[slot]) {
        slot = -1;
        for (var s = 0; s < 11; s++) if (!slots[s]) { slot = s; break; }
      }
      if (slot >= 0) slots[slot] = { p: p, sp: sheetEntryOf(live2, p.id) };
    }
    return slots.map(function (e) { return e || empty; });
  }

  function paintStrip(entries) {
    var host = $("mrStrip");
    if (!host) return;
    var html = "";
    for (var i = 0; i < entries.length; i++) {
      var sp = entries[i] && (entries[i].sp || entries[i].p);
      if (!sp) {
        html += '<div class="mr-card empty"><div class="nm"><i>—</i>—</div><div class="mr-empty-slot">—</div></div>';
        continue;
      }
      var series = sp.formSeries || (B.playerFormOf ? B.playerFormOf(sp) : [6, 6, 6, 6, 6]);
      html +=
        '<div class="mr-card" data-pid="' + escHtml(sp.id != null ? sp.id : "") + '" title="Profili aç (salt okunur)" style="cursor:pointer">' +
          '<div class="nm"><i>' + sp.number + '</i><span class="mr-nm-txt">' + escHtml(sp.name) + '</span><span class="rt" id="mrRt' + i + '">—</span></div>' +
          '<div class="mr-ev-badges" id="mrEvBadges' + i + '"></div>' +
          sparkSvg(series) +
          '<div class="mr-vrow"><em>YORGUNLUK</em><div class="mr-bar"><i id="mrFat' + i + '" style="width:0%;background:#2ee07f"></i></div></div>' +
          '<div class="mr-vrow"><em>MUTLULUK</em><div class="mr-bar"><i id="mrMor' + i + '" style="width:0%;background:#2ee6ff"></i></div></div>' +
        "</div>";
    }
    host.innerHTML = html;
  }

  function renderStrip(live2) {
    var t = live2.phase === "pre" ? 0 : (live2.result ? live2.t : 0);
    var entries = stripEntriesOf(live2, t);
    paintStrip(entries);
    live2.stripSig = entries.map(function (e) { return e && e.p ? String(e.p.id) : "-"; }).join(",");
    updateStrip(t);
  }

  function barColor(v, invert) {
    var good = invert ? v < 45 : v > 65;
    var bad = invert ? v > 72 : v < 40;
    return good ? "#2ee07f" : (bad ? "#ff6b6b" : "#f4b24a");
  }

  function pitchMinutesAt(r, p, t) {
    if (!p || p.slot < 0) return 0;
    var onAt = p.subbedOnAt != null ? p.subbedOnAt : 0;
    var offAt = p.subbedOffAt != null ? Math.min(p.subbedOffAt, t) : t;
    return Math.max(0, (offAt - onAt) / 60);
  }

  /* Motor enerjisi kaleci/az koşanlarda çok yüksek kalabiliyor; sahada
     geçirilen dakikaya göre bir yorgunluk tabanı uygula. */
  function effectiveEnergyAt(r, p, t) {
    var v = MM.playerVitalsAt(r, p, t);
    var mins = pitchMinutesAt(r, p, t);
    var floorFatigue = Math.min(72, mins * 0.68);
    return Math.min(v.energy, 100 - floorFatigue);
  }

  function updateStrip(t) {
    if (!live) return;
    var entries = stripEntriesOf(live, t);
    var sig = entries.map(function (e) { return e && e.p ? String(e.p.id) : "-"; }).join(",");
    if (sig !== live.stripSig) {
      paintStrip(entries);
      live.stripSig = sig;
    }
    var r = live.result;
    if (!r) {
      for (var i2 = 0; i2 < entries.length; i2++) {
        var sp = entries[i2] && (entries[i2].sp || entries[i2].p);
        if (!sp) continue;
        setBars(i2, sp.prematchFatigue == null ? 12 : sp.prematchFatigue, sp.prematchMorale == null ? 65 : sp.prematchMorale, 6.6);
      }
      return;
    }
    var evStats = {};
    var evsAll = r.events || [];
    for (var ei = 0; ei < evsAll.length; ei++) {
      var ev = evsAll[ei];
      if (ev.t > t) break;
      if (ev.type === "goal" || ev.type === "penaltyGoal") {
        if (ev.playerName) { evStats[ev.playerName] = evStats[ev.playerName] || { g:0, a:0, y:0, r:0 }; evStats[ev.playerName].g++; }
        if (ev.playerName2) { evStats[ev.playerName2] = evStats[ev.playerName2] || { g:0, a:0, y:0, r:0 }; evStats[ev.playerName2].a++; }
      } else if (ev.type === "yellowCard" && ev.playerName) {
        evStats[ev.playerName] = evStats[ev.playerName] || { g:0, a:0, y:0, r:0 }; evStats[ev.playerName].y++;
      } else if (ev.type === "redCard" && ev.playerName) {
        evStats[ev.playerName] = evStats[ev.playerName] || { g:0, a:0, y:0, r:0 }; evStats[ev.playerName].r++;
      }
    }
    var myCapId = (live.matchTeam && live.matchTeam.captainId) || null;
    for (var i = 0; i < entries.length; i++) {
      if (!entries[i] || !entries[i].p) continue;
      var pObj = entries[i].p;
      var v = MM.playerVitalsAt(r, pObj, t);
      var en = effectiveEnergyAt(r, pObj, t);
      setBars(i, Math.round(100 - en), Math.round(v.morale), v.rating);
      var ebEl = $("mrEvBadges" + i);
      if (ebEl) {
        var stE = evStats[pObj.name] || { g:0, a:0, y:0, r:0 };
        var bHtml = "";
        if (myCapId != null && String(pObj.id) === String(myCapId)) bHtml += '<span class="mr-eb cap" title="Kaptan">K</span>';
        if (stE.g > 0) bHtml += '<span class="mr-eb goal" title="Gol"><svg viewBox="0 0 16 16" width="9" height="9" fill="currentColor" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><polygon points="8,4.2 10.7,6.2 9.7,9.4 6.3,9.4 5.3,6.2"/></svg>' + (stE.g > 1 ? stE.g : "") + '</span>';
        if (stE.a > 0) bHtml += '<span class="mr-eb ast" title="Asist">A' + (stE.a > 1 ? stE.a : "") + '</span>';
        if (stE.y > 0) bHtml += '<span class="mr-eb yc" title="Sarı Kart"></span>';
        if (stE.r > 0) bHtml += '<span class="mr-eb rc" title="Kırmızı Kart"></span>';
        ebEl.innerHTML = bHtml;
      }
    }
  }

  function setBars(i, fatigue, morale, rating) {
    var fEl = $("mrFat" + i), mEl = $("mrMor" + i), rEl = $("mrRt" + i);
    if (!fEl) return;
    fEl.style.width = Math.max(3, Math.min(100, fatigue)) + "%";
    fEl.style.background = barColor(fatigue, true);
    mEl.style.width = Math.max(3, Math.min(100, morale)) + "%";
    mEl.style.background = barColor(morale, false);
    if (rEl) {
      rEl.textContent = rating ? rating.toFixed(1) : "—";
      rEl.style.color = rating >= 7 ? "#2ee07f" : (rating >= 5.5 ? "#f4b24a" : "#ff6b6b");
    }
  }

  function escHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function sheetLogoHtml(sh) {
    if (!sh) return "";
    return '<img src="' + sh.logoPath + '" data-fallback="' + (sh.logoFallback || "") +
      '" data-logo-fallback="1" data-logo-initials="' +
      escHtml(String(sh.logoName || "?").slice(0, 3).toUpperCase()) + '" alt="">';
  }
  /* ============================================================
     9) BUTONLAR
     ============================================================ */
  /* Maç içi salt-okunur profil açıcı — saha tıklaması ve alt şerit kartları
     aynı yolu kullanır. Maç oynuyorsa profil kapanınca otomatik devam eder. */
  function openMatchProfileById(id, ti) {
    if (!live || id == null) return false;
    ti = (ti === 0 || ti === 1) ? ti : (live.myIdx >= 0 ? live.myIdx : 0);
    var code = live.mt && live.mt.m ? (ti === 0 ? live.mt.m.ev : live.mt.m.dep) : null;
    var rawTeam = code && B.teamOfCode ? B.teamOfCode(code) : (ti === 0 ? live.matchTeam : null);
    if (!rawTeam) return false;
    var rp = rawTeam.players || [];
    var raw = null;
    for (var i = 0; i < rp.length; i++) {
      if (String(rp[i].id) === String(id)) { raw = rp[i]; break; }
    }
    if (!raw) return false;
    live._resumeAfterProfile = !live.paused;
    live.paused = true;
    if ($("mrPauseBtn")) $("mrPauseBtn").textContent = "▶";
    pauseCrowd();
    var isMine = !!(live && live.myIdx >= 0 && rawTeam && B.isMyClub && B.isMyClub(rawTeam));
    B.openPlayerFromMatch(raw, rawTeam, isMine ? {
      matchInstr: function () {
        if (!window.MAC_BLOK_TALIMAT || !window.MAC_BLOK_TALIMAT.open) return;
        var mySh = live.sheets[live.myIdx];
        var oppSh = live.sheets[live.myIdx === 0 ? 1 : 0];
        window.MAC_BLOK_TALIMAT.open({
          player: raw,
          myTeam: mySh,
          oppTeam: oppSh,
          onApply: function (pl, rules) {
            if (!live) return;
            if (live.sheets[live.myIdx]) {
              var allSh = (live.sheets[live.myIdx].players || []).concat(live.sheets[live.myIdx].bench || []);
              for (var si = 0; si < allSh.length; si++) {
                if (allSh[si] && String(allSh[si].id) === String(pl.id)) allSh[si].blockRules = rules.slice();
              }
            }
            if (live.engine && live.engine.slots) {
              for (var ei2 = 0; ei2 < live.engine.slots.length; ei2++) {
                if (live.engine.slots[ei2] && String(live.engine.slots[ei2].id) === String(pl.id)) {
                  live.engine.slots[ei2].blockRules = rules.slice();
                }
              }
            }
            if (live.result && live.result.teams && live.result.teams[live.myIdx]) {
              var rAll = (live.result.teams[live.myIdx].players || []).concat(live.result.teams[live.myIdx].bench || []);
              for (var ri2 = 0; ri2 < rAll.length; ri2++) {
                if (rAll[ri2] && String(rAll[ri2].id) === String(pl.id)) rAll[ri2].blockRules = rules.slice();
              }
            }
            if (B.showToast) B.showToast(pl.name + " için " + rules.length + " blok talimat uygulandı.");
          }
        });
      }
    } : null);
    return true;
  }

  function bindRunScreen() {
    /* Maç motoru ekranında geri/çıkış yok — maç başladıktan sonra buradan
       çıkılamaz (kullanıcı isteği). */
    $("mrKickBtn").addEventListener("click", function () {
      if (!live || live.phase !== "pre") return;
      startCrowd();
      live.phase = "sim";
      $("mrPauseBtn").removeAttribute("disabled");
      $("mrSpeedBtn").removeAttribute("disabled");
      beginSim(function () {
        live.phase = "live";
        live.t = 0;
        evPointer = 0;
        live.injuryPtr = 0;
    live.injuryPause = false;
        live.paused = false;
        $("mrPauseBtn").textContent = "II";
        renderStrip(live);
      });
    });
    $("mrSimBtn").addEventListener("click", function () {
      if (!live) return;
      if (live.phase === "ended") { renderResult(live); return; }
      if (live.running) return;
      /* Maç öncesi: sadece goller / tam simüle; canlı: kalan süre taktiği. */
      openSimMenu(live.phase === "live" ? "live" : "preview");
    });
    $("mrSimMenu").addEventListener("click", function (e) {
      var t = e.target && e.target.closest ? e.target.closest("[data-sim]") : null;
      if (t) {
        var v = t.getAttribute("data-sim");
        if (v === "goals") {
          closeSimMenu();
          simulateFromPreview("goals");
        } else if (v === "full") {
          renderSimTactics("preFull");
        } else if (v === "tactic") {
          var key = t.getAttribute("data-tactic");
          var mode = simMenuTacticMode;
          closeSimMenu();
          simulateFromPreview(mode === "live" ? "live" : "full", key);
        }
        return;
      }
      if ((e.target && e.target.closest && e.target.closest("[data-sim-close]")) || (e.target && e.target.id === "mrSimClose")) {
        closeSimMenu();
      }
    });
    $("mrSpeedBtn").addEventListener("click", function () {
      if (!live) return;
      var i = SPEEDS.indexOf(live.speed);
      live.speed = SPEEDS[(i + 1) % SPEEDS.length];
      this.textContent = live.speed + "x";
      storeMatchSpeed(live.speed);
    });
    $("mrAutoSlowBtn").addEventListener("click", function () {
      if (!live) return;
      live.autoSlow = !live.autoSlow;
      autoSlowBtnSync();
      B.showToast(live.autoSlow
        ? "Önemli pozisyon odağı açık — kritik anlarda hız 1x'e düşer."
        : "Önemli pozisyon odağı kapalı — maç seçtiğin hızda oynar.");
    });
    $("mrPauseBtn").addEventListener("click", function () {
      if (!live || live.phase !== "live") return;
      live.paused = !live.paused;
      if (!live.paused) {
        live.injuryPause = false;
        if (live.atHalf) {
          live.atHalf = false;
          live.forceSecond = true;
          if ($("mrPhase")) { $("mrPhase").textContent = "İKİNCİ YARI"; $("mrPhase").style.display = ""; }
          if ($("mrTickMin")) $("mrTickMin").textContent = "46'";
          if ($("mrTickText")) $("mrTickText").textContent = "İkinci yarı başladı.";
          B.showToast("İkinci yarı başladı.");
        }
      }
      this.textContent = live.paused ? "▶" : "II";
      if (live.paused) pauseCrowd(); else playCrowd();
    });
    $("mrSoundBtn").addEventListener("click", toggleSound);
    $("mresContinue").addEventListener("click", function () {
      stopCrowd();
      if (resultContext && resultContext.readOnly) { closeResultDetail(); return; }
      if (resultContext) commitResult(resultContext);
    });
    $("mrTacBtn").addEventListener("click", function () {
      if (!window.MACTAKTIK || !live) { B.showToast("Maç taktik tahtası yüklenmedi."); return; }
      var wasPaused = live.paused;
      live.paused = true;
      pauseCrowd();
      if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
      lastTs = 0;
      $("mrPauseBtn").textContent = "▶";
      $("mrTickMin").textContent = "DUR";
      $("mrTickText").textContent = "Taktik tahtası açık — maç duraklatıldı.";
      var info = liveSquadInfo();
      window.MACTAKTIK.open({
        team: live.matchTeam,
        live: live.phase !== "pre",
        liveXI: info ? info.xi : null,
        lockedIds: info ? info.lockedIds : [],
        unavailableIds: info ? info.offIds : [],
        injuredIds: info ? info.injuredIds : [],
        squadIds: info ? info.squadIds : null,
        maxSub: live.isPreseason ? 15 : 10,   /* yedek: ligde 10, hazırlıkta 15 */
        extraTimeSub: !!(live.result && live.result.extraTime),
        subLimit: live.isPreseason ? 15 : (5 + ((live.result && live.result.extraTime) ? 1 : 0)),
        override: live.liveTactics || null,
        onClose: function (res) {
          if (live && live.phase === "pre" && res && res.team) {
            /* Maç öncesi: kopya takımın taktiği güncellenir; ana kulüp taktiği değişmez.
               Düzenleme liveTactics'e de yazılır — "SİMÜLE ET" oturumu yeniden kurarken
               bu geçici planı taşıyabilsin. */
            if (live.matchTeam) live.matchTeam.tactics = res.team.tactics;
            live.liveTactics = res.team.tactics;
            live.prePlanEdited = true;
            buildSheetMineAgain();
            drawIdle(live.sheets);
            renderStrip(live);
          } else if (live && live.phase !== "pre" && res && res.team) {
            /* Canlı: motor sonucu önceden hesaplandı. Düzenleme yalnız bu maç
               oturumunda görünür; maç sonunda silinir, sıradaki maça sızmaz.
               Yeni talimatlar kalan maçın gol üretimine yansıtılır. */
            live.liveTactics = res.team.tactics;
            applyLiveTacticsBoardChange(res.team.tactics);
          }
          if (live) {
            live.paused = wasPaused;
            $("mrPauseBtn").textContent = wasPaused ? "▶" : "II";
            $("mrTickMin").textContent = "—";
            $("mrTickText").textContent = wasPaused ? "Maç duraklatıldı." : "Maç devam ediyor…";
            if (!wasPaused) playCrowd();
          }
          showScreenRun();
        }
      });
    });
    /* ============================================================
       SAHADAKİ OYUNCUYA TIKLA → SALT OKUNUR PROFİL (kullanıcı: "maç içi
       oyuncu profili açılabilsin ama hiçbir eylem yapılamasın")
       ============================================================ */
    if ($("matchCanvas")) {
      $("matchCanvas").style.cursor = "pointer";
      $("matchCanvas").title = "Oyuncuya tıkla: maç içi profil (salt okunur)";
      $("matchCanvas").addEventListener("click", function (e) {
        if (!live || !live.result || !cv) return;
        var rect = cv.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var W = cv.width, H = cv.height;
        var px = (e.clientX - rect.left) / rect.width * W;
        var py = (e.clientY - rect.top) / rect.height * H;
        function X(mx) { return (0.02 + (mx / 105) * 0.96) * W; }
        function Y(my) { return (0.05 + (my / 68) * 0.90) * H; }
        frameAt(live.result, live.varPlayback ? live.varPlayback.displayT : live.t, fbuf);
        var best = -1, bd = 1e9;
        for (var s = 0; s < 22; s++) {
          var dx = X(fbuf[s * 2]) - px, dy = Y(fbuf[s * 2 + 1]) - py;
          var d2 = dx * dx + dy * dy;
          if (d2 < bd) { bd = d2; best = s; }
        }
        var rad = Math.max(5, W * 0.011);
        if (best < 0 || Math.sqrt(bd) > rad * 2.6) return;
        var ti = best < 11 ? 0 : 1;
        var slot = ti === 0 ? best : best - 11;
        var sheet = live.sheets[ti];
        var mp = sheet.players[slot];
        if (!mp) return;
        openMatchProfileById(mp.id, ti);
      });
    }
    /* ALT ŞERİTTEKİ OYUNCU KARTI → aynı salt-okunur profil */
    var stripEl = $("mrStrip");
    if (stripEl) stripEl.addEventListener("click", function (e) {
      var card = e.target && e.target.closest ? e.target.closest(".mr-card[data-pid]") : null;
      if (!card) return;
      openMatchProfileById(card.getAttribute("data-pid"), live && live.myIdx >= 0 ? live.myIdx : 0);
    });
    window.addEventListener("resize", function () {
      if (live && live.phase !== "result") { resizeCanvas(); if (live.phase === "pre") drawIdle(live.sheets); }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pauseCrowd();
      else if (soundWanted && !soundMuted && live && live.phase === "live" && !live.paused) playCrowd();
    });
  }

  /* Taktikten dönünce maç öncesi kadro tazelenir (yeni ilk 11 sahadaki dizilişte) */
  function buildSheetMineAgain() {
    if (!live || live.myIdx < 0) return;
    var team = live.matchTeam || B.teamOfCode(live.myIdx === 0 ? live.mt.m.ev : live.mt.m.dep);
    var opp = B.teamOfCode(live.myIdx === 0 ? live.mt.m.dep : live.mt.m.ev);
    if (!team) return;
    live.sheets[live.myIdx] = buildSheet(team, live.myIdx, true, opp, live.isPreseason ? 15 : 10, !live.isPreseason);
  }

  /* Canlı maçta sahadaki gerçek 11 — slot sırasıyla — ve oyuna girenler.
     Taktik tahtası bu listeyle açılır; kilit yalnız subbedOnAt dolu olanlara. */
  function liveSquadInfo() {
    if (!live || live.myIdx < 0 || !live.result) return null;
    var t = live.t || 0;
    var team = live.result.teams[live.myIdx];
    var all = (team.players || []).concat(team.bench || []);
    var starters = team.players || [];
    var xi = new Array(11).fill(null);
    var lockedIds = [];
    var offIds = [];
    for (var i = 0; i < all.length; i++) {
      var p = all[i];
      var isStarter = starters.indexOf(p) !== -1;
      var onField = p.subbedOnAt != null
        ? (p.subbedOnAt <= t && (p.subbedOffAt == null || p.subbedOffAt > t))
        : (isStarter && (p.subbedOffAt == null || p.subbedOffAt > t));
      if (p.subbedOffAt != null) offIds.push(p.id);
      if (!onField) continue;
      var slot = p.slot != null ? (Number(p.slot) % 11) : -1;
      if (slot >= 0 && slot < 11 && !xi[slot]) xi[slot] = p.id;
      else {
        for (var s = 0; s < 11; s++) if (!xi[s]) { xi[s] = p.id; break; }
      }
      if (p.subbedOnAt != null) lockedIds.push(p.id);
    }
    /* Kırmızı kart görenler de tekrar giremez. */
    var evs = live.result.events || [];
    for (var e = 0; e < evs.length; e++) {
      if (evs[e].type !== "redCard" || evs[e].team !== live.myIdx) continue;
      for (var q = 0; q < all.length; q++) {
        if (all[q].name === evs[e].playerName && offIds.indexOf(all[q].id) === -1) offIds.push(all[q].id);
      }
    }
    /* SAKATLIK NEDENLİ ÇIKIŞLAR — kullanıcı: "oyuncu sakatlanınca yanında
       çıktı yazmasın sakat yazsın". substitution meta.subReason === "injury"
       olayları + injury olayları işaretlenir; taktik tahtası yedek satırında
       "ÇIKTI" yerine "SAKAT" gösterir. */
    var injuredIds = [];
    for (var e2 = 0; e2 < evs.length; e2++) {
      var ev = evs[e2];
      if (ev.team !== live.myIdx) continue;
      var hurtName = null;
      if (ev.type === "substitution" && ev.meta && ev.meta.subReason === "injury") hurtName = ev.meta.subOut || ev.playerName2;
      else if (ev.type === "injury") hurtName = ev.playerName;
      if (!hurtName) continue;
      for (var q2 = 0; q2 < all.length; q2++) {
        if (all[q2].name === hurtName && injuredIds.indexOf(all[q2].id) === -1) injuredIds.push(all[q2].id);
      }
    }
    return {
      xi: xi,
      lockedIds: lockedIds,
      offIds: offIds,
      injuredIds: injuredIds,
      squadIds: all.map(function (q) { return q.id; })
    };
  }

  /* ============================================================
     10) MAÇ SONU EKRANI — maç başı ekranı düzeninde + İSTATİSTİKLER
     ============================================================ */
  function goalsList(r) {
    var out = [];
    for (var i = 0; i < r.events.length; i++) {
      var e = r.events[i];
      if (e.type !== "goal" && e.type !== "penaltyGoal") continue;
      var tName = e.team === 0 ? r.teams[0].short : r.teams[1].short;
      out.push('<span class="mr-goal"><b>' + e.minuteLabel + "</b> " + escHtml(e.playerName || "?") + " <span style='color:var(--muted)'>(" + escHtml(tName) + ")</span></span>");
    }
    return out.length ? out.join("") : '<span class="mr-goal" style="color:var(--muted)">Gol yok</span>';
  }

  function statRow(label, hv, av, hBar, aBar) {
    var ht = Number(hBar) + Number(aBar);
    var hw = ht > 0 ? (Number(hBar) / ht) * 100 : 0;
    var aw = ht > 0 ? 100 - hw : 0;
    return '<div class="mr-statrow" aria-label="' + escHtml(label + ": Ev " + hv + ", Deplasman " + av) + '">' +
      '<div class="mr-stat-top"><span class="v">' + hv + '</span><span class="k">' + label + '</span><span class="v">' + av + '</span></div>' +
      '<div class="mr-statbar' + (ht > 0 ? "" : " empty") + '"><i class="h" style="width:' + hw.toFixed(1) + '%"></i><i class="a" style="width:' + aw.toFixed(1) + '%"></i></div>' +
      '</div>';
  }

  function miniSquad(r, ti, listId) {
    var rows = [];
    var team = r.teams[ti];
    var all = team.players.concat(team.bench);
    for (var i = 0; i < all.length; i++) {
      var p = all[i];
      var isStarter = team.players.indexOf(p) !== -1;
      var mins = minutesOfPlayer(p, r.duration, isStarter);
      var isSub = p.subbedOnAt != null;
      if (!isStarter && mins <= 0) continue;
      rows.push(
        '<div class="mp-row"><span class="mp-ava">' + p.number + "</span>" +
        '<span class="mp-name">' + escHtml(p.name) + (isSub ? ' <span style="color:var(--sky);font-size:9px">Y</span>' : "") +
        ' <span style="color:var(--muted);font-size:9.5px">' + mins + "'</span></span>" +
        '<span class="mp-pos">' + escHtml(p.role || "") + "</span>" +
        '<span class="mp-ovr ' + (p.rating >= 7 ? "ovr-high" : p.rating >= 6 ? "ovr-mid" : "ovr-low") + '">' + p.rating.toFixed(1) + "</span></div>"
      );
    }
    return '<div class="mp-list mr-scroll-content"' + (listId ? ' id="' + listId + '"' : "") + ">" + rows.join("") + "</div>";
  }

  function summaryTile(label, val) {
    return '<div class="mr-sumtile"><em>' + label + "</em><b>" + val + "</b></div>";
  }

  function resSummary(r, ti) {
    var t = r.teams[ti], st = r.stats[ti];
    var all = (t.players || []).concat(t.bench || []);
    var played = 0, sum = 0, best = null;
    for (var i = 0; i < all.length; i++) {
      var p = all[i];
      var isStarter = (t.players || []).indexOf(p) !== -1;
      if (minutesOfPlayer(p, r.duration, isStarter) <= 0) continue;
      played++;
      sum += p.rating || 0;
      if (!best || (p.rating || 0) > (best.rating || 0)) best = p;
    }
    var avg = played ? sum / played : 0;
    var cards = (st.yellowCards || 0) + (st.redCards || 0);
    var cardSub = st.redCards ? st.yellowCards + "S · " + st.redCards + "K" : (st.yellowCards ? st.yellowCards + "S" : "");
    return '<div class="mr-res-summary">' +
      summaryTile("ORT. PUAN", avg ? avg.toFixed(1) : "—") +
      summaryTile("EN İYİ", best ? escHtml(best.name) + ' <small>' + best.rating.toFixed(1) + "</small>" : "—") +
      summaryTile("GOL", r.score[ti]) +
      summaryTile("ŞUT", st.shots) +
      summaryTile("KORNER", st.corners) +
      summaryTile("KART", cards + (cardSub ? " <small>" + cardSub + "</small>" : "")) +
      "</div>";
  }

  function resEvents(r, goalsOnly) {
    var out = [];
    for (var i = 0; i < r.events.length; i++) {
      var e = r.events[i];
      if (goalsOnly && !(e.type === "goal" || e.type === "penaltyGoal")) continue;
      if (!goalsOnly && !RESULT_EVENT_TYPES[e.type]) continue;
      out.push(eventHtml(e));
    }
    return out.length ? out.join("") : '<div class="ev"><span>' + (goalsOnly ? "Gol olmadı." : "Önemli olay yok.") + "</span></div>";
  }

  function destroyResultScrolls() {
    for (var i = 0; i < resultScrolls.length; i++) {
      try { if (resultScrolls[i] && resultScrolls[i].destroy) resultScrolls[i].destroy(); } catch (e) {}
    }
    resultScrolls = [];
  }

  function initResultScrolls() {
    destroyResultScrolls();
    if (!window.CustomScroll) return;
    var pairs = [
      ["mresHomeScroll", "mresHomeList", "mresHomeThumb"],
      ["mresAwayScroll", "mresAwayList", "mresAwayThumb"],
      ["mresEventsScroll", "mresEventsList", "mresEventsThumb"]
    ];
    for (var i = 0; i < pairs.length; i++) {
      var vp = $(pairs[i][0]), ct = $(pairs[i][1]), th = $(pairs[i][2]);
      if (!vp || !ct || !th) continue;
      try { resultScrolls.push(new window.CustomScroll(vp, ct, th)); } catch (e) {}
    }
    var refresh = function () {
      for (var k = 0; k < resultScrolls.length; k++) resultScrolls[k].refresh();
    };
    setTimeout(refresh, 60);
    setTimeout(refresh, 400);
  }

  function renderResult(live2) {
    if (!live2 || live2.leftScreen) return;
    injectOnce();
    destroyResultScrolls();
    var r = live2.result;
    var isReadOnly = !!live2.readOnly;
    live2.phase = "result";
    resultContext = live2;
    /* SKOR TUTARLILIĞI: başlık ve takım özeti r.score'u kullanır. Gol listesinde
       aynı golün mükerrer kaydı varsa (3-0 maçta 4 gol görünmesi) fazlalık
       olay listesinden çıkarılır; skor başlığı değiştirilmez. */
    (function normalizeGoalList() {
      var seen = {}, kept = [], counts = [0, 0];
      (r.events || []).forEach(function (ge) {
        if (ge.type === "goal" || ge.type === "penaltyGoal") {
          var tm = ge.team;
          if (tm !== 0 && tm !== 1) return;
          var gk = tm + "|" + (ge.playerName || "") + "|" + Math.round((ge.t || 0) * 10);
          if (seen[gk]) return;
          seen[gk] = 1;
          if (counts[tm] >= (r.score[tm] || 0)) return;
          counts[tm]++;
        }
        kept.push(ge);
      });
      r.events = kept;
      if (r.stats && r.stats[0] && r.stats[1]) { r.stats[0].goals = r.score[0]; r.stats[1].goals = r.score[1]; }
    })();
    var st = r.stats;
    var pos0 = Math.round((st[0].possessionTicks / Math.max(1, st[0].possessionTicks + st[1].possessionTicks)) * 100);
    var hPassPct = Math.round((st[0].passesCompleted / Math.max(1, st[0].passesAttempted)) * 100);
    var aPassPct = Math.round((st[1].passesCompleted / Math.max(1, st[1].passesAttempted)) * 100);
    var my = live2.myIdx;
    var res = my >= 0 ? (r.score[my] > r.score[1 - my] ? "KAZANDIK" : (r.score[my] < r.score[1 - my] ? "KAYBETTİK" : "BERABERE")) : "";
    var resColor = res === "KAZANDIK" ? "var(--green)" : (res === "KAYBETTİK" ? "#ff6b6b" : "#f4b24a");
    var m = (live2.mt && live2.mt.m) || {};
    var ligName = (window.FIKSTUR_DATA && window.FIKSTUR_DATA.ligler && window.FIKSTUR_DATA.ligler[m.lig]) ||
      (m.lig === "SA" ? "Serie A" : m.lig === "1L" ? "TFF 1. Lig" : m.lig === "2L" ? "TFF 2. Lig" : "Trendyol Süper Lig");
    var compName = m.turnuva
      ? ((m.kupaAdi || "Hazırlık Turnuvası") + (m.tur ? " · " + m.tur + ". Maç Günü" : ""))
      : ligName;
    var meta = [compName, m.tarih, m.stadyum].filter(Boolean).join(" · ");

    $("mresWrap").innerHTML =
      '<div class="mr-res-head">' +
      '  <div class="mr-team">' + sheetLogoHtml(r.teams[0]) + '<span>' + escHtml(r.teams[0].name) + '</span></div>' +
      '  <div class="mr-center-head">' +
      '    <span class="mr-result-score">' + r.score[0] + " - " + r.score[1] + '</span>' +
      '    <span class="mr-chip phase" style="' + (res ? "" : "display:none") + ';color:' + resColor + ';border-color:transparent">' + res + '</span>' +
      '    <div class="mr-res-meta">' + escHtml(meta) + '</div>' +
      '  </div>' +
      '  <div class="mr-team away"><span>' + escHtml(r.teams[1].name) + '</span>' + sheetLogoHtml(r.teams[1]) + '</div>' +
      '</div>' +
      '<div class="mr-res-grid">' +
      '  <div class="mr-res-col">' +
      '    <div class="mr-panel-title">' + escHtml(r.teams[0].formationLabel || r.teams[0].formation) + ' · TAKIM ÖZETİ</div>' +
      resSummary(r, 0) +
      '    <div class="mr-panel-title">OYNAYANLAR · PUAN</div>' +
      '    <div class="mr-squadmini scroll-view" id="mresHomeScroll">' +
      miniSquad(r, 0, "mresHomeList") +
      '      <div class="scrollbar"><div class="scrollbar-thumb" id="mresHomeThumb"></div></div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="mr-res-col mr-res-center">' +
      '    <div class="mr-panel-title">MAÇ İSTATİSTİKLERİ</div>' +
      '    <div class="mr-res-stats">' +
      statRow("TOPLA OYNAMA", "%" + pos0, "%" + (100 - pos0), pos0, 100 - pos0) +
      statRow("ŞUT", st[0].shots, st[1].shots, st[0].shots, st[1].shots) +
      statRow("İSABETLİ ŞUT", st[0].onTarget, st[1].onTarget, st[0].onTarget, st[1].onTarget) +
      statRow("BEKLENEN GOL", MM.fmtXg(st[0].xg), MM.fmtXg(st[1].xg), st[0].xg, st[1].xg) +
      statRow("BÜYÜK ŞANS", st[0].bigChances, st[1].bigChances, st[0].bigChances, st[1].bigChances) +
      statRow("PAS", st[0].passesCompleted, st[1].passesCompleted, st[0].passesCompleted, st[1].passesCompleted) +
      statRow("PAS BAŞARI", "%" + hPassPct, "%" + aPassPct, hPassPct, aPassPct) +
      statRow("KORNER", st[0].corners, st[1].corners, st[0].corners, st[1].corners) +
      statRow("FAUL", st[0].fouls, st[1].fouls, st[0].fouls, st[1].fouls) +
      statRow("OFSAYT", st[0].offsides, st[1].offsides, st[0].offsides, st[1].offsides) +
      statRow("SARI KART", st[0].yellowCards, st[1].yellowCards, st[0].yellowCards, st[1].yellowCards) +
      statRow("KIRMIZI KART", st[0].redCards, st[1].redCards, st[0].redCards, st[1].redCards) +
      statRow("KURTARIŞ", st[0].saves, st[1].saves, st[0].saves, st[1].saves) +
      '    </div>' +
      '    <div class="mr-panel-title">MAÇ OLAYLARI</div>' +
      '    <div class="mr-res-events scroll-view" id="mresEventsScroll">' +
      '      <div class="mr-res-events-inner" id="mresEventsList">' + resEvents(r, !!live2.simOnlyGoals) + '</div>' +
      '      <div class="scrollbar"><div class="scrollbar-thumb" id="mresEventsThumb"></div></div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="mr-res-col">' +
      '    <div class="mr-panel-title">' + escHtml(r.teams[1].formationLabel || r.teams[1].formation) + ' · TAKIM ÖZETİ</div>' +
      resSummary(r, 1) +
      '    <div class="mr-panel-title">OYNAYANLAR · PUAN</div>' +
      '    <div class="mr-squadmini scroll-view" id="mresAwayScroll">' +
      miniSquad(r, 1, "mresAwayList") +
      '      <div class="scrollbar"><div class="scrollbar-thumb" id="mresAwayThumb"></div></div>' +
      '    </div>' +
      '  </div>' +
      '</div>' +
      '<div class="mr-res-bottom">' +
      '  <div class="mr-goals">' + goalsList(r) + '</div>' +
      '  <div class="mr-strip-title">MAÇTA OYNAYANLAR · YORGUNLUK · MUTLULUK (MAÇ SONU)</div>' +
      '  <div class="mr-strip" id="mresStrip"></div>' +
      '</div>';

    $("mresWrap").classList.toggle("mres-readonly", isReadOnly);
    var mresTitle = document.querySelector("#matchResultScreen .sub-title");
    if (mresTitle) mresTitle.textContent = isReadOnly ? "MAÇ İSTATİSTİKLERİ" : "MAÇ SONUCU";
    if ($("mresContinue")) $("mresContinue").textContent = isReadOnly ? "KAPAT" : "DEVAM";

    /* maç sonu şeridi — ilk 11 + oyuna giren yedekler (dakika > 0) */
    if (!isReadOnly) {
      var my2 = live2.myIdx >= 0 ? live2.myIdx : 0;
    var allPlayers = (r.teams[my2].players || []).concat(r.teams[my2].bench || []);
    var sheetAll = [];
    if (live2.sheets[my2]) sheetAll = (live2.sheets[my2].players || []).concat(live2.sheets[my2].bench || []);
    var sHtml = "";
    for (var i = 0; i < allPlayers.length; i++) {
      var p = allPlayers[i];
      var isStarter = (r.teams[my2].players || []).indexOf(p) !== -1;
      var mins = minutesOfPlayer(p, r.duration, isStarter);
      if (mins <= 0) continue;
      var v = MM.playerVitalsAt(r, p, r.duration);
      var en = effectiveEnergyAt(r, p, r.duration);
      var sp = null;
      for (var si = 0; si < sheetAll.length; si++) if (String(sheetAll[si].id) === String(p.id)) { sp = sheetAll[si]; break; }
      var baseSeries = sp && sp.formSeries ? sp.formSeries.slice(-4) : [6, 6, 6, 6];
      var series = baseSeries.concat([Math.max(3.2, Math.min(9.4, v.rating))]);
      sHtml +=
        '<div class="mr-card">' +
        '<div class="nm"><i>' + p.number + "</i><span class=\"mr-nm-txt\">" + escHtml(p.name) + "</span>" + '<span class="mr-min">' + mins + "'</span>" + '<span class="rt">' + v.rating.toFixed(1) + "</span></div>" +
        sparkSvg(series) +
        '<div class="mr-vrow"><em>YORGUNLUK</em><div class="mr-bar"><i style="width:' + Math.round(100 - en) + "%;background:" + barColor(Math.round(100 - en), true) + '"></i></div></div>' +
        '<div class="mr-vrow"><em>MUTLULUK</em><div class="mr-bar"><i style="width:' + Math.round(v.morale) + "%;background:" + barColor(Math.round(v.morale), false) + '"></i></div></div>' +
        "</div>";
    }
    $("mresStrip").innerHTML = sHtml;
    }

    B.showScreen("matchResultScreen");
    setTimeout(initResultScrolls, 30);
  }

  /* ============================================================
     11) SONUCU OYUNA YAZ (tek köprü — fikstür + kariyer + haber)
     ============================================================ */
  function minutesOfPlayer(p, duration, started) {
    /* Başlangıç 11'i her zaman 0. dakikadan başlar. Yedek yalnız
       subbedOnAt doluysa girmiştir; motorun bench'te bıraktığı
       on bayrağına güvenilmez. */
    var onAt = p && p.subbedOnAt != null
      ? p.subbedOnAt
      : (p && (started || p.subbedOffAt != null) ? 0 : null);
    if (onAt === null) return 0;
    var offAt = p.subbedOffAt != null ? p.subbedOffAt : duration;
    return Math.max(0, Math.round((Math.min(offAt, duration) - onAt) / 60));
  }
  function ratingsOfTeam(r, ti) {
    var t = r.teams[ti];
    var all = (t.players || []).concat(t.bench || []);
    var out = [];
    for (var i = 0; i < all.length; i++) {
      var p = all[i];
      var isStarter = (t.players || []).indexOf(p) !== -1;
      var mins = minutesOfPlayer(p, r.duration, isStarter);
      if (mins <= 0 && !p.red) continue;
      out.push({
        id: p.id, teamId: t.dbId, name: p.name, number: p.number, role: p.role,
        minutes: Math.max(1, mins), rating: p.rating, started: isStarter,
        subbedOnAt: p.subbedOnAt != null ? p.subbedOnAt : null,
        subbedOffAt: p.subbedOffAt != null ? p.subbedOffAt : null,
        goals: p.goals || 0, assists: p.assists || 0, shots: p.shots || 0,
        keyPasses: p.keyPasses || 0, saves: p.saves || 0,
        yellowCards: p.yellowCards || 0, redCards: p.red ? 1 : 0,
        distanceRun: Math.round(p.distanceRun || 0),
        energyEnd: Math.round(p.energy != null ? p.energy : 100),
        injury: p.matchInjury || null
      });
    }
    return out;
  }
  function closeResultDetail() {
    var back = resultReturnScreen || "fixtureScreen";
    resultContext = null;
    destroyResultScrolls();
    B.showScreen(back);
  }
  function commitResult(live2) {
    stopCrowd();
    if (live2.committed) { B.showScreen("dashboardScreen"); B.refreshDash(); return; }
    live2.committed = true;
    var r = live2.result;
    delete playedCache[live2.idx];
    B.commitMatchResult(live2.idx, [r.score[0], r.score[1]], live2.myIdx, {
      scorers: r.events.filter(function (e) { return e.type === "goal" || e.type === "penaltyGoal"; })
        .map(function (e) { return e.minuteLabel + " " + e.playerName; }),
      stats: r.stats,
      weather: r.weather.label,
      events: r.events,
      duration: r.duration,
      firstHalfEnd: r.firstHalfEnd,
      uzatma: !!r.extraTime,
      pen: r.pen ? r.pen.slice() : null,
      penWinner: r.penWinner || null,
      ratings: ratingsOfTeam(r, 0).concat(ratingsOfTeam(r, 1))
    });
    if (window.MACTAKTIK && typeof window.MACTAKTIK.clearMatchState === "function") {
      window.MACTAKTIK.clearMatchState();
    }
    live2.liveTactics = null;
    resultContext = null;
    destroyResultScrolls();
    live = null;
    B.showScreen("dashboardScreen");
    B.refreshDash();
  }

  /* ============================================================
     12) MODÜL API
     ============================================================ */
  window.MACMOTORU_UI = {
    openFromPreview: openFromPreview,
    simulateFromPreview: simulateFromPreview,
    openSimMenu: openSimMenu,
    openResultDetail: function (det, opts) {
      if (!det) return false;
      injectOnce();
      resultReturnScreen = (opts && opts.returnScreen) || "fixtureScreen";
      renderResult({
        result: det, myIdx: -1, sheets: [], idx: -1, phase: "result", readOnly: true,
        mt: { m: (opts && opts.m) || {} }
      });
      return true;
    },
    busy: function () { return !!(live && live.running); },
    aiPlanFor: aiPlanFor,
    currentMatchTeam: function () { return live ? live.matchTeam : null; },
    matchSheet: function () { return live && live.myIdx >= 0 ? live.sheets[live.myIdx] : null; },
    /* Lisans filtresi testi: lig (true) / hazırlık (false) kadrosu. */
    testSheet: function (enforce) {
      var t = typeof myClub === "function" ? myClub() : (window.__sdpTest && window.__sdpTest.myClub());
      if (!t) return null;
      try { return buildSheet(t, 0, true, null, 10, enforce !== false); } catch (e) { return { error: String(e && e.message || e) }; }
    },
    lastResult: function () { return resultContext ? resultContext.result : (live ? live.result : null); },
    liveTime: function () { return live ? live.t : null; },
    resumeAfterProfile: function () {
      if (!live || !live._resumeAfterProfile) return;
      live._resumeAfterProfile = false;
      live.paused = false;
      if ($("mrPauseBtn")) $("mrPauseBtn").textContent = "II";
      playCrowd();
    },
    audioState: function () { return { ready: !!crowdAudio, muted: soundMuted, playing: !!(crowdAudio && !crowdAudio.paused), goalReady: !!goalAudio, whistleReady: !!whistleAudio, whistlePlays: whistlePlays }; },
    liveSquadInfo: function () { return liveSquadInfo(); },
    seekLive: function (t) {
      if (!live || !live.result) return 0;
      live.t = Math.max(0, Math.min(live.result.duration, Number(t) || 0));
      live.injuryPtr = 0;
    live.injuryPause = false;
      updateStrip(live.t);
      renderSideEvents(live.t);
      updateLiveStats(live.t);
      renderTeamState(live.t);
      updateCharts(live.t);
      return live.t;
    },
    resetForNewCareer: function () {
      stopCrowd();
      playedCache = {};
      live = null;
      resultContext = null;
      destroyResultScrolls();
      evPointer = 0;
    }
  };
})();
