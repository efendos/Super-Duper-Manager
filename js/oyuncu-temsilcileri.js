/* ============================================================
   OYUNCU TEMSİLCİLERİ SİSTEMİ — js/oyuncu-temsilcileri.js
   · Oyun başı 750 oyuncu temsilcisi (4 kademe) üretir.
   · Oyuncular kalitelerine göre uygun seviyedeki temsilcilere dağıtılır
     (daha kaliteli oyuncular daha üst seviye temsilcilerle çalışır).
   · Temsilci seviyesine göre sözleşme ve transfer pazarlıkları sertleşir
     (maaş talebi, bonservis kaldıracı, onur sınırı, taviz oranı).
   · Gün ilerledikçe temsilciler oyuncuları kendi bünyelerine katmak için
     rekabet eder ve seviyesi yükselen oyuncuları kapmaya çalışır.
   ============================================================ */
(function () {
  "use strict";

  var AGENT_COUNT = 750;
  var TIER_COUNTS = [
    { tier: 4, label: "Elit Temsilci", count: 60, minR: 82, maxR: 99, capMin: 9, capMax: 15 },
    { tier: 3, label: "Üst Düzey Temsilci", count: 140, minR: 66, maxR: 81, capMin: 7, capMax: 13 },
    { tier: 2, label: "Orta Seviye Temsilci", count: 260, minR: 48, maxR: 65, capMin: 6, capMax: 11 },
    { tier: 1, label: "Gelişmekte Olan Temsilci", count: 290, minR: 25, maxR: 47, capMin: 5, capMax: 10 }
  ];

  var FIRST_TR = [
    "Ahmet", "Mehmet", "Mustafa", "Ali", "Hasan", "Hüseyin", "İbrahim", "Murat", "Emre", "Burak",
    "Can", "Cem", "Deniz", "Eren", "Furkan", "Gökhan", "Hakan", "Kaan", "Kerem", "Mert",
    "Oğuz", "Onur", "Orhan", "Selim", "Serkan", "Sinan", "Tarik", "Tolga", "Uğur", "Volkan",
    "Yusuf", "Zafer", "Barış", "Batuhan", "Berk", "Bora", "Cihan", "Doğan", "Erdem", "Fatih",
    "Halil", "İlker", "Koray", "Levent", "Okan", "Ömer", "Özgür", "Polat", "Rıza", "Tuna"
  ];
  var LAST_TR = [
    "Yılmaz", "Kaya", "Demir", "Şahin", "Çelik", "Yıldız", "Yıldırım", "Öztürk", "Aydın", "Özdemir",
    "Arslan", "Doğan", "Kılıç", "Aslan", "Çetin", "Kara", "Koç", "Kurt", "Özkan", "Şimşek",
    "Polat", "Korkmaz", "Çakır", "Erdoğan", "Güneş", "Aksoy", "Acar", "Bozkurt", "Bulut", "Can",
    "Duman", "Eren", "Güler", "Işık", "Karahan", "Keskin", "Sarı", "Tekin", "Turan", "Ünal"
  ];
  var FIRST_IT_EU = [
    "Marco", "Luca", "Alessandro", "Matteo", "Andrea", "Lorenzo", "Federico", "Davide", "Simone", "Gabriele",
    "Stefano", "Francesco", "Riccardo", "Roberto", "Fabio", "Mino", "Giovanni", "Pietro", "Enrico", "Claudio",
    "Jorge", "Carlos", "Miguel", "Rafael", "Pedro", "Hugo", "Lucas", "Oliver", "Julian", "Jonas",
    "Lukas", "Marc", "Antoine", "Paul", "Thomas", "Daniel", "Kevin", "Sander", "Stefan", "Nikola"
  ];
  var LAST_IT_EU = [
    "Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco",
    "Conti", "De Luca", "Mancini", "Costa", "Giordano", "Rizzo", "Lombardi", "Moretti", "Barbieri", "Fontana",
    "Mendes", "Silva", "Santos", "Alvarez", "Gomez", "Lopez", "Müller", "Weber", "Schmidt", "Wagner",
    "Laurent", "Dubois", "Moreau", "Kovacic", "Petrovic", "Jansen", "De Vries", "Nielsen", "Lindqvist", "Bauer"
  ];
  var AGENCY_SUFFIX = [
    "Sports", "Management", "Pro", "Football", "Talent", "Consulting", "Group", "Agency", "Partners", "Global"
  ];
  var SPECIALTIES = [
    "Maaş Odaklı", "Bonservis Stratejisti", "Yıldız Avcısı", "Genç Yetenek", "Sert Pazarlıkçı", "Dengeli"
  ];

  var BRIDGE = null;
  var AGENTS = [];
  var AGENT_BY_ID = {};
  var PLAYER_AGENT = {};
  var INITIALIZED = false;
  var POACH_SWITCHES = 0;
  var LAST_MYCLUB_MSG_DAY = -99;
  var LAST_NEWS_DAY = -99;

  function rnd(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function playerKey(p) {
    if (!p) return "";
    if (p.id != null) return "id:" + String(p.id);
    return "nm:" + String(p.name || "").toLowerCase() + ":" + String(p.birth_date_iso || p.age || "");
  }

  function playerOVR(p) {
    if (!p) return 60;
    if (typeof window.calculateOVRL === "function") {
      try { return window.calculateOVRL(p); } catch (e) {}
    }
    return typeof p.ovr === "number" ? p.ovr : 60;
  }

  function playerQuality(p) {
    var ovr = playerOVR(p);
    var pot = typeof window.getEffectivePotential === "function" ? window.getEffectivePotential(p) : (p.potential || ovr);
    var age = typeof p.age === "number" ? p.age : 25;
    var youthBonus = age <= 23 ? Math.max(0, (pot - ovr) * 0.55) : Math.max(0, (pot - ovr) * 0.2);
    return ovr + youthBonus;
  }

  function makeAgentName(idx, tier) {
    var isIntl = (idx % 3 === 0) || (tier === 4 && Math.random() < 0.55);
    var fn = isIntl ? pick(FIRST_IT_EU) : pick(FIRST_TR);
    var ln = isIntl ? pick(LAST_IT_EU) : pick(LAST_TR);
    var base = fn + " " + ln;
    if (tier >= 3 && Math.random() < 0.35) {
      return base + " (" + ln + " " + pick(AGENCY_SUFFIX) + ")";
    }
    return base;
  }

  function generateAgents() {
    AGENTS = [];
    AGENT_BY_ID = {};
    var usedNames = {};
    var seq = 1;

    TIER_COUNTS.forEach(function (cfg) {
      for (var i = 0; i < cfg.count; i++) {
        var rating = rnd(cfg.minR, cfg.maxR);
        var name = makeAgentName(seq, cfg.tier);
        var guard = 0;
        while (usedNames[name] && guard < 12) {
          name = makeAgentName(seq + guard + 7, cfg.tier);
          guard++;
        }
        if (usedNames[name]) name = name + " #" + seq;
        usedNames[name] = 1;

        var id = "AG_" + ("000" + seq).slice(-3);
        var norm = (rating - 25) / 74; // 0.0 .. 1.0
        var ag = {
          id: id,
          name: name,
          tier: cfg.tier,
          tierLabel: cfg.label,
          rating: rating,
          maxClients: rnd(cfg.capMin, cfg.capMax),
          clients: [],
          commissionPct: cfg.tier === 4 ? rnd(9, 12) : cfg.tier === 3 ? rnd(7, 10) : cfg.tier === 2 ? rnd(5, 8) : rnd(4, 6),
          specialty: pick(SPECIALTIES),
          aggression: clamp(0.25 + norm * 0.65 + (Math.random() * 0.1 - 0.05), 0.15, 0.98),
          poachWins: 0
        };
        AGENTS.push(ag);
        AGENT_BY_ID[id] = ag;
        seq++;
      }
    });
  }

  function collectAllPlayers() {
    var out = [];
    var seen = {};
    function pushPlayer(p, team) {
      if (!p) return;
      var k = playerKey(p);
      if (!k || seen[k]) return;
      seen[k] = 1;
      out.push({ p: p, k: k, team: team || null, q: playerQuality(p) });
    }
    if (BRIDGE && typeof BRIDGE.allTeams === "function") {
      (BRIDGE.allTeams() || []).forEach(function (t) {
        if (!t || !Array.isArray(t.players)) return;
        t.players.forEach(function (p) { pushPlayer(p, t); });
      });
    }
    if (BRIDGE && typeof BRIDGE.freeAgents === "function") {
      (BRIDGE.freeAgents() || []).forEach(function (p) { pushPlayer(p, null); });
    }
    return out;
  }

  function assignPlayersInitial() {
    PLAYER_AGENT = {};
    var players = collectAllPlayers();
    if (!players.length || !AGENTS.length) return;

    // Sort players descending by quality score
    players.sort(function (a, b) { return b.q - a.q; });
    // Sort agents descending by rating
    var sortedAgents = AGENTS.slice().sort(function (a, b) { return b.rating - a.rating; });

    // Ensure total capacity covers all players comfortably
    var totalCap = 0;
    for (var i = 0; i < sortedAgents.length; i++) totalCap += sortedAgents[i].maxClients;
    if (totalCap < players.length + 150) {
      var extra = Math.ceil((players.length + 200 - totalCap) / sortedAgents.length);
      for (var j = 0; j < sortedAgents.length; j++) sortedAgents[j].maxClients += extra;
    }

    // Match top players to top agents with realistic slight variance
    var n = players.length;
    var m = sortedAgents.length;
    for (var pi = 0; pi < n; pi++) {
      var item = players[pi];
      var pct = pi / Math.max(1, n - 1); // 0 = best player, 1 = lowest player
      var idealAgentIdx = Math.floor(pct * (m - 1));
      var windowRadius = Math.max(18, Math.floor(m * 0.08));
      var chosen = null;

      // Try up to 10 random picks near idealAgentIdx that have capacity
      for (var tries = 0; tries < 10; tries++) {
        var idx = clamp(idealAgentIdx + rnd(-windowRadius, windowRadius), 0, m - 1);
        var cand = sortedAgents[idx];
        if (cand.clients.length < cand.maxClients) {
          chosen = cand;
          break;
        }
      }
      // Fallback: scan outward from idealAgentIdx
      if (!chosen) {
        for (var off = 0; off < m; off++) {
          var hi = idealAgentIdx + off;
          if (hi < m && sortedAgents[hi].clients.length < sortedAgents[hi].maxClients) { chosen = sortedAgents[hi]; break; }
          var lo = idealAgentIdx - off;
          if (lo >= 0 && sortedAgents[lo].clients.length < sortedAgents[lo].maxClients) { chosen = sortedAgents[lo]; break; }
        }
      }
      if (!chosen) {
        chosen = sortedAgents[idealAgentIdx];
        chosen.maxClients++;
      }
      chosen.clients.push(item.k);
      PLAYER_AGENT[item.k] = chosen.id;
      item.p.agentId = chosen.id;
    }
  }

  function getAgentOfPlayer(p) {
    if (!INITIALIZED) return null;
    if (!p) return null;
    var k = playerKey(p);
    var aid = p.agentId || PLAYER_AGENT[k];
    var ag = aid ? AGENT_BY_ID[aid] : null;
    if (!ag && AGENTS.length) {
      // Late-spawned player (e.g., new free agent / academy regen)
      var q = playerQuality(p);
      var targetTier = q >= 74 ? 4 : q >= 66 ? 3 : q >= 59 ? 2 : 1;
      var pool = AGENTS.filter(function (a) { return a.tier === targetTier && a.clients.length < a.maxClients; });
      if (!pool.length) pool = AGENTS.filter(function (a) { return a.clients.length < a.maxClients; });
      if (!pool.length) pool = AGENTS;
      ag = pick(pool);
      ag.clients.push(k);
      PLAYER_AGENT[k] = ag.id;
      p.agentId = ag.id;
    }
    return ag;
  }

  function getNegotiationModifiers(p, mode) {
    var ag = getAgentOfPlayer(p);
    if (!ag) {
      return {
        agent: null,
        wageDemandMult: 1,
        feeDemandMult: 1,
        floorBump: 0,
        concessionMult: 1,
        patienceLowMult: 1,
        note: ""
      };
    }
    var r = ag.rating; // 25..99
    var norm = (r - 50) / 49; // roughly -0.51 .. +1.0
    var wageDemandMult = 1;
    var feeDemandMult = 1;
    var floorBump = 0;
    var concessionMult = 1;
    var patienceLowMult = 1;

    if (ag.tier === 4) {
      wageDemandMult = 1.09 + ((r - 82) / 17) * 0.08;   // 1.09 .. 1.17
      feeDemandMult = 1.04 + ((r - 82) / 17) * 0.04;    // 1.04 .. 1.08
      floorBump = 0.04;
      concessionMult = 0.78;
      patienceLowMult = 1.15;
    } else if (ag.tier === 3) {
      wageDemandMult = 1.04 + ((r - 66) / 15) * 0.05;   // 1.04 .. 1.09
      feeDemandMult = 1.02 + ((r - 66) / 15) * 0.025;   // 1.02 .. 1.045
      floorBump = 0.02;
      concessionMult = 0.88;
      patienceLowMult = 1.08;
    } else if (ag.tier === 2) {
      wageDemandMult = 1.00 + ((r - 48) / 17) * 0.035;  // 1.00 .. 1.035
      feeDemandMult = 1.00 + ((r - 48) / 17) * 0.015;   // 1.00 .. 1.015
      floorBump = 0;
      concessionMult = 1.00;
      patienceLowMult = 1.00;
    } else {
      wageDemandMult = 0.96 + ((r - 25) / 22) * 0.035;  // 0.96 .. 0.995
      feeDemandMult = 0.98 + ((r - 25) / 22) * 0.02;    // 0.98 .. 1.00
      floorBump = -0.02;
      concessionMult = 1.10;
      patienceLowMult = 0.92;
    }

    if (ag.specialty === "Maaş Odaklı") wageDemandMult += 0.025;
    else if (ag.specialty === "Bonservis Stratejisti") feeDemandMult += 0.025;
    else if (ag.specialty === "Sert Pazarlıkçı") { floorBump += 0.015; concessionMult *= 0.92; }

    var pctBonus = Math.round((wageDemandMult - 1) * 100);
    var pctTxt = pctBonus >= 0 ? ("+%" + pctBonus) : ("%" + pctBonus);
    var note = "Temsilci: " + ag.name + " (" + ag.tierLabel + " · Puan " + ag.rating + " · Pazarlık " + pctTxt + ")";

    return {
      agent: ag,
      wageDemandMult: wageDemandMult,
      feeDemandMult: feeDemandMult,
      floorBump: floorBump,
      concessionMult: concessionMult,
      patienceLowMult: patienceLowMult,
      note: note
    };
  }

  function runCompetitionTick() {
    if (!INITIALIZED || !AGENTS.length) return;
    var players = collectAllPlayers();
    if (!players.length) return;

    var myClub = BRIDGE && typeof BRIDGE.myClub === "function" ? BRIDGE.myClub() : null;
    var day = BRIDGE && typeof BRIDGE.dayOffset === "function" ? BRIDGE.dayOffset() : 0;

    // Each day, ~20 ambitious agents try to poach players underrepresented for their quality
    var attempts = 20;
    for (var a = 0; a < attempts; a++) {
      var challenger = pick(AGENTS);
      if (!challenger || challenger.clients.length >= challenger.maxClients) continue;
      if (Math.random() > challenger.aggression) continue;

      var target = pick(players);
      if (!target || !target.p) continue;
      var curAg = getAgentOfPlayer(target.p);
      if (!curAg || curAg.id === challenger.id) continue;

      // Higher-rated / higher-tier agents poach players whose quality outgrew their current agent
      var idealRatingForPlayer = clamp((target.q - 50) * 2.2 + 30, 25, 98);
      var challengerFit = challenger.rating - curAg.rating;
      if (challenger.tier < curAg.tier) continue;
      if (challenger.tier === curAg.tier && challenger.rating <= curAg.rating + 4) continue;
      if (idealRatingForPlayer < curAg.rating + 3 && Math.random() < 0.75) continue;

      var winProb = clamp(0.12 + (challengerFit / 80) + Math.max(0, (idealRatingForPlayer - curAg.rating) / 60), 0.08, 0.75);
      if (Math.random() > winProb) continue;

      // Execute switch
      var idx = curAg.clients.indexOf(target.k);
      if (idx !== -1) curAg.clients.splice(idx, 1);
      challenger.clients.push(target.k);
      PLAYER_AGENT[target.k] = challenger.id;
      target.p.agentId = challenger.id;
      challenger.poachWins++;
      POACH_SWITCHES++;

      // Notify manager if one of our club's players upgraded to a stronger agent
      if (myClub && target.team === myClub && (day - LAST_MYCLUB_MSG_DAY >= 4)) {
        LAST_MYCLUB_MSG_DAY = day;
        if (BRIDGE && typeof BRIDGE.pushMessage === "function") {
          BRIDGE.pushMessage(
            "Temsilci İletişimi",
            target.p.name + " yeni temsilciyle anlaştı: " + challenger.name,
            "Oyuncumuz " + target.p.name + ", eski temsilcisi " + curAg.name + " (" + curAg.tierLabel + ") ile yollarını ayırıp " +
            challenger.name + " (" + challenger.tierLabel + " · Puan " + challenger.rating + ") ile sözleşme imzaladı.\n\n" +
            "Yeni temsilcisinin yüksek pazarlık gücü nedeniyle gelecek sözleşme veya transfer görüşmelerinde daha sert şartlar masaya gelebilir."
          );
        }
      } else if (playerOVR(target.p) >= 78 && challenger.tier === 4 && (day - LAST_NEWS_DAY >= 7)) {
        LAST_NEWS_DAY = day;
        if (BRIDGE && typeof BRIDGE.pushNews === "function") {
          BRIDGE.pushNews(
            "Menajerlik piyasasında hamle: " + target.p.name,
            (target.team ? target.team.name + " forması giyen " : "") + target.p.name +
            ", temsilcilik rekabetinin ardından " + challenger.name + " (" + challenger.tierLabel + ") bünyesine katıldı."
          );
        }
      }
    }
  }

  function initCareer(bridge) {
    if (bridge) BRIDGE = bridge;
    generateAgents();
    assignPlayersInitial();
    INITIALIZED = true;
    POACH_SWITCHES = 0;
    LAST_MYCLUB_MSG_DAY = -99;
    LAST_NEWS_DAY = -99;
  }

  function resetForNewCareer() {
    AGENTS = [];
    AGENT_BY_ID = {};
    PLAYER_AGENT = {};
    INITIALIZED = false;
    POACH_SWITCHES = 0;
    LAST_MYCLUB_MSG_DAY = -99;
    LAST_NEWS_DAY = -99;
  }

  function setBridge(bridge) {
    BRIDGE = bridge;
  }

  function stats() {
    var tiers = { 1: 0, 2: 0, 3: 0, 4: 0 };
    var clients = 0;
    AGENTS.forEach(function (a) {
      tiers[a.tier] = (tiers[a.tier] || 0) + 1;
      clients += a.clients.length;
    });
    return {
      totalAgents: AGENTS.length,
      tiers: tiers,
      assignedPlayers: clients,
      poachSwitches: POACH_SWITCHES
    };
  }

  window.OYUNCU_TEMSILCI = {
    setBridge: setBridge,
    initCareer: initCareer,
    resetForNewCareer: resetForNewCareer,
    onDayAdvance: runCompetitionTick,
    getAllAgents: function () { return AGENTS; },
    getAgentOfPlayer: getAgentOfPlayer,
    getNegotiationModifiers: getNegotiationModifiers,
    agentSummaryText: function (p) {
      var ag = getAgentOfPlayer(p);
      return ag ? (ag.name + " (" + ag.tierLabel + " · " + ag.rating + ")") : "Temsilcisiz";
    },
    stats: stats
  };
})();
