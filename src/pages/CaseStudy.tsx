import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import SectionLabel from "@/components/SectionLabel";
import ChapterNav from "@/components/ChapterNav";
import CaseStudySummary from "@/components/CaseStudySummary";
import CaseOverview from "@/components/CaseOverview";
import DecisionBlock from "@/components/DecisionBlock";
import TestimonialsGallery, { type Testimonial } from "@/components/TestimonialsGallery";
import NextCase from "@/components/NextCase";
import NotFound from "./NotFound";
import creativePerformanceScreen from "@/assets/creative-performance-uplifted.webp.asset.json";

// Import images for Views case study
import viewsJourneyMap from "@/assets/views-journeymap.jpg";
import viewsDashboard1 from "@/assets/views-dashboard-1.png";
import viewsDashboard2 from "@/assets/views-dashboard-2.png";
import viewsDashboard3 from "@/assets/views-dashboard-3.png";
import viewsWidgetLibrary from "@/assets/views-widget-library-polished.webp.asset.json";
import viewsUserStories from "@/assets/views-user-stories.jpg";
import viewsWidgetEditor from "@/assets/views-widget-editor-polished.webp.asset.json";
import viewsShareBoard from "@/assets/views-share-board.jpeg";
import viewsRoadmap from "@/assets/views-roadmap.jpg";
import userRolesDiagram from "@/assets/user-roles-diagram.webp";
import backgroundSectionImage from "@/assets/background-section.webp";
import researchSectionImage from "@/assets/research-section.webp";
import productPlanImage from "@/assets/views-product-plan.jpg";
import sideNavImage from "@/assets/views-side-nav.webp";
import widgetSizingImage from "@/assets/views-widget-sizing.png";

interface CaseStudyImage {
  src: string;
  alt: string;
  caption?: string;
  polished?: boolean;
}

interface PainPoint {
  title: string;
  description: string;
}

/** YouTube video ids. Each demo has one named reference so a clip is never pasted twice. */
const VIDEO = {
  intro: "To1i2ULPdc8",
  widgetBuilder: "Cw4C8mtmQng",
  filters: "ndoUNBgULBs",
  sharing: "JIlfb40v7G8",
};

interface Feature {
  title: string;
  /** "row" is a full-width alternating row; "card" sits in the two-column grid. */
  layout: "row" | "card";
  problem?: string;
  decision: string;
  why?: string;
  image?: CaseStudyImage;
  imageSize?: "small" | "medium" | "large";
  youtubeId?: string;
}

interface CaseStudyData {
  title: string;
  subtitle?: string;
  category: string;
  year: string;
  duration: string;
  role: string;
  team: string;
  heroVideoId?: string;
  backgroundTitle?: string;
  background?: string;
  backgroundImage?: CaseStudyImage;
  painPoints?: PainPoint[];
  goal?: string;
  goalBusinessOutcome?: string;
  userJourneyDescription?: string;
  userJourneyImage?: CaseStudyImage;
  userRolesDescription?: string;
  researchIntro?: string;
  researchMethods?: string[];
  useCasesDescription?: string;
  useCasesImage?: CaseStudyImage;
  conclusionText?: string;
  productPlan?: string[];
  features?: Feature[];
  testimonials?: Testimonial[];
  resultsDescription?: string;
  outcomes: { metric: string; label: string; type: "arrow" | "check" }[];
  learnings: string;
  nextProject: string;
}

