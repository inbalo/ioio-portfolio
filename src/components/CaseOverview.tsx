import { cn } from "@/lib/utils";

/** Shared project overview block that opens every case study. */
const CaseOverview = ({ items, className }: { items: [string, string][]; className?: string }) => (
  <dl className={cn("grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-8 py-8 border-y border-border", className)} aria-label="Project overview">
    {items.map(([term, value]) => (
      <div key={term}><dt className="label mb-2">{term}</dt><dd className="text-base font-semibold leading-snug">{value}</dd></div>
    ))}
  </dl>
);
export default CaseOverview;
