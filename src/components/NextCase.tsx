import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const NextCase = ({ to, headline, name }: { to: string; headline: string; name: string }) => (
  <section className="pb-20">
    <div className="wrap">
      <Link to={to} className="next-case group">
        <div>
          <p className="label mb-3">Next case study</p>
          <p className="type-card">{headline}</p>
          <p className="text-sm text-soft mt-2">{name}</p>
        </div>
        <ArrowUpRight className="w-9 h-9 shrink-0 text-primary transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
      </Link>
    </div>
  </section>
);
export default NextCase;
