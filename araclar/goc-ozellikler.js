#!/usr/bin/env node
/**
 * goc-ozellikler.js
 * Tek seferlik özellik göçü:
 *  - mükavemet + sakatlik_direnci kaldırılır
 *  - sprint_dayanikliligi, mucadele_gucu, hava_mucadelesi, vucut_kontrolu eklenir
 *  - caliskanlik + onsezi eklenir
 *  - top_kapma + markaj tüm oyunculara eklenir
 *  - ovr yeniden hesaplanır
 * Kaynaklar: js/database.js, team.json, player.json
 * Çalıştırma: node araclar/goc-ozellikler.js
 */
"use strict";

const fs = require("fs");
const path = require("path");
const OVR = require("../js/ovrl.js");

const BASE = path.join(__dirname, "..", "veritabani", "trendyol-super-lig-2026-27");
const DB_FILE = path.join(__dirname, "..", "js", "database.js");

const TEK_ORDER = [
  "pas", "uzun_pas", "ara_pas", "sut", "bitiricilik", "kafa_vurusu", "vole",
  "dripling", "top_kontrolu", "ilk_dokunus", "calim", "top_kapma", "markaj",
  "ortalar", "duran_top", "korner", "penalti",
  "uzun_degaj", "degaj_isabeti", "oyun_kurma", "top_tutma", "kurtaris",
  "refleks_kurtaris", "cizgi_kurtarisi", "duran_top_kurtarma", "penalti_kurtarma",
  "yumruklama", "ortalar_hakimiyeti"
];

const FIZ_ORDER = [
  "hiz", "hizlanma", "patlayici_guc", "dayaniklilik", "guc", "ziplama",
  "ceviklik", "denge", "reaksiyon", "esneklik", "koordinasyon", "hava_topu_gucu",
  "toparlanma", "sprint_dayanikliligi", "mucadele_gucu", "hava_mucadelesi", "vucut_kontrolu"
];

const MEN_ORDER = [
  "pozisyon_alma", "oyun_gorusu", "karar_alma", "konsantrasyon", "sogukkanlilik",
  "agresiflik", "liderlik", "calisma_azmi", "cesaret", "takim_oyunu", "tutarlilik",
  "saha_okuma", "kararlilik", "bos_alan_bulma", "baski_yonetimi", "caliskanlik",
  "onsezi", "defans_orgutleme", "cikis_zamanlamasi"
];

const POS_BONUS = {
  top_kapma: { CB: 8, FB: 5, CDM: 7, CM: 3, CAM: -4, W: -7, ST: -9, GK: 0 },
  markaj: { CB: 8, FB: 5, CDM: 7, CM: 2, CAM: -5, W: -8, ST: -10, GK: 0 },
  sprint_dayanikliligi: { CB: -2, FB: 3, CDM: 2, CM: 1, CAM: 0, W: 4, ST: 1, GK: 0 },
  mucadele_gucu: { CB: 6, FB: 3, CDM: 5, CM: 2, CAM: -3, W: -4, ST: 4, GK: 0 },
  hava_mucadelesi: { CB: 8, FB: -2, CDM: 3, CM: 0, CAM: -5, W: -6, ST: 6, GK: 0 },
  vucut_kontrolu: { CB: -3, FB: 1, CDM: -1, CM: 2, CAM: 5, W: 5, ST: 2, GK: 0 },
  caliskanlik: { CB: 1, FB: 3, CDM: 3, CM: 2, CAM: 0, W: 3, ST: 1, GK: 0 },
  onsezi: { CB: 3, FB: 1, CDM: 3, CM: 2, CAM: 3, W: 1, ST: 1, GK: 0 }
};

function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function jitter(p, key, range) {
  const id = p && p.id != null ? String(p.id) : String((p && p.name) || "");
  return (hashStr(id + "|" + key) % (range * 2 + 1)) - range;
}

function num(obj, key, def) {
  const v = obj && obj[key];
  return typeof v === "number" && isFinite(v) ? v : def;
}

function roundClamp(v) {
  return Math.max(25, Math.min(95, Math.round(v)));
}

function reorder(obj, order) {
  const out = {};
  order.forEach((k) => {
    if (Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k];
  });
  Object.keys(obj).forEach((k) => {
    if (!Object.prototype.hasOwnProperty.call(out, k)) out[k] = obj[k];
  });
  return out;
}

