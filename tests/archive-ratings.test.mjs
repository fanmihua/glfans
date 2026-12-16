import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRatingWindows } from '../scripts/build-calendar-subscription.mjs';

test('archive rating windows use only verified premieres and wait out date-only Bangkok broadcasts', () => {
  const startDate = '2026-12-31';
  const archives = ['exact', 'day', 'later', 'conflict', 'missing', 'unverified'].map(id => ({ id, startDate }));
  archives.at(-1).factReview = { fields: ['startDate'] };
  const air = (seriesId, unit = 'ep:1') => ({ seriesId, id: seriesId + ':' + unit, date: startDate });
  const airsAt = '2026-12-31T15:00:00.000Z';
  const events = [
    { ...air('exact'), airsAt }, air('day', 'part:1'), air('later', 'ep:2'),
    { ...air('conflict'), date: '2027-01-01' }, air('unverified'), air('calendar-only'),
  ];
  assert.deepEqual(buildRatingWindows({ events }, archives), { version: 1, openings: {
    exact: airsAt, day: '2026-12-31T17:00:00.000Z', later: null, conflict: null, missing: null, unverified: null,
  } });
});
