# Uplift the homepage and case studies (learning from abadiguard.com)

## What makes the reference work
- A bold, personal opening line with a sharp point of view, then one proof line ("+12 years | 5 zero to ones").
- A real photo of the designer at work, not only screens, which builds trust.
- A short "how I work" story in 3 steps that the visitor scrolls through.
- Case cards with a punchy, benefit-led title ("Making complexity feel human"), one-line subtitle and topic tags.
- Case studies read like a story: one-sentence role up front, then short chapters labelled "The challenge / The thinking / The solution / Gaps closed", each with a two-line heading and one strong image, with captions pointing at parts of the screen.

## Homepage changes
1. Hero: keep the current headline and collage; add one proof line under the intro ("15+ years · Head of Design · Enterprise & B2B") and a short "Currently" line (available for consulting).
2. Company strip: show it as "Leading design at" with the existing names, styled as a quiet row.
3. Selected work cards: give each project a benefit-led title above the project name (e.g. Views: "From an ocean of data to decisions in minutes"; Resilient communications: "Making a QA tool a product people can buy"), a one-line subtitle and topic tags. Goal/outcome blocks stay.
4. New "How I work" section in 3 steps (Find the real problem → Connect user, business and tech → Support the build and scale), with a gentle reveal as each step scrolls in. No scroll-hijacking.
5. About: add a short "working with teams" moment using your portrait; optional second photo if you have one of you at work.
6. Contact: a clearer final call ("Have a complex product? Let's make it clear.") with the existing Schedule a Consultation button.

## Case study changes (both)
- Open with one sentence on your role and how long, then the existing goal/outcome summary.
- Rename sections into story chapters: The challenge · The thinking · The solution · What changed (Views) / Where it's heading (Resilient communications — no outcome claims, still in development).
- Two-line headings with one pink keyword, shorter paragraphs, one hero image per chapter.
- Annotated screens: small numbered markers on key images with a legend beside them (e.g. Views dashboard: filters, widgets, sharing).
- Sticky chapter navigation on desktop showing where the reader is, plus reading progress.
- End with "Next case study" card so readers move between projects.

## Kept as is
All existing text facts, numbers, images, videos, the confidentiality rules (blurred/redacted screens, no client name), light theme and pink.

## Questions for later
- A photo of you working with a team (whiteboard, workshop) would strengthen About and case-study openings; I'll leave a spot out until you send one.

## Technical details
- New `HowIWork.tsx` (IntersectionObserver reveal, respects reduced motion), inserted between Gallery and About in Index.tsx.
- Projects.tsx: add `headline`, `subtitle`, `tags` per card.
- New shared `CaseChapter` (eyebrow + two-line heading + body + media) and `AnnotatedImage` (positioned numbered markers + legend) and `ChapterNav` (sticky, IntersectionObserver) used by CaseStudy.tsx and CommtactCaseStudy.tsx; existing data reused. Views features keep their current row/grid layouts.
- `NextCase` component at the end of each case study.
- Styling via existing tokens in index.css.
