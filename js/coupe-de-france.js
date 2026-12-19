/* ============================================================
   COUPE DE FRANCE — 2026-27 Resmi Format & Takvim (FFF)
   · Tek maç eleme, beraberlikte uzatma (+1 ilave değişiklik) ve penaltılar
   · Ön Eleme / 7. Tur (16 takım -> 8): 4 National + 4 Ligue 2 + 8 Bölgesel
   · 8. Tur (28 takım -> 14): 8 galip + 14 Ligue 2 + 6 Bölgesel
   · Son 64 (32 takım -> 16): 14 galip + 18 Ligue 1
   · Son 32 (16 -> 8), Son 16 (8 -> 4), Çeyrek Final, Yarı Final
   · Final: Stade de France, Saint-Denis (tarafsız saha, tek maç)
   · Kupa maçları FIKSTUR_DATA.maclar içinde turnuva: "CDF" ile durur.
   ============================================================ */
(function () {
  "use strict";
  var D = window.FIKSTUR_DATA;
  if (!D) return;

  var ID = "CDF";
  var NAME = "Coupe de France";
  var LOGO = "veritabani/ligue-1-2026-27/logo.png";
  var SEASON = D.sezon || "2026-27";
  var NEUTRAL_STADIUM = "Stade de France, Saint-Denis (Tarafsız Saha)";

  var ROUND_DEFS = [
    { idx: 0, key: "t7",  name: "7. Tur (Ön Eleme)", turNo: 1, twoLeg: false, neutral: false, dateLabel: "14-15 Kasım 2026", dates: [{ m: 11, d: 14 }, { m: 11, d: 15 }] },
    { idx: 1, key: "t8",  name: "8. Tur",            turNo: 2, twoLeg: false, neutral: false, dateLabel: "28-29 Kasım 2026", dates: [{ m: 11, d: 28 }, { m: 11, d: 29 }] },
    { idx: 2, key: "r64", name: "Son 64",            turNo: 3, twoLeg: false, neutral: false, dateLabel: "19-21 Aralık 2026", dates: [{ m: 12, d: 19 }, { m: 12, d: 20 }, { m: 12, d: 21 }] },
    { idx: 3, key: "s16", name: "Son 16",            turNo: 4, twoLeg: false, neutral: false, dateLabel: "16-17 Ocak 2027",  dates: [{ m: 1, d: 16 }, { m: 1, d: 17 }] },
    { idx: 4, key: "qf",  name: "Çeyrek Final",      turNo: 5, twoLeg: false, neutral: false, dateLabel: "3-4 Şubat 2027",   dates: [{ m: 2, d: 3 }, { m: 2, d: 4 }] },
    { idx: 5, key: "sf",  name: "Yarı Final",        turNo: 6, twoLeg: false, neutral: false, dateLabel: "2-3 Mart 2027",    dates: [{ m: 3, d: 2 }, { m: 3, d: 3 }] },
    { idx: 6, key: "fin", name: "Final",             turNo: 7, twoLeg: false, neutral: true,  dateLabel: "22 Mayıs 2027",    dates: [{ m: 5, d: 22 }] }
  ];

  var FILLER_NAMES = [
    "FC Versailles", "US Orléans", "US Quevilly-Rouen", "FC Villefranche",
    "US Concarneau", "FC Martigues", "Paris 13 Atletico", "Le Mans FC",
    "AS Beauvais", "FC Rouen", "US Avranches", "Bourg-en-Bresse",
    "SO Cholet", "CS Sedan", "FC Sète", "US Créteil"
  ];

  var state = {
    season: null,
    mode: "knockout",
    rounds: [],
    entryPools: null,
    champion: null
  };

  function codesOf(lig) {
    return Object.keys(D.takimlar || {}).filter(function (k) {
      var t = D.takimlar[k];
      return t && t.game && (t.lig || "SL") === lig;
    });
  }
  function isFiller(code) { return String(code || "").indexOf("CDF_R_") === 0; }
  function teamName(code) {
    var t = D.takimlar && D.takimlar[code];
    return t ? t.ad : String(code || "—");
  }
  function myClub() {
    try {
      if (window.__sdpTest && window.__sdpTest.myClub) return window.__sdpTest.myClub();
      if (window.__GAME_BRIDGE && window.__GAME_BRIDGE.myClub) return window.__GAME_BRIDGE.myClub();
    } catch (e) {}
    return null;
  }
  function myCode() {
    try {
      if (window.FIKSTUR && window.FIKSTUR.myCode) return window.FIKSTUR.myCode();
    } catch (e) {}
    return null;
  }
  function isFrenchCareer() {
    var c = myClub();
    if (!c) return false;
    return c.league === "Ligue 1" || c.league === "Ligue 2" || c.league === "National";
  }
  function currentSeason(fallback) {
    try {
      if (window.FIKSTUR && window.FIKSTUR.activeSeason) return window.FIKSTUR.activeSeason();
    } catch (e) {}
    return fallback || SEASON;
  }
  function seasonStartYear(season) {
    var m = String(season || SEASON).match(/^(\d{4})/);
    return m ? Number(m[1]) : 2026;
  }
  function isoDate(season, month, day) {
    var y0 = seasonStartYear(season);
    var y = month >= 7 ? y0 : (y0 + 1);
    return y + "-" + (month < 10 ? "0" + month : month) + "-" + (day < 10 ? "0" + day : day);
  }
  function rngFor(seedStr) {
    var h = 2166136261;
    var s = String(seedStr || "cdf");
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6D2B79F5;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function uniq(arr) {
    var out = [], seen = {};
    arr.forEach(function (x) {
      if (x && !seen[x]) { seen[x] = true; out.push(x); }
    });
    return out;
  }
  function ensureFillers(n) {
    D.takimlar = D.takimlar || {};
    var out = [];
    for (var i = 0; i < n; i++) {
      var code = "CDF_R_" + (i + 1);
      if (!D.takimlar[code]) {
        D.takimlar[code] = {
          ad: FILLER_NAMES[i % FILLER_NAMES.length],
          game: null,
          lig: "REG",
          filler: true
        };
      }
      out.push(code);
    }
    return out;
  }
  function removeOldCup() {
    D.maclar = (D.maclar || []).filter(function (m) { return !m || m.turnuva !== ID; });
    state.rounds = [];
    state.champion = null;
    state.entryPools = null;
  }
  function formatText() {
    return "Coupe de France · Tek maç eleme · Beraberlikte uzatma (+1 değişiklik) ve penaltılar · Final: Stade de France";
  }
  function winnerOf(m) {
    if (!m || !m.skor) return null;
    if (m.skor[0] > m.skor[1]) return m.ev;
    if (m.skor[1] > m.skor[0]) return m.dep;
    if (m.pen && m.pen[0] !== m.pen[1]) return m.pen[0] > m.pen[1] ? m.ev : m.dep;
    return null;
  }
  function resolveSingleDraw(m, season, roundKey, idx) {
    if (!m || !m.skor || m.skor[0] !== m.skor[1] || m.pen) return false;
    var r = rngFor(ID + "|" + season + "|pen|" + roundKey + "|" + idx + "|" + m.kod);
    var p1 = 4 + Math.floor(r() * 2);
    var p2 = p1 - (r() < 0.5 ? 1 : -1);
    if (p2 < 0) p2 = 0;
    m.pen = [p1, p2];
    m.uzatma = true;
    return true;
  }
  function makeMatch(ev, dep, def, idx, season) {
    var dObj = def.dates[idx % def.dates.length];
    var date = isoDate(season, dObj.m, dObj.d);
    var saat = def.neutral ? "21:00" : ((idx % 2 === 0) ? "18:30" : "20:45");
    var kod = ID + "-" + season + "-" + def.key + "-" + idx;
    var m = {
      ev: ev,
      dep: dep,
      tarih: date,
      saat: saat,
      stadyum: def.neutral ? NEUTRAL_STADIUM : (teamName(ev) + " Stadyumu"),
      skor: null,
      kod: kod,
      h: def.turNo,
      sezon: season,
      lig: ID,
      turnuva: ID,
      kupaAdi: NAME,
      tur: def.name,
      turKey: def.key,
      tarafsiz: !!def.neutral,
      ikiAyak: false,
      uzatmaHak: 1
    };
    D.maclar = D.maclar || [];
    D.maclar.push(m);
    return m;
  }
  function markWalkover(m, realCode) {
    if (m.ev === realCode) m.skor = [3, 0];
    else m.skor = [0, 3];
    m.walkover = true;
  }

  /* Tam dengeli ağaç:
     · 7. Tur (16 -> 8): 4 National + 4 Ligue 2 + 8 Bölgesel
     · 8. Tur (28 -> 14): 8 galip + 14 Ligue 2 + 6 Bölgesel
     · Son 64 (32 -> 16): 14 galip + 18 Ligue 1
     · Son 16 (16 -> 8), Çeyrek Final (8 -> 4), Yarı Final (4 -> 2), Final (2 -> 1) */
  function buildEntryPools(season) {
    var rnd = rngFor(ID + "|" + season + "|entries");
    var l1 = shuffle(codesOf("L1"), rnd);
    var l2 = shuffle(codesOf("L2"), rnd);
    var fn = shuffle(codesOf("FN"), rnd);
    var reg = ensureFillers(14);

    var t7L2 = l2.slice(0, Math.min(4, l2.length));
    var t8L2 = l2.slice(t7L2.length);
    var needT7 = Math.max(0, 16 - fn.length - t7L2.length);
    var needT8 = Math.max(0, 20 - t8L2.length);

    state.entryPools = {
      0: fn.concat(t7L2).concat(reg.slice(0, needT7)),
      1: t8L2.concat(reg.slice(needT7, needT7 + needT8)),
      2: l1
    };
  }

  function recordCupBonusForWinners(winners, rIdx) {
    if (!window.REZERV_LIGLER || !window.REZERV_LIGLER.addCupPoints) return;
    var pts = 2 + rIdx;
    (winners || []).forEach(function (code) {
      var e = D.takimlar && D.takimlar[code];
      if (e && e.lig === "FN") {
        window.REZERV_LIGLER.addCupPoints(code, pts);
      }
    });
  }

  function buildRound(rIdx, prevWinners, season) {
    var def = ROUND_DEFS[rIdx];
    if (!def) return false;
    var rnd = rngFor(ID + "|" + season + "|round|" + def.key);
    var entrants = (state.entryPools && state.entryPools[rIdx]) ? state.entryPools[rIdx] : [];
    var pool = uniq((prevWinners || []).concat(entrants));
    if (pool.length % 2 === 1) {
      var extra = ensureFillers(16).filter(function (c) { return pool.indexOf(c) < 0; })[0];
      if (extra) pool.push(extra);
    }
    pool = shuffle(pool, rnd);
    var matches = [];
    for (var i = 0; i + 1 < pool.length; i += 2) {
      var a = pool[i], b = pool[i + 1];
      var m = makeMatch(a, b, def, matches.length + 1, season);
      if (isFiller(a) && isFiller(b)) {
        m.skor = rnd() < 0.5 ? [1, 0] : [0, 1];
        m.walkover = true;
      } else if (isFiller(a)) {
        markWalkover(m, b);
      } else if (isFiller(b)) {
        markWalkover(m, a);
      }
      matches.push(m);
    }
    state.rounds[rIdx] = { def: def, matches: matches, finished: false };
    return true;
  }

  function roundWinners(round) {
    if (!round || !round.matches) return [];
    return round.matches.map(winnerOf).filter(Boolean);
  }

  function ensure(season) {
    season = currentSeason(season);
    if (!season) return false;
    if (!isFrenchCareer()) return false;
    if (state.season === season && state.rounds.length) return false;
    if (!myCode()) return false;
    removeOldCup();
    state.season = season;
    state.mode = "knockout";
    buildEntryPools(season);
    var ok = buildRound(0, [], season);
    if (!ok) { state.season = null; return false; }
    D.coupeDeFrance = { ad: NAME, logo: LOGO, sezon: season, format: formatText() };
    return true;
  }

  function advanceIfReady(season) {
    season = currentSeason(season);
    if (!state.season || state.season !== season) return false;
    var advanced = false;
    for (var i = 0; i < ROUND_DEFS.length; i++) {
      var round = state.rounds[i];
      if (!round) break;
      round.matches.forEach(function (m, idx) {
        if (m.skor && m.skor[0] === m.skor[1] && !m.pen) {
          resolveSingleDraw(m, season, round.def.key, idx);
        }
      });
      var done = round.matches.every(function (m) { return !!winnerOf(m); });
      if (!done) break;
      if (!round.finished) {
        round.finished = true;
        var winners = roundWinners(round);
        recordCupBonusForWinners(winners, i);
        if (i === ROUND_DEFS.length - 1) {
          state.champion = winners[0] || null;
        } else if (!state.rounds[i + 1]) {
          buildRound(i + 1, winners, season);
          advanced = true;
        }
      }
    }
    return advanced;
  }

  function getRoundsView() {
    return ROUND_DEFS.map(function (d, i) {
      var r = state.rounds[i];
      return {
        key: d.key,
        name: d.name,
        dateLabel: d.dateLabel,
        twoLeg: false,
        neutral: d.neutral,
        matches: r ? r.matches.slice() : [],
        finished: !!(r && r.finished)
      };
    });
  }

  function matches() {
    return (D.maclar || []).filter(function (m) { return m && m.turnuva === ID; });
  }
  function settleFillerMatches(todayISO) {
    if (!state.season || !todayISO) return 0;
    var changed = 0;
    (D.maclar || []).forEach(function (m) {
      if (!m || m.turnuva !== ID || m.skor || !m.tarih || m.tarih > todayISO) return;
      var ef = isFiller(m.ev), df = isFiller(m.dep);
      if (!ef && !df) return;
      if (ef && df) {
        var r = rngFor(ID + "|filler|" + m.kod)();
        m.skor = r < 0.5 ? [1, 0] : [0, 1];
      } else if (ef) {
        m.skor = [0, 3];
      } else {
        m.skor = [3, 0];
      }
      m.walkover = true;
      changed++;
    });
    return changed;
  }
  function onDayAdvance() {
    var s = currentSeason();
    if (!state.season || state.season !== s) return ensure(s);
    return advanceIfReady(s);
  }
  function onMatchCommitted(m) {
    if (!m || m.turnuva !== ID) return false;
    return advanceIfReady(m.sezon || currentSeason());
  }
  function resetForNewCareer() {
    removeOldCup();
    state.season = null;
    if (D.coupeDeFrance) delete D.coupeDeFrance;
  }

  window.COUPE_DE_FRANCE = {
    ID: ID,
    NAME: NAME,
    LOGO: LOGO,
    ensure: ensure,
    advanceIfReady: advanceIfReady,
    getRoundsView: getRoundsView,
    formatText: formatText,
    matches: matches,
    settleFillerMatches: settleFillerMatches,
    onDayAdvance: onDayAdvance,
    onMatchCommitted: onMatchCommitted,
    resetForNewCareer: resetForNewCareer,
    state: function () { return state; },
    rules: {
      country: "Fransa",
      organizer: "FFF (Fédération Française de Football)",
      format: "Tek maç eleme · Beraberlikte uzatma ve penaltılar",
      extraSub: "Uzatmalarda +1 ilave oyuncu değişikliği",
      finalVenue: NEUTRAL_STADIUM
    }
  };
})();