function transformPlayer(p, report) {
  if (!p || !p.stats) return;
  const s = p.stats;
  const t = s.teknik || {};
  const f = s.fiziksel || {};
  const m = s.mental || {};
  const pos = OVR.getPositionKey(p) || "CM";
  const isGK = pos === "GK" || s.template === "goalkeeper";
  const bonus = (key) => (POS_BONUS[key] && POS_BONUS[key][pos]) || 0;

  const oldOvr = typeof p.ovr === "number" ? p.ovr : null;
  const oldMuk = num(f, "mukavemet", 60);

  /* Tekrar çalıştırma koruması: göç zaten uygulanmışsa veriyi yeniden türetme. */
  const already =
    !Object.prototype.hasOwnProperty.call(f, "mukavemet") &&
    !Object.prototype.hasOwnProperty.call(f, "sakatlik_direnci") &&
    typeof f.sprint_dayanikliligi === "number" &&
    typeof t.top_kapma === "number" &&
    typeof t.markaj === "number" &&
    typeof m.caliskanlik === "number" &&
    typeof m.onsezi === "number";
  if (already) {
    report.skipped = (report.skipped || 0) + 1;
    return;
  }

  const yeniTeknik = Object.assign({}, t);
  const yeniFiziksel = Object.assign({}, f);
  const yeniMental = Object.assign({}, m);
  delete yeniFiziksel.mukavemet;
  delete yeniFiziksel.sakatlik_direnci;

  if (isGK) {
    if (typeof yeniTeknik.top_kapma !== "number") {
      yeniTeknik.top_kapma = roundClamp(
        0.35 * num(t, "top_tutma", 60) + 0.30 * num(t, "ortalar_hakimiyeti", 60) +
        0.20 * num(t, "refleks_kurtaris", 60) + 0.15 * num(t, "kurtaris", 60)
      );
    }
    yeniTeknik.markaj = roundClamp(
      0.35 * num(m, "saha_okuma", 55) + 0.25 * num(m, "pozisyon_alma", 55) +
      0.15 * num(m, "defans_orgutleme", 55) + 0.15 * num(m, "konsantrasyon", 55) +
      0.10 * num(m, "karar_alma", 55) + jitter(p, "markaj", 3)
    );
    yeniFiziksel.sprint_dayanikliligi = roundClamp(
      0.35 * num(f, "dayaniklilik", 60) + 0.25 * oldMuk + 0.15 * num(f, "reaksiyon", 60) +
      0.15 * num(f, "toparlanma", 60) + 0.10 * num(m, "calisma_azmi", 60) + jitter(p, "sprint", 3)
    );
    yeniFiziksel.mucadele_gucu = roundClamp(
      0.35 * num(f, "guc", 60) + 0.20 * num(f, "denge", 60) + 0.15 * num(m, "cesaret", 55) +
      0.15 * num(f, "patlayici_guc", 60) + 0.15 * num(m, "agresiflik", 55) + jitter(p, "mucadele", 3)
    );
    yeniFiziksel.hava_mucadelesi = roundClamp(
      0.35 * num(f, "ziplama", 60) + 0.30 * num(f, "hava_topu_gucu", 60) +
      0.20 * num(t, "ortalar_hakimiyeti", 60) + 0.15 * num(f, "guc", 60) + jitter(p, "hava", 3)
    );
    yeniFiziksel.vucut_kontrolu = roundClamp(
      0.30 * num(f, "denge", 60) + 0.25 * num(f, "koordinasyon", 60) + 0.20 * num(f, "ceviklik", 60) +
      0.15 * num(t, "top_kontrolu", 55) + 0.10 * num(f, "guc", 60) + jitter(p, "vucut", 3)
    );
  } else {
    yeniTeknik.top_kapma = roundClamp(
      0.30 * num(m, "pozisyon_alma", 55) + 0.22 * num(m, "agresiflik", 55) +
      0.18 * num(m, "kararlilik", 55) + 0.15 * num(f, "guc", 60) + 0.15 * num(f, "denge", 60) +
      bonus("top_kapma") + jitter(p, "top_kapma", 3)
    );
    yeniTeknik.markaj = roundClamp(
      0.35 * num(m, "saha_okuma", 55) + 0.25 * num(m, "pozisyon_alma", 55) +
      0.15 * num(m, "konsantrasyon", 55) + 0.15 * num(m, "kararlilik", 55) +
      0.10 * num(f, "denge", 60) + bonus("markaj") + jitter(p, "markaj", 3)
    );
    yeniFiziksel.sprint_dayanikliligi = roundClamp(
      0.35 * num(f, "dayaniklilik", 60) + 0.25 * oldMuk + 0.15 * num(f, "hiz", 60) +
      0.15 * num(f, "toparlanma", 60) + 0.10 * num(m, "calisma_azmi", 60) +
      bonus("sprint_dayanikliligi") + jitter(p, "sprint", 3)
    );
    yeniFiziksel.mucadele_gucu = roundClamp(
      0.30 * num(f, "guc", 60) + 0.20 * num(f, "denge", 60) + 0.20 * num(m, "agresiflik", 55) +
      0.15 * num(m, "cesaret", 55) + 0.15 * num(f, "patlayici_guc", 60) +
      bonus("mucadele_gucu") + jitter(p, "mucadele", 3)
    );
    yeniFiziksel.hava_mucadelesi = roundClamp(
      0.40 * num(f, "ziplama", 60) + 0.30 * num(f, "hava_topu_gucu", 60) +
      0.15 * num(f, "guc", 60) + 0.15 * num(t, "kafa_vurusu", 55) +
      bonus("hava_mucadelesi") + jitter(p, "hava", 3)
    );
    yeniFiziksel.vucut_kontrolu = roundClamp(
      0.30 * num(f, "denge", 60) + 0.20 * num(f, "koordinasyon", 60) + 0.15 * num(f, "ceviklik", 60) +
      0.20 * num(t, "top_kontrolu", 55) + 0.15 * num(f, "guc", 60) +
      bonus("vucut_kontrolu") + jitter(p, "vucut", 3)
    );
  }

  yeniMental.caliskanlik = roundClamp(
    0.40 * num(m, "calisma_azmi", 60) + 0.20 * num(m, "kararlilik", 55) +
    0.15 * num(f, "dayaniklilik", 60) + 0.15 * num(m, "cesaret", 55) +
    0.10 * num(m, "takim_oyunu", 55) + bonus("caliskanlik") + jitter(p, "caliskanlik", 3)
  );
  yeniMental.onsezi = roundClamp(
    0.35 * num(m, "saha_okuma", 55) + 0.25 * num(m, "pozisyon_alma", 55) +
    0.20 * num(m, "oyun_gorusu", 55) + 0.10 * num(m, "konsantrasyon", 55) +
    0.10 * num(m, "karar_alma", 55) + bonus("onsezi") + jitter(p, "onsezi", 3)
  );

  s.teknik = reorder(yeniTeknik, TEK_ORDER);
  s.fiziksel = reorder(yeniFiziksel, FIZ_ORDER);
  s.mental = reorder(yeniMental, MEN_ORDER);

  delete p._ovrK;
  delete p._ovrM;
  delete p._posOvr;
  delete p._syn;

  let ovrPlayer = p;
  if (typeof p.devOvr === "number") {
    ovrPlayer = Object.assign({}, p);
    delete ovrPlayer.devOvr;
  }
  const newOvr = OVR.calculateOVRL(ovrPlayer);
  p.ovr = newOvr;
  if (typeof p.devOvr === "number") p.devOvr = newOvr;

  if (oldOvr != null) {
    report.count++;
    const d = newOvr - oldOvr;
    report.deltaSumAbs += Math.abs(d);
    report.deltaSum += d;
    if (Math.abs(d) > Math.abs(report.maxDelta)) {
      report.maxDelta = d;
      report.maxPlayer = p.name || String(p.id);
    }
  }
}

