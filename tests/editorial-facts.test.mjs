import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { archiveDramas } from '../src/data/archive-dramas.js';
import { formatArchiveRange } from '../src/features/archive/archive-format.js';
import { mergeCalendarData } from '../src/features/archive/calendar-data.js';
const read = async path => JSON.parse(await readFile(new URL(path, import.meta.url), 'utf8'));
const column = await read('../src/data/column-data.json');
const plain = xml => xml.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');

test('Affair roles match CHANGE2561 credits and cannot reuse Harmony Secret roles', async () => {
  // https://www.change2561.com/news/title/535
  const text = plain(column.collections.find(c => c.slug === 'affair').summaryXml);
  assert.match(text, /Lookmhee）饰演 Wanwiwa（Wan）/);
  assert.match(text, /Sonya）饰演 Siangphleng（Pleng）/);
  assert.doesNotMatch(text, /饰演 (Ai|Maple|May)/);
  for (const lang of ['en', 'th']) {
    const dictionary = await read(`../src/i18n/${lang}-ui.json`);
    assert.ok(dictionary['（Lookmhee）饰演 Wanwiwa（Wan）']);
    assert.ok(dictionary['（Sonya）饰演 Siangphleng（Pleng）']);
  }
});

test('REPO premiere dates and regular episode counts agree with the shared archive', () => {
  const aliases = { 'rival-lover': 'enemies-with-benefits', 'designing-love': 'love-design' };
  for (const collection of column.collections.filter(c => !c.hidden)) {
    const drama = archiveDramas.find(d => d.id === (aliases[collection.slug] || collection.slug));
    assert.ok(drama, collection.slug);
    const text = plain(collection.summaryXml);
    const date = text.match(/首播(?:日期|时间)\s*[：:]\s*(\d{4})年(\d+)月(\d+)日/);
    assert.ok(date, collection.slug);
    assert.equal(`${date[1]}-${date[2].padStart(2, '0')}-${date[3].padStart(2, '0')}`, drama.startDate);
    const episodes = text.match(/(?:全|正篇)(\d+)集|集数\s*：(\d+)集/);
    if (episodes) assert.equal(Number(episodes[1] || episodes[2]), drama.episodes, collection.slug);
  }
});

test('reviewed counts and postponed finales stay aligned with published evidence', () => {
  // KONEONEDEE final EP5; WeTV Like A Palette 8 EPs;
  // NineStar June 29 finale report; ThaiTicketMajor SOUL MATE final screening.
  const byId = Object.fromEntries(archiveDramas.map(d => [d.id,d]));
  assert.equal(byId['lucky-my-love'].episodes, 5);
  assert.equal(byId['like-a-palette'].episodes, 8);
  assert.equal(byId['blank-season-2'].endDate, '2024-06-29');
  assert.equal(byId.mate.endDate, '2025-02-18');
});

test('unresolved finale dates stay hidden while confirmed earlier episodes remain visible', async () => {
  const drama = archiveDramas.find(work => work.id === 'queendom');
  assert.equal(drama.endDate, null);
  assert.equal(formatArchiveRange(drama), '播出日期口径待核实');
  const history = await read('../src/data/archive-history.json');
  const events = mergeCalendarData(history, { series: [], events: [] }).events.filter(event => event.seriesId === drama.id);
  assert.equal(events.at(-1).needsReview, true);
  assert.equal(events[0].needsReview, false);
});

test('Frozen Valentine uses the WeTV release including its premiere, double episode and finale', async () => {
  const drama = archiveDramas.find(work => work.id === 'frozen-valentine');
  assert.equal(formatArchiveRange(drama), '2026.02.12 — 2026.04.09');
  const history = await read('../src/data/archive-history.json');
  const schedule = await read('../src/data/archive-schedule.json');
  const episodes = mergeCalendarData(history, schedule).events.filter(event => event.seriesId === drama.id && !event.needsReview);
  assert.deepEqual(episodes.map(event => event.episode), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(episodes[0].date, drama.startDate);
  assert.equal(episodes.at(-1).date, drama.endDate);
  assert.deepEqual(episodes.filter(event => event.date === '2026-03-26').map(event => event.episode), [7, 8]);
});
