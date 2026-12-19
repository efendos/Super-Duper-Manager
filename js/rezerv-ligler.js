(function () {
  "use strict";
  /* İtalya Serie C (4 takım) ve Fransa National (4 takım) rezerv lig havuzu.
     Bu kulüpler AI transfer piyasasında aktif yer alır ve sezon sonunda en alt
     oynanabilir ligden (Serie B / Ligue 2) küme düşen takımların yerine en yüksek
     kadro gücüne (OVR) göre üst lige terfi eder. */

  var IT_TEAMS = [
    { id: 910001, code: "SC01", name: "Ternana", slug: "ternana", city: "Terni", league: "Serie C", ligCode: "SC", country: "İtalya", base: 62.0, budget: 1850000, coach: "Fabio Liverani" },
    { id: 910002, code: "SC02", name: "Perugia", slug: "perugia", city: "Perugia", league: "Serie C", ligCode: "SC", country: "İtalya", base: 61.5, budget: 1650000, coach: "Vincenzo Cangelosi" },
    { id: 910003, code: "SC03", name: "Triestina", slug: "triestina", city: "Trieste", league: "Serie C", ligCode: "SC", country: "İtalya", base: 61.0, budget: 1550000, coach: "Attilio Tesser" },
    { id: 910004, code: "SC04", name: "SPAL", slug: "spal", city: "Ferrara", league: "Serie C", ligCode: "SC", country: "İtalya", base: 60.5, budget: 1450000, coach: "Francesco Baldini" }
  ];

  var FR_TEAMS = [
    { id: 920001, code: "FN01", name: "SC Bastia", slug: "sc-bastia", city: "Bastia", league: "National", ligCode: "FN", country: "Fransa", base: 62.5, budget: 1950000, coach: "Benoît Tavenot" },
    { id: 920002, code: "FN02", name: "SM Caen", slug: "sm-caen", city: "Caen", league: "National", ligCode: "FN", country: "Fransa", base: 62.0, budget: 1800000, coach: "Maxime d'Ornano" },
    { id: 920003, code: "FN03", name: "Valenciennes FC", slug: "valenciennes-fc", city: "Valenciennes", league: "National", ligCode: "FN", country: "Fransa", base: 61.0, budget: 1550000, coach: "Stéphane Moulin" },
    { id: 920004, code: "FN04", name: "LB Châteauroux", slug: "lb-chateauroux", city: "Châteauroux", league: "National", ligCode: "FN", country: "Fransa", base: 60.5, budget: 1400000, coach: "Cris" }
  ];

  var IT_FIRST = ["Marco", "Luca", "Matteo", "Alessandro", "Lorenzo", "Andrea", "Davide", "Simone", "Federico", "Riccardo", "Gabriele", "Tommaso", "Filippo", "Emanuele", "Daniele", "Giacomo", "Michele", "Stefano", "Nicola", "Christian"];
  var IT_LAST = ["Rossi", "Russo", "Ferrari", "Esposito", "Bianchi", "Romano", "Colombo", "Ricci", "Marino", "Greco", "Bruno", "Gallo", "Conti", "De Luca", "Mancini", "Costa", "Giordano", "Rizzo", "Lombardi", "Moretti"];

  var FR_FIRST = ["Lucas", "Théo", "Hugo", "Léo", "Antoine", "Maxime", "Thomas", "Nicolas", "Julien", "Romain", "Alexandre", "Baptiste", "Clément", "Quentin", "Florian", "Adrien", "Benjamin", "Kevin", "Mathieu", "Dylan"];
  var FR_LAST = ["Martin", "Bernard", "Dubois", "Thomas", "Robert", "Richard", "Petit", "Durand", "Leroy", "Moreau", "Simon", "Laurent", "Lefebvre", "Michel", "Garcia", "David", "Bertrand", "Roux", "Vincent", "Fournier"];

  var POS_CODE = { "Kaleci": "GK", "Stoper": "CB", "Sağ Bek": "RB", "Sol Bek": "LB", "Ön Libero": "DM", "Merkez Orta Saha": "CM", "On Numara": "AM", "Sağ Kanat": "RW", "Sol Kanat": "LW", "Forvet": "ST" };
  var SLOTS = [
    { p: "Kaleci", n: 2 }, { p: "Stoper", n: 4 }, { p: "Sağ Bek", n: 2 }, { p: "Sol Bek", n: 2 },
    { p: "Ön Libero", n: 2 }, { p: "Merkez Orta Saha", n: 3 }, { p: "On Numara", n: 1 },
    { p: "Sağ Kanat", n: 2 }, { p: "Sol Kanat", n: 2 }, { p: "Forvet", n: 4 }
  ];

  var TK = ["pas", "uzun_pas", "ara_pas", "sut", "bitiricilik", "kafa_vurusu", "vole", "dripling", "top_kontrolu", "ilk_dokunus", "calim", "ortalar", "duran_top", "korner", "penalti", "kurtaris", "refleks_kurtaris", "cizgi_kurtarisi", "top_tutma", "degaj_isabeti", "uzun_degaj", "yumruklama", "ortalar_hakimiyeti", "top_kapma", "oyun_kurma"];
  var FZ = ["hiz", "hizlanma", "patlayici_guc", "dayaniklilik", "guc", "ziplama", "ceviklik", "denge", "reaksiyon", "esneklik", "koordinasyon", "hava_topu_gucu", "toparlanma", "sprint_dayanikliligi", "mucadele_gucu", "hava_mucadelesi", "vucut_kontrolu"];
  var MN = ["pozisyon_alma", "oyun_gorusu", "karar_alma", "konsantrasyon", "sogukkanlilik", "calisma_azmi", "takim_oyunu", "tutarlilik", "saha_okuma", "kararlilik", "bos_alan_bulma", "baski_yonetimi", "caliskanlik", "onsezi", "agresiflik", "liderlik", "cesaret"];

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    var s = hash(seed) || 1;
    return function () {
      s = (s + 1831565813) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length)]; }
  function ri(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }

  function makeStats(pos, base, r) {
    var st = { teknik: {}, fiziksel: {}, mental: {} };
    var gk = pos === "Kaleci";
    var def = pos === "Stoper" || pos === "Sağ Bek" || pos === "Sol Bek";
    var mid = pos === "Ön Libero" || pos === "Merkez Orta Saha" || pos === "On Numara";
    var wing = pos === "Sağ Kanat" || pos === "Sol Kanat";
    var fw = pos === "Forvet";
    TK.forEach(function (k) {
      var off = 0;
      if (k.indexOf("kurtaris") >= 0 || k === "top_tutma" || k === "degaj_isabeti" || k === "uzun_degaj" || k === "yumruklama" || k === "ortalar_hakimiyeti") off = gk ? 9 : -19;
      else if (k === "bitiricilik" || k === "sut" || k === "vole" || k === "kafa_vurusu" || k === "penalti") off = fw ? 7 : wing ? 3 : mid ? -1 : -9;
      else if (k === "dripling" || k === "calim") off = wing ? 6 : fw ? 4 : mid ? 2 : -7;
      else if (k === "pas" || k === "ara_pas" || k === "oyun_kurma") off = mid ? 5 : gk ? -10 : 0;
      else if (k === "ortalar") off = wing ? 6 : def ? 2 : 0;
      else if (k === "top_kapma") off = def ? 6 : mid ? 4 : gk ? 3 : -5;
      else if (k === "uzun_pas" || k === "duran_top" || k === "korner") off = mid ? 2 : 0;
      else off = gk ? -15 : 0;
      st.teknik[k] = clamp(Math.round(base + off + ri(r, -3, 3)), 38, 82);
    });
    FZ.forEach(function (k) {
      var off = 0;
      if (k === "hiz" || k === "hizlanma" || k === "patlayici_guc") off = wing ? 5 : def ? 1 : fw ? 3 : 0;
      else if (k === "guc" || k === "mucadele_gucu" || k === "hava_mucadelesi") off = def || fw ? 4 : 0;
      else if (k === "dayaniklilik" || k === "sprint_dayanikliligi") off = mid ? 4 : 1;
      else if (k === "reaksiyon") off = gk ? 8 : 1;
      else if (k === "ziplama" || k === "hava_topu_gucu") off = gk || def || fw ? 5 : 0;
      st.fiziksel[k] = clamp(Math.round(base + off + ri(r, -3, 3)), 38, 83);
    });
    MN.forEach(function (k) {
      var off = 0;
      if (k === "pozisyon_alma" || k === "saha_okuma" || k === "onsezi") off = def || mid ? 3 : 1;
      else if (k === "sogukkanlilik" || k === "karar_alma") off = mid || fw ? 2 : 1;
      else if (k === "liderlik") off = ri(r, -4, 5);
      else if (k === "agresiflik") off = def ? 4 : 0;
      else if (k === "takim_oyunu" || k === "caliskanlik" || k === "calisma_azmi") off = 2;
      st.mental[k] = clamp(Math.round(base + off + ri(r, -3, 3)), 38, 83);
    });
    return st;
  }

  function makePlayers(team, ti, firstArr, lastArr, idBase) {
    var r = rng("rezerv-player|" + team.id);
    var used = {};
    var players = [];
    var seq = 0;
    SLOTS.forEach(function (slot) {
      for (var n = 0; n < slot.n; n++) {
        seq++;
        var p = slot.p;
        var age = ri(r, 19, 33);
        var ovr = clamp(Math.round(team.base + ri(r, -4, 4) - (age >= 32 ? 1 : 0)), 52, 70);
        var name = "";
        for (var i = 0; i < 60; i++) {
          var cand = pick(r, firstArr) + " " + pick(r, lastArr);
          if (!used[cand]) { used[cand] = 1; name = cand; break; }
        }
        if (!name) name = pick(r, firstArr) + " " + pick(r, lastArr) + " " + seq;
        var posCode = POS_CODE[p] || "CM";
        var pid = idBase + ti * 100 + seq;
        players.push({
          id: pid,
          fotmob_id: pid,
          name: name,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
          jersey_number: p === "Kaleci" ? (n === 0 ? 1 : 12) : seq,
          position: p,
          position_detail: p,
          position_full: p,
          birth_date: "01.01." + (2026 - age),
          birth_date_iso: (2026 - age) + "-01-01",
          age: age,
          height_cm: p === "Kaleci" ? ri(r, 185, 196) : ri(r, 173, 191),
          birthplace: team.city,
          birthplace_city: team.city,
          birthplace_country: team.country,
          nationality: team.country,
          nationalities: [team.country],
          foot: r() < 0.78 ? "Sağ ayak" : "Sol ayak",
          current_club: team.name,
          joined: "15.07.2026",
          joined_from: null,
          transfer_fee: "Bedelsiz",
          contract_until: "30.06." + (2027 + ri(r, 0, 2)),
          market_value_eur: Math.round(Math.pow(Math.max(1, ovr - 45), 2) * 1800 + ri(r, 0, 40000)),
          loan: { is_loaned: false, parent_club: null, loan_end: null },
          photo_url: null,
          photo_file: null,
          photo_path: null,
          positions_playable: { primary: p, primary_code: posCode, primary_category: p, confidence: "üretilmiş", sources_count: 0, ranked: [{ rank: 1, code: posCode, position: p, category: p, sources: ["Üreteç"] }] },
          ovr: ovr,
          stats: makeStats(p, ovr, r),
          potential: clamp(ovr + ri(r, 1, age <= 23 ? 8 : 3), 54, 77),
          source: "generated-reserve",
          generated: true
        });
      }
    });
    return players;
  }

  function hydrate(list, firstArr, lastArr, idBase) {
    list.forEach(function (t, ti) {
      t.fotmob_id = t.id;
      t.full_name = t.name;
      t.season = "2026-27";
      t.stadium = t.name + " Stadyumu";
      t.stadium_capacity = 9000 + (ti % 4) * 3500;
      t.logo_file = "logo.png";
      t.logo_url = "";
      t.isReservePool = true;
      t.players = makePlayers(t, ti, firstArr, lastArr, idBase);
      t.squad_size = t.players.length;
      t.ovr_summary = {
        average: Math.round((t.players.reduce(function (s, p) { return s + p.ovr; }, 0) / t.players.length) * 10) / 10,
        top_players: t.players.slice().sort(function (a, b) { return b.ovr - a.ovr; }).slice(0, 5).map(function (p) { return { name: p.name, ovr: p.ovr, position: p.position }; })
      };
      t.potential_summary = {
        average: Math.round(t.players.reduce(function (s, p) { return s + p.potential; }, 0) / t.players.length),
        top_growth: []
      };
      t.loaned_out_players = [];
    });
    return list;
  }

  hydrate(IT_TEAMS, IT_FIRST, IT_LAST, 9150000);
  hydrate(FR_TEAMS, FR_FIRST, FR_LAST, 9250000);

  window.SERIE_C_DATABASE = IT_TEAMS;
  window.NATIONAL_FR_DATABASE = FR_TEAMS;

  function registerFixtureCodes(teams) {
    try {
      if (window.FIKSTUR_DATA && window.FIKSTUR_DATA.takimlar) {
        teams.forEach(function (t) {
          window.FIKSTUR_DATA.takimlar[t.code] = {
            ad: t.name,
            game: t.id + "-" + t.slug,
            lig: t.ligCode
          };
        });
      }
    } catch (e) {}
  }
  registerFixtureCodes(IT_TEAMS);
  registerFixtureCodes(FR_TEAMS);

  function isReserveLeague(league) {
    return league === "TFF 2. Lig" || league === "Serie C" || league === "National";
  }

  var cupPointsByCode = {};

  function addCupPoints(code, pts) {
    if (!code) return 0;
    var add = Number(pts) || 0;
    cupPointsByCode[code] = (cupPointsByCode[code] || 0) + add;
    return cupPointsByCode[code];
  }
  function getCupPoints(teamOrCode) {
    var code = typeof teamOrCode === "string" ? teamOrCode : (teamOrCode && teamOrCode.code);
    return (code && cupPointsByCode[code]) ? cupPointsByCode[code] : 0;
  }
  function resetCupPoints() {
    cupPointsByCode = {};
  }
  function promotionScore(team, avgOvrFn) {
    var base = typeof avgOvrFn === "function" ? avgOvrFn(team) : (team && team.base ? team.base : 0);
    var cupPts = getCupPoints(team);
    return base + Math.min(4.5, cupPts * 0.45);
  }

  function pickStrongestReserve(allTeams, leagueName, count, avgOvrFn) {
    var pool = (allTeams || []).filter(function (t) {
      return t && t.league === leagueName && t.players && t.players.length;
    });
    pool.sort(function (a, b) {
      return promotionScore(b, avgOvrFn) - promotionScore(a, avgOvrFn);
    });
    return pool.slice(0, count);
  }

  function handleRelegationDepartures(club, ctx) {
    if (!club || !club.players || !club.players.length) return [];
    ctx = ctx || {};
    var avgOvr = typeof ctx.avgOvr === "number" ? ctx.avgOvr : 65;
    var ovrOf = typeof ctx.ovrOf === "function" ? ctx.ovrOf : function (p) { return p.ovr || 60; };
    var isMyClub = !!ctx.isMyClub;
    var targetLeague = ctx.targetLeague || "alt lig";
    var departing = [];

    club.players.forEach(function (p) {
      if (!p || (p.loan && p.loan.is_loaned) || p.youthAcademy) return;
      var ovr = ovrOf(p);
      var age = p.age || 25;
      var aboveAvg = ovr >= avgOvr + 1.5;
      var primeStar = ovr >= avgOvr && age <= 29;
      if (aboveAvg || (primeStar && Math.random() < 0.45)) {
        p.morale = Math.max(20, (typeof p.morale === "number" ? p.morale : 70) - (aboveAvg ? 26 : 16));
        p.transferListed = true;
        p.wantsToLeave = true;
        p.wantsToLeaveReason = "kume";
        departing.push(p);
      } else {
        p.morale = Math.max(35, (typeof p.morale === "number" ? p.morale : 70) - 8);
      }
    });

    if (isMyClub && departing.length && typeof ctx.pushMessage === "function") {
      departing.slice(0, 5).forEach(function (p) {
        ctx.pushMessage({
          from: p.name + " (" + (p.position || "Oyuncu") + ")",
          subject: "Ayrılmak istiyorum",
          body: club.name + " " + targetLeague + " seviyesine düştü. Kariyerim ve gelişimim için bu sezon sonunda daha üst seviyede bir kulübe transfer olmak istiyorum. Beni transfer listesine koymanızı talep ediyorum."
        });
      });
    }
    return departing;
  }

  window.REZERV_LIGLER = {
    getTeams: function () { return IT_TEAMS.concat(FR_TEAMS); },
    isReserveLeague: isReserveLeague,
    pickStrongestReserve: pickStrongestReserve,
    addCupPoints: addCupPoints,
    getCupPoints: getCupPoints,
    resetCupPoints: resetCupPoints,
    promotionScore: promotionScore,
    handleRelegationDepartures: handleRelegationDepartures,
    registerFixtureCodes: function () {
      registerFixtureCodes(IT_TEAMS);
      registerFixtureCodes(FR_TEAMS);
    }
  };
})();
