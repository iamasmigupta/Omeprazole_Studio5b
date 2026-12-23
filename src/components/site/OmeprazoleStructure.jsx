const P = {
  b1: [120, 160], b2: [154.6, 180], b3: [154.6, 220], b4: [120, 240], b5: [85.4, 220], b6: [85.4, 180],
  n3: [192.6, 167.6], c2: [216.1, 200], n1: [192.6, 232.4], o5: [50.8, 160], me5: [16.2, 180],
  s: [250.7, 180], os: [250.7, 140], ch2: [285.3, 200],
  p2: [319.9, 180], p3: [319.9, 140], p4: [354.5, 120], p5: [389.1, 140], p6: [389.1, 180], np: [354.5, 200],
  me3: [285.3, 120], o4: [354.5, 80], me4: [389.1, 60], me5p: [423.7, 120],
};
const RINGS = { benz: [120, 200], imid: [182.1, 200], pyr: [354.5, 160] };
const SINGLE = [["b1", "b2"], ["b3", "b4"], ["b5", "b6"], ["b2", "n3"], ["c2", "n1"], ["n1", "b3"], ["b6", "o5"], ["o5", "me5"], ["c2", "s"], ["s", "ch2"], ["ch2", "p2"], ["p3", "p4"], ["p5", "p6"], ["np", "p2"], ["p3", "me3"], ["p4", "o4"], ["o4", "me4"], ["p5", "me5p"]];
const DOUBLE = [["b1", "b6", "benz"], ["b5", "b4", "benz"], ["b2", "b3", "benz"], ["n3", "c2", "imid"], ["p2", "p3", "pyr"], ["p4", "p5", "pyr"], ["p6", "np", "pyr"]];
const LABELS = [["n3", "N", "n"], ["n1", "N", "n"], ["np", "N", "n"], ["s", "S", "s"], ["os", "O", "o"], ["o5", "O", "o"], ["o4", "O", "o"], ["me5", "H₃C", "c"], ["me3", "H₃C", "c"], ["me4", "CH₃", "c"], ["me5p", "CH₃", "c"]];
const ZONES = {
  benzimidazole: <ellipse cx="152" cy="200" rx="84" ry="54" />,
  sulfinyl: <circle cx="250.7" cy="164" r="34" />,
  pyridine: <circle cx="354.5" cy="160" r="52" />,
  methoxy: <g><circle cx="36" cy="168" r="30" /><circle cx="370" cy="70" r="30" /></g>,
};

const inner = ([x1, y1], [x2, y2], [cx, cy]) => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, d = Math.hypot(cx - mx, cy - my), k = 6 / d;
  const ox = (cx - mx) * k, oy = (cy - my) * k, s = 0.18;
  return [x1 + (x2 - x1) * s + ox, y1 + (y2 - y1) * s + oy, x2 - (x2 - x1) * s + ox, y2 - (y2 - y1) * s + oy];
};

export const OmeprazoleStructure = ({ active, onSelect }) => (
  <svg className="structure-svg" viewBox="-14 36 466 236" role="img" aria-label="2D skeletal structure of omeprazole: a methoxy-benzimidazole linked through a sulfinyl-methyl bridge to a methoxy-dimethyl pyridine" data-testid="omeprazole-structure">
    {Object.entries(ZONES).map(([id, shape]) => (
      <g key={id} className={`zone ${active === id ? "zone--on" : ""}`} onClick={() => onSelect(id)} onMouseEnter={() => onSelect(id)} data-testid={`structure-zone-${id}`}>{shape}</g>
    ))}
    <g className="bonds">
      {SINGLE.map(([a, b]) => <line key={a + b} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} />)}
      {DOUBLE.map(([a, b, r]) => { const [x1, y1, x2, y2] = inner(P[a], P[b], RINGS[r]); return <g key={a + b}><line x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} /><line x1={x1} y1={y1} x2={x2} y2={y2} /></g>; })}
      <line x1={245.7} y1={180} x2={245.7} y2={140} /><line x1={255.7} y1={180} x2={255.7} y2={140} />
    </g>
    {LABELS.map(([k, t, tone]) => (
      <g key={k} className={`atom-label atom-label--${tone}`}><rect x={P[k][0] - (t.length > 1 ? 17 : 9)} y={P[k][1] - 10} width={t.length > 1 ? 34 : 18} height={20} rx={9} /><text x={P[k][0]} y={P[k][1] + 5.5}>{t}</text></g>
    ))}
    <text className="atom-h" x={192.6} y={256}>H</text>
  </svg>
);
