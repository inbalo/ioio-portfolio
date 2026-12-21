type Props = {
  problem?: string;
  decision: string;
  why?: string;
  labels?: { problem?: string; decision?: string; why?: string };
};

/** Problem → decision → why layout shared by both case studies. Rows without content are left out. */
const DecisionBlock = ({ problem, decision, why, labels }: Props) => (
  <dl className="decision-block">
    {problem && <div><dt>{labels?.problem ?? "The problem"}</dt><dd>{problem}</dd></div>}
    <div className="is-decision"><dt>{labels?.decision ?? "What we decided"}</dt><dd>{decision}</dd></div>
    {why && <div><dt>{labels?.why ?? "Why"}</dt><dd>{why}</dd></div>}
  </dl>
);
export default DecisionBlock;
