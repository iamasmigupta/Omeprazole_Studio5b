import { useState } from "react";
import { PANTO_ROWS } from "@/data/content";
import { Kicker, Reveal } from "./Reveal";

const FILTERS = [["all", "All"], ["same", "Shared"], ["diff", "Different"]];

export const PantoprazoleCompare = () => {
  const [filter, setFilter] = useState("all");
  const rows = PANTO_ROWS.filter((r) => filter === "all" || (filter === "same" ? r.same : !r.same));
  return (
    <section className="section panto-section" data-testid="pantoprazole-section">
      <Kicker num="06" label="WHY THIS MOLECULE?" />
      <div className="mechanism-heading"><Reveal><h2>Same lock.<br /><em>Different key.</em></h2></Reveal><Reveal delay={0.12}><p>Pantoprazole is a close cousin with the same mechanism. Omeprazole was chosen here because it was the first PPI: understand it, and you understand the whole family.</p></Reveal></div>
      <div className="panto-filters" role="group" aria-label="Filter rows">{FILTERS.map(([id, l]) => <button key={id} data-testid={`panto-filter-${id}`} className={filter === id ? "is-on" : ""} onClick={() => setFilter(id)}>{l}</button>)}</div>
      <div className="panto-table" data-testid="pantoprazole-table">
        <div className="panto-row panto-row--head"><span /><span>OMEPRAZOLE</span><span>PANTOPRAZOLE</span></div>
        {rows.map((r) => <div key={r.k} className={`panto-row ${r.same ? "is-same" : ""}`} data-testid={`panto-row-${r.k.toLowerCase().replace(/[^a-z]+/g, "-")}`}><span><i>{r.same ? "=" : "≠"}</i>{r.k}</span><span>{r.o}</span><span>{r.p}</span></div>)}
      </div>
      <p className="footnote">Which PPI is right depends on the person, their other medicines and the condition. That decision belongs to a doctor.</p>
    </section>
  );
};
