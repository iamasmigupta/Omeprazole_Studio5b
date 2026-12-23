import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { OMEZ_FACTS, OMEZ_PINS, PRICE, asset } from "@/data/content";
import { Kicker, Reveal } from "./Reveal";

export const OmezCase = () => {
  const [pin, setPin] = useState(0);
  return (
    <section id="omez" className="section omez-section" data-testid="omez-section">
      <Kicker num="07" label="FROM CHEMISTRY TO EVERYDAY CARE" />
      <div className="mechanism-heading"><Reveal><h2>The molecule<br /><em>gets a name.</em></h2></Reveal><Reveal delay={0.12}><p>A brand case study: how omeprazole reaches an Indian pharmacy shelf as Omez®, Dr. Reddy's first “mega-brand”, launched in 1991. This is for learning, not an advertisement.</p></Reveal></div>
      <div className="omez-layout">
        <div className="omez-pack">
          <div className="omez-pack-frame">
            <img src={asset("/brand/omez-20-pack.jpg")} alt="Omez 20 mg omeprazole capsules carton and blister strip by Dr. Reddy's" data-testid="omez-pack-image" />
            {OMEZ_PINS.map((p, i) => <button key={p.label} className={`pack-pin ${pin === i ? "is-on" : ""}`} style={{ left: `${p.x}%`, top: `${p.y}%` }} aria-label={p.label} data-testid={`omez-pin-${i + 1}`} onClick={() => setPin(i)}>{i + 1}</button>)}
          </div>
          <p className="omez-credit">Pack photo: Apollo Pharmacy product listing. Logo: drreddys.com.</p>
        </div>
        <div className="omez-info">
          <img className="drl-logo" src={asset("/brand/drreddys-logo.png")} alt="Dr. Reddy's Laboratories logo" data-testid="drreddys-logo" />
          <div className="part-detail pin-detail" data-testid="omez-pin-detail" aria-live="polite"><span>READING THE PACK · 0{pin + 1}</span><h3>{OMEZ_PINS[pin].label}</h3><p>{OMEZ_PINS[pin].text}</p></div>
          <dl className="fact-grid fact-grid--omez" data-testid="omez-facts">{OMEZ_FACTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          <div className="price-card" data-testid="omez-price"><b>{PRICE.amount}</b><span>{PRICE.unit}</span><small>Verified on <a href={PRICE.url} target="_blank" rel="noreferrer">{PRICE.source}</a>, {PRICE.checked}. Prices vary by retailer and change over time.</small></div>
          <div className="omez-links">
            <a href="https://www.drreddys.com/our-journey" target="_blank" rel="noreferrer" data-testid="omez-link-drreddys">Dr. Reddy's · Our journey <ArrowUpRight size={14} /></a>
            <a href="https://www.drreddys.com" target="_blank" rel="noreferrer" data-testid="omez-link-official">drreddys.com <ArrowUpRight size={14} /></a>
          </div>
        </div>
      </div>
    </section>
  );
};
