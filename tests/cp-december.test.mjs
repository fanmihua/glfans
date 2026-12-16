import test from 'node:test';
import assert from 'node:assert/strict';
import { cpProfiles, findCp } from '../src/features/cp/cp-data.js';
import { filterCps } from '../src/features/cp/cp-names.js';
import { profileForMember } from '../src/features/cp/member-profiles.js';
import { personalMilestones, timelineForCp } from '../src/features/cp/cp-timeline.js';
import { statusForCp } from '../src/features/cp/cp-status.js';
import { archiveSearchResults } from '../src/features/archive/archive-search.js';
import { archiveDramas } from '../src/data/archive-dramas.js';

test('December profiles share the correct actor across pairings and preserve namesakes', () => {
  const actor = (id, index) => profileForMember(findCp(id).members[index]);
  assert.deepEqual(actor('meenalin', 0), actor('aoommeena', 1));
  assert.deepEqual(actor('zaraarhoung', 1), actor('arhoungpamp', 0));
  assert.notEqual(actor('nychachacha', 0).instagram, actor('nychaprim', 0).instagram);
  assert.equal(actor('zaraarhoung', 0).instagram, null);
  assert.equal(actor('paifay', 1).birthday, null);
  const archive = new Map(archiveDramas.map(item => [item.id, item]));
  for (const [query, id] of [['paifay', 'paifay'], ['MeenaLin', 'meenalin'], ['NychaChacha', 'nychachacha'], ['Lucky One', 'zaraarhoung']]) {
    assert.ok(filterCps(cpProfiles, query, archive).some(cp => cp.id === id));
  }
});

test('December character credits are separate from pending projects and personal appearances', () => {
  assert.deepEqual(findCp('yoghurtpang').works.find(work => work.id === 'oxytoxin').roles, ['Chelsea', 'Meimei']);
  assert.equal(findCp('faygene').upcoming.find(work => work.id === 'love-trap').relationship, 'supporting');
  for (const [cp, work] of [['pahnfond', 'wish-upon-a-star'], ['noonpraewa', 'hidden-heart'], ['zaraarhoung', 'lucky-one']]) {
    const item = timelineForCp(findCp(cp)).find(item => item.workId === work);
    assert.equal(item.date, null);
    assert.equal(item.kind, 'pendingWork');
  }
  for (const [cp, title, lane] of [['myyuchanya','Love Sea',1], ['spritepiano','Beneath the Moon’s Shadow',0],
    ['nattpitcha','My Sugar Lady',1], ['tinanana','Club Friday · ความดีชนะใจ',1]]) {
    const item = personalMilestones[cp].find(item => item.title === title);
    assert.equal(item.lane, lane);
    assert.equal(item.kind, 'personalWork');
    assert.ok(!findCp(cp).works.some(work => work.title === title));
  }
  assert.ok(!findCp('engfacharlotte').works.some(work => work.id === 'under-her-rules'));
  assert.ok(!findCp('oombam').upcoming.some(work => work.id === 'fake-love'));
  assert.equal(statusForCp('meenalin').status, 'unverified');
});

test('search accepts names used in reader feedback without replacing the archive titles', () => {
  for (const [query, id] of [['景米','cp-viewmim'], ['帕风','cp-pahnfond'], ['NychaChacha','cp-nychachacha'],
    ['氧毒素','drama-oxytoxin'], ['铁锈味雨滴','drama-petrichor'], ['心动撞上冰山','drama-frozen-valentine']]) {
    assert.ok(archiveSearchResults(query, archiveDramas, cpProfiles).some(result => result.id === id), query);
  }
});
