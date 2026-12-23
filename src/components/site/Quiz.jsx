import { useState } from "react";
import { Check, RotateCcw, X } from "lucide-react";
import { QUIZ } from "@/data/content";
import { Kicker, Reveal } from "./Reveal";

export const Quiz = () => {
  const [picks, setPicks] = useState({});
  const answered = Object.keys(picks).length;
  const score = QUIZ.filter((q, i) => picks[i] === q.answer).length;
  return (
    <section id="quiz" className="section quiz-section" data-testid="quiz-section">
      <Kicker num="08" label="KNOWLEDGE CHECK" />
      <div className="mechanism-heading"><Reveal><h2>Three questions.<br /><em>No pressure.</em></h2></Reveal><Reveal delay={0.12}><p>See how much of the switch stuck. Pick an answer to reveal the explanation.</p></Reveal></div>
      <div className="quiz-grid">
        {QUIZ.map((item, qi) => {
          const pick = picks[qi];
          return (
            <div key={item.q} className="quiz-card" data-testid={`quiz-question-${qi + 1}`}>
              <span className="quiz-num">Q0{qi + 1}</span><h3>{item.q}</h3>
              <div className="quiz-options">
                {item.options.map((o, oi) => {
                  const state = pick === undefined ? "" : oi === item.answer ? "is-right" : pick === oi ? "is-wrong" : "is-dim";
                  return <button key={o} disabled={pick !== undefined} data-testid={`quiz-q${qi + 1}-option-${oi + 1}`} className={`quiz-option ${state}`} aria-selected={pick === oi ? "true" : "false"} onClick={() => setPicks({ ...picks, [qi]: oi })}>{o}{state === "is-right" && <Check size={16} />}{state === "is-wrong" && <X size={16} />}</button>;
                })}
              </div>
              {pick !== undefined && <p className="quiz-why" data-testid={`quiz-q${qi + 1}-feedback`}><b>{pick === item.answer ? "Correct." : "Not quite."}</b> {item.why}</p>}
            </div>
          );
        })}
      </div>
      <div className="quiz-score" data-testid="quiz-score"><span>{answered === QUIZ.length ? `You scored ${score} / ${QUIZ.length}` : `${answered} of ${QUIZ.length} answered`}</span>{answered > 0 && <button data-testid="quiz-reset" onClick={() => setPicks({})}><RotateCcw size={14} /> Try again</button>}</div>
    </section>
  );
};
