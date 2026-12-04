# JSTN-Site-Handoff

Design handoff for the JSTN brand refresh, packaged for Claude Code.

## Use it

1. Create your project repo (suggested name: `JSTN-Site`).
2. Copy the contents of this folder into the repo root, so `CLAUDE.md` sits at the top level.
3. Open the repo in Claude Code and start with: "Read CLAUDE.md and docs/Build-Order.md, then tell me your plan for step 1."
4. Answer the items in `docs/Open-Questions.md` first. The front-end framework is the one that blocks scaffolding.

## What's inside

- `CLAUDE.md`: project brief and conventions, read automatically by Claude Code
- `design/`: tokens and base styles
- `docs/`: component list, page maps, content model, motion, build order, open questions
- `reference/`: static HTML of every component and page, plus four finished exemplars
- `assets/`: logo, portrait and placeholder images

## Not included

- The homepage as static HTML. It was edited by hand on the canvas after export was possible, so it is described in `docs/Pages.md` instead. Export a PNG of the Homepage and Homepage · Mobile artboards from the canvas and drop them in `reference/screens/` if you want a picture of it.
- The print and social pieces (invoice, proposal cover, capabilities sheet, email signature, banners). They are one-off assets, not part of the site.
