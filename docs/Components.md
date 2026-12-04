# Components

48 components in six groups. Each has a static specimen at `reference/components/<Name>.html`.

Columns: **Block** is the BEM block. **Elements** are written `block__element`. **Variants and states** are modifiers (`block--modifier`) or state classes.

## Brand

| Component | Block | Elements | Variants and states | Used on | Data source |
|---|---|---|---|---|---|
| Wordmark | `wordmark` | __text, __stop | --on-light, --sm | Every header, mobile menu | Static SVG in assets/logo |
| Monogram | `monogram` | __letter, __stop | --on-light | Avatar, favicon | Static SVG |
| Stop | `stop` | (single element) | --sm, --md, --lg | Wordmark, markers, hover states | None |

## Global chrome

| Component | Block | Elements | Variants and states | Used on | Data source |
|---|---|---|---|---|---|
| Site-Header | `site-header` | __brand, __tagline, __nav, __cta | none | All pages | Menu from WordPress |
| Main-Nav | `main-nav` | __item, __link, __index, __chevron | __item--current; hover and focus | Desktop header | WordPress menu |
| Nav-Dropdown | `nav-dropdown` | __row, __stop, __arrow, __all | is-open; __row hover | Services, Projects | Service packages, projects |
| Menu-Toggle | `menu-toggle` | __bar | is-open (bars fold to X) | Mobile header | None |
| Mobile-Menu | `mobile-menu` | __row, __word, __stop, __meta, __sub, __sub-link, __cta, __contact | is-open; __row--expanded; press | Mobile | Same menu as Main-Nav |
| Progress-Ruler | `progress-ruler` | __fill, __marker, __value | aria-valuenow drives width | Under every header | Scroll position |
| Page-Strip | `page-strip` | __index, __item, __status | none | Top of every inner page | Page title, breadcrumb |
| Status-Chips | `status-chips` | __chip, __tag, __value | none | Homepage, mobile menu | Site settings; live clock |
| Footer-Wordmark | `footer-wordmark` | __letter | __letter--ghost (U and I, invisible) | Above every footer | None |
| Site-Footer | `site-footer` | __name, __role, __link | none | All pages | Site settings |

## Buttons and controls

| Component | Block | Elements | Variants and states | Used on | Data source |
|---|---|---|---|---|---|
| Button | `button` | __label, __arrow | --primary, --outline, --block, --sm; hover wipe | Everywhere | None |
| Text-Link | `text-link` | __arrow | --back | Package rows, breadcrumbs | None |
| Toggle-Group | `toggle-group` | __option | __option aria-pressed | Brand grid sort, package picker | None |
| Tag | `tag` | (single element) | none | Clients, skills, inclusions | Taxonomy terms, repeater fields |

## Page building blocks

| Component | Block | Elements | Variants and states | Used on | Data source |
|---|---|---|---|---|---|
| Page-Hero | `page-hero` | __title, __stop | --home (larger) | Every page | Page title |
| Statement | `statement` | (single element) | none | Below heroes | Page intro field |
| Spec-Row | `spec-row` | __cell, __key, __value | Stacks to a key/value list under 700px | About, Contact, Services, Philanthropy, Project | Page fields, site settings |
| Section-Header | `section-header` | __title, __note | none | Every section | Section title and note |
| Readout-Panel | `readout-panel` | __head, __status, __row, __key, __value | none | Homepage | Site settings |
| Cta-Band | `cta-band` | __text, __action | none | Bottom of most pages | Global |

## Content

| Component | Block | Elements | Variants and states | Used on | Data source |
|---|---|---|---|---|---|
| Stat | `stat` | __number, __label | none | Homepage results | Site settings repeater |
| Brand-Grid | `brand-grid` | __head, __sort, __row, __category, __tile, __list | --by-category, --a-to-z | Homepage | Brand post type + category taxonomy |
| Testimonial | `testimonial` | __quote, __credit | none | Homepage | Testimonial post type |
| Package-Card | `package-card` | __meta, __title, __body | none | Homepage services | Service package post type |
| Package-Row | `package-row` | __meta, __title, __body, __tags, __more | none | Services page | Service package post type |
| Offer-Card | `offer-card` | __price, __title, __body, __tags | none | Services, ongoing support | Service package post type (type: ongoing) |
| Case-Study | `case-study` | __number, __meta, __title, __client, __summary, __action, __steps, __preview | none | Projects list | Project post type |
| Preview-Panel | `preview-panel` | __caption, __headline, __note | --image (when a real screenshot exists) | Projects list | Project featured image or headline |
| Step-Strip | `step-strip` | __step, __index, __name | none | Projects list | Static: Brief, Build, Launch |
| Experience-Row | `experience-row` | __dates, __employer, __role, __summary, __tags | none | About | Experience post type |
| Info-Card | `info-card` | __meta, __title, __body | none | Philanthropy, ventures, recipients, next steps | Repeater fields |
| Timeline-Row | `timeline-row` | __when, __title, __body | none | Philanthropy story | Repeater field |
| Figure | `figure` | __image, __caption, __label, __note | --square (portrait) | About, Philanthropy, Project | Media library |
| Gallery | `gallery` | __item | --cols-3, --cols-4, --cols-2 (mobile) | Project detail | Project gallery field |
| Link-Row | `link-row` | __label, __value, __note, __arrow | hover | Contact | Site settings |
| Toc | `toc` | __link, __index | none | Legal pages | Headings of the page |
| Legal-Section | `legal-section` | __index, __title, __body | none | Legal pages | Page content |

## Forms

| Component | Block | Elements | Variants and states | Used on | Data source |
|---|---|---|---|---|---|
| Field | `field` | __head, __label, __flag, __control | --textarea; __flag is Required or Optional | Contact, Start a project | Form definition |
| File-Drop | `file-drop` | __zone, __icon, __hint, __input | drag-over | Start a project | Form definition |
| Checkbox | `checkbox` | __input, __label | checked | Start a project | Form definition |
| Price-Row | `price-row` | __label, __key, __amount | none | Start a project | Site settings (consult price) |
| Field-Error | `field (state)` | __error | field--invalid adds error border and __error | Form error state | Validation |
| Form-Alert | `form-alert` | __stop, __text | role="alert" | Form error state | Validation |
| Modal | `modal` | __head, __eyebrow, __title, __close, __body | is-open | Start a project | None |
| Confirmation | `confirmation` | __eyebrow, __title, __text, __rows, __actions | role="status" | After submit | Submission result |

## Notes

- **Field-Error is a state, not a block.** It is `field--invalid` plus a `field__error` element.
- **Info-Card covers four uses.** Philanthropy cards, venture cards, scholarship recipients and the Contact "what happens next" steps are one component with a meta line, a title and a body.
- **Package-Card and Package-Row show the same data** at two levels of detail. Build one block with a `--compact` modifier if that is simpler.
- **Case-Study contains Preview-Panel and Step-Strip.** They are listed separately because each has its own specimen.
- **Square corners everywhere.** No component uses a border radius.
