// O-Ring page: viewer, elastomer O-rings, encapsulated and PTFE O-rings, order band, related products (from App.jsx).
// Screen 2 and 3 copy was supplied by the user.
import { Link } from 'react-router-dom';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { cores } from '../../../content/encapsulatedORing';
import { components } from '../../../content/xmasTree';
import { ProductViewer, ProductScreen, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/o-ring.webp';
import refFkm from './assets/viewer/fkm-core.webp';
import ptfeCut from './assets/screens/ptfe-cut.webp';
import howItSeals from './assets/screens/how-it-seals.webp';
import ringWhite from './assets/orings/white.webp';
import ringBlack from './assets/orings/black.webp';
import ringRed from './assets/orings/red.webp';
import ringFkm from './assets/orings/fkm-core.webp';
import './ORingScreens.css';

const BROCHURE = brochureLink('Encapsulated O-Ring');
const IMAGES = {
  'fkm': ringFkm,
  'black': ringBlack,
  'red': ringRed,
  'white': ringWhite,
};
// Black = NBR, HNBR, FKM (Viton), FFKM; red = silicone. Green is held back until Mithson confirms its material.
const oring = components.find((x) => x.key === 'oring');
const plain = [
  { name: 'Black O-Ring', short: 'Black', photo: 'black', mat: 'NBR, HNBR, FKM (Viton) and FFKM',
    text: 'Elastomer O-rings in NBR, HNBR, FKM (Viton) and FFKM. ' + oring.text.split('. ')[0] + '.',
    points: ['Available in NBR, HNBR, FKM (Viton) and FFKM', ...oring.points.slice(0, 3)] },
  { name: 'Red O-Ring', short: 'Red', photo: 'red', mat: 'Silicone',
    text: 'Silicone O-rings. ' + oring.text.split('. ')[0] + '.',
    points: ['Silicone (VMQ) compound', ...oring.points.slice(0, 3)] },
  { name: 'PTFE O-Ring', short: 'PTFE', photo: 'white', mat: 'Solid PTFE',
    text: 'Solid PTFE O-rings with a low coefficient of friction and broad chemical resistance.',
    points: ['Resistant to almost all chemicals', 'Low-friction, non-stick surface', 'Higher stiffness and lower elastic recovery than elastomers', 'Requires application-specific groove design'],
    job: 'Seals aggressive chemical media', uses: 'Chemical equipment, valves and flanges' },
].map((x) => ({ job: 'Seals static and selected dynamic joints', uses: 'Christmas tree gate valve and general sealing', ...x }));
const items = buildItems([...plain, ...cores], {
  prefix: 'EO',
  image: (x) => IMAGES[x.photo],
  shorts: ['Black', 'Red', 'PTFE', 'FKM core'],
  specs: x=>[...(x.mat ? [['Material',x.mat]] : [['Function',x.job]])],
});

const APPLICATION_DATA = '/connect-with-us/application-data';
const steps = [
  ['Installation', 'The O-ring is seated in the gland.'],
  ['Compression', 'Joint closure applies initial squeeze.'],
  ['Energisation', 'Fluid pressure increases contact stress at the clearance gap.'],
];
const materials = [
  ['NBR', 'General oil service', 'An economical general-purpose compound for mineral oils, greases and hydraulic fluids.', 'Hydraulic systems'],
  ['HNBR', 'Improved over NBR', 'Retains oil resistance with higher tensile strength, heat resistance and abrasion resistance.', 'Demanding oil and gas service'],
  ['FKM', 'Heat and chemical service', 'Good resistance to elevated temperature, oils, fuels and many chemicals.', 'Hot oil and fuel systems'],
  ['FFKM', 'Severe service', 'A high-performance compound for extreme temperature and aggressive chemical media.', 'Critical process equipment'],
  ['EPDM', 'Water, steam and weathering', 'Resistant to water, steam, UV and ozone. Not compatible with mineral oils.', 'Water, steam and outdoor equipment'],
  ['Silicone (VMQ)', 'Wide temperature range', 'Retains elasticity across a wide temperature range.', 'Static sealing joints'],
];

function Elastomer() {
  return (
    <ProductScreen tint label="Elastomeric sealing" title="Elastomer O-Rings" sub="An elastomer O-ring is a circular cross-section seal installed in a gland between two mating components. Assembly compresses the O-ring, which generates contact stress across the clearance gap and helps prevent leakage of liquids and gases.">
      <div className="or">
        <div>
          <h3>Sealing Principle</h3>
          <figure className="mu2-card or-how">
            <img src={howItSeals} alt="Cross-section in three stages: the ring in its groove, squeezed by the closing part, then pushed against the side by fluid pressure" loading="lazy" />
            <ol>{steps.map(([t, d], i) => <li key={t}><b>{i + 1}. {t}</b>{d}</li>)}</ol>
          </figure>
        </div>
        <div>
          <h3>Elastomer Selection</h3>
          <ul className="or-mats">
            {materials.map(([name, tag, text, best]) => (
              <li key={name} className="mu2-card"><strong>{name}</strong><span>{tag}</span><p>{text}</p><em><b>Typical service:</b> {best}</em></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="or-strip">
        <div><strong>Material selection support</strong><p>Submit the process media, operating temperature and type of motion for a compound recommendation.</p></div>
        <Link to={APPLICATION_DATA} className="btn btn-primary">Request Material Selection</Link>
      </div>
    </ProductScreen>
  );
}

function Harsh() {
  return (
    <ProductScreen label="Encapsulated and PTFE O-Rings" title="O-Rings for Aggressive Chemical Service" sub="Certain media cause swelling, hardening or degradation of conventional elastomers. Encapsulated and PTFE O-rings are designed for these conditions.">
      <div className="oh">
        <article className="mu2-card">
          <div className="oh-pics"><img src={refFkm} alt="Cut section of an encapsulated O-ring with an FKM core" loading="lazy" /></div>
          <h3>Encapsulated O-Rings</h3>
          <strong>Elastomer core with a fluoropolymer jacket.</strong>
          <p>An elastomer core is fully enclosed in a seamless fluoropolymer jacket. The core provides elastic recovery and sealing force, while the jacket isolates the elastomer from aggressive media.</p>
          <dl>
            <div><dt>Core</dt><dd>FKM, for low compression set</dd></div>
            <div><dt>Jacket</dt><dd>FEP for general service, PFA for higher temperature</dd></div>
            <div><dt>Service</dt><dd>Aggressive media in static joints</dd></div>
            <div><dt>Applications</dt><dd>Valves, pumps, flanges and tanks</dd></div>
          </dl>
        </article>
        <article className="mu2-card">
          <div className="oh-pics"><img className="oh-flat" src={ptfeCut} alt="Cut section of a solid white PTFE O-ring" loading="lazy" /></div>
          <h3>PTFE O-Rings</h3>
          <strong>Solid PTFE with low friction and chemical resistance.</strong>
          <p>Manufactured from solid PTFE, these O-rings resist almost all chemicals and provide a low-friction, non-stick surface. PTFE has higher stiffness and lower elastic recovery than elastomers, so gland design is critical.</p>
          <dl>
            <div><dt>Material</dt><dd>Solid PTFE</dd></div>
            <div><dt>Service</dt><dd>Aggressive media in infrequently opened joints</dd></div>
            <div><dt>Applications</dt><dd>Chemical equipment, valves and flanges</dd></div>
          </dl>
        </article>
      </div>
    </ProductScreen>
  );
}

export default function Page() {
  usePageMeta('O-Rings', 'Elastomer O-rings in several colours and FEP encapsulated O-rings with an FKM core, manufactured to size. Request a quote.');
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker="Elastomer and encapsulated sealing" title="O-Rings" banner={banner} items={items} brochure={BROCHURE} />
      <Elastomer />
      <Harsh />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
