import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV } from "@/data/content";
import { MoleculeMark } from "./Reveal";

export const jump = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export const Nav = ({ onProcess }) => {
  const [open, setOpen] = useState(false);
  const go = (id) => { jump(id); setOpen(false); };
  return (
    <nav className="nav" data-testid="site-navigation">
      <button className="brand" data-testid="brand-home" onClick={() => go("story")}><MoleculeMark small /><span>THE QUIET<br /><b>SWITCH</b></span></button>
      <div className={`nav-links ${open ? "nav-links--open" : ""}`}>
        {NAV.map((item, i) => <button data-testid={`nav-${item.id}`} key={item.id} onClick={() => go(item.id)}>{`0${i + 1}`} {item.label}</button>)}
        <button className="nav-note" data-testid="process-note-open" onClick={() => { setOpen(false); onProcess(); }}>Process note <ArrowUpRight size={14} /></button>
      </div>
      <button className="menu-button" aria-label="Toggle menu" aria-expanded={open} data-testid="mobile-menu-toggle" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
  );
};
