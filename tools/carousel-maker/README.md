# Carousel Maker

Jon's browser tool for designing and exporting social carousels. Everything is
client-side; opened at `https://jonathanpay.github.io/tools/carousel-maker/`.

## Files

| File | Role |
|---|---|
| `index.html` | Shell; loads html2canvas/jsPDF, then `templates.js` → `families.js` → `app.js` |
| `templates.js` | Engine: built-in layout families, layouts, field defs, custom-family registration |
| `templates.css` | Engine styles (built-in families + the `.cstm` generic custom-family block) |
| `app.js` | UI: pickers, editor, import/export, share links, localStorage persistence |
| `families.js` | Stock (repo-shipped) custom-style families — see below |
| `assets/` | Icons and static assets |

## Carousel name and file names

The toolbar has a **Carousel name** field. It sets the file name for every
export: `<name>.pdf`, `<name>-01.png`, `<name>-02.png` and so on, and `<name>.json`
for ↓ Save. The name is slugified (`Why Email Flows Fail: Q1` becomes
`why-email-flows-fail-q1`) and falls back to `carousel` when empty.

The name is stored in the carousel data as a top-level `name` string, so it
travels with ↓ Save files, Share links and the autosaved draft. A share link is
`<tool URL>#c=<base64 of UTF-8 JSON>`, and generated links only need to include
`name` alongside `slides`, `format` and `tweaks`:

```json
{ "version": 1, "name": "Why Email Flows Fail", "format": "square",
  "tweaks": {}, "slides": [ ... ] }
```

The name can also be set with a `name` query parameter, which wins over any
name stored in a share link, saved file or draft:

```
https://jonathanpay.github.io/tools/carousel-maker/?name=Why%20Email%20Flows%20Fail#c=...
```

The parameter is read once and removed from the address bar (other query
parameters stay). It works on its own too, to name a fresh or restored
carousel. Names are trimmed and capped at 80 characters.

## Layouts

Eleven layouts, available to every family: `cover`, `cover-image`, `stat`,
`tip`, `list`, `quote`, `compare`, `case`, `image`, `author`, `cta`.

`cover-image` (Cover + Image) is a cover with a feature image between the
top row and the headline. Fields: `eyebrow`, `headline`, `sub`, `photoUrl` —
same as `cover` plus the image. With no `photoUrl` it renders the family's
own placeholder block, so slides look right before the photo is chosen.

### Author layout: portrait and family mark

`author` takes `role`, `name`, `bio`, `handles`, `photoUrl` (portrait) and
`logoUrl` (optional). The brand mark is **family-level**: each family renders
its own logo in the slide corner — JP family the wordmark/gold mark, HEA
family the HEA mark, the LTSL families the kintsugi ring. A slide can override
it with `logoUrl` (`/url$/i` fields default to empty, so the family mark is
what renders unless you paste something).

A family's `logo` may be an image path/URL **or** the sentinel `ltsl-ring`,
which renders the ring as inline SVG using `currentColor` for the ring and
`#D9BA45` for the mend — so it reads correctly on both light and dark themes
without a second asset file.

## Two kinds of family

**Built-in families** (`jp-editorial`, `jp-magazine`, `hea-clean`, `hea-shapes`)
have their own CSS-bound layouts and ship in the repo.

`jp-editorial` and `jp-magazine` are **retired** (`retired: true` in
`templates.js`): JP Standard is Jon's one family now. They still render, so
saved decks and share links that use them open as before, but the family
picker only shows a retired family to a deck already on it, and the template
browser leaves them out. New carousels start on `jp-standard`.

**Custom-style families** render on the generic `.cstm` engine: two font
families plus per-theme colour roles (`bg`, `bgAlt`, `text`, `textMuted`,
`accent`, `accentText`, `rule`, `swatch`). Imported via the app's
Import-template modal, they persist in **browser localStorage**
(`carouselMaker_customTemplates`) — per browser and per machine, lost on site-data
clear, and not present on other devices.

## Stock families (`families.js`)

Stock families are custom-style families that ship with the tool instead of
living only in localStorage, registered at load. `families.js` runs after
`templates.js` and registers each entry via
`window.CarouselTemplates.registerCustomFamily(cfg)`, re-registering on
`window.load` so a stale localStorage copy of the same id can never override
the repo version.

To add one, append its cfg (identical in shape to the app's Import-template
JSON) to `CAROUSEL_STOCK_FAMILIES`.

Currently shipped:

- **LTSL — Brand** (`ltsl-brand`) — *Living the Scandalous Life* publication
  brand: themes `paper` / `mend` / `navy` (navy `#1E1B4B`, gold mend
  `#D9BA45`, paper `#FAFAFA`), Bebas Neue caps headings with Barlow Condensed
  as the web-loaded fallback, Inter body. Mirrors the deck spec
  `Sermon Deck — Visual Style Specification (LTSL Brand)`.

- **HEM — Brand** (`hem-brand`) — Holistic Email Marketing, the
  consultancy. Themes `white` / `navy` / `sky` / `green` / `orange`, taken
  from holisticemailmarketing.com's logo and stylesheet (navy `#2F3689`, sky
  `#4AA4DB`, logo orange `#F6921E`, green `#8CC03F`, red `#BE1E2D`, ink
  `#231F20`). Lato headings (the site's own fallback for its paid Effra face),
  Open Sans body. Logo `assets/logos/hem-full.svg`; the navy theme uses the
  white-text `hem-full-inv.svg`.
- **Kath** — three families sharing Montserrat body type, drawn from the
  Canva thumbnail choices (kathpay.com has no deliberate identity):
  `kath-signature` (everyday; `white` / `navy` / `lavender`),
  `kath-hammock` (From the Hammock; Kaushan Script headings; `hammock` /
  `cream` / `sand`) and `kath-brands` (Brains Behind the Brands; Anton
  headings; `night` / `lavender` / `mint`). Kaushan Script and Anton are
  stand-ins for the Canva faces. Accents contrast in hue with the
  ground (orange/gold, teal and pink respectively), not tints of it. No logo files yet.
  A family may set `fonts.headingWeight` (default 800) so single-weight
  faces are not synthetically bolded. `fonts.headingScale`
  (default 1) sizes headings up for small-set faces.

A theme may set its own `logo`, which wins over the family `logo` on that
theme (used for HEM's navy).

### Engine notes for family authors

- Headings are forced to `font-weight: 800/900`. Single-weight faces (e.g.
  Bebas Neue) render as synthesised bold — visible and acceptable at carousel
  sizes, but choose fallbacks deliberately (Impact reads very differently from
  Bebas; a condensed web font is a closer second).
- The generic engine has no italic slot: a family cannot render an italic
  face. Serif presence is only possible as an upright heading/body font.
- Eyebrows and kickers are auto-uppercased; plain headlines keep their case —
  caps-only faces need copy typed in caps.
