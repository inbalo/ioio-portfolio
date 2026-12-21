import { useState } from "react";
import { Activity, ArrowRight, Check, ChevronRight, CircleAlert, Grid2X2, Layers3, ListChecks, Network, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export type PublicScreenView = "comparison" | "connections" | "setup";

const units = [
  { name: "Unit A", state: "Ready", detail: "Up to date" },
  { name: "Unit B", state: "Review", detail: "Needs attention" },
  { name: "Unit C", state: "Ready", detail: "Up to date" },
];

export const screenDescriptions: Record<PublicScreenView, { title: string; text: string; icon: typeof Network }> = {
  comparison: { title: "Comparison", text: "A shared frame and aligned information make differences easier to scan. Technical fields and original values have been removed.", icon: Grid2X2 },
  connections: { title: "Connections", text: "A coordinated list, diagram and detail panel retain the spatial pattern. This abstract diagram contains no geography or real network topology.", icon: Network },
  setup: { title: "Setup", text: "A staged form applies the exported section and selection patterns. Original configuration options have been replaced with generic examples.", icon: ListChecks },
};

export const PublicProductScreen = ({ view = "comparison", compact = false }: { view?: PublicScreenView; compact?: boolean }) => {
  const [selected, setSelected] = useState("Unit B");
  const [step, setStep] = useState(0);
  const [workspace, setWorkspace] = useState("Demo workspace");
  const [profile, setProfile] = useState("standard");
  const current = units.find(unit => unit.name === selected) ?? units[0];
  return (
    <div className={`public-product ${compact ? "public-product-compact" : ""}`} aria-label={`Anonymized ${screenDescriptions[view].title.toLowerCase()} screen with fictional content`}>
      <div className="public-product-header"><span className="flex items-center gap-2"><Layers3 size={19} /><strong>Workspace</strong></span><span className="public-product-kicker">Public specimen</span><span className="public-product-state"><Check size={14} />Draft</span></div>
      <div className="public-product-body">
        <aside className="public-product-rail" aria-hidden="true"><Grid2X2 /><Activity /><ListChecks /><Settings2 /></aside>
        <div className="public-product-content">
          <div className="public-product-title"><div><p className="public-product-kicker">Workspace / {screenDescriptions[view].title}</p><h3>{view === "comparison" ? "Compare units" : view === "connections" ? "Connection overview" : "Create a workspace"}</h3></div><span className="public-product-kicker">Sample data</span></div>
          {view !== "setup" && <div className="public-product-summary"><span><strong>Overview</strong>One shared workspace</span><span><strong>Selection</strong>{selected}</span><span><strong>Review</strong>One item needs attention</span></div>}
          {view === "comparison" && <div className="public-product-table-scroll"><table className="public-product-table"><thead><tr><th>Overview</th>{units.map(unit => <th key={unit.name}>{compact ? unit.name : <Button variant="ghost" aria-pressed={selected === unit.name} onClick={() => setSelected(unit.name)}>{unit.name}</Button>}</th>)}</tr></thead><tbody>{["Status", "Information", "Details", "Configuration", "Activity"].map((row, index) => <tr key={row}><th scope="row">{row}</th>{units.map(unit => <td key={unit.name} data-selected={selected === unit.name}>{index === 0 ? <span className={`public-product-state ${unit.state === "Review" ? "is-review" : ""}`}>{unit.state === "Review" ? <CircleAlert size={14} /> : <Check size={14} />}{unit.state}</span> : index === 1 ? unit.detail : index === 2 ? "Available" : index === 3 ? "Default profile" : "Sample event"}</td>)}</tr>)}</tbody></table></div>}
          {view === "connections" && <div className="public-product-connections"><div className="public-product-list">{units.map(unit => <Button key={unit.name} variant="ghost" aria-pressed={selected === unit.name} onClick={() => setSelected(unit.name)}><span>{unit.name}</span>{unit.state === "Review" ? <CircleAlert size={15} /> : <Check size={15} />}</Button>)}</div><div className="public-product-diagram"><svg viewBox="0 0 400 260" role="img" aria-label="Fictional abstract connection diagram"><path d="M80 180 L200 65 L320 180 M80 180 L320 180" /><circle cx="80" cy="180" r="12" /><circle cx="200" cy="65" r="12" /><circle cx="320" cy="180" r="12" /><text x="80" y="215">Unit A</text><text x="200" y="40">Unit B</text><text x="320" y="215">Unit C</text></svg></div><div className="public-product-detail"><p className="public-product-kicker">Selected unit</p><h4>{current.name}</h4><span className={`public-product-state ${current.state === "Review" ? "is-review" : ""}`}><CircleAlert size={14} />{current.state}</span><dl><dt>Information</dt><dd>{current.detail}</dd><dt>Profile</dt><dd>Sample profile</dd></dl></div></div>}
          {view === "setup" && <div className="public-product-setup"><ol>{["Details", "Options", "Review"].map((label, i) => <li key={label} data-active={step === i}><span>{i + 1}</span>{label}</li>)}</ol><div className="public-product-form"><div><h4>{["Workspace details", "Workspace options", "Review your workspace"][step]}</h4><p>{["Define the shared context.", "Choose a consistent starting point.", "Check the sample configuration before continuing."][step]}</p></div><div>{step === 0 ? <label>Workspace name<input aria-label="Workspace name" value={workspace} onChange={event => setWorkspace(event.target.value)} /></label> : step === 1 ? <label>Profile<select aria-label="Profile" value={profile} onChange={event => setProfile(event.target.value)}><option value="standard">Standard</option><option value="custom">Custom</option></select></label> : <p className="public-product-state"><Check size={16} />{workspace} · {profile} profile ready for review</p>}</div></div><div className="public-product-form-footer"><Button variant="outline" disabled={step === 0} onClick={() => setStep(value => value - 1)}>Back</Button><Button onClick={() => setStep(value => value === 2 ? 0 : value + 1)}>{step === 2 ? "Start again" : "Continue"}<ArrowRight size={14} /></Button></div></div>}
          <div className="public-product-bottom"><span>Shared selection · Consistent patterns</span><span>Fictional data<ChevronRight size={12} /></span></div>
        </div>
      </div>
    </div>
  );
};

const PublicScreenGallery = () => {
  const [view, setView] = useState<PublicScreenView>("comparison");
  const description = screenDescriptions[view];
  return <figure className="public-screen-gallery"><div className="flex flex-wrap gap-3 mb-6" aria-label="Choose anonymized screen">{(Object.keys(screenDescriptions) as PublicScreenView[]).map(key => { const Icon = screenDescriptions[key].icon; return <Button key={key} variant={view === key ? "default" : "outline"} aria-pressed={view === key} onClick={() => setView(key)}><Icon />{screenDescriptions[key].title}</Button>; })}</div><PublicProductScreen key={view} view={view} /><figcaption className="grid md:grid-cols-[.45fr_1fr] gap-4 mt-6"><p className="label text-primary">Adapted from supplied patterns</p><p className="text-sm text-muted-foreground max-w-3xl">{description.text} These are anonymized portfolio reconstructions, not final product captures.</p></figcaption></figure>;
};

export default PublicScreenGallery;