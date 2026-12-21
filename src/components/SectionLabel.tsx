import { cn } from "@/lib/utils";

const SectionLabel = ({
  n,
  chapter,
  children,
  marker = "number",
  showChapter = true,
  className,
}: {
  n: string;
  chapter?: string;
  children: React.ReactNode;
  marker?: "number" | "square";
  showChapter?: boolean;
  className?: string;
}) => (
  <div className={cn("mb-8", className)} data-chapter={chapter ? `${chapter}|${typeof children === "string" ? children : ""}` : undefined}>
    {chapter && showChapter && <p className="label text-primary mb-3">{chapter}</p>}
    <div className="flex items-center gap-3">
      {marker === "square" ? <span className="section-label-square" aria-hidden="true" /> : <span className="font-mono text-[11px] font-semibold text-primary border border-border rounded-full h-7 w-7 flex items-center justify-center">{n}</span>}
      <p className="label">{children}</p>
    </div>
  </div>
);
export default SectionLabel;
