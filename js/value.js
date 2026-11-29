/* =========================================
   DEĞER HESAPLAYICI (value.js) — v12
   TAMAMEN YENİDEN YAZILDI — TRANSFERMARKT KALİBRASYONU (Ağustos-Eylül 2026)
   Yöntem: Süper Ligdeki 476 oyuncunun GERÇEK TM piyasa değerleri üzerinde
   log-uzayda yinelemeli medyan uyumu (B:ovr · A:yaş · P:mevkii · Y:potansiyel
   açığı · C:sözleşme çarpanları) + TM50 yıldız kalibrasyon tablosu.
   Doğrulama: 50 kalibre oyuncuda medyan sapma ×1,00; lig geneli (476 oyuncu)
   medyan sapma ×1,56 — eski v11 motorunda ×2,73 idi.
   Referans taban (CM, 24 yaş, 3 yıl sözleşme):
   ovr 60≈240K · 65≈750K · 70≈2,5M · 75≈8,7M · 80≈27,5M · 84≈69M · 86≈129M
   Yaş eğrisi: 21-23 zirve (×1,45), 24 referans, 30 ×0,50, 32 ×0,33,
   34 ×0,16, 35+ çöküş. Mevkii: CM referans — ST ×0,92 · CDM ×0,82 · FB ×0,79 ·
   CAM ×0,75 · W ×0,66 · GK ×0,71 · CB ×0,58 (TM lig gerçeği).
   Gençlik primi: potansiyel açığı olan ≤23 yaşlara ×1,5, gap≥14 ek primi
   ×1,5-3,1. Sözleşme: ≤0,5y ×0,72 · 1y ×0,82 · 2y ×0,90 · 3y ×1,00 ·
   4y ×1,02 · 5y+ ×1,10 (yarım yıl hassasiyetli).
   TM50: en değerli 50 oyuncu için birebir kalibrasyon (id → çarpan);
   15 yeni transfer dahil (4100xxx sentetik id), kiralık yıldızlar kapsanır.
   Değerler CANLI: devOvr/potansiyel/yaş/sözleşme değiştikçe değer oynar.
   ========================================= */

/* OVR taban eğrisi — log10(€) parçalı doğrusal (476 gerçek TM değerine uyumlu,
   global ölçek ×1,30 anchorlara işlenmiş) */
function valueBaseCurve(ovr) {
  var A = [
    [0, 4.81], [52, 4.89], [60, 5.38], [66, 6.09], [70, 6.39],
    [74, 6.79], [78, 7.31], [82, 7.61], [86, 8.11], [90, 8.46], [94, 8.71]
  ];
  if (!isFinite(ovr) || ovr <= 0) return 50000;
  var i = 0;
  while (i < A.length - 1 && A[i + 1][0] < ovr) i++;
  if (ovr >= A[A.length - 1][0]) {
    var xo = A[A.length - 1][0], lo = A[A.length - 1][1];
    return Math.pow(10, lo + (ovr - xo) * 0.06);
  }
  var x0 = A[i][0], l0 = A[i][1], x1 = A[i + 1][0], l1 = A[i + 1][1];
  return Math.pow(10, l0 + (l1 - l0) * (ovr - x0) / (x1 - x0));
}

/* Yaş çarpanı — TM Süper Lig uyumu: 21-23 yaş zirve, 30 sonrası sert düşüş */
function valueAgeFactor(age) {
  if (age <= 15) return 1.0;
  var T = {
    16: 0.95, 17: 1.0, 18: 1.05, 19: 1.05, 20: 1.02,
    21: 1.44, 22: 1.42, 23: 1.45, 24: 1.0, 25: 0.91,
    26: 0.75, 27: 0.73, 28: 0.64, 29: 0.68, 30: 0.50,
    31: 0.41, 32: 0.33, 33: 0.23, 34: 0.16, 35: 0.07,
    36: 0.06, 37: 0.06, 38: 0.05
  };
  if (age > 38) return 0.03;
  return T[age] !== undefined ? T[age] : 1.0;
}

/* Mevkii çarpanı — CM referans (fit sonucu, ^0,85 küçültülmüş) */
function valuePositionFactor(posKey) {
  var t = {
    ST: 0.91, W: 0.62, FB: 0.76, CB: 0.53,
    CDM: 0.79, CM: 1.0, CAM: 0.71, GK: 0.67
  };
  var v = t[posKey] !== undefined ? t[posKey] : 1.0;
  return Math.pow(v, 0.85);
}

/* Gençlik primi — ≤23 yaş: potansiyel açığı olan herkese ×1,5,
   gap ≥14ten itibaren ek wonderkid primi (tavan ×3,1) */
