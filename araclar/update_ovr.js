var fs = require('fs');
var path = require('path');

var base = path.join(__dirname, '..', 'veritabani', 'trendyol-super-lig-2026-27', 'teams');
var code = fs.readFileSync(path.join(__dirname, '..', 'js', 'ovrl.js'), 'utf8');
eval(code);

var count = 0;
var total = 0;
var byPos = {};

function recalc(pl) {
  if (!pl) return;
  var oldOvr = typeof pl.ovr === 'number' ? pl.ovr : null;
  delete pl._ovrK;
  delete pl._ovrM;
  var nv = calculateOVRL(pl);
  pl.ovr = nv;
  delete pl._ovrK;
  delete pl._ovrM;
  total++;
  var pos = getPositionKey(pl);
  byPos[pos] = byPos[pos] || { n: 0, sum: 0, changed: 0 };
  byPos[pos].n++;
  byPos[pos].sum += (nv - (oldOvr == null ? nv : oldOvr));
  if (oldOvr == null || nv !== oldOvr) {
    count++;
    byPos[pos].changed++;
    if (count <= 25) console.log('UPDATED: ' + pl.name + ' (' + pos + ') ' + oldOvr + ' -> ' + nv);
  }
}

function walk(dir) {
  var items = fs.readdirSync(dir);
  for (var i = 0; i < items.length; i++) {
    var full = path.join(dir, items[i]);
    var st = fs.statSync(full);
    if (st.isDirectory()) {
      walk(full);
    } else if (items[i] === 'player.json') {
      var raw = fs.readFileSync(full, 'utf8');
      var pl = JSON.parse(raw);
      recalc(pl);
      fs.writeFileSync(full, JSON.stringify(pl, null, 2), 'utf8');
    }
  }
}

walk(base);

function walkTeams(dir) {
  var items = fs.readdirSync(dir);
  for (var i = 0; i < items.length; i++) {
    var full = path.join(dir, items[i]);
    var st = fs.statSync(full);
    if (!st.isDirectory()) continue;
    var teamFile = path.join(full, 'team.json');
    if (fs.existsSync(teamFile)) {
      var team = JSON.parse(fs.readFileSync(teamFile, 'utf8'));
      (team.players || []).forEach(recalc);
      fs.writeFileSync(teamFile, JSON.stringify(team, null, 2), 'utf8');
    } else {
      walkTeams(full);
    }
  }
}

walkTeams(base);

console.log('\nToplam: ' + total + ' oyuncu, ' + count + ' guncellendi.');
Object.keys(byPos).sort().forEach(function (k) {
  var v = byPos[k];
  console.log(k + ': n=' + v.n + ' ort.delta=' + (v.sum / v.n).toFixed(2) + ' degisen=' + v.changed);
});
