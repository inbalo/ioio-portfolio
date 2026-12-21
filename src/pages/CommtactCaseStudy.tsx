import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Braces, Code2, EyeOff, LockKeyhole, Network, PackageOpen, ScanLine, TestTube2, Users } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import ChapterNav from "@/components/ChapterNav";
import NextCase from "@/components/NextCase";
import SectionLabel from "@/components/SectionLabel";
import InterfaceComparison from "@/components/commtact/InterfaceComparison";
import CaseStudySummary from "@/components/CaseStudySummary";
import CaseOverview from "@/components/CaseOverview";
import DecisionBlock from "@/components/DecisionBlock";
import PublicScreenGallery from "@/components/commtact/PublicProductScreen";
import DesignSystemPlayground from "@/components/commtact/DesignSystemPlayground";
import publicMap from "@/assets/workspace-map-soft.webp.asset.json";
import publicList from "@/assets/workspace-list-soft.webp.asset.json";
import publicDetail from "@/assets/workspace-detail-soft.webp.asset.json";
import legacyConsole from "@/assets/legacy-console-soft.webp.asset.json";
import legacyConfiguration from "@/assets/legacy-configuration-soft.webp.asset.json";
import legacyFilters from "@/assets/legacy-filters-soft.webp.asset.json";

const shifts = [
  ["Engineering interface", "Customer-ready product"],
  ["Protocol-led screens", "Task-led workflows"],
  ["One-off solutions", "A shared design language"],
];

const lessons = [
  { icon: Code2, title: "Built around the system", text: "Screens exposed commands, reports and technical parameters directly, requiring users to understand the underlying protocol." },
  { icon: TestTube2, title: "Optimized for QA", text: "The interface supported testing and diagnosis well, but did not guide a new customer through everyday operational tasks." },
  { icon: Users, title: "Usability blocked sales", text: "Clients repeatedly fed back that the product was not usable. UI was no longer a supporting layer—it had become a buying criterion." },
];

const workstreams = [
  { n: "01", title: "Reframe the product", text: "Shift the conversation from exposing technical capabilities to helping people complete mission-critical workflows with confidence." },
  { n: "02", title: "Create a clear hierarchy", text: "Separate everyday operation from advanced configuration, making system status and the next meaningful action easier to understand." },
  { n: "03", title: "Build a shared language", text: "Use reusable patterns for navigation, status, configuration and data so teams can create consistent experiences across the product." },
  { n: "04", title: "Connect product and UX", text: "Align experience decisions with the new off-the-shelf strategy, treating usability as part of the product’s commercial value." },
];

const reviewFindings = [
  { title: "The object of work", observation: "The reviewed interface organizes information around individual devices. The review questions whether this matches the user's task.", direction: "Test a task-led model that makes relationships and their status easier to understand." },
  { title: "Meaningful status", observation: "A headline verdict is not clearly connected to its cause. Repeated emphasis makes important exceptions harder to distinguish.", direction: "Connect status to a reason and a next step; reserve emphasis for information that needs attention." },
  { title: "Consequential actions", observation: "Some configuration controls sit alongside monitoring information and apply changes immediately.", direction: "Separate observing from changing, and make the consequence of a significant action explicit." },
  { title: "Trust in information", observation: "The captures do not consistently distinguish current information from information that may be out of date.", direction: "Show freshness and unknown states instead of implying certainty when information is missing." },
];

