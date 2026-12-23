import { useEffect } from "react";
import { motion } from "framer-motion";
import { Download, X } from "lucide-react";
import { asset } from "@/data/content";

export const PDF_PATH = "/AsmiGupta_Omeprazole_Studio5b_ProcessNote.pdf";

const BLOCKS = [
  ["CONCEPT", "Make an invisible molecular mechanism feel tangible. The story follows one idea: omeprazole is a switch that turns down acid production."],
  ["RESEARCH", "Structure, mechanism and uses were checked against NHS, StatPearls, PubChem and Shin & Sachs (2008). Brand and price details come from Dr. Reddy's and Apollo Pharmacy."],
  ["DESIGN", "Deep indigo for a clinical night-sky, coral-orange as the single signal of acid, editorial serif type with mono labels, and hand-built scientific SVGs."],
  ["AI DISCLOSURE", "ChatGPT (OpenAI): research, understanding omeprazole's mechanism and refining the scientific content. Claude (Anthropic): website development, frontend coding, UI refinement and the interactive components. Asmi Gupta set the brief, creative direction and requirements, and reviewed the output."],
];

export const ProcessNote = ({ onClose }) => {
  useEffect(() => {
    document.querySelector('[data-testid="process-note-close"]')?.focus();
  }, []);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="process-modal" role="dialog" aria-modal="true" aria-labelledby="process-note-title" initial={{ y: 30, scale: 0.98 }} animate={{ y: 0, scale: 1 }} onClick={(e) => e.stopPropagation()} data-testid="process-note-modal">
        <button className="icon-button modal-close" aria-label="Close process note" data-testid="process-note-close" onClick={onClose}><X size={18} /></button>
        <div className="section-kicker"><span>PROCESS NOTE</span><i /></div>
        <h2 id="process-note-title">Quiet science.<br /><em>Clear signal.</em></h2>
        <p className="modal-lede">The rationale behind <strong>“The Quiet Switch”</strong>, an interactive explainer for people who don’t speak fluent science.</p>
        <div className="process-grid">{BLOCKS.map(([k, v]) => <div key={k}><span>{k}</span><p>{v}</p></div>)}</div>
        <a className="outline-button" href={asset(PDF_PATH)} download data-testid="process-note-download"><Download size={16} /> Download one-page PDF</a>
      </motion.div>
    </motion.div>
  );
};
