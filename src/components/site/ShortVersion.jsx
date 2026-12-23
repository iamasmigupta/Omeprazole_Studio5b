import { Kicker, Reveal } from "./Reveal";

export const ShortVersion = () => (
  <section className="section intro-section" data-testid="story-section">
    <Kicker num="01" label="THE SHORT VERSION" />
    <div className="intro-grid">
      <Reveal><h2>Acid is useful.<br /><em>Too much isn’t.</em></h2></Reveal>
      <Reveal delay={0.15}>
        <div className="intro-body">
          <p>Your stomach uses acid to break down food and kill germs. But when acid climbs into places it shouldn’t, or stays too long, it can cause reflux, ulcers and pain.</p>
          <p>Omeprazole belongs to a family called <strong>proton pump inhibitors (PPIs)</strong>. It doesn’t mop up acid that's already there. It reduces how much acid the stomach makes in the first place.</p>
          <div className="stat-line" data-testid="short-version-stats"><b>1988</b><span>The first PPI to reach patients (Sweden)</span><b>≈1h</b><span>Time in the blood. The effect lasts much longer</span></div>
        </div>
      </Reveal>
    </div>
  </section>
);
