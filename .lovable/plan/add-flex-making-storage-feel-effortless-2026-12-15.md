# Add Flex — Making storage feel effortless

## Current state and approach

- The published portfolio currently has one full case study, Views, at `/case-study/views`, and one corresponding homepage project card.
- The site already provides the shared pieces Flex should use: `Header`, `Footer`, `Contact`, `CaseOverview`, `DecisionBlock`, `SectionLabel`, `ChapterNav`, `NextCase`, scroll reveals and the light Inter Tight / pink visual system.
- The supplied Flex brief contains all page copy and product-screen specifications. Its standalone HTML also includes the original long booking-page screenshot as an embedded WebP, so that image can be reused without waiting for another upload.
- Build Flex as a native portfolio page, not an iframe or a copy of the standalone HTML. Keep Views first and place Flex second in Selected work. The removed Resilient communications case study stays removed.

## Homepage integration

Add a second Selected work card using the existing `CardBody` and `project-card` pattern:

- Context: Flex and portable storage.
- Benefit-led title: **Making storage feel effortless**.
- Role: **Product strategy, UX and UI**.
- Challenge: the original booking stacked seven decisions on one long page and revealed monthly pricing too late.
- Goal: make booking fast for people who know what they want and reassuring for people still working it out.
- Second column label: **Design focus**, not Outcome. Describe the guided flow, visible pricing and relevant steps without claiming measured results.
- Link to `/case-study/flex` with the existing “Read the case study” treatment.
- Thumbnail: a crop of the same React hero mockup used on the Flex page, rather than a unrelated stock image or a second independently designed screen.

The Views card, its metrics and all other homepage sections remain unchanged.

## Flex case study page

Create `/case-study/flex`, following the portfolio’s existing case-study URL pattern rather than adding a separate `/flex` route.

Use the supplied copy exactly, with the current portfolio typography and spacing. Do not import the reference page’s Archivo or Instrument Sans fonts, dark-mode theme or global styles. Flex yellow `#FFC800` and navy `#1D2140` are scoped to Flex mockups, section markers and the two accent bands; portfolio navigation and shared controls retain the existing pink accent.

### 1. Hero

- Back to all work link, “Case study · Flex” label and **Making storage feel effortless** heading.
- Supplied introduction and four facts: role, platform, scope and 2022.
- Use `CaseOverview` for the facts, with a compact 2×2 presentation that fits the hero.
- Build the desktop size-selection screen in a browser frame, including the four size cards, selected popular size, price summary and Continue treatment.
- Add the overlapping, slightly tilted phone showing storage-period options.
- Place the lower portion of the visual over a full-width Flex-yellow band.
- On smaller screens, remove the overlapping phone and summary, retain the core browser mockup and reduce the size options to a readable 2×2 grid.

### 2. The challenge — One long page, too many decisions

- Use both supplied paragraphs and the four numbered problem cards without adding research claims.
- Extract the original booking capture embedded in the supplied HTML and publish it as a CDN asset.
- Present it in the specified narrow, bordered, internally scrolling figure with its caption and descriptive alt text.

### 3. The flow — One question at a time

- Use the supplied explanation of the guided sequence, persistent price summary, conditional steps and skippable optional decisions.
- Build all nine flow tiles and their captions: Size, Period, Location, Round trips, Loading help, Protection, Date & time, Address and Checkout.
- Preserve the yellow core steps, grey regular steps, dashed conditional steps, two dashed notes and the legend.
- Lay out nine tiles across wide screens, three per row on tablets and two per row on phones.

### 4. Design decisions — Turning feedback into product choices

Create three alternating content/visual rows using the existing `DecisionBlock` framework, with empty rows omitted rather than inventing missing rationale:

1. **Show the price up front** — yellow visual panel with the three priced size cards and the popular selection.
2. **Speaking the customer’s language** — grey before/after terminology grid, round-trip bundles and the single-trip price hint.
3. **Custom gets its own path** — yellow visual panel with the short Flexpert quote-request form.

Use only the supplied review notes and product choices. Do not turn the designs into claims about conversion, validation or live performance.

