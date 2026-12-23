import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { STAGES } from "@/data/content";
import { MechanismScene } from "./MechanismScene";
import { Kicker, Reveal } from "./Reveal";

const STEP_MS = 4800;
const SPEEDS = [0.5, 1, 2];
const SKIP = "input, textarea, select, [contenteditable='true'], [role='dialog']";

export const Mechanism = () => {
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [withDrug, setWithDrug] = useState(true);
  const layoutRef = useRef(null);
  const stageRef = useRef(null);
  const active = useInView(stageRef, { amount: 0.5 });
  useEffect(() => {
    if (!playing) return undefined;
    const t = setTimeout(() => { if (stage >= STAGES.length - 1) setPlaying(false); else setStage(stage + 1); }, STEP_MS / speed);
    return () => clearTimeout(t);
  }, [playing, stage, speed]);
  const toggle = () => { if (!playing && stage === STAGES.length - 1) setStage(0); setPlaying(!playing); };
  const replay = () => { setStage(0); setPlaying(true); };
  const go = (d) => { setPlaying(false); setStage(Math.min(STAGES.length - 1, Math.max(0, stage + d))); };
  useEffect(() => {
    const actions = { " ": toggle, ArrowLeft: () => go(-1), ArrowRight: () => go(1), r: replay, R: replay };
    const onKey = (e) => {
      const fn = actions[e.key];
      if (!fn || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      const t = e.target instanceof Element ? e.target : null;
      if (t?.closest(SKIP) || document.querySelector("[role='dialog']")) return;
      const inside = layoutRef.current?.contains(t);
      if (!active && !inside) return;
      const control = t?.closest("button, a, [role='tab']");
      if (control && (!inside || e.key === " ")) return;
      e.preventDefault();
      fn();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  const current = STAGES[stage];
  return (
    <section id="mechanism" className="section mechanism-section" data-testid="mechanism-section">
      <Kicker num="03" label="INSIDE THE ACID FACTORY" />
      <div className="mechanism-heading"><Reveal><h2>Turn the<br /><em>volume</em> down.</h2></Reveal><Reveal delay={0.12}><p>Follow one dose from capsule to locked pump in five stages. Switch between with and without omeprazole to compare.</p></Reveal></div>
      <motion.div ref={layoutRef} className="mechanism-layout" onViewportEnter={() => { if (!reduce && stage === 0 && !playing) setPlaying(true); }} viewport={{ once: true, amount: 0.3 }}>
        <div className="pump-stage" data-testid="pump-stage" ref={stageRef} tabIndex={0} role="group" aria-label="Mechanism simulation. Keyboard: Space play or pause, Left and Right arrows change stage, R replays." aria-keyshortcuts="Space ArrowLeft ArrowRight R">
          <div className="stage-label"><span className="pulse-dot" />LIVE SIMULATION <b data-testid="mechanism-stage-indicator">STAGE 0{stage + 1} / 05</b></div>
          <MechanismScene stage={stage} withDrug={withDrug} />
          <div className="sim-progress"><span key={`${stage}-${playing}-${speed}`} className={playing ? "is-running" : ""} style={{ animationDuration: `${STEP_MS / speed}ms` }} /></div>
          <div className="sim-controls" data-testid="mechanism-controls">
            <button className="ctrl" data-testid="sim-prev" aria-label="Previous stage" disabled={stage === 0} onClick={() => go(-1)}><ChevronLeft size={16} /></button>
            <button className="ctrl ctrl--main" data-testid="sim-play-toggle" aria-label={playing ? "Pause" : "Play"} onClick={toggle}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
            <button className="ctrl" data-testid="sim-replay" aria-label="Replay" onClick={replay}><RotateCcw size={15} /></button>
            <button className="ctrl" data-testid="sim-next" aria-label="Next stage" disabled={stage === STAGES.length - 1} onClick={() => go(1)}><ChevronRight size={16} /></button>
            <div className="ctrl-group" role="group" aria-label="Speed">{SPEEDS.map((v) => <button key={v} data-testid={`sim-speed-${v}`} className={`ctrl-pill ${speed === v ? "is-on" : ""}`} onClick={() => setSpeed(v)}>{v}×</button>)}</div>
            <div className="ctrl-group ctrl-group--mode" role="group" aria-label="Comparison mode">
              <button data-testid="sim-mode-with" className={`ctrl-pill ${withDrug ? "is-on" : ""}`} onClick={() => setWithDrug(true)}>With omeprazole</button>
              <button data-testid="sim-mode-without" className={`ctrl-pill ${!withDrug ? "is-on" : ""}`} onClick={() => setWithDrug(false)}>Without</button>
            </div>
          </div>
          <p className="sim-caption" data-testid="mechanism-caption" aria-live="polite"><b>{current.title}.</b> {withDrug ? current.text : current.without}</p>
          <p className="kbd-hint" data-testid="sim-keyboard-hint" aria-hidden="true"><kbd>Space</kbd> play / pause <kbd>←</kbd><kbd>→</kbd> stage <kbd>R</kbd> replay</p>
        </div>
        <div className="step-list" data-testid="mechanism-step-list">
          {STAGES.map((st, i) => <button data-testid={`mechanism-step-${i + 1}`} className={`step-card ${stage === i ? "step-card--active" : ""}`} key={st.title} aria-current={stage === i ? "step" : undefined} onClick={() => { setStage(i); setPlaying(false); }}><span className="step-number">0{i + 1}</span><span><strong>{st.title}</strong><small>{st.short}</small></span></button>)}
        </div>
      </motion.div>
    </section>
  );
};
