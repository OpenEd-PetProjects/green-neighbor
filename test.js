'use strict';
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const rows = readFileSync('plants.md', 'utf8').split('\n').filter(line => line.startsWith('| ') && line.includes('(*'));
assert.ok(rows.length >= 5 && rows.length <= 8);
for (const row of rows) {
  const cells = row.split('|').slice(1, -1).map(cell => cell.trim());
  assert.equal(cells.length, 5);
  assert.ok(cells.every(Boolean));
  assert.match(cells[3], /^(Нетоксично|Токсично) \[ASPCA\]\(https:\/\/www\.aspca\.org\//);
  assert.match(cells[4], /https:\/\/plants\.ces\.ncsu\.edu\//);
}
console.log(`Проверено растений: ${rows.length}`);
