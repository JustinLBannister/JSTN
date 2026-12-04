# JSTN-Site

Rebuild of justinlbannister.com for Justin L. Bannister, Digital Consultant (Atlanta, GA).
This folder is the design handoff. Read it before writing code.

## Stack

- **CMS:** WordPress, headless. Content is edited in WordPress and read over its API.
- **Front end (ASSUMED, confirm with Justin before scaffolding):** Next.js (App Router, TypeScript), fetching from WordPress with WPGraphQL. Custom fields via ACF.
- **Styling:** plain CSS. No Tailwind, no CSS-in-JS, no inline styles.

If Justin picks a different front end (Astro, Nuxt, SvelteKit), everything in `design/`, `docs/` and `reference/` still applies. Only the scaffolding changes.

## Conventions

- **BEM** class names: `block__element--modifier`, lowercase, hyphenated. Block names are listed in `docs/Components.md`.
- **Mobile-first CSS.** Base rules target a 390px phone; widen with `min-width` media queries.
- **External stylesheets**, one file per component, named after its block (`site-header.css`).
- **Tokens only.** Colors, type, spacing and motion come from `design/tokens.css` custom properties. Do not hard-code hex values.
- **Semantic HTML.** Real `<button>`, `<a>`, `<nav>`, `<label for>`. One `<h1>` per page.
- **Simple over clever.** Prefer straightforward solutions to abstractions.
- **Naming:** project, repo and component file names are Title-Case hyphenated (`Site-Header`, `JSTN-Site`). BEM blocks stay lowercase.

## Accessibility rules that come from the design

- Touch targets are at least 44px tall.
- The crimson accent (`--color-accent`) is about 3:1 on black. Use it for the square stop, markers and button fills, never for body text on black. On crimson, text is white.
- Error text on black uses `--color-error`, not the accent.
- Every transition respects `prefers-reduced-motion: reduce`.
- Keep visible `:focus-visible` styles. Hover states must also apply on focus.

## Where things are

| Path | What it is |
|---|---|
| `design/tokens.css` | All design tokens, plus the optional Paper theme |
| `design/base.css` | Page ground, grid, type defaults |
| `docs/Components.md` | The 48 components: BEM block, elements, states, where used |
| `docs/Pages.md` | Each page template: components in order, with notes on copy |
| `docs/Content-Model.md` | WordPress post types and fields that feed the components |
| `docs/Motion.md` | Every animation, with durations and easing |
| `docs/Build-Order.md` | The order to build in |
| `docs/Open-Questions.md` | Decisions Justin has not made yet. Do not guess these. |
| `reference/components/` | One static HTML file per component (visual truth) |
| `reference/pages/` | Static HTML of each page, desktop and mobile |
| `reference/exemplars/` | Four components already written the final way (BEM + tokens) |
| `assets/` | Logo SVGs, portrait, FPO images |

## How to use the reference files

`reference/components/*.html` and `reference/pages/*.html` were exported from the design canvas. They use **inline styles**, which is not how the site should be written. Treat them as the source of exact values (sizes, spacing, order, copy) and rebuild each one as BEM classes with tokens. `reference/exemplars/` shows the target style.

## Content rules

- Do not invent copy, stats, clients or testimonials. Real copy is in `reference/pages/`.
- Text in `[SQUARE BRACKETS]` is a placeholder Justin still has to fill. Keep it visible; do not replace it with made-up content.
- Projects 03 and 04 on the Projects page (Fieldnote Health, Copperline Coffee) are invented placeholders. Do not ship them.
- Images named `fpo-*.svg` are stand-ins. Do not ship them.
- Brand names in the "Worked with" grid are shown as text. Logo images need each brand's permission; see `docs/Open-Questions.md`.
