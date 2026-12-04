# JSTN

Rebuild of [justinlbannister.com](https://justinlbannister.com): a Next.js front end (App Router, TypeScript, Sass with BEM, atomic design) reading content from headless WordPress on WP Engine through WPGraphQL.

## Start here

- `CLAUDE.md`: project brief and conventions (BEM, mobile-first, tokens only)
- `docs/Build-Order.md`: the order the site is built in
- `docs/Open-Questions.md`: decisions still to make
- `docs/Handoff-README.md`: the original Claude Design handoff notes

## Run it

Needs Node 20.9 or later.

```sh
npm install
cp .env.example .env.local   # optional until WordPress is wired up
npm run dev                  # http://localhost:3000
```

`npm run build` makes a production build; `npm run typecheck` checks types.

## Layout

| Path | What it is |
|---|---|
| `app/` | Next.js routes and layout (the "pages" tier). Fonts load in `app/fonts.ts`. `/styleguide` previews components. |
| `components/atoms/` | Smallest pieces: Stop, Button, Text-Link, Tag, Icon, Menu-Toggle, Progress-Ruler, Footer-Wordmark, Local-Time, Skip-Link, Page-Hero, Statement, Section-Header, Card-Grid, Stat, Testimonial, Package-Card, Toc, Legal-Section, Requested-Path, Field, Link-Row, Checkbox, Price-Row, Form-Alert, File-Drop, Start-Project-Button |
| `components/molecules/` | Atoms combined: Wordmark, Monogram, Toggle-Group, Nav-Dropdown, Status-Chips, Page-Strip, Section, Spec-Row, Cta-Band, Figure, Info-Card, Gallery, Preview-Panel, Step-Strip, Readout-Panel, Confirmation and more |
| `components/organisms/` | Full UI sections: Site-Header, Main-Nav, Mobile-Menu, Site-Footer, Case-Study, Project-Section, Brand-Grid, Contact-Form, Domain-Form, Modal, Start-Project |
| `components/templates/` | Page layouts that arrange organisms: Inner-Page, Legal-Page |
| `styles/` | `main.scss` entry, `tokens/`, `base/`, `abstracts/` (mixins, breakpoints) |
| `lib/site.ts` | Static nav and site settings until WordPress is wired up (step 10) |
| `lib/wordpress.ts` | Small WPGraphQL client, used from step 10 of the build order |
| `public/` | Logos and the portrait served by the site |
| `reference/`, `assets/`, `docs/` | The design handoff. Reference only; not served. |

WordPress settings go in environment variables (`WORDPRESS_URL`, `WORDPRESS_GRAPHQL_URL`), set in WP Engine's environment settings and never committed.
