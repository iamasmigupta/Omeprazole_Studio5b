import { motion, useReducedMotion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "" }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

export const Kicker = ({ num, label }) => (
  <div className="section-kicker"><span>{num}</span><span>{label}</span><i /></div>
);

export const MoleculeMark = ({ small = false }) => (
  <div className={`molecule-mark ${small ? "molecule-mark--small" : ""}`} aria-hidden="true"><span /><span /><span /></div>
);
