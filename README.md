# BlutKompass official website

**Astro 7 · strict TypeScript · Tailwind CSS 4 · Lucide · Plus Jakarta Sans · DE / EN / ES**

Independent marketing, support and legal site for https://blutkompass.com, modelled on the reusable architecture and visual layout patterns of the public FairVitalGo website. Original Warnki brand assets remain local. Not connected to Lovable; no tracking scripts or public web app.

## Commands
```bash
npm ci
npm run check
npm test
npm run build
npm run verify
npm run dev
```

All generated pages are in `dist/`. Production Apache serves `/var/www/blutkompass.com/current`, a symlink to one `releases/*` directory. Do not serve `src/` or the Git repository.

## Migration from the old static HTML site

**Do not change the live Apache DocumentRoot until the Astro build is validated and the release has been staged.** The previous `site/` content remains on `main` until the migration is merged. A deployment from this branch requires `npm ci && npm run build` and an explicitly approved atomic switch.

After approved legal/technical review and branch merge, on existing Apache server:
```bash
cd /var/www/blutkompass-source
git pull --ff-only origin main
npm ci
npm run check
npm test
npm run build
npm run verify
bash ops/server-deploy.sh
```
`ops/server-deploy.sh` blocks public launch until the legal and privacy review is documented. Public policy pages remain drafts and are noindexed.

**Critical:** Your current Apache `current` symlink may still point to `/var/www/blutkompass-source/site`. The deployment script safely replaces only `current` if it is a symlink; it does not modify any other site.

GitHub Actions `Astro website build` checks the package and generated pages. Optional `Astro production deployment` is manual-only and requires protected environment plus SSH credentials.

Do not enter patient data, signing credentials or server secrets into the repo.
