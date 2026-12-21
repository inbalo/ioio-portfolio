import SectionLabel from "./SectionLabel";
import { useReveal } from "@/hooks/use-reveal";

const steps = [
  { title: "Find the real problem", text: "Research, data and conversations with customers to uncover the pain worth solving—before jumping to solutions." },
  { title: "Connect user, business and tech", text: "Map the complexity together with product and engineering, and shape it into a clear, focused solution." },
  { title: "Support the build and scale", text: "Stay close through development, validate with real users, and grow the system so it holds up over time." },
];

const HowIWork = () => {
  const ref = useReveal<HTMLOListElement>();
  return (
    <section id="process" className="section border-t border-border scroll-mt-16">
      <div className="wrap">
        <SectionLabel n="03">How I work</SectionLabel>
        <h2 className="type-section mb-14 max-w-4xl">Strategic UX in <span className="text-primary">3 steps</span>.</h2>
        <ol ref={ref} className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <li key={s.title} data-reveal className="step-card" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="font-display text-6xl font-bold text-primary leading-none">{i + 1}</span>
              <h3 className="type-card mt-10 mb-3">{s.title}</h3>
              <p className="text-soft leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
export default HowIWork;
