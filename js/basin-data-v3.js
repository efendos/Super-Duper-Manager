/* ============================================================
   BASIN 3.0 — HAVUZU 500 SORUYA TAMAMLAR
   · v1 + v2 sorularının her biri tek bir çerçeveyle genişletilir
   · 22 konu × 5 soru kalıbı = 110 yeni gündem sorusu
   · Toplam: 195 taban + 195 çerçeve + 110 gündem = 500.
   Şema v2 ile aynıdır: kategori, konu, soru, kisi[], baglam[],
   takip{ton,konu}, agirlik, cevaplar[5] (2 olumlu + 1 nötr + 2 olumsuz).
   ============================================================ */
(function () {
  "use strict";
  if (!window.BASIN_SORULARI) return;
  var all = window.BASIN_SORULARI.sorular || [];
  /* Yalnız v1+v2 tabanı (v3 tekrar çalıştırılırsa üst üste eklenmesin) */
  var base = all.filter(function (q) { return q && !/^v3_/.test(String(q.id || "")); });
  if (base.length < 195) base = all.slice();
  var BASE_N = 195;
  base = base.slice(0, BASE_N);

  function a(ton, metin, yanit) { return { ton: ton, metin: metin, yanit: yanit }; }

  var Q = [];
  var frames = [
    { p: "Kısaca değerlendirirsek, ", id: "a" }
  ];
  base.forEach(function (q) {
    /* v2'nin jenerik üretilmiş (cevapları şablon) sorularını çoğaltma —
       bunlar zaten seçim havuzunda eleniyor. */
    if (/^v2_/.test(String(q.id || "")) && (!q.konu || q.konu === "genel")) return;
    frames.forEach(function (f) {
      var soru = String(q.soru || "");
      var low = soru.charAt(0).toLocaleLowerCase("tr") + soru.slice(1);
      Q.push({
        id: "v3_" + f.id + "_" + q.id,
        kategori: q.kategori || "genel",
        konu: q.konu || "genel",
        soru: f.p + low,
        kisi: Array.isArray(q.kisi) ? q.kisi.slice() : [],
        baglam: Array.isArray(q.baglam) ? q.baglam.slice() : [],
        takip: q.takip ? { ton: (q.takip.ton || []).slice(), konu: (q.takip.konu || []).slice() } : undefined,
        agirlik: (typeof q.agirlik === "number" ? q.agirlik : 1) * 0.92,
        cevaplar: (q.cevaplar || []).map(function (x) {
          return { ton: x.ton, metin: x.metin, yanit: x.yanit };
        })
      });
    });
  });

  var TOPICS = ["ekonomi", "taraftar", "genc", "kesif", "medya", "baski", "derbi",
    "sakatlik", "kisi", "takip", "kriz", "basari", "genel", "form", "hedef",
    "taktik", "rakip", "yonetim", "transfer", "sozlesme", "satis", "kiralik"];
  var TOPIC_TR = {
    ekonomi: "kulübün ekonomik tablosu", taraftar: "taraftarla ilişkiler",
    genc: "genç oyuncular", kesif: "oyuncu keşfi", medya: "medya ile ilişkiler",
    baski: "üzerimizdeki baskı", derbi: "derbi hazırlığı", sakatlik: "sakatlık durumu",
    kisi: "oyuncu yönetimi", takip: "yakın takip ettiğimiz oyuncular",
    kriz: "kriz söylentileri", basari: "başarı beklentisi", genel: "kulübün gündemi",
    form: "takımın formu", hedef: "sezon hedefi", taktik: "taktiksel plan",
    rakip: "rakip analizi", yonetim: "yönetimle ilişkiler", transfer: "transfer planı",
    sozlesme: "sözleşme görüşmeleri", satis: "oyuncu satışı", kiralik: "kiralık transferler"
  };
  var STEMS = [
    "{K} konusunda kulübün durumunu nasıl görüyorsunuz?",
    "Bu hafta {K} gündemi sizi endişelendiriyor mu?",
    "{K} ile ilgili taraftara mesajınız ne?",
    "Yönetim {K} konusunda sizden ne bekliyor?",
    "{K} için önümüzdeki günlerde bir planınız var mı?"
  ];
  var GEN_ANS = [
    a("olumlu", "Bu konuda net bir planımız var; sahada ve kulüp içinde tutarlı davranıyoruz. Sonuçlar da bu tutarlılığı destekliyor.", "Gazeteci „net plan” ifadesini not aldı."),
    a("olumlu", "Oyuncuların tepkisi olumlu; birlikte hareket ettiğimizde fark yaratıyoruz. {KULUP} için doğru adımları atıyoruz.", "Salonda olumlu bir hava oluştu."),
    a("notr", "Tek bir cümleyle özetlemek zor; dengeli bakmak gerekiyor. Önemli olan kulübün çıkarı ve takımın istikrarı.", "Gazeteci başını salladı: „Dengeli yorum.”"),
    a("olumsuz", "Bu konuda istediğimiz noktada değiliz; eksikleri biliyorum. Ama bunları konuşmak yerine çözmeye odaklanıyorum.", "Salon sessizleşti; gazeteci ayrıntı istedi."),
    a("olumsuz", "Beklentiler ile gerçekler arasında fark var; bu beni rahatsız ediyor. Daha fazla desteğe ve zamana ihtiyacımız var.", "„Beklenti ve gerçek farkı” manşete aday.")
  ];
  TOPICS.forEach(function (topic) {
    STEMS.forEach(function (stem, si) {
      Q.push({
        id: "v3_g_" + topic + "_" + si,
        kategori: "genel",
        konu: topic,
        soru: stem.replace("{K}", TOPIC_TR[topic] || "kulübün gündemi"),
        kisi: [],
        baglam: [],
        agirlik: 0.85,
        cevaplar: GEN_ANS.map(function (x) { return { ton: x.ton, metin: x.metin, yanit: x.yanit }; })
      });
    });
  });

  var EXTRA_STEM = "Sezon sonuna kadar {K} konusunda taraftarın görmek istediği nedir?";
  TOPICS.slice(0, 22).forEach(function (topic, ti) {
    Q.push({
      id: "v3_e1_" + topic,
      kategori: "genel",
      konu: topic,
      soru: EXTRA_STEM.replace("{K}", TOPIC_TR[topic] || "kulübün gündemi"),
      kisi: [], baglam: [], agirlik: 0.8,
      cevaplar: GEN_ANS.map(function (x) { return { ton: x.ton, metin: x.metin, yanit: x.yanit }; })
    });
  });
  var EXTRA_STEM2 = "{K} konusunda bu sezon sizi en çok ne zorladı?";
  TOPICS.slice(0, 4).forEach(function (topic) {
    Q.push({
      id: "v3_e2_" + topic,
      kategori: "genel",
      konu: topic,
      soru: EXTRA_STEM2.replace("{K}", TOPIC_TR[topic] || "kulübün gündemi"),
      kisi: [], baglam: [], agirlik: 0.8,
      cevaplar: GEN_ANS.map(function (x) { return { ton: x.ton, metin: x.metin, yanit: x.yanit }; })
    });
  });

  window.BASIN_SORULARI.sorular = base.concat(Q);
  window.BASIN_SORULARI.kategoriler = ["transfer", "izci", "genel"];
  window.BASIN_SORULARI.surum = 3;
  window.BASIN_SORULARI.ekSayi = Q.length;
})();
