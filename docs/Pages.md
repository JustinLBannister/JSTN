# Pages

Nine page templates, plus the Start a project modal. Every page shares the same chrome, in this order:

1. Site-Header (Main-Nav on desktop, Menu-Toggle on mobile)
2. Progress-Ruler
3. Page-Strip (inner pages) or Status-Chips (homepage)
4. Page content
5. Footer-Wordmark
6. Site-Footer

Navigation has five items: [01] About, [02] Philanthropy, [03] Services, [04] Projects, [05] Contact. Services and Projects have dropdowns.

Static HTML for each page is in `reference/pages/`, desktop and `-Mobile`. Copy the text from there.

## Home (`/`)

No static export; described here.

1. Status-Chips: Role / Digital Consultant, Availability / Open, Experience / 15+ years, Local time / Atlanta (live clock, America/New_York)
2. Page-Hero `--home`: "Hello, I'm Justin." with a crimson period
3. Row: Statement ("I help business owners and agencies plan, build and look after websites that solve real problems.") beside Readout-Panel (Focus, Stack, Base; status "Open for projects")
4. Row: lead text "Have a project? Let's chat." with Buttons "Start a project" (primary, opens Modal) and "See the packages" (outline, jumps to Services section)
5. Section "[01] Results": three Stats (1,000% boost in webinar registrations for a client; 350% surge in a client's website traffic; 40% less development time on microsite updates), then Brand-Grid (20 brands, sort by category or A to Z), then Testimonial
6. Section "[02] Services": four Package-Cards
7. Footer-Wordmark, Site-Footer

On mobile everything stacks in one column; Status-Chips become a 2 by 2 grid; the hero breaks as "Hello," / "I'm Justin."

## Services (`/services`) — `Services.html`

Page-Hero "Have a project?" · Spec-Row (Hourly rate, Initial consult, Hosting, Out of scope) · Statement · Button "Start a project" · Section "[01] What are you looking for?" with four Package-Rows · Section "[02] Ongoing support" with three Offer-Cards · Section "[03] The fine print" · Cta-Band

## Projects (`/projects`) — `Work.html`

Page-Hero "Selected work." · intro line · Case-Study rows · Cta-Band.
Rows 01 (Cox Communications) and 02 (Sagepath) are real. Rows 03 and 04 are invented placeholders.

## Project detail (`/projects/[slug]`) — `Project-Cox.html`

Page-Strip as breadcrumb with a back link · Page-Hero (client name) · Spec-Row (Role, Team, Scope, Projects) · Statement · one section per sub-project, each with Section-Header, title, summary and Gallery · Cta-Band.
All images are FPO.

## About (`/about`) — `About.html`

Page-Hero "About Justin." · Spec-Row · Statement · "[01] Profile" (Figure `--square` with the portrait, bio) · "[02] Experience" (seven Experience-Rows) · "[03] Toolbox" (three groups of Tags) · "[04] Philanthropy" (three Info-Cards) · "[05] Other ventures" (two Info-Cards) · Cta-Band

## Philanthropy (`/philanthropy`) — `Philanthropy.html`

Page-Hero "Giving back." · Spec-Row · Statement · "[01] The foundation" (Figure, text, "Learn more" Button to thebannister.foundation) · "[02] The story" (three Timeline-Rows) · "[03] Scholarship recipients" (two Info-Cards) · Cta-Band

## Contact (`/contact`) — `Contact.html`

Page-Hero "Let's chat." · Spec-Row (Email, Phone, Reply time, Local time) · "[01] The brief" (intro beside a form of four Fields plus an optional package Toggle-Group) · "[02] What happens next" (three Info-Cards) · "[03] Elsewhere" (three Link-Rows). No Cta-Band.

## Legal (`/privacy`, `/terms`) — `Legal.html`

Page-Hero · Toc beside a column of Legal-Sections. Body text is placeholder prompts, not a policy.

## Not found (404) — `Not-Found.html`

Page-Hero "404." · "This page isn't on the drawing." · two Buttons

## Start a project (modal)

- `Start-A-Project.html`: Modal with twelve fields, File-Drop, Price-Row ($125.00), Checkbox, submit "Hit submit"
- `Start-A-Project-Errors.html`: Form-Alert plus Field-Error on Last name, Email and the terms Checkbox
- `Start-A-Project-Sent.html`: Confirmation

## Other references in `reference/pages/`

- `Menu-Mobile.html`, `Nav-States.html`, `Nav-States-Mobile.html`, `Progress-Ruler.html`: state sheets for navigation and the ruler
- `Main.html`, `Logo-Usage.html`, `Wordmark-Vector.html`, `Applications.html`: brand sheets
