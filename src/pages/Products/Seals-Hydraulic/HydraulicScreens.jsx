// Seals - Hydraulic, screens 2 and 3. Wording supplied by Mithson.
import { Link } from 'react-router-dom';
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import cylinder from './assets/profiles/cylinder.webp';
import piston from './assets/profiles/piston.webp';
import rod from './assets/profiles/rod.webp';
import wiper from './assets/profiles/wiper.webp';
import backup from './assets/profiles/backup.webp';
import wear from './assets/profiles/wear.webp';
import Acc from '../../../shared/components/Acc';
import './HydraulicScreens.css';

const DATA = '/connect-with-us/application-data';

const PARTS = [
  ['Piston Seal', 'Piston outer diameter', 'Limits fluid bypass across the piston to maintain differential pressure and cylinder force.'],
  ['Rod Seal', 'Rod gland, inside the cylinder head', 'Prevents external leakage of hydraulic fluid.'],
  ['Wiper Seal', 'Outer end of the rod gland', 'Excludes dirt, dust and moisture during rod retraction.'],
  ['Wear Ring', 'Piston and cylinder head', 'Provides guidance and helps prevent metal-to-metal contact.'],
  ['Back-up Ring', 'Low-pressure side of the seal', 'Prevents seal extrusion into the clearance gap.'],
];

const PROFILES = [
  { name: 'Piston Seal', image: piston, traits: ['U-cup profile', 'Pressure-assisted', 'Dynamic seal'], more: 'The outer lip seals against the cylinder bore, and fluid pressure increases the lip contact stress. Double-acting cylinders use two opposed seals.' },
  { name: 'Rod Seal', image: rod, traits: ['U-cup profile', 'Leak control', 'Low wear'], more: 'The shorter inner lip provides dynamic sealing on the rod, while the longer outer lip provides static sealing in the groove, which limits leakage at the rod.' },
  { name: 'Wiper Seal', image: wiper, traits: ['Single lip', 'Contamination exclusion', 'Snap-in fit'], more: 'The angled lip removes mud, dust and water during rod retraction. Reduced fluid contamination helps extend the service life of the other seals.' },
  { name: 'Wear Ring', image: wear, traits: ['Flat profile', 'Radial load support', 'Precision guidance'], more: 'The ring maintains concentricity of the piston and rod under side load, and helps prevent scoring from metal-to-metal contact.' },
  { name: 'Back-up Ring', image: backup, traits: ['Flat profile', 'Anti-extrusion', 'Supports primary seal'], more: 'A supporting ring that closes the extrusion gap behind the primary seal. Available in uncut, scarf-cut and spiral-cut forms to suit the installation.' },
];

// Mithson makes its hydraulic seals in PU only (confirmed December 2026).
const PU = [
  ['Abrasion resistance', 'Limits lip wear under reciprocating motion'],
  ['Mechanical strength', 'Supports the seal profile under pressure'],
  ['Elastic recovery', 'Maintains contact load at the sealing lip'],
];

const USES = [
  ['Construction', 'Excavators, backhoe loaders, wheel loaders'],
  ['Agriculture', 'Tractors, harvesters, loaders'],
  ['Industry', 'Hydraulic presses, injection moulding machines'],
  ['Lifting', 'Forklifts, cranes, dump trucks'],
];

const list = (rows) => (
  <dl>{rows.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
);

export default function HydraulicScreens({ brochure }) {
  return (
    <>
      <ProductScreen label="Inside a hydraulic cylinder" title="Hydraulic Cylinder Sealing System" sub="Five components work together to maintain pressure, control leakage, guide motion and exclude contamination.">
        <figure className="hy-fig mu2-card">
          <a href={cylinder} target="_blank" rel="noreferrer" title="Open the drawing full size">
            <img src={cylinder} alt="Cut-away hydraulic cylinder showing 1 piston seals, 2 rod seal, 3 wiper seal, 4 wear rings and 5 back-up ring" />
          </a>
        </figure>
        <ol className="hy-parts">
          {PARTS.map(([name, where, why], i) => (
            <li key={name} className="mu2-card">
              <h3><b>{i + 1}</b>{name}</h3>
              <p><span>Location</span>{where}</p>
              <p><span>Function</span>{why}</p>
            </li>
          ))}
        </ol>
      </ProductScreen>

      <ProductScreen label="Seal profiles" title="Polyurethane Hydraulic Seal Profiles" sub="Seal profile is selected against pressure, stroke speed, temperature and hydraulic fluid." tint>
        <div className="hy-grid">
          <div className="hy-side">
            <div className="mu2-card hy-box">
              <h3>Seal Material: Polyurethane (PU)</h3>
              <p className="hy-pu">Mithson hydraulic seals are manufactured in polyurethane (PU), a high-strength elastomer suited to dynamic sealing in hydraulic cylinders.</p>
              {list(PU)}
            </div>
            <div className="mu2-card hy-box">
              <h3>Applications</h3>
              {list(USES)}
            </div>
          </div>
          <Acc cls="hy-rows" rows={PROFILES} />
        </div>
        <div className="hy-strip">
          <div>
            <h3>Individual Seals and Complete Seal Kits</h3>
            <p>Submit the cylinder drawing, rod and bore dimensions, and hydraulic fluid type for seal profile selection.</p>
          </div>
          <Link to={DATA} className="btn btn-primary">Enquire Now</Link>
          <Link to={brochure} className="btn btn-outline">Request Brochure</Link>
        </div>
      </ProductScreen>
    </>
  );
}
