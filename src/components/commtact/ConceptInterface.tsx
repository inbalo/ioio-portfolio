import { Activity, Antenna, Check, ChevronDown, CircleGauge, Command, Radio, Settings2, ShieldCheck, Waypoints } from "lucide-react";

const nodes = [
  { name: "Alpha 01", x: 16, y: 63, active: true },
  { name: "Relay 04", x: 48, y: 28, active: true },
  { name: "Alpha 07", x: 78, y: 57, active: true },
  { name: "Station 02", x: 51, y: 78, active: false },
];

const ConceptInterface = ({ compact = false }: { compact?: boolean }) => (
  <div className={`concept-interface ${compact ? "concept-compact" : ""}`} aria-label="Representative redesigned network operations interface with fictional data">
    <div className="concept-topbar">
      <div className="flex items-center gap-3">
        <span className="concept-mark"><Command size={14} /></span>
        <span className="font-display text-sm font-semibold">Link operations</span>
        <span className="concept-divider" />
        <span className="label hidden sm:block">Network 04</span>
      </div>
      <div className="flex items-center gap-3">
        <span className="concept-live"><span className="h-1.5 w-1.5 rounded-full bg-success" />Live</span>
        <span className="concept-avatar">IO</span>
      </div>
    </div>

    <div className="concept-body">
      <aside className="concept-sidebar" aria-hidden="true">
        <CircleGauge className="text-primary" />
        <Radio />
        <Waypoints />
        <Activity />
        <Settings2 />
      </aside>

      <div className="concept-main">
        <div className="concept-heading">
          <div>
            <p className="label mb-2">Operations / Overview</p>
            <h3>Good morning, operator.</h3>
          </div>
          <button type="button" className="concept-select">All units <ChevronDown size={13} /></button>
        </div>

        <div className="concept-stats">
          {[
            ["Link quality", "98%", "+2.4%"],
            ["Active nodes", "12", "All connected"],
            ["Latency", "18 ms", "Within range"],
          ].map(([label, value, note]) => (
            <div className="concept-stat" key={label}>
              <p>{label}</p>
              <strong>{value}</strong>
              <span>{note}</span>
            </div>
          ))}
        </div>

        <div className="concept-grid">
          <div className="concept-topology">
            <div className="concept-panel-heading"><span>Network topology</span><span className="label">12 nodes</span></div>
            <div className="topology-canvas">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M16 63 L48 28 L78 57 M48 28 L51 78 L78 57 M16 63 L51 78" />
              </svg>
              {nodes.map((node) => (
                <div key={node.name} className={`topology-node ${node.active ? "is-active" : ""}`} style={{ left: `${node.x}%`, top: `${node.y}%` }}>
                  <span /><small>{node.name}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="concept-status">
            <div className="concept-panel-heading"><span>System health</span><ShieldCheck size={15} className="text-primary" /></div>
            {["Primary link", "Encryption", "Relay network"].map((item) => (
              <div className="concept-status-row" key={item}><span>{item}</span><span className="text-success"><Check size={12} />Ready</span></div>
            ))}
            <div className="concept-signal">
              <div><span>Signal strength</span><Antenna size={14} /></div>
              <div className="signal-bars" aria-hidden="true">{[42, 58, 74, 90, 66, 82, 96, 72, 86, 64, 78, 92].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <p className="concept-disclaimer">Representative UI · Fictional data · Sensitive details omitted</p>
  </div>
);

export default ConceptInterface;
