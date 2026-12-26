import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { getProductBySlug } from '../../../content/products';
import {
  characteristics,
  closing,
  conditions,
  developmentSteps,
  faqs,
  fittingCare,
  heroStats,
  materials,
  mithPlateHero,
  overview,
  specNote,
  validation,
} from '../../../content/mithPlate';
import mithPlateImage from './assets/mith-plate.webp';
import './MithPlate.css';
import PlateModel from './PlateModel';
import PlateStage from './PlateStage';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { ProductViewer, ProductScreen, OrderBand } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/mith-plate.webp';
import imgCarbon from './assets/materials/carbon-ptfe.webp';
import imgPeek from './assets/materials/glass-peek.webp';
import imgNylon from './assets/materials/nylon.webp';
import './MithPlateScreens.css';

const product = getProductBySlug('mith-plate');
const EASE = [0.22, 1, 0.36, 1];
const CONTACT = '/connect-with-us';
const APPLICATION_DATA = '/connect-with-us/application-data';

const ICONS = {
  cold: <path d="M12 2v20M4 7l16 10M20 7 4 17M12 6l-2.5-2.5M12 6l2.5-2.5M12 18l-2.5 2.5M12 18l2.5 2.5" />,
  heat: <><path d="M10 4a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0V4Z" /><path d="M12 9v7" /></>,
  gauge: <><path d="M4 18a9 9 0 1 1 16 0" /><path d="m12 13 4-4" /></>,
  feather: <path d="M20 4c0 8-6 12-12 12H4l10-10M8 16l-4 4M14 10l-5 5" />,
  layers: <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  slide: <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />,
  drawing: <><path d="M5 3h10l4 4v14H5z" /><path d="M8 13h8M8 17h5M14 3v5h5" /></>,
  gas: <><circle cx="8" cy="14" r="3" /><circle cx="16" cy="10" r="2" /><circle cx="15" cy="17" r="1.5" /></>,
  cycle: <path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 12a9 9 0 0 1-15 6.7L3 16M21 4v4h-4M3 20v-4h4" />,
  oil: <><path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z" /><path d="M9 14a3 3 0 0 0 3 3" /></>,
  drop: <path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11Z" />,
  seal: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="3.5" /></>,
  wave: <path d="M2 12c2-5 4-5 6 0s4 5 6 0 4-5 6 0" />,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  ruler: <path d="M3 17 17 3l4 4L7 21l-4-4ZM7 13l2 2M10 10l2 2M13 7l2 2" />,
  compressor: <><rect x="3" y="8" width="12" height="9" rx="1.5" /><path d="M15 11h3l3 3v3h-6M6 8V5h6v3" /><circle cx="9" cy="12.5" r="2" /></>,
  swap: <path d="M4 8h13l-3-3M20 16H7l3 3" />,
  check: <path d="m5 12 5 5 9-10" />,
  alert: <><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></>,
};

export function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

