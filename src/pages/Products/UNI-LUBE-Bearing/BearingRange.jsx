// UNI-LUBE Bearing, screen 2: the five bearing types. Facts come from src/content/uniLubeBearing.js.
import { motion, useReducedMotion } from 'framer-motion';
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import './BearingRange.css';

const INFO = {
  mf: {
    text: 'Metal-polymer composite bearing with a steel backing and a PTFE sliding layer. Provides low friction, vibration and noise without external lubricant.',
    facts: ['Self-lubricating, dry running', 'High load at low sliding speed'],
  },
  mp: {
    text: 'Metal-polymer bearing with a POM lining that damps shock loads. Indentations in the sliding surface retain grease at the shaft interface.',
    facts: ['Pre-lubricated, grease-retaining', 'Boundary lubrication, frequent start-stop'],
  },
  bim: {
    text: 'Steel backing for strength and rigidity, with a bronze-based bearing layer for wear resistance and fatigue strength under dynamic load.',
    facts: ['Oil or grease', 'Heavy and shock load, oscillating motion'],
  },
  mb: {
    text: 'Thick-wall metal bush with embedded graphite. The body carries the load while graphite transfers a lubricating film to the shaft.',
    facts: ['Embedded solid lubricant', 'High load at low speed, start-stop motion'],
  },
  mithlon: {
    text: 'Engineering thermoplastic bushing. A low-friction, non-metallic alternative where routine lubrication is impractical.',
    facts: ['Self-lubricating, grade dependent', 'Wet and submerged service'],
  },
};
const LABELS = ['Lubrication', 'Operating duty'];

export default function BearingRange({ families, images }) {
  const still = useReducedMotion();
  return (
    <ProductScreen label="Bearing range" title="UNI-LUBE Bearing Types and Operating Duty" sub="Bearing type is selected against load, sliding speed, temperature, lubrication and shaft condition." tint>
      <div className="ur-grid">
        {families.map((f, i) => (
          <article key={f.key} className="mu2-card ur-card">
            {/* the bearing rolls into place once; pointing at the card turns it a little (CSS) */}
            <motion.img
              src={images[f.photo]} alt={f.name}
              initial={still ? false : { rotate: -50, scale: 0.8 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, delay: (i % 5) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
            <div>
              <h3>{f.name}</h3>
              <p>{INFO[f.key].text}</p>
            </div>
            <dl>
              {LABELS.map((l, n) => <div key={l}><dt>{l}</dt><dd>{INFO[f.key].facts[n]}</dd></div>)}
            </dl>
          </article>
        ))}
      </div>
    </ProductScreen>
  );
}
