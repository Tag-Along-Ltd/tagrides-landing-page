#!/usr/bin/env node
// Compares what the website says with what production does.
//
// Sources, in order of authority:
//   1. live production: GET <api> (the same region config the app reads);
//   2. the backend repo's region/country yaml, when it is beside this repo
//      (BACKEND_DIR, or ../tagrides-backend) — covers values the API doesn't
//      serve (referrals) and shows changes committed but not yet deployed.
//
// For each fact in src/data/site-facts.json it checks that production still
// has the value the site states, and that every listed file still states it.
// A failure means production and the website disagree: fix the files listed,
// or update the fact, in the same change. See docs/SITE_FACTS.md.
//
// Usage: node scripts/check-site-facts.mjs [--offline] [--strict] [--json]
//   --offline  skip the live API (backend yaml only)
//   --strict   facts that no source could verify are errors, not warnings
//   --json     machine-readable report on stdout

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = new Set(process.argv.slice(2));
const registry = JSON.parse(readFileSync(path.join(root, 'src/data/site-facts.json'), 'utf8'));

const errors = [];
const warnings = [];
const notes = [];

function dig(obj, dotted) {
  return dotted.split('.').reduce((v, k) => (v == null ? undefined : v[k]), obj);
}

async function loadApi() {
  if (args.has('--offline')) return null;
  const url = process.env.SITE_FACTS_API || registry.api;
  try {
    const res = await fetch(url, { headers: { accept: 'application/json' } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const body = await res.json();
    return body?.data ?? body;
  } catch (err) {
    warnings.push(`live API unavailable (${url}): ${err.message}`);
    return null;
  }
}

async function loadBackend() {
  const candidates = [
    process.env.BACKEND_DIR,
    path.join(root, '..', 'tagrides-backend'),
  ].filter(Boolean);
  const dir = candidates.find((d) => existsSync(path.join(d, registry.backendRegion)));
  if (!dir) return null;
  let yaml;
  try {
    yaml = await import('js-yaml');
  } catch {
    warnings.push('js-yaml not installed; backend yaml not read');
    return null;
  }
  const read = (rel) => yaml.load(readFileSync(path.join(dir, rel), 'utf8'));
  return { dir, region: read(registry.backendRegion), country: read(registry.backendCountry) };
}

function backendValue(backend, ref) {
  if (!backend || !ref) return undefined;
  const [doc, key] = ref.split(':');
  let v = dig(backend[doc], key);
  if (key === 'payment.payouts.recipient_cooling_duration' && typeof v === 'string') {
    const m = v.match(/^(\d+)h$/);
    v = m ? Number(m[1]) : v;
  }
  if (key === 'vehicles' && Array.isArray(v)) v = v.map((x) => ({ id: x.id, seats: x.seats }));
  return v;
}

function apiValue(api, ref) {
  if (!api || !ref) return undefined;
  let v = dig(api, ref);
  if (ref === 'vehicles' && Array.isArray(v)) v = v.map((x) => ({ id: x.id, seats: x.seats }));
  return v;
}

const naira = (minor) => `₦${(Number(minor) / 100).toLocaleString('en-NG', { maximumFractionDigits: 2 })}`;

// Each format returns the strings any one of which proves the file states the value.
const formats = {
  naira: (v) => [naira(v)],
  percent: (v) => [`${v}%`],
  'bps-percent': (v) => [`${Number(v) / 100}%`],
  weekday: (v) => [String(v).charAt(0).toUpperCase() + String(v).slice(1).toLowerCase()],
  text: (v) => [String(v)],
  'count-payouts': (v) => {
    const words = ['zero', 'one', 'two', 'three', 'four', 'five'];
    return [`${v} payouts`, `${words[v] ?? v} payouts`];
  },
  hours: (v) => [`${v} hours`, `${v}-hour`, `${v}h`, `${v} hrs`],
  e164: (v) => {
    const s = String(v);
    const local = s.startsWith('234') ? s.slice(3) : s;
    return [s, `+234 ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`];
  },
};

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sortedZones = (v) => (Array.isArray(v) ? [...v].sort() : v);

function show(v) {
  return typeof v === 'string' ? v : JSON.stringify(v);
}

function fileText(rel) {
  const abs = path.join(root, rel);
  return existsSync(abs) ? readFileSync(abs, 'utf8') : null;
}

function checkFact(fact, api, backend) {
  const live = apiValue(api, fact.api);
  const repo = backendValue(backend, fact.backend);
  if (live !== undefined && repo !== undefined && !same(sortedZones(live), sortedZones(repo))) {
    notes.push(`${fact.id}: backend repo has ${show(repo)} but production serves ${show(live)} (committed, not deployed?)`);
  }
  const truth = live !== undefined ? live : repo;
  const source = live !== undefined ? 'production' : 'backend repo';
  if (truth === undefined) {
    (args.has('--strict') ? errors : warnings).push(`${fact.id}: no source could verify "${fact.statement}"`);
  }

  if (truth !== undefined) {
    if ('expect' in fact && !same(sortedZones(truth), sortedZones(fact.expect))) {
      errors.push(
        `${fact.id}: ${source} has ${show(truth)}, the site says "${fact.statement}" (expects ${show(fact.expect)}). Update: ${fact.locations.join(', ')}`,
      );
    }
    if (fact.expectVehicles) {
      const got = Object.fromEntries((truth || []).map((x) => [x.id, x.seats]));
      if (!same(Object.keys(got).sort(), Object.keys(fact.expectVehicles).sort()) ||
          Object.entries(fact.expectVehicles).some(([id, seats]) => got[id] !== seats)) {
        errors.push(`${fact.id}: ${source} has vehicles ${show(got)}, the site says "${fact.statement}". Update: ${fact.locations.join(', ')}`);
      }
    }
  }

  const needles = fact.format && truth !== undefined ? formats[fact.format](truth) : null;
  for (const loc of fact.locations) {
    const [rel, literal] = loc.split('#');
    const text = fileText(rel);
    if (text == null) {
      errors.push(`${fact.id}: location missing: ${rel}`);
      continue;
    }
    if (literal) {
      if (!text.includes(literal)) errors.push(`${fact.id}: "${literal}" no longer in ${rel}`);
    } else if (needles && !needles.some((n) => text.includes(n))) {
      errors.push(`${fact.id}: ${source} value is ${needles[0]} but ${rel} doesn't say it ("${fact.statement}")`);
    }
  }
  return { id: fact.id, production: live, backend: repo };
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(jsx?|mjs|json|md)$/.test(name)) out.push(p);
  }
  return out;
}

