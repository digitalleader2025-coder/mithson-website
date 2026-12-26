// Sustainability: four screens in a green theme (this page only). The earlier layout is kept in Previous.jsx.
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { carbonCards, focusLine, ghgNote, heroText, roadmap, visionPoints, visionRing } from '../../../content/sustainabilityPage';
import imgHero from './assets/hero.webp';
import imgAbsorb from './assets/absorb.webp';
import imgReduce from './assets/reduce.webp';
import imgRethink from './assets/reverse-logistics.webp';
import './Green.css';

const EASE = [0.22, 1, 0.36, 1];
const CONTACT = '/connect-with-us';
const PHOTOS = { absorb: imgAbsorb, reduce: imgReduce, rethink: imgRethink };
const ICONS = {
  tree: <><circle cx="12" cy="9" r="6" /><path d="M12 15v6M9 21h6" /></>,
  bolt: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  cycle: <path d="M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5" />,
  leaf: <path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16Zm0 0c3-4 6-7 10-9" />,
};
const Icon = ({ name, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);
const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

function Reveal({ as = 'div', delay = 0, children, ...rest }) {
  const still = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag initial={still ? false : { opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay, ease: EASE }} {...rest}>
      {children}
    </Tag>
  );
}

const goTo = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.lenis) { window.lenis.resize(); window.lenis.scrollTo(el, { offset: -90, force: true }); } else el.scrollIntoView({ behavior: 'smooth' });
};

function Hero() {
  return (
    <section className="sg-hero" id="sus-top">
      <div className="container sg-hero-grid">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <span className="sg-chip"><Icon name="leaf" size={16} /> Sustainability</span>
          <h1>Building a More Responsible <span>Industrial Future</span></h1>
          <p>{heroText}</p>
          <p className="sg-focus"><strong>Our focus:</strong> {focusLine}</p>
          <div className="sg-actions">
            <button type="button" className="sg-btn sg-btn--solid" onClick={() => goTo('sus-initiatives')}>Explore Our Initiatives <Arrow /></button>
            <Link to={CONTACT} className="sg-btn sg-btn--ghost"><Icon name="leaf" size={18} /> Discuss Sustainability</Link>
          </div>
        </motion.div>
        <motion.div className="sg-hero-photo" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.15, ease: EASE }}>
          <img src={imgHero} alt="Wind turbines standing in a wide green field" />
          <span className="sg-badge"><b>2030</b> Our carbon neutral target</span>
        </motion.div>
      </div>
    </section>
  );
}

function Initiatives() {
  return (
    <section className="sg-screen sg-tint" id="sus-initiatives">
      <div className="container">
        <Reveal><span className="sg-k">Our environmental initiatives</span><h2>Initiatives for Reducing Carbon Footprint</h2></Reveal>
        <Reveal as="p" className="sg-note" delay={0.1}>{ghgNote}</Reveal>
        <div className="sg-cards">
          {carbonCards.map((c, i) => (
            <Reveal as="article" key={c.key} delay={0.1 + i * 0.12} className="sg-card">
              <div className={`sg-card-photo sg-card-photo--${c.key}`}><img src={PHOTOS[c.key]} alt={c.alt ?? ''} loading="lazy" /></div>
              <header><span className="sg-ico"><Icon name={c.icon} /></span><div><h3>{c.title}</h3><span>{c.sub}</span></div></header>
              <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section className="sg-screen" id="sus-roadmap">
      <div className="container">
        <Reveal><span className="sg-k">Our roadmap</span><h2>From Measuring to Carbon Neutral</h2></Reveal>
        <ol className="sg-road">
          {roadmap.map(([n, title, sub], i) => (
            <motion.li key={n} className={i === roadmap.length - 1 ? 'is-goal' : undefined} style={{ '--i': i }}
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.55, delay: i * 0.18, ease: EASE }}>
              <b>{n}</b><strong>{title}</strong><span>{sub}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Vision() {
  const still = useReducedMotion();
  const ring = 'M900 260a400 205 0 1 1-800 0a400 205 0 1 1 800 0';
  return (
    <section className="sg-screen sg-tint sg-vision" id="sus-commitment">
      <div className="container">
        <Reveal><span className="sg-k">Our sustainability commitment</span><h2>Commitment &amp; Vision</h2></Reveal>
        <Reveal className="sg-orbit">
          <svg viewBox="0 0 1000 520" aria-hidden="true">
            <path d={ring} className="sg-ring" />
            <path d={ring} className="sg-ring sg-ring--flow" />
            {!still && <circle r="9" className="sg-dot"><animateMotion dur="14s" repeatCount="indefinite" path={ring} /></circle>}
          </svg>
          <div className="sg-core">
            <h3>Commitment &amp; Vision</h3>
            <ul>{visionPoints.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
          <ol className="sg-pills">
            {visionRing.map((t, i) => <li key={t} style={{ '--i': i }}>{t}</li>)}
          </ol>
        </Reveal>
        <Reveal className="sg-actions sg-actions--center" delay={0.2}>
          <Link to={CONTACT} className="sg-btn sg-btn--solid">Contact Our Team <Arrow /></Link>
          <Link to="/connect-with-us/application-data" className="sg-btn sg-btn--ghost">Send Your Application Details <Arrow /></Link>
        </Reveal>
      </div>
    </section>
  );
}

export default function SustainabilityPage() {
  usePageMeta('Sustainability', 'How Mithson Sealing Solutions uses materials carefully, cuts its carbon footprint and works toward carbon neutrality by 2030.');
  return (
    <div className="page-wrapper sg-page">
      <Hero />
      <Initiatives />
      <Roadmap />
      <Vision />
    </div>
  );
}
