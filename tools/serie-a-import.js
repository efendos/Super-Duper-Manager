/* Serie A 2026-27 paketini oyuna aktarır ve team.json tekrarlarını temizler. */
/* Çalıştırma: node tools/serie-a-import.js */
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DATA_ROOT = path.join(ROOT, "veritabani");
const SRC = path.join(DATA_ROOT, "_serie-a-src", "serie-a-2026-27");
const DEST = path.join(DATA_ROOT, "serie-a-2026-27");
const OUT_DB = path.join(ROOT, "js", "database-serie-a.js");
const OUT_FX = path.join(ROOT, "js", "fikstur-data-serie-a.js");

if (!SRC.startsWith(DATA_ROOT + path.sep) || !DEST.startsWith(DATA_ROOT + path.sep)) {
  throw new Error("Geçersiz veri yolu: " + SRC + " / " + DEST);
}

function readJson(file) { return JSON.parse(fs.readFileSync(file, "utf8")); }
function writeJson(file, obj) { fs.writeFileSync(file, JSON.stringify(obj, null, 2) + "\n", "utf8"); }

function teamDirs(root) {
  const out = [];
  const teamsRoot = path.join(root, "teams");
  if (!fs.existsSync(teamsRoot)) return out;
  for (const name of fs.readdirSync(teamsRoot)) {
    const dir = path.join(teamsRoot, name);
    if (fs.statSync(dir).isDirectory()) out.push(dir);
  }
  return out;
}

function playerFolder(teamDir, player) {
  const playersDir = path.join(teamDir, "players");
  if (!fs.existsSync(playersDir)) return null;
  const folders = fs.readdirSync(playersDir);
  const exact = folders.find(function (f) { return f === String(player.id) + "-" + String(player.slug || ""); });
  if (exact) return path.join(playersDir, exact);
  const byId = folders.find(function (f) { return f === String(player.id) || f.indexOf(String(player.id) + "-") === 0; });
  return byId ? path.join(playersDir, byId) : null;
}

/* 1) Paketi oyun veri klasörüne kopyala (kaynak klasör daha sonra silinir). */
if (fs.existsSync(DEST)) fs.rmSync(DEST, { recursive: true, force: true });
fs.cpSync(SRC, DEST, { recursive: true });

/* 2) Bütün liglerde team.json içindeki tam oyuncu kopyalarını kaldır.
      Kanonik oyuncu kaydı players/<id>-<slug>/player.json olarak kalır. */
const leagues = ["trendyol-super-lig-2026-27", "tff-1-lig-2026-27", "serie-a-2026-27"];
let optimizedTeams = 0;
let skippedTeams = 0;
let beforeBytes = 0;
let afterBytes = 0;
let syncedPlayers = 0;
const problems = [];

for (const leagueName of leagues) {
  const leagueRoot = path.join(DATA_ROOT, leagueName);
  if (!fs.existsSync(leagueRoot)) continue;
  for (const teamDir of teamDirs(leagueRoot)) {
    const teamFile = path.join(teamDir, "team.json");
    if (!fs.existsSync(teamFile)) continue;
    beforeBytes += fs.statSync(teamFile).size;
    const team = readJson(teamFile);
    if (!Array.isArray(team.players) || !team.players.length) {
      afterBytes += fs.statSync(teamFile).size;
      skippedTeams++;
      continue;
    }
    /* Kanonik kayıt team.json'dur (oyun veritabanı buradan üretildi).
       Daha eski kalmış player.json varsa onu team.json ile eşitle; böylece
       tekrar kaldırılırken güncel OVR/stat bilgisi kaybolmaz. */
    for (const p of team.players) {
      let folder = playerFolder(teamDir, p);
      if (!folder) {
        folder = path.join(teamDir, "players", String(p.id) + "-" + String(p.slug || "player"));
        fs.mkdirSync(folder, { recursive: true });
      }
      const pf = path.join(folder, "player.json");
      const fromFile = fs.existsSync(pf) ? readJson(pf) : null;
      if (!fromFile || JSON.stringify(fromFile) !== JSON.stringify(p)) {
        const merged = Object.assign({}, fromFile || {}, p);
        writeJson(pf, merged);
        syncedPlayers++;
      }
    }
    const ids = team.players.map(function (p) { return p.id; });
    delete team.players;
    team.player_ids = ids;
    team.player_data_dir = "players";
    team.player_data_note = "Oyuncu detayları players/<id>-<slug>/player.json dosyalarında; burada yalnız ID indeksi tutulur.";
    writeJson(teamFile, team);
    afterBytes += fs.statSync(teamFile).size;
    optimizedTeams++;
  }
}

