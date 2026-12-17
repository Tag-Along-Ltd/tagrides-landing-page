// Proves the site-facts check fails when production moves ahead of the site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readFileSync } from 'node:fs';

const run = promisify(execFile);
const registry = JSON.parse(readFileSync(new URL('../src/data/site-facts.json', import.meta.url)));

async function production() {
  const res = await fetch(registry.api);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const body = await res.json();
  return body.data ?? body;
}

async function check(payload) {
  const server = createServer((_, res) => {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify(payload));
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/v1/regions/ng-lagos`;
  try {
    await run(process.execPath, ['scripts/check-site-facts.mjs'], {
      env: { ...process.env, SITE_FACTS_API: url, BACKEND_DIR: '/nonexistent' },
    });
    return { ok: true, out: '' };
  } catch (err) {
    return { ok: false, out: err.stdout };
  } finally {
    server.close();
  }
}

test('site facts follow production', async (t) => {
  let live;
  try {
    live = await production();
  } catch (err) {
    t.skip(`production API unavailable: ${err.message}`);
    return;
  }

  const same = await check(live);
  assert.equal(same.ok, true, same.out);

  const fare = structuredClone(live);
  fare.pricing.base_fare = 35000;
  const moved = await check(fare);
  assert.equal(moved.ok, false);
  assert.match(moved.out, /base-fare: production value is ₦350 but src\/components\/sections\/PricingPhilosophy\.jsx/);

  const paused = structuredClone(live);
  paused.wallet.payouts_enabled = false;
  const off = await check(paused);
  assert.equal(off.ok, false);
  assert.match(off.out, /payouts-enabled: production has false/);
});