const caseStudies: Record<string, CaseStudyData> = {
  views: {
    title: "Views",
    subtitle: "From an ocean of data to actionable insights",
    category: "Marketing Intelligence • Product, Vision and Design",
    year: "2022",
    duration: "6 months",
    role: "Head of Design",
    team: "2 Designers, 6 Engineers, 1 PM",
    heroVideoId: VIDEO.intro,
    backgroundTitle: "Background",
    background:
      "Luna is a Marketing Intelligence platform that drives growth by offering visibility and control over multi-channel campaigns. Previously, users analyzed data through a complex campaign manager table, requiring multiple filters and groupings. Reports had to be exported to Excel and manually created for sharing.",
    backgroundImage: {
      src: backgroundSectionImage,
      alt: "Bidalgo Campaign Management interface showing app performance data",
      caption: "Campaign Management table with performance metrics",
    },
    painPoints: [
      {
        title: "Data overload and system complexity",
        description: "Users faced overwhelming amounts of data across multiple channels, making it difficult to extract meaningful insights quickly.",
      },
      {
        title: "Different measurement approaches",
        description: "Every client has different ways to measure their activity, requiring flexible and customizable analytics solutions.",
      },
      {
        title: "Team collaboration challenges",
        description: "Team collaboration between stakeholders is a challenge when it comes to sharing insights and making data-driven decisions together.",
      },
    ],
    goal: "To empower users with the freedom to explore their data, rapidly uncover insights, and make data-driven decisions in minimal time—while seamlessly collaborating with team members to share and act on their findings.",
    userJourneyDescription:
      "The user journey consists of eight key steps, divided between the media and creative teams—from Onboarding through Integration, First time use, Monitoring, Optimization, Analysis, to Upload.",
    userJourneyImage: {
      src: viewsJourneyMap,
      alt: "UA Manager journey map showing 7 stages from Onboarding to Upload",
      caption: "User journey mapping for UA Managers across 7 key stages",
    },
    userRolesDescription:
      "Each user type follows a task-specific flow, ensuring efficient collaboration between media and creative teams. Luna serves as the single source of truth, streamlining coordination to drive campaign success. Under my direction, the design team identified the most relevant step for all roles, allowing us to focus on the most critical area and optimize the workflow across teams.",
    researchIntro:
      "I led the team in applying traditional research methods including objective data analysis, in-depth interviews, and user surveys. These helped us uncover how users approach their activity analysis and informed our continued emphasis on creative.",
    researchMethods: [
      "Objective data analysis",
      "In-depth interviews",
      "User surveys",
    ],
    useCasesDescription:
      "Working with the team, we prioritized use cases based on user impact and technical feasibility, focusing on the most critical workflows first.",
    useCasesImage: {
      src: viewsUserStories,
      alt: "User stories prioritization matrix",
      caption: "Prioritization of user stories based on impact and effort",
    },
    conclusionText:
      "Based on our research synthesis, we moved toward a hypothesis that visually representing the data would be the most effective way to organize the various questions users ask during analysis. We chose to start with eight pre-made widgets to address the most critical use cases.",
    productPlan: [
      "Navigation",
      "Layout & Sizing",
      "Filtering",
      "Pre-built Widgets",
      "Custom Widgets",
      "Actions",
      "Sharing & Collaboration",
    ],
    features: [
      {
        title: "Navigation",
        layout: "row",
        decision: "We established the design direction for a side panel navigation that allows users to quickly access and switch between their custom views.",
        why: "A clear hierarchy distinguishes between personal views and shared team views.",
        image: {
          src: sideNavImage,
          alt: "Side navigation panel showing My Views with favorites and view management options",
        },
        imageSize: "small",
      },
      {
        title: "Layout & Sizing",
        layout: "row",
        decision: "My team and I designed a flexible grid system that allows users to resize widgets based on their data priority.",
        why: "Drawing inspiration from Apple's widget sizing approach, larger sizes reveal more detailed information while maintaining visual consistency.",
        image: {
          src: widgetSizingImage,
          alt: "Widget sizing options showing small, medium, and large widget layouts",
        },
      },
      {
        title: "Pre-built Widgets",
        layout: "row",
        decision: "We launched with 8 pre-built widgets designed to address the most common analysis questions.",
        why: "Each widget was carefully crafted to surface insights at a glance while allowing drill-down for deeper exploration.",
        image: {
          src: viewsDashboard1,
          alt: "Creative Testing scatter plot dashboard",
          caption: "Creative Testing widget showing IPM performance over time",
        },
      },
      {
        title: "Custom Widget Builder",
        layout: "card",
        problem: "The custom widget builder was a complex design challenge that required balancing advanced functionality with overall simplicity.",
        decision: "The final solution gave power users full control over metrics, dimensions, and visualization types.",
        why: "It preserves an intuitive default experience for the broader user base.",
        image: {
          src: viewsWidgetEditor.url,
          alt: "Widget editor with metric configuration",
          caption: "Custom widget editor with metric selection and chart type options",
          polished: true,
        },
        youtubeId: VIDEO.widgetBuilder,
      },
      {
        title: "Widget Library",
        layout: "card",
        problem: "Users needed to easily add new widgets to their views.",
        decision: "Widgets were organized by category, and preview thumbnails were included.",
        why: "Thumbnails help users quickly understand the purpose and value of each option.",
        image: {
          src: viewsWidgetLibrary.url,
          alt: "Widget Library interface",
          caption: "Widget Library allowing users to add custom charts and pre-built widgets",
          polished: true,
        },
      },
      {
        title: "Filtering",
        layout: "card",
        problem: "Teams needed to quickly slice their data and streamline analysis.",
        decision: "Users can apply global filters across all widgets or use widget-specific filters for more granular insights.",
        why: "Usability testing informed key interaction refinements, resulting in a solution that balances intuitiveness with advanced control.",
        youtubeId: VIDEO.filters,
      },
      {
        title: "Sharing & Collaboration",
        layout: "card",
        problem: "Team collaboration was a key pain point we addressed.",
        decision: "The team designed sharing capabilities that allow users to share views with teammates, set permissions, and maintain version control.",
        image: {
          src: viewsShareBoard,
          alt: "Share board collaboration modal",
          caption: "Team collaboration through shareable dashboard views",
        },
        youtubeId: VIDEO.sharing,
      },
      {
        title: "Creative Analysis",
        layout: "card",
        problem: "Teams needed to understand which creative elements contribute to performance.",
        decision: "The Creative Label Analysis widget serves as a complementary feature within the overall views, integrated directly into the view.",
        why: "Users quickly identify top- and bottom-performing creatives at a glance—adding valuable context without disrupting the broader workflow.",
        image: {
          src: viewsDashboard2,
          alt: "Creative Label Analysis dashboard",
          caption: "Creative Label Analysis with Top 10 / Bottom 10 performance breakdown",
        },
      },
    ],
    testimonials: [
      {
        quote: "We're able to visualize our data across multiple channels and make fast decisions on where to invest. As a growth leader, that gave me time back to focus on long-term strategic growth.",
        author: "Jon Lau",
        role: "Director of Growth",
        company: "Weee!",
      },
      {
        quote: "Luna's creative-centric insights bridge the gap between creativity and performance, helping each team separately while creating a shared language and intertwined success metrics.",
        author: "Dmitry Pinchuk",
        role: "VP Marketing",
        company: "Socialpoint",
      },
      {
        quote: "Right off the bat we had a dashboard with data we could trust, aggregating across multiple channels to get to the root of what was working and what wasn't – making our team that much more efficient.",
        author: "Taylor Lundgren",
        role: "UA Director",
        company: "Ludia",
      },
      {
        quote: "We didn't believe it was possible to find one single solution for creating, managing and optimizing our creatives – only after a while, did we realize it was.",
        author: "Evgeny Fedin",
        role: "Marketing Creative Director",
        company: "AZUR GAMES",
      },
    ],
    resultsDescription: "Testing showed the new product reduced the time to analyze from as much as an hour to only minutes increasing user satisfaction and stickiness to the product.",
    outcomes: [
      { metric: "20%", label: "Increase in MRR", type: "arrow" },
      { metric: "35%", label: "Increase in platform users", type: "arrow" },
      { metric: "87%", label: "of existing clients adopting Views", type: "check" },
      { metric: "52%", label: "of users creating their own views", type: "check" },
    ],
    learnings:
      "Leading this initiative taught me the importance of balancing designer autonomy with strategic alignment. Visually representing data proved most effective for organizing user questions during analysis. The key was empowering my team while maintaining a cohesive vision—flexibility through custom widgets and guidance through pre-built solutions for common use cases.",
    nextProject: "",
  },
};

