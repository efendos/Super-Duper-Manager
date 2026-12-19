/* ============================================================
   SEZON ÖNÜ HAZIRLIK TURNUVALARI — js/sezon-onu-kupa.js  (v1)
   · 3 kupa: üst / orta / alt bütçe bandı.
   · Her kupada yönettiğimiz kulüp + 5 AI takım.
   · 15 Haziran'da seçim modalı, 20 Haziran'a kadar pano satırı.
   · 6 takım, 5 maç günü (20/25/30 Haziran, 5/13 Temmuz), tek devreli.
   · Fikstür ekranında üçüncü sekme; turnuva bitince kaybolur.
   · Şampiyon bizsek kupa ödülü + kariyer kupası; RAM'de tutulur.
   · Serie A kariyerinde İtalyan kupa adları; ödül havuzu %20 daha yüksek.
   ============================================================ */
(function () {
  "use strict";

  var B = window.__preseasonBridge;
  if (!B) {
    if (window.console) console.warn("[sezon-onu] __preseasonBridge yok — main.js önce yüklenmeli");
    return;
  }

  var DATA = window.FIKSTUR_DATA || null;
  var CUPS = null;
  var ACTIVE_ID = null;
  var SELECTION_DONE = false;
  var AUTO_OPENED = false;
  var MODAL_BUILT = false;
  var MODAL_SCROLL = null;
  var CUP_CLUB_ID = null;

  var MATCHDAY_OFFSETS = [19, 24, 29, 34, 42];
  var SEASON_BASE = 0;
  var TR_MONTHS = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  var TR_DAYS = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var TIER_LABEL = { ust: "ÜST SEVİYE", orta: "ORTA SEVİYE", alt: "ALT SEVİYE" };
  var TIER_PRIZE = { ust: [5000000, 7000000], orta: [2500000, 4000000], alt: [500000, 2000000] };
  var TIER_CENTER = { ust: 3, orta: 9, alt: 16 };
  var NAME_POOL = [
    "Anadolu Kupası", "Boğaz Kupası", "Marmara Kupası", "Ege Kupası",
    "Akdeniz Kupası", "Karadeniz Kupası", "Toros Kupası", "Kapadokya Kupası",
    "Fırat Kupası", "Dicle Kupası", "Sakarya Kupası", "Kızılırmak Kupası",
    "Van Gölü Kupası", "Çanakkale Kupası", "Pamukkale Kupası", "Nemrut Kupası"
  ];
  /* Serie A kariyerinde hazırlık turnuvaları İtalyan adlarıyla oynanır. */
  var NAME_POOL_IT = [
    "Trofeo San Siro", "Trofeo della Madonnina", "Coppa delle Alpi", "Coppa del Mediterraneo",
    "Trofeo di Roma", "Coppa Toscana", "Trofeo del Nord", "Coppa Adriatica",
    "Trofeo Vesuvio", "Coppa delle Dolomiti", "Trofeo di Firenze", "Coppa Sardegna",
    "Trofeo dell'Etna", "Coppa del Tirreno", "Trofeo di Puglia", "Coppa delle Langhe"
  ];
  /* Serie B kariyerine özel İtalyan hazırlık kupaları */
  var NAME_POOL_FR = [
    "Trophée de Paris", "Coupe de la Côte d'Azur", "Trophée du Rhône", "Coupe de Bretagne",
    "Trophée des Alpes", "Coupe de Normandie", "Trophée du Nord", "Coupe d'Aquitaine",
    "Trophée d'Alsace", "Coupe de Provence", "Trophée de la Loire", "Coupe Occitanie",
    "Trophée de Bourgogne", "Coupe de Champagne", "Trophée de la Seine", "Coupe des Pyrénées"
  ];
  var NAME_POOL_SERIE_B = [
    "Trofeo Serie B", "Coppa Cadetti", "Trofeo Appennino", "Coppa Emilia-Romagna",
    "Trofeo della Laguna", "Coppa Sicilia", "Trofeo Lombardo", "Coppa del Po",
    "Trofeo Adriatico", "Coppa Calabria", "Trofeo delle Mura", "Coppa dell'Umbria",
    "Trofeo Veneto", "Coppa delle Alpi B", "Trofeo Liguria", "Coppa Magna Grecia"
  ];
  var TIMES = ["17:00", "19:00", "20:00", "21:30"];

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function isoAddDays(iso, days) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return iso;
    var d = new Date(+p[0], +p[1] - 1, +p[2] + days);
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function dateText(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return iso || "—";
    return (+p[2]) + " " + (TR_MONTHS[+p[1] - 1] || "");
  }
  function dateDayText(iso) {
    var p = String(iso || "").split("-");
    if (p.length !== 3) return dateText(iso);
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return dateText(iso) + " " + (TR_DAYS[d.getDay()] || "");
  }
  function activeCup() {
    if (!CUPS || !ACTIVE_ID) return null;
    for (var i = 0; i < CUPS.length; i++) if (CUPS[i].id === ACTIVE_ID) return CUPS[i];
    return null;
  }
  function pendingSelection() {
    return !!(CUPS && !ACTIVE_ID && !SELECTION_DONE);
  }
  function seasonDay() { return B.dayOffset() - SEASON_BASE; }
  function cupISO(off) { return B.isoAtOffset(SEASON_BASE + off); }
  function isSelectionWindow() { var d = seasonDay(); return d >= 14 && d <= 19; }
  function selectionOpen() { return seasonDay() >= 14; }
  function allCupFixtures(cup) {
    var out = [];
    if (!DATA || !DATA.maclar || !cup) return out;
    for (var i = 0; i < DATA.maclar.length; i++) {
      var m = DATA.maclar[i];
      if (m && m.turnuva === cup.id) out.push({ idx: i, m: m });
    }
    return out;
  }
  function stadiumOf(code) {
    var ms = DATA ? DATA.maclar || [] : [];
    for (var i = 0; i < ms.length; i++) if (ms[i].ev === code && ms[i].stadyum) return ms[i].stadyum;
    var t = B.teamOfCode(code);
    return t ? (t.name + " Stadyumu") : "Stadyum";
  }
  function prizeFor(tier) {
    var r = TIER_PRIZE[tier] || TIER_PRIZE.orta;
    var v = r[0] + Math.random() * (r[1] - r[0]);
    /* İKİ LİG: 1. Lig kulübünün hazırlık kupası pastası — Kasım 2026'da
       kullanıcı talebiyle %66 daha kısildi (0,5 × 0,34 = 0,17) */
    var club = B.myClub();
    if (club && club.league === "TFF 1. Lig") v *= 0.17;
    /* Serie A: İtalya'ya özel kupa ödülleri Türk kupa havuzundan %20 yüksek.
       Serie B: Serie B'ye özel hazırlık kupaları Serie A'dan %50 daha az ödül verir. */
    if (club && club.league === "Serie A") v *= 1.2;
    else if (club && club.league === "Serie B") v *= 0.6;
    else if (club && club.league === "Ligue 1") v *= 1.38; /* +20% Fransa hazirlik kupasi geliri */
    return Math.round(v / 100000) * 100000;
  }

  function buildCups() {
    var club = B.myClub();
    if (!club || !DATA) return;
    var code = B.teamCode(club);
    if (!code) return;
    CUP_CLUB_ID = club.id;
    /* İKİ LİG: hazırlık kupası havuzu kulübün KENDİ liginden seçilir —
       Süper Lig kulübü 1. Lig ekibiyle, 1. Lig kulübü Süper Lig deviyle eşleşmez */
    var teams = (B.allTeams() || []).filter(function (t) {
      return t && B.teamCode(t) && (!t.league || !club.league || t.league === club.league);
    });
    /* 1. Lig kariyerinde ALT SEVİYE kupası bazen 2. Lig kulüplerini de
       ağırlar; üst/orta kupalar kendi liginden kalır. 2. Lig kulüpleri
       seçilebilir lig değil, yalnız bu hazırlık turnuvasında AI olarak yer alır. */
    var lowerTeams = [];
    if (club.league === "TFF 1. Lig") {
      lowerTeams = (B.allTeams() || []).filter(function (t) {
        return t && t.league === "TFF 2. Lig" && B.teamCode(t);
      }).sort(function (a, b) {
        return B.startBudgetOf(b) - B.startBudgetOf(a);
      });
    }
    var sorted = teams.slice().sort(function (a, b) {
      var d = B.startBudgetOf(b) - B.startBudgetOf(a);
      return d !== 0 ? d : String(a.name || "").localeCompare(String(b.name || ""), "tr");
    });
    var ranks = {};
    sorted.forEach(function (t, i) { ranks[String(t.id)] = i + 1; });
    var names = shuffle(
      club.league === "Serie B" ? NAME_POOL_SERIE_B
      : club.league === "Serie A" ? NAME_POOL_IT
      : club.league === "Ligue 1" ? NAME_POOL_FR
      : NAME_POOL
    ).slice(0, 3);
    var tiers = ["ust", "orta", "alt"];
    CUPS = tiers.map(function (tier, ti) {
      var pool = sorted.filter(function (t) { return t !== club; });
      pool.sort(function (a, b) {
        var da = Math.abs((ranks[String(a.id)] || 18) - TIER_CENTER[tier]);
        var db = Math.abs((ranks[String(b.id)] || 18) - TIER_CENTER[tier]);
        return da !== db ? da - db : (ranks[String(a.id)] || 18) - (ranks[String(b.id)] || 18);
      });
      var codes = [code];
      var seen = {};
      seen[code] = 1;
      var withLower = tier === "alt" && lowerTeams.length >= 2 && Math.random() < 0.62;
      /* Alt kupada 3 kulüp kendi ligimizden, 2 kulüp 2. Lig'den gelir. */
      var firstSlots = withLower ? 3 : pool.length;
      for (var i = 0; i < pool.length && codes.length < 1 + firstSlots && codes.length < 6; i++) {
        var c = B.teamCode(pool[i]);
        if (!c || seen[c]) continue;
        seen[c] = 1;
        codes.push(c);
      }
      if (withLower) {
        var lows = shuffle(lowerTeams).slice(0, 2);
        lows.forEach(function (lt) {
          var lc = B.teamCode(lt);
          if (lc && !seen[lc] && codes.length < 6) { seen[lc] = 1; codes.push(lc); }
        });
      }
      for (var j = 0; j < pool.length && codes.length < 6; j++) {
        var c2 = B.teamCode(pool[j]);
        if (!c2 || seen[c2]) continue;
        seen[c2] = 1;
        codes.push(c2);
      }
      for (var k = 0; k < sorted.length && codes.length < 6; k++) {
        var c3 = B.teamCode(sorted[k]);
        if (!c3 || seen[c3]) continue;
        seen[c3] = 1;
        codes.push(c3);
      }
      return {
        id: "ps-" + ti + "-" + Math.random().toString(36).slice(2, 8),
        tier: tier,
        name: names[ti],
        prize: prizeFor(tier),
        codes: codes,
        fixtures: [],
        done: false,
        champion: null,
        selected: false
      };
    });
    ACTIVE_ID = null;
    SELECTION_DONE = false;
    AUTO_OPENED = false;
  }

  function generateFixtures(cup) {
    if (!cup || !DATA || cup.fixtures.length) return;
    var ids = shuffle(cup.codes).slice(0, 6);
    if (ids.length < 6) return;
    var fixed = ids[0];
    var rest = ids.slice(1);
    for (var r = 0; r < 5; r++) {
      var pairs = [[fixed, rest[r]]];
      for (var i = 1; i <= 2; i++) pairs.push([rest[(r + i) % 5], rest[(r + 5 - i) % 5]]);
      var times = shuffle(TIMES).slice(0, 3);
      var iso = cupISO(MATCHDAY_OFFSETS[r]);
      pairs.forEach(function (pair, pi) {
        var home = Math.random() < 0.5 ? pair[0] : pair[1];
        var away = home === pair[0] ? pair[1] : pair[0];
        var m = {
          ev: home,
          dep: away,
          tarih: iso,
          saat: times[pi % times.length],
          stadyum: stadiumOf(home),
          skor: null,
          kod: "PS-" + cup.id + "-" + (r + 1) + "-" + pi,
          turnuva: cup.id,
          tur: r + 1,
          kupaAdi: cup.name,
          kupaTier: cup.tier
        };
        DATA.maclar.push(m);
        cup.fixtures.push(DATA.maclar.length - 1);
      });
    }
    cup.matchdays = MATCHDAY_OFFSETS.map(function (off) { return cupISO(off); });
  }

  function cupStandings(cup) {
    if (!cup) return [];
    var acc = {};
    cup.codes.forEach(function (code) {
      acc[code] = { code: code, team: B.teamOfCode(code), o: 0, g: 0, b: 0, m: 0, a: 0, y: 0, av: 0, p: 0 };
    });
    allCupFixtures(cup).forEach(function (e) {
      var m = e.m, s = m.skor;
      if (!s) return;
      var H = acc[m.ev], A = acc[m.dep];
      if (!H || !A) return;
      H.o++; A.o++;
      H.a += s[0]; H.y += s[1];
      A.a += s[1]; A.y += s[0];
      if (s[0] > s[1]) { H.g++; A.m++; H.p += 3; }
      else if (s[0] < s[1]) { A.g++; H.m++; A.p += 3; }
      else { H.b++; A.b++; H.p++; A.p++; }
    });
    var rows = cup.codes.map(function (c) { return acc[c]; }).filter(function (r) { return r && r.team; });
    rows.forEach(function (r) { r.av = r.a - r.y; });
    function h2h(a, b) {
      var pa = 0, pb = 0;
      allCupFixtures(cup).forEach(function (e) {
        var m = e.m;
        if (!m.skor) return;
        if (!((m.ev === a.code && m.dep === b.code) || (m.ev === b.code && m.dep === a.code))) return;
        var ah = m.ev === a.code ? m.skor[0] : m.skor[1];
        var bh = m.ev === b.code ? m.skor[0] : m.skor[1];
        if (ah > bh) pa += 3; else if (ah < bh) pb += 3; else { pa++; pb++; }
      });
      return pb - pa;
    }
    rows.sort(function (x, y) {
      if (y.p !== x.p) return y.p - x.p;
      if (y.av !== x.av) return y.av - x.av;
      if (y.a !== x.a) return y.a - x.a;
      if (y.g !== x.g) return y.g - x.g;
      var zh = h2h(x, y);
      if (zh !== 0) return zh;
      var nm = String(x.team.name || "").localeCompare(String(y.team.name || ""), "tr");
      if (nm !== 0) return nm;
      return String(x.code).localeCompare(String(y.code));
    });
    rows.forEach(function (r, i) { r.rank = i + 1; });
    return rows;
  }

  function matchdayGroups(cup) {
    if (!cup) return [];
    var groups = {};
    allCupFixtures(cup).forEach(function (e) {
      var tur = e.m.tur || 1;
      (groups[tur] = groups[tur] || []).push(e);
    });
    return Object.keys(groups).map(Number).sort(function (a, b) { return a - b; }).map(function (tur) {
      var items = groups[tur];
      items.sort(function (a, b) { return String(a.m.saat).localeCompare(String(b.m.saat)); });
      return { tur: tur, tarih: items[0].m.tarih, items: items };
    });
  }

  function finalizeCup(cup) {
    if (!cup || cup.done) return false;
    var myCode = B.teamCode(B.myClub());
    var today = B.isoAtOffset(B.dayOffset());
    var lastISO = cup.matchdays && cup.matchdays.length ? cup.matchdays[cup.matchdays.length - 1] : "";
    var fx = allCupFixtures(cup);
    var allScored = fx.length === 15 && fx.every(function (e) { return !!e.m.skor; });
    if (!allScored && lastISO && today > isoAddDays(lastISO, 2)) {
      /* GRACE: oynanmayan bizim maçlar 0-3 hükmen; AI maçları 0-0 tamamlanır */
      fx.forEach(function (e) {
        var m = e.m;
        if (m.skor) return;
        var mine = m.ev === myCode || m.dep === myCode;
        if (!mine) m.skor = [0, 0];
        else if (m.ev === myCode) m.skor = [0, 3];
        else m.skor = [3, 0];
      });
      allScored = fx.length === 15 && fx.every(function (e) { return !!e.m.skor; });
      B.refreshFixtureSurfaces();
    }
    if (!allScored) return false;

    var rows = cupStandings(cup);
    if (!rows.length) return false;
    var champ = rows[0];
    cup.done = true;
    cup.champion = champ.code;
    if (champ.code === myCode) {
      B.creditBudget(B.myClub(), cup.prize);
      B.addTrophy();
      B.pushNews(
        "Kupa bizim: " + cup.name,
        "Sezon önü hazırlık turnuvası " + cup.name + "'nda şampiyon " + champ.team.name + " oldu.\n\n" +
        "Ödül: " + B.fmtMoney(cup.prize) + ". Kupa, yönetim kariyerine eklendi. Lig sezonu öncesi moral üst seviyede."
      );
      B.showToast(cup.name + " şampiyonu " + champ.team.name + " — ödül " + B.fmtMoney(cup.prize));
    } else {
      B.pushNews(
        cup.name + " tamamlandı",
        "Sezon önü hazırlık turnuvası " + cup.name + "'nda şampiyon " + champ.team.name + " oldu. " +
        "Turnuva ödülü " + B.fmtMoney(cup.prize) + "."
      );
      B.showToast(cup.name + " tamamlandı — şampiyon " + champ.team.name);
    }
    ACTIVE_ID = null;
    SELECTION_DONE = true;
    B.refreshFixtureSurfaces();
    B.refreshDash();
    return true;
  }

  function selectCup(id, opts) {
    opts = opts || {};
    if (!CUPS) return false;
    if (SELECTION_DONE || ACTIVE_ID) { B.showToast("Hazırlık turnuvası seçimi yapıldı."); return false; }
    var cup = null;
    for (var i = 0; i < CUPS.length; i++) if (CUPS[i].id === id) { cup = CUPS[i]; break; }
    if (!cup) return false;
    cup.selected = true;
    ACTIVE_ID = cup.id;
    SELECTION_DONE = true;
    generateFixtures(cup);
    closeModal();
    B.showToast(cup.name + " seçildi — fikstür oluşturuldu.");
    B.refreshFixtureSurfaces();
    B.refreshDash();
    maybeOpenRow();
    if (opts.openTab !== false) setTimeout(function () { B.openFixtureCupTab(); }, 180);
    return true;
  }

  function autoSelectMid() {
    if (!CUPS || SELECTION_DONE || ACTIVE_ID) return false;
    var mid = CUPS[1];
    if (!mid) return false;
    var ok = selectCup(mid.id, { openTab: false });
    if (ok) B.showToast("Seçim yapılmadı — orta seviye " + mid.name + " otomatik atandı.");
    return ok;
  }

  function dashRowHtml() {
    if (!CUPS || ACTIVE_ID || SELECTION_DONE) return "";
    var d = seasonDay();
    if (d < 14 || d > 19) return "";
    return '<div class="fx-ps-row" data-ps-open="1" role="button" tabindex="0">' +
      '<span class="fx-ps-ic">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 21h8"></path><path d="M12 17v4"></path><path d="M7 4h10v5a5 5 0 0 1-10 0z"></path><path d="M7 5H4v2a4 4 0 0 0 4 4"></path><path d="M17 5h3v2a4 4 0 0 1-4 4"></path></svg>' +
      '</span>' +
      '<span class="fx-ps-txt"><b>Hazırlık Turnuvası</b><small>3 kupa · 6 takım · 15–20 Haziran arası seç</small></span>' +
      '<span class="fx-ps-go">SEÇ ▸</span>' +
    '</div>';
  }

  function maybeOpenRow() {
    if (typeof window.FIKSTUR !== "undefined" && window.FIKSTUR && window.FIKSTUR.renderDashPreview) {
      window.FIKSTUR.renderDashPreview();
    }
  }

  function buildModal() {
    if (MODAL_BUILT) return;
    MODAL_BUILT = true;
    var host = document.createElement("div");
    host.id = "psModal";
    host.className = "ps-overlay";
    host.innerHTML =
      '<div class="ps-modal" role="dialog" aria-modal="true" aria-label="Sezon önü hazırlık turnuvası">' +
      '  <div class="ps-modal-scroll scroll-view" id="psModalScroll">' +
      '    <div class="ps-modal-content" id="psModalContent">' +
      '      <header class="ps-head">' +
      '        <div><span class="ps-kicker">SEZON ÖNÜ · ZORUNLU SEÇİM</span><h3>HAZIRLIK TURNUVASI SEÇ</h3></div>' +
      '      </header>' +
      '      <p class="ps-sub">Yönettiğin kulüp her kupada yer alır. Bütçe sıralamasına göre 5 AI takım eşleşir. Bir kupa seçmeden gün ilerleyemezsin.</p>' +
      '      <div class="ps-cups" id="psCups"></div>' +
      '    </div>' +
      '    <div class="scrollbar"><div class="scrollbar-thumb" id="psModalThumb"></div></div>' +
      '  </div>' +
      '</div>';
    (window.UI && window.UI.canvas ? window.UI.canvas() : document.body).appendChild(host);
    host.querySelector("#psCups").addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-ps-cup]") : null;
      if (btn) selectCup(btn.getAttribute("data-ps-cup"));
    });
  }

  function cupCardHtml(cup) {
    var myCode = B.teamCode(B.myClub());
    var teamsHtml = cup.codes.map(function (code) {
      var t = B.teamOfCode(code);
      if (!t) return "";
      return '<span class="ps-team' + (code === myCode ? " ps-team-mine" : "") + '">' +
        '<img src="' + esc(B.localTeamLogo(t)) + '" alt="">' +
        '<span>' + esc(t.name) + '</span>' +
        (code === myCode ? '<i>SEN</i>' : '') + '</span>';
    }).join("");
    var dates = MATCHDAY_OFFSETS.map(function (off) { return dateText(cupISO(off)); }).join(" · ");
    return '<article class="ps-cup ps-cup-' + cup.tier + '">' +
      '<div class="ps-cup-top"><span class="ps-tier">' + TIER_LABEL[cup.tier] + '</span><span class="ps-prize">' + B.fmtMoney(cup.prize) + '</span></div>' +
      '<h4 class="ps-name">' + esc(cup.name) + '</h4>' +
      '<div class="ps-teams">' + teamsHtml + '</div>' +
      '<div class="ps-dates">' + esc(dates) + '</div>' +
      '<button type="button" class="ps-select" data-ps-cup="' + esc(cup.id) + '">SEÇ</button>' +
    '</article>';
  }

  function openModal() {
    if (!CUPS) buildCups();
    if (!CUPS) { B.showToast("Kulüp bilgisi hazır değil."); return; }
    if (ACTIVE_ID || SELECTION_DONE) { B.showToast("Hazırlık turnuvası seçimi yapıldı."); return; }
    var d = seasonDay();
    if (d < 14) { B.showToast("Hazırlık turnuvası seçimi 15 Haziran'da açılır."); return; }
    buildModal();
    var host = document.getElementById("psModal");
    var box = document.getElementById("psCups");
    if (!host || !box) return;
    box.innerHTML = CUPS.map(cupCardHtml).join("");
    host.classList.add("open");
    setTimeout(function () {
      var vp = document.getElementById("psModalScroll");
      var ct = document.getElementById("psModalContent");
      var th = document.getElementById("psModalThumb");
      if (!vp || !ct || !th || !window.CustomScroll) return;
      if (!MODAL_SCROLL) {
        try { MODAL_SCROLL = new window.CustomScroll(vp, ct, th); } catch (e) { MODAL_SCROLL = null; }
      } else {
        MODAL_SCROLL.refresh();
      }
    }, 30);
    setTimeout(function () { if (MODAL_SCROLL) MODAL_SCROLL.refresh(); }, 260);
  }

  function closeModal() {
    var host = document.getElementById("psModal");
    if (host) host.classList.remove("open");
  }

  function maybeAutoOpen() {
    if (AUTO_OPENED || ACTIVE_ID || SELECTION_DONE) return;
    var d = seasonDay();
    if (d >= 14 && d <= 19) {
      AUTO_OPENED = true;
      openModal();
    }
  }

  function onDayAdvance() {
    if (!CUPS) buildCups();
    if (!CUPS) return;
    var d = B.dayOffset();
    if (!ACTIVE_ID && !SELECTION_DONE) {
      maybeAutoOpen();
    }
    if (ACTIVE_ID) {
      var cup = activeCup();
      if (cup) {
        cupStandings(cup); /* puan durumu tazelensin */
        finalizeCup(cup);
      }
    }
    maybeOpenRow();
  }

  function onMatchCommitted(m) {
    if (!CUPS) return;
    if (!m || !m.turnuva) {
      if (ACTIVE_ID) {
        var c0 = activeCup();
        if (c0) finalizeCup(c0);
      }
      return;
    }
    var cup = null;
    for (var i = 0; i < CUPS.length; i++) if (CUPS[i].id === m.turnuva) { cup = CUPS[i]; break; }
    if (!cup) return;
    if (cup.id === ACTIVE_ID) finalizeCup(cup);
  }

  function initCareer() {
    var club = B.myClub();
    if (!club) return;
    if (CUPS && CUP_CLUB_ID === club.id) {
      maybeOpenRow();
      return;
    }
    /* Kariyer içinde kulüp değişimi yalnız açık reset akışıyla olur.
       Profil ziyareti kupayı yeniden kurmamalı. */
    if (CUPS && CUP_CLUB_ID && CUP_CLUB_ID !== club.id) return;
    buildCups();
    maybeOpenRow();
    maybeAutoOpen();
  }

  function resetForNewCareer() {
    if (DATA && DATA.maclar) {
      DATA.maclar = DATA.maclar.filter(function (m) { return !m || !m.turnuva; });
    }
    SEASON_BASE = 0;
    CUPS = null;
    ACTIVE_ID = null;
    SELECTION_DONE = false;
    AUTO_OPENED = false;
    CUP_CLUB_ID = null;
    closeModal();
  }

  function resetForNewSeason(nextSeason) {
    if (DATA && DATA.maclar) {
      DATA.maclar = DATA.maclar.filter(function (m) { return !m || !m.turnuva; });
    }
    var year = String(nextSeason || "").split("-")[0];
    SEASON_BASE = (year && B.dayOffsetOfISO) ? B.dayOffsetOfISO(year + "-06-01") : 0;
    CUPS = null;
    ACTIVE_ID = null;
    SELECTION_DONE = false;
    AUTO_OPENED = false;
    CUP_CLUB_ID = null;
    closeModal();
    buildCups();
    maybeOpenRow();
  }

  window.SEZONONU = {
    initCareer: initCareer,
    resetForNewCareer: resetForNewCareer,
    resetForNewSeason: resetForNewSeason,
    isSelectionWindow: isSelectionWindow,
    selectionOpen: selectionOpen,
    onDayAdvance: onDayAdvance,
    onMatchCommitted: onMatchCommitted,
    openModal: openModal,
    closeModal: closeModal,
    selectCup: selectCup,
    autoSelectMid: autoSelectMid,
    finalize: function () { return finalizeCup(activeCup()); },
    activeCup: activeCup,
    pendingSelection: pendingSelection,
    cups: function () { return CUPS; },
    standings: function () { return cupStandings(activeCup()); },
    cupMatches: function () { return allCupFixtures(activeCup()); },
    matchdayGroups: function () { return matchdayGroups(activeCup()); },
    isActive: function () { return !!activeCup(); },
    dashRowHtml: dashRowHtml
  };

  document.addEventListener("click", function (e) {
    var row = e.target.closest ? e.target.closest("[data-ps-open]") : null;
    if (!row) return;
    e.preventDefault();
    e.stopPropagation();
    openModal();
  }, true);
})();
