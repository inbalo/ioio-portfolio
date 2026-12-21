import { useState } from "react";
import { ArrowLeftRight, Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import DeviceSetupScreen from "./DeviceSetupScreen";
import legacyConsole from "@/assets/legacy-console-soft.webp.asset.json";

const InterfaceComparison = () => {
  const [reveal, setReveal] = useState(50);

  return (
    <figure className="comparison-shell">
      <div className="comparison-toolbar">
        <p className="label">Interface transformation</p>
        <div className="comparison-actions" aria-label="Choose interface view">
          <Button variant={reveal === 100 ? "default" : "outline"} aria-pressed={reveal === 100} onClick={() => setReveal(100)}><Eye />Before</Button>
          <Button variant={reveal === 50 ? "default" : "outline"} size="icon" aria-label="Compare before and design direction" title="Compare before and design direction" onClick={() => setReveal(50)}><ArrowLeftRight /></Button>
          <Button variant={reveal === 0 ? "default" : "outline"} aria-pressed={reveal === 0} onClick={() => setReveal(0)}><Sparkles />After<span className="hidden sm:inline"> · illustrative</span></Button>
        </div>
      </div>
      <div className="comparison-reveal">
        <div className="comparison-after"><DeviceSetupScreen /></div>
        <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - reveal}% 0 0)` }}>
          <img src={legacyConsole.url} alt="Permanently blurred legacy communications console; product details are unreadable" />
        </div>
        <span className="comparison-side-label comparison-label-before">Before · blurred</span>
        <span className="comparison-side-label comparison-label-after">After · illustrative</span>
        <div className="comparison-divider" style={{ left: `${reveal}%` }} aria-hidden="true" />
        <Slider className="comparison-reveal-control" value={[reveal]} onValueChange={([value]) => { if (value !== undefined) setReveal(value); }} min={0} max={100} step={1} thumbLabel="Reveal legacy interface" thumbValueText={`${reveal}% legacy interface revealed`} />
      </div>
      <figcaption className="comparison-caption">
        <p>Legacy image permanently blurred. The after view is an anonymized adaptation of supplied interface patterns with fictional content—not a final product capture.</p>
        <span className="label">NDA-conscious</span>
      </figcaption>
    </figure>
  );
};

export default InterfaceComparison;