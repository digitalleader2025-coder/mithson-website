// Washers - Transmission, screen 2: both washers side by side, one paragraph each (Mithson's own points).
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import thrust from './assets/thrust-washer-face.webp';
import split from './assets/split-lock-washer-face.webp';
import './WasherRange.css';

const WASHERS = [
  {
    name: 'PEEK Thrust Washer', image: thrust, alt: 'Front view of a PEEK thrust washer with radial grooves',
    text: 'A PEEK thrust washer is a flat, annular bearing element that supports axial load between rotating and stationary components. It provides a low-friction sliding surface, distributes the contact load across the interface and reduces direct metal-to-metal contact. Carbon reinforcement increases stiffness, wear resistance and dimensional stability.',
  },
  {
    name: 'PEEK Split-Lock Washer', image: split, alt: 'Front view of a PEEK split-lock washer with a single angled split',
    text: 'A PEEK split-lock washer is a single-split annular element that provides a polymer locking interface in mechanical assemblies. The split geometry forms a discontinuous, spring-like profile that helps maintain clamping load and contributes to loosening resistance. PEEK provides mechanical strength, thermal performance, chemical resistance and low density.',
  },
];

export default function WasherRange() {
  return (
    <ProductScreen label="Washer types" title="PEEK Washers for Axial Load and Joint Preload" sub="Washer geometry is selected against axial load, clamping force, rotational speed, temperature and lubrication." tint>
      <div className="wr-grid">
        {WASHERS.map((w) => (
          <article key={w.name} className="mu2-card wr-card">
            <img src={w.image} alt={w.alt} width="760" height="760" loading="lazy" />
            <h3>{w.name}</h3>
            <p>{w.text}</p>
          </article>
        ))}
      </div>
    </ProductScreen>
  );
}
