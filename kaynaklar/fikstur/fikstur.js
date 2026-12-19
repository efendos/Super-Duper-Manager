/* ============================================================
   FİKSTÜR MODÜLÜ — kaynaklar/fikstur/fikstur.js  (v3)
   (Task 45: kullanıcı — "fikstürü açılabilir yap, maçlarımız ve lig
   tablosu bölümleri olsun; maçlarımızda takımların GERÇEK fikstürlerini
   internetten çek (şimdilik kupa yok); lig tablosunda veya fikstürde
   bir kulübün ismine tıklarsak kulüp profiline girebilmeliyim;
   önizlemede önümüzdeki 5 maç ve sol üstte yıl + gün olsun")

   (Task 46: "hepsi yüklensin" → sekme/kapsam değişiminde kaydırma
   en üste + paket veriyle anında açılma.)

   (Task 47 #64: kullanıcı — "gerçek maçları girme, 0 puan hiçbir maç
   oynanmamış başlansın" → CANLI SONUÇ KATMANI (ESPN + TheSportsDB)
   TAMAMEN KAPATILDI, paketteki gerçek skorlar silindi. Lig artık
   SIFIRDAN başlar: bütün kulüpler 0 puan / 0 maç; fikstürde yalnız
   tarih görünür (saat alanı kaldırıldı). Maç motoru geldiğinde burası beslenir.)

   main.js ile bağlantı: window.__fxBridge (oyun çekirdeği yardımcıları)
   Modül API'si:        window.FIKSTUR (main.js register ile alır)
   Yükleme sırası:      main.js → fikstur-data.js → fikstur.js (index.html)

   Veri KATMANI:
   - js/fikstur-data.js  : GERÇEK 2026-27 Süper Lig fikstürü (306 maç,
     tarih + saat + hafta + stadyum) — SKOR YOK (Task 47 #64: 54 maçın
     gömülü gerçek skoru silindi, lig 0'dan başlar).
   - CANLI KATMAN KAPALI (Task 47 #64): refreshLive NO-OP — ESPN/
     TheSportsDB'ye hiç istek atılmaz, hiçbir gerçek skor birleşmez.
   - Sadece LİG maçları vardır (kullanıcı: "şimdilik avrupa kupaları
     veya başka kupalar yok").

   Bölümler:
   - MAÇLARIMIZ  : Kulübüm (34 maç, hafta hafta) | Tüm Lig (306 maç)
     · bütün maçlar SKORSUZ — yalnız tarih (lig 0'dan başlar, #64)
     · kulüp adı/logosu TIKLANIR → kulüp profili (openTeam, geri dönüş
       fixtureScreen'e — main.js teamBackTarget)
   - LİG TABLOSU : puan durumu — HEPSI 0 (O/G/B/M/A/Y/P = 0), alfabetik
     sıra; sıra/kulüp tıklanır → kulüp profili
   - DASH KARTI  : Takvim kartı artık FİKSTÜR kartı — SOL ÜSTTE yıl+gün,
     altında ÖNÜMÜZDEKİ 5 MAÇ; karta tıklayınca ekran açılır.

   İşaretleme enjeksiyonu: kaynaklar/fikstur/fikstur.html HTTP ile;
   file:// modunda aşağıdaki FX_MARKUP_FALLBACK birebir kopyası kullanılır.
   ============================================================ */
