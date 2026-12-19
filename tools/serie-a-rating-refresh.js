/* Serie A 2026-27 OVR kalibrasyonu — database-serie-a.js + player.json + takım özetleri.
   Kullanım: node tools/serie-a-rating-refresh.js [--write]
   Kural: görünen OVR (calculateOVRL) en az kayıtlı ovr hedefi olacak şekilde stats yükseltilir.
   Oyuncu bazlı özel hedefler OVERRIDES içinde; tekrar çalıştırma hedefleri düşürmez. */
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const DB_FILE = path.join(ROOT, "js", "database-serie-a.js");
const SA_DIR = path.join(ROOT, "veritabani", "serie-a-2026-27");
const WRITE = process.argv.includes("--write");

const OVERRIDES = {
  "Kenan Yıldız": 82,
  "Randal Kolo Muani": 79
};

const ovrCode = fs.readFileSync(path.join(ROOT, "js", "ovrl.js"), "utf8");
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(ovrCode, ctx);

function calc(p) {
  delete p._ovrK;
  delete p._ovrM;
  return ctx.calculateOVRL(p);
}

const CHAR = { agresiflik: 1, liderlik: 1, cesaret: 1 };
function statRefs(p) {
  const out = [];
  ["teknik", "fiziksel", "mental"].forEach(function (g) {
    const obj = p.stats && p.stats[g];
    if (!obj) return;
    Object.keys(obj).forEach(function (k) {
      if (!CHAR[k] && typeof obj[k] === "number") out.push([g, k]);
    });
  });
  return out;
}

function calibrate(p, target) {
  const before = calc(p);
  if (before >= target) {
    p.ovr = before;
    p.potential = Math.max(p.potential || before, before);
    return { before: before, after: before, changed: false };
  }
  const base = JSON.parse(JSON.stringify(p.stats));
  const refs = statRefs(p);
  for (let d = 1; d <= 40; d++) {
    for (let i = 0; i < refs.length; i++) {
      const g = refs[i][0], k = refs[i][1];
      p.stats[g][k] = Math.min(99, base[g][k] + d);
    }
    const after = calc(p);
    if (after >= target) {
      p.ovr = after;
      p.potential = Math.max(p.potential || after, after);
      return { before: before, after: after, changed: true };
    }
  }
  p.ovr = calc(p);
  p.potential = Math.max(p.potential || p.ovr, p.ovr);
  return { before: before, after: p.ovr, changed: true };
}

const source = fs.readFileSync(DB_FILE, "utf8");
const marker = "var SERIE_A_DATABASE = ";
const mAt = source.indexOf(marker);
const arrStart = source.indexOf("[", mAt);
const arrEnd = source.lastIndexOf("]");
if (mAt < 0 || arrStart < 0 || arrEnd < arrStart) throw new Error("database-serie-a.js biçimi beklenmedik.");
const header = source.slice(0, mAt + marker.length);
const db = JSON.parse(source.slice(arrStart, arrEnd + 1));

const report = { teams: 0, players: 0, boosted: 0, targets: [], changedPlayers: [] };
for (const team of db) {
  report.teams++;
  for (const p of team.players) {
    report.players++;
    const before = calc(p);
    const target = Object.prototype.hasOwnProperty.call(OVERRIDES, p.name)
      ? OVERRIDES[p.name]
      : Math.max(Number(p.ovr) || 0, before);
    const r = calibrate(p, target);
    if (r.changed) {
      report.boosted++;
      report.changedPlayers.push({ team: team.name, name: p.name, before: r.before, after: r.after, target: target });
    }
  }
  const players = team.players;
  if (team.ovr_summary) {
    const avg = players.reduce((n, p) => n + (p.ovr || 0), 0) / Math.max(1, players.length);
    team.ovr_summary.average = Math.round(avg * 10) / 10;
    team.ovr_summary.top_players = players.slice().sort((a, b) => b.ovr - a.ovr).slice(0, 5).map(p => ({
      name: p.name,
      ovr: p.ovr,
      position: p.position_detail || p.position || ""
    }));
  }
  if (team.potential_summary) {
    const potAvg = players.reduce((n, p) => n + (p.potential || 0), 0) / Math.max(1, players.length);
    team.potential_summary.average = Math.round(potAvg * 10) / 10;
    team.potential_summary.top_growth = players.map(p => ({
      name: p.name,
      ovr: p.ovr,
      potential: p.potential,
      growth: Math.max(0, (p.potential || 0) - (p.ovr || 0))
    })).filter(p => p.growth > 0).sort((a, b) => b.growth - a.growth || b.potential - a.potential).slice(0, 5);
  }
}

