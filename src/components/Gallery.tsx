import { useEffect, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

import gwClusters from "@/assets/gallery/gw-clusters.jpg";
import lunaCreativeBoard from "@/assets/gallery/luna-creative-board.png";
import campaignManagement from "@/assets/gallery/campaign-management.png";

import flexScheduling from "@/assets/gallery/flex-scheduling.png";
import serviceBlueprint from "@/assets/gallery/service-blueprint.jpg";
import widgetLibrary from "@/assets/gallery/widget-library.jpg";
import shareBoard from "@/assets/gallery/share-board.jpg";
import threatProtection from "@/assets/gallery/threat-protection.png";
import accessReview from "@/assets/gallery/access-review.png";
import nexusFindings from "@/assets/gallery/nexus-findings.png";


const galleryItems = [
  {
    image: threatProtection,
    title: "Threat Protection Agent",
    category: "Cybersecurity",
    description: "Security operations dashboard with AI-powered threat detection and automated response actions."
  },
  {
    image: accessReview,
    title: "Access Review Task",
    category: "Cybersecurity",
    description: "AI-driven access review workflow with automated user identification and manager recommendations."
  },
  {
    image: nexusFindings,
    title: "Security Findings Dashboard",
    category: "Cybersecurity",
    description: "Risk assessment table for tracking terminated employee access across enterprise applications."
  },
  {
    image: gwClusters,
    title: "Cloud Cost Optimization Dashboard",
    category: "Cloud",
    description: "Enterprise dashboard for monitoring cluster efficiency and cloud spending across providers."
  },
  {
    image: lunaCreativeBoard,
    title: "Creative Label Analysis",
    category: "Ad-tech",
    description: "Ad-tech analytics board for tracking creative performance metrics across campaigns."
  },
  {
    image: campaignManagement,
    title: "Campaign Management System",
    category: "Ad-tech",
    description: "Multi-channel campaign tracking with media spend visualization and creative rankings."
  },
  {
    image: flexScheduling,
    title: "Delivery Scheduling Flow",
    category: "Logistics",
    description: "Clean booking interface for time-slot selection in a logistics platform."
  },
  {
    image: serviceBlueprint,
    title: "Service Blueprint & Workflow Mapping",
    category: "Service design",
    description: "Stakeholder journey mapping for a government digital transformation project."
  },
  {
    image: widgetLibrary,
    title: "Widget Library & View Creator",
    category: "Ad-tech",
    description: "Modular widget system enabling users to build custom analytics dashboards."
  },
  {
    image: shareBoard,
    title: "Collaborative Sharing System",
    category: "Ad-tech",
    description: "Permission-based sharing modal for team collaboration on analytics reports."
  }
];

const Gallery = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [open, setOpen] = useState<(typeof galleryItems)[number] | null>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let animationId: number;
    let scrollPosition = scrollContainer.scrollLeft;
    const scrollSpeed = 1.5;

    const animate = () => {
      if (!isPaused && !open && scrollContainer) {
        scrollPosition += scrollSpeed;
        
        // Reset when we've scrolled half (since we duplicate items)
        const halfWidth = scrollContainer.scrollWidth / 2;
        if (scrollPosition >= halfWidth) {
          scrollPosition = 0;
        }
        
        scrollContainer.scrollLeft = scrollPosition;
      }
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationId);
  }, [isPaused, open]);

  // Duplicate items for seamless loop
  const duplicatedItems = [...galleryItems, ...galleryItems];

  return (
    <section id="gallery" className="section border-t border-border overflow-hidden scroll-mt-16">
      <div className="wrap mb-10">
        <SectionLabel n="04">More work</SectionLabel>
        <h2 className="type-subsection max-w-3xl">Breadth across industries<span className="text-primary">.</span></h2>
      </div>
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto pb-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        tabIndex={0}
        aria-label="Past work gallery"
      >
        {duplicatedItems.map((item, index) => (
          <button type="button" key={index} onClick={() => setOpen(item)} aria-label={`Enlarge ${item.title}`} className={`shot-card shot-tint-${index % 3} group text-left flex-shrink-0 w-[320px] md:w-[480px]`}>
            <div className="shot-stage">
              <div className="shot-window">
                <div className="shot-bar"><i /><i /><i /></div>
                <img src={item.image} alt={item.title} className="w-full aspect-[16/10] object-cover object-top" loading="lazy" />
              </div>
              <span className="shot-tag">{item.category}</span>
              <span className="shot-zoom"><Maximize2 className="w-4 h-4" /></span>
            </div>
            <div className="pt-5 pb-2 px-1">
              <p className="font-display text-xl font-semibold tracking-[-0.02em] leading-tight mb-2">{item.title}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          </button>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-w-6xl p-3 sm:p-4">
          {open && (<>
            <img src={open.image} alt={open.title} className="w-full max-h-[78vh] object-contain rounded-md bg-surface" />
            <div className="px-2 pb-1"><DialogTitle className="text-xl font-semibold">{open.title}</DialogTitle><DialogDescription>{open.description}</DialogDescription></div>
          </>)}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Gallery;
