# Content model (headless WordPress)

This is a proposed model, not something that exists in WordPress yet. It maps each data-driven component to a post type or field group. Field names are suggestions.

Assumed plugins: WPGraphQL, Advanced Custom Fields (ACF) with its WPGraphQL integration.

## Post types

| Post type | Fields | Feeds |
|---|---|---|
| `project` | title, client, role, team, scope (tags), summary, headline, is_placeholder, sub_projects (repeater: title, summary, gallery) | Case-Study, Project detail, Nav-Dropdown |
| `service_package` | title, kind (build or ongoing), price_tier, short_description, long_description, inclusions (repeater), order | Package-Card, Package-Row, Offer-Card, Nav-Dropdown, Contact package picker |
| `experience` | employer, role, start_year, end_year (empty = present), summary, clients (repeater), order | Experience-Row |
| `brand` | name, logo (optional image), show_logo (boolean) | Brand-Grid |
| `testimonial` | quote, name, relationship, source, year | Testimonial |

## Taxonomies

| Taxonomy | On | Feeds |
|---|---|---|
| `brand_category` | `brand` | Brand-Grid "By category" view |
| `skill_group` (Build, Practice, Method) | terms hold the skills | About toolbox |

## Site settings (ACF options page)

availability (text), experience_years, base_city, timezone, hourly_rate_range, consult_price, hosting_price, out_of_scope_rate, email, phone, linkedin_url, focus, stack, results (repeater: number, label)

Feeds: Status-Chips, Readout-Panel, Spec-Row, Stat, Price-Row, Link-Row, Site-Footer.

## Pages

Home, Services, Projects, About, Philanthropy, Contact, Privacy, Terms are WordPress pages. Each has: hero_title, statement, and page-specific repeaters (Philanthropy: story rows, recipients; About: philanthropy cards, ventures; Contact: next steps).

## Menus

One WordPress menu, "Primary", with five items. Dropdown rows for Services and Projects come from the `service_package` and `project` queries, not from the menu.

## Example query (sketch)

```graphql
query Projects {
  projects(first: 20) {
    nodes {
      slug
      title
      projectFields { client role summary headline isPlaceholder scope }
    }
  }
}
```

## Forms

The current site uses WPForms, and the Start a project form takes a $125 payment. WPForms does not render in a headless front end. How the two forms submit, and how the payment is taken, is undecided: see `Open-Questions.md`.
