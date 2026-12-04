# T8 — Deployment (InfinityFree)

## Host
- Provider: InfinityFree (free plan, no payment)
- Subdomain: `nazgul-khurshitova.free.nf` (created 04.12.2026)
- HTTPS: automatic shared certificate on direct free subdomains (InfinityFree,
  May 2025). Use the non-`www` address.

## Release package
Upload these to `htdocs/`:
```
index.html education.html activities.html projects.html contact.html 404.html
.htaccess  assets/  i18n/
```
Do **not** upload `docs/`, `README.md`, `AGENTS.md`, `LICENSE`, `.git/`.

Create the package:
```bash
zip -r release.zip index.html education.html activities.html projects.html \
  contact.html 404.html .htaccess assets i18n
```

## Steps
1. Sign up at infinityfree.com (owner does this; no password is stored in this repo).
2. Create account → choose a free subdomain.
3. Control panel → Online File Manager → open `htdocs/`, delete the default
   `index2.html`, upload the files above (keep folder structure).
4. Wait for DNS (can take up to a few hours for a new subdomain).
5. Open `https://<subdomain>/` and run the deployed-site checks in `docs/testing.md`.

## Known hosting limitations
- New subdomains can take time to resolve.
- Free plan has daily hit limits and may show a security check page on first visit.
- No custom SSL certificates on free subdomains; `www.` is not covered by SSL.

## Launch record
| Item | Value |
|---|---|
| Public URL | https://nazgul-khurshitova.free.nf/ |
| Final commit | _tbd_ |
| First deployment | 04.12.2026, 14:45 (UTC+5), uploaded via File Manager "Upload & Unzip" |
