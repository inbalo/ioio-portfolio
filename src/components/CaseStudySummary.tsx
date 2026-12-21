type CaseStudySummaryProps = {
  goal: string;
  outcome: string;
  evidence: string;
  outcomeLabel?: string;
};

const CaseStudySummary = ({ goal, outcome, evidence, outcomeLabel = "Outcome" }: CaseStudySummaryProps) => (
  <section className="case-summary-band" aria-label={`Project goal and ${outcomeLabel.toLowerCase()}`}>
    <div className="wrap grid md:grid-cols-2 gap-10 md:gap-16">
      <div>
        <h2 className="label text-primary mb-4">Goal</h2>
        <p className="case-summary-statement">{goal}</p>
      </div>
      <div>
        <h2 className="label text-primary mb-4">{outcomeLabel}</h2>
        <p className="case-summary-statement">{outcome}</p>
        <p className="text-sm text-muted-foreground leading-relaxed mt-5">{evidence}</p>
      </div>
    </div>
  </section>
);

export default CaseStudySummary;