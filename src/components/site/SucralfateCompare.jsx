import { useState } from "react";
import { SUCRALFATE_ROWS } from "@/data/content";
import { Kicker, Reveal } from "./Reveal";

const Visual = ({ side }) => (
  <svg viewBox="0 0 300 150" className="ulcer-svg" role="img" aria-label={side === "o" ? "Fewer acid ions above an ulcer" : "A protective layer covering an ulcer while acid remains"} data-testid={`ulcer-visual-${side}`}>
    <path d="M0 110 H95 Q150 160 205 110 H300 V150 H0Z" className="ulcer-wall" />
    {side === "s" && <path d="M88 108 Q150 150 212 108 Q150 132 88 108Z" className="ulcer-coat" />}
    {(side === "o" ? [[60, 40], [230, 60]] : [[40, 30], [90, 60], [150, 35], [210, 55], [260, 30], [120, 80]]).map(([x, y]) => <text key={`${x}${y}`} x={x} y={y} className="ulcer-ion">H⁺</text>)}
  </svg>
);

export const SucralfateCompare = () => {
  const [side, setSide] = useState("o");
  return (
    <section id="compare" className="section compare-section" data-testid="sucralfate-section">
      <Kicker num="05" label="NOT ALL TREATMENTS WORK ALIKE" />
      <div className="mechanism-heading"><Reveal><h2>Tap or<br /><em>bandage?</em></h2></Reveal><Reveal delay={0.12}><p>Sucralfate also treats ulcers, but it never touches the pump. It protects the wound while omeprazole cuts the acid.</p></Reveal></div>
      <div className="compare-toggle" role="tablist" aria-label="Choose treatment">
        <button role="tab" aria-selected={side === "o"} data-testid="compare-omeprazole" className={side === "o" ? "is-on" : ""} onClick={() => setSide("o")}>Omeprazole</button>
        <button role="tab" aria-selected={side === "s"} data-testid="compare-sucralfate" className={side === "s" ? "is-on" : ""} onClick={() => setSide("s")}>Sucralfate</button>
      </div>
      <div className="compare-layout">
        <div className="compare-visual"><Visual side={side} /><p>{side === "o" ? "Fewer H⁺ ions are made, so the ulcer sits in less acid." : "Acid stays the same, but a sticky layer shields the ulcer while it heals."}</p></div>
        <div className="compare-table" data-testid="sucralfate-table">
          <div className="compare-row compare-row--head"><span /><span className={side === "o" ? "hl" : ""}>OMEPRAZOLE</span><span className={side === "s" ? "hl" : ""}>SUCRALFATE</span></div>
          {SUCRALFATE_ROWS.map(([k, o, s]) => <div key={k} className="compare-row"><span>{k}</span><span className={side === "o" ? "hl" : ""}>{o}</span><span className={side === "s" ? "hl" : ""}>{s}</span></div>)}
        </div>
      </div>
    </section>
  );
};
