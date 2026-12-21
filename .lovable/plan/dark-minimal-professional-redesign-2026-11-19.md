# Dark, minimal professional redesign

Rebuild the homepage and the Views case study in a dark, minimal style. All existing text, images, videos and both pages stay; layout and styling change.

## Look and feel
- Near-black background (#0E0E10), dark card surfaces, thin grey borders, light text, one soft-blue accent (#8EA2FF).
- Fonts: Inter Tight (headings), Inter (body), JetBrains Mono (small uppercase labels).
- 1200px max width, generous 120px spacing, 20px rounded cards, pill buttons, no gradients or shadows.
- Numbered section labels ("01 — Selected work", ...). Everything stacks on mobile.

## Homepage order
1. Sticky blurred nav: "Inbal Ort." + Work, Services, About, white "Book a call" pill. Floating WhatsApp button removed.
2. Hero with new headline, paragraph, two buttons, and a side card (Based in / Available with green dot).
3. "Previously at" strip: Microsoft, Outbrain, Bidalgo (acq. by ironSource), Treato.
4. Selected work: featured Views card with 2x2 metrics and tags, then 3 project cards from gallery images + link to full gallery.
5. How I can help: 3 service cards (middle one highlighted "Most requested").
6. Process: existing 6 steps as numbered row.
7. About: short bio + Download CV, 4 approach principles in a 2x2 grid.
8. Contact card: email, LinkedIn, WhatsApp buttons.
9. Footer "© 2026 Inbal Ort".

## Case study page
Restructured per brief: hero + meta row, full-width image, 4 metrics, problem/did/outcome summary, 01 Context, goal, 02 Research, 03 Key design decisions (3 alternating rows + 4-item grid, keeping current YouTube videos and images), 04 customer quotes, 05 What I learned, contact card + "Back to all work".

## Fixes
- Email link becomes mailto:inbalort@gmail.com; placeholder phone link removed; same footer on every page.

## Placeholders to confirm afterwards
- "Book a call" / "Book a 20-min intro": will point to email (or WhatsApp) until you share a booking link.
- "Download CV": needs your PDF; button hidden until uploaded.
- Customer quotes, "What I learned", service bullets and the 3 project card descriptions: I'll draft from existing content where missing and flag them for your review.

## Technical details
- Update color tokens/fonts in index.css and tailwind config (dark as default), radius 20px.
- New/rewritten components: Header, Hero, ClientsStrip, Projects, Services, UXProcess, About, Contact, Footer; remove WhatsAppButton from Index; Approach merged into About.
- Rewrite CaseStudy.tsx layout reusing its existing data, images and youtubeId embeds.
