/* ============================================================
   ZİRAAT TÜRKİYE KUPASI — 2026-27 Resmi Format & Takvim
   · Tek maç eleme: 1–5. Eleme Turu, Son 16 Turu, Çeyrek Final, Final
   · Çift maç eleme: Yalnızca Yarı Final (ev + deplasman, toplam skor)
   · Final: TFF tarafından belirlenen tarafsız sahada tek maç (29 Mayıs 2027)
   · Uzatma değişikliği: Uzatma devrelerine gidilmesi halinde takımlar,
     mevcut oyuncu değişiklik haklarından bağımsız olarak +1 ilave
     oyuncu değişikliği yapabilir.
   · Kupa maçları FIKSTUR_DATA.maclar içinde turnuva: "ZK" ile durur;
     lig tablosuna ve lig istatistiklerine karışmaz.
   ============================================================ */
(function () {
  "use strict";
  var D = window.FIKSTUR_DATA;
  if (!D) return;

  var ID = "ZK";
  var NAME = "Ziraat Türkiye Kupası";
  var LOGO = "veritabani/ziraat-turkiye-kupasi/logo.png?v=1";
  var SEASON = D.sezon || "2026-27";
  var NEUTRAL_STADIUM = "Atatürk Olimpiyat Stadyumu (Tarafsız Saha)";

  /* 2026-2027 Sezonu Takvimi */
  var ROUND_DEFS = [
    { idx: 0, key: "pre", name: "Ön Eleme Turu", turNo: 1, twoLeg: false, neutral: false, dateLabel: "1-3 Eylül 2026",     dates: [{ m: 9, d: 1 }, { m: 9, d: 2 }, { m: 9, d: 3 }] },
    { idx: 1, key: "e1",  name: "1. Eleme Turu", turNo: 2, twoLeg: false, neutral: false, dateLabel: "15-17 Eylül 2026",   dates: [{ m: 9, d: 15 }, { m: 9, d: 16 }, { m: 9, d: 17 }] },
    { idx: 2, key: "e2",  name: "2. Eleme Turu", turNo: 3, twoLeg: false, neutral: false, dateLabel: "6-8 Ekim 2026",      dates: [{ m: 10, d: 6 }, { m: 10, d: 7 }, { m: 10, d: 8 }] },
    { idx: 3, key: "e3",  name: "3. Eleme Turu", turNo: 4, twoLeg: false, neutral: false, dateLabel: "27-29 Ekim 2026",    dates: [{ m: 10, d: 27 }, { m: 10, d: 28 }, { m: 10, d: 29 }] },
    { idx: 4, key: "e4",  name: "4. Eleme Turu", turNo: 5, twoLeg: false, neutral: false, dateLabel: "1-3 Aralık 2026",    dates: [{ m: 12, d: 1 }, { m: 12, d: 2 }, { m: 12, d: 3 }] },
    { idx: 5, key: "e5",  name: "5. Eleme Turu", turNo: 6, twoLeg: false, neutral: false, dateLabel: "22-24 Aralık 2026",  dates: [{ m: 12, d: 22 }, { m: 12, d: 23 }, { m: 12, d: 24 }] },
    { idx: 6, key: "s16", name: "Son 16 Turu",   turNo: 7, twoLeg: false, neutral: false, dateLabel: "12-14 Ocak 2027",    dates: [{ m: 1, d: 12 }, { m: 1, d: 13 }, { m: 1, d: 14 }] },
    { idx: 7, key: "qf",  name: "Çeyrek Final",  turNo: 8, twoLeg: false, neutral: false, dateLabel: "9-11 Şubat 2027",    dates: [{ m: 2, d: 9 }, { m: 2, d: 10 }, { m: 2, d: 11 }] },
    { idx: 8, key: "sf",  name: "Yarı Final",    turNo: 9, twoLeg: true,  neutral: false, dateLabel: "2-4 Mart & 20-22 Nisan 2027",
      dates: [{ m: 3, d: 2 }, { m: 3, d: 3 }, { m: 3, d: 4 }],
      datesLeg2: [{ m: 4, d: 20 }, { m: 4, d: 21 }, { m: 4, d: 22 }] },
    { idx: 9, key: "fin", name: "Final",         turNo: 10, twoLeg: false, neutral: true, dateLabel: "29 Mayıs 2027",      dates: [{ m: 5, d: 29 }] }
  ];

  var FILLER_NAMES = [
    "Bucaspor 1928", "Somaspor", "Fethiyespor", "Isparta 32 Spor",
    "Karşıyaka", "Sakaryaspor", "Eskişehirspor", "Ankaraspor",
    "Kırklarelispor", "Turgutluspor", "Serik Belediyespor", "24 Erzincanspor",
    "Afjet Afyonspor", "Arnavutköy Belediyespor", "Beyoğlu Yeni Çarşı", "Çankaya FK",
    "Düzcespor", "Etimesgut Belediyespor", "İnegölspor", "Kırşehir FK",
    "Menemen FK", "Nazilli Belediyespor", "Niğde Belediyespor", "Sincan Belediyespor",
    "Uşakspor", "Yeni Mersin İdmanyurdu", "Zonguldak Kömürspor", "68 Aksaray Belediyespor",
    "Muğlaspor", "Bursaspor", "Orduspor 1967", "Alanya 1221 FK"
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
  function myCode() {
    try {
      var s = window.FIKSTUR && window.FIKSTUR.state ? window.FIKSTUR.state() : null;
      return s && s.myCode ? s.myCode : null;
    } catch (e) { return null; }
  }
  function hasSecondLeague() { return codesOf("2L").length > 0; }
  function currentSeason(season) {
    if (season) return season;
    try {
      if (window.FIKSTUR && window.FIKSTUR.activeSeason) {
        var a = window.FIKSTUR.activeSeason();
        if (a) return a;
      }
    } catch (e) {}
    return D.sezon || SEASON;
  }
  function seasonYear(label) {
    var y = parseInt(String(label || SEASON).slice(0, 4), 10);
    return isNaN(y) ? 2026 : y;
  }
  function isoDate(label, month, day) {
    var y = seasonYear(label);
    var yy = month < 6 ? y + 1 : y;
    return yy + "-" + ("0" + month).slice(-2) + "-" + ("0" + day).slice(-2);
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rngFor(label) {
    var s = hash(label) >>> 0;
    return function () {
      s = (s + 1831565813) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffle(a, rnd) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function uniq(a) {
    var seen = {};
    return a.filter(function (x) {
      if (!x || seen[x]) return false;
      seen[x] = 1;
      return true;
    });
  }
  function isFiller(code) {
    var t = D.takimlar[code];
    return !!(t && t.filler);
  }
  function teamName(code) {
    var t = D.takimlar[code];
    return t ? t.ad : code;
  }
  function ensureFillers(n) {
    var out = [];
    for (var i = 0; i < n; i++) {
      var key = "ZK" + (i + 1);
      if (!D.takimlar[key]) {
        D.takimlar[key] = {
          ad: FILLER_NAMES[i] || ("Alt Lig Temsilcisi " + (i + 1)),
          game: null,
          lig: "ALT",
          filler: true
        };
      } else if (D.takimlar[key].filler && FILLER_NAMES[i]) {
        D.takimlar[key].ad = FILLER_NAMES[i];
      }
      out.push(key);
    }
    return out;
  }
  function removeOldCup() {
    if (!D || !D.maclar) return;
    D.maclar = D.maclar.filter(function (m) { return !m || m.turnuva !== ID; });
    if (D.ziraat) delete D.ziraat;
    state = { season: null, mode: "knockout", rounds: [], entryPools: null, champion: null };
  }

  function matchCode(season, phase, seq) {
    return ID + "-" + season + "-" + phase + "-" + seq;
  }
  function pickDate(def, seq, season, isLeg2) {
    var arr = isLeg2 && def.datesLeg2 ? def.datesLeg2 : def.dates;
    var dt = arr[(seq - 1) % arr.length];
    return isoDate(season, dt.m, dt.d);
  }
  function makeMatch(ev, dep, def, seq, season, opts) {
    opts = opts || {};
    var leg = opts.leg || 0;
    var tieNo = opts.tieNo || seq;
    var suffix = leg ? ("-L" + leg) : "";
    var isFinal = !!def.neutral;
    var turText = leg ? (def.name + " · " + leg + ". Maç") : def.name;
    var m = {
      kod: matchCode(season, def.key + suffix, seq),
      ev: ev,
      dep: dep,
      tarih: pickDate(def, seq, season, leg === 2),
      saat: isFinal ? "20:45" : (seq % 2 === 0 ? "18:30" : "20:00"),
      stadyum: isFinal ? NEUTRAL_STADIUM : (teamName(ev) + " Stadyumu"),
      turnuva: ID,
      kupaAdi: NAME,
      tur: turText,
      turNo: def.turNo,
      turAnahtar: def.key,
      ikiAyak: !!def.twoLeg,
      ayak: leg || 1,
      eslesmeNo: tieNo,
      uzatmaHak: (!def.twoLeg || leg === 2) ? 1 : 0,
      sezon: season,
      lig: "K",
      h: def.turNo * 2 + (leg === 2 ? 1 : 0),
      skor: null
    };
    if (isFinal) m.notr = true;
    D.maclar.push(m);
    return m;
  }
  function markWalkover(m, realCode) {
    if (m.ev === realCode) m.skor = [3, 0];
    else m.skor = [0, 3];
    m.walkover = true;
  }

  /* Katılım havuzları (106 kulüp -> 1. Eleme'den Final'e tam dengeli ağaç):
     · 1. Eleme (48 takım -> 24 galip): 16 2. Lig + 32 Alt Lig
     · 2. Eleme (44 takım -> 22 galip): 24 galip + kalan 20 2. Lig
     · 3. Eleme (28 takım -> 14 galip): 22 galip + 6 1. Lig
     · 4. Eleme (28 takım -> 14 galip): 14 galip + kalan 14 1. Lig
     · 5. Eleme (32 takım -> 16 galip): 14 galip + tüm 18 Süper Lig
     · Son 16 (16 -> 8), Çeyrek Final (8 -> 4), Yarı Final (çift maç: 4 -> 2), Final (tarafsız saha: 2 -> 1) */
  function buildEntryPools(season) {
    var rnd = rngFor(ID + "|" + season + "|entries");
    var sl = shuffle(codesOf("SL"), rnd);
    var l1 = shuffle(codesOf("1L"), rnd);
    var l2 = shuffle(codesOf("2L"), rnd);
    var alt = ensureFillers(32);

    var preL2 = l2.slice(0, Math.min(8, l2.length));
    var r1L2 = l2.slice(preL2.length, preL2.length + 16);
    var r2L2 = l2.slice(preL2.length + r1L2.length);
    var altAll = ensureFillers(40);
    var preAlt = altAll.slice(0, Math.max(0, 16 - preL2.length));
    var r1Alt = altAll.slice(preAlt.length, preAlt.length + Math.max(0, 40 - r1L2.length));
    var r2Alt = altAll.slice(preAlt.length + r1Alt.length, preAlt.length + r1Alt.length + Math.max(0, 20 - r2L2.length));

    var r3L1Count = Math.min(6, l1.length);
    var r3L1 = l1.slice(0, r3L1Count);
    var r4L1 = l1.slice(r3L1Count);

    state.entryPools = {
      0: preL2.concat(preAlt),
      1: r1L2.concat(r1Alt),
      2: r2L2.concat(r2Alt),
      3: r3L1,
      4: r4L1,
      5: sl
    };
  }

  function buildRound(rIdx, prevWinners, season) {
    var def = ROUND_DEFS[rIdx];
    if (!def) return false;
    var rnd = rngFor(ID + "|" + season + "|round|" + def.key);
    var entrants = (state.entryPools && state.entryPools[rIdx]) ? state.entryPools[rIdx] : [];
    var pool = uniq((prevWinners || []).concat(entrants));
    if (pool.length % 2 === 1) {
      var extra = ensureFillers(33).filter(function (c) { return pool.indexOf(c) < 0; })[0];
      if (extra) pool.push(extra);
    }
    pool = shuffle(pool, rnd);
    var matches = [];
    var ties = [];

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
        var m = makeMatch(a, b, def, tieNo, season, { leg: 0, tieNo: tieNo });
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
      idx: rIdx,
      key: def.key,
      phase: rIdx < 5 ? "eleme" : "ko",
      name: def.name,
      turNo: def.turNo,
      twoLeg: !!def.twoLeg,
      neutral: !!def.neutral,
      dateLabel: def.dateLabel,
      date: isoDate(season, def.dates[0].m, def.dates[0].d),
      matches: matches,
      ties: ties
    };

    if (!D.ziraat) D.ziraat = { ad: NAME, logo: LOGO, sezon: season };
    D.ziraat.rounds = ROUND_DEFS.map(function (d, k) {
      var r = state.rounds[k];
      return { idx: k, key: d.key, name: d.name, twoLeg: d.twoLeg, neutral: d.neutral, dateLabel: d.dateLabel, built: !!r };
    });
    return true;
  }

  function allPlayed(round) {
    if (!round || !round.matches || !round.matches.length) return false;
    for (var i = 0; i < round.matches.length; i++) if (!round.matches[i].skor) return false;
    return true;
  }

  function winnerOf(m) {
    if (!m || !m.skor) return null;
    if (m.penWinner) return m.penWinner;
    if (m.skor[0] > m.skor[1]) return m.ev;
    if (m.skor[1] > m.skor[0]) return m.dep;
    return null;
  }

  function resolveSingleDraw(m, season, tag, seq) {
    if (!m || !m.skor || m.skor[0] !== m.skor[1]) return false;
    if (m.penWinner) return false;
    var rnd = rngFor(ID + "|et|" + season + "|" + tag + "|" + seq + "|" + m.ev + "|" + m.dep);
    m.uzatma = true;
    m.uzatma90 = [m.skor[0], m.skor[1]];
    var etRoll = rnd();
    if (etRoll < 0.38) {
      m.skor = [m.skor[0] + 1, m.skor[1]];
      m.uzatmaSkor = [m.skor[0], m.skor[1]];
      return true;
    } else if (etRoll < 0.72) {
      m.skor = [m.skor[0], m.skor[1] + 1];
      m.uzatmaSkor = [m.skor[0], m.skor[1]];
      return true;
    }
    var a = 3 + Math.floor(rnd() * 3);
    var b = 3 + Math.floor(rnd() * 3);
    if (a === b) a += 1;
    m.pen = [a, b];
    m.penWinner = a > b ? m.ev : m.dep;
    return true;
  }

  /* Çift ayaklı eşleşme özeti:
     leg1: teamA (ev) vs teamB (dep)
     leg2: teamB (ev) vs teamA (dep) */
  function tieSummary(tie) {
    if (!tie) return null;
    if (!tie.leg1) {
      var m = tie.match;
      return {
        twoLeg: false,
        teamA: tie.teamA,
        teamB: tie.teamB,
        winner: winnerOf(m),
        played: !!(m && m.skor)
      };
    }
    var l1 = tie.leg1, l2 = tie.leg2;
    var a1 = l1 && l1.skor ? Number(l1.skor[0]) : 0;
    var b1 = l1 && l1.skor ? Number(l1.skor[1]) : 0;
    var b2 = l2 && l2.skor ? Number(l2.skor[0]) : 0;
    var a2 = l2 && l2.skor ? Number(l2.skor[1]) : 0;
    var played1 = !!(l1 && l1.skor);
    var played2 = !!(l2 && l2.skor);
    var aggA = played1 || played2 ? (a1 + a2) : null;
    var aggB = played1 || played2 ? (b1 + b2) : null;
    var winner = null;
    if (played1 && played2) {
      if (l2.penWinner) winner = l2.penWinner;
      else if (aggA > aggB) winner = tie.teamA;
      else if (aggB > aggA) winner = tie.teamB;
    }
    return {
      twoLeg: true,
      teamA: tie.teamA,
      teamB: tie.teamB,
      leg1: l1,
      leg2: l2,
      played1: played1,
      played2: played2,
      aggA: aggA,
      aggB: aggB,
      uzatma: !!(l2 && l2.uzatma),
      pen: l2 && l2.pen ? l2.pen.slice() : null,
      penWinner: l2 ? l2.penWinner : null,
      winner: winner
    };
  }

  function resolveTwoLegDraw(tie, season, seq) {
    if (!tie || !tie.leg1 || !tie.leg2) return false;
    var l1 = tie.leg1, l2 = tie.leg2;
    if (!l1.skor || !l2.skor) return false;
    var aggA = Number(l1.skor[0]) + Number(l2.skor[1]);
    var aggB = Number(l1.skor[1]) + Number(l2.skor[0]);
    if (aggA !== aggB || l2.penWinner) return false;

    var rnd = rngFor(ID + "|sf-et|" + season + "|" + seq + "|" + tie.teamA + "|" + tie.teamB);
    l2.uzatma = true;
    l2.uzatma90 = [l2.skor[0], l2.skor[1]];
    var roll = rnd();
    if (roll < 0.36) {
      l2.skor = [l2.skor[0] + 1, l2.skor[1]];
      l2.uzatmaSkor = [l2.skor[0], l2.skor[1]];
      return true;
    } else if (roll < 0.70) {
      l2.skor = [l2.skor[0], l2.skor[1] + 1];
      l2.uzatmaSkor = [l2.skor[0], l2.skor[1]];
      return true;
    }
    var a = 3 + Math.floor(rnd() * 3);
    var b = 3 + Math.floor(rnd() * 3);
    if (a === b) a += 1;
    l2.pen = [a, b];
    l2.penWinner = a > b ? l2.ev : l2.dep;
    return true;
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
    try {
      var club = (window.__sdpTest && window.__sdpTest.myClub) ? window.__sdpTest.myClub() : null;
      if (club && (club.league === "Serie A" || club.league === "Serie B" || club.league === "Serie C" || club.league === "Ligue 1" || club.league === "Ligue 2" || club.league === "National")) return false;
    } catch (eClub) {}
    if (state.season === season && state.rounds.length) return false;
    if (!myCode()) return false;
    removeOldCup();
    state.season = season;
    state.mode = "knockout";
    buildEntryPools(season);
    var ok = buildRound(0, [], season);
    if (!ok) { state.season = null; return false; }
    if (!D.ziraat) D.ziraat = { ad: NAME, logo: LOGO, sezon: season };
    D.ziraat.ad = NAME;
    D.ziraat.logo = LOGO;
    D.ziraat.sezon = season;
    D.ziraat.format = formatText();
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
          if (D.ziraat) D.ziraat.champion = state.champion;
          changed = true;
        }
        break;
      }

      if (!state.rounds[i + 1]) {
        var winners = roundWinners(round);
        if (window.REZERV_LIGLER && window.REZERV_LIGLER.addCupPoints) {
          winners.forEach(function (wc) {
            var we = D.takimlar && D.takimlar[wc];
            if (we && we.lig === "2L") window.REZERV_LIGLER.addCupPoints(wc, 2 + i);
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
        idx: d.idx,
        key: d.key,
        phase: d.idx < 5 ? "eleme" : "ko",
        name: d.name,
        twoLeg: !!d.twoLeg,
        neutral: !!d.neutral,
        dateLabel: d.dateLabel,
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
    return "5 Eleme Turu, Son 16, Çeyrek Final ve Tarafsız Saha Finali tek maç · Yalnız Yarı Final çift maç · Uzatmada +1 değişiklik";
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

  window.ZIRAAT_KUPASI = {
    id: ID,
    ad: NAME,
    logo: LOGO,
    ensure: ensure,
    sync: sync,
    advance: advance,
    settleFillerMatches: settleFillerMatches,
    onDayAdvance: function () { return sync(); },
    onMatchCommitted: function (m) { if (m && m.turnuva === ID) return sync(m.sezon); return false; },
    resetForNewCareer: resetForNewCareer,
    prelim: function () { return state.rounds[0] || null; },
    groups: function () { return []; },
    knockout: rounds,
    rounds: rounds,
    schedule: schedule,
    matches: cupMatches,
    champion: champion,
    winnerOf: winnerOf,
    tieSummary: tieSummary,
    tieAggregateForMatch: tieAggregateForMatch,
    extraTimeSubAllowed: extraTimeSubAllowed,
    formatText: formatText,
    state: function () { return state; },
    season: function () { return state.season; },
    hasSecondLeague: hasSecondLeague
  };

  ensureFillers(32);
})();
