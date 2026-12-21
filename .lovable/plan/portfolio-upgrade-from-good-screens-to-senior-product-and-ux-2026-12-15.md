# Portfolio upgrade: from "good screens" to "senior product and UX leader"

## Diagnosis of the current site

What already works and stays:

- Light, airy look with the pink accent and the current typography.
- Two strong projects, each with a bold goal and result, and real Views numbers (+20% MRR, +35% users, 87% adoption, 52% built their own views).
- The Resilient communications story: before/after slider, anonymised screens, live design-system exhibit, honest "in development" status.
- Views videos, customer quotes, research images and roadmap.
- The past-work gallery, portrait, CV download, and email / LinkedIn / WhatsApp links.

What is weak today:

1. **Positioning.** The headline says what you do, but nowhere near the top does it say who you are: no name next to a title, and no mention that you lead product strategy as well as design.
2. **Paths from the first screen.** The top of the page leads to work and a consultation only. CV and contact are a long scroll away, and on phones the menu links (Work, About) disappear completely.
3. **Experience is invisible.** Your career appears only as a row of company names. A recruiter cannot see roles, years or scope without downloading the CV. The row's label, "Leading design at", is also not accurate for every company on it.
4. **Project cards are uneven.** The Views card shows your role; the Resilient communications card shows no role or industry. Neither says what made the problem hard.
5. **Views reads as a feature tour.** Eight features are described one after another, without the decision or trade-off behind each. The result is repeated four times before the story begins (summary, number tiles, a sentence, then "The outcome" column), and the page title is just "Views".
6. **The gallery has no context.** Ten nice shots, but no company, industry grouping or role, so it shows breadth of screens rather than breadth of problems.
7. **Small quality issues.** Two Views features play the same video; heading order on the project cards is reversed for screen readers; the "case study not found" page is unstyled.

## What will change

### Homepage

Updated order: Hero, Selected work, Experience (new), How I work, More work (gallery), About, Contact.

- **Hero.** Add one line of identity above the headline: "Inbal Ort — Product strategy and UX leader". Keep the headline, intro, image collage and the two buttons. Add two quiet text links beside the buttons: "Download CV" and "About me". No other small strings come back.
- **Menu.** Work, Experience, About, Contact, plus the consultation button. On phones, a simple menu button opens the same links.
- **Company row.** Folded into the new Experience section, so the names appear once with context instead of twice.
- **Selected work cards.** Both cards follow one pattern: industry and your role on one line, the benefit-led title, the challenge in one sentence, then Goal and Outcome (or Design focus), and one clear link. Views keeps its four numbers. Resilient communications gains "Product & UX · Defense communications" and stays anonymous.
- **Experience (new).** A compact timeline taken only from your CV:
  - 2023–present — Independent consulting, product design and product management
  - 2018–2022 — Bidalgo (acquired by ironSource), VP Product Strategy and Head of Product Design
  - 2015–2017 — Treato, Head of Product Design and Product Manager
  - 2014–2015 — Outbrain, Product Design Consultant
  - 2008–2013 — Microsoft R&D Israel, Innovation Labs, Product Designer; co-author of five patents
  
  Each entry gets one line on what you owned. Beside it, a short "What I lead" list from your CV's core expertise (research, information architecture, interaction design, design systems, product strategy and roadmaps).
- **More work (gallery).** Same shots and movement, retitled to show breadth across industries, with the industry tag made the main label on each shot.
- **About.** Keeps the portrait, bio, four principles and CV button; the career sentence is shortened because the timeline now carries it.
- **Contact.** Adds a "Download CV" button next to consultation, email, LinkedIn and WhatsApp.

### Views case study

- Title becomes the benefit, "From an ocean of data to decisions in minutes", with "Views · Bidalgo" as the label above it.
- An overview block up front: company, industry, your role, scope, team, timeline.
- The result appears once at the top (summary and number tiles) and once in "What changed". The repeated sentence and the "The outcome" column are removed.
- "Key design decisions" is restructured so each item reads as **the problem → what we decided → why**, using only wording already in your text. All images and videos stay.
- The duplicated widget video is shown once.

### Resilient communications case study

- Same overview block as Views, so both case studies open the same way.
- Section headings and order stay. The four "proposed direction" items get the same problem → decision → why layout as Views so the two pages feel like one framework.
- No outcome claims are added, and nothing confidential is added.

### Look and motion

- More white space between homepage sections and a steadier grid, so each section has one clear focal point.
- Project images get a gentle reveal as they scroll in and a subtle lift on hover.
- Clear "current page section" state in the menu.
- All motion switches off for visitors who ask for reduced motion.

### Checks after building

- Every menu link, both project cards, next-case links, back links, CV download, email, LinkedIn and WhatsApp.
- Desktop, tablet and phone widths, including the new phone menu.
- Keyboard use, visible focus, heading order, image descriptions and text contrast.
- A read-through as a Head of Design, a product manager and a recruiter with 30 seconds, then fixes for what still falls short.

## Content gaps that need your input

These will be left as they are and listed again after the build; nothing will be invented.

- **Consulting clients.** Your CV names Commtact, WeAgri, Nexus.Security, SafeBase and GlassWing. The timeline will name none of them unless you say which can appear. Naming Commtact there would reveal who the anonymous case study is about.
- **Portnox** is on the site's company row but not in the CV. It will be kept in the row of names only.
- **Bidalgo title.** The CV says "VP Product Strategy & Head of Product Design"; the site says "Head of Design". The plan uses the CV title in the timeline and leaves the Views page as "Head of Design" unless you want both aligned.
- **Adoption figure.** The CV says 90% of existing clients; the site says 87%. The site keeps 87% until you confirm.
- **Trade-offs in Views.** Where your existing text does not state why a decision was made, the "why" line is left out rather than written for you. A sentence from you per feature would strengthen it.
- **Resilient communications timeline and team** are unknown and will not be shown.

## Technical details

- New components: `Experience.tsx` (timeline + capabilities, replaces `ClientsStrip` on the homepage), `CaseOverview.tsx` (shared overview block for both case studies), `DecisionBlock.tsx` (problem / decision / why layout), and a small `useReveal` hook extracted from `HowIWork.tsx` for scroll reveals.
- `Header.tsx`: add Experience and Contact links, active-section state via IntersectionObserver, and a phone menu using the existing sheet component.
- `Projects.tsx`: one shared card structure; fix heading order (h3 as the benefit title, label as a paragraph).
- `CaseStudy.tsx`: add optional `problem` / `decision` / `why` fields to features; store video references as ids and give the shared widget demo one named reference; give features an explicit layout role instead of deriving it from position.
- `Hero.tsx`, `Contact.tsx`, `About.tsx`, `Gallery.tsx`, `Index.tsx`, `NotFound.tsx`: copy, order and link changes described above. Section numbers come from `SectionLabel` and are renumbered.
- Spacing, reveal and hover rules go in `src/index.css` as shared tokens and classes; no new colours.
- Views figures stay as they are in the four places that show them; they are not consolidated in this pass.
- After approval: update the landing-page-structure, company-strip and header-footer memories to match, and add an AGENTS.md rule for the shared case-study overview and decision blocks.
