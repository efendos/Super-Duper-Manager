#!/usr/bin/env node
/**
 * generate-database.js
 * Reads team JSON files from veritabani/ and generates js/database.js
 * Run: node araclar/generate-database.js            → Süper Lig (varsayılan)
 *      node araclar/generate-database.js --lig 1    → TFF 1. Lig (database-1lig.js)
 */
const fs = require('fs');
const path = require('path');

const LIG = process.argv.includes('--lig') ? process.argv[process.argv.indexOf('--lig') + 1] || '1' : '0';
const ONE_LIG = LIG === '1';
const BASE = path.join(__dirname, '..', 'veritabani', ONE_LIG ? 'tff-1-lig-2026-27' : 'trendyol-super-lig-2026-27');
const leaguePath = path.join(BASE, 'league.json');
const outPath = path.join(__dirname, '..', 'js', ONE_LIG ? 'database-1lig.js' : 'database.js');
const varName = ONE_LIG ? 'TFF_1_LIG_DATABASE' : 'SUPER_LIG_DATABASE';

const league = JSON.parse(fs.readFileSync(leaguePath, 'utf8'));
const teams = [];

for (const t of league.teams) {
  const teamFile = path.join(BASE, t.folder, 'team.json');
  if (!fs.existsSync(teamFile)) {
    console.warn('SKIP (missing):', teamFile);
    continue;
  }
  const teamData = JSON.parse(fs.readFileSync(teamFile, 'utf8'));
  teams.push(teamData);
  console.log('OK:', t.name, '(' + (teamData.players || []).length + ' players)');
}

const output = 'var ' + varName + ' = ' + JSON.stringify(teams, null, 2) + ';\n';
fs.writeFileSync(outPath, output, 'utf8');
console.log('\nDone! Wrote ' + teams.length + ' teams to ' + outPath);
