import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { BOOK_CALL, CV } from "@/lib/site";
import { Button } from "@/components/ui/button";
import dashboard from "@/assets/views-dashboard-1.png";
import library from "@/assets/views-widget-library.png";
import workspace from "@/assets/workspace-list-soft.webp.asset.json";

const Hero = () => (
  <section className="pt-12 md:pt-20 pb-12 overflow-hidden">
    <div className="wrap grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
      <div className="animate-fade-up">
        <p className="mb-6 text-base md:text-lg font-semibold tracking-[-0.01em]">Inbal Ort <span className="text-soft font-normal">— Product strategy and UX leader</span></p>
        <h1 className="hero-title mb-7">
          I make complex enterprise products feel <span className="text-primary">clear</span>.
        </h1>
        <p className="text-lg font-normal text-soft leading-relaxed max-w-xl mb-10">For 15+ years I've led product design and research across ad-tech, cybersecurity, healthcare and cloud—mapping complexity, finding the real problems, and shaping workflows people can trust.</p>
        <div className="flex flex-wrap items-start gap-3">
          <Button asChild className="btn-accent h-auto"><a href="#work">See selected work <ArrowDown /></a></Button>
          <div className="flex flex-col">
            <Button asChild variant="outline" className="btn-outline h-auto self-start"><a href={BOOK_CALL}>Schedule a Consultation <ArrowUpRight /></a></Button>
            <p className="mt-2 text-center text-xs font-medium text-soft">30 min · No cost</p>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
          <a href={CV} download className="quiet-link"><Download className="w-4 h-4" />Download CV</a>
          <a href="#about" className="quiet-link">About me</a>
        </div>
      </div>
      <a href="#work" aria-label="See selected work" className="hero-collage block animate-fade-up">
        <div className="hero-shot hero-shot-main"><img src={dashboard} alt="Views analytics dashboard" /></div>
        <div className="hero-shot hero-shot-side"><img src={library} alt="Widget library" /></div>
        <div className="hero-shot hero-shot-low"><img src={workspace.url} alt="Redacted communications workspace" /></div>
        <div className="hero-chip"><strong>87%</strong><span>feature adoption · Views</span></div>
      </a>
    </div>
      </section>
);
export default Hero;
