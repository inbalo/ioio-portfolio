import { useEffect, useState } from "react";

type Chapter = { el: HTMLElement; chapter: string; title: string };

/** Reading progress bar plus a sticky chapter list (desktop) built from SectionLabel chapters on the page. */
const ChapterNav = () => {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const found = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]")).map((el) => {
      const [chapter, title] = (el.dataset.chapter ?? "").split("|");
      return { el, chapter, title };
    });
    setChapters(found);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      let idx = -1;
      found.forEach((c, i) => { if (c.el.getBoundingClientRect().top < window.innerHeight * 0.4) idx = i; });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="reading-progress" aria-hidden="true"><span style={{ transform: `scaleX(${progress})` }} /></div>
      {chapters.length > 0 && (
        <nav aria-label="Case study chapters" className={`chapter-nav ${active >= 0 ? "is-visible" : ""}`}>
          <ol>
            {chapters.map((c, i) => (
              <li key={i}>
                <button type="button" aria-current={i === active ? "step" : undefined} onClick={() => c.el.scrollIntoView({ behavior: "smooth", block: "start" })}>
                  <span>{c.chapter}</span>{c.title && c.title !== c.chapter && <small>{c.title}</small>}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </>
  );
};
export default ChapterNav;
