# Presentation architecture
- Keep portfolio visual roles in global CSS tokens and shared component styles so the homepage and case study remain consistent.
- Use existing product screenshots for portfolio imagery; preserve case-study data and media when changing presentation.
- Load web fonts through a document stylesheet link at startup, not a remote CSS import, to avoid compiler resolution failures.

- Use a shared goal/outcome summary with a configurable second-column label so in-progress design work stays distinct from measured results.
- Public legacy imagery uses permanently blurred asset copies, not CSS-only blur, so downloading current images cannot reveal details.
- Keep the interface reveal in its own accessible slider component, with complete before/after controls and a fictional-after disclosure.

- Keep confidential exports outside the project; publish only reviewed raster-redacted captures and isolated, generic interactive adaptations so original data and code never reach the browser.

- Case-study chapters come from SectionLabel `chapter` props; ChapterNav builds the sticky nav from them, so label sections instead of hardcoding nav lists.
- Both case studies open with CaseOverview and present decisions with DecisionBlock (problem / decision / why, empty rows omitted) so they read as one framework; never invent a missing "why".
- Scroll reveals use the `useReveal` hook with `data-reveal` attributes; reduced-motion handling lives in the shared CSS, not per component.
- Views video ids live in the `VIDEO` map and each feature declares its own `layout`, so reordering never changes prominence or duplicates a clip.
- Polished Views screenshots use CDN asset pointers, retain their originals, and offer a labeled full-size image link so small portfolio previews remain inspectable.
- Flex product exhibits compose reusable components from `src/components/flex/`; keep yellow/navy brand tokens scoped to Flex and future tests distinct from measured outcomes so screens stay editable and no results are invented.
- Flex typography follows the supplied HTML reference: Archivo for headings and key product UI text, Instrument Sans for body copy, with its responsive type scale scoped to Flex content and exhibits; shared portfolio casing retains Inter Tight.
- Keep the portfolio casing (navigation, homepage chrome, shared controls, frames, contact and footer) strictly monochrome black, white and grey; preserve project brand colors inside case studies, reconstructed product screens, screenshots and videos.
