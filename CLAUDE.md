# CLAUDE.md

Guidance for working in this repository.

## Project

Pathfinder Rewards is Rangeway's loyalty program for EV drivers, in development with Nerava. This repository is the public site at https://pathfinder.rangeway.co, built with Astro as a static site.

## Design

The site uses the same "Quiet" design system as rangeway.co (repository `rangeway-pages`).

- `src/styles/global.css` is copied unchanged from `rangeway-pages/src/styles/global.css`. When the Rangeway site's styles change, copy the file again rather than editing it here.
- `src/styles/pathfinder.css` holds the Pathfinder additions (logo, tier cards, FAQ, Nerava band, sign-up card).
- The header and footer follow `rangeway-pages` component structure, including the header that contracts into a glass capsule on scroll.
- Light and dark mode follow the visitor's device setting.
- Photos in `public/images/photos` are concept renderings copied from `rangeway-pages`.
- Brand assets for the Pathfinder mark and lockups are in `pathfinder-assets/`.

## Copy rules

Pathfinder is pre-launch. Describe features as planned or in development. Do not say the program is live, open for enrollment, or operating at any location. Do not name sites that lack site control and permitting clarity. Nerava may be named as the company Pathfinder is being built with. Follow Rangeway voice rules: no em dashes, no sentences starting with "And", lowercase "driver's lounge", Waystation is unstaffed and Basecamp is staffed.

## Commands

```bash
npm install
npm run dev      # local server at http://localhost:4321
npm run check    # type and template checks
npm run build    # static output in dist/
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and force-pushes `dist/` to the `deploy-dist` branch. The Rangeway VPS pulls that branch on its deployment timer and serves it with Nginx. Pull requests build and check without publishing. See `DEPLOY.md`.

Forms post to FormSubmit (`hello@rangeway.co`), the same service rangeway.co uses, and return visitors to `/thanks`.
