# Deploy and operations

Production domain: `https://pathfinderrewards.com`

Hosting: the same Hostinger VPS as the Current Mile site, `72.60.71.39`, served by Nginx from `/var/www/pathfinder-pages/`.

## Deployment path

1. Push to `main`.
2. GitHub Actions runs `npm ci`, `npm run check`, and `npm run build`, then publishes `dist/` to the repository's `deploy-dist` branch. Pull requests build and check only.
3. The VPS service `rangeway-deploy.timer` checks that branch every two minutes.
4. `/usr/local/bin/rangeway-pull-deploy` syncs it into `/var/www/pathfinder-pages/`.

## DNS and TLS

- Cloudflare A records, added at launch: `pathfinderrewards.com` and `www` to `72.60.71.39`, DNS only. `www` redirects to the main address.
- Nginx configuration: `/etc/nginx/sites-available/pathfinderrewards`
- Enabled link: `/etc/nginx/sites-enabled/pathfinderrewards`
- Let's Encrypt certificate: `/etc/letsencrypt/live/pathfinderrewards.com/`
- Certificate renewal: Certbot, webroot `/var/www/html`; it works once DNS points at the server
- The repository is public. Do not push the Current Mile version before January 1, 2027.

## VPS deployment registration

`/etc/rangeway-deploy.conf` includes:

```text
pathfinder-pages /var/www/pathfinder-pages
```

## Retired files

The Jekyll site and its `playbook.html` were removed in the December 2026 rebuild. If `/usr/local/bin/rangeway-pull-deploy` syncs without deleting, remove `/var/www/pathfinder-pages/playbook.html` and the old `assets/`, `images/`, and `beta/` folders on the server so they stop being served.
