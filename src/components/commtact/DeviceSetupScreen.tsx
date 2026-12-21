import { useState } from "react";
import { Check, ChevronDown, ChevronUp, FileText, Info, LayoutGrid, Library, Moon, PanelLeft, Plus, Radio, Settings, X, Antenna } from "lucide-react";

const Select = ({ label, value }: { label: string; value: string }) => (
  <label className="dss-field"><span>{label}</span><span className="dss-input">{value}<ChevronDown size={14} /></span></label>
);
const Num = ({ label, value }: { label: string; value: number }) => (
  <label className="dss-field"><span>{label}</span><span className="dss-input dss-num">{value}<em>°</em><i><ChevronUp size={11} /><ChevronDown size={11} /></i></span></label>
);

/** Fictional, anonymized adaptation of the guided device-setup step. */
const DeviceSetupScreen = () => {
  const [role, setRole] = useState<"Primary" | "Secondary">("Primary");
  const [notice, setNotice] = useState(true);
  return (
    <div className="dss" aria-label="Anonymized guided setup screen with fictional content">
      <aside className="dss-rail" aria-hidden="true"><b className="dss-logo" /><LayoutGrid /><Library /><FileText /><Settings /><span className="dss-plus"><Plus /></span><PanelLeft /><Moon /></aside>
      <div className="dss-main">
        <header className="dss-top">
          <span className="dss-eyebrow">Create new workspace</span>
          {notice && <span className="dss-toast"><Info size={14} />Mixed versions on Unit B, Unit C<button type="button" aria-label="Dismiss notice" onClick={() => setNotice(false)}><X size={13} /></button></span>}
          <span className="dss-ghost">Cancel</span>
        </header>
        <div className="dss-body">
          <section className="dss-card">
            <div className="dss-card-head"><strong>Devices <small>(4 units)</small></strong><span>1 Lead · 1 Relay · 2 Standby</span></div>
            <div className="dss-row">
              <div className="dss-id">
                <h4><Radio size={16} />Unit A</h4>
                <dl><dt>Model</dt><dd>Type 1</dd><dt>Version</dt><dd>3.x</dd><dt>Status</dt><dd>Ready</dd></dl>
              </div>
              <div className="dss-fields">
                <div className="dss-field"><span>Sync role</span><div className="dss-seg" role="group" aria-label="Sync role">{(["Primary", "Secondary"] as const).map(r => <button type="button" key={r} aria-pressed={role === r} onClick={() => setRole(r)}>{r}</button>)}</div></div>
                <Select label="Time source" value="Automatic" />
                <Select label="Antenna mode" value="Auto" />
                <span />
                <div className="dss-triple"><Num label="Direction" value={0} /><Num label="Tilt min" value={-10} /><Num label="Tilt max" value={75} /></div>
                <Select label="Traffic filter" value="Standard" />
              </div>
            </div>
            <div className="dss-row dss-row-next"><h4><Antenna size={16} />Unit B</h4></div>
          </section>
        </div>
        <footer className="dss-foot">
          <span className="dss-ghost">Back</span>
          <ol className="dss-steps" aria-label="Setup progress, step 4 of 5">{[1, 2, 3].map(n => <li key={n} className="done"><Check size={12} /></li>)}<li className="now">4<b>Devices</b></li><li>5</li></ol>
          <span className="dss-primary">Continue</span>
        </footer>
      </div>
    </div>
  );
};
export default DeviceSetupScreen;
