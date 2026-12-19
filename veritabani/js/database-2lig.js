(function () {
  "use strict";
  /* TFF 2. Lig 2026-27 — 36 kulüp, iki grup. Logolar gerçek; kadro ve
     teknik direktörler deterministik random üreteçle oluşturulur. Lig bu
     sürümde seçilebilir/oynanabilir değildir; yalnız kupa ve hazırlık
     organizasyonlarında AI takımı olarak kullanılır. */
  var TEAMS = [
    { id: 900001, code: "2L01", name: "68 Aksaray Belediyespor", slug: "68-aksaray-belediyespor", city: "Aksaray", group: "B", base: 50.5 },
    { id: 900002, code: "2L02", name: "Adana Demirspor", slug: "adana-demirspor", city: "Adana", group: "B", base: 57.5 },
    { id: 900003, code: "2L03", name: "Aliağa FK", slug: "aliaga-fk", city: "İzmir", group: "B", base: 50.5 },
    { id: 900004, code: "2L04", name: "Ankaraspor", slug: "ankaraspor", city: "Ankara", group: "B", base: 53.0 },
    { id: 900005, code: "2L05", name: "Arnavutköy Belediyespor", slug: "arnavutkoy-belediyespor", city: "İstanbul", group: "B", base: 51.0 },
    { id: 900006, code: "2L06", name: "Çorluspor 1947", slug: "corluspor-1947", city: "Tekirdağ", group: "B", base: 50.0 },
    { id: 900007, code: "2L07", name: "Elazığspor", slug: "elazigspor", city: "Elazığ", group: "B", base: 55.0 },
    { id: 900008, code: "2L08", name: "Erbaaspor", slug: "erbaaspor", city: "Tokat", group: "B", base: 50.5 },
    { id: 900009, code: "2L09", name: "Güzide Gebzespor", slug: "guzide-gebzespor", city: "Kocaeli", group: "B", base: 52.0 },
    { id: 900010, code: "2L10", name: "Hatayspor", slug: "hatayspor", city: "Hatay", group: "B", base: 56.5 },
    { id: 900011, code: "2L11", name: "Isparta 32 Spor", slug: "isparta-32-spor", city: "Isparta", group: "B", base: 51.0 },
    { id: 900012, code: "2L12", name: "İnegöl Kafkasspor", slug: "inegol-kafkasspor", city: "Bursa", group: "B", base: 50.0 },
    { id: 900013, code: "2L13", name: "Kastamonuspor", slug: "kastamonuspor", city: "Kastamonu", group: "B", base: 54.0 },
    { id: 900014, code: "2L14", name: "Menemen FK", slug: "menemen-fk", city: "İzmir", group: "B", base: 52.5 },
    { id: 900015, code: "2L15", name: "Muşspor", slug: "musspor", city: "Muş", group: "B", base: 55.5 },
    { id: 900016, code: "2L16", name: "Sebat Gençlikspor", slug: "sebat-genclikspor", city: "Trabzon", group: "B", base: 51.0 },
    { id: 900017, code: "2L17", name: "Somaspor", slug: "somaspor", city: "Manisa", group: "B", base: 51.5 },
    { id: 900018, code: "2L18", name: "Şanlıurfaspor", slug: "sanliurfaspor", city: "Şanlıurfa", group: "B", base: 56.0 },
    { id: 900019, code: "2L19", name: "12 Bingölspor", slug: "12-bingolspor", city: "Bingöl", group: "K", base: 50.5 },
    { id: 900020, code: "2L20", name: "1461 Trabzon FK", slug: "1461-trabzon-fk", city: "Trabzon", group: "K", base: 53.5 },
    { id: 900021, code: "2L21", name: "52 Orduspor", slug: "52-orduspor", city: "Ordu", group: "K", base: 54.5 },
    { id: 900022, code: "2L22", name: "Adana 01 FK", slug: "adana-01-fk", city: "Adana", group: "K", base: 54.0 },
    { id: 900023, code: "2L23", name: "Altınordu", slug: "altinordu", city: "İzmir", group: "K", base: 52.0 },
    { id: 900024, code: "2L24", name: "Ankara Demirspor", slug: "ankara-demirspor", city: "Ankara", group: "K", base: 51.5 },
    { id: 900025, code: "2L25", name: "Beyoğlu Yeni Çarşı", slug: "beyoglu-yeni-carsi", city: "İstanbul", group: "K", base: 52.5 },
    { id: 900026, code: "2L26", name: "Erzincanspor", slug: "erzincanspor", city: "Erzincan", group: "K", base: 55.5 },
    { id: 900027, code: "2L27", name: "Fethiyespor", slug: "fethiyespor", city: "Muğla", group: "K", base: 52.0 },
    { id: 900028, code: "2L28", name: "İnegölspor", slug: "inegolspor", city: "Bursa", group: "K", base: 51.5 },
    { id: 900029, code: "2L29", name: "İskenderunspor", slug: "iskenderunspor", city: "Hatay", group: "K", base: 53.0 },
    { id: 900030, code: "2L30", name: "Kahramanmaraş İstiklalspor", slug: "kahramanmaras-istiklalspor", city: "Kahramanmaraş", group: "K", base: 50.5 },
    { id: 900031, code: "2L31", name: "Karacabey Belediyespor", slug: "karacabey-belediyespor", city: "Bursa", group: "K", base: 50.0 },
    { id: 900032, code: "2L32", name: "Kırklarelispor", slug: "kirklarelispor", city: "Kırklareli", group: "K", base: 51.0 },
    { id: 900033, code: "2L33", name: "Kütahyaspor", slug: "kutahyaspor", city: "Kütahya", group: "K", base: 51.5 },
    { id: 900034, code: "2L34", name: "MKE Ankaragücü", slug: "mke-ankaragucu", city: "Ankara", group: "K", base: 58.0 },
    { id: 900035, code: "2L35", name: "Sakaryaspor", slug: "sakaryaspor", city: "Sakarya", group: "K", base: 57.0 },
    { id: 900036, code: "2L36", name: "Serikspor", slug: "serikspor", city: "Antalya", group: "K", base: 51.0 }
  ];

  var FIRST = ["Ahmet", "Mert", "Emre", "Burak", "Can", "Deniz", "Efe", "Furkan", "Gökhan", "Hakan", "İbrahim", "Kaan", "Levent", "Mertcan", "Murat", "Oğuz", "Onur", "Ömer", "Serkan", "Tolga", "Uğur", "Yasin", "Yiğit", "Berk", "Cem", "Çağrı", "Doğan", "Erdem", "Ferhat", "Görkem", "Halil", "İlker", "Kerem", "Metehan", "Nihat", "Okan", "Özcan", "Sinan", "Tuncay", "Volkan"];
  var LAST = ["Yılmaz", "Kaya", "Demir", "Şahin", "Çelik", "Yıldız", "Yıldırım", "Öztürk", "Aydın", "Özdemir", "Arslan", "Doğan", "Kılıç", "Aslan", "Çetin", "Kara", "Koç", "Kurt", "Özkan", "Şimşek", "Polat", "Erdoğan", "Güneş", "Akın", "Bulut", "Kaplan", "Tekin", "Yalçın", "Ünal", "Bozkurt", "Güler", "Ateş", "Köse", "Duman", "Uzun", "Sarı", "Taş", "Avcı", "Türk", "Yavuz"];
  var MN_FIRST = ["Murat", "Hakan", "Serkan", "Erdal", "Mustafa", "Ali", "Cem", "Tolga", "Bülent", "Levent", "Kemal", "Okan"];
  var MN_LAST = ["Aydın", "Korkmaz", "Şen", "Gündoğdu", "Erdem", "Yüce", "Sönmez", "Aksoy", "Balcı", "Uçar", "Duman", "Kılıç"];
  var NATIONS = ["Türkiye"];
  var POS_CODE = { "Kaleci": "GK", "Stoper": "CB", "Sağ Bek": "RB", "Sol Bek": "LB", "Ön Libero": "DM", "Merkez Orta Saha": "CM", "On Numara": "AM", "Sağ Kanat": "RW", "Sol Kanat": "LW", "Forvet": "ST" };
  var SLOTS = [
    { p: "Kaleci", n: 2 }, { p: "Stoper", n: 5 }, { p: "Sağ Bek", n: 2 }, { p: "Sol Bek", n: 2 },
    { p: "Ön Libero", n: 2 }, { p: "Merkez Orta Saha", n: 3 }, { p: "On Numara", n: 1 },
    { p: "Sağ Kanat", n: 2 }, { p: "Sol Kanat", n: 2 }, { p: "Forvet", n: 5 }
  ];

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

  var TK = ["pas", "uzun_pas", "ara_pas", "sut", "bitiricilik", "kafa_vurusu", "vole", "dripling", "top_kontrolu", "ilk_dokunus", "calim", "ortalar", "duran_top", "korner", "penalti", "kurtaris", "refleks_kurtaris", "cizgi_kurtarisi", "top_tutma", "degaj_isabeti", "uzun_degaj", "yumruklama", "ortalar_hakimiyeti", "top_kapma", "oyun_kurma"];
  var FZ = ["hiz", "hizlanma", "patlayici_guc", "dayaniklilik", "guc", "ziplama", "ceviklik", "denge", "reaksiyon", "esneklik", "koordinasyon", "hava_topu_gucu", "toparlanma", "sprint_dayanikliligi", "mucadele_gucu", "hava_mucadelesi", "vucut_kontrolu"];
  var MN = ["pozisyon_alma", "oyun_gorusu", "karar_alma", "konsantrasyon", "sogukkanlilik", "calisma_azmi", "takim_oyunu", "tutarlilik", "saha_okuma", "kararlilik", "bos_alan_bulma", "baski_yonetimi", "caliskanlik", "onsezi", "agresiflik", "liderlik", "cesaret"];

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
      st.teknik[k] = clamp(Math.round(base + off + ri(r, -3, 3)), 35, 78);
    });
    FZ.forEach(function (k) {
      var off = 0;
      if (k === "hiz" || k === "hizlanma" || k === "patlayici_guc") off = wing ? 5 : def ? 1 : fw ? 3 : 0;
      else if (k === "guc" || k === "mucadele_gucu" || k === "hava_mucadelesi") off = def || fw ? 4 : 0;
      else if (k === "dayaniklilik" || k === "sprint_dayanikliligi") off = mid ? 4 : 1;
      else if (k === "reaksiyon") off = gk ? 8 : 1;
      else if (k === "ziplama" || k === "hava_topu_gucu") off = gk || def || fw ? 5 : 0;
      st.fiziksel[k] = clamp(Math.round(base + off + ri(r, -3, 3)), 35, 80);
    });
    MN.forEach(function (k) {
      var off = 0;
      if (k === "pozisyon_alma" || k === "saha_okuma" || k === "onsezi") off = def || mid ? 3 : 1;
      else if (k === "sogukkanlilik" || k === "karar_alma") off = mid || fw ? 2 : 1;
      else if (k === "liderlik") off = ri(r, -4, 5);
      else if (k === "agresiflik") off = def ? 4 : 0;
      else if (k === "takim_oyunu" || k === "caliskanlik" || k === "calisma_azmi") off = 2;
      st.mental[k] = clamp(Math.round(base + off + ri(r, -3, 3)), 35, 80);
    });
    return st;
  }

  function makeName(r, used) {
    for (var i = 0; i < 80; i++) {
      var nm = pick(r, FIRST) + " " + pick(r, LAST);
      if (!used[nm]) { used[nm] = 1; return nm; }
    }
    return pick(r, FIRST) + " " + pick(r, LAST) + " " + ri(r, 2, 9);
  }

  function makePlayers(team, ti) {
    var r = rng("2lig-player|" + team.id);
    var used = {};
    var players = [];
    var seq = 0;
    SLOTS.forEach(function (slot) {
      for (var n = 0; n < slot.n; n++) {
        seq++;
        var p = slot.p;
        var age = ri(r, 19, 34);
        var ovr = clamp(Math.round(team.base + ri(r, -4, 4) - (age >= 32 ? 1 : 0)), 44, 64);
        var name = makeName(r, used);
        var posCode = POS_CODE[p] || "CM";
        var nat = pick(r, NATIONS);
        var ply = {
          id: 9100000 + ti * 100 + seq,
          fotmob_id: 9100000 + ti * 100 + seq,
          tff_id: String(team.id) + "-" + seq,
          name: name,
          name_in_home_country: null,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
          profile_url: null,
          jersey_number: p === "Kaleci" ? (n === 0 ? 1 : 12) : seq,
          position: p,
          position_detail: p,
          position_full: p,
          birth_date: "01.01." + (2026 - age),
          birth_date_iso: (2026 - age) + "-01-01",
          age: age,
          height_cm: p === "Kaleci" ? ri(r, 185, 196) : ri(r, 172, 191),
          birthplace: team.city,
          birthplace_city: team.city,
          birthplace_country: "Türkiye",
          nationality: nat,
          nationalities: [nat],
          foot: r() < 0.78 ? "Sağ ayak" : "Sol ayak",
          current_club: team.name,
          joined: "15.07.2026",
          joined_from: null,
          transfer_fee: "Bedelsiz",
          contract_until: "30.06." + (2027 + ri(r, 0, 2)),
          market_value_eur: Math.round(Math.pow(Math.max(1, ovr - 42), 2) * 1100 + ri(r, 0, 25000)),
          agent: null,
          outfitter: null,
          loan: { is_loaned: false, parent_club: null, loan_end: null, buy_option: null, obligation_to_buy: null, option_conditional: null, contract_options_raw: null, parent_club_contract_until: null, loan_fee_note: null, source: null },
          returned_from_loan: null,
          photo_url: null,
          photo_file: null,
          photo_path: null,
          age_reference_date: "2026-08-31",
          positions_playable: { primary: p, primary_code: posCode, primary_category: p, confidence: "üretilmiş", sources_count: 0, ranked: [{ rank: 1, code: posCode, position: p, category: p, sources: ["Üreteç"] }], note: "2. Lig kadrosu üretilmiş oyuncu" },
          source_positions: { generator: { positions: [posCode], positions_raw: [], minutes_played: 0, matches_played: 0, rating: null, kaynak: "Deterministik 2. Lig üreteci" } },
          ovr: ovr,
          ovr_detail: { method: "2. Lig üreteci", components: { yas: age }, anchor: ovr, derived: ovr, drift: 0, scale: "40-99", kaynak: "2. Lig kalibrasyonu" },
          stats: makeStats(p, ovr, r),
          potential: clamp(ovr + ri(r, 1, age <= 23 ? 8 : 4), 46, 72),
          source: "generated-2lig",
          generated: true
        };
        players.push(ply);
      }
    });
    return players;
  }

  function managerOf(i) {
    var r = rng("2lig-manager|" + i);
    var nm = MN_FIRST[i % MN_FIRST.length] + " " + MN_LAST[Math.floor(i / MN_FIRST.length) % MN_LAST.length];
    return nm;
  }

  TEAMS.forEach(function (t, ti) {
    t.fotmob_id = t.id;
    t.tff_id = t.name;
    t.full_name = t.name;
    t.league = "TFF 2. Lig";
    t.season = "2026-27";
    t.stadium = t.name + " Stadyumu";
    t.stadium_capacity = 2000 + (ti % 8) * 1500;
    t.coach = managerOf(ti);
    t.logo_file = "logo.png";
    t.logo_url = "";
    t.group = t.group;
    t.players = makePlayers(t, ti);
    t.squad_size = t.players.length;
    t.ovr_summary = { average: t.base, top_players: t.players.slice().sort(function (a, b) { return b.ovr - a.ovr; }).slice(0, 5).map(function (p) { return { name: p.name, ovr: p.ovr, position: p.position }; }), calculation: "2. Lig üreteci — 1. Lig ortalamasının altında" };
    t.potential_summary = { average: Math.round(t.players.reduce(function (s, p) { return s + p.potential; }, 0) / t.players.length), method: "yaş eğrisi + üreteç", top_growth: [] };
    t.loaned_out_players = [];
    t.loaned_out_note = "Üretilmiş kadro";
    t.source_url = "";
    t.tff_url = "";
    t.budget = 350000 + Math.round(t.base * 9000);
  });

  window.TFF_2_LIG_DATABASE = TEAMS;

  /* Fikstür/kupa kodu → kulüp eşlemesi. Kodlar sabittir; kupa kurası
     her sezon aynı 36 kulübü kullanır. */
  try {
    if (window.FIKSTUR_DATA && window.FIKSTUR_DATA.takimlar) {
      TEAMS.forEach(function (t) {
        window.FIKSTUR_DATA.takimlar[t.code] = {
          ad: t.name,
          game: t.id + "-" + t.slug,
          lig: "2L"
        };
      });
    }
  } catch (e) {}
})();