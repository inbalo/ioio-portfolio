import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionLabel from "@/components/SectionLabel";
import { flexMobileScreens } from "./FlexScreens";

const FlexMobileGallery = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const move = (direction: -1 | 1) => {
    const rail = railRef.current;
    const firstSlide = rail?.firstElementChild as HTMLElement | null;
    if (!rail || !firstSlide) return;
    rail.scrollBy({
      left: direction * (firstSlide.offsetWidth + 24),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Flex mobile booking screens">
      <div className="flex-mobile-heading">
        <div>
          <SectionLabel n="05" chapter="Mobile first">Responsive flow</SectionLabel>
          <h2 className="type-section">Built for the thumb</h2>
          <p>Every step was designed for phones alongside desktop. On mobile, the square cards become full-width rows, with the price on the right where the eye lands. Every step keeps one primary button in the same place at the bottom of the screen, and optional steps get a quiet "Skip".</p>
        </div>
        <div className="flex-mobile-controls">
          <Button variant="outline" size="icon" onClick={() => move(-1)} aria-label="Previous mobile screen"><ArrowLeft /></Button>
          <Button variant="outline" size="icon" onClick={() => move(1)} aria-label="Next mobile screen"><ArrowRight /></Button>
        </div>
      </div>
      <div
        ref={railRef}
        className="flex-mobile-rail"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
          if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        }}
      >
        {flexMobileScreens.map((item, index) => (
          <figure key={item.caption} role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${flexMobileScreens.length}`}>
            {item.screen}
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
};

export default FlexMobileGallery;
