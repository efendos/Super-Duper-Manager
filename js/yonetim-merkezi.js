/* ============================================================
   YÖNETİM MERKEZİ & ÇALIŞANLAR & İŞ PAZARI — js/yonetim-merkezi.js
   · Yönetim Merkezi butonu Çalışanlar / Açık Kulüpler ekranına açılır.
   · Kulüpsüz (işsiz) modda ana menüde YALNIZ iş teklifleri & açık
     kulüpler gösterilir; gün ilerletip yeni ilanlar beklenebilir.
   · Kritik durumdaki / krizdeki kulüpler (düşme hattı, mağlubiyet
     serisi, hedefin çok altı) kendi standardının altındaki teknik
     direktörleri de kabul edebilir (kriz indirimi: −8 ila −26 puan).
   · Rakip adaylar TEKNIK_DIREKTORLER.FREE_MANAGER_POOL içindeki
     gerçek teknik direktörlerden seçilir.
   ============================================================ */
(function () {
  "use strict";

  var BRIDGE = null;
  var MARKET = [];
  var HIRED = { doctor: null, coach: null, assistant: null };
  var FILTER_ROLE = "all";
  var JOB_LEAGUE_FILTER = "all";
  var ACTIVE_TAB = "staff"; // "staff" | "jobs"
  var ACTIVE_DEAL = null;
  var DEAL_SAL = 0;
  var DEAL_YEARS = 2;
  var STAFF_SCROLL = null;
  var UH_SCROLL = null;
  var PENDING_JOB_CLUB = null;
  var APPLIED_CLUB_IDS = {}; // clubId -> dayOffset

  var ROLE_META = {
    doctor: {
      key: "doctor",
      title: "Doktor",
      short: "Doktor",
      badge: "DR",
      effectFn: function (st) { return "Orta ve yüksek sakatlık süresini -%" + st + " azaltır"; }
    },
    coach: {
      key: "coach",
      title: "Antrenör",
      short: "Antrenör",
      badge: "ANT",
      effectFn: function (st) { return "Antrenman performansı ve gelişimi +%" + st + " artırır"; }
    },
    assistant: {
      key: "assistant",
      title: "Yardımcı Antrenör",
      short: "Yrd. Antrenör",
      badge: "YRD",
      effectFn: function (st) { return "Taktiksel sinerjiyi +%" + st + " artırır"; }
    }
  };

  var LEAGUE_FILTERS = [
    { k: "all", l: "Tümü" },
    { k: "Trendyol Süper Lig", l: "Süper Lig" },
    { k: "TFF 1. Lig", l: "1. Lig" },
    { k: "Serie A", l: "Serie A" },
    { k: "Serie B", l: "Serie B" },
    { k: "Ligue 1", l: "Ligue 1" },
    { k: "Ligue 2", l: "Ligue 2" }
  ];

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function fmtMoney(v) {
    return BRIDGE && BRIDGE.fmtMoney ? BRIDGE.fmtMoney(v) : (Math.round(v || 0) + " €");
  }
  function showToast(msg) {
    if (BRIDGE && BRIDGE.showToast) BRIDGE.showToast(msg);
  }
  function staffPhotoHtml(s, cls) {
    var src = (s && s.photo) || "";
    if (!src) {
      var b = (s && s.badge) || (s && s.role && ROLE_META[s.role] ? ROLE_META[s.role].badge : "TD");
      return '<span class="' + cls + ' ym-staff-av">' + esc(b) + '</span>';
    }
    return '<span class="' + cls + ' scout-avatar-img"><img src="' + esc(src) + '" alt=""></span>';
  }
  function starsHtml(n) {
    var s = "";
    for (var i = 1; i <= 10; i++) {
      s += i <= n ? "★" : '<span class="st-off">★</span>';
    }
    return s;
  }
  function wageForStars(stars) {
    var raw = 40000 * Math.pow(1.36, stars - 1);
    return Math.round(raw / 5000) * 5000;
  }
  function refreshScrollSoon() {
    setTimeout(function () { if (STAFF_SCROLL && STAFF_SCROLL.refresh) STAFF_SCROLL.refresh(); }, 60);
    setTimeout(function () { if (STAFF_SCROLL && STAFF_SCROLL.refresh) STAFF_SCROLL.refresh(); }, 400);
  }

  function pickStaffName(league, stars, usedMap) {
    var M = window.MILLIYET_ISIMLERI;
    var nat = "Türkiye";
    if (league === "Serie A" || league === "Serie B") nat = Math.random() < 0.72 ? "İtalya" : "Türkiye";
    else if (league === "Ligue 1" || league === "Ligue 2") nat = Math.random() < 0.72 ? "Fransa" : "Türkiye";
    else nat = Math.random() < 0.72 ? "Türkiye" : "İtalya";
    if (M && M.pickName) return { name: M.pickName(nat, usedMap), nat: nat };
    return { name: (nat === "İtalya" ? "Marco Rossi" : nat === "Fransa" ? "Julien Moreau" : "Ahmet Yılmaz"), nat: nat };
  }

  function buildMarket() {
    MARKET = [];
    var used = {};
    var club = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    var league = club ? club.league : "Trendyol Süper Lig";
    var roles = ["doctor", "coach", "assistant"];
    roles.forEach(function (rk) {
      for (var st = 1; st <= 10; st++) {
        var info = pickStaffName(league, st, used);
        var age = 34 + Math.floor(Math.random() * 28);
        MARKET.push({
          key: rk + "_" + st,
          role: rk,
          roleTitle: ROLE_META[rk].title,
          badge: ROLE_META[rk].badge,
          name: info.name,
          nationality: info.nat,
          stars: st,
          age: age,
          exp: Math.max(4, Math.min(age - 22, 3 + st * 2 + Math.floor(Math.random() * 6))),
          salary_eur: wageForStars(st),
          photo: (BRIDGE && BRIDGE.randomStaffPhoto) ? BRIDGE.randomStaffPhoto() : "",
          effectText: ROLE_META[rk].effectFn(st)
        });
      }
    });
  }

  function openManagementScreen() {
    openStaffScreen(BRIDGE && BRIDGE.myClub && !BRIDGE.myClub() ? "jobs" : "staff");
  }

  function openStaffScreen(tab) {
    var club = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    if (!club) {
      // Kulüpsüzken doğrudan ana menüdeki iş pazarına dön
      renderUnemployedHub();
      if (BRIDGE && BRIDGE.showScreen) BRIDGE.showScreen("dashboardScreen");
      return;
    }
    if (tab === "staff" || tab === "jobs") ACTIVE_TAB = tab;
    if (!MARKET.length) buildMarket();
    renderStaffScreen();
    if (BRIDGE && BRIDGE.showScreen) BRIDGE.showScreen("staffScreen");
    if (STAFF_SCROLL && STAFF_SCROLL.reset) STAFF_SCROLL.reset();
    refreshScrollSoon();
  }

  function vacantClubs() {
    var all = (BRIDGE && BRIDGE.allTeams) ? (BRIDGE.allTeams() || []) : [];
    var my = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    return all.filter(function (t) {
      if (!t || t === my) return false;
      if (t.league === "TFF 2. Lig") return false;
      return !!t.tdVacant;
    });
  }

  /* Kulübün kriz / aciliyet durumu — kritik yerlerdeki kulüpler daha düşük
     profilli teknik direktörleri de kabul edebilir. */
  function getClubSituation(club) {
    var snap = (BRIDGE && BRIDGE.getClubSituation) ? BRIDGE.getClubSituation(club) : null;
    var danger = typeof club.tdDanger === "number" ? club.tdDanger : 100;
    var level = club.tdCrisisLevel || 0; // 0 normal, 1 zor, 2 kritik, 3 acil
    var reason = club.tdVacantReason || "";

    if (snap) {
      var gap = typeof snap.gap === "number" ? snap.gap : 0;
      var winless = snap.winless || 0;
      var played = snap.played || 0;
      var inRel = played >= 4 && snap.total >= 12 && snap.rank >= snap.total - 3;

      if ((inRel && winless >= 6) || gap >= 8 || winless >= 8 || danger < 20) {
        level = Math.max(level, 3);
        if (!reason) reason = inRel ? "Düşme hattında ve galibiyet hasreti sürüyor" : "Hedefin çok gerisinde tam kriz";
      } else if (inRel || gap >= 6 || winless >= 6 || danger < 35) {
        level = Math.max(level, 2);
        if (!reason) reason = inRel ? "Küme düşme hattında kritik durum" : "Beklentilerin çok altında";
      } else if (gap >= 3 || winless >= 4 || danger < 55) {
        level = Math.max(level, 1);
        if (!reason) reason = "Son haftalarda baskı arttı";
      }
    }

    if (level >= 3) {
      return { level: 3, label: "ACİL KRİZ", cls: "is-emergency", discount: 17, reason: reason || "Yönetim acil kurtarıcı arıyor" };
    }
    if (level === 2) {
      return { level: 2, label: "KRİTİK", cls: "is-critical", discount: 11, reason: reason || "Kritik dönem — risk almaya açık" };
    }
    if (level === 1) {
      return { level: 1, label: "ZOR DURUM", cls: "is-pressure", discount: 5, reason: reason || "Baskı altında — yeni başlangıç" };
    }
    return { level: 0, label: "NORMAL", cls: "is-normal", discount: 0, reason: reason || "Teknik direktör arayışı sürüyor" };
  }

  function seedInitialVacancies(desiredCount) {
    var all = (BRIDGE && BRIDGE.allTeams) ? (BRIDGE.allTeams() || []) : [];
    var my = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    var pool = all.filter(function (t) {
      return t && t !== my && t.league && t.league !== "TFF 2. Lig" && !t.tdVacant;
    });
    if (!pool.length) return;
    var avgFn = BRIDGE && BRIDGE.teamAverageOvr ? BRIDGE.teamAverageOvr : function () { return 68; };
    var d = BRIDGE && BRIDGE.dayOffset ? BRIDGE.dayOffset() : 0;

    // Karışık liste: düşük/orta seviyeli + 3 kritik/acil kulüp + 1-2 üst seviye sürpriz
    var sorted = pool.slice().sort(function (a, b) { return avgFn(a) - avgFn(b); });
    var chosen = [];
    var targetN = Math.max(5, Math.min(desiredCount || 8, sorted.length));

    // Alt ve orta kesimden 5 kulüp
    var lower = sorted.slice(0, Math.min(32, sorted.length)).sort(function () { return Math.random() - 0.5; });
    for (var i = 0; i < lower.length && chosen.length < targetN - 2; i++) chosen.push(lower[i]);

    // Orta-üst kesimden 2 kulüp (kritik/acil)
    var midHigh = sorted.slice(Math.floor(sorted.length * 0.4), Math.floor(sorted.length * 0.85)).sort(function () { return Math.random() - 0.5; });
    for (var j = 0; j < midHigh.length && chosen.length < targetN; j++) {
      if (chosen.indexOf(midHigh[j]) < 0) chosen.push(midHigh[j]);
    }

    chosen.forEach(function (t, idx) {
      t.tdVacant = true;
      t.tdVacantUntil = d + 18 + Math.floor(Math.random() * 26);
      t.aiManagerName = null;
      if (idx === 0 || idx === chosen.length - 1) {
        t.tdCrisisLevel = 3;
        t.tdDanger = 18;
        t.tdVacantReason = "Yönetim acil çıkış arıyor — düşük profilli adaylar da değerlendiriliyor";
      } else if (idx === 1 || idx === 2 || idx === chosen.length - 2) {
        t.tdCrisisLevel = 2;
        t.tdDanger = 32;
        t.tdVacantReason = "Kritik süreç: hızlı anlaşabilecek teknik direktör aranıyor";
      } else if (idx === 3) {
        t.tdCrisisLevel = 1;
        t.tdDanger = 50;
        t.tdVacantReason = "Yeni sezon planlaması için yeniden yapılanma";
      } else {
        t.tdCrisisLevel = 0;
        t.tdDanger = 75;
        t.tdVacantReason = "Teknik direktörlük koltuğu boş";
      }
    });
  }

  function clubCountryOf(club) {
    var lg = club && club.league ? club.league : "";
    if (lg === "Serie A" || lg === "Serie B") return "İtalya";
    if (lg === "Ligue 1" || lg === "Ligue 2") return "Fransa";
    return "Türkiye";
  }

  function hardMinProfileFor(targetClub) {
    var avgFn = BRIDGE && BRIDGE.teamAverageOvr ? BRIDGE.teamAverageOvr : function () { return 68; };
    var clubAvg = avgFn(targetClub);
    var lg = targetClub && targetClub.league ? targetClub.league : "";
    var isTop = (lg === "Trendyol Süper Lig" || lg === "Serie A" || lg === "Ligue 1");
    if (clubAvg >= 75 && isTop) return 66;
    if (clubAvg >= 72 && isTop) return 58;
    if (clubAvg >= 70 && isTop) return 52;
    if (clubAvg >= 67) return 45;
    return 0;
  }

  function pickRealRivals(targetClub, effectiveExpect) {
    var td = window.TEKNIK_DIREKTORLER;
    var pool = (td && Array.isArray(td.FREE_MANAGER_POOL)) ? td.FREE_MANAGER_POOL.slice() : [];
    var used = {};
    var clubs = (BRIDGE && BRIDGE.allTeams) ? (BRIDGE.allTeams() || []) : [];
    clubs.forEach(function (c) {
      if (c && c.aiManagerName) used[c.aiManagerName] = true;
    });
    var avgFn = BRIDGE && BRIDGE.teamAverageOvr ? BRIDGE.teamAverageOvr : function () { return 68; };
    var clubAvg = avgFn(targetClub);
    var ctry = clubCountryOf(targetClub);
    var minRep = clubAvg >= 75 ? 74 : clubAvg >= 71 ? 66 : clubAvg >= 66 ? 56 : 40;
    var maxRep = clubAvg >= 75 ? 99 : clubAvg >= 71 ? 88 : clubAvg >= 66 ? 78 : 69;

    var free = pool.filter(function (m) {
      if (!m || !m.name || used[m.name]) return false;
      var r = typeof m.rep === "number" ? m.rep : 65;
      return r >= minRep && r <= maxRep;
    });
    var local = free.filter(function (m) { return m.nat === ctry; });
    var srcPool = local.length >= 2 ? local : (free.length >= 2 ? free : pool.filter(function (m) {
      var r = typeof m.rep === "number" ? m.rep : 65;
      return r <= maxRep;
    }));
    if (!srcPool.length) srcPool = pool;

    var chosen = [];
    for (var guard = 0; guard < 40 && chosen.length < 2 && srcPool.length; guard++) {
      var cand = srcPool[Math.floor(Math.random() * srcPool.length)];
      if (!cand || chosen.some(function (x) { return x.name === cand.name; })) continue;
      var base = typeof cand.rep === "number" ? Math.round(cand.rep * 0.86) : effectiveExpect;
      var score = Math.max(22, Math.min(92, Math.round(base * 0.45 + effectiveExpect * 0.55 + (Math.random() * 14 - 7))));
      chosen.push({ name: cand.name, nat: cand.nat || "", score: score });
    }
    if (!chosen.length) {
      chosen.push({ name: "Deneyimli Aday", nat: "", score: Math.max(25, effectiveExpect + Math.floor(Math.random() * 11 - 5)) });
    }
    return chosen;
  }

  function evaluateApplication(targetClub) {
    var profile = (BRIDGE && BRIDGE.getManagerProfile) ? BRIDGE.getManagerProfile() : {
      trophies: 0, reputation: 45, authority: 50, licenseIdx: 1, ovr: 40, winRate: 45
    };

    var successScore = Math.min(100, (profile.trophies * 18) + (profile.winRate * 0.55) + 18);
    var repScore = Math.min(100, Math.max(10, profile.reputation));
    var authScore = Math.min(100, Math.max(10, profile.authority));
    var licScore = Math.min(100, Math.round((profile.licenseIdx / 9) * 100));
    var ovrScore = Math.min(100, Math.max(10, profile.ovr));

    var myTotal = Math.round(
      successScore * 0.36 +
      repScore * 0.21 +
      authScore * 0.15 +
      licScore * 0.14 +
      ovrScore * 0.14
    );

    var avgFn = BRIDGE && BRIDGE.teamAverageOvr ? BRIDGE.teamAverageOvr : function () { return 68; };
    var clubAvg = avgFn(targetClub);
    var isTopLeague = (targetClub.league === "Trendyol Süper Lig" || targetClub.league === "Serie A" || targetClub.league === "Ligue 1");
    var baseExpect = Math.min(90, Math.max(42, Math.round((clubAvg - 52) * 2.05 + (isTopLeague ? 14 : 4))));

    var situation = getClubSituation(targetClub);
    var effectiveExpect = Math.max(30, baseExpect - situation.discount);

    var rivals = pickRealRivals(targetClub, effectiveExpect);
    var bestRival = rivals.reduce(function (a, b) { return b.score > a.score ? b : a; }, rivals[0]);

    // Krizde olsa bile yüksek seviyeli kulüplerin (Lille, PSG, Galatasaray, Inter vb.) katı alt sınırı vardır
    var hardMin = hardMinProfileFor(targetClub);
    var belowHardFloor = (hardMin > 0 && myTotal < hardMin);
    var eliteBlocked = belowHardFloor || (clubAvg >= 74 && myTotal < 62 && situation.level < 3);
    var diff = myTotal - effectiveExpect;
    var chancePct = belowHardFloor
      ? 0
      : eliteBlocked
        ? Math.max(2, Math.min(12, Math.round(8 + diff * 0.4)))
        : Math.max(4, Math.min(94, Math.round(46 + diff * 3.4 + (situation.level >= 2 ? 7 : 0))));

    var accepted = false;
    if (!eliteBlocked) {
      if (myTotal >= effectiveExpect && myTotal >= bestRival.score - (situation.level >= 3 ? 3 : 1)) {
        accepted = Math.random() < (chancePct / 100);
      } else if (situation.level >= 2 && diff >= -4 && myTotal >= hardMin) {
        accepted = Math.random() < (situation.level >= 3 ? 0.28 : 0.16);
      }
    }

    var boardMsg = accepted
      ? (situation.level >= 2 && myTotal < baseExpect
          ? targetClub.name + " kritik durumda olduğu için standartlarının altında kalsa da seninle risk almayı kabul etti! Bu şansı iyi değerlendir."
          : targetClub.name + " yönetimi değerlendirme sonunda diğer adaylar arasından seni seçti! Görevi kabul ediyor musun?")
      : (belowHardFloor
          ? targetClub.name + " yönetimi, krizde olunsa dahi bu seviyedeki kulüp için en az " + hardMin + " profil puanı arıyor (Senin puanın: " + myTotal + "). Bu yüzden " + bestRival.name + " (" + bestRival.score + ") gibi adaylara yöneldi."
          : eliteBlocked
            ? targetClub.name + " yönetimi, bu seviyedeki bir kadro için profilini henüz yeterli görmedi ve " + bestRival.name + " (" + bestRival.score + ") gibi daha tecrübeli adaylara yöneldi."
            : targetClub.name + " yönetimi, değerlendirme sonunda " + bestRival.name + " (" + bestRival.score + ") ile anlaşmayı tercih etti.");

    return {
      accepted: accepted,
      myTotal: myTotal,
      baseExpect: baseExpect,
      clubExpect: effectiveExpect,
      crisisDiscount: situation.discount,
      situation: situation,
      chancePct: chancePct,
      bestRival: bestRival,
      rivals: rivals,
      boardMsg: boardMsg,
      breakdown: {
        success: Math.round(successScore),
        rep: Math.round(repScore),
        auth: Math.round(authScore),
        lic: Math.round(licScore),
        ovr: Math.round(ovrScore)
      }
    };
  }

  function previewMatch(targetClub) {
    var profile = (BRIDGE && BRIDGE.getManagerProfile) ? BRIDGE.getManagerProfile() : {
      trophies: 0, reputation: 45, authority: 50, licenseIdx: 1, ovr: 40, winRate: 45
    };
    var successScore = Math.min(100, (profile.trophies * 18) + (profile.winRate * 0.55) + 18);
    var repScore = Math.min(100, Math.max(10, profile.reputation));
    var authScore = Math.min(100, Math.max(10, profile.authority));
    var licScore = Math.min(100, Math.round((profile.licenseIdx / 9) * 100));
    var ovrScore = Math.min(100, Math.max(10, profile.ovr));
    var myTotal = Math.round(successScore * 0.36 + repScore * 0.21 + authScore * 0.15 + licScore * 0.14 + ovrScore * 0.14);

    var avgFn = BRIDGE && BRIDGE.teamAverageOvr ? BRIDGE.teamAverageOvr : function () { return 68; };
    var clubAvg = avgFn(targetClub);
    var isTopLeague = (targetClub.league === "Trendyol Süper Lig" || targetClub.league === "Serie A" || targetClub.league === "Ligue 1");
    var baseExpect = Math.min(90, Math.max(42, Math.round((clubAvg - 52) * 2.05 + (isTopLeague ? 14 : 4))));
    var situation = getClubSituation(targetClub);
    var effectiveExpect = Math.max(30, baseExpect - situation.discount);
    var hardMin = hardMinProfileFor(targetClub);
    var belowHardFloor = (hardMin > 0 && myTotal < hardMin);
    var eliteBlocked = belowHardFloor || (clubAvg >= 74 && myTotal < 62 && situation.level < 3);
    var diff = myTotal - effectiveExpect;
    var chancePct = belowHardFloor
      ? 0
      : eliteBlocked
        ? Math.max(2, Math.min(12, Math.round(8 + diff * 0.4)))
        : Math.max(4, Math.min(94, Math.round(46 + diff * 3.4 + (situation.level >= 2 ? 7 : 0))));
    return { myTotal: myTotal, baseExpect: baseExpect, effectiveExpect: effectiveExpect, situation: situation, chancePct: chancePct };
  }

  function renderJobCardsHtml(clubs) {
    if (!clubs.length) {
      var totalVac = vacantClubs().length;
      if (!totalVac) {
        return '<div class="scout-current-empty">Şu an tüm kulüplerin teknik direktörü görevde. Gün ilerleterek görevden ayrılan kulüpleri takip edebilirsin.</div>';
      }
      return '<div class="scout-current-empty">Bu lig filtresinde açık kulüp bulunmuyor.</div>';
    }
    var avgFn = BRIDGE && BRIDGE.teamAverageOvr ? BRIDGE.teamAverageOvr : function () { return 68; };
    var logoFn = BRIDGE && BRIDGE.localTeamLogo ? BRIDGE.localTeamLogo : function () { return ""; };
    var curDay = BRIDGE && BRIDGE.dayOffset ? BRIDGE.dayOffset() : 0;

    return clubs.map(function (t) {
      var avg = Math.round(avgFn(t));
      var info = previewMatch(t);
      var appliedDay = APPLIED_CLUB_IDS[String(t.id)];
      var onCooldown = (typeof appliedDay === "number" && (curDay - appliedDay) < 14);
      var daysLeft = (typeof t.tdVacantUntil === "number") ? Math.max(1, Math.round(t.tdVacantUntil - curDay)) : null;
      var daysHtml = daysLeft !== null ? '<span class="jm-days-left">' + daysLeft + ' gün</span>' : '';
      var logo = logoFn(t);
      var sit = info.situation;

      var hardMin = hardMinProfileFor(t);
      var barText = (hardMin > 0 && info.myTotal < hardMin)
        ? "Alt Sınır " + hardMin + " (Yetersiz)"
        : (sit.discount > 0
          ? "Baraj " + info.effectiveExpect + " <span class=\"jm-disc\">(-" + sit.discount + " kriz)</span>"
          : "Baraj " + info.effectiveExpect);
      var chanceCls = info.chancePct >= 65 ? "is-high" : info.chancePct >= 38 ? "is-mid" : "is-low";

      var btnHtml = onCooldown
        ? '<span class="scout-mine-badge">REDDEDİLDİ</span>'
        : '<button type="button" class="scout-deal-btn" data-job-apply="' + esc(t.id) + '">BAŞVUR</button>';

      return '<div class="scout-row jm-job-row ' + sit.cls + '">' +
        (logo ? '<img class="scout-avatar" src="' + esc(logo) + '" alt="" style="object-fit:contain;background:rgba(12,16,24,0.6);padding:4px;">' : '<span class="scout-avatar ym-staff-av">TD</span>') +
        '<span class="scout-row-info">' +
          '<span class="scout-row-head">' +
            '<span class="scout-name">' + esc(t.name) + '</span>' +
            '<span class="jm-sit-badge ' + sit.cls + '">' + esc(sit.label) + '</span>' +
            daysHtml +
            '<span class="jm-chance ' + chanceCls + '">%' + info.chancePct + '</span>' +
          '</span>' +
          '<span class="scout-meta">' + esc(t.league || "") + ' · Ort. OVR ' + avg + ' · Bütçe ' + fmtMoney(t.budget || 0) + ' · ' + barText + '</span>' +
          '<span class="jm-reason">' + esc(sit.reason) + '</span>' +
        '</span>' +
        btnHtml +
      '</div>';
    }).join("");
  }

  function filteredVacantClubs() {
    var clubs = vacantClubs();
    if (JOB_LEAGUE_FILTER !== "all") {
      clubs = clubs.filter(function (t) { return t.league === JOB_LEAGUE_FILTER; });
    }
    // Önce en kritik olanlar ve en yüksek kabul şanslı olanlar
    return clubs.sort(function (a, b) {
      var sa = previewMatch(a), sb = previewMatch(b);
      if (sb.situation.level !== sa.situation.level) return sb.situation.level - sa.situation.level;
      return sb.chancePct - sa.chancePct;
    });
  }

  function renderLeagueFilterPills() {
    return LEAGUE_FILTERS.map(function (f) {
      return '<button type="button" class="ym-filter-pill' + (JOB_LEAGUE_FILTER === f.k ? " active" : "") + '" data-job-league="' + esc(f.k) + '">' + esc(f.l) + '</button>';
    }).join("");
  }

  function renderJobsList(vacCount) {
    var cntEl = $("ymJobsCount");
    if (cntEl) cntEl.textContent = (vacCount || 0) + " kulüp";
    var fp = $("ymJobsFilterPills");
    if (fp) fp.innerHTML = renderLeagueFilterPills();
    var list = $("ymJobsList");
    if (!list) return;
    list.innerHTML = renderJobCardsHtml(filteredVacantClubs());
  }

  function refreshUhScrollSoon() {
    setTimeout(function () { if (UH_SCROLL && UH_SCROLL.refresh) UH_SCROLL.refresh(); }, 60);
    setTimeout(function () { if (UH_SCROLL && UH_SCROLL.refresh) UH_SCROLL.refresh(); }, 350);
  }

  /* Kulüpsüz ana menü (dashboard) — YALNIZ iş teklifleri & açık kulüpler (scroll.js destekli) */
  function renderUnemployedHub() {
    var head = $("uhHeader");
    var toolbar = $("uhToolbar");
    var list = $("uhJobList");
    if (!head || !toolbar || !list) return;

    var clubs = filteredVacantClubs();
    var allVac = vacantClubs().length;
    var profile = (BRIDGE && BRIDGE.getManagerProfile) ? BRIDGE.getManagerProfile() : {
      trophies: 0, reputation: 45, authority: 50, licenseIdx: 1, ovr: 40, winRate: 45
    };
    var mgrName = (BRIDGE && BRIDGE.getManagerName) ? BRIDGE.getManagerName() : "Menajer";
    var myScore = Math.round(
      Math.min(100, (profile.trophies * 18) + (profile.winRate * 0.55) + 18) * 0.36 +
      Math.min(100, Math.max(10, profile.reputation)) * 0.21 +
      Math.min(100, Math.max(10, profile.authority)) * 0.15 +
      Math.min(100, Math.round((profile.licenseIdx / 9) * 100)) * 0.14 +
      Math.min(100, Math.max(10, profile.ovr)) * 0.14
    );

    head.innerHTML =
      '<div class="uh-title-wrap">' +
        '<div class="uh-kicker">KULÜPSÜZ · İŞ PAZARI</div>' +
        '<h2 class="uh-title">Açık Teknik Direktörlük İlanları</h2>' +
        '<p class="uh-sub">' + esc(mgrName) + ' · Sağ üstten gün ilerleterek yeni ilanları takip edebilirsin.</p>' +
      '</div>' +
      '<div class="uh-stats">' +
        '<div class="uh-stat"><span>PUAN</span><b>' + myScore + '</b></div>' +
        '<div class="uh-stat"><span>İTİBAR</span><b>' + Math.round(profile.reputation) + '</b></div>' +
        '<div class="uh-stat"><span>LİSANS</span><b>' + profile.licenseIdx + '/9</b></div>' +
        '<div class="uh-stat"><span>AÇIK</span><b>' + allVac + '</b></div>' +
      '</div>';

    toolbar.innerHTML =
      '<div class="ym-filters">' + renderLeagueFilterPills() + '</div>' +
      '<span class="uh-meta-pill">' + clubs.length + ' ilan listeleniyor</span>';

    list.innerHTML = renderJobCardsHtml(clubs);
    refreshUhScrollSoon();
  }

  function renderStaffScreen() {
    var bEl = $("staffBudgetVal");
    var club = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    if (bEl && club) bEl.textContent = "Kasa: " + fmtMoney(club.budget || 0);

    var vacCount = vacantClubs().length;
    var tabsEl = $("ymMainTabs");
    if (tabsEl) {
      tabsEl.querySelectorAll("[data-ym-tab]").forEach(function (b) {
        var tk = b.getAttribute("data-ym-tab");
        b.classList.toggle("active", tk === ACTIVE_TAB);
        if (tk === "jobs") b.textContent = "Açık Kulüpler (" + vacCount + ")";
      });
    }

    var sp = $("ymStaffPane"), jp = $("ymJobsPane");
    if (sp) sp.style.display = ACTIVE_TAB === "staff" ? "" : "none";
    if (jp) jp.style.display = ACTIVE_TAB === "jobs" ? "" : "none";

    if (ACTIVE_TAB === "jobs") {
      renderJobsList(vacCount);
      return;
    }

    var curWrap = $("staffCurrentWrap");
    if (curWrap) {
      curWrap.innerHTML = ["doctor", "coach", "assistant"].map(function (rk) {
        var meta = ROLE_META[rk];
        var h = HIRED[rk];
        if (h) {
          return '<div class="scout-slot">' +
            '<div class="scout-slot-head">' + esc(meta.title.toUpperCase()) + '</div>' +
            '<div class="scout-current-card" style="cursor:default">' +
              staffPhotoHtml(h, 'scout-avatar') +
              '<span class="scout-main">' +
                '<span class="scout-name">' + esc(h.name) + '</span>' +
                '<span class="scout-stars">' + starsHtml(h.stars) + '</span>' +
                '<span class="scout-meta">' + esc(meta.effectFn(h.stars)) + ' · ' + fmtMoney(h.salary_eur) + '/yıl</span>' +
              '</span>' +
              '<button type="button" class="ym-rel-btn" data-release-staff="' + rk + '">AYIR</button>' +
            '</div>' +
          '</div>';
        }
        return '<div class="scout-slot">' +
          '<div class="scout-slot-head">' + esc(meta.title.toUpperCase()) + '</div>' +
          '<div class="scout-current-empty">' + esc(meta.title) + ' yuvası boş — aşağıdan 1–10 yıldızlı aday seç.</div>' +
        '</div>';
      }).join("");
    }

    var filterBar = $("staffFilterPills");
    if (filterBar) {
      var tabs = [
        { k: "all", l: "Tümü" },
        { k: "doctor", l: "Doktor" },
        { k: "coach", l: "Antrenör" },
        { k: "assistant", l: "Yardımcı Antrenör" }
      ];
      filterBar.innerHTML = tabs.map(function (t) {
        return '<button type="button" class="ym-filter-pill' + (FILTER_ROLE === t.k ? " active" : "") + '" data-staff-filter="' + t.k + '">' + esc(t.l) + '</button>';
      }).join("");
    }

    var list = $("staffMarketList");
    if (list) {
      var items = MARKET.filter(function (c) { return FILTER_ROLE === "all" || c.role === FILTER_ROLE; });
      list.innerHTML = items.map(function (c) {
        var cur = HIRED[c.role];
        var isSame = cur && cur.key === c.key;
        var actionHtml = isSame
          ? '<span class="scout-mine-badge">KULÜBÜMÜZDE</span>'
          : '<button type="button" class="scout-deal-btn" data-staff-cand="' + esc(c.key) + '">ANLAŞMA</button>';
        return '<div class="scout-row' + (isSame ? " is-mine" : "") + '">' +
          staffPhotoHtml(c, 'scout-avatar') +
          '<span class="scout-row-info">' +
            '<span class="scout-row-head">' +
              '<span class="scout-name">' + esc(c.name) + '</span>' +
              '<span class="scout-stars">' + starsHtml(c.stars) + '</span>' +
            '</span>' +
            '<span class="scout-meta">' + esc(c.roleTitle) + ' (' + esc(c.nationality) + ') · ' + c.exp + ' yıl deneyim · ' + esc(c.effectText) + '</span>' +
          '</span>' +
          actionHtml +
        '</div>';
      }).join("");
    }
  }

  function applyToClub(clubId) {
    var clubs = vacantClubs();
    var target = null;
    for (var i = 0; i < clubs.length; i++) {
      if (String(clubs[i].id) === String(clubId)) { target = clubs[i]; break; }
    }
    if (!target) return;

    var res = evaluateApplication(target);
    APPLIED_CLUB_IDS[String(target.id)] = (BRIDGE && BRIDGE.dayOffset) ? BRIDGE.dayOffset() : 0;
    PENDING_JOB_CLUB = res.accepted ? target : null;

    var m = $("jobApplyModal");
    if (!m) return;
    if ($("jobApplyTitle")) $("jobApplyTitle").textContent = res.accepted ? "TEKLİF KABUL EDİLDİ" : "BAŞVURU REDDEDİLDİ";
    if ($("jobApplyClub")) $("jobApplyClub").textContent = target.name + " (" + (target.league || "") + " · " + res.situation.label + ")";
    if ($("jobApplyFacts")) {
      var barLine = res.crisisDiscount > 0
        ? res.clubExpect + " (Normal: " + res.baseExpect + ", -" + res.crisisDiscount + " kriz)"
        : String(res.clubExpect);
      $("jobApplyFacts").innerHTML =
        '<div class="release-fact"><span>Senin Puanın / Kabul Şansı</span><b>' + res.myTotal + ' / 100 · %' + res.chancePct + '</b></div>' +
        '<div class="release-fact"><span>Kulüp Barajı</span><b>' + esc(barLine) + '</b></div>' +
        '<div class="release-fact"><span>Başarı · İtibar · Otorite</span><b>' + res.breakdown.success + ' · ' + res.breakdown.rep + ' · ' + res.breakdown.auth + '</b></div>' +
        '<div class="release-fact"><span>En Güçlü Rakip Aday</span><b>' + esc(res.bestRival.name) + ' (' + res.bestRival.score + ')</b></div>';
    }
    if ($("jobApplyMsg")) $("jobApplyMsg").textContent = res.boardMsg;
    var accBtn = $("jobApplyAcceptBtn");
    if (accBtn) accBtn.style.display = res.accepted ? "" : "none";

    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
    renderJobsList(vacantClubs().length);
    renderUnemployedHub();
  }

  function closeJobApplyModal() {
    var m = $("jobApplyModal");
    if (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }
  }

  function confirmAcceptJob() {
    var target = PENDING_JOB_CLUB;
    if (!target) return;
    closeJobApplyModal();

    var hasClub = !!(BRIDGE && BRIDGE.myClub && BRIDGE.myClub());
    var trust = (hasClub && BRIDGE && BRIDGE.boardTrust) ? BRIDGE.boardTrust() : 50;
    if (hasClub && trust > 90) {
      openBoardTalkModal(target, trust);
    } else {
      executeClubTransfer(target);
    }
  }

  function openBoardTalkModal(targetClub, trust) {
    var m = $("boardTalkModal");
    if (!m) { executeClubTransfer(targetClub); return; }
    var curClub = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    if ($("boardTalkSub")) $("boardTalkSub").textContent = (curClub ? curClub.name : "Kulüp") + " Yönetim Kurulu";
    if ($("boardTalkTrustBadge")) $("boardTalkTrustBadge").textContent = "Yönetim Güveni: %" + Math.round(trust);
    if ($("boardTalkQ")) {
      $("boardTalkQ").textContent =
        "Hocam, " + targetClub.name + " ile görüştüğünü ve anlaşmaya vardığını duyduk. " +
        "Yönetim olarak sana güvenimiz %" + Math.round(trust) + " seviyesinde — taraftar da yönetim de seninle yola devam etmek istiyor. " +
        "Gitme kararından vazgeçip kulübümüzde kalmanı rica ediyoruz. Kararın nedir?";
    }
    var ans = $("boardTalkAnswers");
    if (ans) {
      ans.innerHTML =
        '<button type="button" class="basin-ans" data-bt-choice="stay">“Güveniniz benim için çok değerli. Kulübümde kalıyorum, yarım kalan işimiz var.”</button>' +
        '<button type="button" class="basin-ans" data-bt-choice="go1">“Desteğiniz için teşekkür ederim ama yeni bir meydan okumaya gitmek istiyorum — hoşça kalın.”</button>' +
        '<button type="button" class="basin-ans" data-bt-choice="go2">“Kararım net, ' + esc(targetClub.name) + ' teklifini kabul edip ayrılıyorum.”</button>';
      ans.onclick = function (e) {
        var btn = e.target.closest ? e.target.closest("[data-bt-choice]") : null;
        if (!btn) return;
        var ch = btn.getAttribute("data-bt-choice");
        m.classList.remove("open");
        m.setAttribute("aria-hidden", "true");
        if (ch === "stay") {
          PENDING_JOB_CLUB = null;
          showToast("Yönetimin güveniyle kulübünde kalmaya karar verdin!");
        } else {
          executeClubTransfer(targetClub);
        }
      };
    }
    m.classList.add("open");
    m.setAttribute("aria-hidden", "false");
  }

  function executeClubTransfer(targetClub) {
    if (!targetClub) return;
    targetClub.tdVacant = false;
    targetClub.tdVacantUntil = null;
    targetClub.tdCrisisLevel = 0;
    targetClub.tdVacantReason = "";
    PENDING_JOB_CLUB = null;
    APPLIED_CLUB_IDS = {};
    ACTIVE_TAB = "staff";
    JOB_LEAGUE_FILTER = "all";
    if (BRIDGE && BRIDGE.switchMyClubTo) BRIDGE.switchMyClubTo(targetClub);
  }

  function openDealModal(candKey) {
    var cand = null;
    for (var i = 0; i < MARKET.length; i++) if (MARKET[i].key === candKey) { cand = MARKET[i]; break; }
    if (!cand) return;
    if (HIRED[cand.role] && HIRED[cand.role].key === cand.key) {
      showToast(cand.name + " zaten kulübünde görevde.");
      return;
    }
    ACTIVE_DEAL = cand;
    DEAL_SAL = cand.salary_eur;
    DEAL_YEARS = 2;
    renderDealModal();
    var m = $("staffDealModal");
    if (m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
  }

  function closeDealModal() {
    var m = $("staffDealModal");
    if (m) { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }
    ACTIVE_DEAL = null;
  }

  function renderDealModal() {
    if (!ACTIVE_DEAL) return;
    var c = ACTIVE_DEAL;
    if ($("staffDealTitle")) $("staffDealTitle").textContent = c.roleTitle.toUpperCase() + " ANLAŞMASI";
    if ($("staffDealPhoto")) {
      if (c.photo) { $("staffDealPhoto").src = c.photo; $("staffDealPhoto").style.display = ""; }
      else { $("staffDealPhoto").style.display = "none"; }
    }
    if ($("staffDealName")) $("staffDealName").textContent = c.name + " (" + c.nationality + ")";
    if ($("staffDealStars")) $("staffDealStars").innerHTML = starsHtml(c.stars);
    if ($("staffDealEffect")) $("staffDealEffect").textContent = c.effectText;
    if ($("staffDealDemand")) $("staffDealDemand").textContent = fmtMoney(c.salary_eur) + " / yıl";
    if ($("staffSalVal")) $("staffSalVal").textContent = fmtMoney(DEAL_SAL) + " / yıl";
    if ($("staffDealFeedback")) $("staffDealFeedback").textContent = "";
    var yp = $("staffYearPills");
    if (yp) {
      yp.innerHTML = [1, 2, 3].map(function (y) {
        return '<button type="button" class="sd-year-pill' + (DEAL_YEARS === y ? " active" : "") + '" data-staff-year="' + y + '">' + y + ' Yıl</button>';
      }).join("");
    }
  }

  function submitDeal() {
    if (!ACTIVE_DEAL) return;
    var c = ACTIVE_DEAL;
    var minAccept = Math.round(c.salary_eur * (DEAL_YEARS >= 3 ? 0.90 : DEAL_YEARS === 2 ? 0.94 : 0.98));
    if (DEAL_SAL < minAccept) {
      if ($("staffDealFeedback")) {
        $("staffDealFeedback").textContent = c.name + ": “Bu maaş beklentimin altında — en az " + fmtMoney(minAccept) + "/yıl isterim.”";
      }
      return;
    }
    var club = BRIDGE && BRIDGE.myClub ? BRIDGE.myClub() : null;
    if (club && BRIDGE.spendBudget) {
      var signCost = Math.round(DEAL_SAL * 0.25);
      if ((club.budget || 0) < signCost) {
        if ($("staffDealFeedback")) $("staffDealFeedback").textContent = "Kasa yetersiz (" + fmtMoney(signCost) + " imza bedeli gerekir).";
        return;
      }
      BRIDGE.spendBudget(club, signCost);
    }
    HIRED[c.role] = {
      key: c.key, role: c.role, roleTitle: c.roleTitle, name: c.name,
      nationality: c.nationality, stars: c.stars, salary_eur: DEAL_SAL,
      years: DEAL_YEARS, photo: c.photo || "", badge: c.badge, effectText: c.effectText
    };
    closeDealModal();
    renderStaffScreen();
    refreshScrollSoon();
    if (BRIDGE && BRIDGE.refreshStaffUI) BRIDGE.refreshStaffUI();
    showToast(c.name + " (" + c.roleTitle + " · " + c.stars + "★) göreve başladı!");
  }

  function releaseStaff(rk) {
    if (!HIRED[rk]) return;
    var old = HIRED[rk];
    HIRED[rk] = null;
    renderStaffScreen();
    refreshScrollSoon();
    if (BRIDGE && BRIDGE.refreshStaffUI) BRIDGE.refreshStaffUI();
    showToast(old.name + " ile yollar ayrıldı.");
  }

  function tickVacancies() {
    if (!BRIDGE || !BRIDGE.allTeams || !BRIDGE.dayOffset || !BRIDGE.hireAI) return;
    var d = BRIDGE.dayOffset();
    var all = BRIDGE.allTeams() || [];
    var my = BRIDGE.myClub ? BRIDGE.myClub() : null;
    all.forEach(function (t) {
      if (t && t.tdVacant && typeof t.tdVacantUntil === "number" && d >= t.tdVacantUntil) {
        t.tdVacant = false;
        t.tdVacantUntil = null;
        t.tdCrisisLevel = 0;
        t.tdVacantReason = "";
        delete APPLIED_CLUB_IDS[String(t.id)];
        BRIDGE.hireAI(t);
      }
    });
    // Yeni açık kulüpler rastgele değil, yalnızca gerçek kovulmalar/ayrılıklarla açılır.
    if (!my) renderUnemployedHub();
  }

  function bindUI() {
    var mgmtCard = $("dashManagementCard");
    if (mgmtCard) mgmtCard.addEventListener("click", function () { openStaffScreen("staff"); });

    var staffBack = $("staffBack");
    if (staffBack) staffBack.addEventListener("click", function () {
      if (BRIDGE && BRIDGE.goBack) BRIDGE.goBack("dashboardScreen");
    });

    document.addEventListener("click", function (e) {
      var ymTab = e.target.closest ? e.target.closest("[data-ym-tab]") : null;
      if (ymTab) {
        ACTIVE_TAB = ymTab.getAttribute("data-ym-tab") || "staff";
        renderStaffScreen();
        if (STAFF_SCROLL && STAFF_SCROLL.reset) STAFF_SCROLL.reset();
        refreshScrollSoon();
        return;
      }
      var fBtn = e.target.closest ? e.target.closest("[data-staff-filter]") : null;
      if (fBtn) {
        FILTER_ROLE = fBtn.getAttribute("data-staff-filter") || "all";
        renderStaffScreen();
        if (STAFF_SCROLL && STAFF_SCROLL.reset) STAFF_SCROLL.reset();
        refreshScrollSoon();
        return;
      }
      var lBtn = e.target.closest ? e.target.closest("[data-job-league]") : null;
      if (lBtn) {
        JOB_LEAGUE_FILTER = lBtn.getAttribute("data-job-league") || "all";
        renderJobsList(vacantClubs().length);
        renderUnemployedHub();
        if (UH_SCROLL && UH_SCROLL.reset) UH_SCROLL.reset();
        refreshUhScrollSoon();
        return;
      }
      var cBtn = e.target.closest ? e.target.closest("[data-staff-cand]") : null;
      if (cBtn) {
        openDealModal(cBtn.getAttribute("data-staff-cand"));
        return;
      }
      var jBtn = e.target.closest ? e.target.closest("[data-job-apply]") : null;
      if (jBtn) {
        applyToClub(jBtn.getAttribute("data-job-apply"));
        return;
      }
      var rBtn = e.target.closest ? e.target.closest("[data-release-staff]") : null;
      if (rBtn) {
        e.stopPropagation();
        if (rBtn.getAttribute("data-armed") !== "1") {
          rBtn.setAttribute("data-armed", "1");
          rBtn.textContent = "EMİN MİSİN?";
          setTimeout(function () {
            if (rBtn && rBtn.parentNode) {
              rBtn.removeAttribute("data-armed");
              rBtn.textContent = "AYIR";
            }
          }, 3000);
          return;
        }
        releaseStaff(rBtn.getAttribute("data-release-staff"));
        return;
      }
      var yBtn = e.target.closest ? e.target.closest("[data-staff-year]") : null;
      if (yBtn) {
        DEAL_YEARS = parseInt(yBtn.getAttribute("data-staff-year"), 10) || 2;
        renderDealModal();
        return;
      }
    });

    var minus = $("staffSalMinus");
    if (minus) minus.addEventListener("click", function () { DEAL_SAL = Math.max(15000, DEAL_SAL - 5000); renderDealModal(); });
    var plus = $("staffSalPlus");
    if (plus) plus.addEventListener("click", function () { DEAL_SAL += 5000; renderDealModal(); });
    var cancel = $("staffDealCancelBtn");
    if (cancel) cancel.addEventListener("click", closeDealModal);
    var go = $("staffDealBtn");
    if (go) go.addEventListener("click", submitDeal);

    var jCancel = $("jobApplyCancelBtn");
    if (jCancel) jCancel.addEventListener("click", closeJobApplyModal);
    var jAccept = $("jobApplyAcceptBtn");
    if (jAccept) jAccept.addEventListener("click", confirmAcceptJob);

    if (window.CustomScroll && $("staffScroll") && $("staffContent") && $("staffThumb")) {
      try { STAFF_SCROLL = new window.CustomScroll($("staffScroll"), $("staffContent"), $("staffThumb")); } catch (e) {}
    }
    if (window.CustomScroll && $("uhScroll") && $("uhScrollContent") && $("uhScrollThumb")) {
      try { UH_SCROLL = new window.CustomScroll($("uhScroll"), $("uhScrollContent"), $("uhScrollThumb")); } catch (e) {}
    }
  }

  function resetForNewCareer() {
    MARKET = [];
    HIRED = { doctor: null, coach: null, assistant: null };
    FILTER_ROLE = "all";
    JOB_LEAGUE_FILTER = "all";
    ACTIVE_TAB = "staff";
    ACTIVE_DEAL = null;
    PENDING_JOB_CLUB = null;
    APPLIED_CLUB_IDS = {};
  }

  function initCareer(bridge) {
    if (bridge) BRIDGE = bridge;
    HIRED = { doctor: null, coach: null, assistant: null };
    ACTIVE_TAB = "staff";
    JOB_LEAGUE_FILTER = "all";
    APPLIED_CLUB_IDS = {};
    buildMarket();
  }

  window.YONETIM_MERKEZI = {
    setBridge: function (b) { BRIDGE = b; },
    initCareer: initCareer,
    resetForNewCareer: resetForNewCareer,
    openManagementScreen: openManagementScreen,
    openStaffScreen: openStaffScreen,
    tickVacancies: tickVacancies,
    seedInitialVacancies: seedInitialVacancies,
    renderUnemployedHub: renderUnemployedHub,
    getClubSituation: getClubSituation,
    evaluateApplication: evaluateApplication,
    vacantClubs: vacantClubs,
    getStaff: function (role) { return HIRED[role] || null; },
    getAllHired: function () { return HIRED; },
    doctorStars: function () { return HIRED.doctor ? HIRED.doctor.stars : 0; },
    coachStars: function () { return HIRED.coach ? HIRED.coach.stars : 0; },
    assistantStars: function () { return HIRED.assistant ? HIRED.assistant.stars : 0; },
    getMarket: function () { return MARKET; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindUI);
  } else {
    bindUI();
  }
})();
