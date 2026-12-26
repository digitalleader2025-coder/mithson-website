// A flowchart of up to six stages with picture icons and arrows. steps: [name, text, picture, optional second line]
import { motion } from 'framer-motion';
import './ProcessFlow.css';

export default function ProcessFlow({ steps, id, long }) {
  return (
    <ol className={`flow${long ? ' flow--long' : ''}`} id={id}>
      {steps.map(([name, text, icon, you], i) => (
        <motion.li key={name} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: i * 0.14, duration: 0.5 }}>
          <span className="flow-pic"><img src={icon} alt="" loading="lazy" /></span>
          <div><h3>{name}</h3><p>{text}</p>{you && <p className="flow-you">{you}</p>}</div>
          {i < steps.length - 1 && <svg className="flow-arrow" viewBox="0 0 90 20" aria-hidden="true"><path d="M2 10h84M77 2l9 8-9 8" /></svg>}
        </motion.li>
      ))}
    </ol>
  );
}
