import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import SectionLabel from "@/components/SectionLabel";
import ChapterNav from "@/components/ChapterNav";
import CaseOverview from "@/components/CaseOverview";
import DecisionBlock from "@/components/DecisionBlock";
import NextCase from "@/components/NextCase";
import { useReveal } from "@/hooks/use-reveal";
import FlexMobileGallery from "@/components/flex/FlexMobileGallery";
import { FlexCustomQuoteScreen, FlexHeroVisual, FlexMiniSizeScreen, FlexRoundTripsScreen } from "@/components/flex/FlexScreens";
import { FormField, HintBox, MiniCalendar, OptionRow, PricePill, PrimaryButton, SkipLink } from "@/components/flex/FlexUI";
import flexBefore from "@/assets/flex-before.webp.asset.json";

const problems = [
  ["Everything at once", "Every question was visible from the start, so the page felt long and heavy before anyone had chosen anything."],
  ["Price came last", "Monthly prices were hidden behind a pop-up and a \"What size is best for me?\" link. Visitors left to find a price somewhere else."],
  ["Buttons with no hierarchy", "\"Flex me!\", \"Yes please\", \"Keep\", \"Store\", \"Clear\". Playful labels with equal weight made it hard to tell what was chosen and what came next."],
  ["Questions that didn't apply", "Everyone saw every step, even ones that only made sense for some people, like pick-up and delivery for trailers kept at home."],
];

const flow = [
  { title: "Size", caption: "How much space?", kind: "core", note: "Custom → quote request" },
  { title: "Period", caption: "How long?", kind: "core" },
  { title: "Location", caption: "At home or with us?", kind: "core" },
  { title: "Round trips", caption: "Bring it back to me", kind: "conditional", note: "Only for certified locations" },
  { title: "Loading help", caption: "Optional, skippable", kind: "conditional" },
  { title: "Protection", caption: "Optional, add later", kind: "conditional" },
  { title: "Date & time", caption: "Delivery window", kind: "step" },
  { title: "Address", caption: "Zip pre-filled", kind: "step" },
  { title: "Checkout", caption: "Review and pay", kind: "core" },
];

const decisions = [
  {
    title: "Show the price up front",
    problem: "We debated whether to show prices at all on the first screen. Price is the first thing people want to know, so each size now shows a \"from\" monthly price right on the card.",
    decision: "The \"what size is best for me?\" pop-up was removed. Instead, each size is described the way people think about it, as a 1, 2 or 4 bedroom home, and the most popular size is marked so undecided visitors have a safe default.",
    visual: <FlexMiniSizeScreen />,
    tone: "yellow",
  },
  {
    title: "Speaking the customer's language",
    problem: "Internally, a round trip of the trailer was called a \"summon\". It is not a word customers use, and it hid a simple idea: we bring your Flex back to you, then take it away again.",
    decision: "We renamed the step to pick-up and delivery, and answered a question users raised: what does a single trip cost? That price now sits under the bundles.",
    visual: <FlexRoundTripsScreen />,
    tone: "grey",
  },
  {
    title: "Custom gets its own path",
    problem: "Larger or unusual jobs, like an office move or a renovation, don't fit a price card. The old \"Need more space?\" button sent them into the same flow as everyone else.",
    decision: "Now \"Custom\" opens a short contact path: name, email, phone and an optional free-text box to describe the job. A person on the Flex team follows up with a quote, and the standard flow stays short for everyone else.",
    visual: <FlexCustomQuoteScreen />,
    tone: "yellow",
  },
];

const DetailCard = ({ tag, title, body, children }: { tag: string; title: string; body: string; children: ReactNode }) => (
  <article className="flex-detail-card">
    <div className="flex-detail-mockup"><span className="flex-callout">{tag}</span>{children}</div>
    <h3>{title}</h3>
    <p>{body}</p>
  </article>
);

const SectionHeading = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="flex-section-heading">
    <h2 className="type-section">{title}</h2>
    <div className="flex-section-copy">{children}</div>
  </div>
);