### 5. Thoughtful UX — Small details that keep people moving

Build the six supplied cards in a 3 / 2 / 1-column responsive grid:

- Reassure before asking.
- Free is a real option.
- Add-ons that can wait.
- Only the dates that work.
- Never ask twice.
- Rewarding commitment.

Each card keeps its mini React mockup, yellow callout, title and exact supporting copy.

### 6. Mobile first — Built for the thumb

- Use a full-width navy band with white text and yellow accents.
- Build five phone screens: size, location, loading help, delivery date/time and address.
- Put them in a horizontal scroll-snap gallery with previous/next buttons, swipe/trackpad scrolling and left/right keyboard support.
- Keep the primary action in a consistent bottom position within each phone and preserve the optional Skip treatment.
- Respect reduced motion by making gallery navigation immediate rather than smoothly animated. This gallery is manually controlled; do not make it auto-roll.

### 7. What’s next — Measure, learn, refine

- Use the full-width yellow band and the three supplied future-testing cards.
- Keep these explicitly framed as open questions and future measurement, not achieved outcomes.

### Shared page ending and metadata

- Add `NextCase` links between the two published studies: Views points to Flex, and Flex points back to Views.
- Retain the shared Contact area, back-to-work behavior and Footer.
- Set the page title to “Flex — Making storage feel effortless — Inbal Ort”.
- Set the supplied meta description: “Flex case study: redesigning a storage trailer booking flow into a guided, one-question-at-a-time experience.”
- Restore the previous metadata when leaving the page.

## Reusable Flex product UI

Build the screens as accessible React components with real text, not flattened AI-generated imagery. Organize them under `src/components/flex/`:

- Primitives: `FlexLogo`, `BrowserFrame`, `PhoneFrame`, `FlexTopBar`, `OptionCard`, `OptionRow`, `PricePill`, `HintBox`, `PrimaryButton`, `SkipLink`, `TrailerDrawing`, `SummaryPanel`, `MiniCalendar` and `FormField`.
- Composed screens: size, period, location, loading, protection, scheduling, address and custom quote request.
- A shared hero composition that can also supply the homepage card crop.

The mockups are visual case-study exhibits, so their apparent product controls should not pretend to submit forms or take payments. Only the actual gallery and portfolio navigation controls are interactive. Product-screen text remains available to assistive technology, and decorative trailer SVGs are hidden from screen readers.

## Technical details

- Add `src/pages/FlexCaseStudy.tsx` and register its specific route in `src/App.tsx`; leave the existing Views data-driven page intact.
- Extend shared components only where useful for Flex, such as an optional square `SectionLabel` marker and a layout option for `CaseOverview`; existing Views rendering must remain unchanged.
- Add Flex-specific chapter names through `SectionLabel` props so `ChapterNav` continues to derive its navigation from the page rather than a separate hardcoded list.
- Scope Flex colors and mockup styling under Flex classes/tokens in `src/index.css`. Mockup surfaces stay white with dark text.
- Reuse `useReveal` and the existing reduced-motion CSS; add no new animation system or carousel dependency.
- Extract the supplied embedded WebP to a temporary file during implementation, create `src/assets/flex-before.webp.asset.json` with `lovable-assets`, and keep the binary out of the repository.
- Update the roadmap and project documentation after implementation. Record Flex’s 2022 role/scope and the rule that its supplied material contains future tests, not measured outcomes, in project memory.

## Verification

- Confirm the homepage shows Views then Flex, and that both cards open the correct pages.
- Check Views → Flex and Flex → Views navigation, Back to all work, shared header/footer/contact links and metadata.
- Verify every supplied section, fact, price, option, caption and future-testing card against the brief; check that no outcome claims were introduced.
- Test at desktop, tablet and phone widths, including the hero simplification, flow grid, decision rows, UX cards and accent bands.
- Exercise the original screenshot’s internal scrolling and the mobile gallery’s buttons, keyboard navigation and manual scrolling.
- Check keyboard focus, readable contrast, reduced-motion behavior, horizontal page overflow and browser runtime errors.
- Review the final build result and confirm the existing Views case study and homepage remain intact.
