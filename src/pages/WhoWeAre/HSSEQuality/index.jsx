import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import CircularCarousel from '../../../shared/components/CircularCarousel';
import { certificateGroups, companyCertificates, materialRecords } from '../../../content/hsse';
import {
  documents,
  environmentShort,
  safetyShort,
  hsseFacts,
  qualityApproach,
  standardsNote,
} from '../../../content/hssePage';
import { siteImages } from '../../../content/siteImages';
import imgProducts from '../../../assets/about/hero-products.webp';
// Backgrounds differ from the About page so each page has its own look
import imgHeroBg from '../../../assets/industries/Life Science.webp';
import './HSSEQuality.css';

const REQUEST_DOCS = '/connect-with-us?subject=Quality%20documents';
const SEND_APPLICATION = '/connect-with-us/application-data';

// Optional photos: drop a file with this name into src/assets/site-images and it appears here
const heroPhoto = siteImages['hsse-hero'] ?? imgProducts;

const certImages = [...companyCertificates, ...materialRecords].map(({ name, scope, image }, index) => ({
  id: index + 1,
  url: image,
  alt: `${name}: ${scope}`,
}));

const EASE = [0.22, 1, 0.36, 1];

// Line icons on a 24px grid
const ICONS = {
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5" /></>,
  layers: <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  cube: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9M12 12 4 7.5" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  clipboard: <><path d="M9 4h6v3H9zM7 5H5v16h14V5h-2" /><path d="m9 14 2 2 4-4" /></>,
  rig: <path d="M12 3 7 21M12 3l5 18M8.5 15h7M10 9h4M5 21h14" />,
  wave: <path d="M3 8c3-3 6 3 9 0s6 3 9 0M3 13c3-3 6 3 9 0s6 3 9 0M3 18c3-3 6 3 9 0s6 3 9 0" />,
  flask: <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10" />,
  sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
  truck: <><path d="M2 16V7h11v9M13 10h4l4 4v2h-8" /><circle cx="6" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  recycle: <path d="M7 19H4l3-5M17 19h3l-3-5M9 5l3-2 3 2M12 3v6M7 14l-2-3 5-8M17 14l2-3-5-8M7 19h10" />,
  leaf: <path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16Zm0 0c3-4 6-7 10-9" />,
  cloud: <path d="M7 18a4 4 0 1 1 .5-8A6 6 0 0 1 19 11a3.5 3.5 0 0 1-1 7H7Z" />,
  alert: <><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></>,
  helmet: <path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M10 7V5h4v2M12 7v5" />,
  people: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5.5" /></>,
  siren: <path d="M7 18v-6a5 5 0 0 1 10 0v6M5 18h14v3H5zM12 2v2M4 6l1.5 1.5M20 6l-1.5 1.5" />,
  thermo: <><path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0V4Z" /><path d="M12 9v7" /></>,
  gauge: <><path d="M4 18a9 9 0 1 1 16 0" /><path d="m12 13 4-4" /></>,
  arrows: <path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4" />,
  tools: <path d="m14.7 6.3 3-3a4 4 0 0 1-5.4 5.4L6 15l-2 1-1 2 1 1 2-1 1-2 6.3-6.3M15 15l5 5" />,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></>,
  drawing: <><path d="M5 3h10l4 4v14H5z" /><path d="M8 13h8M8 17h5M14 3v5h5" /></>,
  certificate: <><rect x="3" y="4" width="18" height="12" rx="2" /><circle cx="12" cy="17" r="3" /><path d="M10 19.5V22l2-1 2 1v-2.5M7 8h10" /></>,
  book: <path d="M4 5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2V5Zm0 14a2 2 0 0 1 2-2h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="m5 12 5 5 9-10" />,
};

function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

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

/** Steps through items on its own until the visitor picks one; pauses while hovered or off screen. */
function useAutoStep(count, ref, delay = 4500) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [picked, setPicked] = useState(false);
  const inView = useInView(ref, { margin: '-120px' });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (picked || held || !inView || reduceMotion) return undefined;
    const timer = setTimeout(() => setActive((a) => (a + 1) % count), delay);
    return () => clearTimeout(timer);
  }, [active, count, delay, held, inView, picked, reduceMotion]);

  const pick = (index) => { setPicked(true); setActive(index); };
  const hold = { onMouseEnter: () => setHeld(true), onMouseLeave: () => setHeld(false) };
  return { active, pick, hold, running: !picked && !held && inView && !reduceMotion };
}

