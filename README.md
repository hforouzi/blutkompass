# BlutKompass website

Independent static marketing and legal website for https://blutkompass.com. Repository: https://github.com/hforouzi/blutkompass.

Six standalone German pages, locally hosted CSS and SVG illustrations. No Lovable links, external fonts, analytics scripts, cookies, database or production application runtime.

## Server install (Nginx)

```bash
cd /var/www
git clone https://github.com/hforouzi/blutkompass.git blutkompass-source
cd /var/www/blutkompass-source
python3 scripts/check_site.py
```

Install and review `ops/nginx.conf` separately, using root `/var/www/blutkompass.com/current`; then `nginx -t`, reload, and obtain an HTTPS certificate using the existing Certbot configuration. Check A and AAAA DNS records first; do not overwrite existing Nginx sites.

**Before any public deployment:** complete the responsible company's verified contact details and legally approve `site/datenschutz.html`, `site/impressum.html` and `site/support.html`. Run a technical privacy audit of the actual mobile app and record approvals in `docs/APPROVALS.md`. These files currently contain placeholders and the deployment gate deliberately blocks them.

## Update & deploy from Git directly on server

```bash
cd /var/www/blutkompass-source
git pull --ff-only origin main
python3 scripts/check_site.py --release
bash ops/server-deploy.sh
```

The deploy script creates timestamped releases and atomically switches `/var/www/blutkompass.com/current`. Server user needs appropriate permissions for that directory.

## GitHub Actions

`Website CI` runs on every push or pull request. `Manual production deploy` is manual-only and requires a GitHub `production` environment, SSH server settings and correctly pinned host keys.

Variables: `SSH_HOST`, `SSH_USER`, `SSH_PORT`. Secrets: `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`. Deploy user requires write access to `/var/www/blutkompass.com` only. Never commit private keys.

## Local preview

```bash
python3 scripts/check_site.py
python3 -m http.server 8000 --directory site
```

Then open http://localhost:8000.

## Current limitations

- Public App Store and Google Play URLs are not yet verified.
- Legal content, support email, company details and real privacy processing remain unverified.
- `site/warnki.svg` is an interim illustration; replace with the user-approved original mascot image before brand launch.
- No live deployment is authorized or performed by this repository initialization.
