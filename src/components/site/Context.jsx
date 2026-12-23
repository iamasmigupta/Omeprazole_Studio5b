import { ArrowUpRight } from "lucide-react";
import { SOURCES } from "@/data/content";
import { Kicker, MoleculeMark, Reveal } from "./Reveal";

const TIMELINE = [
  ["THE CLUE", "1970s. Researchers at Astra (Hässle) in Sweden found that substituted benzimidazoles could block the final step of acid secretion."],
  ["THE SWITCH", "1988. Omeprazole launched as the first proton pump inhibitor, reaching the US in 1989."],
  ["THE DIFFERENCE", "Unlike an antacid, it doesn't just mop up acid. It reduces how much is made at the source."],
];

export const Context = ({ onProcess }) => (
  <section id="context" className="section context-section" data-testid="context-section">
    <Kicker num="09" label="ZOOMING OUT" />
    <div className="context-grid">
      <Reveal><div className="timeline-label"><span>HOW WE GOT HERE</span><b>01—03</b></div><h2>From chemistry<br />to <em>calm.</em></h2></Reveal>
      <Reveal delay={0.15} className="timeline">{TIMELINE.map(([t, p], i) => <div key={t} className="timeline-item"><span>0{i + 1}</span><div><b>{t}</b><p>{p}</p></div></div>)}</Reveal>
    </div>
    <div className="sources" data-testid="sources-list"><span>SOURCES</span><ol>{SOURCES.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noreferrer">{s.label} <ArrowUpRight size={12} /></a></li>)}</ol></div>
    <div className="closing-line"><span>SCIENCE, MADE LEGIBLE</span><strong>One small switch.<br />A world of difference.</strong><button data-testid="closing-process-note" onClick={onProcess}>Read the process note <ArrowUpRight size={15} /></button></div>
  </section>
);

export const Footer = () => (
  <footer className="footer"><div className="footer-brand"><MoleculeMark /><span>THE QUIET<br /><b>SWITCH</b></span></div><p>Interactive molecule explainer<br />Studio 5B · Omeprazole · Educational use only</p><span className="footer-mark">ASMI GUPTA · OMEPRAZOLE · STUDIO 5B ↗</span></footer>
);