if (problems.length) {
  console.error("TEAM.JSON TEMİZLENEMEDİ:");
  problems.slice(0, 20).forEach(function (p) { console.error(" - " + p); });
  throw new Error(problems.length + " takımda veri eşleşmedi; işlem durduruldu.");
}

/* 3) Serie A lig tanımına lig logosunu işle. */
const leagueFile = path.join(DEST, "league.json");
const league = readJson(leagueFile);
league.logo = "logo.svg";
writeJson(leagueFile, league);

const CODE_BY_SLUG = {
  lazio: "LAZ", roma: "ROM", inter: "INT", como: "COM", milan: "MIL",
  frosinone: "FRO", juventus: "JUV", napoli: "NAP", bologna: "BGN",
  genoa: "GOA", cagliari: "CAG", atalanta: "ATA", torino: "TOR",
  monza: "MON", lecce: "LEC", fiorentina: "FIO", udinese: "UDI",
  sassuolo: "SAS", parma: "PAR", venezia: "VEN"
};

const STADIUM_BY_SLUG = {
  lazio: "Stadio Olimpico", roma: "Stadio Olimpico", inter: "San Siro",
  como: "Stadio Giuseppe Sinigaglia", milan: "San Siro", frosinone: "Stadio Benito Stirpe",
  juventus: "Allianz Stadium", napoli: "Stadio Diego Armando Maradona",
  bologna: "Stadio Renato Dall Ara", genoa: "Stadio Luigi Ferraris",
  cagliari: "Unipol Domus", atalanta: "Gewiss Stadium", torino: "Stadio Olimpico Grande Torino",
  monza: "U-Power Stadium", lecce: "Stadio Via del Mare", fiorentina: "Stadio Artemio Franchi",
  udinese: "Bluenergy Stadium", sassuolo: "Mapei Stadium", parma: "Stadio Ennio Tardini",
  venezia: "Stadio Pier Luigi Penzo"
};

const CAPACITY_BY_SLUG = {
  lazio: 70634, roma: 70634, inter: 75923, como: 13602, milan: 75923,
  frosinone: 16227, juventus: 41507, napoli: 54726, bologna: 38279,
  genoa: 36599, cagliari: 16416, atalanta: 24950, torino: 27958,
  monza: 18568, lecce: 31533, fiorentina: 43147, udinese: 25144,
  sassuolo: 21525, parma: 22359, venezia: 11150
};

const BUDGET_BY_SLUG = {
  inter: 90000000, juventus: 80000000, milan: 75000000, napoli: 70000000,
  roma: 55000000, lazio: 45000000, atalanta: 45000000, bologna: 30000000,
  fiorentina: 30000000, como: 30000000, torino: 20000000, genoa: 18000000,
  udinese: 18000000, sassuolo: 15000000, parma: 15000000, cagliari: 14000000,
  lecce: 13000000, venezia: 13000000, monza: 12000000, frosinone: 12000000
};

const COACH_BY_SLUG = {
  lazio: "Maurizio Sarri", roma: "Gian Piero Gasperini", inter: "Cristian Chivu",
  como: "Cesc Fabregas", milan: "Massimiliano Allegri", frosinone: "Eusebio Di Francesco",
  juventus: "Luciano Spalletti", napoli: "Antonio Conte", bologna: "Thiago Motta",
  genoa: "Daniele De Rossi", cagliari: "Fabio Pisacane", atalanta: "Raffaele Palladino",
  torino: "Marco Baroni", monza: "Alessandro Nesta", lecce: "Roberto D Aversa",
  fiorentina: "Paolo Vanoli", udinese: "Kosta Runjaic", sassuolo: "Fabio Grosso",
  parma: "Carlos Cuesta", venezia: "Alessio Dionisi"
};

function folderFor(teamDir) { return "teams/" + path.basename(teamDir); }

