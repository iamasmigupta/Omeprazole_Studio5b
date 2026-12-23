import { motion } from "framer-motion";

const PUMPS = [110, 190, 270];
const TOKENS = [
  [[60, 72], [60, 72]],
  [[48, 200], [78, 262]],
  [[540, 140], [540, 222]],
  [[503, 110], [503, 190]],
  [[503, 110], [503, 190]],
];

const Pump = ({ y, locked, fresh }) => (
  <g transform={`translate(455 ${y - 23})`} className={`sim-pump ${locked ? "sim-pump--locked" : ""} ${fresh ? "sim-pump--new" : ""}`}>
    <rect width="30" height="46" rx="10" />
    {!locked && [0, 1, 2].map((i) => <text key={i} className="sim-ion" x="40" y="28" aria-hidden="true" style={{ animationDelay: `${i * 0.5}s` }}>H⁺</text>)}
    {fresh && <text className="sim-new" x="-8" y="-8">NEW PUMP</text>}
  </g>
);

export const MechanismScene = ({ stage, withDrug }) => {
  const s = withDrug ? stage : -1;
  const locked = (i) => s >= 3 && i < 2;
  const output = s >= 4 ? 30 : s === 3 ? 45 : 100;
  return (
    <svg className="sim-svg" viewBox="0 0 640 380" role="img" aria-label={`Simulation of a parietal cell, stage ${stage + 1}`} data-testid="mechanism-scene">
      <rect x="0" y="0" width="120" height="380" className="sim-blood" />
      <text className="sim-zone" x="14" y="364" aria-hidden="true">BLOOD</text>
      <rect x="140" y="40" width="330" height="300" rx="42" className="sim-cell" />
      <text className="sim-zone" x="164" y="72" aria-hidden="true">PARIETAL CELL</text>
      <circle cx="260" cy="210" r="46" className="sim-nucleus" />
      <rect x="470" y="0" width="170" height="380" className="sim-lumen" />
      <text className="sim-zone sim-zone--hot" x="488" y="342" aria-hidden="true">ACID SIDE</text>
      <text className="sim-zone sim-zone--hot" x="488" y="364" aria-hidden="true">pH ≈ 1</text>
      {PUMPS.map((y, i) => <Pump key={y} y={y} locked={locked(i)} fresh={s >= 4 && i === 2} />)}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: withDrug && stage === 0 ? 1 : 0 }} transition={{ duration: 0.6 }}>
        <rect x="34" y="60" width="54" height="24" rx="12" className="sim-capsule" />
        <text className="sim-capsule-label" x="61" y="77">OMZ</text>
      </motion.g>
      {withDrug && TOKENS[stage].map(([x, y], i) => (
        <motion.g key={i} initial={false} animate={{ x, y, opacity: stage === 0 ? 0 : 1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}>
          <circle r="11" className={`sim-token ${stage >= 2 ? "sim-token--active" : ""}`} />
          {stage >= 3 && <g className="sim-lock"><rect x="-5" y="-2" width="10" height="8" rx="1.5" /><path d="M-3 -2 V-4 a3 3 0 0 1 6 0 V-2" /></g>}
        </motion.g>
      ))}
      <g transform="translate(160 300)">
        <text className="sim-zone" x="0" y="-8" aria-hidden="true">ACID OUTPUT</text>
        <rect width="200" height="8" rx="4" className="sim-meter-bg" />
        <motion.rect height="8" rx="4" className="sim-meter" initial={false} animate={{ width: output * 2 }} transition={{ duration: 0.9 }} />
      </g>
    </svg>
  );
};
