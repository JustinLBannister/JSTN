# JSTN

Rebuild of [justinlbannister.com](https://justinlbannister.com): a Next.js front end (App Router, TypeScript, plain CSS) reading content from headless WordPress on WP Engine through WPGraphQL.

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
| `app/` | Next.js routes and layout. Fonts load in `app/fonts.ts`. |
| `lib/wordpress.ts` | Small WPGraphQL client, used from step 10 of the build order |
| `design/` | `tokens.css` and `base.css`, imported once in `app/layout.tsx` |
| `public/` | Logos and the portrait served by the site |
| `reference/`, `assets/`, `docs/` | The design handoff. Reference only; not served. |

WordPress settings go in environment variables (`WORDPRESS_URL`, `WORDPRESS_GRAPHQL_URL`), set in WP Engine's environment settings and never committed.