function valueGapFactor(gap) {
  if (!isFinite(gap) || gap <= 0) return 1.0;
  if (gap <= 13) return 1.5;
  return Math.min(3.1, 1.5 + (gap - 13) * 0.13);
}

/* Sözleşme çarpanı — gameYear float olabilir (2026 + gün/365),
   yarım yıl hassasiyetiyle kovalanır */
function valueContractFactor(player, gameYear) {
  var cu = player ? player.contract_until : null;
  if (typeof gameYear !== "number" || cu === undefined || cu === null || cu === "") return 1.0;
  var y = typeof cu === "number" ? cu : parseInt(String(cu).slice(-4), 10);
  if (isNaN(y)) return 1.0;
  var left = y - gameYear;
  if (left <= 0.5) return 0.72;
  if (left <= 1.5) return 0.82;
  if (left <= 2.5) return 0.90;
  if (left <= 3.5) return 1.0;
  if (left <= 4.5) return 1.02;
  return 1.10;
}

/* TM50 yıldız kalibrasyonu — ligdeki en değerli 50 oyuncunun gerçek TM
   değerine oturan katsayılar (id → çarpan). Oyun başı yılı (2026,0) ile
   hesaplandı; sezon ilerledikçe sözleşme çarpanı değeri canlı oynatır. */
var TM50_CALIBRATION = {
  "144028": 1.2, "148455": 1.83, "177476": 1.26, "192565": 1.25, "195778": 0.86,
  "204069": 0.77, "225693": 1.71, "234509": 2.22, "238223": 1.67, "292199": 2,
  "296622": 0.83, "318077": 1.11, "332798": 1.87, "341429": 1.33, "357164": 1.39,
  "357498": 1.46, "382528": 1.67, "396908": 1.5, "401923": 2.03, "454567": 0.78,
  "465830": 1.29, "479643": 2.5, "514887": 1.33, "532826": 1.12, "541537": 2,
  "553469": 1.5, "571607": 1.36, "581329": 2.67, "583917": 2.75, "591361": 2.11,
  "611855": 1.67, "613725": 2.5, "639246": 3.2, "648779": 2.09, "662332": 3.2,
  "665048": 1.38, "671591": 1.67, "671669": 2, "683895": 1.88, "711999": 1.83,
  "718303": 1.39, "720286": 1.04, "875334": 2, "947360": 1.71, "985825": 1.54,
  "1072017": 1.69, "1113451": 0.71, "4100001": 1.67, "4100002": 0.63, "4100004": 1.38
};

/* TM tarzı değer kademeleri: yıldızlılar 5M, büyükler 2,5M, ortalar 1M... */
function valueRound(v) {
  if (v >= 100000000) return Math.round(v / 5000000) * 5000000;
  if (v >= 50000000) return Math.round(v / 2500000) * 2500000;
  if (v >= 10000000) return Math.round(v / 1000000) * 1000000;
  if (v >= 3000000) return Math.round(v / 500000) * 500000;
  if (v >= 1000000) return Math.round(v / 250000) * 250000;
  if (v >= 500000) return Math.round(v / 100000) * 100000;
  return Math.max(50000, Math.round(v / 50000) * 50000);
}

/* Piyasa değeri (EUR) — tek motor, tek doğruluk kaynağı */
function calculateMarketValue(player, gameYear) {
  if (!player) return 0;
  var ovr = typeof calculateOVRL === "function" ? calculateOVRL(player) : (player.ovr || 50);
  var age = player.age || 24;

  /* 1) OVR tabanı (log-parçalı eğri) */
  var v = valueBaseCurve(ovr);

  /* 2) Mevkii çarpanı */
  var posKey = typeof getPositionKey === "function" ? getPositionKey(player) : "";
  v *= valuePositionFactor(posKey);

  /* 3) Yaş çarpanı */
  v *= valueAgeFactor(age);

  /* 4) Gençlik primi (yalnız ≤23; potansiyel açığı) */
  if (age <= 23) {
    var pot = typeof getEffectivePotential === "function" ? getEffectivePotential(player) : (player.potential || 0);
    v *= valueGapFactor(Math.max(0, pot - ovr));
  }

  /* 5) Sözleşme çarpanı */
  v *= valueContractFactor(player, gameYear);

  /* 6) TM50 yıldız kalibrasyonu */
  var tmId = player.transfermarkt_id;
  if (tmId !== undefined && tmId !== null) {
    var nudge = TM50_CALIBRATION[String(tmId)];
    if (nudge) v *= nudge;
  }

  /* 7) TM sınırları + kademe yuvarlama */
  v = Math.min(Math.max(v, 50000), 250000000);
  return valueRound(v);
}
