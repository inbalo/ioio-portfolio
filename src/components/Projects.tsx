import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionLabel from "./SectionLabel";
import { useReveal } from "@/hooks/use-reveal";
import viewsDashboardCard from "@/assets/views-dashboard-card.jpg";
import { FlexHeroVisual } from "./flex/FlexScreens";

const metrics = [
  { value: "+20%", label: "MRR" },
  { value: "+35%", label: "Platform users" },
  { value: "87%", label: "Clients adopted Views" },
  { value: "52%", label: "Users built own views" },
];

type CardText = {
  context: string;
  title: string;
  ownership: string;
  challenge: string;
  goal: string;
  resultLabel: string;
  result: string;
  cta: string;
};

const CardBody = ({ t, children }: { t: CardText; children?: React.ReactNode }) => (
  <div className="min-w-0 p-8 md:p-10 flex flex-col bg-surface">
    <p className="label text-primary mb-5">{t.context}</p>
    <div className="flex items-start justify-between gap-4 mb-3">
      <h3 className="type-card">{t.title}</h3>
      <ArrowUpRight aria-hidden="true" className="hidden sm:block w-8 h-8 shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
    </div>
    <p className="font-semibold mb-5">{t.ownership}</p>
    <p className="text-soft leading-relaxed mb-8">{t.challenge}</p>
    <div className="space-y-5 mb-8">
      <div><p className="label text-primary mb-2">Goal</p><p className="text-xl font-bold leading-snug">{t.goal}</p></div>
      <div><p className="label text-primary mb-2">{t.resultLabel}</p><p className="text-xl font-bold leading-snug">{t.result}</p></div>
    </div>
    {children}
    <span className="mt-auto inline-flex items-center gap-2 text-sm font-bold text-foreground group-hover:text-primary transition-colors">{t.cta} <ArrowRight className="w-4 h-4" /></span>
  </div>
);

const views: CardText = {
  context: "Marketing intelligence · Bidalgo",
  title: "From an ocean of data to decisions in minutes",
  ownership: "Views — Head of Design",
  challenge: "Teams analyzed campaigns through one complex table, then exported reports to Excel to share anything.",
  goal: "Turn an ocean of data into actionable, shareable insights.",
  resultLabel: "Outcome",
  result: "Analysis from an hour to minutes. 87% client adoption.",
  cta: "Read the case study",
};

const flex: CardText = {
  context: "Portable storage · Flex",
  title: "Making storage feel effortless",
  ownership: "Flex — Product strategy, UX and UI",
  challenge: "The original booking stacked seven decisions on one long page, and people saw what they'd pay only at the end.",
  goal: "Make booking fast for confident visitors and reassuring for people still working it out.",
  resultLabel: "Design focus",
  result: "One question at a time, visible monthly pricing and steps shown only when relevant.",
  cta: "Read the case study",
};

const Projects = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="work" className="section scroll-mt-16">
      <div className="wrap">
        <SectionLabel n="01">Selected work</SectionLabel>
        <h2 className="type-section mb-14 max-w-4xl">Outcomes, not just screens<span className="text-primary">.</span></h2>

        <div ref={ref} className="space-y-10">
          <div data-reveal>
            <Link to="/case-study/views" className="project-card group grid grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
              <div className="bg-surface-2 p-4 md:p-8 flex items-center overflow-hidden lg:border-r border-border">
                <img src={viewsDashboardCard} alt="Views analytics dashboard" className="w-full aspect-[4/3] object-cover object-left-top rounded transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
              <CardBody t={views}>
                <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 mb-8">
                  {metrics.map((m) => (
                    <div key={m.label}><p className="font-display text-3xl font-bold text-primary">{m.value}</p><p className="text-sm text-muted-foreground mt-1">{m.label}</p></div>
                  ))}
                </div>
              </CardBody>
            </Link>
          </div>
          <div data-reveal>
            <Link to="/case-study/flex" className="project-card group grid grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
              <div className="flex-card-visual" aria-hidden="true"><FlexHeroVisual thumbnail /></div>
              <CardBody t={flex} />
            </Link>
          </div>
        </div>

        <a href="#gallery" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-soft hover:text-primary transition-colors">More work across industries <ArrowUpRight className="w-4 h-4" /></a>
      </div>
    </section>
  );
};
export default Projects;