const FlexCaseStudy = () => {
  const revealRef = useReveal<HTMLElement>();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const previousTitle = document.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = "Flex — Making storage feel effortless — Inbal Ort";
    if (description) description.content = "Flex case study: redesigning a storage trailer booking flow into a guided, one-question-at-a-time experience.";
    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background flex-case">
      <Header />
      <ChapterNav />
      <main ref={revealRef}>
        <section className="flex-hero">
          <div className="wrap">
            <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10">
              <ArrowLeft className="w-4 h-4" />Back to all work
            </Link>
            <p className="label text-primary mb-6">Case study · Flex</p>
            <h1 className="hero-title max-w-5xl mb-10">Making storage feel effortless</h1>
            <div className="flex-hero-intro">
              <p className="type-lede text-soft">Flex rents smart storage trailers that arrive at your door. You pack at your own pace, then keep the trailer on your property or have it taken to a certified Flex location. The booking flow is where a curious visitor turns into a customer.</p>
              <CaseOverview className="flex-case-overview md:grid-cols-2" items={[
                ["My role", "Product strategy, UX and UI"],
                ["Platform", "Desktop and mobile web"],
                ["Scope", "Quote and booking flow"],
                ["Year", "2022"],
              ]} />
            </div>
          </div>
          <div className="flex-hero-stage"><div className="wrap"><FlexHeroVisual /></div></div>
        </section>

        <section className="section border-t border-border">
          <div className="wrap" data-reveal>
            <SectionLabel n="01" chapter="The challenge">Context</SectionLabel>
            <SectionHeading title="One long page, too many decisions">
              <p>The original booking lived on a single scrolling page. Size, location, loading help, protection, address and date were stacked one under the other, each with its own yellow button. People had to make seven decisions before they saw what they'd pay.</p>
              <p>Flex needed a flow that felt as easy as the product itself: fast for people who already knew what they wanted, and reassuring for people who were still working it out.</p>
            </SectionHeading>
            <div className="flex-challenge-grid">
              <figure>
                <div className="flex-before-shot" tabIndex={0} role="region" aria-label="Original Flex booking page. Scroll to see the full page.">
                  <img src={flexBefore.url} alt="The original Flex booking page: every question stacked on one long scrolling page" />
                </div>
                <figcaption>The original booking page, scroll to see all of it.</figcaption>
              </figure>
              <div className="flex-problem-list">
                {problems.map(([title, body], index) => (
                  <article key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{body}</p></div></article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section border-t border-border">
          <div className="wrap" data-reveal>
            <SectionLabel n="02" chapter="The flow">Flow architecture</SectionLabel>
            <SectionHeading title="One question at a time">
              <p>I broke the page into a guided sequence where each screen asks one clear question with a short reassurance line under it. A summary panel keeps the running monthly price in view, so the cost is never a surprise.</p>
              <p>The flow also adapts. Steps that only apply to some people appear only for them, and anything optional can be skipped and added later.</p>
            </SectionHeading>
            <div className="flex-flow-grid">
              {flow.map((item) => (
                <div className={`flex-flow-item is-${item.kind}`} key={item.title}>
                  <div className="flex-flow-tile">{item.title}</div>
                  <p>{item.caption}</p>
                  {item.note && <span>{item.note}</span>}
                </div>
              ))}
            </div>
            <div className="flex-flow-legend" aria-label="Flow legend">
              <span className="is-core">Core decision</span><span className="is-step">Step</span><span className="is-conditional">Shown only when relevant</span>
            </div>
          </div>
        </section>

        <section className="section border-t border-border">
          <div className="wrap" data-reveal>
            <SectionLabel n="03" chapter="The solution">Key design decisions</SectionLabel>
            <SectionHeading title="Turning feedback into product choices">
              <p>Every screen went through rounds of review notes with the Flex team. Those notes shaped the biggest changes.</p>
            </SectionHeading>
            <div className="flex-decision-list">
              {decisions.map((item, index) => (
                <article className="flex-decision-row" key={item.title}>
                  <div className={index % 2 ? "lg:order-2" : undefined}>
                    <p className="flex-decision-number text-primary mb-4">Decision #{index + 1}</p>
                    <h3>{item.title}</h3>
                    <DecisionBlock problem={item.problem} decision={item.decision} labels={{ problem: "Review notes", decision: "Product choice" }} />
                  </div>
                  <div className={`flex-decision-visual is-${item.tone}`}>{item.visual}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section border-t border-border">
          <div className="wrap" data-reveal>
            <SectionLabel n="04" chapter="Thoughtful UX">Interaction details</SectionLabel>
            <SectionHeading title="Small details that keep people moving">
              <p>Most of the work was in the small moments where people hesitate: a commitment that feels too big, a cost they don't expect, or a form field they shouldn't have to fill in.</p>
            </SectionHeading>
            <div className="flex-detail-grid">
              <DetailCard tag="Lower stakes" title="Reassure before asking" body="Each question carries one calm line under it, like the promise to lower the rate if people use less space. It takes the pressure off choosing a size.">
                <p className="flex-detail-question">How much space do you need?</p><HintBox>Not sure? We'll lower your rate automatically if you use less.</HintBox>
              </DetailCard>
              <DetailCard tag="Clear trade-off" title="Free is a real option" body="Keeping the trailer at home costs nothing, and that is stated on the card. The certified location shows its monthly cost beside it, so the trade-off is clear.">
                <p className="flex-detail-question">Where should your Flex stay?</p><div className="flex-two-options"><OptionRow title="My property" price={<PricePill>Free</PricePill>} selected /><OptionRow title="Certified Flex location" price={<PricePill>Monthly fee</PricePill>} /></div>
              </DetailCard>
              <DetailCard tag="No dead ends" title="Add-ons that can wait" body="Loading help and contents protection are optional. A Skip link and a short note that they can be added later stop people from feeling stuck on a decision.">
                <OptionRow title="Basic" subtitle="Up to $2,500 coverage" price={<PricePill>$30/mo</PricePill>} /><OptionRow title="Standard" subtitle="Up to $5,000 coverage" badge="Best value" price={<PricePill>$50/mo</PricePill>} selected /><SkipLink>Skip, I'll add it later</SkipLink>
              </DetailCard>
              <DetailCard tag="One glance" title="Only the dates that work" body="Unavailable days are faded rather than hidden, and time windows sit right next to the calendar. A note explains that pick-up is scheduled later, once the Flex arrives.">
                <MiniCalendar />
              </DetailCard>
              <DetailCard tag="Less typing" title="Never ask twice" body="The zip code entered at the start of the visit is filled in on the address step, and the apartment field is optional, so the last form is the shortest one.">
                <FormField>Full name</FormField><FormField>Street address, city</FormField><div className="flex-two-options"><FormField>Apt (optional)</FormField><FormField prefilled>33131</FormField></div><PrimaryButton fullWidth>Continue to checkout</PrimaryButton>
              </DetailCard>
              <DetailCard tag="Visible savings" title="Rewarding commitment" body="Longer storage periods show their savings as a plain percentage, and the best-value option is marked, so the discount reads as a benefit rather than fine print.">
                <OptionRow title="Month to month" subtitle="Cancel anytime" /><OptionRow title="4+ months" subtitle="Save 12%" /><OptionRow title="8+ months" subtitle="Save 20%" badge="Best value" selected />
              </DetailCard>
            </div>
          </div>
        </section>

        <section className="section flex-mobile-band">
          <div className="wrap" data-reveal><FlexMobileGallery /></div>
        </section>

        <section className="section flex-next-band">
          <div className="wrap" data-reveal>
            <SectionLabel n="06" chapter="What's next">Future testing</SectionLabel>
            <SectionHeading title="Measure, learn, refine">
              <p>A booking flow is never finished. The open questions from the design rounds became the plan for what to test once the new flow was live.</p>
            </SectionHeading>
            <div className="flex-next-grid">
              <article><h3>Where do people stop?</h3><p>Track drop-off on each step, especially the add-ons, to see whether optional steps slow people down or help them decide.</p></article>
              <article><h3>Date at checkout?</h3><p>Test moving the delivery date and pick-up trips into checkout, so the flow ends sooner and scheduling happens once people have committed.</p></article>
              <article><h3>What do people call it?</h3><p>Keep listening to calls and chats, and keep renaming anything customers have to ask about.</p></article>
            </div>
          </div>
        </section>

        <div className="pt-20"><NextCase to="/case-study/views" headline="From an ocean of data to decisions in minutes" name="Views · Marketing intelligence" /></div>
        <Contact backLink />
      </main>
      <Footer />
    </div>
  );
};

export default FlexCaseStudy;
