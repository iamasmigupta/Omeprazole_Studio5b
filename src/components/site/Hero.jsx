import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { jump } from "./Nav";

const atoms = [
  { x: 58, y: 31, label: "N", tone: "nitrogen" }, { x: 77, y: 22, label: "O", tone: "oxygen" },
  { x: 84, y: 48, label: "S", tone: "sulfur" }, { x: 67, y: 72, label: "N", tone: "nitrogen" },
  { x: 35, y: 62, label: "O", tone: "oxygen" }, { x: 25, y: 39, label: "C", tone: "carbon" },
];

const MoleculeGraphic = () => (
  <div className="molecule-graphic" data-testid="molecule-graphic" aria-label="Abstract animated motif inspired by omeprazole's atoms">
    <div className="orb orb-a" /><div className="orb orb-b" /><div className="orb orb-c" />
    <svg viewBox="0 0 100 100" role="presentation"><path d="M25 39 L58 31 L77 22 L84 48 L67 72 L35 62 Z M58 31 L67 72 M25 39 L35 62 M77 22 L84 48" /><path className="dashed" d="M12 74 C31 95 72 94 91 68" /></svg>
    {atoms.map((a) => <div key={`${a.x}-${a.y}`} className={`atom atom--${a.tone}`} style={{ left: `${a.x}%`, top: `${a.y}%` }}>{a.label}</div>)}
    <div className="molecule-caption"><span>OMEPRAZOLE</span><b>C₁₇H₁₉N₃O₃S</b></div>
  </div>
);

export const Hero = () => {
  const reduce = useReducedMotion();
  const [scroll, setScroll] = useState(0);
  useEffect(() => {
    if (reduce) return undefined;
    const update = () => setScroll(window.scrollY);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [reduce]);
  return (
    <section id="story" className="hero" data-testid="hero-section">
      <div className="hero-grid" /><div className="hero-orbit" style={{ transform: `translateY(${scroll * 0.08}px) rotate(${scroll * 0.02}deg)` }} />
      <div className="hero-copy">
        <div className="eyebrow"><span>STUDIO 5B / MOLECULE 01</span><span>THE ACID STORY</span></div>
        <h1><span className="masked-line">A quieter</span><span className="masked-line accent-line">stomach.</span></h1>
        <p className="hero-intro">Meet omeprazole, a small molecule with one very specific job: switching off the pumps that fill your stomach with acid.</p>
        <div className="hero-actions">
          <button className="circle-cta" data-testid="hero-explore-button" onClick={() => jump("mechanism")}><span>Watch<br />the switch</span><ArrowDown size={19} /></button>
          <button className="hero-link" data-testid="hero-molecule-link" onClick={() => jump("molecule")}>Meet the molecule →</button>
        </div>
      </div>
      <div className="hero-visual"><MoleculeGraphic /><p className="hero-motif-note" data-testid="hero-motif-note"><span>Abstract scientific visualisation</span>The actual chemical structure of omeprazole is explored in the molecular structure section.</p><div className="hero-side-label">A PROTON PUMP INHIBITOR <span>↗</span></div></div>
      <div className="hero-meta"><span>01 — 09</span><span>SCROLL TO DECODE <ArrowDown size={14} /></span><span>ASMI GUPTA / STUDIO 5B</span></div>
    </section>
  );
};