/* ---------- 01 Hero ---------- */
function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '20%']);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -70]);

  return (
    <section ref={ref} className="hsse-hero" id="hsse-top">
      <motion.div className="hsse-hero-bg" style={{ y: bgY, backgroundImage: `url("${imgHeroBg}")` }} aria-hidden="true" />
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
        <motion.div
          className="hsse-hero-visual"
          style={{ y: imgY }}
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
        >
          <span className="hsse-hero-glow" aria-hidden="true" />
          <img src={heroPhoto} alt="ISO 9001:2015" />
          <span className="hsse-caption">Illustrative image</span>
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
              <span className="hsse-fact-icon"><Icon name={fact.icon} /></span>
              <div><strong>{fact.title}</strong><span>{fact.text}</span></div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- 02 Approach wheel ---------- */
function ApproachWheel() {
  const ref = useRef(null);
  const { active, pick, hold, running } = useAutoStep(qualityApproach.length, ref);
  const item = qualityApproach[active];

  return (
    <div ref={ref} className="hsse-wheel-wrap" {...hold}>
      <div className="hsse-wheel" role="tablist" aria-label="Our approach to quality">
        <svg className="hsse-wheel-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="78" />
          <motion.circle
            key={active}
            cx="100"
            cy="100"
            r="78"
            className="hsse-wheel-progress"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: running ? 1 : 0 }}
            transition={{ duration: running ? 4.5 : 0, ease: 'linear' }}
          />
        </svg>
        <div className="hsse-wheel-hub" aria-hidden="true">
          <AnimatePresence mode="wait">
            <motion.div
              key={item.title}
              className="hsse-wheel-hub-inner"
              initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: 20 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <Icon name={item.icon} size={54} />
              <strong>{String(active + 1).padStart(2, '0')}</strong>
            </motion.div>
          </AnimatePresence>
        </div>
        {qualityApproach.map((step, index) => {
          const angle = (index / qualityApproach.length) * 2 * Math.PI - Math.PI / 2;
          return (
            <button
              key={step.title}
              type="button"
              role="tab"
              aria-selected={index === active}
              className="hsse-wheel-node"
              style={{ '--x': `${50 + 42 * Math.cos(angle)}%`, '--y': `${50 + 42 * Math.sin(angle)}%` }}
              onClick={() => pick(index)}
            >
              <span><Icon name={step.icon} /></span>
              <em>{step.title}</em>
            </button>
          );
        })}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={item.title}
          className="hsse-wheel-card"
          role="tabpanel"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35 }}
        >
          <span className="hsse-count">{String(active + 1).padStart(2, '0')} / {String(qualityApproach.length).padStart(2, '0')}</span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="hsse-wheel-points">
            {item.points.map((point) => (
              <li key={point}><Icon name="shield" size={20} />{point}</li>
            ))}
          </ul>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- 03 Certifications ---------- */
function Certificates() {
  const [key, setKey] = useState(certificateGroups[0].key);
  const group = certificateGroups.find((g) => g.key === key);

  return (
    <>
      <div className="hsse-carousel">
        <CircularCarousel items={certImages} cardWidth={170} aspectRatio={1.45} speed={14} tilt={-5} perspective={2500} direction="left" gap={20} />
      </div>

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
      <p className="hsse-certnote">{standardsNote}</p>
    </>
  );
}

/* ---------- Side navigation ---------- */
const SECTIONS = [
  ['hsse-top', 'Overview'],
  ['hsse-approach', 'Our Approach'],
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

      {/* 1. Approach */}
      <section className="section hsse-section" id="hsse-approach">
        <div className="container hsse-approach">
          <h2 className="hsse-approach-title">A Structured Approach to Reliable Sealing Solutions</h2>
          <ApproachWheel />
        </div>
      </section>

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
                  <span className="hsse-fact-icon"><Icon name={item.icon} size={22} /></span>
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
                  <span className="hsse-fact-icon"><Icon name={item.icon} size={22} /></span>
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
                  <span className="hsse-doc-icon"><Icon name={d.icon} size={26} /></span>
                  <strong>{d.title}</strong>
                  <span className="hsse-doc-text">{d.text}</span>
                  <span className="hsse-doc-go">Request <Arrow /></span>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" className="hsse-muted hsse-docs-note">
            The availability of each document depends on the product, material, manufacturing record and agreed customer requirements.
          </Reveal>
        </div>
      </section>

    </div>
  );
}
