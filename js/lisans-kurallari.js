/* ============================================================
   FEDERASYON VE LİG LİSANS KURALLARI — js/lisans-kurallari.js
   · Türkiye (TFF), İtalya (FIGC) ve Fransa (LFP) için ayrı lisans kuralları.
   · Fransa ve İtalya liglerinde Türkiye kuralları (10+4, 30 oyuncu, Ziraat) gösterilmez.
   ============================================================ */
(function () {
  "use strict";

  function domesticCountryOf(team) {
    var lg = team && team.league ? team.league : "";
    if (lg === "Serie A" || lg === "Serie B") return "İtalya";
    if (lg === "Ligue 1" || lg === "Ligue 2") return "Fransa";
    return "Türkiye";
  }

  function federationOf(team) {
    var lg = team && team.league ? team.league : "";
    if (lg === "Serie A" || lg === "Serie B") return "FIGC";
    if (lg === "Ligue 1" || lg === "Ligue 2") return "LFP";
    return "TFF";
  }

  function buildLimits(key, uiKey, defaults) {
    defaults = defaults || { maxSquad: 30, minSquad: 16, minGK: 2 };
    var isOne = key === "1L";
    var isSA = key === "SA" && uiKey !== "CI";
    var isSB = key === "SB" && uiKey !== "CI";
    var isL1 = key === "L1";
    var isL2 = key === "L2";
    var isCI = uiKey === "CI";

    if (isCI) {
      return { squad: 25, minSquad: defaults.minSquad, foreign: 999, seniorForeign: 999, fieldForeign: 999, minHomegrown: 4, u22Unlimited: true, minGK: defaults.minGK, isOne: false, isSA: false, isSB: false, isCI: true, isL1: false, isL2: false };
    }
    if (isSB) {
      return { squad: 18, minSquad: defaults.minSquad, foreign: 999, seniorForeign: 999, fieldForeign: 999, minHomegrown: 4, u22Unlimited: true, minGK: defaults.minGK, isOne: false, isSA: false, isSB: true, isCI: false, isL1: false, isL2: false };
    }
    if (isL1) {
      return { squad: 25, minSquad: defaults.minSquad, foreign: 4, seniorForeign: 4, fieldForeign: 4, minHomegrown: 0, u22Unlimited: true, minGK: defaults.minGK, isOne: false, isSA: false, isSB: false, isCI: false, isL1: true, isL2: false };
    }
    if (isL2) {
      return { squad: 22, minSquad: defaults.minSquad, foreign: 2, seniorForeign: 2, fieldForeign: 2, minHomegrown: 0, u22Unlimited: true, minGK: defaults.minGK, isOne: false, isSA: false, isSB: false, isCI: false, isL1: false, isL2: true };
    }
    if (isSA) {
      return { squad: 25, minSquad: defaults.minSquad, foreign: 999, seniorForeign: 999, fieldForeign: 999, minHomegrown: 8, u22Unlimited: true, minGK: defaults.minGK, isOne: false, isSA: true, isSB: false, isCI: false, isL1: false, isL2: false };
    }
    return {
      squad: defaults.maxSquad,
      minSquad: defaults.minSquad,
      foreign: isOne ? 8 : 14,
      seniorForeign: isOne ? 8 : 10,
      fieldForeign: isOne ? 6 : 14,
      minGK: defaults.minGK,
      isOne: isOne,
      isSA: false,
      isSB: false,
      isCI: false,
      isL1: false,
      isL2: false
    };
  }

  function renderRulesHtml(opts) {
    var team = opts.team;
    var uiKey = opts.uiKey || "";
    var phase = opts.phase || { open: false, days: 0 };
    var limits = opts.limits || {};
    var counts = opts.counts || { total: 0, seniorTotal: 0, u22: 0, foreign: 0, domestic: 0, seniorForeign: 0, youngForeign: 0, gk: 0 };

    var rosterN = (team && team.players ? team.players.length : 0);
    var unlicensed = Math.max(0, rosterN - counts.total);
    var isNonTR = !!(limits.isSA || limits.isSB || limits.isCI || limits.isL1 || limits.isL2);
    var squadBad = isNonTR ? (counts.seniorTotal > limits.squad) : (counts.total > limits.squad);
    var squadLow = counts.total < limits.minSquad;
    var foreignBad = (!limits.isSA && !limits.isSB && !limits.isCI) && counts.foreign > limits.foreign;
    var tenFourBad = !isNonTR && !limits.isOne && (counts.seniorForeign > limits.seniorForeign ||
      (counts.foreign === limits.foreign && counts.youngForeign < 4));
    var gkBad = counts.gk < limits.minGK;
    var cupViewTR = (uiKey === "ZK");

    var rows = [];
    function row(label, value, status, cls, desc) {
      rows.push(
        '<div class="license-rule-row ' + cls + '">' +
          '<div class="license-rule-line"><span>' + label + '</span><b>' + value + '</b></div>' +
          '<span class="license-rule-status ' + cls + '">' + status + '</span>' +
          '<p>' + desc + '</p>' +
        '</div>'
      );
    }

    if (limits.isL1 || limits.isL2) {
      var frName = limits.isL2 ? "Ligue 2" : "Ligue 1";
      row(frName.toUpperCase() + " A LİSTESİ", counts.seniorTotal + " / " + limits.squad,
        squadBad ? "İHLAL" : (squadLow ? "EKSİK" : "UYGUN"),
        (squadBad || squadLow) ? "bad" : "ok",
        squadBad
          ? limits.squad + " kişilik A Liste sınırı aşıldı; en az " + (counts.seniorTotal - limits.squad) + " oyuncu çıkar."
          : (squadLow
            ? "Eksik kadro: toplam en az " + limits.minSquad + " oyuncu lisanslanmalı (" + limits.minGK + " kaleci dahil)."
            : (limits.squad - counts.seniorTotal) + " A Liste kontenjanı boşta (toplam " + counts.total + " lisanslı)."));
      row("U21 / ALTYAPI", counts.u22 + " / ∞", "SINIRSIZ", "ok",
        "Genç ve kulüp altyapısından yetişen oyuncular A Liste kotasından muaftır; sınırsız kaydedilebilir.");
      row("AB DIŞI (HORS UE)", counts.foreign + " / " + limits.foreign,
        foreignBad ? "İHLAL" : "UYGUN", foreignBad ? "bad" : "ok",
        "LFP kuralı: " + frName + " kadrosunda en fazla " + limits.foreign + " AB dışı (hors UE) oyuncu lisanslanabilir. AB/AEA ve Cotonou ülkeleri muaftır.");
    } else if (limits.isSB) {
      row("SERIE B OVER-23", counts.seniorTotal + " / " + limits.squad,
        squadBad ? "İHLAL" : (squadLow ? "EKSİK" : "UYGUN"),
        (squadBad || squadLow) ? "bad" : "ok",
        squadBad
          ? "18 kişilik Over-23 sınırı aşıldı; en az " + (counts.seniorTotal - limits.squad) + " oyuncu çıkar."
          : (squadLow
            ? "Eksik kadro: toplam en az " + limits.minSquad + " oyuncu lisanslanmalı (" + limits.minGK + " kaleci dahil)."
            : (limits.squad - counts.seniorTotal) + " Over-23 kontenjanı boşta (toplam " + counts.total + " lisanslı)."));
      row("U23 LİSTESİ", counts.u22 + " / ∞", "SINIRSIZ", "ok",
        "İtalya Serie B kuralı: 23 yaş ve altı oyuncular 18 kişilik listeden muaftır; sınırsız kaydedilebilir.");
      row("BAYRAK OYUNCU (BANDIERA)", "2 EK HAK", "BİLGİ", "info",
        "Kulüpte en az 4 sezon forma giymiş 2 oyuncu Over-23 sınırının dışında tutulabilir.");
    } else if (limits.isSA || limits.isCI) {
      row(limits.isCI ? "COPPA ITALIA" : "A LİSTESİ (22+ YAŞ)", counts.seniorTotal + " / " + limits.squad,
        squadBad ? "İHLAL" : (squadLow ? "EKSİK" : "UYGUN"),
        (squadBad || squadLow) ? "bad" : "ok",
        squadBad
          ? "25 kişilik A Liste sınırı aşıldı; en az " + (counts.seniorTotal - limits.squad) + " adet 22 yaş üstü lisansı çıkar."
          : (squadLow
            ? "Eksik kadro: toplam en az " + limits.minSquad + " oyuncu lisanslanmalı (" + limits.minGK + " kaleci dahil)."
            : (limits.squad - counts.seniorTotal) + " A Liste kontenjanı boşta (toplam " + counts.total + " lisanslı)."));
      row("U22 LİSTESİ", counts.u22 + " / ∞", "SINIRSIZ", "ok",
        "2004 ve sonrası doğumlu oyuncular 25 kişilik A Liste sınırına dahil değildir; sınırsız kaydedilebilir.");
      var hgOk = counts.domestic >= 8;
      row("YETİŞMİŞ (4+4)", counts.domestic + " / 8", hgOk ? "UYGUN" : "BİLGİ", hgOk ? "ok" : "info",
        "FIGC Serie A kuralı: 25 kişilik listede 4 kulüp + 4 İtalya yetişmiş oyuncu kontenjanı ayrılır; AB içi yabancı sınırı yoktur.");
    } else {
      row("LİSANSLI KADRO", counts.total + " / " + limits.squad,
        squadBad ? "İHLAL" : (squadLow ? "EKSİK" : "UYGUN"),
        (squadBad || squadLow) ? "bad" : "ok",
        squadBad
          ? limits.squad + " oyuncu sınırı aşıldı; en az " + (counts.total - limits.squad) + " lisansı çıkar."
          : (squadLow
            ? "Eksik kadro: en az " + limits.minSquad + " oyuncu lisanslanmalı (" + limits.minGK + " kaleci dahil)."
            : (limits.squad - counts.total) + " lisans boşta."));
      row("YABANCI", counts.foreign + " / " + limits.foreign,
        foreignBad ? "İHLAL" : "UYGUN",
        foreignBad ? "bad" : "ok",
        foreignBad
          ? "En fazla " + limits.foreign + " yabancı lisanslanabilir."
          : (limits.foreign - counts.foreign) + " yabancı lisans hakkı kaldı.");
      if (limits.isOne) {
        row("MAÇ KADROSU", counts.foreign + " / " + limits.foreign,
          foreignBad ? "İHLAL" : "UYGUN", foreignBad ? "bad" : "ok",
          "Sahada aynı anda en fazla " + limits.fieldForeign + " yabancı oynayabilir.");
      } else {
        row("10 + 4", counts.seniorForeign + " + " + counts.youngForeign,
          tenFourBad ? "İHLAL" : "UYGUN", tenFourBad ? "bad" : "ok",
          "14 yabancının en fazla 10'u 2003 öncesi, en az 4'ü 2003 ve sonrası doğumlu olmalı.");
      }
    }

    row("KALECİ", counts.gk + " / " + limits.minGK, gkBad ? "EKSİK" : "UYGUN",
      gkBad ? "bad" : "ok",
      gkBad ? "En az " + limits.minGK + " kaleci lisanslanmalı; eksik kadroyla lisans kaydedilemez." : "Kaleci şartı tamam.");

    if (cupViewTR) {
      var cupBad = squadBad || foreignBad || gkBad;
      row("ZİRAAT KUPASI", counts.total + " / " + limits.squad,
        cupBad ? "İHLAL" : "GEÇERLİ", cupBad ? "bad" : "ok",
        "Kupada ayrı lisans yok; lig lisansı geçerlidir. Buradaki kayıtlı oyuncular Ziraat Türkiye Kupası'nda da oynayabilir.");
    }

    var leagueLbl = limits.isL2 ? "Ligue 2" : limits.isL1 ? "Ligue 1" : limits.isSB ? "Serie B" : limits.isCI ? "Coppa Italia" : limits.isSA ? "Serie A" : "ligde ve Ziraat Kupası'nda";
    row("LİSANSSIZ", unlicensed + " OYUNCU", unlicensed ? "BEKLİYOR" : "TAM",
      unlicensed ? "warn" : "ok",
      unlicensed
        ? (isNonTR
          ? "Bu oyuncular " + leagueLbl + " maçlarında oynayamaz; yalnız hazırlık maçında oynayabilir."
          : "Bu oyuncular ligde ve Ziraat Kupası'nda oynayamaz; yalnız hazırlık maçında oynayabilir.")
        : "Kadrodaki herkesin lisansı var.");

    row("DÖNEM", phase.open ? phase.days + " GÜN KALDI" : phase.days + " GÜN SONRA",
      phase.open ? "AÇIK" : "KAPALI", phase.open ? "ok" : "info",
      (limits.isL1 || limits.isL2)
        ? "22 HAZ 2026 – 4 EYL 2026 · 1 OCAK 2027 – 5 ŞUB 2027 · LFP Fransa lisans penceresi."
        : (limits.isSA || limits.isSB || limits.isCI)
          ? "22 HAZ 2026 – 4 EYL 2026 · 1 OCAK 2027 – 5 ŞUB 2027 · FIGC İtalya lisans penceresi."
          : "22 HAZ 2026 – 4 EYL 2026 · 1 OCAK 2027 – 5 ŞUB 2027 · Lig ve Ziraat Kupası aynı pencereyi kullanır.");

    return rows.join("");
  }

  window.LISANS_KURALLARI = {
    domesticCountryOf: domesticCountryOf,
    federationOf: federationOf,
    buildLimits: buildLimits,
    renderRulesHtml: renderRulesHtml
  };
})();
