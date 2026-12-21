import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const TestimonialsGallery = ({ testimonials }: { testimonials: Testimonial[] }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [pageSize, setPageSize] = useState(1);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const updateMotion = () => {
      setReducedMotion(motionQuery.matches);
      setIsPlaying(!motionQuery.matches);
    };
    const updatePageSize = () => setPageSize(desktopQuery.matches ? 2 : 1);
    updateMotion();
    updatePageSize();
    motionQuery.addEventListener("change", updateMotion);
    desktopQuery.addEventListener("change", updatePageSize);
    return () => {
      motionQuery.removeEventListener("change", updateMotion);
      desktopQuery.removeEventListener("change", updatePageSize);
    };
  }, []);

  const goTo = useCallback((index: number) => {
    const gallery = scrollRef.current;
    if (!gallery || testimonials.length === 0) return;
    const nextIndex = (index + testimonials.length) % testimonials.length;
    const slide = gallery.children[nextIndex] as HTMLElement;
    const left = slide.getBoundingClientRect().left - gallery.getBoundingClientRect().left + gallery.scrollLeft;
    setCurrentIndex(nextIndex);
    gallery.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
  }, [reducedMotion, testimonials.length]);

  useEffect(() => {
    if (!isPlaying || isHovered || hasFocus) return;
    const timer = window.setInterval(() => goTo(currentIndex + pageSize), 4500);
    return () => window.clearInterval(timer);
  }, [currentIndex, goTo, hasFocus, isHovered, isPlaying, pageSize]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Customer reviews"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
      }}
    >
      <div className="mb-8 flex justify-end gap-2">
        <Button
          variant="outline"
          size="icon"
          className="rounded-full"
          onClick={() => {
            if (!isPlaying) setHasFocus(false);
            setIsPlaying((playing) => !playing);
          }}
          aria-label={isPlaying ? "Pause customer reviews" : "Play customer reviews"}
          aria-pressed={!isPlaying}
        >
          {isPlaying ? <Pause /> : <Play />}
        </Button>
        <Button variant="outline" size="icon" className="rounded-full" onClick={() => goTo(currentIndex - pageSize)} aria-label="Previous customer review">
          <ArrowLeft />
        </Button>
        <Button variant="outline" size="icon" className="rounded-full" onClick={() => goTo(currentIndex + pageSize)} aria-label="Next customer review">
          <ArrowRight />
        </Button>
      </div>

      <div ref={scrollRef} className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none]">
        {testimonials.map((testimonial, index) => (
          <div
            key={testimonial.author}
            className="w-full flex-none snap-start md:w-[calc((100%-1.5rem)/2)]"
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${testimonials.length}`}
          >
            <blockquote className="flex h-full min-h-[330px] flex-col border-t border-border pt-8 md:pt-10">
              <p className="mb-10 font-display text-xl font-bold leading-snug md:text-2xl">“{testimonial.quote}”</p>
              <footer className="mt-auto text-sm">
                <p>{testimonial.author}</p>
                <p className="text-muted-foreground">{testimonial.role}, {testimonial.company}</p>
              </footer>
            </blockquote>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TestimonialsGallery;
