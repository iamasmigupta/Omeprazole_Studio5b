import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import Lenis from "lenis";
import "@/App.css";
import "@/styles/sections.css";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { ShortVersion } from "@/components/site/ShortVersion";
import { MoleculeSection } from "@/components/site/MoleculeSection";
import { Mechanism } from "@/components/site/Mechanism";
import { Practicals } from "@/components/site/Practicals";
import { SucralfateCompare } from "@/components/site/SucralfateCompare";
import { PantoprazoleCompare } from "@/components/site/PantoprazoleCompare";
import { OmezCase } from "@/components/site/OmezCase";
import { Quiz } from "@/components/site/Quiz";
import { Context, Footer } from "@/components/site/Context";
import { ProcessNote } from "@/components/site/ProcessNote";

export default function App() {
  const [processOpen, setProcessOpen] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    let id;
    const raf = (time) => { lenis.raf(time); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); };
  }, []);
  const openNote = () => setProcessOpen(true);
  return (
    <main data-testid="app-shell">
      <Nav onProcess={openNote} />
      <Hero />
      <div className="marquee" aria-hidden="true"><div>SMALL MOLECULE / BIG RELIEF <i>✳</i> SMALL MOLECULE / BIG RELIEF <i>✳</i> SMALL MOLECULE / BIG RELIEF <i>✳</i></div></div>
      <ShortVersion />
      <MoleculeSection />
      <Mechanism />
      <Practicals />
      <SucralfateCompare />
      <PantoprazoleCompare />
      <OmezCase />
      <Quiz />
      <Context onProcess={openNote} />
      <Footer />
      <AnimatePresence>{processOpen && <ProcessNote onClose={() => setProcessOpen(false)} />}</AnimatePresence>
    </main>
  );
}
