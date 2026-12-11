// The MITH PLATE page (/products/mith-plate). All wording is cut down from the approved copy.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, Head, Hero, Icon, MaterialPicker, Reveal } from '../Products/MITH-PLATE';
import { RelatedProducts } from '../../shared/components/ProductPage';
import { products } from '../../content/products';
import { applications, applicationsNote, conditions, fittingCare, materials, performance } from '../../content/mithPlate';
import PlateModel from '../Products/MITH-PLATE/PlateModel';
import plateImage from '../Products/MITH-PLATE/assets/mith-plate.webp';
import './Preview.css';

const BROCHURE = '/request-brochure';

const helps = [
  'Less moving mass than many metal plates.',
  'Low friction in suitable material grades.',
  'Helps manage impact and noise.',
  'Made to your drawing and valve design.',
];

const points = {
  'carbon-ptfe': ['Low friction.', 'Resists many chemicals.', 'Holds its shape better than unfilled PTFE.'],
  'glass-peek': ['High strength.', 'Stiffer than unfilled PEEK.', 'Good dimensional stability.'],
  nylon: ['Tough.', 'Resists impact.', 'Wear resistance in suitable grades.'],
};
const shortMaterials = materials.map((m) => ({ ...m, intro: `${m.short}.`, points: points[m.key] }));

const checks = {
  Temperature: 'Suction, discharge, start-up and shutdown.',
  'Differential pressure': 'The load the plate has to carry.',
  'Gas composition': 'Chemicals, moisture and contaminants.',
  'Operating frequency': 'Repeated movement and impact.',
  'Lubrication conditions': 'Oil-lubricated or oil-free service.',
  'Liquid carry-over': 'Liquid in the gas can shorten plate life.',
};

const howItHelps = (
  <>
    <Reveal as="h3" className="mp-subhead">How it helps</Reveal>
    <ul className="mp-checks">
      {helps.map((h, i) => (
        <Reveal as="li" key={h} delay={i * 0.05}><span><Icon name="check" size={14} /></span>{h}</Reveal>
      ))}
    </ul>
  </>
);

const brochureButton = (
  <Link to={BROCHURE} className="mp-request">
    <span>
      <strong>Request brochure</strong>
      <em>Full details, straight away.</em>
    </span>
    <i aria-hidden="true"><Arrow /></i>
  </Link>
);

export default function MithPlateShort() {
  useEffect(() => {
    document.title = 'MITH PLATE | Mithson Sealing Solutions';
    return () => { document.title = 'Mithson Sealing Solutions'; };
  }, []);

  return (
    <div className="page-wrapper mp-page mp-short">
      <Hero visual={<PlateModel />} />

      <section className="section mp-section" id="mp-overview">
        <div className="container mp-split preview-overview">
          <div>
            <Head number="01" label="Product overview" title="Designed for the heart of reciprocating compressors" />
            <Reveal as="p" className="mp-text">
              Valve plates take constant movement, impact, pressure change and heat. MITH PLATE is a polymer plate made for that duty.
            </Reveal>
            {howItHelps}
          </div>
          <Reveal className="preview-picture"><img src={plateImage} alt="MITH PLATE valve plates" /></Reveal>
        </div>
      </section>

      <section className="section mp-section mp-tint" id="mp-materials">
        <div className="container">
          <Head number="02" label="Available materials" title="Select the material for your compressor" />
          <MaterialPicker items={shortMaterials} side={brochureButton} />
        </div>
      </section>

      <section className="section mp-section" id="mp-conditions">
        <div className="container">
          <Head number="03" label="Operating conditions" title="What we check with you" />
          <div className="mp-grid mp-grid--3">
            {conditions.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 0.07} className="mp-card mp-card--row">
                <span className="mp-icon"><Icon name={c.icon} /></span>
                <div><h3>{c.title}</h3><p>{checks[c.title]}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mp-dark" id="mp-performance">
        <div className="container">
          <Head number="04" label="Performance considerations" title="Engineering characteristics that matter" light
            intro="Actual performance always depends on component design, material grade and operating frequency." />
          <div className="mp-perf">
            {performance.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07} className="mp-perf-item">
                <span className="mp-icon mp-icon--dark"><Icon name={p.icon} /></span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section mp-section mp-tint" id="mp-applications">
        <div className="container mp-apps-grid">
          <div>
            <Head number="05" label="Applications" title="Designed for reciprocating compressor requirements" />
            <div className="mp-apps">
              {applications.map((a, i) => (
                <Reveal key={a.title} delay={i * 0.06} className="mp-app">
                  <span className="mp-icon mp-icon--sm"><Icon name={a.icon} size={18} /></span>
                  {a.title}
                </Reveal>
              ))}
            </div>
            <Reveal as="p" className="mp-note">{applicationsNote}</Reveal>
          </div>
          <Reveal className="mp-aside" delay={0.1}>
            <h3>At every valve overhaul</h3>
            <ul className="mp-checks">
              {fittingCare.map((f) => <li key={f}><span><Icon name="check" size={14} /></span>{f}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="mp-cta" id="mp-contact">
        <div className="container mp-cta-grid">
          <div>
            <h2>Get the full details</h2>
            <p>Request the brochure, or share your compressor details with our engineers.</p>
          </div>
          <div className="mp-cta-actions">
            <Link to={BROCHURE} className="btn btn-white">Request brochure <Arrow /></Link>
            <Link to="/connect-with-us/application-data" className="btn mp-btn-ghost">Send compressor data <Arrow /></Link>
          </div>
        </div>
      </section>

      <RelatedProducts currentSlug="mith-plate" products={products} />
    </div>
  );
}
