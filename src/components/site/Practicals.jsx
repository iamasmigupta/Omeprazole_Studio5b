import { Beaker, ShieldCheck, Sparkles } from "lucide-react";
import { Kicker, Reveal } from "./Reveal";

export const Practicals = () => (
  <section id="taking-it" className="section bento-section" data-testid="taking-it-section">
    <Kicker num="04" label="THE PRACTICALS" />
    <div className="bento-heading"><Reveal><h2>Designed to<br /><em>work quietly.</em></h2></Reveal><Reveal delay={0.15}><p>The essentials, without the medical maze.</p></Reveal></div>
    <div className="bento-grid">
      <Reveal className="bento-card bento-dose"><div className="card-top"><span>HOW IT’S TAKEN</span><Beaker size={19} /></div><div className="pill-visual"><div className="pill half-one" /><div className="pill half-two" /></div><h3>Usually a capsule.</h3><p>Usually once a day, 30–60 minutes before breakfast, exactly as prescribed. Capsules (or gastro-resistant tablets) are usually swallowed whole, because the delayed-release coating protects the medicine from stomach acid. It is not an instant antacid: relief builds over a few days.</p><span className="card-index">01</span></Reveal>
      <Reveal delay={0.12} className="bento-card bento-treat"><div className="card-top"><span>WHAT IT TREATS</span><ShieldCheck size={19} /></div><h3>When acid<br />crosses a line.</h3><ul><li>Acid reflux & heartburn (GORD): acid flows back up into the food pipe</li><li>Stomach & duodenal ulcers: less acid lets the sores heal</li><li>H. pylori: combined with antibiotics to clear the infection</li><li>Zollinger–Ellison syndrome: rare acid overproduction</li></ul><span className="card-index">02</span></Reveal>
      <Reveal delay={0.22} className="bento-card bento-fact"><div className="card-top"><span>THE INSIDE STORY</span><Sparkles size={19} /></div><p className="big-fact">It’s a<br /><em>prodrug.</em></p><p>Omeprazole only becomes active in the strong acid next to the pumps it targets, like a key that only works in one lock.</p><span className="card-index">03</span></Reveal>
    </div>
    <p className="footnote">Educational content only. How well it works and for how long depends on the condition, dose and person. Always follow medical advice.</p>
  </section>
);
