# CLAUDE.md

Guidance for working in this repository.

## Project

Pathfinder Rewards is Current Mile's free membership program for EV drivers, in development with Nerava. This repository is the public site at https://pathfinderrewards.com, built with Astro as a static site.

## Design

Pathfinder has its own look, set apart from the Current Mile site on purpose (Zak, December 22, 2026). It shares the fonts, color family and voice, not the layout.

- `src/styles/road.css` holds all styles. The site is dark throughout and does not follow the visitor's light or dark setting.
- `src/scripts/road.js` draws the amber road through every `[data-w]` stop and fills it as the visitor scrolls. The comment at the top explains the stop types.
- Content scales with the screen, up to 1,440px wide (Zak: full width was too wide, 1,160px too squished). Keep the type loose: open line height, clear space under headings, room between list items. Every photo has rounded corners (`--r` in `road.css`).
- The header is fixed on every screen size: a frosted bar that shrinks into a floating frosted capsule on scroll (Zak wants this kept). "From Current Mile and Nerava" (both wordmarks, one color) sits beside the logo and in the footer; on phones the header shows it at the top of the page only. `NeravaMark.astro` is traced from Nerava's own lockup.
- `Status.astro` is the interactive How Status Works example on Tiers. It is deliberately sped up; never let it show real thresholds or earn rates.
- `Nerava.astro` is the cream "Built with Nerava" panel on the home page (one charge becomes points, status, and rewards) and Partners (networks and apps lead to a business). The bolt is Nerava's mark, traced from nerava.network.
- Copy: a sentence that ends in a link still gets its period. Pathfinder is a program, so it "begins"; it does not "open". The Grove section on Partners is Zak's own copy; do not rewrite it. Elsewhere, describe Grove, Pavilion and Reserve in the main site's wording (`rangeway-preview/src/pages/network/`).
- Keep pages short and avoid repeated grids of short headings with one-line descriptions (Zak: they look AI-made). Use running text, one strong visual, or a simple list. `Places.astro` shows the three formats as photos with captions, always in the order Grove, Pavilion, Reserve, and `Receipt.astro` is the example receipt.
- The member pass (`Pass.astro`) is a sample. It uses the published value of 1,000 points for $10 and shows no earn rates.
- `road-dusk.webp` (natalia congregado) and `car-window.webp` (Giorgio Trovato) are free Unsplash photos. The other photos in `public/images/photos` are concept renderings copied from `rangeway-preview`; their file names keep the old format names.
- The wordmark is outlined in `src/components/LogoSprite.astro`: Raleway SemiBold, with the P drawn as one round-capped line around an amber dot. Exports are in `pathfinder-assets/`.

## Copy rules

Pathfinder is pre-launch. Describe features as planned or in development. Do not say the program is live, open for enrollment, or operating at any location. Do not name sites that lack site control and permitting clarity. Nerava may be named as the company Pathfinder is being built with. Follow Current Mile voice rules: Title Case for headings, buttons, labels, and FAQ questions; no em dashes; no sentences starting with "And"; lowercase "driver's lounge" in body copy. Pavilion is unstaffed and Reserve is staffed.

Program rules on the site: free membership with three earned tiers (Explorer, Voyager, Pioneer) and an invitation-only fourth (Trailblazer), 1,000 points = $10, and credit applied automatically for members who opt in. The tier cards must match Benefits by Tier in the Pathfinder Rewards Playbook, Trailblazer included; update them whenever the Playbook changes. Never describe how Trailblazer members are chosen. Never show tier earn rates, qualifying thresholds or bonus amounts publicly.

The Current Mile name is not public before January 1, 2027. Do not publish this version before then.

## Commands

```bash
npm install
npm run dev      # local server at http://localhost:4321
npm run check    # type and template checks
npm run build    # static output in dist/
```

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the site and force-pushes `dist/` to the `deploy-dist` branch. The Rangeway VPS pulls that branch on its deployment timer and serves it with Nginx. Pull requests build and check without publishing. See `DEPLOY.md`.

Forms post to FormSubmit (`hello@currentmile.com`), the same service the Current Mile contact form uses, and return visitors to `/thanks`.