if (WRITE) {
  fs.writeFileSync(DB_FILE, header + JSON.stringify(db) + ";\n", "utf8");

  const leagueFile = path.join(SA_DIR, "league.json");
  const league = JSON.parse(fs.readFileSync(leagueFile, "utf8"));
  const byId = new Map(db.map(t => [String(t.id), t]));
  league.teams.forEach(lt => {
    const t = byId.get(String(lt.id));
    if (!t) return;
    const avg = t.players.reduce((n, p) => n + (p.ovr || 0), 0) / Math.max(1, t.players.length);
    const pot = t.players.reduce((n, p) => n + (p.potential || 0), 0) / Math.max(1, t.players.length);
    lt.ovr_average = Math.round(avg * 10) / 10;
    lt.potential_average = Math.round(pot * 10) / 10;
  });
  fs.writeFileSync(leagueFile, JSON.stringify(league, null, 2) + "\n", "utf8");

  let playerFiles = 0, missingPlayers = [];
  for (const team of db) {
    const teamDir = path.join(SA_DIR, team.folder || "");
    const teamFile = path.join(teamDir, "team.json");
    if (fs.existsSync(teamFile)) {
      const tj = JSON.parse(fs.readFileSync(teamFile, "utf8"));
      if (team.ovr_summary) tj.ovr_summary = team.ovr_summary;
      if (team.potential_summary) tj.potential_summary = team.potential_summary;
      fs.writeFileSync(teamFile, JSON.stringify(tj, null, 2) + "\n", "utf8");
    }
    const playersDir = path.join(teamDir, "players");
    for (const p of team.players) {
      let relDir = p.photo_file ? path.dirname(p.photo_file) : "";
      if (!relDir && fs.existsSync(playersDir)) {
        const match = fs.readdirSync(playersDir).find(d => d.startsWith(String(p.id) + "-"));
        if (match) relDir = path.join("players", match);
      }
      if (!relDir) { missingPlayers.push(team.name + "/" + p.name); continue; }
      const pf = path.join(teamDir, relDir, "player.json");
      if (!fs.existsSync(pf)) { missingPlayers.push(team.name + "/" + p.name); continue; }
      const pj = JSON.parse(fs.readFileSync(pf, "utf8"));
      pj.stats = p.stats;
      pj.ovr = p.ovr;
      pj.potential = p.potential;
      fs.writeFileSync(pf, JSON.stringify(pj, null, 2) + "\n", "utf8");
      playerFiles++;
    }
  }
  report.playerFiles = playerFiles;
  report.missingPlayers = missingPlayers;
}

const boostList = report.changedPlayers.slice().sort((a, b) => (b.after - b.before) - (a.after - a.before));
console.log(JSON.stringify({
  write: WRITE,
  teams: report.teams,
  players: report.players,
  boosted: report.boosted,
  average: Math.round((db.reduce((n, t) => n + t.players.reduce((m, p) => m + p.ovr, 0), 0) / report.players) * 100) / 100,
  top: db.flatMap(t => t.players.map(p => ({ name: p.name, team: t.name, ovr: p.ovr, potential: p.potential }))).sort((a, b) => b.ovr - a.ovr).slice(0, 12),
  examples: db.flatMap(t => t.players.map(p => ({ name: p.name, team: t.name, ovr: p.ovr, potential: p.potential }))).filter(p => OVERRIDES[p.name] != null),
  biggestBoosts: boostList.slice(0, 12),
  playerFiles: report.playerFiles,
  missingPlayers: report.missingPlayers ? report.missingPlayers.slice(0, 10) : []
}, null, 2));