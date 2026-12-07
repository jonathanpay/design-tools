# Design tools

Browser-based helpers for the content I make over and over. Each one is a static page with no build step, and everything runs in the browser: what you load stays on your device.

Published at https://jonathanpay.com/tools/ under the Design Tools heading. This repository is the source; the site vendors a pinned release into its own `tools/` at build time, so the tools keep their existing addresses.

Extracted from `jonathanpay/jonathanpay.github.io` in December 2026 with the history of every file, the same way `jonathanpay/coriolis-tools` was.

## The tools

| Path | What it does |
|---|---|
| `tools/carousel-maker/` | Carousel Maker. Social carousel slides from template families and layouts, exported as PNG or PDF. |
| `tools/journaling-bible/` | Journaling Bible Generator. A passage laid out the way a journaling Bible does it, scripture down two thirds of the page and margin notes beside it. Exports a 3000 × 3000 PNG. Built for *Living the Scandalous Life*. |
| `tools/kintsugi-overlay/` | Kintsugi Overlay Generator. Gold lines and shapes drawn over a black and white photo, exported flattened. Built for *Living the Scandalous Life* feature images. |
| `tools/paste-up/` | Paste-up. Collage from public-domain and openly licensed images, exported as a PNG with every source's credit attached. |

Each tool's own README covers how it works.

They share no code. Each page links back to `/` and `/tools/`, so they expect to be served from `jonathanpay.com/tools/<name>/`, but they run fine opened from any static server.

## Shipping a change

1. Change it here and merge to `main`.
2. In `jonathanpay/jonathanpay.github.io`, set `DESIGN_TOOLS_REF` in `.github/workflows/deploy.yml` to the new commit SHA (or a tag) and merge.

Until step 2 the live site keeps serving the release it already names.

To try a change in the full site locally, run `scripts/vendor-design-tools.sh` from the site repository with `DESIGN_TOOLS_REF` set to your branch, then build Jekyll as usual.