/* 4) Oyunun kullandığı SERIE_A_DATABASE dosyasını üret. */
const gameTeams = [];
for (const meta of league.teams) {
  const teamDir = path.join(DEST, meta.folder);
  const teamFile = path.join(teamDir, "team.json");
  if (!fs.existsSync(teamFile)) throw new Error("Takım dosyası yok: " + teamFile);
  const raw = readJson(teamFile);
  const t = {};
  for (const k of Object.keys(raw)) {
    if (k === "players" || k === "player_ids" || k === "player_data_dir" || k === "player_data_note") continue;
    t[k] = raw[k];
  }
  t.fotmob_id = raw.id;
  t.league = "Serie A";
  t.season = "2026-27";
  t.folder = folderFor(teamDir);
  t.code = CODE_BY_SLUG[meta.slug];
  t.coach = COACH_BY_SLUG[meta.slug] || "";
  t.stadium = STADIUM_BY_SLUG[meta.slug] || (meta.name + " Stadyumu");
  t.stadium_capacity = CAPACITY_BY_SLUG[meta.slug] || 0;
  t.budget = BUDGET_BY_SLUG[meta.slug] || 10000000;
  t.logo_file = "logo.png";
  if (!t.logo_url) t.logo_url = "";

  const ids = Array.isArray(raw.player_ids) ? raw.player_ids : [];
  t.players = ids.map(function (id) {
    const folder = playerFolder(teamDir, { id: id, slug: "" });
    if (!folder) throw new Error("Oyuncu klasörü yok: " + meta.name + " / " + id);
    const pf = path.join(folder, "player.json");
    if (!fs.existsSync(pf)) throw new Error("Oyuncu dosyası yok: " + pf);
    const p = readJson(pf);
    let photo = String(p.photo_path || "");
    if (photo && photo.indexOf("veritabani/") !== 0) photo = "veritabani/serie-a-2026-27/" + photo.replace(/^\/+/, "");
    if (photo.endsWith(".png") && fs.existsSync(path.join(ROOT, photo.replace(/\.png$/, ".webp")))) photo = photo.replace(/\.png$/, ".webp");
    p.photo_path = photo;
    if (p.photo_file) p.photo_file = p.photo_file.replace(/\.png$/, ".webp");
    p.source = "serie-a-2026-27";
    if (p.stats && p.stats.meta) delete p.stats.meta;
    return p;
  });
  if (t.players.length !== meta.squad_size) {
    throw new Error("Kadro sayısı uyuşmuyor: " + meta.name + " " + t.players.length + " / " + meta.squad_size);
  }
  t.squad_size = t.players.length;
  gameTeams.push(t);
}

const dbText = "/**\n * SERIE_A_DATABASE — Serie A 2026-27 (20 kulüp, " + gameTeams.reduce(function (s, t) { return s + t.players.length; }, 0) + " oyuncu)\n * Kaynak: veritabani/serie-a-2026-27/; oyuncu detayları player.json dosyalarında.\n */\n" +
  "var SERIE_A_DATABASE = " + JSON.stringify(gameTeams).replace(/<\//g, "<\\/") + ";\n";
fs.writeFileSync(OUT_DB, dbText, "utf8");

/* 5) Fikstür kodu → takım eşlemesi. */
const fxTeams = {};
gameTeams.forEach(function (t) {
  fxTeams[t.code] = { ad: t.name, game: t.id + "-" + t.slug, lig: "SA" };
});
const fxText = [
  "/* Serie A 2026-27 fikstür kodu ve lig tanımı — database-serie-a.js ile birlikte yüklenir. */",
  "(function () {",
  "  if (!window.FIKSTUR_DATA) return;",
  "  window.FIKSTUR_DATA.ligler = window.FIKSTUR_DATA.ligler || {};",
  "  window.FIKSTUR_DATA.ligler.SA = \"Serie A\";",
  "  window.FIKSTUR_DATA.serieA = { ad: \"Serie A\", sezon: \"2026-27\", logo: \"veritabani/serie-a-2026-27/logo.svg\" };",
  "  var teams = " + JSON.stringify(fxTeams) + ";",
  "  Object.keys(teams).forEach(function (code) { window.FIKSTUR_DATA.takimlar[code] = teams[code]; });",
  "})();",
  ""
].join("\n");
fs.writeFileSync(OUT_FX, fxText, "utf8");

const afterDb = fs.statSync(OUT_DB).size;
const afterFx = fs.statSync(OUT_FX).size;
console.log(JSON.stringify({
  copied: DEST,
  optimizedTeams: optimizedTeams,
  skippedTeams: skippedTeams,
  syncedPlayers: syncedPlayers,
  teamJsonBeforeMB: +(beforeBytes / 1048576).toFixed(2),
  teamJsonAfterMB: +(afterBytes / 1048576).toFixed(2),
  databaseMB: +(afterDb / 1048576).toFixed(2),
  fixtureBytes: afterFx,
  teams: gameTeams.length,
  players: gameTeams.reduce(function (s, t) { return s + t.players.length; }, 0)
}, null, 2));
