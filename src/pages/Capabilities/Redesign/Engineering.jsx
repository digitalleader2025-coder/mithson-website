// Capabilities > Engineering & Simulation: three screens. Replaces the office photo and the flat drawing.
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import CapPage, { CapHero, ProductScreen, Link, motion, DATA } from './shared';
import fit from './assets/sim-fit.webp';
import squeeze from './assets/sim-squeeze.webp';
import pressure from './assets/sim-pressure.webp';

const STAGES = [
  ['Fit', fit, 'The seal is seated in the groove in its unloaded state.'],
  ['Compression', squeeze, 'Assembly applies initial squeeze and generates contact stress.'],
  ['Pressure', pressure, 'System pressure displaces the seal to the low-pressure side and increases contact stress.'],
];
const DETAILS = [
  ['Temperature', 'minimum, normal and maximum'],
  ['Pressure', 'normal and maximum, with direction'],
  ['Fluid', 'process media in contact with the seal'],
  ['Motion', 'static, rotary or reciprocating'],
  ['Dimensions', 'drawing or hardware dimensions'],
];

// the three pictures play one after another, on their own
function Loop() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % STAGES.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <figure className="cp-sim">
      <div>
        <AnimatePresence initial={false}>
          <motion.img key={i} src={STAGES[i][1]} alt={`Simulation of a seal: ${STAGES[i][0].toLowerCase()}`} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }} />
        </AnimatePresence>
      </div>
      <figcaption>
        <span className="cp-key" aria-hidden="true"><i /> Low stress <b>to</b> High stress</span>
        Blue shows low stress and red shows high stress.
      </figcaption>
    </figure>
  );
}

function Slider() {
  const [n, setN] = useState(0);
  return (
    <div className="mu2-card cp-slide">
      <div className="cp-slide-pic">
        <AnimatePresence initial={false}>
          <motion.img key={n} src={STAGES[n][1]} alt={STAGES[n][0]} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.4 }} />
        </AnimatePresence>
      </div>
      <div className="cp-slide-ctl">
        <ol aria-label="Stages">
          {STAGES.map(([name], i) => <li key={name} className={n === i ? 'is-on' : i < n ? 'is-past' : ''}><button type="button" aria-pressed={n === i} onClick={() => setN(i)}><b>{i + 1}</b>{name}</button></li>)}
        </ol>
        <input type="range" min="0" max="2" step="1" value={n} onChange={(e) => setN(Number(e.target.value))} aria-label="Stage of the simulation" aria-valuetext={`${n + 1}: ${STAGES[n][0]}`} style={{ '--p': `${n * 50}%` }} />
        <AnimatePresence mode="wait" initial={false}>
          <motion.p key={n} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}><strong>{STAGES[n][0]}.</strong> {STAGES[n][2]}</motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Engineering() {
  return (
    <CapPage title="Engineering & Simulation" description="Application review, seal geometry design and simulation of contact stress and deformation.">
      <CapHero
        label="Capabilities / Engineering & Simulation"
        title="Seal Design Verified Before Manufacture"
        text="Seal design begins with the application. Operating conditions and hardware dimensions are reviewed, then seal geometry and material are matched to them."
        actions={<Link to={DATA} className="btn btn-primary">Discuss Your Application</Link>}
      >
        <Loop />
      </CapHero>

      <ProductScreen label="The groove" title="Seal Behaviour Inside the Groove" sub="Seal deformation at three stages: installation, compression and pressurisation.">
        <Slider />
      </ProductScreen>

      <ProductScreen label="Design inputs" title="Five Design Inputs for Seal Engineering" sub="These parameters define seal geometry, material and fit." tint>
        <div className="cp-details">
          <ul>
            {DETAILS.map(([name, text], i) => (
              <motion.li key={name} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 + i * 0.35 }}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><motion.path d="M5 12.5l4.5 4.5L19 7" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ delay: 0.35 + i * 0.35, duration: 0.4 }} /></svg>
                <span><strong>{name}</strong>{text}</span>
              </motion.li>
            ))}
          </ul>
          <motion.div className="mu2-card cp-review" initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>
            <h3>Design review</h3>
            <ul><li>Contact stress distribution</li><li>Extrusion gap</li><li>Thermal expansion and fit</li></ul>
            <Link to={DATA} className="btn btn-primary">Send These Details</Link>
          </motion.div>
        </div>
      </ProductScreen>
    </CapPage>
  );
}
