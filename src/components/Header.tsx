import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { BOOK_CALL } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const { pathname } = useLocation();
  const onHome = pathname === "/";
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    links.forEach((l) => { const el = document.getElementById(l.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [onHome]);

  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  const current = (id: string) => (onHome && active === id ? "location" as const : undefined);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      <nav aria-label="Main" className="wrap flex h-20 items-center justify-between gap-4">
        <Link to="/" className="font-display text-[22px] font-extrabold tracking-[-0.045em] whitespace-nowrap">Inbal Ort<span className="text-primary">.</span></Link>
        <div className="flex items-center gap-3 lg:gap-10">
          <div className="hidden lg:flex items-center gap-8">
            {links.map((l) => <a key={l.id} href={href(l.id)} aria-current={current(l.id)} className="nav-link">{l.label}</a>)}
          </div>
          <Button asChild className="btn-accent h-auto px-5 hidden sm:inline-flex"><a href={BOOK_CALL}>Schedule a Consultation <ArrowUpRight /></a></Button>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden rounded-full h-11 w-11" aria-label="Open menu"><Menu /></Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col gap-10 pt-16" aria-describedby={undefined}>
              <SheetTitle className="label">Menu</SheetTitle>
              <ul className="flex flex-col gap-1">
                {links.map((l) => (
                  <li key={l.id}>
                    <SheetClose asChild><a href={href(l.id)} aria-current={current(l.id)} className="mobile-nav-link">{l.label}</a></SheetClose>
                  </li>
                ))}
              </ul>
              <Button asChild className="btn-accent h-auto self-start"><a href={BOOK_CALL}>Schedule a Consultation <ArrowUpRight /></a></Button>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};
export default Header;
