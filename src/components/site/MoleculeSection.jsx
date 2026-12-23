import { useState } from "react";
import { MOLECULE_FACTS, MOLECULE_PARTS } from "@/data/content";
import { OmeprazoleStructure } from "./OmeprazoleStructure";
import { Kicker, Reveal } from "./Reveal";

export const MoleculeSection = () => {
  const [active, setActive] = useState("sulfinyl");
  const part = MOLECULE_PARTS.find((p) => p.id === active);
  return (
    <section id="molecule" className="section molecule-section" data-testid="molecule-section">
      <Kicker num="02" label="MEET THE MOLECULE" />
      <div className="mechanism-heading">
        <Reveal><h2>Four parts.<br /><em>One job.</em></h2></Reveal>
        <Reveal delay={0.12}><p>5-methoxy-2-[(4-methoxy-3,5-dimethylpyridin-2-yl)methylsulfinyl]-1H-benzimidazole. Tap a region of the structure to see what each part does.</p></Reveal>
      </div>
      <div className="molecule-layout">
        <div className="structure-card">
          <div className="stage-label"><span>2D SKELETAL STRUCTURE</span><b>OMEPRAZOLE</b></div>
          <OmeprazoleStructure active={active} onSelect={setActive} />
          <div className="atom-legend"><span><i className="dot dot--n" />Nitrogen</span><span><i className="dot dot--o" />Oxygen</span><span><i className="dot dot--s" />Sulfur</span><span>Unlabelled corners = carbon</span></div>
        </div>
        <div>
          <div className="part-list" role="tablist" aria-label="Molecule regions">
            {MOLECULE_PARTS.map((p) => <button role="tab" aria-controls={`molecule-detail-${p.id}`} aria-selected={active === p.id} id={`molecule-tab-${p.id}`} key={p.id} data-testid={`molecule-part-${p.id}`} className={`part-chip ${active === p.id ? "part-chip--on" : ""}`} onClick={() => setActive(p.id)}>{p.name}</button>)}
          </div>
          <div className="part-detail" role="tabpanel" id={`molecule-detail-${active}`} aria-labelledby={`molecule-tab-${active}`} data-testid="molecule-part-detail" aria-live="polite"><span>{part.tag}</span><h3>{part.name}</h3><p>{part.text}</p></div>
          <dl className="fact-grid" data-testid="molecule-facts">{MOLECULE_FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
};