function transformTeam(team, report) {
  if (!team || !Array.isArray(team.players)) return;
  team.players.forEach((p) => transformPlayer(p, report));
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJson(file, obj) {
  fs.writeFileSync(file, JSON.stringify(obj, null, 2) + "\n", "utf8");
}

function walk(dir, out) {
  out = out || [];
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) walk(full, out);
    else if (name === "player.json" || name === "team.json") out.push(full);
  }
  return out;
}

function main() {
  const report = { count: 0, deltaSumAbs: 0, deltaSum: 0, maxDelta: 0, maxPlayer: "" };

  // 1) Runtime database
  const raw = fs.readFileSync(DB_FILE, "utf8");
  const m = raw.match(/^var\s+SUPER_LIG_DATABASE\s*=\s*([\s\S]*?);\s*$/);
  if (!m) throw new Error("js/database.js biçimi tanınmadı");
  const teams = JSON.parse(m[1]);
  teams.forEach((t) => transformTeam(t, report));
  fs.writeFileSync(
    DB_FILE,
    "var SUPER_LIG_DATABASE = " + JSON.stringify(teams, null, 2) + ";\n",
    "utf8"
  );

  // 2) team.json + player.json (aynı türetim deterministik)
  const teamFiles = path.join(BASE, "teams");
  const files = walk(teamFiles);
  let teamCount = 0;
  let playerFileCount = 0;
  files.forEach((file) => {
    const obj = readJson(file);
    if (file.endsWith("team.json")) {
      transformTeam(obj, report);
      teamCount++;
    } else {
      transformPlayer(obj, report);
      playerFileCount++;
    }
    writeJson(file, obj);
  });

  const meanAbs = report.count ? report.deltaSumAbs / report.count : 0;
  const mean = report.count ? report.deltaSum / report.count : 0;
  console.log("Göç tamamlandı.");
  console.log("  database takım:", teams.length);
  console.log("  team.json:", teamCount, "· player.json:", playerFileCount);
  console.log("  OVR hesaplanan oyuncu:", report.count, "· zaten göçmüş (atlandı):", report.skipped || 0);
  console.log("  OVR ortalama sapma:", mean.toFixed(3));
  console.log("  OVR ortalama mutlak sapma:", meanAbs.toFixed(3));
  console.log("  En büyük sapma:", report.maxDelta, "→", report.maxPlayer);
  if (meanAbs > 1.5) {
    console.warn("UYARI: ortalama mutlak OVR sapması 1.5 üzerinde — ağırlıklar kalibre edilmeli.");
  }
}

main();
