import { useState } from "react";
import { Check, CircleAlert, Layers3, Moon, Sun, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const DesignSystemPlayground = () => {
  const [theme, setTheme] = useState("dark");
  const [compact, setCompact] = useState(false);
  const [state, setState] = useState("Ready");
  const [profile, setProfile] = useState("Standard");
  const [saved, setSaved] = useState(false);
  const StateIcon = state === "Ready" ? Check : state === "Review" ? CircleAlert : TriangleAlert;

  return <figure aria-label="Anonymized design system exhibit">
    <div className="ds-exhibit-toolbar"><div className="flex items-center gap-3"><Layers3 className="text-primary" /><p className="label">Foundations → Components → Patterns</p></div><div className="flex flex-wrap items-center gap-5"><div className="flex gap-1" role="group" aria-label="Exhibit theme"><Button variant={theme === "light" ? "default" : "outline"} size="icon" aria-label="Light exhibit theme" aria-pressed={theme === "light"} title="Light theme" onClick={() => setTheme("light")}><Sun /></Button><Button variant={theme === "dark" ? "default" : "outline"} size="icon" aria-label="Dark exhibit theme" aria-pressed={theme === "dark"} title="Dark theme" onClick={() => setTheme("dark")}><Moon /></Button></div><label className="flex items-center gap-3 text-sm" htmlFor="exhibit-density">Compact<Switch id="exhibit-density" checked={compact} onCheckedChange={setCompact} /></label></div></div>
    <div className="ds-exhibit public-product" data-exhibit-theme={theme} data-density={compact ? "compact" : "comfortable"}>
      <div className="ds-exhibit-foundations"><p className="public-product-kicker">01 / Foundations</p><h3>One language.<br />Many contexts.</h3><p>Semantic roles separate action, attention and structure.</p><div className="ds-exhibit-swatches"><span className="ds-swatch-action" title="Action" /><span className="ds-swatch-success" title="Ready" /><span className="ds-swatch-warning" title="Attention" /><span className="ds-swatch-surface" title="Surface" /></div><div className="ds-exhibit-type"><strong>Aa</strong><span>Hierarchy / Size & weight</span></div><div className="ds-exhibit-spacing" aria-label="Spacing scale"><i /><i /><i /><i /></div><p className="public-product-kicker">Space / Consistent rhythm</p></div>
      <div className="ds-exhibit-components"><p className="public-product-kicker">02 / Components & states</p><div className="ds-exhibit-control-row"><div><h4>Selection</h4><p>A shared track, a clear selected state.</p></div><div className="ds-exhibit-segment" role="group" aria-label="Sample profile">{["Standard", "Custom"].map(value => <Button key={value} variant="ghost" aria-pressed={profile === value} onClick={() => { setProfile(value); setSaved(false); }}>{value}</Button>)}</div></div><div className="ds-exhibit-control-row"><div><h4>Status</h4><p>Icon and text; never colour alone.</p></div><div className="flex flex-wrap gap-2" role="group" aria-label="Sample status">{["Ready", "Review", "Unavailable"].map(value => <Button key={value} variant="ghost" aria-pressed={state === value} onClick={() => setState(value)}>{value}</Button>)}</div></div><div className="ds-exhibit-record"><div><strong>Sample item</strong><p>{profile} profile</p></div><span className={`public-product-state ${state === "Ready" ? "" : "is-review"}`}><StateIcon size={17} />{state}</span></div><div className="ds-exhibit-control-row"><div><h4>Action hierarchy</h4><p>One primary action, a quiet alternative.</p></div><div className="flex flex-wrap gap-3"><Button onClick={() => setSaved(true)}><Check />{saved ? "Applied" : "Apply profile"}</Button><Button variant="outline" disabled={!saved && profile === "Standard"} onClick={() => { setProfile("Standard"); setSaved(false); }}>Reset</Button></div></div><p className="ds-exhibit-feedback" role="status">{saved ? `${profile} profile applied to the sample item.` : "Draft profile"}</p></div>
    </div>
    <figcaption className="text-sm text-muted-foreground mt-6 max-w-3xl">A public adaptation of the exported light, dark, compact, selection and state patterns. Branding, domain-specific fields and original data are omitted; this exhibit does not reproduce the complete internal library.</figcaption>
  </figure>;
};

export default DesignSystemPlayground;