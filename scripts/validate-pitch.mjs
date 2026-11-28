import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const pitch = JSON.parse(await readFile('src/data/pitch.json', 'utf8'));
const text = JSON.stringify(pitch);

for (const term of ['danfo', 'keke', 'okada', 'kabu-kabu']) {
  assert.ok(!new RegExp(`\\b${term}s?\\b`, 'i').test(text), `Use plain English in pitch: ${term}`);
}

for (const phrase of [
  'Driver and rider see the fee up front',
  'share the route, share the fare',
  'Three taps. One ride. Real savings.',
  'No detours',
  'Match by track record',
  'Live-location sharing with trusted contacts is being tested',
]) {
  assert.ok(!text.includes(phrase), `Unsupported pitch claim returned: ${phrase}`);
}

assert.match(pitch.cover.subtitle, /journeys drivers already make/);
assert.match(pitch.cover.subtitle, /backup options until boarding/);
assert.match(pitch.cover.subtitle, /verified drivers/);
assert.match(pitch.competitive.title, /different part of the journey/);
assert.match(pitch.competitive.subtitle, /parallel accepted options/);
assert.equal(pitch.competitive.alternatives.length, 4);
assert.ok(pitch.competitive.alternatives.every((item) => item.href.startsWith('https://')));
assert.equal(pitch.market.evidence.length, 3);
assert.ok(pitch.market.evidence.every((item) => item.href.startsWith('https://')));
assert.equal(pitch.market.entry.href, '/research/corridor-method');
assert.match(pitch.market.subtitle, /not claiming an invented global market size/);
assert.match(pitch.model.subtitle, /completed, settled rides/);
assert.match(pitch.model.streams[0].detail, /settled at drop-off/);
assert.match(pitch.model.streams[0].detail, /riders see their own gross fare/);
assert.match(pitch.modes.subtitle, /Direct option is planned for a later release/);
assert.match(pitch.gtm.lanes[2].tactics[0], /^Planned scheduled /);
assert.match(pitch.pricingFair.subtitle, /not current quotes or promised savings/);
assert.ok(
  pitch.safety.signals.every((signal) => /· (in the app|pilot requirement)$/.test(signal.title)),
  'Every safety capability must distinguish current functionality from a pilot requirement',
);
assert.equal(pitch.audiences.investor.sections[0], 'cover');
assert.ok(pitch.audiences.investor.sections.includes('competitive'));
assert.ok(pitch.audiences.judge.sections.includes('impact'));
assert.deepEqual(pitch.audiences.customer.sections, [
  'cover',
  'problemPersonal',
  'howItWorks',
  'modes',
  'safety',
  'pricingFair',
  'appCTA',
]);

for (const [section, field] of [
  [pitch.lagosCost, 'sourceHref'],
  [pitch.lagosCost, 'analysisHref'],
  [pitch.product, 'sourceHref'],
  [pitch.model, 'sourceHref'],
  [pitch.financials, 'sourceHref'],
  [pitch.pricingFair, 'sourceHref'],
  [pitch.problem, 'sourceHref'],
]) {
  assert.ok(section[field]?.match(/^(\/|https:\/\/)/), `Missing inline evidence link: ${field}`);
}

console.log('PASS pitch positioning, Along/Direct separation, settlement and capability claims');
