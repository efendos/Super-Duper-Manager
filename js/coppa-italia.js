/* ============================================================
   COPPA ITALIA — 2026-27 Resmi Format & Takvim (44 Kulüp)
   · Ön Eleme Turu (8 takım -> 4): 4 Serie C + 4 Serie B (tek maç)
   · 1. Tur (32 takım -> 16): 4 galip + 16 Serie B + 12 Serie A (tek maç)
   · 2. Tur (16 takım -> 8): 1. Tur galipleri (tek maç)
   · Son 16 (16 takım -> 8): 8 galip + 8 seri başı Serie A (tek maç)
   · Çeyrek Final (8 -> 4, tek maç)
   · Yarı Final (4 -> 2, ÇİFT MAÇ ev + deplasman, toplam skor)
   · Final: Stadio Olimpico, Roma (tarafsız saha, tek maç, 19 Mayıs 2027)
   · Kupa maçları FIKSTUR_DATA.maclar içinde turnuva: "CI" ile durur;
     lig tablosuna ve lig istatistiklerine karışmaz.
   ============================================================ */
(function () {
  "use strict";
  var D = window.FIKSTUR_DATA;
  if (!D) return;

  var ID = "CI";
  var NAME = "Coppa Italia";
  var LOGO = "veritabani/coppa-italia/logo.png?v=1";
  var SEASON = D.sezon || "2026-27";
  var NEUTRAL_STADIUM = "Stadio Olimpico, Roma (Tarafsız Saha)";

  var ROUND_DEFS = [
    { idx: 0, key: "pre", name: "Ön Eleme Turu", turNo: 1, twoLeg: false, neutral: false, dateLabel: "9-10 Ağustos 2026", dates: [{ m: 8, d: 9 }, { m: 8, d: 10 }] },
    { idx: 1, key: "r1",  name: "1. Tur",        turNo: 2, twoLeg: false, neutral: false, dateLabel: "14-18 Ağustos 2026", dates: [{ m: 8, d: 14 }, { m: 8, d: 15 }, { m: 8, d: 16 }, { m: 8, d: 17 }] },
    { idx: 2, key: "r2",  name: "2. Tur",        turNo: 3, twoLeg: false, neutral: false, dateLabel: "22-24 Eylül 2026",   dates: [{ m: 9, d: 22 }, { m: 9, d: 23 }, { m: 9, d: 24 }] },
    { idx: 3, key: "s16", name: "Son 16 Turu",   turNo: 4, twoLeg: false, neutral: false, dateLabel: "2-16 Aralık 2026",   dates: [{ m: 12, d: 2 }, { m: 12, d: 9 }, { m: 12, d: 16 }] },
    { idx: 4, key: "qf",  name: "Çeyrek Final",  turNo: 5, twoLeg: false, neutral: false, dateLabel: "3-10 Şubat 2027",    dates: [{ m: 2, d: 3 }, { m: 2, d: 10 }] },
    { idx: 5, key: "sf",  name: "Yarı Final",    turNo: 6, twoLeg: true,  neutral: false, dateLabel: "3-5 Mart & 21-23 Nisan 2027",
      dates: [{ m: 3, d: 3 }, { m: 3, d: 4 }],
      datesLeg2: [{ m: 4, d: 21 }, { m: 4, d: 22 }] },
    { idx: 6, key: "fin", name: "Final",         turNo: 7, twoLeg: false, neutral: true,  dateLabel: "19 Mayıs 2027",      dates: [{ m: 5, d: 19 }] }
  ];

  var SEEDED_SA = ["INT", "NAP", "ATA", "JUV", "MIL", "ROM", "LAZ", "BGN"];
  var SERIE_C_FILLERS = [
    "Union Brescia", "Ravenna", "Calcio Catania", "Ternana",
    "Triestina", "Pescara", "Perugia", "Reggiana"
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
  function isFiller(code) { return String(code || "").indexOf("CI_C_") === 0; }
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
  function isItalianCareer() {
    var c = myClub();
    if (!c) return false;
    return c.league === "Serie A" || c.league === "Serie B";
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
    var s = String(seedStr || "ci");
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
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

  function ensureFillers(count) {
    D.takimlar = D.takimlar || {};
    var out = [];
    for (var i = 0; i < count; i++) {
      var code = "CI_C_" + (i + 1);
      if (!D.takimlar[code]) {
        var nm = SERIE_C_FILLERS[i] || ("Serie C " + (i + 1));
        D.takimlar[code] = { ad: nm, game: null, lig: "SC", ciFiller: true };
      }
      out.push(code);
    }
    return out;
  }

  function stadiumFor(code, neutral) {
    if (neutral) return NEUTRAL_STADIUM;
    var t = D.takimlar && D.takimlar[code];
    if (t && t.stadyum) return t.stadyum;
    return teamName(code) + " Stadyumu";
  }

  function removeOldCup() {
    if (Array.isArray(D.maclar)) {
      D.maclar = D.maclar.filter(function (m) { return !m || m.turnuva !== ID; });
    }
    state.rounds = [];
    state.entryPools = null;
    state.champion = null;
    state.season = null;
  }

  function winnerOf(m) {
    if (!m || !m.skor) return null;
    if (m.skor[0] > m.skor[1]) return m.ev;
    if (m.skor[1] > m.skor[0]) return m.dep;
    if (m.pen && (m.pen[0] !== m.pen[1])) return m.pen[0] > m.pen[1] ? m.ev : m.dep;
    return null;
  }

  function tieSummary(tie) {
    if (!tie || !tie.leg1 || !tie.leg2) return null;
    var m1 = tie.leg1, m2 = tie.leg2;
    if (!m1.skor && !m2.skor) return null;
    var a1 = m1.skor ? Number(m1.skor[0]) : 0;
    var b1 = m1.skor ? Number(m1.skor[1]) : 0;
    var b2 = m2.skor ? Number(m2.skor[0]) : 0;
    var a2 = m2.skor ? Number(m2.skor[1]) : 0;
    var aggA = a1 + a2, aggB = b1 + b2;
    var winner = null;
    if (m1.skor && m2.skor) {
      if (aggA > aggB) winner = tie.teamA;
      else if (aggB > aggA) winner = tie.teamB;
      else if (m2.pen && m2.pen[0] !== m2.pen[1]) {
        winner = m2.pen[0] > m2.pen[1] ? m2.ev : m2.dep;
      }
    }
    return { teamA: tie.teamA, teamB: tie.teamB, aggA: aggA, aggB: aggB, played1: !!m1.skor, played2: !!m2.skor, winner: winner };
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

  function resolveTwoLegDraw(tie, season, idx) {
    if (!tie || !tie.leg1 || !tie.leg2) return false;
    var m1 = tie.leg1, m2 = tie.leg2;
    if (!m1.skor || !m2.skor || m2.pen) return false;
    var s = tieSummary(tie);
    if (!s || s.aggA !== s.aggB) return false;
    var r = rngFor(ID + "|" + season + "|sfpen|" + idx + "|" + m2.kod);
    var p1 = 4 + Math.floor(r() * 2);
    var p2 = p1 - (r() < 0.5 ? 1 : -1);
    if (p2 < 0) p2 = 0;
    m2.pen = [p1, p2];
    m2.uzatma = true;
    return true;
  }

  function makeMatch(ev, dep, def, idx, season, opts) {
    opts = opts || {};
    var dlist = (opts.leg === 2 && def.datesLeg2) ? def.datesLeg2 : def.dates;
    var dObj = dlist[idx % dlist.length];
    var date = isoDate(season, dObj.m, dObj.d);
    var saat = def.neutral ? "21:00" : ((idx % 2 === 0) ? "18:30" : "21:00");
    var kod = ID + "-" + season + "-" + def.key + "-" + (opts.leg ? ("L" + opts.leg + "-") : "") + idx;
    var m = {
      ev: ev,
      dep: dep,
      tarih: date,
      saat: saat,
      stadyum: stadiumFor(ev, def.neutral),
      skor: null,
      kod: kod,
      h: def.turNo,
      sezon: season,
      lig: ID,
      turnuva: ID,
      tur: def.name,
      turKey: def.key,
      tarafsiz: !!def.neutral,
      ikiAyak: !!def.twoLeg,
      ayak: opts.leg || null,
      eslesmeNo: opts.tieNo || idx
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

  /* 44 Takımlı Gerçek Coppa Italia Katılım Havuzları:
     · Ön Eleme (8 takım -> 4): 4 Serie C + 4 Serie B
     · 1. Tur (32 takım -> 16): 4 galip + 16 Serie B + 12 Serie A
     · 2. Tur (16 takım -> 8)
     · Son 16 (16 takım -> 8): 8 galip + 8 seri başı Serie A */
  function buildEntryPools(season) {
    var rnd = rngFor(ID + "|" + season + "|entries");
    var saAll = codesOf("SA");
    var sbAll = shuffle(codesOf("SB"), rnd);
    var seededSA = SEEDED_SA.filter(function (c) { return saAll.indexOf(c) >= 0; });
    saAll.forEach(function (c) {
      if (seededSA.length < 8 && seededSA.indexOf(c) < 0) seededSA.push(c);
    });
    var unseededSA = shuffle(saAll.filter(function (c) { return seededSA.indexOf(c) < 0; }), rnd);

    var preSB = sbAll.slice(0, Math.min(4, sbAll.length));
    var r1SB = sbAll.slice(preSB.length);
    var realSC = shuffle(codesOf("SC"), rnd);
    var needC = Math.max(0, 8 - preSB.length);
    var serieC = realSC.slice(0, needC);
    if (serieC.length < needC) {
      serieC = serieC.concat(ensureFillers(needC - serieC.length));
    }

    state.entryPools = {
      0: preSB.concat(serieC),
      1: r1SB.concat(unseededSA),
      2: [],
      3: seededSA
    };
  }

  function buildRound(rIdx, prevWinners, season) {
    var def = ROUND_DEFS[rIdx];
    if (!def) return false;
    var rnd = rngFor(ID + "|" + season + "|round|" + def.key);
    var entrants = (state.entryPools && state.entryPools[rIdx]) ? state.entryPools[rIdx] : [];
    var pool = uniq((prevWinners || []).concat(entrants));
    if (pool.length % 2 === 1) {
      var extra = ensureFillers(8).filter(function (c) { return pool.indexOf(c) < 0; })[0];
      if (extra) pool.push(extra);
    }
    pool = shuffle(pool, rnd);
    var matches = [], ties = [];

    for (var i = 0; i + 1 < pool.length; i += 2) {
      var a = pool[i], b = pool[i + 1];
      var tieNo = ties.length + 1;
      if (def.twoLeg) {
        var leg1 = makeMatch(a, b, def, tieNo, season, { leg: 1, tieNo: tieNo });
        var leg2 = makeMatch(b, a, def, tieNo, season, { leg: 2, tieNo: tieNo });
        leg1.eslesmeKod = leg2.kod;
        leg2.eslesmeKod = leg1.kod;
        if (isFiller(a) && isFiller(b)) {
          leg1.skor = [1, 0]; leg1.walkover = true;
          leg2.skor = [0, 1]; leg2.walkover = true;
        } else if (isFiller(a)) {
          markWalkover(leg1, b); markWalkover(leg2, b);
        } else if (isFiller(b)) {
          markWalkover(leg1, a); markWalkover(leg2, a);
        }
        matches.push(leg1, leg2);
        ties.push({ tieNo: tieNo, teamA: a, teamB: b, leg1: leg1, leg2: leg2 });
      } else {
        var m = makeMatch(a, b, def, tieNo, season, { tieNo: tieNo });
        if (isFiller(a) && isFiller(b)) {
          m.skor = rnd() < 0.5 ? [1, 0] : [0, 1];
          m.walkover = true;
        } else if (isFiller(a)) {
          markWalkover(m, b);
        } else if (isFiller(b)) {
          markWalkover(m, a);
        }
        matches.push(m);
        ties.push({ tieNo: tieNo, teamA: a, teamB: b, match: m });
      }
    }
    state.rounds[rIdx] = {
      idx: def.idx, key: def.key, name: def.name, twoLeg: !!def.twoLeg, neutral: !!def.neutral,
      dateLabel: def.dateLabel, matches: matches, ties: ties
    };
    return true;
  }

  function allPlayed(round) {
    if (!round || !round.matches || !round.matches.length) return false;
    return round.matches.every(function (m) { return !!(m && m.skor); });
  }
  function roundWinners(round) {
    if (!round || !round.ties) return [];
    if (round.twoLeg) {
      return round.ties.map(function (t) {
        var s = tieSummary(t);
        return s ? s.winner : null;
      }).filter(Boolean);
    }
    return round.matches.map(winnerOf).filter(Boolean);
  }

  function ensure(season) {
    season = currentSeason(season);
    if (!season) return false;
    if (!isItalianCareer()) return false;
    if (state.season === season && state.rounds.length) return false;
    if (!myCode()) return false;
    removeOldCup();
    state.season = season;
    state.mode = "knockout";
    buildEntryPools(season);
    var ok = buildRound(0, [], season);
    if (!ok) { state.season = null; return false; }
    D.coppaItalia = { ad: NAME, logo: LOGO, sezon: season, format: formatText() };
    return true;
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
      } else if (ef) m.skor = [0, 3];
      else m.skor = [3, 0];
      m.walkover = true;
      changed++;
    });
    return changed;
  }

  function advance() {
    if (!state.season || !state.rounds.length) return false;
    var changed = false;
    for (var i = 0; i < ROUND_DEFS.length; i++) {
      var round = state.rounds[i];
      if (!round || !round.matches || !round.matches.length) break;
      if (round.twoLeg) {
        round.ties.forEach(function (tie, tIdx) {
          if (resolveTwoLegDraw(tie, state.season, tIdx)) changed = true;
        });
      } else {
        round.matches.forEach(function (m, mIdx) {
          if (resolveSingleDraw(m, state.season, round.key, mIdx)) changed = true;
        });
      }
      if (!allPlayed(round)) break;
      if (i === ROUND_DEFS.length - 1) {
        var champ = winnerOf(round.matches[0]);
        if (champ && (!state.champion || state.champion.code !== champ)) {
          state.champion = { code: champ, name: teamName(champ), season: state.season };
          if (D.coppaItalia) D.coppaItalia.champion = state.champion;
          changed = true;
        }
        break;
      }
      if (!state.rounds[i + 1]) {
        var winners = roundWinners(round);
        if (window.REZERV_LIGLER && window.REZERV_LIGLER.addCupPoints) {
          winners.forEach(function (wc) {
            var we = D.takimlar && D.takimlar[wc];
            if (we && we.lig === "SC") window.REZERV_LIGLER.addCupPoints(wc, 2 + i);
          });
        }
        if (winners.length >= 2) {
          buildRound(i + 1, winners, state.season);
          changed = true;
        }
        break;
      }
    }
    return changed;
  }

  function sync(season) {
    var a = ensure(season);
    var b = advance();
    return !!(a || b);
  }
  function rounds() { return state.rounds.slice(); }
  function schedule() {
    var season = state.season || currentSeason();
    return ROUND_DEFS.map(function (d) {
      return {
        idx: d.idx, key: d.key, phase: d.idx < 3 ? "eleme" : "ko", name: d.name,
        twoLeg: !!d.twoLeg, neutral: !!d.neutral, dateLabel: d.dateLabel,
        date: isoDate(season, d.dates[0].m, d.dates[0].d),
        dateLeg2: d.datesLeg2 ? isoDate(season, d.datesLeg2[0].m, d.datesLeg2[0].d) : null
      };
    });
  }
  function cupMatches() {
    return (D.maclar || []).filter(function (m) { return m && m.turnuva === ID; });
  }
  function champion() { return state.champion; }
  function formatText() {
    return "44 kulüp · Ön Eleme, 1. Tur, 2. Tur, Son 16, Çeyrek Final ve Roma Finali tek maç · Yarı Final çift maç · Uzatmada +1 değişiklik";
  }
  function extraTimeSubAllowed(m) {
    return !!(m && m.turnuva === ID && (!m.ikiAyak || Number(m.ayak) === 2));
  }
  function tieAggregateForMatch(m) {
    if (!m || m.turnuva !== ID || !m.ikiAyak) return null;
    for (var i = 0; i < state.rounds.length; i++) {
      var r = state.rounds[i];
      if (!r || !r.twoLeg || !r.ties) continue;
      for (var t = 0; t < r.ties.length; t++) {
        var tie = r.ties[t];
        if (tie.leg1 === m || tie.leg2 === m || (tie.leg1 && tie.leg1.kod === m.kod) || (tie.leg2 && tie.leg2.kod === m.kod)) {
          return tieSummary(tie);
        }
      }
    }
    return null;
  }
  function resetForNewCareer() { removeOldCup(); }

  window.COPPA_ITALIA = {
    id: ID, ad: NAME, logo: LOGO,
    ensure: ensure, sync: sync, advance: advance,
    settleFillerMatches: settleFillerMatches,
    onDayAdvance: function () { return sync(); },
    onMatchCommitted: function (m) {
      if (!m || m.turnuva !== ID) return false;
      return advance();
    },
    extraTimeSubAllowed: extraTimeSubAllowed,
    tieAggregateForMatch: tieAggregateForMatch,
    winnerOf: winnerOf,
    rounds: rounds,
    schedule: schedule,
    matches: cupMatches,
    champion: champion,
    season: function () { return state.season; },
    formatText: formatText,
    resetForNewCareer: resetForNewCareer,
    isFiller: isFiller,
    exportState: function () {
      return {
        season: state.season, mode: state.mode, entryPools: state.entryPools, champion: state.champion,
        rounds: state.rounds.map(function (r) {
          return {
            idx: r.idx, key: r.key, name: r.name, twoLeg: r.twoLeg, neutral: r.neutral, dateLabel: r.dateLabel,
            matchKods: r.matches.map(function (m) { return m.kod; }),
            ties: r.ties.map(function (t) {
              return { tieNo: t.tieNo, teamA: t.teamA, teamB: t.teamB, matchKod: t.match ? t.match.kod : null, leg1Kod: t.leg1 ? t.leg1.kod : null, leg2Kod: t.leg2 ? t.leg2.kod : null };
            })
          };
        })
      };
    },
    importState: function (saved) {
      if (!saved || !saved.season) return false;
      state.season = saved.season;
      state.mode = saved.mode || "knockout";
      state.entryPools = saved.entryPools || null;
      state.champion = saved.champion || null;
      var byKod = {};
      (D.maclar || []).forEach(function (m) { if (m && m.turnuva === ID) byKod[m.kod] = m; });
      state.rounds = (saved.rounds || []).map(function (r) {
        return {
          idx: r.idx, key: r.key, name: r.name, twoLeg: !!r.twoLeg, neutral: !!r.neutral, dateLabel: r.dateLabel,
          matches: (r.matchKods || []).map(function (k) { return byKod[k]; }).filter(Boolean),
          ties: (r.ties || []).map(function (t) {
            return { tieNo: t.tieNo, teamA: t.teamA, teamB: t.teamB, match: t.matchKod ? byKod[t.matchKod] : null, leg1: t.leg1Kod ? byKod[t.leg1Kod] : null, leg2: t.leg2Kod ? byKod[t.leg2Kod] : null };
          })
        };
      });
      return true;
    }
  };
})();
