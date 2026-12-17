# Release checkpoints and rollback

## Rule

Record the previous good state **before** pushing a reviewed batch. A Git commit is not proof of a successful deployment, and a local build is not proof of a healthy production site.

Keep two distinct checkpoints:

1. **Source checkpoint:** the exact Git revision known to work.
2. **Deployment checkpoint:** the Netlify published deploy ID and preview URL, verified in production.

Do not force-push, amend the checkpoint commits or rewrite this history to hide a failed release.

## Before every push

1. Fetch and review the remote branch:

   ```sh
   git fetch origin
   git status --branch --short
   git log --oneline -5 origin/main
   ```

2. Record the current source checkpoint:

   ```sh
   git rev-parse HEAD
   git rev-parse origin/main
   ```

3. If Netlify access is available, record the current **published** deploy and its preview URL:

   ```sh
   netlify status --json
   # Use the linked site's deployment list to find the deploy currently published to tagrider.com.
   # The first item in the list is not necessarily the published production deploy.
   netlify api listSiteDeploys --data '{"site_id":"<site-id>","per_page":10}'
   ```

   Save the deploy ID, commit SHA, published URL and timestamp in the release notes. If Netlify is not authenticated, explicitly record that limitation; do not assume the newest deploy is healthy.

4. Complete the checks in `README.md` before committing and pushing.

## Rollback

### Preferred production rollback

Use Netlify's **Publish deploy** action on the previously verified deployment. This republishes the known-good build without changing Git history or requiring a new build. Then smoke-test the restored production site, including the affected routes.

### Source recovery

Create a new revert commit that restores the source files from the last known-good commit, review it, and push it normally:

```sh
git revert --no-commit <last-known-good-sha>..HEAD
# Review the resulting files; resolve any conflicts intentionally.
git commit -m "revert: restore last known good website state"
git push origin main
```

This preserves the failed release and its evidence. Do not use `reset --hard` or force-push a shared production branch.

## This batch's previous source checkpoint

- Revision before the pitch/homepage batch: `5aa262b` (`feat(site): Google Play button in the site's own style, in the hero CTA row`).
- Remote before the batch: `origin/main` pointed to the same revision.
- Netlify deploy ID/URL: **not verified** on 2026-11-28 because the Netlify CLI is not authenticated on this machine. The Git revision is therefore the rollback reference available here, not a verified deployment checkpoint.

After deployment, record the new published Netlify deploy ID and preview URL here or in the corresponding release notes once the live site has passed its smoke checks.

## Dependency-security batch — 2026-11-30

- Source checkpoint before this batch: `3b9f5871ab0d7e8186aa4f17fee129e5b478e9fb` (`docs(pitch): add a concise investor presentation script`).
- `origin/main` was fetched before the batch and pointed to the same revision.
- Netlify deployment checkpoint: **not verified** because `netlify status` reports that this machine is not logged in. Use the source revision above for recovery unless a previously verified published deploy is available in Netlify.
- Scope: upgrade Next.js and `eslint-config-next` from 16.3.3 to 16.4.6 and Sharp from 0.35.4 to 0.35.5; update only their lockfile dependency graph and the vulnerable transitive `source-map-js`, TypeScript ESLint/minimatch and Zod resolutions.
- Audit baseline: 11 vulnerable package resolutions (1 critical, 3 high, 7 moderate). Verified after a clean `npm ci`: **0 vulnerabilities**. No dependency overrides or major-version upgrades.
- Local verification passed: `npm run lint` (0 errors, 6 existing warnings), `test:articles`, `test:pitch`, `test:help`, the production build with `NEXT_PUBLIC_SITE_URL=https://tagrider.com` and `TAGRIDES_BUILD_DIR=.next/release-check`, release route/API checks and serverless content tracing.
- Browser verification passed against that production build with system Chrome: all 31 help guides and 6 categories, search/filter/empty states, FAQs, images, indexing, 404s, desktop/mobile overflow, plus homepage and pitch desktop/mobile smoke checks with no browser page errors.
- Release checks and the deployed Netlify ID/URL must be recorded before considering this batch fully released. Local verification does not establish a new deployment checkpoint.

## Contacts and revenue targets — 2026-12-17

- Source checkpoint before this batch: `31890d4` (site facts). Netlify deploy ID not verified (CLI not logged in).
- Scope: public contacts use hello@ (investor/press/partnership enquiries), legal@ and privacy@ and the 24/7 WhatsApp line; the founder's personal email and phone are removed from public pages. Pitch revenue targets reconciled: month 12 at least $18K monthly revenue (20,000 riders × ≈8 rides × ₦180), year 2 revenue $240K, judge milestones on the same month-after-funding timeline.
- Verified locally: lint, test:articles, test:pitch, test:help, test:facts, production build, check-release (86 checks), content tracing. The scheduled site-facts workflow is disabled while the GitHub account has a billing lock.
