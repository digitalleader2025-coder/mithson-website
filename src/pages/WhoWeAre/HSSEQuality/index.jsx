import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { certificateGroups } from '../../../content/hsse';
import {
  documents,
  environmentShort,
  safetyShort,
  hsseFacts,
} from '../../../content/hssePage';
// Backgrounds differ from the About page so each page has its own look
import imgHeroBg from '../../../assets/industries/Life Science.webp';
import ColorIcon from '../../../shared/components/ColorIcon';
import './HSSEQuality.css';

const REQUEST_DOCS = '/connect-with-us?subject=Quality%20documents';
const SEND_APPLICATION = '/connect-with-us/application-data';

const EASE = [0.22, 1, 0.36, 1];

const Arrow = ({ back }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={back ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6'} />
  </svg>
);

/** Fades and lifts its content in once, when it scrolls into view. */
function Reveal({ as = 'div', delay = 0, className, children, ...rest }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function Head({ label, title, intro, light }) {
  return (
    <Reveal className={`hsse-head${light ? ' hsse-head--light' : ''}`}>
      <span className="hsse-label">{label}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}

/* ---------- 01 Hero ---------- */
function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '20%']);

  return (
    <section ref={ref} className="hsse-hero" id="hsse-top">
      <motion.div className="hsse-hero-bg" style={{ y: bgY, backgroundImage: `url("${imgHeroBg}")` }} role="img" aria-label="Material sample being examined under a microscope" />
      <div className="container hsse-hero-grid">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <span className="hsse-label">HSSE & Quality</span>
          <h1>Quality, Safety and Environmental Responsibility <span>in Every Component</span></h1>
          <p>Reliable sealing starts with quality: the right material, controlled manufacturing and support throughout the life of the product.</p>
          <div className="hsse-actions">
            <Link to={REQUEST_DOCS} className="btn btn-primary">Request Quality Documents <Arrow /></Link>
            <Link to={SEND_APPLICATION} className="btn hsse-btn-ghost">Send Your Application Details</Link>
          </div>
        </motion.div>
      </div>
      <div className="container">
        <motion.ul
          className="hsse-facts"
          initial="hidden"
          animate="shown"
          variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}
        >
          {hsseFacts.map((fact) => (
            <motion.li key={fact.title} variants={{ hidden: { opacity: 0, y: 20 }, shown: { opacity: 1, y: 0 } }}>
              <span className="hsse-fact-icon"><ColorIcon name={fact.icon} /></span>
              <div><strong>{fact.title}</strong><span>{fact.text}</span></div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- 03 Certifications ---------- */
function Certificates() {
  const [key, setKey] = useState(certificateGroups[0].key);
  const group = certificateGroups.find((g) => g.key === key);

  return (
    <>
      <div className="hsse-certtabs" role="tablist" aria-label="Certificates">
        {certificateGroups.map((g) => (
          <button key={g.key} type="button" role="tab" aria-selected={g.key === key} onClick={() => setKey(g.key)}>{g.name}</button>
        ))}
      </div>

      <div className="hsse-certpanel" role="tabpanel">
        <div>
          <p>{group.about}</p>
          <Link to={REQUEST_DOCS} className="btn btn-primary btn--sm">Request a Certificate <Arrow /></Link>
        </div>
        <ul className="hsse-certgrid">
          {group.items.map((item) => (
            <li key={item.name + item.scope}>
              <img src={item.image} alt={`${item.name}: ${item.scope}`} />
              <strong>{item.name}</strong>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ---------- Side navigation ---------- */
const SECTIONS = [
  ['hsse-top', 'Overview'],
  ['hsse-certifications', 'Certifications'],
  ['hsse-responsibility', 'Environment & Safety'],
  ['hsse-documents', 'Documents'],
];

function SideNav() {
  const [current, setCurrent] = useState(SECTIONS[0][0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);
  const go = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) { window.lenis.resize(); window.lenis.scrollTo(el, { offset: -90, force: true }); } else el.scrollIntoView({ behavior: 'smooth' });
  };
  return (
    <nav className="hsse-sidenav" aria-label="Page sections">
      {SECTIONS.map(([id, label]) => (
        <button key={id} type="button" className={current === id ? 'is-active' : ''} aria-current={current === id ? 'true' : undefined} onClick={() => go(id)}>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

export default function HSSEQualityPage() {
  usePageMeta('HSSE & Quality', 'How Mithson Sealing Solutions approaches quality, ISO 9001:2015 certification, material references, environmental responsibility and safe operations.');

  return (
    <div className="page-wrapper hsse-page">
      <SideNav />
      <Hero />

      {/* 2. Certifications */}
      <section className="section hsse-section hsse-tint" id="hsse-certifications">
        <div className="container">
          <Head
            label="Certificates"
            title="Certificates and Material Test Records"
          />
          <Certificates />
        </div>
      </section>

      {/* 4 + 5. Environment and safety */}
      <section className="section hsse-section" id="hsse-responsibility">
        <div className="container hsse-halves">
          <Reveal className="hsse-half">
            <span className="hsse-label">Environmental Responsibility</span>
            <h2>Responsible Practices</h2>
            <ul className="hsse-points">
              {environmentShort.map((item) => (
                <li key={item.title}>
                  <span className="hsse-fact-icon"><ColorIcon name={item.icon} /></span>
                  <div><strong>{item.title}</strong><span>{item.text}</span></div>
                </li>
              ))}
            </ul>
            <Link to="/who-we-are/sustainability" className="hsse-link">More on sustainability <Arrow /></Link>
          </Reveal>
          <Reveal className="hsse-half" delay={0.1}>
            <span className="hsse-label">Health & Safety</span>
            <h2>Safe Operations</h2>
            <ul className="hsse-points hsse-points--two">
              {safetyShort.map((item) => (
                <li key={item.title}>
                  <span className="hsse-fact-icon"><ColorIcon name={item.icon} /></span>
                  <div><strong>{item.title}</strong><span>{item.text}</span></div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 8. Documentation */}
      <section className="section hsse-section hsse-tint" id="hsse-documents">
        <div className="container">
          <Head
            label="Technical Documentation & Customer Support"
            title="Information That Supports Better Engineering Decisions"
            intro="Accurate technical information helps customers evaluate components, plan installation and maintain equipment. Depending on the product and order requirements, customers may request:"
          />
          <div className="hsse-docs">
            {documents.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05}>
                <Link to={`/connect-with-us?subject=${encodeURIComponent(d.title)}`} className="hsse-doc">
                  <span className="hsse-doc-icon"><ColorIcon name={d.icon} size={44} /></span>
                  <strong>{d.title}</strong>
                  <span className="hsse-doc-text">{d.text}</span>
                  <span className="hsse-doc-go">Request <Arrow /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
