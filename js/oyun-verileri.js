/* ============================================================
   OYUN VERİLERİ — Sakatlık Tanımları, Oyuncu Kişilikleri, Moral Kademeleri
   ============================================================ */
(function () {
  "use strict";

  var INJURY_DEFS = {
    knock: { label: "Çarpma (mikro)", severity: "minor", min: 1, max: 3, playable: true },
    muscle: { label: "Kas zorlanması", severity: "moderate", min: 4, max: 7, playable: false },
    moderate: { label: "Kas gerilmesi", severity: "moderate", min: 8, max: 14, playable: false },
    weeks: { label: "Bağ zorlanması (2-3 hafta)", severity: "serious", min: 15, max: 23, playable: false },
    thigh_tear: { label: "Uyluk/bağ yırtığı (uzun)", severity: "serious", min: 24, max: 60, playable: false }
  };

  var CT_PERSONALITIES = {
    paragoz: {
      key: "paragoz", name: "Paragöz", cls: "pers-paragoz",
      desc: "Her kuruşu hesaplar. İmza primini bayılıyor, ama maaştan tavize gelmez.",
      chips: ["Talep +%15", "Taviz zor", "İmza primini çok sever"],
      demandMul: 1.15, floor: 0.94, serious: 0.90, concession: 0.30,
      patienceMax: 110, patInsult: 1.2, patRole: 1, patSerious: 1,
      chanceAmp: { imza: 1.7 }, bonusAmp: { imza: 1.8 }, penaltyAmp: { imza: 1.3 },
      appsAdj: 0,
      quotes: {
        counter: "{ask} olursa düşünebilirim — param gözümü kamaştırmadan imza atmam.",
        insult: "Bu rakamla beni stajyerle karıştırıyorsun! En az {ask}!"
      }
    },
    primManyagi: {
      key: "primManyagi", name: "Prim Manyağı", cls: "pers-primmanyagi",
      desc: "Maaş onun için ikinci plandır — imza atmak için prim ister. Primlerini kaldırmak ona hakarettir.",
      chips: ["Maaş piyasa altı", "Prim ister", "Prim kaldırma = kızgın"],
      demandMul: 0.92, floor: 0.86, serious: 0.85, concession: 0.5,
      patienceMax: 100, patInsult: 1, patRole: 1, patSerious: 1,
      chanceAmp: { maca: 1.8, gol: 1.8, asist: 1.8, samp: 1.5 },
      bonusAmp: { maca: 1.6, gol: 1.6, asist: 1.6, samp: 1.4 },
      penaltyAmp: { maca: 1.5, gol: 1.5, asist: 1.5, samp: 1.4 },
      appsAdj: 0,
      quotes: {
        counter: "Maaş olmaz ama primsiz de olmaz — primlerle paket {ask} edersek otururuz.",
        insult: "Primsiz imza atmayacağımı sanıyor musun? {ask} edersek konuşalım!"
      }
    },
    formaAvcisi: {
      key: "formaAvcisi", name: "Forma Avcısı", cls: "pers-formaavcisi",
      desc: "Forma onun için onur meselesi. Süre sözünden dönmez, düşük rol taahhüdüne imza atmaz.",
      chips: ["Ekstra forma ister", "Rol sözüne titiz"],
      demandMul: 1.05, floor: 0.88, serious: 0.85, concession: 0.5,
      patienceMax: 100, patInsult: 1, patRole: 1.4, patSerious: 1,
      chanceAmp: { maca: 1.3 }, bonusAmp: {}, penaltyAmp: {},
      appsAdj: 6,
      /* Seviye kapısı: daha zayıf/az başarılı kulübe inmeyi reddeder */
      refuseQuote: "Orada daha çok forma oynarım ama seviye düşüşü onuruma dokunur. Görüşmek istemiyorum.",
      quotes: {
        counter: "{ask} olur ama forma sözü şart — onu vermezsen konuşmayız.",
        insult: "Ne forma ne para? O zaman {ask}!"
      }
    },
    kayitsiz: {
      key: "kayitsiz", name: "Kayıtsız", cls: "pers-kayitsiz",
      desc: "Bench'te otururken bile sorun çıkmaz; asıl derdi paketin parası. Rol ne olursa olsun.",
      chips: ["Forma umrunda değil", "Kolay taviz", "Yedekliğe razı"],
      demandMul: 1.0, floor: 0.85, serious: 0.80, concession: 0.6,
      patienceMax: 120, patInsult: 0.6, patRole: 0.5, patSerious: 0.8,
      chanceAmp: {}, bonusAmp: {}, penaltyAmp: {},
      appsAdj: -8, appsCap: 14, skipHighLevel: true, skipAppsRule: true,
      refuseQuote: "Bu takım bence benim seviyemin altında… neyse, boşver — hayır, görüşmek istemiyorum.",
      quotes: {
        counter: "Ben kolay adamım — {ask} olursa imzalarım.",
        insult: "Bu kadar da olmaz hocam, en az {ask}."
      }
    },
    alcakgonullu: {
      key: "alcakgonullu", name: "Alçakgönüllü", cls: "pers-alcakgonullu",
      desc: "Kulübe yardım için geldi: piyasanın altına razı, masada erken imza atar.",
      chips: ["Talep −%15", "Erken imza", "Az para yeter"],
      demandMul: 0.85, floor: 0.72, serious: 0.70, concession: 0.55,
      patienceMax: 115, patInsult: 0.8, patRole: 0.8, patSerious: 0.8,
      chanceAmp: {}, bonusAmp: {}, penaltyAmp: {},
      appsAdj: 0,
      refuseQuote: "Özür dilerim ama bu benim için bir geri adım olur. Görüşmek istemiyorum.",
      quotes: {
        counter: "Aşırıya kaçmıyorum, {ask} bana yeter.",
        insult: "Bu kadar mı? {ask} isterim, fazlasını istemem."
      }
    },
    kibirli: {
      key: "kibirli", name: "Kibirli", cls: "pers-kibirli",
      desc: "Kendini yıldız görür. Yıldız rolü ve yıldız ücreti olmadan masaya oturmaz.",
      chips: ["Talep +%10", "Hızlı kızar", "Yıldız rolü ister"],
      demandMul: 1.10, floor: 0.90, serious: 0.88, concession: 0.40,
      patienceMax: 85, patInsult: 1.4, patRole: 1.8, patSerious: 1.2,
      chanceAmp: { samp: 1.2 }, bonusAmp: {}, penaltyAmp: { samp: 1.2 },
      appsAdj: 4,
      refuseQuote: "Ben mi? Bu takıma mı? Kendinizi tanımıyor gibisiniz — burada görüşmem.",
      quotes: {
        counter: "Yıldız ücretim {ask} — bilirsin.",
        insult: "Beni mi teklif ediyorsun? {ask} olmadan oturmam!"
      }
    },
    sadik: {
      key: "sadik", name: "Sadık Kaptan", cls: "pers-sadik",
      desc: "Kulüp adamı: uzun sözleşmeyi sever, gidebilme maddesi istemez. Uzatmasız pakete ekstra ister.",
      chips: ["Uzun sözleşme sever", "Uzatmasız talep artışı", "Göç fikri yok"],
      demandMul: 1.0, floor: 0.88, serious: 0.85, concession: 0.5,
      patienceMax: 110, patInsult: 0.9, patRole: 1, patSerious: 1,
      chanceAmp: { satis: 0.35, cikis: 0.4 }, bonusAmp: {}, penaltyAmp: {},
      appsAdj: 0,
      yearsMul: function (y) { return y === 0 ? 1.03 : (y >= 3 ? 0.97 : 1); },
      refuseQuote: "Şu anki kulübemden daha küçük bir projeye inmem. Görüşmek istemiyorum.",
      quotes: {
        counter: "Bu kulübe sadığım — {ask} yeter, uzun imzalayalım.",
        insult: "Sadakatim ucuz değil, en az {ask}."
      }
    },
    atesli: {
      key: "atesli", name: "Ateşli", cls: "pers-atesli",
      desc: "Alev alev bir karakter: sabrı azdır, hakarette masayı savurur ama iyi teklifte çabuk imzalar.",
      chips: ["Sabır 70", "Hızlı patlama", "Hızlı kabul"],
      demandMul: 1.05, floor: 0.92, serious: 0.88, concession: 0.5,
      patienceMax: 70, patInsult: 1.6, patRole: 1.3, patSerious: 1.1,
      chanceAmp: {}, bonusAmp: {}, penaltyAmp: {},
      appsAdj: 0,
      refuseQuote: "Ne?! Beni bu takıma mı çağırdınız?! Konuşacak hiçbir şeyimiz yok!",
      quotes: {
        counter: "Yeter! {ask} olursa hemen imzalarım.",
        insult: "Ona mı diyorsun?! En az {ask}, hemen!"
      }
    },
    bilge: {
      key: "bilge", name: "Bilge Profesyonel", cls: "pers-bilge",
      desc: "Soğukkanlı bir profesyonel: sayıları masaya koyar, mantıklı noktada hızla anlaşır.",
      chips: ["Hızlı yakınsama", "Sağlam sinir", "Mantıklı"],
      demandMul: 1.0, floor: 0.84, serious: 0.85, concession: 0.70,
      patienceMax: 130, patInsult: 0.6, patRole: 0.8, patSerious: 0.8,
      chanceAmp: {}, bonusAmp: {}, penaltyAmp: {},
      appsAdj: 0,
      refuseQuote: "Sayılara baktım: bu transfer benim için net bir geri adım. Kusura bakma, görüşmek istemiyorum.",
      quotes: {
        counter: "Sayıların ortasında buluşalım: {ask}.",
        insult: "Soğukkanlı olayım ama {ask}'nin altı olmaz."
      }
    },
    kariyerist: {
      key: "kariyerist", name: "Kariyerist", cls: "pers-kariyerist",
      desc: "Kariyer planı olan bir oyuncu: güçlü takımda ucuz, zayıf takımda pahalı; çıkış bedeli şartını arar.",
      chips: ["Kadro gücüne göre talep", "Çıkış bedeli ister"],
      demandMul: 1.0, floor: 0.86, serious: 0.82, concession: 0.5,
      patienceMax: 95, patInsult: 1, patRole: 1, patSerious: 1,
      chanceAmp: { cikis: 2.0, satis: 1.8 }, bonusAmp: {}, penaltyAmp: { cikis: 1.6 },
      appsAdj: 0,
      refuseQuote: "Kariyer planımda böyle bir adım yok — bu proje benim seviyemin altında. Görüşmeye gerek yok.",
      quotes: {
        counter: "Projemin bir parçası olmam için {ask} şart.",
        insult: "Kariyerime küfür ediyorsun — {ask} istiyorum."
      }
    }
  };

  var MORALE_TIERS = [
    { key: "sinirli", min: 0, max: 24, label: "Sinirli", cls: "mf-sinirli", color: "#ff5a5a" },
    { key: "mutsuz", min: 25, max: 39, label: "Mutsuz", cls: "mf-mutsuz", color: "#ff9f43" },
    { key: "normal", min: 40, max: 59, label: "Normal", cls: "mf-normal", color: "#f4d35e" },
    { key: "mutlu", min: 60, max: 79, label: "Mutlu", cls: "mf-mutlu", color: "#7bd88f" },
    { key: "cokmutlu", min: 80, max: 100, label: "Çok Mutlu", cls: "mf-cokmutlu", color: "#2ee07f" }
  ];

  window.OYUN_VERILERI = {
    INJURY_DEFS: INJURY_DEFS,
    CT_PERSONALITIES: CT_PERSONALITIES,
    MORALE_TIERS: MORALE_TIERS
  };
})();
