# JSTN-Site

Rebuild of justinlbannister.com for Justin L. Bannister, Digital Consultant (Atlanta, GA).
This folder is the design handoff. Read it before writing code.

## Stack

- **CMS:** WordPress, headless. Content is edited in WordPress and read over its API.
- **Front end:** Next.js (App Router, TypeScript), fetching from WordPress with WPGraphQL. Custom fields via ACF.
- **Styling:** Sass (SCSS). No Tailwind, no CSS-in-JS, no inline styles. (Justin chose Sass over the handoff's plain CSS on 2026-12-04.)

Front end confirmed by Justin: Next.js (App Router), headless WordPress hosted on WP Engine.

## Conventions

- **BEM** class names: `block__element--modifier`, lowercase, hyphenated. Block names are listed in `docs/Components.md`.
- **`jstn-` prefix on every class**, blocks and utilities alike: `jstn-button`, `jstn-button__arrow`, `jstn-button--outline`, `jstn-label`. The prefix takes a single hyphen; `--` stays reserved for modifiers. (Justin's rule, 2026-12-04.)
- **Mobile-first CSS.** Base rules target a 390px phone; widen with `min-width` media queries.
- **One SCSS file per component**, beside it and named after its block (`components/organisms/Site-Header/site-header.scss`, block `.jstn-site-header`), imported by the component's `.tsx`. Each starts with `@use "abstracts" as *;`.
- **Atomic design.** Components sit in `components/atoms`, `molecules`, `organisms` and `templates`; Next.js routes in `app/` are the pages. An atom has no child components; a molecule combines atoms; an organism is a full section of the UI (header, footer, form).
- **Three token tiers (Material-style).** Reference values live only in `styles/tokens/` (one partial per category). System tokens there are roles (`--color-bg`, `--text-label`). Each component declares its own component tokens at the top of its block (`--button-bg: var(--color-fg)`), and modifiers change only those tokens. Tokens stay CSS custom properties so the Paper theme can swap them at runtime.
- **Tokens only.** Colors, type, spacing and motion come from the tokens. Do not hard-code hex values.
- **Sass helpers, not ad-hoc rules.** Use the mixins in `styles/abstracts/`: `mq(sm|md|lg|xl)` for breakpoints, `hover-focus` for hover states (always shared with focus), `pressed`, `motion(...)` for transitions, `label(...)` for mono labels, `tap-target`.
- **Nest with `&`** for elements and modifiers (`&__arrow`, `&--outline`), no deeper than one block. Never nest a second block inside another.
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
| `styles/tokens/` | All design tokens, one partial per category, plus the optional Paper theme |
| `styles/base/` | Reset, page ground, focus, shared text styles |
| `styles/abstracts/` | Sass breakpoints and mixins (no CSS output) |
| `components/` | Atomic tiers: `atoms/`, `molecules/`, `organisms/`, `templates/` |
| `app/styleguide` | Unlinked preview of every built component |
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
