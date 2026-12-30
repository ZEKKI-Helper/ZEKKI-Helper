// node tests/holidays.cjs — 祝日・年末年始・深夜の休日ダイヤ判定（通信なし）
const assert = require('node:assert/strict');
const { LastTrainSearch } = require('../js/odpt.js');
const first = (y, m, d, h = 12) =>
  LastTrainSearch.calendarsFor(LastTrainSearch.operatingDay(new Date(y, m - 1, d, h)))[0].split(':').pop();

for (const [m, d] of [
  [1, 1], [1, 2], [1, 3], [1, 11], [2, 11], [2, 23], [3, 21], [3, 22], [4, 29], [5, 3], [5, 4], [5, 5],
  [7, 19], [8, 11], [9, 20], [9, 23], [10, 11], [11, 3], [11, 23], [12, 31],
]) assert.equal(first(2027, m, d), 'Holiday', `2027-${m}-${d}`);

assert.equal(first(2027, 1, 12), 'Weekday');
assert.equal(first(2027, 1, 23), 'Saturday');
assert.equal(first(2027, 1, 24), 'Holiday');
// 4時より前は前日の運行日として扱う
assert.equal(first(2027, 1, 12, 1), 'Holiday');
assert.equal(first(2027, 2, 11, 1), 'Weekday');
console.log('PASS: 2027 holidays, year-end, weekday/weekend, after-midnight operating day');
