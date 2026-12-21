import { Download, Target, Users, ChartNoAxesCombined, Compass } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { CV } from "@/lib/site";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/inbal-portrait.png.asset.json";

const icons = [Target, Users, ChartNoAxesCombined, Compass];

const principles = [
  { title: "Business-aligned design", description: "I translate design decisions into business outcomes using metrics and storytelling to build trust with stakeholders." },
  { title: "Empowered teams", description: "I build high-performing teams by focusing on autonomy, mentorship, and clear ownership. Process should unlock creativity, not block it." },
  { title: "Data-informed decisions", description: "Whether it's quant or qual, product design is a feedback loop. I use customer insights, metrics, and validation to de-risk decisions." },
  { title: "End-to-end ownership", description: "From vision to delivery, I lead with accountability—collaborating across product, engineering, and executive teams to deliver impact." },
];

const About = () => (
  <section id="about" className="section border-t border-border scroll-mt-16">
    <div className="wrap grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-20">
      <div>
        <SectionLabel n="05">About</SectionLabel>
        <img src={portrait.url} alt="Portrait of Inbal Ort" className="portrait mt-8 mb-9 w-36 h-36 md:w-44 md:h-44" />
        <h2 className="type-subsection mb-8">Product strategy and UX leader<span className="text-primary">.</span></h2>
        <div className="space-y-5 leading-relaxed mb-10">
          <p className="type-lede text-foreground">I've spent 15+ years helping teams design and build digital products that feel intuitive, focused, and impactful.</p>
          <p className="text-soft">I work side by side with founders, product managers and engineers—as an embedded partner, not a hand-off vendor. I combine user research, product thinking, and design craft to solve the right problems—and ship solutions that hold up in the real world.</p>
        </div>
        <Button asChild variant="outline" className="btn-outline h-auto"><a href={CV} download><Download className="w-4 h-4" />Download CV (PDF)</a></Button>
      </div>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
        {principles.map((p, i) => {
          const Icon = icons[i] ?? Compass;
          return (
          <div key={p.title} className="border-t border-border pt-6">
            <Icon className="w-7 h-7 text-primary mb-8" strokeWidth={1.5} />
            <h3 className="text-2xl font-bold tracking-[-0.03em] leading-tight mb-3">{p.title}</h3>
            <p className="text-[15px] text-muted-foreground leading-relaxed">{p.description}</p>
          </div>
        );})}
      </div>
    </div>
  </section>
);
export default About;