const CommtactCaseStudy = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const previous = document.title;
    document.title = "Resilient Communications — Inbal Ort";
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ChapterNav />
      <main>
        <section className="commtact-hero">
          <div className="commtact-grid" aria-hidden="true" />
          <div className="wrap relative">
            <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-12"><ArrowLeft className="w-4 h-4" />Back to all work</Link>
            <div className="grid lg:grid-cols-[1.55fr_.75fr] gap-10 items-end mb-12">
              <div>
                <p className="label text-primary mb-6 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-primary" />Defense communications · NDA-conscious</p>
                <h1 className="hero-title max-w-5xl">Built for testing.<br /><span className="text-primary">Reimagined for people.</span></h1>
              </div>
              <p className="text-lg md:text-xl text-soft leading-relaxed lg:pb-3">Transforming an engineering-built QA interface into the foundation of a customer-ready, off-the-shelf product.</p>
            </div>
            <div className="mb-10">
              <CaseOverview items={[
                ["Company", "Confidential"],
                ["Industry", "Defense communications"],
                ["My role", "Product & UX"],
                ["Scope", "Workflows & design system"],
                ["Product shift", "API-first → Off-the-shelf"],
                ["Status", "In development"],
              ]} />
            </div>

          </div>
        </section>

        <CaseStudySummary
          goal="Make an engineering-built QA interface usable as a customer-facing, off-the-shelf product."
          outcomeLabel="Design focus"
          outcome="A task-led product direction and a shared design language for complex communications workflows."
          evidence="The project is still in development. Outcomes are not yet known; this case study documents the challenge and design work, not validated product or business results."
        />
        <section className="wrap py-12 md:py-16" aria-label="Interface comparison">
          <InterfaceComparison />
        </section>

        <section className="border-y border-border bg-surface">
          <div className="wrap grid md:grid-cols-3">
            {shifts.map(([from, to], i) => (
              <div key={from} className={`py-8 md:py-10 flex items-center gap-4 ${i > 0 ? "md:border-l md:border-border md:pl-10" : ""}`}>
                <div><p className="text-sm text-muted-foreground line-through decoration-border mb-2">{from}</p><p className="font-display text-xl md:text-2xl font-bold flex items-center gap-3"><ArrowRight size={19} className="text-primary shrink-0" />{to}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="section case-section">
          <div className="wrap">
            <SectionLabel n="01" chapter="The challenge">Context & challenge</SectionLabel>
            <div className="grid lg:grid-cols-[1.25fr_.75fr] gap-12 lg:gap-20 items-start mb-16">
              <h2 className="type-section">Proven technology. <span className="text-primary">An interface that blocked adoption.</span></h2>
              <div className="lg:pt-3">
                <p className="text-soft leading-relaxed mb-5">For years, the company sold advanced communication capabilities through clients’ APIs. The product UI received little strategic attention and evolved through development needs rather than customer workflows.</p>
                <p className="text-soft leading-relaxed">When the strategy shifted toward an off-the-shelf product, that inherited interface became a barrier to adoption—and ultimately, to sales.</p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {lessons.map(({ icon: Icon, title, text }, i) => (
                <article className="case-insight panel p-7 md:p-8" key={title}>
                  <div className="flex items-center justify-between mb-12"><Icon className="w-7 h-7 text-primary" strokeWidth={1.5} /><span className="font-mono text-xs text-muted-foreground">0{i + 1}</span></div>
                  <h3 className="text-2xl font-bold mb-4">{title}</h3><p className="text-sm text-muted-foreground leading-relaxed">{text}</p>
                </article>
              ))}
            </div>
            <div className="case-goal">
              <p className="label text-primary mb-5">Design objective</p>
              <p className="font-display text-2xl md:text-4xl font-bold leading-snug max-w-5xl">Turn deep technical capability into a product customers could understand, operate and trust—without diluting the power underneath.</p>
            </div>
          </div>
        </section>

        <section className="section border-t border-border case-section">
          <div className="wrap">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
              <div><SectionLabel n="02" chapter="The challenge">Evidence & problem definition</SectionLabel><h2 className="type-subsection">What the legacy UI revealed<span className="text-primary">.</span></h2></div>
              <p className="text-soft max-w-md">Legacy screenshots and the reported buying objections establish the starting problem. A supplied UX review adds observations of the evolving interface. Neither source is a completed user-validation study.</p>
            </div>
            <div className="legacy-gallery">
              <figure className="legacy-card legacy-card-wide">
                <div className="legacy-image"><img src={legacyFilters.url} alt="Permanently blurred legacy network filters table with network values obscured" loading="lazy" /></div>
                <figcaption><span className="legacy-number">01</span><div><h3>Data without hierarchy</h3><p>Dense tables expose every parameter at once, leaving users to construct their own mental model.</p></div></figcaption>
              </figure>
              <figure className="legacy-card">
                <div className="legacy-image"><img src={legacyConfiguration.url} alt="Permanently blurred legacy configuration dialog showing technical fields and dropdowns" loading="lazy" /></div>
                <figcaption><span className="legacy-number">02</span><div><h3>Configuration without guidance</h3><p>Technical options are presented equally, with little support for safe defaults or task progression.</p></div></figcaption>
              </figure>
              <figure className="legacy-card">
                <div className="legacy-image legacy-image-tall"><img src={legacyConsole.url} alt="Permanently blurred legacy operations console showing raw reports and configuration panels" loading="lazy" /></div>
                <figcaption><span className="legacy-number">03</span><div><h3>Status without a story</h3><p>Raw reports and values dominate the experience, while overall operational health is difficult to read at a glance.</p></div></figcaption>
              </figure>
            </div>
            <p className="label mt-5 flex items-center gap-2"><EyeOff size={14} />Original screens are permanently blurred and redacted. Product details are unreadable.</p>
          </div>
        </section>

        <section className="section border-t border-border case-section">
          <div className="wrap grid lg:grid-cols-[.8fr_1.2fr] gap-12 lg:gap-24">
            <div className="lg:sticky lg:top-28 self-start">
              <SectionLabel n="03" chapter="The thinking">Design approach · Product & UX</SectionLabel>
              <h2 className="type-subsection mb-6">From technical controls<br /><span className="text-primary">to operational workflows.</span></h2>
              <p className="text-soft leading-relaxed">My role connected product thinking with user experience: changing what the interface prioritized, how workflows were structured and how the design could scale.</p>
            </div>
            <div>
              {workstreams.map((item) => (
                <article className="case-workstream" key={item.n}>
                  <span className="font-mono text-sm text-primary">{item.n}</span>
                  <div><h3 className="text-2xl md:text-3xl font-bold mb-3">{item.title}</h3><p className="text-soft leading-relaxed max-w-2xl">{item.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section border-t border-border case-section">
          <div className="wrap">
            <SectionLabel n="04" chapter="The thinking">Review & design rationale</SectionLabel>
            <div className="grid lg:grid-cols-2 gap-10 mb-14">
              <h2 className="type-subsection">A clearer interface starts<br /><span className="text-primary">with a better model.</span></h2>
              <p className="text-soft leading-relaxed">The supplied review examines an in-development interface and design-system export. It separates what is visible from what is inferred, recommended or unknown. These anonymized themes preserve the reasoning without publishing internal technical details.</p>
            </div>
            <div className="review-findings">{reviewFindings.map(item => <article className="review-finding" key={item.title}><h3>{item.title}</h3><DecisionBlock problem={item.observation} decision={item.direction} labels={{ problem: "Review observation", decision: "Proposed direction" }} /></article>)}</div>
          </div>
        </section>

        <section className="section border-t border-border case-section">
          <div className="wrap">
            <SectionLabel n="05" chapter="The solution">Interface patterns</SectionLabel>
            <div className="grid lg:grid-cols-2 gap-10 mb-14"><h2 className="type-section">Complexity,<br /><span className="text-primary">given structure.</span></h2><p className="text-soft leading-relaxed lg:self-end">The supplied map, list and expanded-detail screens reveal a coordinated application frame. The public examples below adapt that structure with generic labels and fictional data. They are design-work specimens, not validated final screens.</p></div>
            <PublicScreenGallery />
            <div className="sanitized-captures">{[{ asset: publicMap, title: "Map view" }, { asset: publicList, title: "List view" }, { asset: publicDetail, title: "List view · expanded detail" }].map(({ asset, title }) => <figure key={title}><img src={asset.url} alt={`Permanently obscured supplied ${title.toLowerCase()} ; names and values obscured`} loading="lazy" /><figcaption>{title} · Names and values obscured</figcaption></figure>)}</div>
          </div>
        </section>

        <section className="section design-system-section case-section">
          <div className="wrap">
            <div className="grid lg:grid-cols-2 gap-10 items-end mb-14"><div><SectionLabel n="06" chapter="The solution">Design system</SectionLabel><h2 className="type-section">Consistency is<br /><span className="text-primary">a product decision.</span></h2></div><p className="text-soft leading-relaxed max-w-lg lg:justify-self-end">The export includes theme and density foundations, reusable controls, state patterns and shared layout structures. This anonymized exhibit adapts those documented patterns while removing branding and operational information.</p></div>
            <DesignSystemPlayground />
          </div>
        </section>

        <section className="section border-t border-border case-section">
          <div className="wrap">
            <SectionLabel n="07" chapter="Where it's heading">Design direction · Work in progress</SectionLabel>
            <h2 className="type-section max-w-5xl mb-16">Building a product foundation—not a cosmetic refresh.</h2>
            <p className="type-lede max-w-3xl mb-10">The project is still in development, so outcomes are not yet known. The directions below describe what the design work aims to enable—not results from a released product.</p>
            <div className="transformation-list">
              {[
                [Braces, "Technical capability", "Product value", "Make the interface a way to understand and access the product—not an obstacle around it."],
                [ScanLine, "Raw system output", "Actionable status", "Prioritize information around what an operator needs to know and do next."],
                [Network, "Disconnected screens", "Coherent experience", "Use shared patterns to support consistent workflows as the product evolves."],
                [PackageOpen, "Custom integration", "Off-the-shelf readiness", "Support customer independence by treating usability as a product requirement."],
              ].map(([Icon, from, to, text]) => {
                const ItemIcon = Icon as typeof Braces;
                return <article key={from as string} className="transformation-row"><ItemIcon className="text-primary" /><p className="text-muted-foreground">{from as string}</p><ArrowRight className="text-primary" /><h3>{to as string}</h3><p>{text as string}</p></article>;
              })}
            </div>
            <div className="confidential-note"><LockKeyhole className="w-6 h-6 text-primary shrink-0" /><div><h3>Confidential by design</h3><p>This public story uses anonymized interface adaptations and permanently obscured capture copies. Company and product identifiers, network data, geography and operational parameters are omitted.</p></div></div>
          </div>
        </section>

        <section className="section border-t border-border">
          <div className="wrap grid lg:grid-cols-[.65fr_1.35fr] gap-10">
            <div><SectionLabel n="08" chapter="Reflection">Reflection</SectionLabel></div>
            <div>
              <blockquote className="font-display text-3xl md:text-5xl font-bold leading-[1.18] text-soft">“In an engineering-led product, design maturity starts when the interface stops documenting the system—and starts <span className="text-primary">serving the person using it.</span>”</blockquote>
              <div className="flex flex-wrap gap-2 mt-10">{["Product strategy", "UX architecture", "Design systems", "Complex workflows"].map(tag => <span key={tag} className="rounded-full border border-border px-4 py-2 text-xs text-soft">{tag}</span>)}</div>
            </div>
          </div>
        </section>

        <NextCase to="/case-study/views" headline="From an ocean of data to decisions in minutes" name="Views · Marketing intelligence" />
        <Contact backLink />
      </main>
      <Footer />
    </div>
  );
};

export default CommtactCaseStudy;
