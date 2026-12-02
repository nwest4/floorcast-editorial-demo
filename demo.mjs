import assert from 'node:assert/strict';
import { completeEdition } from './edition.mjs';
const now = Date.parse('2026-01-02T12:00:00Z');
const feed = {collectedAt: new Date(now).toISOString(), capped: true, launches: [{launchedAt: new Date(now).toISOString()}]};
const edition = completeEdition([], {collectedAt: feed.collectedAt, marketCapUsd: 10000, floorMarketCapUsd: 2500, holders: 12}, feed, now);
assert.equal(edition.length, 2);
assert.match(edition[0].narration, /sample count/);
assert.equal(completeEdition([], null, null, now)[0].kind, 'service');
console.log(JSON.stringify(edition, null, 2));
