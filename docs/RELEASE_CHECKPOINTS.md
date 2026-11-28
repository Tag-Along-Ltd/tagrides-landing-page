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