const Figure = ({ image, className = "" }: { image: CaseStudyImage; className?: string }) => (
  <figure className={className}>
    <div className="panel overflow-hidden bg-surface-2 p-3">
      {image.polished ? (
        <a href={image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open ${image.alt} at full size (new tab)`} className="block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-2">
          <img src={image.src} alt={image.alt} className="w-full h-auto rounded-lg" loading="lazy" />
        </a>
      ) : <img src={image.src} alt={image.alt} className="w-full h-auto rounded-lg" loading="lazy" />}
    </div>
    {image.caption && <figcaption className="label mt-3 normal-case tracking-normal font-body text-sm">{image.caption}{image.polished && <span className="block mt-2 text-muted-foreground font-normal">Visual polish of the original screen · Select image for full size</span>}</figcaption>}
  </figure>
);

const Video = ({ id, title }: { id: string; title: string }) => (
  <div className="panel overflow-hidden aspect-video">
    <iframe
      className="w-full h-full"
      src={`https://www.youtube-nocookie.com/embed/${id}`}
      title={title}
      loading="lazy"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />
  </div>
);

const FeatureMedia = ({ f }: { f: Feature }) => (
  <div className="space-y-4">
    {f.image && <Figure image={f.image} className={f.imageSize === "small" ? "max-w-sm" : ""} />}
    {f.youtubeId && <Video id={f.youtubeId} title={f.title} />}
  </div>
);

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudies[slug as keyof typeof caseStudies] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [slug]);

  if (!study) return <NotFound title="Case study not found." />;

  const features = study.features ?? [];
  const numbered = features.map((f, i) => ({ f, n: String(i + 1).padStart(2, "0") }));
  const rows = numbered.filter(({ f }) => f.layout === "row");
  const grid = numbered.filter(({ f }) => f.layout === "card");
  const heroId = study.heroVideoId;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <ChapterNav />
      <main>
        {/* Hero */}
        <section className="pt-12 md:pt-20 pb-16">
          <div className="wrap">
            <Link to="/#work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-10">
              <ArrowLeft className="w-4 h-4" />Back to all work
            </Link>
            <p className="label text-primary mb-6">{study.title} · Bidalgo</p>
            <h1 className="hero-title max-w-5xl mb-8">From an ocean of data to <span className="text-primary">decisions in minutes.</span></h1>
            <p className="type-lede text-soft max-w-3xl mb-12">As Head of Design, I worked with product, engineering and leadership from research and product planning through UX strategy, design and launch.</p>
            <CaseOverview items={[
              ["Company", "Bidalgo (acquired by ironSource)"],
              ["Focus", study.category],
              ["My role", study.role],
              ["Scope", "Research, product planning, UX strategy, design and launch"],
              ["Team", study.team],
              ["Timeline", `${study.duration} · ${study.year}`],
            ]} />
          </div>
        </section>

        <CaseStudySummary
          goal="Help teams uncover insights quickly and share decisions without exporting reports to spreadsheets."
          outcome="Analysis went from up to an hour to minutes. 87% of existing clients adopted Views."
          evidence="Reported project results: +20% MRR, +35% platform users, and 52% of users creating their own views. Customer perspectives appear below."
        />

        <section className="wrap pt-12 md:pt-16">
          <figure className="case-overview">
            <div className="rounded-lg bg-surface-2 p-3 md:p-8">
              <div
                className="case-overview-frame overflow-x-auto rounded-lg"
                tabIndex={0}
                role="region"
                aria-label="Creative Performance board. Scroll sideways to see the whole board."
              >
                <img
                  src={creativePerformanceScreen.url}
                  alt="Creative Performance board: creatives over and under target, IPM trend by creative type, spend share by publisher, spend and IPM per channel, and down trending creatives"
                  className="block h-auto w-full rounded-lg"
                  decoding="async"
                />
              </div>
            </div>
            <figcaption className="case-overview-hint font-mono text-xs text-muted-foreground">
              Swipe to explore the board →
            </figcaption>
          </figure>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden mt-6">
            {study.outcomes.map((o) => (
              <div key={o.label} className="bg-surface p-6 md:p-8">
                <p className="font-display text-5xl font-extrabold tracking-[-0.05em] leading-none text-primary">{o.type === "arrow" ? "+" : ""}{o.metric}</p>
                <p className="text-sm text-muted-foreground mt-2">{o.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Context */}
        <section className="section">
          <div className="wrap">
            <SectionLabel n="01" chapter="The challenge">Context</SectionLabel>
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
              <div>
                <h2 className="type-subsection mb-6">Bidalgo Platform</h2>
                <p className="text-soft leading-relaxed">{study.background}</p>
              </div>
              {study.backgroundImage && <Figure image={study.backgroundImage} />}
            </div>
            {heroId && <div className="mb-12"><Video id={heroId} title="Meet Luna Views" /></div>}
            {study.painPoints && (
              <div className="grid md:grid-cols-3 gap-6">
                {study.painPoints.map((p, i) => (
                  <div key={p.title} className="border-t border-border pt-8">
                    <p className="font-mono text-sm text-primary mb-6">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="text-xl mb-3">{p.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.description}</p>
                  </div>
                ))}
              </div>
            )}
            {study.goal && (
              <div className="mt-12 rounded-lg border border-primary p-8 md:p-12">
                <p className="label text-primary mb-4">Goal</p>
                <p className="font-display text-2xl md:text-3xl font-bold leading-snug">{study.goal}</p>
              </div>
            )}
          </div>
        </section>

        {/* Research */}
        <section className="section border-t border-border">
          <div className="wrap">
            <SectionLabel n="02" chapter="The thinking">Research</SectionLabel>
            <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
              <div>
                <h2 className="type-subsection mb-6">Understanding how teams analyze</h2>
                <p className="text-soft leading-relaxed mb-8">{study.researchIntro}</p>
                <div className="flex flex-wrap gap-2">
                  {study.researchMethods?.map((m) => (
                    <span key={m} className="rounded-full border border-border px-4 py-1.5 text-sm text-soft">{m}</span>
                  ))}
                </div>
              </div>
              <Figure image={{ src: researchSectionImage, alt: "Survey results and user roles breakdown" }} />
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
              <div>
                <h3 className="text-2xl mb-4">User roles</h3>
                <p className="text-soft leading-relaxed">{study.userRolesDescription}</p>
              </div>
              <Figure image={{ src: userRolesDiagram, alt: "User roles diagram" }} />
            </div>

            <h3 className="text-2xl mb-4">User journey</h3>
            <p className="text-soft leading-relaxed max-w-3xl mb-8">{study.userJourneyDescription}</p>
            {study.userJourneyImage && <Figure image={study.userJourneyImage} />}

            <div className="mt-16 grid lg:grid-cols-2 gap-12 items-start">
              <div>
                <h3 className="text-2xl mb-4">Product plan</h3>
                <p className="text-soft leading-relaxed mb-4">{study.conclusionText}</p>
                <p className="text-soft leading-relaxed">{study.useCasesDescription}</p>
              </div>
              <Figure image={{ src: viewsRoadmap, alt: "Product roadmap across five phases", caption: "Roadmap & go-to-market plan" }} />
            </div>
          </div>
        </section>

        {/* Design decisions */}
        <section className="section border-t border-border">
          <div className="wrap">
            <SectionLabel n="03" chapter="The solution">Key design decisions</SectionLabel>
            <h2 className="type-subsection mb-16 max-w-3xl">Flexible enough for power users,<br /><span className="text-primary">simple by default.</span></h2>
            <div className="space-y-20">
              {rows.map(({ f, n }, i) => (
                <div key={f.title} className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
                  <div className={i % 2 ? "lg:order-2" : ""}>
                    <p className="font-mono text-sm text-primary mb-4">{n}</p>
                    <h3 className="text-2xl md:text-3xl mb-6">{f.title}</h3>
                    <DecisionBlock problem={f.problem} decision={f.decision} why={f.why} />
                  </div>
                  <FeatureMedia f={f} />
                </div>
              ))}
            </div>
            {grid.length > 0 && (
              <div className="grid md:grid-cols-2 gap-6 mt-20">
                {grid.map(({ f, n }) => (
                  <div key={f.title} className="panel p-6 md:p-8 flex flex-col gap-6">
                    <div>
                      <p className="font-mono text-sm text-primary mb-4">{n}</p>
                      <h3 className="text-xl md:text-2xl mb-5">{f.title}</h3>
                      <DecisionBlock problem={f.problem} decision={f.decision} why={f.why} />
                    </div>
                    <FeatureMedia f={f} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Quotes */}
        {study.testimonials && (
          <section className="section border-t border-border">
            <div className="wrap">
              <SectionLabel n="04" chapter="What changed">What customers said</SectionLabel>
              {study.resultsDescription && <p className="type-subsection max-w-4xl mb-14">{study.resultsDescription}</p>}
              <TestimonialsGallery testimonials={study.testimonials} />
            </div>
          </section>
        )}

        {/* Learnings */}
        <section className="section border-t border-border">
          <div className="wrap grid lg:grid-cols-[1fr_2fr] gap-10">
            <div><SectionLabel n="05" chapter="Reflection">What I learned</SectionLabel></div>
            <p className="font-display text-2xl md:text-3xl font-bold leading-snug text-soft">{study.learnings}</p>
          </div>
        </section>

        <NextCase to="/case-study/flex" headline="Making storage feel effortless" name="Flex · Portable storage" />
        <Contact backLink />
      </main>
      <Footer />
    </div>
  );
};

export default CaseStudy;