export const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Head({ number, label, title, intro, light }) {
  return (
    <Reveal className={`mp-head${light ? ' mp-head--light' : ''}`}>
      <span className="mp-label">{number && <b>{number}</b>}{label}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}

export function Hero({ visual }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -60]);

  return (
    <section ref={ref} className="mp-hero">
      <div className="mp-hero-bg" aria-hidden="true" />
      <div className="container mp-hero-grid">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <span className="mp-label mp-label--dark">{mithPlateHero.label}</span>
          <h1>
            {mithPlateHero.title}
            <span>{mithPlateHero.titleAccent}</span>
            {mithPlateHero.titleRest}
          </h1>
          <p>{mithPlateHero.lead}</p>
          <div className="mp-actions">
            <a href="#mp-materials" className="btn btn-primary">Explore the engineering <Arrow /></a>
            <Link to={APPLICATION_DATA} className="btn mp-btn-ghost">Discuss your application</Link>
          </div>
        </motion.div>

        <motion.div
          className="mp-hero-visual"
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <span className="mp-hero-mark" aria-hidden="true">MITH</span>
          {visual ?? <img src={mithPlateImage} alt={product.name} />}
        </motion.div>

        <motion.aside
          className="mp-envelope"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
        >
          <div className="mp-envelope-head">
            <span className="mp-icon"><Icon name="drawing" size={20} /></span>
            <div>
              <strong>Built to your valve design</strong>
              <span>Component dimensions developed around customer requirements and drawings.</span>
            </div>
          </div>
        </motion.aside>
      </div>

      <div className="container">
        <motion.ul
          className="mp-stats"
          initial="hidden"
          animate="shown"
          variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}
        >
          {heroStats.map((s) => (
            <motion.li key={s.label} variants={{ hidden: { opacity: 0, y: 18 }, shown: { opacity: 1, y: 0 } }}>
              <span className="mp-icon"><Icon name={s.icon} size={20} /></span>
              <div><strong>{s.value}</strong><span>{s.label}</span></div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export function MaterialPicker({ items = materials, side }) {
  const [active, setActive] = useState(1);
  const item = items[active];

  return (
    <div className="mp-materials">
      <div className="mp-material-list" role="tablist" aria-label="Material options">
        {items.map((m, i) => (
          <button
            key={m.key}
            type="button"
            role="tab"
            aria-selected={i === active}
            className="mp-material-opt"
            onClick={() => setActive(i)}
          >
            <span className={`mp-swatch mp-swatch--${m.swatch}`} aria-hidden="true" />
            <span>
              <strong>{m.name}</strong>
              <em>{m.short}</em>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={item.key}
          className="mp-material-panel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <div className="mp-material-visual">
            <span className="mp-material-chip">{item.name}</span>
            <img src={mithPlateImage} alt="" />
          </div>
          <div className="mp-material-body">
            <h3>{item.name}</h3>
            <p>{item.intro}</p>
            <ul className="mp-pills">
              {item.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mp-material-side">
        {side ?? (<>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.key}
            className={`mp-reference${item.warning ? ' mp-reference--warn' : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <span className="mp-reference-tag">
              <Icon name={item.warning ? 'alert' : 'heat'} size={16} />
              {item.warning ? 'Important' : 'Typical reference'}
            </span>
            <p>{item.reference ?? item.warning}</p>
          </motion.div>
        </AnimatePresence>
        <Link to={APPLICATION_DATA} className="mp-request">
          <span>
            <strong>Request grade-specific data</strong>
            <em>Get the technical information for the grade that suits your application.</em>
          </span>
          <i aria-hidden="true"><Arrow /></i>
        </Link>
        </>)}
      </div>
    </div>
  );
}

function Faqs() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="mp-faqs">
      {faqs.map((f, i) => (
        <li key={f.q} className={open === i ? 'is-open' : ''}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span>{f.q}</span>
            <i aria-hidden="true">+</i>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                {f.a}
              </motion.p>
            )}
          </AnimatePresence>
        </li>
      ))}
    </ul>
  );
}

function Steps() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();
  return (
    <ol ref={ref} className="mp-steps">
      <span className="mp-steps-line" aria-hidden="true">
        <motion.span initial={{ scaleX: reduceMotion ? 1 : 0 }} animate={inView ? { scaleX: 1 } : undefined} transition={{ duration: 1.2, ease: EASE }} />
      </span>
      {developmentSteps.map((s, i) => (
        <motion.li
          key={s.title}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.45, delay: i * 0.1 }}
        >
          <span className="mp-step-num">{i + 1}</span>
          <h3>{s.title}</h3>
          <p>{s.text}</p>
        </motion.li>
      ))}
    </ol>
  );
}

/* New short page. The helpers above stay because the Preview page still imports them. */
const BROCHURE = brochureLink('MITH PLATE');
const items = [{
  code: 'MSS-MP-01',
  name: 'MITH PLATE valve plate',
  short: 'MITH PLATE',
  image: mithPlateImage,
  line: 'A precision-engineered polymer valve plate for reciprocating compressors, and an alternative to conventional metallic plates.',
  points: ['Reduced moving mass compared with many metallic plates', 'Low coefficient of friction in suitable grades', 'Impact and vibration damping', 'Manufactured to customer drawings and valve design'],
  specs: [['Materials', 'Carbon PTFE, Glass Filled PEEK, Nylon']],
}];
const MATERIAL_IMAGES = { 'carbon-ptfe': imgCarbon, 'glass-peek': imgPeek, nylon: imgNylon };
// Screen 2: engineering wording asked for in December 2026. The title is the user's own.
const POINTS = [
  ['feather', 'Reduced moving mass', 'Lower plate inertia supports faster opening and closing response.'],
  ['shield', 'Reduced impact loading', 'Lower contact stress helps limit wear on the valve seat and guard.'],
  ['wave', 'Vibration damping', 'Polymer damping helps attenuate impact energy and valve noise.'],
  ['slide', 'Low coefficient of friction', 'Reduced sliding resistance in suitable material grades.'],
  ['seal', 'Sealing integrity', 'A precision-machined sealing face conforms closely to the valve seat.'],
  ['drawing', 'Application-specific geometry', 'Manufactured to customer drawings, dimensions and valve design.'],
];

const KEY_FEATURES = [
  ['feather', 'Reduced moving mass', 'Lower density than conventional metals.'],
  ['slide', 'Low coefficient of friction', 'In suitable material grades.'],
  ['wave', 'Sealing and damping', 'Dependent on grade and application.'],
  ['drawing', 'Application-specific geometry', 'Dimensions to customer drawing.'],
];

function Features() {
  return (
    <>
      <p className="mq-k">Key features</p>
      <ul className="mq-avail">
        {KEY_FEATURES.map(([icon, title, text]) => (
          <li key={title}><span><Icon name={icon} size={18} /></span><div><strong>{title}</strong><em>{text}</em></div></li>
        ))}
      </ul>
    </>
  );
}

function Overview() {
  return (
    <ProductScreen label="Product overview" title="High-Performance Polymer Valve Plates for Reciprocating Compressors">
      <div className="mq-lead">
        <p>Suction and discharge valve plates in reciprocating compressors operate under cyclic loading, differential pressure, repeated impact and thermal exposure. MITH PLATE is a precision-engineered polymer valve plate designed for this duty as an alternative to conventional metallic plates.</p>
        <p>The lower density of polymer reduces moving mass and inertia, which supports faster valve response. The material grade is selected against gas composition, operating temperature, differential pressure and cycle frequency to maintain dimensional stability in service.</p>
      </div>
      <div className="mq">
        <ul className="mq-points">
          {POINTS.map(([icon, title, text]) => <li key={title}><Icon name={icon} size={26} /><div><strong>{title}</strong><p>{text}</p></div></li>)}
        </ul>
        <aside className="mq-side">
          <h3>Applications</h3>
          <p>Industrial reciprocating, gas and process gas compressors, supplied as components for new valve assemblies or as replacement plates for existing valves.</p>
          <p className="mq-ask">Submit a valve drawing or sample plate for material and dimensional evaluation.</p>
          <div>
            <Link to={APPLICATION_DATA} className="btn btn-primary">Request a Quote</Link>
            <Link to={BROCHURE} className="btn btn-outline">Request Brochure</Link>
          </div>
        </aside>
      </div>
    </ProductScreen>
  );
}

function Materials() {
  const [open, setOpen] = useState(0);
  const m = materials[open];
  const note = m.warning || m.reference?.trim();
  return (
    <ProductScreen tint label="Available materials" title="Material Selection for Compressor Valve Plates" sub="Each polymer offers a different balance of mechanical strength, stiffness, friction, wear resistance and thermal capability.">
      <div className="mq3">
        <ul className="mq3-tabs" role="tablist">
          {materials.map((x, i) => (
            <li key={x.key} className={`mu2-card${open === i ? ' is-open' : ''}`} onMouseEnter={() => setOpen(i)}>
              <button type="button" role="tab" aria-selected={open === i} onClick={() => setOpen(i)}>
                <img src={MATERIAL_IMAGES[x.key]} alt="" loading="lazy" />
                <span><strong>{x.name}</strong><em>{x.short}</em></span>
              </button>
            </li>
          ))}
        </ul>
        <article className="mu2-card mq3-panel" key={m.key}>
          <img src={MATERIAL_IMAGES[m.key]} alt={`MITH PLATE in ${m.name}`} />
          <div>
            <h3>{m.name}</h3>
            <p>{m.intro}</p>
            <ul className="mq3-points">{m.points.map((t) => <li key={t}>{t}</li>)}</ul>
            {note && <p className="mq3-note">{note}</p>}
          </div>
        </article>
      </div>
      <p className="mu2-note">Final grade, dimensions and operating limits are confirmed by Mithson against the compressor design.</p>
    </ProductScreen>
  );
}

export default function MITHPLATEPage() {
  usePageMeta('MITH PLATE', mithPlateHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker="Polymer valve plates" title="MITH PLATE" banner={banner} items={items} brochure={BROCHURE} renderPhoto={(item, bg) => <PlateStage bg={bg} />} panelExtra={<Features />} />
      <Overview />
      <Materials />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
