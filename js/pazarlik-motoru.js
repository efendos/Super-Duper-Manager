/* ============================================================
   PAZARLIK MOTORU — js/pazarlik-motoru.js
   · Kiralık anlaşmalarda maaş desteği ↔ opsiyon/bonservis takas dengesi
   · Bonservis anlaşmalarında peşin ↔ prim/pay/taksit paket değerlemesi
   · Sözleşme pazarlığında mevkiye duyarlı prim ağırlıkları
     (ör. forvetler gol yememe priminden dolayı maaş düşürmez,
      stoper/kaleciler gol priminden dolayı maaş düşürmez)
   ============================================================ */
(function () {
  "use strict";

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function posGroup(kindOrPos) {
    var s = String(kindOrPos || "").toLowerCase();
    if (s === "gk" || s.indexOf("kaleci") >= 0) return "gk";
    if (s === "df" || s.indexOf("stoper") >= 0 || s.indexOf("bek") >= 0 || s.indexOf("defans") >= 0) return "df";
    if (s === "w" || s.indexOf("kanat") >= 0) return "w";
    if (s === "fw" || s.indexOf("forvet") >= 0 || s.indexOf("santrafor") >= 0) return "fw";
    return "mf";
  }

  /* Kiralık paketi toplam ekonomik değerlemesi:
     Kullanıcı maaş desteğini kulübün istediği %'nin üstüne çıkarırsa (ör. %40 -> %100),
     sağladığı net yıllık maaş tasarrufu opsiyon bedelindeki indirimi karşılar.
     Tersine opsiyon bedelini yükseltirse maaş desteğindeki açığı kapatır. */
  function evaluateLoanPackage(opts) {
    opts = opts || {};
    var annualWage = Math.max(15000, Number(opts.annualWage) || 0);
    var durMonths = Math.max(3, Number(opts.durMonths) || 12);
    var durYears = durMonths / 12;

    var supAsk = clamp(Number(opts.supAsk) || 0, 0, 100);
    var supFloor = clamp(Number(opts.supFloor) || 0, 0, supAsk);
    var offeredSup = clamp(Number(opts.offeredSup) || 0, 0, 100);

    var optOn = !!opts.optOn;
    var minOpt = Math.max(0, Number(opts.minOpt) || 0);
    var offeredOpt = Math.max(0, Number(opts.offeredOpt) || 0);

    /* + maaş desteği tasarrufu (kulübe giren ek Euro) */
    var wageCreditVsAsk = ((offeredSup - supAsk) / 100) * annualWage * durYears;
    var wageCreditVsFloor = ((offeredSup - supFloor) / 100) * annualWage * durYears;

    /* + opsiyon bedeli fazlası (uzun vadeli satış geliri, 0.70 nakit eşdeğeri) */
    var optCredit = optOn ? (offeredOpt - minOpt) * 0.70 : 0;

    /* Toplam paket dengesi (taban eşiğe göre) */
    var netBalanceFloor = wageCreditVsFloor + optCredit;
    var netBalanceAsk = wageCreditVsAsk + optCredit;

    /* Küçük prim maddeleri (maç başı, gol/asist, forma garantisi) küçük ek esneklik sağlar */
    var extraBonusCredit = 0;
    if (opts.hasMatchBonus) extraBonusCredit += annualWage * 0.04;
    if (opts.hasGoalBonus) extraBonusCredit += annualWage * 0.04;
    if (opts.hasPlayGuarantee) extraBonusCredit += annualWage * 0.06;

    var totalVsFloor = netBalanceFloor + extraBonusCredit;
    var totalVsAsk = netBalanceAsk + extraBonusCredit;

    return {
      wageCreditVsAsk: Math.round(wageCreditVsAsk),
      wageCreditVsFloor: Math.round(wageCreditVsFloor),
      optCredit: Math.round(optCredit),
      extraBonusCredit: Math.round(extraBonusCredit),
      netBalanceFloor: Math.round(totalVsFloor),
      netBalanceAsk: Math.round(totalVsAsk),
      accepted: totalVsFloor >= -25000,
      acceptedViaTrade: totalVsFloor >= -25000 && ((optOn && offeredOpt < minOpt) || offeredSup < supFloor),
      neededWagePct: Math.ceil(clamp(supFloor - ((optCredit + extraBonusCredit) / Math.max(1, annualWage * durYears)) * 100, 0, 100)),
      neededOptFee: Math.max(0, Math.round((minOpt - ((wageCreditVsFloor + extraBonusCredit) / 0.70)) / 50000) * 50000)
    };
  }

  /* Bonservis paketi toplam değerlemesi:
     Satıcının talep ettiği net bonservise karşı peşin teklif + ek maddelerin
     (sonraki satış payı, maç/gol bonusu, şampiyonluk bonusu, geri alma hakkı)
     gerçekçi Euro karşılığını hesaplar. */
  function evaluateTransferPackage(opts) {
    opts = opts || {};
    var offer = Math.max(0, Number(opts.offer) || 0);
    var ask = Math.max(0, Number(opts.ask) || 0);
    var floor = Math.max(0, Number(opts.floor) || ask * 0.88);
    var bonusCredit = Math.max(0, Number(opts.bonusCredit) || 0);
    var effectiveOffer = offer + bonusCredit;

    return {
      effectiveOffer: Math.round(effectiveOffer),
      bonusCredit: Math.round(bonusCredit),
      gapToAsk: Math.round(ask - effectiveOffer),
      gapToFloor: Math.round(floor - effectiveOffer),
      acceptedAtAsk: effectiveOffer >= ask,
      acceptedAtFloor: effectiveOffer >= floor,
      acceptedViaTrade: effectiveOffer >= floor && offer < floor && bonusCredit > 0
    };
  }

  /* Sözleşme primlerinin mevkiye göre maaş indirimi etkinliği.
     >1.0: oyuncu bu primi çok sever, maaşından daha fazla feragat eder.
      0.0: oyuncu bu prime bakıp maaşından HİÇ inmez (ör. forvete gol yememe primi). */
  var POSITION_BONUS_WEIGHT = {
    gk: { gol: 0.0, asist: 0.0, golyememe: 1.55, cleansheet: 1.55, maca: 1.20, samp: 1.05, sadakat: 1.10 },
    df: { gol: 0.25, asist: 0.40, golyememe: 1.40, cleansheet: 1.40, maca: 1.15, samp: 1.00, sadakat: 1.05 },
    mf: { gol: 0.90, asist: 1.25, golyememe: 0.25, cleansheet: 0.25, maca: 1.15, samp: 1.00, sadakat: 1.00 },
    w:  { gol: 1.25, asist: 1.30, golyememe: 0.0,  cleansheet: 0.0,  maca: 1.05, samp: 1.00, sadakat: 1.00 },
    fw: { gol: 1.45, asist: 1.10, golyememe: 0.0,  cleansheet: 0.0,  maca: 1.00, samp: 1.05, sadakat: 1.00 }
  };

  function applyPositionBonusWeights(clauseMap, kindOrPos) {
    if (!clauseMap) return clauseMap;
    var grp = posGroup(kindOrPos);
    var weights = POSITION_BONUS_WEIGHT[grp] || POSITION_BONUS_WEIGHT.mf;
    Object.keys(weights).forEach(function (k) {
      var c = clauseMap[k];
      if (!c || typeof c.multOn !== "number") return;
      var w = weights[k];
      if (w <= 0) {
        c.multOn = 1.0;
        c.multOff = 1.0;
        c.demanded = false;
      } else {
        var baseDiscount = Math.max(0, 1 - c.multOn);
        var basePenalty = Math.max(0, c.multOff - 1);
        c.multOn = clamp(1 - baseDiscount * w, 0.78, 1.0);
        c.multOff = clamp(1 + basePenalty * w, 1.0, 1.18);
      }
    });
    return clauseMap;
  }

  function bonusWeightFor(kindOrPos, clauseKey) {
    var grp = posGroup(kindOrPos);
    var weights = POSITION_BONUS_WEIGHT[grp] || POSITION_BONUS_WEIGHT.mf;
    return typeof weights[clauseKey] === "number" ? weights[clauseKey] : 1.0;
  }

  window.PAZARLIK_MOTORU = {
    evaluateLoanPackage: evaluateLoanPackage,
    evaluateTransferPackage: evaluateTransferPackage,
    applyPositionBonusWeights: applyPositionBonusWeights,
    bonusWeightFor: bonusWeightFor,
    posGroup: posGroup
  };
})();
