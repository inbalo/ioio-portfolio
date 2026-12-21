import SectionLabel from "./SectionLabel";
import { useReveal } from "@/hooks/use-reveal";

const roles = [
  { years: "2023 – Present", company: "Independent consulting", role: "Product Design & Product Management Consultant", text: "Lead product design and management engagements across engineering, cybersecurity and agricultural technology—from complex requirements and operational workflows to user flows, prototypes and design systems." },
  { years: "2018 – 2022", company: "Bidalgo", note: "Acquired by ironSource", role: "VP Product Strategy & Head of Product Design", text: "Led multidisciplinary teams and product roadmaps from ideation to launch, partnering with R&D to deliver scalable solutions." },
  { years: "2015 – 2017", company: "Treato", role: "Head of Product Design & Product Manager", text: "Owned the product line end to end for a medical data analytics company." },
  { years: "2014 – 2015", company: "Outbrain", role: "Product Design Consultant", text: "Redesigned the Advertisers Platform." },
  { years: "2008 – 2013", company: "Microsoft R&D Israel · Innovation Labs", role: "Product Designer", text: "Led end-to-end design for internal startup products, including user research, usability testing and A/B testing. Co-author of five patents." },
];

const capabilities = [
  "Complex, data-intensive systems",
  "User research & task analysis",
  "Information architecture & user flows",
  "Interaction design & prototyping",
  "Usability testing",
  "Design systems & UI libraries",
  "Product strategy & roadmaps",
  "Cross-functional collaboration",
];

const alsoWith = ["SafeBase", "Portnox"];

const Experience = () => {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="experience" className="section border-t border-border scroll-mt-16">
      <div ref={ref} className="wrap">
        <SectionLabel n="02">Experience</SectionLabel>
        <h2 className="type-section mb-14 max-w-4xl">15+ years, from hands-on design to <span className="text-primary">product leadership</span>.</h2>
        <div className="grid lg:grid-cols-[1.6fr_.8fr] gap-14 lg:gap-24">
          <ol className="border-t border-border">
            {roles.map((r) => (
              <li key={r.company} data-reveal className="grid sm:grid-cols-[150px_1fr] gap-2 sm:gap-8 border-b border-border py-8">
                <p className="font-mono text-sm text-label pt-1">{r.years}</p>
                <div>
                  <h3 className="type-card mb-2">{r.company}{r.note && <span className="ml-3 align-middle text-sm font-normal tracking-normal text-label">{r.note}</span>}</h3>
                  <p className="font-semibold text-primary mb-3">{r.role}</p>
                  <p className="text-soft leading-relaxed max-w-2xl">{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="lg:sticky lg:top-28 self-start" aria-label="Capabilities">
            <h3 className="label mb-6">What I lead</h3>
            <ul className="space-y-3 mb-12">
              {capabilities.map((c) => <li key={c} className="text-lg font-semibold tracking-[-0.015em] leading-snug">{c}</li>)}
            </ul>
            <h3 className="label mb-4">Also worked with</h3>
            <p className="text-lg font-semibold tracking-[-0.015em] text-soft">{alsoWith.join(" · ")}</p>
          </aside>
        </div>
      </div>
    </section>
  );
};
export default Experience;