(function () {
  "use strict";

  var B = window.__fxBridge;
  if (!B) {
    if (window.console) console.warn("[fikstur] __fxBridge yok — main.js önce yüklenmeli");
    return;
  }
  if (!window.FIKSTUR_DATA) {
    if (window.console) console.warn("[fikstur] FIKSTUR_DATA yok — fikstur-data.js yüklenmemiş");
  }

  var $ = B.$;
  var showScreen = B.showScreen;

  /* ============================================================
     1) İŞARETLEME ENJEKSİYONU
     ============================================================ */
  var FX_MARKUP_FALLBACK = [
    '<section id="fixtureScreen" class="screen setup-screen">',
    '  <header class="sub-header">',
    '    <button id="fxBack" class="back-btn" aria-label="Geri dön">',
    '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">',
    '        <line x1="19" y1="12" x2="5" y2="12"></line>',
    '        <polyline points="12 19 5 12 12 5"></polyline>',
    '      </svg>',
    '    </button>',
    '    <h2 class="sub-title">FİKSTÜR</h2>',
    '    <span id="fxHeadDate" class="fx-head-date" data-tip="OYUN TARİHİ\\nFikstür bu takvime göre akar — İLERLE\'ye bastıkça maçlar yaklaşır.">-</span>',
    '  </header>',
    '  <div class="fx-wrap">',
    '    <div class="fx-tabs" role="tablist" aria-label="Fikstür bölümleri">',
    '      <button type="button" id="fxTabMac" class="fx-tab on" data-tip="MAÇLARIMIZ\\nKulübünün lig fikstürü — hafta hafta tarih ve saatlerle.">MAÇLARIMIZ</button>',
    '      <button type="button" id="fxTabTablo" class="fx-tab" data-tip="LİG TABLOSU\\nPuan durumu — sezon 0 puandan başlar, henüz hiçbir maç oynanmadı.">LİG TABLOSU</button>',
    '      <button type="button" id="fxTabZiraat" class="fx-tab fx-tab-cup" style="display:none" data-tip="ZİRAAT TÜRKİYE KUPASI\\n5 Eleme Turu, Son 16, Çeyrek Final ve Final tek maç; Yarı Final çift maç · Uzatmada +1 değişiklik.">ZİRAAT KUPASI</button>',
    '      <button type="button" id="fxTabKupa" class="fx-tab" style="display:none" data-tip="HAZIRLIK KUPASI\\nSezon önü turnuvası — puan durumu ve 5 maç günü. Turnuva bitince kaybolur.">HAZIRLIK KUPASI</button>',
    '    </div>',
    '    <div class="fx-scope-row" id="fxScopeRow">',
    '      <div class="fx-scope-toggle">',
    '        <button type="button" id="fxScopeMine" class="fx-scope-btn on" data-tip="KULÜBÜM\\nSadece kendi kulübünün fikstürü — navigatörden bağımsız, daima bize kilitli.">KULÜBÜM</button>',
    '        <button type="button" id="fxScopeAll" class="fx-scope-btn" data-tip="TÜM LİG\\nGezginde seçili ligdeki bütün kulüplerin maçları hafta hafta.">TÜM LİG</button>',
    '      </div>',
    '      <span id="fxLiveTag" class="fx-live-tag" style="display:none">CANLI VERİ</span>',
    '    </div>',
    '    <div id="fxScroll" class="scroll-view fx-scroll">',
    '      <div class="scroll-content fx-content">',
    '        <div id="fxMacList" class="fx-mac-list"></div>',
    '        <div id="fxTabloList" class="fx-tablo-list" style="display:none"></div>',
    '        <div id="fxKupaList" class="fx-kupa-list" style="display:none"></div>',
    '        <div id="fxZiraatList" class="fx-zk-list" style="display:none"></div>',
    '      </div>',
    '      <div class="scrollbar"><div id="fxThumb" class="scrollbar-thumb"></div></div>',
    '    </div>',
    '    <div class="fx-lig-nav" id="fxLigNav">',
    '      <button type="button" id="fxNavPrev" class="fx-nav-btn" aria-label="Yukarı lig" data-tip="YUKARI LİG\\nSola bas: bir üst lige (kademede yukarı) geçer.">',
    '        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>',
    '      </button>',
    '      <div class="fx-nav-center">',
    '        <img id="fxNavLogo" src="" alt="" draggable="false">',
    '        <span id="fxNavName">—</span>',
    '      </div>',
    '      <div class="fx-country-drawer" id="fxCountryDrawer">',
    '        <div class="fx-country-menu" id="fxCountryMenu" hidden>',
    '          <div class="fx-country-menu-head"><span>ÜLKE SEÇ</span><b>FİKSTÜR</b></div>',
    '          <button type="button" class="fx-country-item on" data-country="TR" role="option" aria-selected="true">',
    '            <img src="kaynaklar/bayraklar/tr.svg" alt="TR" draggable="false"><span>TÜRKİYE</span><i>AKTİF</i>',
    '          </button>',
    '          <button type="button" class="fx-country-item" data-country="IT" role="option" aria-selected="false">',
'            <img src="kaynaklar/bayraklar/it.svg" alt="IT" draggable="false"><span>İTALYA</span><i>AÇIK</i>',
'          </button>',
'          <button type="button" class="fx-country-item" data-country="FR" role="option" aria-selected="false">',
'            <img src="kaynaklar/bayraklar/fr.svg" alt="FR" draggable="false"><span>FRANSA</span><i>AÇIK</i>',
'          </button>',
'          <p class="fx-country-note">Türkiye, İtalya ve Fransa ligleri arasında geçiş yapabilirsin.</p>',
    '        </div>',
    '        <button type="button" id="fxCountryToggle" class="fx-country-toggle" aria-expanded="false" data-tip="ÜLKE\\nFikstür ülkesini değiştir. Türkiye veya İtalya arasında geçiş yap.">',
    '          <img class="fx-country-flag" id="fxCountryFlag" src="kaynaklar/bayraklar/tr.svg" alt="TR" draggable="false">',
    '          <b id="fxCountryCurrent">TÜRKİYE</b>',
    '          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>',
    '        </button>',
    '      </div>',
    '      <button type="button" id="fxNavNext" class="fx-nav-btn" aria-label="Aşağı lig" data-tip="AŞAĞI LİG\\nSağa bas: bir alt lige (kademede aşağı) veya sonraki gruba geçer.">',
    '        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>',
    '      </button>',
    '    </div>',
    '  </div>',
    '</section>'
  ].join("\n");

  var fxMarkupReady = false;

  function fxInjectMarkup(done) {
    var host = (window.UI && window.UI.canvas ? window.UI.canvas() : document.body);
    if (!host) { setTimeout(function () { fxInjectMarkup(done); }, 20); return; }
    if (window.location.protocol === "file:") {
      host.insertAdjacentHTML("beforeend", FX_MARKUP_FALLBACK);
      done();
      return;
    }
    fetch("kaynaklar/fikstur/fikstur.html?v=7")
      .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
      .then(function (html) {
        var i = html.indexOf("<section");
        if (i > 0) html = html.slice(i); /* başdaki yorumları at */
        host.insertAdjacentHTML("beforeend", html);
        done();
      })
      .catch(function () {
        host.insertAdjacentHTML("beforeend", FX_MARKUP_FALLBACK);
        done();
      });
  }

  /* ============================================================
     2) DURUM + YARDIMCILAR
     ============================================================ */
  var DATA = window.FIKSTUR_DATA || null;
  var BASE_LEAGUE = DATA ? DATA.maclar.slice() : [];
  var state = {
    tab: "mac",        /* mac | tablo | kupa */
    scope: "mine",     /* mine | all  */
    navLig: null,      /* gezginde seçili lig (SL → 1L; null = bizim lig) */
    tabloLig: null,    /* eski alan — geriye dönük uyum, navLig ile senkron */
    activeSeason: null,/* aktif lig sezonu (ör. 2026-27) */
    teamByCode: {},    /* kod -> oyun takım objesi */
    codeOfTeamId: {},  /* oyun takım id -> kod */
    myCode: null,      /* bizim kulübün kodu */
    liveTable: null,   /* canlı tablo satırları (TheSportsDB) */
    liveScores: {},    /* maç indeksi -> [ev, dep] (canlı sonuç birleştirme) */
    liveOk: false,     /* canlı veri geldi mi (etiket + kaynak notu) */
    liveBusy: false,
    liveFetchedAt: 0
  };

  var TR_DAYS_L = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
  var TR_MON_S = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  var TR_MON_L = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function parseYMD(s) {
    if (!s) return null;
    var p = String(s).split("-");
    if (p.length !== 3) return null;
    var y = +p[0], m = +p[1], d = +p[2];
    if (!y || !m || !d) return null;
    return new Date(y, m - 1, d);
  }

  function gameDate() {
    var s = B.seasonStart();
    return new Date(s.getFullYear(), s.getMonth(), s.getDate() + B.dayOffset());
  }

  function fmtShort(d) { return d.getDate() + " " + TR_MON_S[d.getMonth()]; }
  function fmtLong(d) {
    return d.getDate() + " " + TR_MON_L[d.getMonth()] + " " + d.getFullYear();
  }

  function normName(s) {
    var map = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "é": "e" };
    var t = String(s || "").toLowerCase();
    var out = "";
    for (var i = 0; i < t.length; i++) out += (map[t[i]] !== undefined ? map[t[i]] : t[i]);
    return out.replace(/[^a-z]/g, "");
  }

  /* TheSportsDB adı → oyun takımı ("Gaziantep" ⊂ "Gaziantep FK") */
  function gameTeamByLooseName(nm) {
    var n = normName(nm);
    if (n.length < 4) return null;
    var teams = B.allTeams() || [];
    for (var i = 0; i < teams.length; i++) {
      var g = normName(teams[i].name);
      if (!g) continue;
      if (n === g || (n.length >= 4 && n.indexOf(g) >= 0) || (g.length >= 4 && g.indexOf(n) >= 0)) return teams[i];
    }
    return null;
  }

  function teamOfCode(kod) { return state.teamByCode[kod] || null; }
  /* İKİ LİG: eski kayıtlarda lig alanı yok — SL varsay */
  function ligOf(m) { return (m && m.lig) || "SL"; }
  function cupLigOf(m) {
    if (!m || !DATA || !DATA.takimlar) return "SL";
    var e = DATA.takimlar[m.ev] || DATA.takimlar[m.dep];
    return (e && (e.lig || "SL")) || "SL";
  }
  function myLig() {
    var c = B.myClub();
    if (c && c.league === "Serie A") return "SA";
    if (c && c.league === "Serie B") return "SB";
    if (c && c.league === "Ligue 1") return "L1";
    if (c && c.league === "Ligue 2") return "L2";
    return c && c.league === "TFF 1. Lig" ? "1L" : "SL";
  }
  function codesOfLig(lig) {
    if (!DATA) return [];
    return Object.keys(DATA.takimlar).filter(function (c) {
      var e = DATA.takimlar[c];
      return e && e.game && (e.lig || "SL") === lig;
    });
  }
  function leagueLabel(lig) {
    if (DATA && DATA.ligler && DATA.ligler[lig]) return DATA.ligler[lig];
    return lig === "2L" ? "TFF 2. Lig" : lig === "1L" ? "TFF 1. Lig" : lig === "SA" ? "Serie A" : lig === "SB" ? "Serie B" : lig === "L1" ? "Ligue 1" : lig === "L2" ? "Ligue 2" : "Trendyol Süper Lig";
  }
  function ligOfTeam(team) {
    if (team && team.league === "Serie A") return "SA";
    if (team && team.league === "Serie B") return "SB";
    if (team && team.league === "Ligue 1") return "L1";
    if (team && team.league === "Ligue 2") return "L2";
    if (team && team.league === "TFF 2. Lig") return "2L";
    return team && team.league === "TFF 1. Lig" ? "1L" : "SL";
  }

  /* ============================================================
     LİG GEZGİNİ (Kasım 2026 — kullanıcı: "üstte ülkeler yazsın ligler
     yerine, sol altta sol/sağ butonları olsun; sağa bastıkça aşağı lig veya
     sonraki grup, sola bastıkça yukarı lig; ortada lig logosu, altında
     ligin ismi; aynısı fikstür yerinde de").
     Ülke şeridi üstte; gezgin ekranın altında. Gruplu lig yapısı gelince
     LIG_SIRA'ya grup anahtarları eklenir — davranış otomatik uyum sağlar.
     ============================================================ */
  var LIG_SIRA = ["SL", "1L", "SA", "SB", "L1", "L2"]; /* sola: kademede YUKARI — sağa: AŞAĞI/sonraki */
  var LIG_SIRA_BY_COUNTRY = { TR: ["SL", "1L"], IT: ["SA", "SB"], FR: ["L1", "L2"] };
  function countryLeagueList(lig) {
    return LIG_SIRA_BY_COUNTRY[countryOfLig(lig)] || ["SL", "1L"];
  }
  var LIG_LOGO = {
    SL: "veritabani/trendyol-super-lig-2026-27/logo.webp?v=2027",
    "1L": "veritabani/tff-1-lig-2026-27/logo.png",
    SA: "veritabani/serie-a-2026-27/logo.svg",
    SB: "veritabani/serie-b-2026-27/logo.png",
    L1: "veritabani/ligue-1-2026-27/logo.png",
    L2: "veritabani/ligue-2-2026-27/logo.png"
  };
  /* ÜLKE → LİG: fikstürde lig değişince ülke rozeti de değişir. */
  var FX_COUNTRIES = {
    TR: { name: "TÜRKİYE", flag: "kaynaklar/bayraklar/tr.svg" },
    IT: { name: "İTALYA", flag: "kaynaklar/bayraklar/it.svg" },
    FR: { name: "FRANSA", flag: "kaynaklar/bayraklar/fr.svg" }
  };
  function countryOfLig(lig) {
    return (lig === "SA" || lig === "SB") ? "IT" : (lig === "L1" || lig === "L2") ? "FR" : "TR";
  }
  function fxLeagueCountryName(lig) {
    var c = FX_COUNTRIES[countryOfLig(lig)];
    return c ? c.name : "TÜRKİYE";
  }
  function syncCountry(lig) {
    var code = countryOfLig(lig || navLig());
    var info = FX_COUNTRIES[code] || FX_COUNTRIES.TR;
    var flag = $("fxCountryFlag");
    var name = $("fxCountryCurrent");
    if (flag) { flag.src = info.flag; flag.alt = code; }
    if (name) name.textContent = info.name;
    var menu = $("fxCountryMenu");
    if (menu) {
      var items = menu.querySelectorAll("[data-country]");
      for (var i = 0; i < items.length; i++) {
        var on = items[i].getAttribute("data-country") === code;
        items[i].classList.toggle("on", on);
        items[i].setAttribute("aria-selected", on ? "true" : "false");
        var mark = items[i].querySelector("i");
        if (mark) mark.textContent = on ? "AKTİF" : "AÇIK";
      }
    }
  }
  function selectCountry(code) {
    if (!FX_COUNTRIES[code]) return;
    var current = countryOfLig(navLig());
    /* KULÜBÜM kendi ülkesinde kalır; başka ülke seçilirse TÜM LİG'e geç. */
    if (state.scope === "mine" && current !== code) state.scope = "all";
    if (state.scope === "all") {
      var target = current === code
        ? navLig()
        : (code === "FR" ? ((myLig() === "L2") ? "L2" : "L1") : (code === "IT" ? ((myLig() === "SB") ? "SB" : "SA") : ((myLig() === "SA" || myLig() === "SB" || myLig() === "L1" || myLig() === "L2") ? "SL" : myLig())));
      state.navLig = target;
      state.tabloLig = target;
    }
    syncScope();
    syncTabs();
    syncNavigator();
    renderMacList();
    renderTablo();
    fxScrollTop();
  }
  /* KULÜBÜM kapsamında lig daima kulübün ligidir. Eski kod yalnız
     syncNavigator içinde hizalıyordu; sekmeye doğrudan geçişte bayat
     state.navLig lig tablosunu yanlış ligde açıyordu. */
  function navLig() { return state.scope === "mine" ? myLig() : (state.navLig || myLig()); }
  function syncNavigator() {
    var prev = $("fxNavPrev"), next = $("fxNavNext"), logo = $("fxNavLogo"), name = $("fxNavName");
    /* KULÜBÜM: alt lig ayarı kilitli — yalnız kendi liginde kalır. */
    var locked = state.scope === "mine";
    if (locked && state.navLig !== myLig()) {
      state.navLig = myLig();
      state.tabloLig = state.navLig;
    }
    var lig = locked ? myLig() : navLig();
    var list = countryLeagueList(lig);
    var i = list.indexOf(lig);
    if (prev) prev.disabled = locked || i <= 0;
    if (next) next.disabled = locked || i < 0 || i >= list.length - 1;
    var navBox = $("fxLigNav");
    if (navBox) navBox.classList.toggle("nav-locked", locked);
    if (prev) prev.classList.toggle("locked", locked);
    if (next) next.classList.toggle("locked", locked);
    if (logo && LIG_LOGO[lig]) logo.src = LIG_LOGO[lig];
    if (name) name.textContent = leagueLabel(lig);
    syncCountry(lig);
  }
  function navStep(dir) {
    if (state.scope === "mine") return;
    var list = countryLeagueList(navLig());
    var i = list.indexOf(navLig());
    var j = i + dir;
    if (i < 0 || j < 0 || j >= list.length) return;
    state.navLig = list[j];
    state.tabloLig = state.navLig;
    syncNavigator();
    renderTablo();
    renderMacList();
    fxScrollTop();
  }

  function logoImg(team, cls) {
    if (!team) {
      return '<span class="' + cls + ' fx-logo-ph">?</span>';
    }
    if (team.filler) {
      var mark = String(team.name || "ALT").replace(/[^A-Za-zÇĞİÖŞÜçğıöşü0-9 ]/g, "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w.charAt(0); }).join("").toLocaleUpperCase("tr-TR");
      return '<span class="' + cls + ' fx-logo-ph fx-filler-logo" title="' + esc(team.name) + '">' + esc(mark || "ALT") + '</span>';
    }
    /* oyunun geri kalanı gibi YEREL logo (logo.webp) + harici yedek */
    var src = B.localTeamLogo ? B.localTeamLogo(team) : team.logo_url;
    return '<img class="' + cls + '" src="' + esc(src) + '" data-fallback="' + esc(team.logo_url || "") + '" alt="' + esc(team.name) + '">';
  }

  /* maçın GERÇEK skoru: canlı birleşme > paketli veri */
  function scoreOf(i, m) {
    if (state.liveScores[i]) return state.liveScores[i];
    return m.skor || null;
  }

  /* ============================================================
     2b) ESPN ADI → OYUN KODU (Task 46 — ESPN dizgi adları farklı:
         "Amed SFK", "Erzurum BB", "Istanbul Basaksehir", "Gaziantep FK",
         "Çorum FK", "Caykur Rizespor", "Goztepe", "Eyupspor"…)
     ============================================================ */
  var ESPN_ALIAS = {
    "amed sfk": "AME", "amedspor": "AME", "amed": "AME",
    "erzurum bb": "EFK", "erzurumspor bb": "EFK", "erzurumspor fk": "EFK", "erzurumspor": "EFK",
    "istanbul basaksehir": "İBF", "istanbul basaksehir fk": "İBF", "basaksehir": "İBF",
    "corum fk": "ÇFK", "corum": "ÇFK",
    "gaziantep fk": "GFK", "gaziantep": "GFK",
    "caykur rizespor": "ÇYR", "rizespor": "ÇYR",
    "genclerbirligi": "GEN", "goztepe": "GÖZ", "göztepe": "GÖZ",
    "eyupspor": "EYÜ", "eyüpspor": "EYÜ",
    "galatasaray": "GAL", "fenerbahce": "FNB", "besiktas": "BJK", "beşiktaş": "BJK",
    "trabzonspor": "TRA", "kasimpasa": "KAS", "konyaspor": "KON",
    "samsunspor": "SAM", "alanyaspor": "ALA", "kocaelispor": "KOC"
  };

  function espnCodeOf(nm) {
    var alias = ESPN_ALIAS[String(nm || "").toLowerCase()];
    if (alias && DATA && DATA.takimlar[alias]) return alias;
    var n = normName(nm);
    if (n.length < 4 || !DATA) return null;
    var codes = Object.keys(DATA.takimlar);
    for (var i = 0; i < codes.length; i++) {
      var g = normName(DATA.takimlar[codes[i]].ad);
      if (!g) continue;
      if (n === g || (g.length >= 4 && n.indexOf(g) >= 0) || (g.length >= 4 && g.indexOf(n) >= 0)) return codes[i];
    }
    return null;
  }

  /* gerçek bugün (kullanıcının saati) — YYYY-MM-DD */
  function realToday() {
    var n = new Date();
    return n.getFullYear() + "-" + String(n.getMonth() + 1).padStart(2, "0") + "-" + String(n.getDate()).padStart(2, "0");
  }

  /* ============================================================
     3) CANLI VERİ (TheSportsDB ücretsiz API — CORS açık)
     ============================================================ */
  var LIVE = {
    base: "https://www.thesportsdb.com/api/v1/json/3/",
    league: "4339",          /* Turkish Super Lig */
    season: "2026-2027",
    ttl: 3 * 60 * 60 * 1000, /* 3 saat */
    key: "sdpFxLive-v2"      /* v2: ESPN birleşimli önbellek */
  };

  /* ESPN — BİRİNCİL canlı skor kaynağı (Task 46): CORS açık, ücretsiz,
     tüm maçlar. Kısıtlı TheSportsDB'nin yerine eksik skorları doldurur.
     site.web.api BİRİNCİL (bazı ağlarda site.api engelli), site.api yedek. */
  var ESPN = {
    hosts: [
      "https://site.web.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates=",
      "https://site.api.espn.com/apis/site/v2/sports/soccer/tur.1/scoreboard?dates="
    ],
    minGap: 10 * 60 * 1000, /* en az 10 dk arayla */
    lastTry: 0
  };

  function espnFetch(d, ms) {
    var ymd = String(d).replace(/-/g, "");
    return fetchJSON(ESPN.hosts[0] + ymd, ms).catch(function () {
      return fetchJSON(ESPN.hosts[1] + ymd, ms);
    });
  }

  /* skorsuz GEÇMİŞ maçların benzersiz tarihleri (en fazla limit adet,
     kronolojik) — "hepsi yüklensin": paket + önbellekte skoru olmayan
     hiçbir geçmiş maç kalmasın */
  function missingPastDates(limit) {
    if (!DATA) return [];
    var today = realToday();
    var seen = {}, out = [];
    for (var i = 0; i < DATA.maclar.length && out.length < limit; i++) {
      var m = DATA.maclar[i];
      if (!m.tarih || m.tarih > today) continue;
      if (m.skor) continue;
      if (state.liveScores[i]) continue;
      if (seen[m.tarih]) continue;
      seen[m.tarih] = 1;
      out.push(m.tarih);
    }
    return out;
  }

  function liveCacheLoad() {
    try {
      var raw = localStorage.getItem(LIVE.key);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (!c || !c.ts) return null;
      return c;
    } catch (e) { return null; }
  }

  function liveCacheSave(c) {
    try { localStorage.setItem(LIVE.key, JSON.stringify(c)); } catch (e) { /* kota yoksa sessiz */ }
  }

  function fetchJSON(url, ms) {
    return new Promise(function (resolve, reject) {
      var done = false;
      var ctl = null;
      try { ctl = new AbortController(); } catch (e) { ctl = null; }
      var timer = setTimeout(function () {
        if (done) return;
        done = true;
        if (ctl) { try { ctl.abort(); } catch (e) {} }
        reject(new Error("timeout"));
      }, ms || 9000);
      fetch(url, ctl ? { signal: ctl.signal } : undefined)
        .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
        .then(function (j) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          resolve(j);
        })
        .catch(function (e) {
          if (done) return;
          done = true;
          clearTimeout(timer);
          reject(e);
        });
    });
  }

  function mergeLiveEvent(ev) {
    /* {dateEvent, strHomeTeam, strAwayTeam, intHomeScore, intAwayScore, intRound} */
    var hs = parseInt(ev.intHomeScore, 10);
    var as = parseInt(ev.intAwayScore, 10);
    if (isNaN(hs) || isNaN(as)) return;
    var home = gameTeamByLooseName(ev.strHomeTeam);
    var away = gameTeamByLooseName(ev.strAwayTeam);
    if (!home || !away || home.id === away.id) return;
    var ms = DATA ? DATA.maclar : [];
    for (var i = 0; i < ms.length; i++) {
      var m = ms[i];
      var th = teamOfCode(m.ev), ta = teamOfCode(m.dep);
      if (!th || !ta) continue;
      if (th.id !== home.id || ta.id !== away.id) continue;
      /* tur eşleşmesi öncelikli; tur yoksa tarih ±3 gün */
      var okRound = (ev.intRound != null && String(ev.intRound) === String(m.h));
      var okDate = false;
      if (!okRound) {
        var md = parseYMD(m.tarih), ed = parseYMD(ev.dateEvent);
        if (md && ed) okDate = Math.abs(md.getTime() - ed.getTime()) <= 3 * 86400000;
      }
      if (okRound || okDate) {
        state.liveScores[i] = [hs, as];
        return;
      }
    }
  }

  /* ESPN olaylarını çözümle → [{idx, skor}] (Task 46: yalnız EKSİK maçlar —
     paketteki gerçek skorla çelişme riski yok; ESPN doldurulanlar
     birebir doğrulandı: 50/50 aynı). state'i DEĞİŞTİRMEZ. */
  function parseEspnEvents(j, out) {
    if (!j || !j.events || !j.events.length) return;
    for (var k = 0; k < j.events.length; k++) {
      var e = j.events[k];
      var c = e.competitions && e.competitions[0];
      if (!c) continue;
      var H = null, A = null;
      for (var s = 0; s < c.competitors.length; s++) {
        if (c.competitors[s].homeAway === "home") H = c.competitors[s];
        else if (c.competitors[s].homeAway === "away") A = c.competitors[s];
      }
      if (!H || !A) continue;
      var hs = parseInt(H.score, 10), as = parseInt(A.score, 10);
      if (isNaN(hs) || isNaN(as)) continue;
      var hk = espnCodeOf(H.team && H.team.displayName), ak = espnCodeOf(A.team && A.team.displayName);
      if (!hk || !ak || hk === ak) continue;
      var d = String(e.date || "").slice(0, 10);
      var ms = DATA.maclar;
      var hit = -1;
      for (var i = 0; i < ms.length; i++) {
        var m = ms[i];
        if (m.ev !== hk || m.dep !== ak) continue;
        if (m.tarih === d) { hit = i; break; }          /* birebir tarih */
        var md = parseYMD(m.tarih), ed = parseYMD(d);
        if (!hit && md && ed && Math.abs(md.getTime() - ed.getTime()) <= 3 * 86400000) hit = i; /* ±3 gün yedek */
      }
      if (hit >= 0 && !ms[hit].skor) out.push({ idx: hit, skor: [hs, as] });
    }
  }

  function applyLive(tableRows, events) {
    var matched = 0;
    if (tableRows && tableRows.length) {
      var rows = [];
      for (var i = 0; i < tableRows.length; i++) {
        var r = tableRows[i];
        var t = gameTeamByLooseName(r.strTeam);
        if (!t) continue;
        matched++;
        rows.push({
          rank: parseInt(r.intRank, 10) || 0,
          team: t,
          o: parseInt(r.intPlayed, 10) || 0,
          g: parseInt(r.intWin, 10) || 0,
          b: parseInt(r.intDraw, 10) || 0,
          m: parseInt(r.intLoss, 10) || 0,
          a: parseInt(r.intGoalsFor, 10) || 0,
          y: parseInt(r.intGoalsAgainst, 10) || 0,
          av: parseInt(r.intGoalDifference, 10) || 0,
          p: parseInt(r.intPoints, 10) || 0
        });
      }
      if (rows.length === (DATA ? Object.keys(DATA.takimlar).length : 18)) {
        rows.sort(function (x, y2) { return x.rank - y2.rank; });
        state.liveTable = rows;
      }
    }
    var nEv = 0;
    if (events && events.length) {
      for (var k = 0; k < events.length; k++) {
        var before = Object.keys(state.liveScores).length;
        mergeLiveEvent(events[k]);
        if (Object.keys(state.liveScores).length > before) nEv++;
      }
    }
    state.liveOk = (state.liveTable && state.liveTable.length > 0) || nEv > 0;
    state.liveFetchedAt = Date.now();
  }

  /* Task 47 #64: canlı sonuç katmanı KAPALI — hiçbir ağ isteği yapılmaz,
     hiçbir gerçek skor birleştirilmez. Lig 0'dan başlar. (Fonksiyon
     imzası korunur — initCareer/openScreen çağrıları zararsız.) */
  function refreshLive(force) {
    return Promise.resolve(false);
  }

  function refreshLiveKAPALI(force) {
    if (!DATA || state.liveBusy) return Promise.resolve(false);
    var cache = liveCacheLoad();
    var fresh = cache && (Date.now() - cache.ts) < LIVE.ttl;
    /* tablo hiç çekilememişse (rate limit vb.) 15 dk sonra yeniden dene —
       skorlar yine de önbellekten gelir */
    var tableRetry = cache && !cache.table && (Date.now() - cache.ts) > 15 * 60 * 1000;
    /* Task 46: önbellek taze bile olsa skorsuz geçmiş maç varsa ESPN'e bak —
       "hepsi yüklensin" (en az 10 dk arayla) */
    var espnNeeded = (Date.now() - ESPN.lastTry) > ESPN.minGap && missingPastDates(12).length > 0;
    if (fresh && !force && !tableRetry && !espnNeeded) {
      state.liveScores = {};
      if (cache.scores) {
        for (var k in cache.scores) state.liveScores[k] = cache.scores[k];
      }
      if (cache.table) state.liveTable = cache.table;
      state.liveOk = !!(state.liveTable && state.liveTable.length) || Object.keys(state.liveScores).length > 0;
      state.liveFetchedAt = cache.ts;
      return Promise.resolve(false);
    }
    state.liveBusy = true;
    /* ESPN: eksik geçmiş skor tarihleri (bugün geçmişse ileride yenileri eklenir) */
    var espnDates = espnNeeded ? missingPastDates(12) : [];
    ESPN.lastTry = Date.now();
    var espnJobs = espnDates.map(function (d) {
      return espnFetch(d, 8000).catch(function () { return null; });
    });
    var url = LIVE.base;
    var tsdbJobs = [
      fetchJSON(url + "lookuptable.php?l=" + LIVE.league + "&s=" + LIVE.season, 9000),
      fetchJSON(url + "eventsseason.php?id=" + LIVE.league + "&s=" + LIVE.season, 9000),
      fetchJSON(url + "eventspastleague.php?id=" + LIVE.league, 8000),
      fetchJSON(url + "eventsnextleague.php?id=" + LIVE.league, 8000)
    ];
    var all = espnJobs.concat(tsdbJobs.map(function (p) { return p.catch(function () { return null; }); }));
    return Promise.all(all)
      .then(function (res) {
        var nE = espnJobs.length;
        var table = res[nE] && res[nE].table ? res[nE].table : null;
        var events = [];
        [res[nE + 1], res[nE + 2], res[nE + 3]].forEach(function (r) {
          if (r && r.events && r.events.length) events = events.concat(r.events);
        });
        /* ESPN: önce geçici haritaya çöz (state bozulmaz — tamamen boş
           gelirse paket/önbellek verisi aynen kalır) */
        var espnHits = [];
        for (var i = 0; i < nE; i++) parseEspnEvents(res[i], espnHits);
        if (!table && !events.length && !espnHits.length) throw new Error("bos");
        state.liveScores = {};
        if (cache && cache.scores) {
          for (var k2 in cache.scores) state.liveScores[k2] = cache.scores[k2]; /* önbellek skorları korunur */
        }
        espnHits.forEach(function (h) { state.liveScores[h.idx] = h.skor; });
        applyLive(table, events);
        state.liveOk = !!(state.liveTable && state.liveTable.length) || Object.keys(state.liveScores).length > 0;
        state.liveFetchedAt = Date.now();
        liveCacheSave({
          ts: Date.now(),
          table: state.liveTable,
          scores: state.liveScores
        });
        state.liveBusy = false;
        return true;
      })
      .catch(function () {
        /* internet yok / API kapalı: paketli (Wikipedia anlık görüntü) veriyle devam */
        state.liveBusy = false;
        return false;
      });
  }

  /* ============================================================
     3b) SEZON FİKSTÜRÜ — mevcut sezon biter, yeni sezon otomatik üretilir
     ============================================================ */
  function isoOfDate(d) {
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function shiftISO(iso, days) {
    var d = parseYMD(iso);
    if (!d) return iso;
    d.setDate(d.getDate() + (days || 0));
    return isoOfDate(d);
  }
  function seasonLabelOfISO(iso) {
    var d = parseYMD(iso);
    if (!d) return "2026-27";
    var y = d.getMonth() >= 6 ? d.getFullYear() : d.getFullYear() - 1;
    return y + "-" + String(y + 1).slice(-2);
  }
  function nextSeasonLabel(label) {
    var y = parseInt(String(label || "2026").slice(0, 4), 10) || 2026;
    var n = y + 1;
    return n + "-" + String(n + 1).slice(-2);
  }
  function todayISO() {
    var d = gameDate();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function tagLeagueSeasons() {
    if (!DATA) return;
    DATA.maclar.forEach(function (m) {
      if (m && !m.turnuva && !m.sezon && m.tarih) m.sezon = seasonLabelOfISO(m.tarih);
    });
  }
  function leagueSeasonRows(label) {
    if (!DATA) return [];
    return DATA.maclar.filter(function (m) { return m && !m.turnuva && m.sezon === label; });
  }
  function seasonRange(label) {
    var rows = leagueSeasonRows(label);
    if (!rows.length) return null;
    var min = rows[0].tarih, max = rows[0].tarih;
    rows.forEach(function (m) {
      if (!m.tarih) return;
      if (m.tarih < min) min = m.tarih;
      if (m.tarih > max) max = m.tarih;
    });
    return { first: min, last: max, label: label };
  }
  function seasonList() {
    var seen = {}, out = [];
    if (!DATA) return out;
    DATA.maclar.forEach(function (m) {
      if (m && !m.turnuva && m.sezon && !seen[m.sezon]) { seen[m.sezon] = 1; out.push(m.sezon); }
    });
    out.sort(function (a, b) { return String(a).localeCompare(String(b)); });
    return out;
  }
  function seededRng(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) { h ^= seedStr.charCodeAt(i); h = Math.imul(h, 16777619); }
    var s = h >>> 0;
    return function () {
      s = (s + 1831565813) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shuffleSeeded(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function stadiumForCode(code) {
    var ms = DATA ? DATA.maclar : [];
    for (var i = 0; i < ms.length; i++) if (ms[i].ev === code && ms[i].stadyum) return ms[i].stadyum;
    var t = teamOfCode(code);
    return t ? (t.stadium || (t.name + " Stadyumu")) : "Stadyum";
  }
  function datePatternsFrom(prevLabel) {
    var patterns = [];
    var rows = leagueSeasonRows(prevLabel).filter(function (m) { return ligOf(m) === "SL"; });
    var byRound = {};
    rows.forEach(function (m) {
      var r = Number(m.h) || 1;
      (byRound[r] = byRound[r] || []).push(m.tarih);
    });
    for (var r = 1; r <= 34; r++) {
      var dates = (byRound[r] || []).slice().sort();
      var uniq = [];
      dates.forEach(function (d) { if (uniq.indexOf(d) < 0) uniq.push(d); });
      patterns.push(uniq.map(function (d) { return shiftISO(d, 364); }));
    }
    return patterns;
  }
  /* 364 günlük kaydırma haftanın gününü korur ama takvimi her sezonda 1 gün
     GERİye çeker. 20+ sezon sonra ligin açılışı hazırlık kupasının penceresinin
     (1 Haziran + 19..42 gün) ve "bugün"ün içine taşıyordu: aynı takıma aynı gün
     iki maç çıkıyor, üstelik üretilen maçların bir kısmı daha ilk günden
     geçmişte kalıyordu. Açılış tam haftalarla (günler bozulmadan) sezon
     eşiğine geri oturtulur. */
  function anchorPatterns(patterns, label) {
    var year = parseInt(String(label || "").slice(0, 4), 10);
    if (!year || !patterns || !patterns.length) return patterns || [];
    var min = "";
    patterns.forEach(function (row) {
      (row || []).forEach(function (d) { if (d && (!min || d < min)) min = d; });
    });
    var dmin = min ? parseYMD(min) : null, dlo = null, dhi = null;
    if (!dmin) return patterns;
    var lo = year + "-07-15";
    var today = todayISO();
    if (today > lo) lo = today;
    var hi = shiftISO(lo, 20);
    dlo = parseYMD(lo); dhi = parseYMD(hi);
    if (!dlo || !dhi) return patterns;
    var gap = Math.round((dlo.getTime() - dmin.getTime()) / 86400000);
    var k = gap > 0 ? Math.ceil(gap / 7) : Math.floor(Math.round((dhi.getTime() - dmin.getTime()) / 86400000) / 7);
    if (!k) return patterns;
    return patterns.map(function (row) {
      return (row || []).map(function (x) { return shiftISO(x, 7 * k); });
    });
  }
  function generateLeagueSeason(label, lig, prevLabel) {
    if (!DATA) return 0;
    /* bu lig için sezon zaten kurulmuşsa dokunma */
    for (var qi = 0; qi < DATA.maclar.length; qi++) {
      var qm = DATA.maclar[qi];
      if (!qm || qm.turnuva || qm.sezon !== label) continue;
      if (ligOf(qm) === lig) return 0;
    }
    var rnd = seededRng("sdp-season|" + lig + "|" + label);
    var patterns = anchorPatterns(datePatternsFrom(prevLabel), label);
    var times = ["17:00", "19:00", "20:00", "21:30"];
    var added = 0;
    var codes = codesOfLig(lig);
    var N = codes.length;
    if (N < 10) return 0;
    var hafta = (lig === "SL" || lig === "L1" || lig === "L2") ? 34 : 38;
    var teams = shuffleSeeded(codes, rnd);
    var fixed = teams[0], rest = teams.slice(1);
    var firstHalf = [];
    for (var r = 0; r < N - 1; r++) {
      var pairs = [[fixed, rest[r]]];
      for (var i2 = 1; i2 <= N / 2 - 1; i2++) {
        pairs.push([rest[(r + i2) % (N - 1)], rest[(r + N - 1 - i2) % (N - 1)]]);
      }
      firstHalf.push(pairs.map(function (pair) {
        return rnd() < 0.5 ? [pair[0], pair[1]] : [pair[1], pair[0]];
      }));
    }
    for (var round = 0; round < hafta; round++) {
      var basePairs = firstHalf[round % (N - 1)];
      var tarih;
      if (lig === "SL") {
        var dates = patterns[round] && patterns[round].length ? patterns[round] : [shiftISO(patterns[0] && patterns[0][0] ? patterns[0][0] : "2027-08-13", round * 7)];
        tarih = dates[0];
      } else if (lig === "SA" || lig === "SB") {
        /* Serie A 20 takım / 38 hafta: 34 haftalık Süper Lig desenini
           döndürmek son 4 haftayı sezon başına sarıyordu. Serie A için
           açılıştan itibaren 38 ayrı haftalık tarih üret. */
        var saStart = patterns[0] && patterns[0][0] ? patterns[0][0] : "2026-07-31";
        tarih = shiftISO(saStart, round * 7);
      } else {
        var base = patterns[round % patterns.length] && patterns[round % patterns.length][0] ? patterns[round % patterns.length][0] : "2027-08-13";
        tarih = shiftISO(base, Math.floor(round / patterns.length) * 7);
      }
      for (var p = 0; p < basePairs.length; p++) {
        var home = basePairs[p][0], away = basePairs[p][1];
        if (round >= N - 1) { var tmp = home; home = away; away = tmp; }
        var m2 = {
          ev: home, dep: away, tarih: tarih,
          saat: times[Math.floor(rnd() * times.length)],
          stadyum: stadiumForCode(home),
          skor: null,
          kod: "L-" + lig + "-" + label + "-" + (round + 1) + "-" + p,
          h: round + 1,
          sezon: label,
          lig: lig
        };
        DATA.maclar.push(m2);
        added++;
      }
    }
    return added;
  }
  function generateSeason(label, prevLabel) {
    if (!DATA) return 0;
    var added = 0;
    /* Süper Lig 18 takım / 34 hafta (gerçek takvim desenleri),
       TFF 1. Lig ve Serie A 20 takım / 38 hafta (haftalık üretilen takvim). */
    added += generateLeagueSeason(label, "SL", prevLabel);
    added += generateLeagueSeason(label, "1L", prevLabel);
    added += generateLeagueSeason(label, "SA", prevLabel);
    added += generateLeagueSeason(label, "SB", prevLabel);
    added += generateLeagueSeason(label, "L1", prevLabel);
    added += generateLeagueSeason(label, "L2", prevLabel);
    return added;
  }
  /* Aktif sezonda eksik lig fikstürlerini (1. Lig, Serie A) tamamla */
  function ensureLeagueSeasonFor(label, lig) {
    if (!DATA || !label) return 0;
    for (var qi = 0; qi < DATA.maclar.length; qi++) {
      var qm = DATA.maclar[qi];
      if (qm && !qm.turnuva && qm.sezon === label && ligOf(qm) === lig) return 0;
    }
    return generateLeagueSeason(label, lig, label);
  }
  function ensureBothLeaguesForSeason(label) {
    var added = 0;
    added += ensureLeagueSeasonFor(label, "1L");
    added += ensureLeagueSeasonFor(label, "SA");
    added += ensureLeagueSeasonFor(label, "SB");
    added += ensureLeagueSeasonFor(label, "L1");
    added += ensureLeagueSeasonFor(label, "L2");
    return added;
  }
  function ensureSeasonFixtures() {
    if (!DATA) return 0;
    tagLeagueSeasons();
    var labels = seasonList();
    if (!labels.length) return 0;
    var latest = labels[labels.length - 1];
    var today = todayISO();
    var added = 0;
    /* İKİ LİG: aktif sezonda 1. Lig fikstürü eksikse hemen üret (ilk kurulum) */
    added += ensureBothLeaguesForSeason(latest);
    var guard = 0;
    while (guard++ < 8) {
      var range = seasonRange(latest);
      if (!range) break;
      /* Sezon bittikten 10 gün sonrasına kadar yeni sezon üretme */
      if (today <= shiftISO(range.last, 10)) break;
      /* Oynanmamış maç varsa final tablo bozulmasın; yeni sezon üretme. */
      var currentRows = leagueSeasonRows(latest);
      if (currentRows.some(function (m) { return !m.skor; })) break;
      /* Sezon değerlendirmesi kapatılmadan rollover yok. */
      if (window.SEZONSONU && window.SEZONSONU.blocksRollover && window.SEZONSONU.blocksRollover()) break;
      var prevLabel = latest;
      var next = nextSeasonLabel(latest);
      if (leagueSeasonRows(next).length) { latest = next; break; }
      var n = generateSeason(next, latest);
      if (!n) break;
      added += n;
      latest = next;
      state.activeSeason = next;
      if (window.SEZONSONU && window.SEZONSONU.onSeasonRollover) {
        try { window.SEZONSONU.onSeasonRollover(prevLabel, next); } catch (e) {}
      }
    }
    if (!state.activeSeason || !leagueSeasonRows(state.activeSeason).length) {
      var chosen = labels[labels.length - 1];
      for (var i = labels.length - 1; i >= 0; i--) {
        var rg = seasonRange(labels[i]);
        if (rg && today >= rg.first) { chosen = labels[i]; break; }
      }
      state.activeSeason = chosen;
    }
    /* ZİRAAT TÜRKİYE KUPASI: sezon fikstürü kurulduktan sonra kura çek.
       Kupa yeni temsilci takım eklediyse eşlemeyi tazele. */
    if (window.ZIRAAT_KUPASI) {
      try {
        if (window.ZIRAAT_KUPASI.ensure(state.activeSeason)) mapTeams();
      } catch (eZK) {}
    }
    if (window.COPPA_ITALIA) {
      try {
        if (window.COPPA_ITALIA.ensure(state.activeSeason)) mapTeams();
      } catch (eZK) {}
    }
    if (window.COUPE_DE_FRANCE) {
      try {
        if (window.COUPE_DE_FRANCE.ensure(state.activeSeason)) mapTeams();
      } catch (eCDF) {}
    }
    return added;
  }
  function isActiveLeagueMatch(m) {
    if (!m || m.turnuva) return false;
    return !state.activeSeason || m.sezon === state.activeSeason;
  }


  function computedTable(lig) {
    lig = lig || "SL";
    var codes = DATA ? Object.keys(DATA.takimlar) : [];
    var acc = {};
    codes.forEach(function (c) {
      var e = DATA.takimlar[c];
      if (!e || !e.game || (e.lig || "SL") !== lig) return;
      var tm = teamOfCode(c);
      if (!tm) return;
      acc[c] = { team: tm, o: 0, g: 0, b: 0, m: 0, a: 0, y: 0, p: 0, lig: lig };
    });
    DATA.maclar.forEach(function (m, i) {
      if (!isActiveLeagueMatch(m)) return;
      if (ligOf(m) !== lig) return;
      var s = scoreOf(i, m);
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
    var rows = codes.map(function (c) { return acc[c]; }).filter(function (r) { return r && r.team; });
    rows.forEach(function (r) { r.av = r.a - r.y; });
    rows.sort(function (x, y) {
      if (y.p !== x.p) return y.p - x.p;
      if (y.av !== x.av) return y.av - x.av;
      if (y.a !== x.a) return y.a - x.a;
      return (x.team.name || "").localeCompare(y.team.name || "", "tr");
    });
    rows.forEach(function (r, i) { r.rank = i + 1; });
    return rows;
  }

  function currentTable() {
    if (state.liveTable && state.liveTable.length) return state.liveTable;
    return computedTable(myLig());
  }

  /* ============================================================
     5) DASH KARTI ÖNİZLEMESİ — SOL ÜSTTE yıl+gün (main.js renderDashCalendar
        tarih bloğunu doldurur), altında ÖNÜMÜZDEKİ 5 MAÇ
     ============================================================ */
  function activeDomesticCup() {
    var c = countryOfLig(navLig());
    if (c === "IT" && window.COPPA_ITALIA) return window.COPPA_ITALIA;
    if (c === "FR" && window.COUPE_DE_FRANCE) return window.COUPE_DE_FRANCE;
    return window.ZIRAAT_KUPASI || null;
  }
  function coppaStarted() {
    try {
      if (!window.COPPA_ITALIA || !window.COPPA_ITALIA.matches) return false;
      var ms = window.COPPA_ITALIA.matches();
      var today = todayISO();
      for (var i = 0; i < ms.length; i++) {
        if (ms[i] && ms[i].tarih && String(ms[i].tarih) <= today) return true;
      }
    } catch (e) {}
    return false;
  }
  function ziraatStarted() {
    try {
      if (!window.ZIRAAT_KUPASI || !window.ZIRAAT_KUPASI.matches) return false;
      var ms = window.ZIRAAT_KUPASI.matches();
      var today = todayISO();
      for (var i = 0; i < ms.length; i++) {
        if (ms[i] && ms[i].tarih && String(ms[i].tarih) <= today) return true;
      }
    } catch (e) {}
    return false;
  }

  function activeCupIds() {
    var ids = [];
    /* Ziraat yalnız kupa başlayınca (ilk maç günü) fikstüre girer. */
    if (ziraatStarted()) ids.push("ZK");
    if (coppaStarted()) ids.push("CI");
    try {
      var c = window.SEZONONU && window.SEZONONU.activeCup ? window.SEZONONU.activeCup() : null;
      if (c && c.id && ids.indexOf(c.id) < 0) ids.push(c.id);
    } catch (e) {}
    return ids;
  }
  function isActiveCupId(id) { return activeCupIds().indexOf(id) >= 0; }
  function activeCupId() {
    var ids = activeCupIds();
    return ids.length ? ids[0] : null;
  }

  function renderDashPreview() {
    var host = $("dashFxPreview");
    if (!host) return;
    ensureSeasonFixtures();
    var club = B.myClub();
    if (!club || !DATA || !state.myCode) {
      host.innerHTML = '<p class="dash-placeholder">Fikstür yükleniyor…</p>';
      return;
    }
    var mine = [];
    var cupIds = activeCupIds();
    for (var i = 0; i < DATA.maclar.length; i++) {
      var m = DATA.maclar[i];
      if (m.turnuva) {
        if (cupIds.indexOf(m.turnuva) >= 0 && (m.ev === state.myCode || m.dep === state.myCode)) mine.push({ idx: i, m: m });
        continue;
      }
      if (!isActiveLeagueMatch(m)) continue;
      if (m.ev === state.myCode || m.dep === state.myCode) mine.push({ idx: i, m: m });
    }
    mine.sort(function (x, y) {
      var dx = parseYMD(x.m.tarih), dy = parseYMD(y.m.tarih);
      var tx = dx ? dx.getTime() : Infinity;
      var ty = dy ? dy.getTime() : Infinity;
      if (tx !== ty) return tx - ty;
      return (x.m.h || 0) - (y.m.h || 0);
    });
    var gd = gameDate().getTime();
    var upcoming = mine.filter(function (e) {
      var d = parseYMD(e.m.tarih);
      return d && d.getTime() >= gd;
    }).slice(0, 5);
    var rows = upcoming;
    if (!rows.length) rows = mine.slice(-5); /* sezon bitti: son 5 maç */

    var html = '<p class="fx-next-label">Önümüzdeki 5 maç</p>';
    if (!rows.length) {
      html += '<p class="fx-dash-empty">Maç bulunamadı</p>';
    }
    for (var r = 0; r < rows.length; r++) {
      var e = rows[r];
      var m = e.m;
      var home = (m.ev === state.myCode);
      var oppCode = home ? m.dep : m.ev;
      var opp = teamOfCode(oppCode);
      var d = parseYMD(m.tarih);
      var s = scoreOf(e.idx, m);
      var val, valCls = "";
      if (s) {
        var gf = home ? s[0] : s[1];
        var ga = home ? s[1] : s[0];
        val = gf + "-" + ga;
        valCls = gf > ga ? "win" : (gf < ga ? "loss" : "draw");
      } else {
        val = "—";
      }
      html +=
        '<div class="fx-dash-mrow' + (s ? " fx-past" : "") + '">' +
          '<span class="fxd-date">' + (d ? fmtShort(d) : "—") + '</span>' +
          '<span class="fxd-ha ' + (home ? "ev" : "dep") + '">' + (home ? "EV" : "DEP") + '</span>' +
          '<span class="fxd-opp">' + logoImg(opp, "") + '<span>' + esc(opp ? opp.name : "?") + (m.turnuva ? ' <i class="fxd-cup">KUPA</i>' : "") + '</span></span>' +
          '<span class="fxd-val ' + valCls + (s ? ' fxm-scorelink" data-macidx="' + e.idx + '" title="Maç istatistikleri" style="cursor:pointer' : '') + '">' + esc(val) + '</span>' +
        '</div>';
    }
    if (window.SEZONONU && window.SEZONONU.dashRowHtml) {
      try { html += window.SEZONONU.dashRowHtml(); } catch (ePs) { /* turnuva satırı kritik değil */ }
    }
    host.innerHTML = html;
  }

  /* ============================================================
     6) EKRAN — MAÇLARIMIZ + LİG TABLOSU
     ============================================================ */
  function headDateText() {
    var d = gameDate();
    return fmtLong(d) + " · " + TR_DAYS_L[d.getDay()];
  }

  function teamCell(team, side, isMine) {
    /* ev hücresi isim>logo (merkeze bakan), dep hücresi logo>isim */
    if (side === "home") {
      return '<span class="fxm-team home' + (isMine ? " myclub" : "") + '" data-tid="' + (team && !team.filler ? team.id : "") + '">' +
        '<span class="fxm-tname">' + esc(team ? team.name : "?") + '</span>' + logoImg(team, "") + '</span>';
    }
    return '<span class="fxm-team away' + (isMine ? " myclub" : "") + '" data-tid="' + (team && !team.filler ? team.id : "") + '">' +
      logoImg(team, "") + '<span class="fxm-tname">' + esc(team ? team.name : "?") + '</span></span>';
  }

  function macRowHTML(idx, m, mineScope) {
    var home = teamOfCode(m.ev), away = teamOfCode(m.dep);
    if (!home || !away) return "";
    var mineHome = state.myCode && m.ev === state.myCode;
    var mineAway = state.myCode && m.dep === state.myCode;
    var mineRow = mineHome || mineAway;
    var s = scoreOf(idx, m);
    var d = parseYMD(m.tarih);
    var whenHtml =
      '<span class="fxm-when">' +
        '<span class="fxm-date">' + (d ? fmtShort(d) + " " + TR_DAYS_L[d.getDay()].slice(0, 3) : "Tarih belirsiz") + (m.turnuva ? ' <i class="fxm-cup">KUPA</i>' : "") + '</span>' +
      '</span>';
    var mid;
    if (s) {
      var cls = "";
      if (mineScope && mineRow) {
        var gf = mineHome ? s[0] : s[1];
        var ga = mineHome ? s[1] : s[0];
        cls = gf > ga ? "win" : (gf < ga ? "loss" : "draw");
        if (m.penWinner) cls = m.penWinner === state.myCode ? "win" : "loss";
      }
      var penHtml = m.pen ? ' <i class="fxm-pen">(' + m.pen[0] + "-" + m.pen[1] + ')</i>' : '';
      mid = '<span class="fxm-mid ' + cls + ' fxm-scorelink" data-macidx="' + idx + '" title="Maç istatistikleri" style="cursor:pointer">' + s[0] + " - " + s[1] + penHtml + '</span>';
    } else if (mineScope && mineRow && d && d.getTime() <= gameDate().getTime()) {
      /* MAÇ MOTORU: kendi maçımız GÜNÜ GELDİ (skor yok) — dokun → maç önizlemesi
         (Maça Git → maç motoru). Takvimdeki maçlarımız sırayla buradan oynanır. */
      mid = '<span class="fxm-mid time" data-macidx="' + idx + '" style="cursor:pointer;color:var(--green);font-weight:700">MAÇ ▸</span>';
    } else if (d && d.getTime() < gameDate().getTime()) {
      mid = '<span class="fxm-mid">—</span>'; /* tarihi geçti, henüz oynanmadı (#64) */
    } else {
      mid = '<span class="fxm-mid">—</span>';
    }
    return '<div class="fx-mrow' + (mineRow && mineScope ? " fx-mine" : "") + '">' +
      whenHtml +
      teamCell(home, "home", mineHome) +
      mid +
      teamCell(away, "away", mineAway) +
      '</div>';
  }

  function weekHeadHTML(h, maclar) {
    var min = null, max = null;
    maclar.forEach(function (m) {
      var d = parseYMD(m.tarih);
      if (!d) return;
      var t = d.getTime();
      if (min === null || t < min) min = t;
      if (max === null || t > max) max = t;
    });
    var span = "";
    if (min !== null && max !== null) {
      var a = new Date(min), b = new Date(max);
      span = a.getDate() + " " + TR_MON_L[a.getMonth()] + (a.getMonth() !== b.getMonth() || a.getDate() !== b.getDate()
        ? " – " + b.getDate() + " " + TR_MON_L[b.getMonth()] : "");
    }
    var gd = gameDate();
    var gdRound = isCurrentRound(h, gd);
    return '<div class="fx-week-head"><b>' + h + ". HAFTA</b><span>" + esc(span) + '</span>' +
      (gdRound ? '<i class="fx-week-today">BU HAFTA</i>' : "") + '</div>';
  }

  function isCurrentRound(h, gd) {
    /* oyun tarihi bu haftanın aralığındaysa "BU HAFTA" */
    var inWeek = false;
    DATA.maclar.forEach(function (m) {
      if (!isActiveLeagueMatch(m)) return;
      if (m.h !== h) return;
      var d = parseYMD(m.tarih);
      if (!d) return;
      var t0 = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 3).getTime();
      var t1 = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 3).getTime();
      var tg = gd.getTime();
      if (tg >= t0 && tg <= t1) inWeek = true;
    });
    return inWeek;
  }

  function renderMacList() {
    var host = $("fxMacList");
    if (!host) return;
    if (!DATA || !Object.keys(state.teamByCode).length) {
      host.innerHTML = '<div class="fx-state">Fikstür verisi bulunamadı.</div>';
      return;
    }
    var mineScope = state.scope === "mine";
    var html = "";
    if (mineScope && state.myCode) {
      var byWeek = {};
      var cupGroups = {};
      var cupIds = activeCupIds();
      DATA.maclar.forEach(function (m, i) {
        if (m.turnuva) {
          if (cupIds.indexOf(m.turnuva) >= 0 && (m.ev === state.myCode || m.dep === state.myCode)) {
            var ck = m.turnuva + "|" + (m.grup || "") + "|" + (m.turNo != null ? m.turNo : String(m.tur));
            (cupGroups[ck] = cupGroups[ck] || []).push({ idx: i, m: m });
          }
          return;
        }
        if (!isActiveLeagueMatch(m)) return;
        if (m.ev !== state.myCode && m.dep !== state.myCode) return;
        var w = m.h || 0;
        (byWeek[w] = byWeek[w] || []).push({ idx: i, m: m });
      });
      Object.keys(cupGroups).sort(function (a, b) {
        var ma = cupGroups[a][0].m, mb = cupGroups[b][0].m;
        var byRound = (Number(ma.turNo) || 0) - (Number(mb.turNo) || 0);
        if (byRound) return byRound;
        return String(ma.grup || "").localeCompare(String(mb.grup || ""));
      }).forEach(function (key) {
        var list = cupGroups[key];
        list.sort(function (a, b) { return String(a.m.tarih).localeCompare(String(b.m.tarih)); });
        var cm = list[0].m;
        var cd = parseYMD(cm.tarih);
        var roundLabel = cm.grup ? ("GRUP " + cm.grup + " · " + (cm.grupHafta || 1) + ". HAFTA") : (cm.tur || "KUPA");
        html += '<div class="fx-week-head fx-cup-week"><b>' + esc(cm.kupaAdi || "HAZIRLIK KUPASI") + " · " + esc(roundLabel) + '</b><span>' + (cd ? fmtLong(cd) : "") + "</span></div>";
        list.forEach(function (e) { html += macRowHTML(e.idx, e.m, true); });
      });
      Object.keys(byWeek).map(Number).sort(function (a, b) { return a - b; }).forEach(function (w) {
        var list = byWeek[w];
        html += weekHeadHTML(w, list.map(function (e) { return e.m; }));
        list.forEach(function (e) { html += macRowHTML(e.idx, e.m, true); });
      });
    } else {
      var cupIdsAll = activeCupIds();
      var cupGroupsAll = {};
      var byWeek2 = {};
      DATA.maclar.forEach(function (m, i) {
        if (m.turnuva) {
          if (cupIdsAll.indexOf(m.turnuva) >= 0 && cupLigOf(m) === navLig()) {
            var ck2 = m.turnuva + "|" + (m.grup || "") + "|" + (m.turNo != null ? m.turNo : String(m.tur));
            (cupGroupsAll[ck2] = cupGroupsAll[ck2] || []).push({ idx: i, m: m });
          }
          return;
        }
        if (!isActiveLeagueMatch(m)) return;
        if (ligOf(m) !== navLig()) return; /* gezgindeki lig — SL/1L karışması bitti */
        var w = m.h || 0;
        (byWeek2[w] = byWeek2[w] || []).push({ idx: i, m: m });
      });
      Object.keys(cupGroupsAll).sort(function (a, b) {
        var ma = cupGroupsAll[a][0].m, mb = cupGroupsAll[b][0].m;
        var byRound = (Number(ma.turNo) || 0) - (Number(mb.turNo) || 0);
        if (byRound) return byRound;
        return String(ma.grup || "").localeCompare(String(mb.grup || ""));
      }).forEach(function (key) {
        var list = cupGroupsAll[key];
        list.sort(function (a, b) { return String(a.m.tarih).localeCompare(String(b.m.tarih)); });
        var cm = list[0].m;
        var cd = parseYMD(cm.tarih);
        var roundLabel = cm.grup ? ("GRUP " + cm.grup + " · " + (cm.grupHafta || 1) + ". HAFTA") : (cm.tur || "KUPA");
        html += '<div class="fx-week-head fx-cup-week"><b>' + esc(cm.kupaAdi || "HAZIRLIK KUPASI") + " · " + esc(roundLabel) + '</b><span>' + (cd ? fmtLong(cd) : "") + "</span></div>";
        list.forEach(function (e) { html += macRowHTML(e.idx, e.m, false); });
      });
      Object.keys(byWeek2).map(Number).sort(function (a, b) { return a - b; }).forEach(function (w) {
        var list = byWeek2[w];
        html += weekHeadHTML(w, list.map(function (e) { return e.m; }));
        list.forEach(function (e) { html += macRowHTML(e.idx, e.m, false); });
      });
    }
    host.innerHTML = html || '<div class="fx-state">Maç bulunamadı.</div>';
  }

  function renderTablo() {
    var host = $("fxTabloList");
    if (!host) return;
    if (!DATA) {
      host.innerHTML = '<div class="fx-state">Veri bulunamadı.</div>';
      return;
    }
    var viewLig = navLig();
    var rows = computedTable(viewLig);
    var myId = B.myClub() ? B.myClub().id : null;
    var html =
      '<div class="fx-tbl-head">' +
        '<span>#</span><span class="fx-th-club">KULÜP</span>' +
        '<span>O</span><span>G</span><span>B</span><span>M</span>' +
        '<span>A</span><span>Y</span><span>AV</span><span>P</span>' +
      '</div>';
    var lastRank = rows.length;
    rows.forEach(function (r) {
      var z = "";
      if (viewLig === "1L") {
        /* 1. Lig: 1-2 direkt yükselme (z1), 3. play-off finaline direkt + 4-7 play-off (z3) */
        if (r.rank <= 2) z = "z1";
        else if (r.rank >= 3 && r.rank <= 7) z = "z3";
      } else if (viewLig === "SA") {
        /* Serie A: ilk 4 Şampiyonlar Ligi, 5. Avrupa Ligi, son 3 küme düşer */
        if (r.rank <= 4) z = "z1";
        else if (r.rank === 5) z = "z2";
        else if (r.rank >= lastRank - 2) z = "z5";
      } else if (viewLig === "SB") {
        /* Serie B: ilk 2 direkt Serie A, 3-8 play-off, 16-17 play-out, 18-20 Serie C */
        if (r.rank <= 2) z = "z1";
        else if (r.rank >= 3 && r.rank <= 8) z = "z3";
        else if (r.rank === 16 || r.rank === 17) z = "z4";
        else if (r.rank >= lastRank - 2) z = "z5";
      } else {
        /* Süper Lig: son 3 küme düşer */
        if (r.rank === 1) z = "z1";
        else if (r.rank === 2) z = "z2";
        else if (r.rank >= lastRank - 2) z = "z5";
      }
      html +=
        '<div class="fx-trow ' + z + (r.team.id === myId ? " myclub" : "") + '" data-tid="' + r.team.id + '">' +
          '<span class="fxr-rank">' + r.rank + '</span>' +
          '<span class="fxr-club">' + logoImg(r.team, "") + '<span>' + esc(r.team.name) + '</span></span>' +
          '<span class="fxr-num dim">' + r.o + '</span>' +
          '<span class="fxr-num">' + r.g + '</span>' +
          '<span class="fxr-num dim">' + r.b + '</span>' +
          '<span class="fxr-num dim">' + r.m + '</span>' +
          '<span class="fxr-num dim">' + r.a + '</span>' +
          '<span class="fxr-num dim">' + r.y + '</span>' +
          '<span class="fxr-num av">' + (r.av > 0 ? "+" + r.av : r.av) + '</span>' +
          '<span class="fxr-num pts">' + r.p + '</span>' +
        '</div>';
    });
    /* Not maç oynanıp oynanmadığına göre değişir; kupa maçları lig tablosuna sayılmaz. */
    var playedAny = rows.some(function (r) { return r.o > 0; });
    var noteTxt = playedAny
      ? "<b>DURUM:</b> Lig tablosu oynanan lig maçlarına göre güncellenir; hazırlık/kupa maçları tabloya sayılmaz."
      : "<b>DURUM:</b> Sezon 0 puandan başladı — henüz lig maçı oynanmadı.";
    var zoneTxt = viewLig === "1L"
      ? ' İlk 2 direkt yükselir; 3. play-off finaline direkt katılır; 4-7 play-off oynar.'
      : viewLig === "SA"
        ? ' İlk 4 Şampiyonlar Ligi\'ne, 5. Avrupa Ligi\'ne gider; son 3 kulüp küme düşer.'
        : viewLig === "SB"
          ? ' İlk 2 direkt Serie A\'ya yükselir; 3-8 play-off, 16-17 play-out oynar; son 3 düşer.'
        : ' Son 3 kulüp küme düşer.';
    html += '<p class="fx-tbl-note">' + noteTxt + zoneTxt + '</p>';
    host.innerHTML = html;
  }

  function syncTabs() {
    var mac = $("fxTabMac"), tablo = $("fxTabTablo"), kupa = $("fxTabKupa"), ziraat = $("fxTabZiraat");
    var activeCountry = countryOfLig(navLig());
    var myCountry = countryOfLig(myLig());
    var hasCup = !!(window.SEZONONU && window.SEZONONU.isActive && window.SEZONONU.isActive()) && (activeCountry === myCountry);
    var cupStarted = ziraatStarted() && (activeCountry === "TR");
    if (!hasCup && state.tab === "kupa") state.tab = "mac";
    if (!cupStarted && state.tab === "ziraat") state.tab = "mac";
    if (kupa) kupa.style.display = hasCup ? "" : "none";
    if (ziraat) ziraat.style.display = cupStarted ? "" : "none";
    mac.classList.toggle("on", state.tab === "mac");
    tablo.classList.toggle("on", state.tab === "tablo");
    if (kupa) kupa.classList.toggle("on", state.tab === "kupa");
    if (ziraat) ziraat.classList.toggle("on", state.tab === "ziraat");
    $("fxMacList").style.display = state.tab === "mac" ? "" : "none";
    $("fxTabloList").style.display = state.tab === "tablo" ? "" : "none";
    var kl = $("fxKupaList");
    if (kl) kl.style.display = state.tab === "kupa" ? "" : "none";
    var zl = $("fxZiraatList");
    if (zl) zl.style.display = state.tab === "ziraat" ? "" : "none";
    $("fxScopeRow").style.display = state.tab === "mac" ? "" : "none";
  }

  /* ---------- HAZIRLIK KUPASI SEKMESİ ---------- */
  function cupActiveNow() {
    return !!(window.SEZONONU && window.SEZONONU.isActive && window.SEZONONU.isActive());
  }

  function renderKupa() {
    var host = $("fxKupaList");
    if (!host) return;
    var cup = window.SEZONONU && window.SEZONONU.activeCup ? window.SEZONONU.activeCup() : null;
    if (!cup) {
      host.innerHTML = '<div class="fx-state">Aktif hazırlık turnuvası yok.</div>';
      return;
    }
    var rows = window.SEZONONU.standings ? window.SEZONONU.standings() : [];
    var groups = window.SEZONONU.matchdayGroups ? window.SEZONONU.matchdayGroups() : [];
    var myId = B.myClub() ? B.myClub().id : null;
    var tierLbl = { ust: "ÜST SEVİYE", orta: "ORTA SEVİYE", alt: "ALT SEVİYE" }[cup.tier] || "TURNUVASI";
    var firstISO = groups.length ? groups[0].tarih : "";
    var lastISO = groups.length ? groups[groups.length - 1].tarih : "";
    var nextGroup = null, todayISO = B.seasonStart ? (function () {
      var d = new Date(B.seasonStart().getFullYear(), B.seasonStart().getMonth(), B.seasonStart().getDate() + B.dayOffset());
      return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
    })() : "";
    for (var g = 0; g < groups.length; g++) {
      if (!nextGroup && groups[g].tarih >= todayISO) nextGroup = groups[g];
    }
    var status = nextGroup
      ? (nextGroup.tur + ". Maç Günü · " + dateTextShort(nextGroup.tarih))
      : "Turnuva tamamlandı";
    var html =
      '<div class="fx-kupa-hero fx-kupa-hero-' + esc(cup.tier) + '">' +
        '<div class="fx-kupa-hero-main">' +
          '<span class="fx-kupa-tier">' + esc(tierLbl) + '</span>' +
          '<h3>' + esc(cup.name || "Hazırlık Kupası") + '</h3>' +
          '<p>6 takım · tek devreli · ' + groups.length + ' maç günü' +
            (firstISO ? ' · ' + dateTextShort(firstISO) + ' – ' + dateTextShort(lastISO) : '') + '</p>' +
        '</div>' +
        '<div class="fx-kupa-hero-side">' +
          '<span>ÖDÜL</span><b>' + esc(B.fmtMoney ? B.fmtMoney(cup.prize) : cup.prize) + '</b>' +
          '<span>DURUM</span><b class="fx-kupa-status">' + esc(status) + '</b>' +
        '</div>' +
      '</div>' +
      '<div class="fx-kupa-sec-title">PUAN DURUMU</div>' +
      '<div class="fx-kupa-tbl">' +
        '<div class="fx-tbl-head">' +
          '<span>#</span><span class="fx-th-club">KULÜP</span>' +
          '<span>O</span><span>G</span><span>B</span><span>M</span>' +
          '<span>A</span><span>Y</span><span>AV</span><span>P</span>' +
        '</div>' +
        rows.map(function (r) {
          return '<div class="fx-trow' + (r.team.id === myId ? " myclub" : "") + '" data-tid="' + r.team.id + '">' +
            '<span class="fxr-rank">' + r.rank + '</span>' +
            '<span class="fxr-club">' + logoImg(r.team, "") + '<span>' + esc(r.team.name) + '</span>' +
              (r.team.id === myId ? '<i class="fx-kupa-sen">SEN</i>' : '') + '</span>' +
            '<span class="fxr-num dim">' + r.o + '</span>' +
            '<span class="fxr-num">' + r.g + '</span>' +
            '<span class="fxr-num dim">' + r.b + '</span>' +
            '<span class="fxr-num dim">' + r.m + '</span>' +
            '<span class="fxr-num dim">' + r.a + '</span>' +
            '<span class="fxr-num dim">' + r.y + '</span>' +
            '<span class="fxr-num av">' + (r.av > 0 ? "+" + r.av : r.av) + '</span>' +
            '<span class="fxr-num pts">' + r.p + '</span>' +
          '</div>';
        }).join("") +
      '</div>' +
      '<p class="fx-tbl-note"><b>DURUM:</b> Hazırlık turnuvası puanları lig tablosuna sayılmaz. Şampiyon olursan kupa ödülü kasaya eklenir.</p>' +
      '<div class="fx-kupa-sec-title">MAÇ GÜNLERİ</div>';

    groups.forEach(function (grp) {
      var d = parseYMD(grp.tarih);
      var dayTxt = d ? (fmtLong(d) + " · " + TR_DAYS_L[d.getDay()]) : "";
      html += '<div class="fx-week-head"><b>' + grp.tur + '. MAÇ GÜNÜ</b><span>' + esc(dayTxt) + '</span></div>';
      grp.items.forEach(function (e) { html += macRowHTML(e.idx, e.m, true); });
    });
    host.innerHTML = html;
  }


  /* ---------- ZİRAAT TÜRKİYE KUPASI SEKMESİ ---------- */
  function zkMyMatches() {
    var Z = activeDomesticCup();
    if (!Z) return [];
    return Z.matches().filter(function (m) {
      return m && (m.ev === state.myCode || m.dep === state.myCode);
    }).sort(function (a, b) { return String(a.tarih).localeCompare(String(b.tarih)); });
  }
  function teamNameOf(code) {
    var t = teamOfCode(code);
    return t ? t.name : code;
  }
  function zkStatusHTML() {
    var Z = activeDomesticCup();
    if (!Z) return '<div class="fx-zk-banner"><b>KUPA HAZIR DEĞİL</b><span>Kariyer başladığında kura çekilir.</span></div>';
    var champ = Z.champion ? Z.champion() : null;
    if (champ) {
      return '<div class="fx-zk-banner champ"><span class="fx-zk-cup">★</span><div><b>ŞAMPİYON · ' + esc(champ.name) + '</b><span>' + esc(champ.season || "") + ' sezonu Ziraat Türkiye Kupası sahibi.</span></div></div>';
    }
    var mine = zkMyMatches();
    var next = null, last = null;
    mine.forEach(function (m) {
      if (!m.skor) { if (!next) next = m; }
      else last = m;
    });
    if (next) {
      var opp = next.ev === state.myCode ? next.dep : next.ev;
      var ot = teamOfCode(opp);
      var d = parseYMD(next.tarih);
      var label = next.tur || "KUPA";
      var aggTxt = "";
      if (next.ikiAyak && Z.tieAggregateForMatch) {
        var ts = Z.tieAggregateForMatch(next);
        if (ts && ts.played1) aggTxt = " · Toplam: " + ts.aggA + "-" + ts.aggB;
      }
      return '<div class="fx-zk-banner next"><span class="fx-zk-cup">▸</span><div><b>SIRADAKİ · ' + esc(label) + '</b><span>' + esc(ot ? ot.name : opp) + ' · ' + (d ? fmtLong(d) : next.tarih)  + esc(aggTxt) + '</span></div></div>';
    }
    if (last) {
      var tsLast = last.ikiAyak && Z.tieAggregateForMatch ? Z.tieAggregateForMatch(last) : null;
      if (tsLast && tsLast.played1 && !tsLast.played2) {
        return '<div class="fx-zk-banner next"><span class="fx-zk-cup">⇄</span><div><b>YARI FİNAL · RÖVANŞ BEKLENİYOR</b><span>İlk maç sonrası toplam: ' + esc(teamNameOf(tsLast.teamA)) + ' ' + tsLast.aggA + '-' + tsLast.aggB + ' ' + esc(teamNameOf(tsLast.teamB)) + '</span></div></div>';
      }
      var w = tsLast ? tsLast.winner : Z.winnerOf(last);
      var won = w === state.myCode;
      var other = last.ev === state.myCode ? last.dep : last.ev;
      return '<div class="fx-zk-banner ' + (won ? "win" : "out") + '"><span class="fx-zk-cup">' + (won ? "✓" : "×") + '</span><div><b>' + (won ? "TUR ATLADIK" : "KUPAYA VEDA") + '</b><span>' + esc(last.tur || "Kupa") + ' · ' + esc(teamNameOf(other)) + ' eşleşmesi sonuçlandı.</span></div></div>';
    }
    var myLigNow = myLig();
    if (myLigNow === "SL") {
      return '<div class="fx-zk-banner"><span class="fx-zk-cup">i</span><div><b>5. ELEME TURU BEKLENİYOR</b><span>Süper Lig kulüpleri 22-24 Aralık 2026 tarihlerinde 5. Eleme Turu\'ndan kupaya katılır.</span></div></div>';
    }
    if (myLigNow === "1L") {
      return '<div class="fx-zk-banner"><span class="fx-zk-cup">i</span><div><b>ELEME TURU BEKLENİYOR</b><span>1. Lig kulüpleri 3. ve 4. Eleme Turlarında kupaya dahil olur.</span></div></div>';
    }
    return '<div class="fx-zk-banner"><span class="fx-zk-cup">i</span><div><b>KURA ÇEKİLDİ</b><span>1. Eleme Turu ile kupa başlıyor.</span></div></div>';
  }
  function zkTeamRow(m, code, side, winnerOverride) {
    var t = teamOfCode(code);
    var Z = activeDomesticCup();
    var win = winnerOverride ? (winnerOverride === code) : (Z && Z.winnerOf(m) === code);
    var isMine = code === state.myCode;
    var score = m && m.skor ? (side === "ev" ? m.skor[0] : m.skor[1]) : "";
    var pen = m && m.pen ? (side === "ev" ? m.pen[0] : m.pen[1]) : "";
    return '<div class="fx-zk-team' + (win ? " win" : "") + (isMine ? " mine" : "") + '">' +
      logoImg(t, "fx-zk-tlogo") +
      '<span class="fx-zk-tname">' + esc(t ? t.name : (code || "—")) + '</span>' +
      (isMine ? '<i class="fx-zk-you">SEN</i>' : '') +
      '<span class="fx-zk-tscore">' + (score !== "" ? esc(score) : "") +
      (pen !== "" ? '<small>(' + esc(pen) + ' P)</small>' : '') + '</span>' +
      '</div>';
  }
  function zkTieHTML(m, idx) {
    var isMine = m.ev === state.myCode || m.dep === state.myCode;
    var clickable = isMine && !m.skor && window.__macBridge && window.__macBridge.openFixtureMatchByIdx;
    var cls = "fx-zk-tie" + (isMine ? " mine" : "") + (m.skor ? " played" : "") + (m.notr ? " neutral" : "");
    var footTxt = m.walkover ? "HÜKMEN" : (m.skor ? (m.pen ? "PENALTI" : (m.uzatma ? "UZATMA" : "SONUÇ")) : (m.notr ? "TARAFSIZ SAHA" : "OYNANMADI"));
    return '<div class="' + cls + '"' + (clickable ? ' data-macidx="' + idx + '" role="button" tabindex="0"' : '') + '>' +
      zkTeamRow(m, m.ev, "ev") + zkTeamRow(m, m.dep, "dep") +
      '<div class="fx-zk-tie-foot"><span>' + footTxt + '</span>' +
      (isMine && !m.skor ? '<b>MAÇ ▸</b>' : '') + '</div>' +
      '</div>';
  }
  function zkTwoLegTieHTML(tie, Z) {
    var s = Z.tieSummary ? Z.tieSummary(tie) : null;
    if (!s) return "";
    var tA = teamOfCode(s.teamA), tB = teamOfCode(s.teamB);
    var isMine = s.teamA === state.myCode || s.teamB === state.myCode;
    var l1 = s.leg1, l2 = s.leg2;
    var idx1 = l1 ? DATA.maclar.indexOf(l1) : -1;
    var idx2 = l2 ? DATA.maclar.indexOf(l2) : -1;
    var click1 = l1 && !l1.skor && (l1.ev === state.myCode || l1.dep === state.myCode) && window.__macBridge && window.__macBridge.openFixtureMatchByIdx;
    var click2 = l2 && !l2.skor && (l2.ev === state.myCode || l2.dep === state.myCode) && window.__macBridge && window.__macBridge.openFixtureMatchByIdx;
    var aggBadge = (s.played1 || s.played2) ? (s.aggA + " - " + s.aggB) : "0 - 0";
    var stateTag = s.winner ? (s.pen ? "PENALTI" : (s.uzatma ? "UZATMA" : "TOPLAM")) : (s.played1 ? "1. MAÇ OYNANDI" : "ÇİFT MAÇ");
    function legLine(m, idx, legNo, clickable) {
      if (!m) return "";
      var d = parseYMD(m.tarih);
      var sc = m.skor ? (m.skor[0] + " - " + m.skor[1] + (m.pen ? " (P " + m.pen[0] + "-" + m.pen[1] + ")" : (m.uzatma ? " (U)" : ""))) : "— : —";
      return '<div class="fx-zk-leg' + (m.skor ? " played" : "") + '"' + (clickable ? ' data-macidx="' + idx + '" role="button" tabindex="0"' : '') + '>' +
        '<span class="fx-zk-leg-no">' + legNo + '. MAÇ</span>' +
        '<span class="fx-zk-leg-teams">' + esc(teamNameOf(m.ev)) + ' – ' + esc(teamNameOf(m.dep)) + '</span>' +
        '<span class="fx-zk-leg-date">' + (d ? fmtShort(d) : m.tarih) + '</span>' +
        '<b class="fx-zk-leg-sc">' + esc(sc) + '</b>' +
        (clickable ? '<i class="fx-zk-leg-go">MAÇ ▸</i>' : '') +
      '</div>';
    }
    return '<div class="fx-zk-twoleg' + (isMine ? " mine" : "") + (s.winner ? " done" : "") + '">' +
      '<div class="fx-zk-twoleg-head">' +
        '<span class="fx-zk-twoleg-tag">ÇİFT MAÇ ELEME · YARI FİNAL</span>' +
        '<span class="fx-zk-twoleg-agg">' + stateTag + ': <b>' + esc(aggBadge) + '</b></span>' +
      '</div>' +
      '<div class="fx-zk-twoleg-summary">' +
        '<div class="fx-zk-tl-club' + (s.winner === s.teamA ? " win" : "") + (s.teamA === state.myCode ? " mine" : "") + '">' +
          logoImg(tA, "fx-zk-tlogo") + '<span>' + esc(tA ? tA.name : s.teamA) + '</span>' +
          (s.teamA === state.myCode ? '<i class="fx-zk-you">SEN</i>' : '') +
          '<b>' + (s.played1 || s.played2 ? s.aggA : "—") + '</b>' +
        '</div>' +
        '<div class="fx-zk-tl-club' + (s.winner === s.teamB ? " win" : "") + (s.teamB === state.myCode ? " mine" : "") + '">' +
          logoImg(tB, "fx-zk-tlogo") + '<span>' + esc(tB ? tB.name : s.teamB) + '</span>' +
          (s.teamB === state.myCode ? '<i class="fx-zk-you">SEN</i>' : '') +
          '<b>' + (s.played1 || s.played2 ? s.aggB : "—") + '</b>' +
        '</div>' +
      '</div>' +
      '<div class="fx-zk-legs">' +
        legLine(l1, idx1, 1, click1) +
        legLine(l2, idx2, 2, click2) +
      '</div>' +
    '</div>';
  }
  function renderZiraat() {
    var host = $("fxZiraatList");
    if (!host) return;
    var Z = activeDomesticCup();
    if (!Z) {
      host.innerHTML = '<div class="fx-state">Ziraat Türkiye Kupası yükleniyor…</div>';
      return;
    }
    Z.ensure();
    var season = Z.season ? Z.season() : "2026-27";
    var fmt = Z.formatText ? Z.formatText() : "";
    var allRounds = Z.rounds ? Z.rounds() : [];
    var sched = Z.schedule ? Z.schedule() : [];
    var mine = zkMyMatches();

    var html = '<div class="fx-zk">' +
      '<div class="fx-zk-hero">' +
        '<img class="fx-zk-hero-logo" src="' + esc(Z.logo || "") + '" alt="Ziraat Türkiye Kupası" draggable="false">' +
        '<div class="fx-zk-hero-copy">' +
          '<span class="fx-zk-kicker">' + (Z.id === "CI" ? "İTALYA KUPASI" : "TÜRKİYE KUPASI") + ' · ' + esc(season) + '</span>' +
          '<h3>' + esc((Z.ad || "ZİRAAT TÜRKİYE KUPASI").toUpperCase()) + '</h3>' +
          '<p>' + esc(fmt) + '</p>' +
          '<div class="fx-zk-chips">' +
            '<span>' + (Z.id === "CI" ? "44 KULÜP · TEK MAÇ" : "5 ELEME TURU · TEK MAÇ") + '</span>' +
            '<span>YARI FİNAL · ÇİFT MAÇ</span>' +
            '<span>FİNAL · 29 MAYIS TARAFSIZ SAHA</span>' +
            '<span>UZATMA +1 DEĞİŞİKLİK</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      zkStatusHTML();

    if (mine.length) {
      html += '<div class="fx-zk-phase-head sub"><b>KUPA MAÇLARIM</b><span>' + mine.length + ' MAÇ</span></div>' +
        '<div class="fx-zk-mygrid">' + mine.map(function (m) { return zkTieHTML(m, DATA.maclar.indexOf(m)); }).join("") + '</div>';
    }

    /* 1-5. Eleme Turları */
    html += '<div class="fx-zk-phase-head"><b>ELEME TURLARI (1–5)</b><span>TEK MAÇ ELEME · 2026-27 TAKVİMİ</span></div>';
    for (var ei = 0; ei < 5; ei++) {
      var ed = sched[ei];
      var er = allRounds[ei];
      var eDone = er && er.matches && er.matches.length && er.matches.every(function (m) { return !!m.skor; });
      var eTitle = (ed ? ed.name : ((ei + 1) + ". Eleme Turu")) + ' · ' + (ed ? ed.dateLabel : "");
      if (er && er.matches && er.matches.length) {
        var eGrid = er.matches.map(function (m) { return zkTieHTML(m, DATA.maclar.indexOf(m)); }).join("");
        html += '<details class="fx-zk-fold"' + (eDone ? '' : ' open') + '>' +
          '<summary>' + esc(eTitle) + ' · ' + er.matches.length + ' MAÇ' + (eDone ? ' ✓' : '') + '</summary>' +
          '<div class="fx-zk-prelim-grid">' + eGrid + '</div></details>';
      } else {
        html += '<div class="fx-zk-wait-row"><b>' + esc(ed ? ed.name : ((ei + 1) + ". Eleme Turu")) + '</b><span>' + esc(ed ? ed.dateLabel : "") + ' · Önceki tur bekleniyor</span></div>';
      }
    }

    /* Son 16, Çeyrek Final, Çift Maç Yarı Final, Tarafsız Saha Final */
    html += '<div class="fx-zk-phase-head"><b>SON 16 · ÇEYREK · YARI FİNAL · FİNAL</b><span>YARI FİNAL ÇİFT MAÇ · FİNAL TARAFSIZ SAHA</span></div>' +
      '<div class="fx-zk-bracket-wrap"><div class="fx-zk-bracket">';
    for (var ki = 5; ki < sched.length; ki++) {
      var rd = sched[ki];
      var round = allRounds[ki];
      var done = round && round.matches && round.matches.length && round.matches.every(function (m) { return !!m.skor; });
      html += '<section class="fx-zk-round' + (done ? " done" : "") + (rd.twoLeg ? " twoleg" : "") + (rd.neutral ? " final" : "") + '">' +
        '<header><b>' + esc(rd.name) + '</b><span>' + esc(rd.dateLabel || rd.date) + '</span></header>' +
        '<div class="fx-zk-ties">';
      if (round && round.matches && round.matches.length) {
        if (round.twoLeg && round.ties && round.ties.length) {
          round.ties.forEach(function (tie) { html += zkTwoLegTieHTML(tie, Z); });
        } else {
          round.matches.forEach(function (m) { html += zkTieHTML(m, DATA.maclar.indexOf(m)); });
        }
      } else {
        html += '<div class="fx-zk-empty"><span>KURA BEKLİYOR</span><small>' +
          (rd.twoLeg ? "Çeyrek Final bitince çekilir (çift maç eleme)." : (rd.neutral ? "TFF tarafsız sahada tek maç." : "Önceki tur tamamlanınca çekilir.")) +
          '</small></div>';
      }
      html += '</div></section>';
    }
    html += '</div></div>' +
      '<p class="fx-zk-note"><b>FORMAT:</b> 1–5. Eleme Turu, Son 16 Turu, Çeyrek Final ve Final tek maçlı elemedir; yalnızca Yarı Final çift maçlı eleme oynanır. Final TFF\'nin belirlediği tarafsız sahada oynanır. Uzatmalara giden maçlarda mevcut değişiklik haklarından bağımsız +1 ek oyuncu değişikliği hakkı tanınır.</p></div>';
    host.innerHTML = html;
  }

  function dateTextShort(iso) {
    var d = parseYMD(iso);
    return d ? fmtShort(d) : iso || "—";
  }

  function syncScope() {
    $("fxScopeMine").classList.toggle("on", state.scope === "mine");
    $("fxScopeAll").classList.toggle("on", state.scope === "all");
  }

  function syncLiveTag() {
    var tag = $("fxLiveTag");
    if (tag) tag.style.display = state.liveOk ? "" : "none";
  }

  var fxScroll = null;

  /* Task 46: sekme/kapsam değişince kaydırma EN ÜSTE — eski transform
     kalırsa yeni liste derin ofsetle "yarı boş" görünüyordu (kullanıcı:
     "yarısı yüklenirken yarısı kalıyor") */
  function fxScrollTop() {
    if (!fxScroll) return;
    fxScroll.scrollToTop();
    setTimeout(function () { if (fxScroll) fxScroll.refresh(); }, 60);
  }

  function renderScreen() {
    ensureSeasonFixtures();
    var hd = $("fxHeadDate");
    if (hd) hd.textContent = headDateText();
    syncTabs();
    syncScope();
    syncNavigator();
    syncLiveTag();
    renderMacList();
    renderTablo();
    renderKupa();
    renderZiraat();
    if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 40);
  }

  /* ============================================================
     7) KULÜP PROFİLİNE GİDİŞ (kullanıcı: "lig tablosu veya fikstürde
        bir kulübün ismine tıklarsak kulüp profiline girebilmeliyim")
     ============================================================ */
  function openClubById(tid) {
    if (!tid) return;
    var teams = B.allTeams() || [];
    for (var i = 0; i < teams.length; i++) {
      if (String(teams[i].id) === String(tid)) {
        B.openClubFromFixture(teams[i]);
        return;
      }
    }
  }

  function bindEvents() {
    $("fxBack").addEventListener("click", function () {
      if (B.goBackScreen) B.goBackScreen("dashboardScreen");
      else showScreen("dashboardScreen");
    });
    $("fxTabMac").addEventListener("click", function () {
      state.tab = "mac";
      syncTabs();
      renderMacList(); /* sekme her açıldığında liste taze */
      $("fxScopeRow").style.display = "";
      fxScrollTop();
    });
    $("fxTabTablo").addEventListener("click", function () {
      state.tab = "tablo";
      /* KULÜBÜM'de tablo ligi kulübün ligidir; gezgin başlığı da hizalanır. */
      if (state.scope === "mine") state.navLig = myLig();
      syncTabs();
      syncNavigator();
      renderTablo();
      fxScrollTop();
    });
    var ziraatTab = $("fxTabZiraat");
    if (ziraatTab) ziraatTab.addEventListener("click", function () {
      state.tab = "ziraat";
      if (window.ZIRAAT_KUPASI) window.ZIRAAT_KUPASI.ensure();
      if (window.COPPA_ITALIA) window.COPPA_ITALIA.ensure();
      if (window.COUPE_DE_FRANCE) window.COUPE_DE_FRANCE.ensure();
      syncTabs();
      renderZiraat();
      fxScrollTop();
    });
    var kupaTab = $("fxTabKupa");
    if (kupaTab) kupaTab.addEventListener("click", function () {
      if (!cupActiveNow()) return;
      state.tab = "kupa";
      syncTabs();
      renderKupa();
      fxScrollTop();
    });
    $("fxScopeMine").addEventListener("click", function () {
      state.scope = "mine";
      state.navLig = myLig();
      state.tabloLig = state.navLig;
      syncScope();
      syncNavigator();
      renderMacList();
      fxScrollTop();
    });
    $("fxScopeAll").addEventListener("click", function () {
      state.scope = "all";
      syncScope();
      syncNavigator();
      renderMacList();
      fxScrollTop();
    });
    /* LİG GEZGİNİ: sola = üst lig, sağa = alt lig/sonraki grup */
    var navPrev = $("fxNavPrev"), navNext = $("fxNavNext");
    if (navPrev) navPrev.addEventListener("click", function () { navStep(-1); });
    if (navNext) navNext.addEventListener("click", function () { navStep(1); });
    /* delegasyon: maç satırındaki kulüp + tablo satırı → kulüp profili */
    $("fxMacList").addEventListener("click", function (e) {
      /* MAÇ MOTORU: kendi sıradaki maçımızın MAÇ ▸ etiketi → maç önizlemesi */
      var macEl = e.target.closest ? e.target.closest("[data-macidx]") : null;
      if (macEl && window.__macBridge && window.__macBridge.openFixtureMatchByIdx) {
        window.__macBridge.openFixtureMatchByIdx(Number(macEl.getAttribute("data-macidx")));
        return;
      }
      var el = e.target.closest ? e.target.closest("[data-tid]") : null;
      if (el && el.hasAttribute("data-tid")) openClubById(el.getAttribute("data-tid"));
    });
    $("fxTabloList").addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest(".fx-trow") : null;
      if (el && el.hasAttribute("data-tid")) openClubById(el.getAttribute("data-tid"));
    });
    var kupaList = $("fxKupaList");
    if (kupaList) kupaList.addEventListener("click", function (e) {
      var macEl = e.target.closest ? e.target.closest("[data-macidx]") : null;
      if (macEl && window.__macBridge && window.__macBridge.openFixtureMatchByIdx) {
        window.__macBridge.openFixtureMatchByIdx(Number(macEl.getAttribute("data-macidx")));
        return;
      }
      var el = e.target.closest ? e.target.closest("[data-tid]") : null;
      if (el && el.hasAttribute("data-tid")) openClubById(el.getAttribute("data-tid"));
    });
    var ziraatList = $("fxZiraatList");
    if (ziraatList) {
      ziraatList.addEventListener("click", function (e) {
        var macEl = e.target.closest ? e.target.closest("[data-macidx]") : null;
        if (macEl && window.__macBridge && window.__macBridge.openFixtureMatchByIdx) {
          window.__macBridge.openFixtureMatchByIdx(Number(macEl.getAttribute("data-macidx")));
        }
      });
    }
    /* ÜLKE ÇEKMECESİ: Türkiye / İtalya; lig değişince rozet otomatik güncellenir. */
    var countryToggle = $("fxCountryToggle");
    var countryMenu = $("fxCountryMenu");
    if (countryToggle && countryMenu) {
      countryToggle.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = countryMenu.hasAttribute("hidden");
        if (open) countryMenu.removeAttribute("hidden"); else countryMenu.setAttribute("hidden", "");
        countryToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      countryMenu.addEventListener("click", function (e) {
        var item = e.target.closest ? e.target.closest("[data-country]") : null;
        if (!item) return;
        countryMenu.setAttribute("hidden", "");
        countryToggle.setAttribute("aria-expanded", "false");
        selectCountry(item.getAttribute("data-country"));
      });
      document.addEventListener("click", function (e) {
        if (!countryMenu.hasAttribute("hidden") && !countryMenu.contains(e.target) && !countryToggle.contains(e.target)) {
          countryMenu.setAttribute("hidden", "");
          countryToggle.setAttribute("aria-expanded", "false");
        }
      });
    }
    /* dash kartı açılabilir */
    var dashPrev = $("dashFxPreview");
    if (dashPrev) dashPrev.addEventListener("click", function (e) {
      var el = e.target && e.target.closest ? e.target.closest("[data-macidx]") : null;
      if (el && window.__macBridge && window.__macBridge.openFixtureMatchByIdx) {
        e.preventDefault();
        e.stopPropagation();
        window.__macBridge.openFixtureMatchByIdx(Number(el.getAttribute("data-macidx")));
      }
    }, true);
    var card = $("dashFixtureCard");
    if (card) card.addEventListener("click", openScreen);
  }

  function openScreen() {
    if (!fxMarkupReady) {
      fxInjectMarkup(function () {
        fxMarkupReady = true;
        afterMarkup();
        openScreen();
      });
      return;
    }
    /* Task 46: önce PAKET veriyle aç (ekran anında dolu görünsün —
       "yarısı yükleniyor" hissi olmasın), canlı birleşim arka planda;
       sonuç geldiyse ekranda yeniden çiz */
    renderScreen();
    showScreen("fixtureScreen");
    if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 60);
    if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 400);
    refreshLive(false).then(function (changed) {
      if (!changed) return;
      renderScreen();
      syncLiveTag();
      if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 60);
    });
  }

  function openCupTab() {
    if (!fxMarkupReady) {
      fxInjectMarkup(function () {
        fxMarkupReady = true;
        afterMarkup();
        openCupTab();
      });
      return;
    }
    if (!cupActiveNow()) { openScreen(); return; }
    state.tab = "kupa";
    renderScreen();
    showScreen("fixtureScreen");
    fxScrollTop();
    if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 60);
    if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 400);
  }

  function afterMarkup() {
    try {
      /* hermarkup yeniden kuruluşunda YENİ instance kurulur; eski bağlar
         (window resize) düşürülmezse her sezon/day geçişinde bir tane birikir */
      if (fxScroll && fxScroll.destroy) fxScroll.destroy();
      fxScroll = new window.CustomScroll(
        $("fxScroll"),
        $("fxScroll").querySelector(".scroll-content"),
        $("fxThumb")
      );
    } catch (e) { fxScroll = null; }
    bindEvents();
  }

  /* ============================================================
     8) MODÜL API — register / initCareer / resetForNewCareer /
        onDayAdvance / refreshAfterBack
     ============================================================ */
  function mapTeams() {
    state.teamByCode = {};
    state.codeOfTeamId = {};
    state.myCode = null;
    if (!DATA) return;
    var teams = B.allTeams() || [];
    var byId = {};
    teams.forEach(function (t) { byId[String(t.id)] = t; });
    Object.keys(DATA.takimlar).forEach(function (kod) {
      var entry = DATA.takimlar[kod];
      var dir = entry && entry.game;
      if (!dir) {
        /* Ziraat ön elemesinde alt lig temsilcisi: kadro verisi yok,
           yalnız fikstür/kuçe görünümü için hafif takım nesnesi. */
        if (entry && entry.filler) {
          state.teamByCode[kod] = { id: "filler-" + kod, name: entry.ad, filler: true, logo_url: "" };
        }
        return;
      }
      var id = String(parseInt(dir, 10));
      var t = byId[id];
      if (!t) return;
      state.teamByCode[kod] = t;
      state.codeOfTeamId[id] = kod;
    });
    var club = B.myClub();
    if (club) state.myCode = state.codeOfTeamId[String(club.id)] || null;
  }

  function initCareer() {
    mapTeams();
    ensureSeasonFixtures();
    renderDashPreview();
    refreshLive(true).then(function (changed) {
      /* Task 46: force=true — kariyer açılışında eksik geçmiş skorlar
         hemen ESPN'den doldurulur ("hepsi yüklensin, sıfırdan sezon başı") */
      renderDashPreview();
      syncLiveTag();
      if (changed && $("fixtureScreen") && $("fixtureScreen").classList.contains("active")) renderScreen();
    });
  }

  function resetForNewCareer() {
    if (DATA) DATA.maclar = BASE_LEAGUE.slice();
    state.tab = "mac";
    state.scope = "mine";
    /* YENİ KARİYER: fikstür gezgini önceki kariyerin liginde kalmasın —
       açılışta kendi ligine (Süper Lig / TFF 1. Lig) döner. */
    state.navLig = null;
    state.tabloLig = null;
    state.activeSeason = null;
    state.liveTable = null;
    state.liveScores = {};
    state.liveOk = false;
    ESPN.lastTry = 0;
    if (window.ZIRAAT_KUPASI) window.ZIRAAT_KUPASI.resetForNewCareer();
    if (window.COPPA_ITALIA) window.COPPA_ITALIA.resetForNewCareer();
    if (window.COUPE_DE_FRANCE) window.COUPE_DE_FRANCE.resetForNewCareer();
    mapTeams(); /* myClub null → myCode null */
    var host = $("dashFxPreview");
    if (host) host.innerHTML = '<p class="dash-placeholder">Fikstür yükleniyor…</p>';
  }

  function onDayAdvance() {
    if (window.ZIRAAT_KUPASI) {
      try { window.ZIRAAT_KUPASI.onDayAdvance(); } catch (eZK) {}
    }
    if (window.COPPA_ITALIA) {
      try { window.COPPA_ITALIA.onDayAdvance(); } catch (eCI) {}
    }
    if (window.COUPE_DE_FRANCE) {
      try { window.COUPE_DE_FRANCE.onDayAdvance(); } catch (eCDF) {}
    }
    ensureSeasonFixtures();
    renderDashPreview();
    if ($("fixtureScreen") && $("fixtureScreen").classList.contains("active")) {
      renderScreen();
    }
  }

  function refreshAfterBack() {
    /* kulüp profilinden dönüş: durum korunur, yalnız scroll tazelenir */
    if (fxScroll) setTimeout(function () { fxScroll.refresh(); }, 60);
  }

  var mod = {
    openScreen: openScreen,
    openCupTab: openCupTab,
    renderDashPreview: renderDashPreview,
    initCareer: initCareer,
    resetForNewCareer: resetForNewCareer,
    onDayAdvance: onDayAdvance,
    refreshAfterBack: refreshAfterBack,
    refreshLive: refreshLive,
    renderScreen: renderScreen,
    table: currentTable,
    tableFor: function (lig) { return computedTable(lig); },
    activeSeason: function () { return state.activeSeason; },
    seasonList: seasonList,
    ensureSeasonFixtures: ensureSeasonFixtures,
    state: function () { return state; }
  };
  window.FIKSTUR = mod;
  B.register(mod);

  /* markup enjeksiyonu + dash kartı bağlama hemen yapılır */
  fxInjectMarkup(function () {
    fxMarkupReady = true;
    afterMarkup();
    renderDashPreview();
  });
})();