function checkBanned() {
  const { phrases, paths, ignorePaths = [], allowLinePrefix = [] } = registry.banned;
  const ignored = (rel) => ignorePaths.some((p) => rel === p || rel.startsWith(`${p}/`));
  for (const base of paths) {
    for (const abs of walk(path.join(root, base))) {
      const rel = path.relative(root, abs);
      if (ignored(rel)) continue;
      readFileSync(abs, 'utf8').split('\n').forEach((line, i) => {
        if (allowLinePrefix.some((p) => line.includes(p))) return;
        for (const phrase of phrases) {
          if (line.toLowerCase().includes(phrase.toLowerCase())) {
            errors.push(`stale claim "${phrase}" at ${rel}:${i + 1}`);
          }
        }
      });
    }
  }
}

const [api, backend] = await Promise.all([loadApi(), loadBackend()]);
const report = registry.facts.map((f) => checkFact(f, api, backend));
checkBanned();

if (args.has('--json')) {
  console.log(JSON.stringify({ errors, warnings, notes, facts: report }, null, 2));
} else {
  for (const n of notes) console.log(`NOTE  ${n}`);
  for (const w of warnings) console.log(`WARN  ${w}`);
  for (const e of errors) console.log(`FAIL  ${e}`);
  console.log(
    `site facts: ${registry.facts.length} facts, sources: ${api ? 'production API' : 'no API'}${backend ? ' + backend repo' : ''}; ${errors.length} failing, ${warnings.length} warnings`,
  );
}
process.exit(errors.length ? 1 : 0);
