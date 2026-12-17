# Site facts: keeping the website in step with production

The website states business facts (fares, the platform fee, payout terms,
vehicles, pilot areas, support line, referral amounts). Production defines
them. `src/data/site-facts.json` maps each claim to its production source and
to the files where the site states it, and `npm run test:facts` checks both.

## What the check does

For every fact:

1. Reads the value from live production, `GET https://api.tagrider.com/v1/regions/ng-lagos`
   (the same config the app reads). Values production doesn't serve (referral
   amounts and the referral switch) come from the backend repo's
   `regions/ng/cities/lagos/region.yaml` / `regions/ng/country.yaml` when the
   backend checkout is beside this repo (`../tagrides-backend` or `BACKEND_DIR`).
2. Formats it the way the site writes it (₦2,000, 15%, Monday, 48 hours…) and
   checks that every listed file still says it. Locations written `file#text`
   must contain that exact text instead (for yes/no facts).
3. For facts with `expect`, checks production still has that value (payouts
   enabled, pilot areas, cars and kekes only).
4. Scans the site for banned stale phrases ("private MVP", "payouts are
   disabled", "per invite"…). Sentences beginning "When this was written" are
   historical and allowed.

Output lines:

- `FAIL` — production and the website disagree. The message names the fact,
  the production value and the file to update.
- `NOTE` — the backend repo differs from production: a change is committed but
  not yet deployed. The website should follow production, so expect a `FAIL`
  once it deploys.
- `WARN` — a source was unavailable (offline, or the backend repo is absent).

## When it runs

- Before every site release (README "Verify before release").
- Daily at 08:00 Lagos and on pushes to `main` that touch `src/`
  (`.github/workflows/site-facts.yml`). A failed run means production moved
  ahead of the site; GitHub emails the workflow owner.
- From the backend: `docs/rules.yaml` lists `site:` locations for rules the
  site states, and `scripts/check_rules.py` verifies them when this repo is
  beside the backend. A backend change to one of those rules lists the site
  files in its impact check.

## Changing a fact

- Production changed (e.g. the base fare): update the files the check names,
  run `npm run test:facts`, release the site.
- The site needs a new claim: add it to `site-facts.json` with its source and
  locations before publishing it. If production doesn't serve the value yet,
  add it to the region API (backend `pkg/region/loader.go`, `walletWire` etc.)
  rather than copying it.
- `npm run test:facts-drift` proves the check still fails when production moves.
