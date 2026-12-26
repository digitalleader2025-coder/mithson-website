import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { siteImages } from '../../../content/siteImages';
import {
  commitment,
  commitmentLines,
  focusLine,
  heroText,
  initiatives,
  lifecycle,
  valueChain,
  valueChainText,
} from '../../../content/sustainabilityPage';
import imgTurbines from '../../../assets/industries/sustanability.webp';
import imgEarth from '../../../assets/industries/earth-hands.webp';
import imgGlobe from '../../../assets/industries/EnvironmentalSustainablility.webp';
import './Sustainability.css';

const EASE = [0.22, 1, 0.36, 1];
const CONTACT = '/connect-with-us';
const APPLICATION = '/connect-with-us/application-data';

const ICONS = {
  recycle: <path d="M7 19H4l3-5M17 19h3l-3-5M9 5l3-2 3 2M12 3v6M7 14l-2-3 5-8M17 14l2-3-5-8M7 19h10" />,
  leaf: <path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16Zm0 0c3-4 6-7 10-9" />,
  layers: <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  check: <path d="m5 12 5 5 9-10" />,
};

function Icon({ name, size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}

const Arrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/** Fades its content up once, when it scrolls into view. */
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

function Head({ label, title, intro }) {
  return (
    <Reveal className="sus-head">
      <span className="sus-label">{label}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}

/**
 * Photo for an initiative. Drop a file named after `image` into src/assets/site-images and it
 * appears here; until then the card shows a drawn panel with its icon.
 */
function InitiativePhoto({ name, icon, credit, illustrative }) {
  const src = siteImages[name];
  if (!src) {
    return (
      <span className={`sus-photo sus-photo--empty sus-photo--${icon}`} aria-hidden="true">
        <Icon name={icon} size={56} />
      </span>
    );
  }
  return (
    <span className="sus-photo">
      <img src={src} alt="" loading="lazy" />
      {(credit || illustrative) && <em>{credit ?? 'Illustrative image'}</em>}
    </span>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '18%']);

  return (
    <section ref={ref} className="sus-hero" id="sus-top">
      <motion.div className="sus-hero-bg" style={{ y: bgY, backgroundImage: `url("${imgTurbines}")` }} aria-hidden="true" />
      <div className="container sus-hero-grid">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <span className="sus-label"><Icon name="leaf" size={16} /> Sustainability</span>
          <h1>Building a More Responsible <span>Industrial Future</span></h1>
          <p>{heroText}</p>
          <p className="sus-focus"><strong>Our focus:</strong> {focusLine}</p>
          <div className="sus-actions">
            <button type="button" className="btn btn-primary" onClick={() => {
              const el = document.getElementById('sus-initiatives');
              if (!el) return;
              if (window.lenis) { window.lenis.resize(); window.lenis.scrollTo(el, { offset: -90, force: true }); } else el.scrollIntoView({ behavior: 'smooth' });
            }}>Explore Our Initiatives <Arrow /></button>
            <Link to={CONTACT} className="btn sus-btn-ghost"><Icon name="leaf" size={18} /> Discuss Sustainability</Link>
          </div>
        </motion.div>
        <motion.div
          className="sus-earth"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
        >
          <motion.img
            src={imgEarth}
            alt="Two hands, one of moss and one of soil, holding the Earth"
            animate={reduceMotion ? undefined : { y: [0, -12, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </section>
  );
}

/** One initiative: photo on one side, text on the other, alternating down the page. */
function Initiative({ item }) {
  return (
    <Reveal className="sus-init">
      <InitiativePhoto name={item.image} icon={item.icon} credit={item.credit} illustrative={item.illustrative} />
      <div className="sus-init-body">
        <div className="sus-init-top">
          <span className="sus-icon"><Icon name={item.icon} /></span>
        </div>
        <h3>{item.title}</h3>
        <p className="sus-init-lead">{item.lead}</p>
        {item.text.map((t) => <p key={t}>{t}</p>)}
        <ul className="sus-checks">
          {item.points.map((p) => <li key={p}><span><Icon name="check" size={14} /></span>{p}</li>)}
        </ul>
      </div>
    </Reveal>
  );
}

const SECTIONS = [
  ['sus-top', 'Overview'],
  ['sus-initiatives', 'Initiatives'],
  ['sus-lifecycle', 'Responsible Manufacturing'],
  ['sus-value-chain', 'Value Chain'],
  ['sus-commitment', 'Our Commitment'],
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
    <nav className="sus-sidenav" aria-label="Page sections">
      {SECTIONS.map(([id, label]) => (
        <button key={id} type="button" className={current === id ? 'is-active' : ''} aria-current={current === id ? 'true' : undefined} onClick={() => go(id)}>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function Lifecycle() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();
  return (
    <ol ref={ref} className="sus-life">
      {lifecycle.map((step, index) => (
        <motion.li
          key={step.title}
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.5, delay: index * 0.1 }}
        >
          <span className="sus-icon"><Icon name={step.icon} /></span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}

export default function SustainabilityPage() {
  usePageMeta(
    'Sustainability',
    'How Mithson Sealing Solutions uses materials carefully, reduces scrap and supports sustainable agriculture.',
  );

  return (
    <div className="page-wrapper sus-page">
      <SideNav />
      <Hero />

      {/* 2. Initiatives */}
      <section className="section sus-section sus-tint" id="sus-initiatives">
        <div className="container">
          <Head label="Our Environmental Initiatives" title="Practical Actions for a Lower Environmental Footprint" />
          <div className="sus-inits">
            {initiatives.map((item) => <Initiative key={item.title} item={item} />)}
          </div>
        </div>
      </section>

      {/* 4. Responsible polymer manufacturing */}
      <section className="section sus-section" id="sus-lifecycle">
        <div className="container sus-split">
          <div>
            <Head
              label="Responsible Polymer Manufacturing"
              title="Improving Resource Efficiency Across the Product Lifecycle"
            />
            <Lifecycle />
          </div>
          <Reveal className="sus-figure sus-figure--labelled">
            <img src={siteImages.manufacturing} alt="Machining a polymer part" loading="lazy" />
            <em>Illustrative image</em>
          </Reveal>
        </div>
      </section>

      {/* 6. Value chain */}
      <section className="section sus-section" id="sus-value-chain">
        <div className="container sus-split sus-split--reverse">
          <Reveal className="sus-figure sus-figure--globe">
            <img src={imgGlobe} alt="" loading="lazy" />
          </Reveal>
          <div>
            <Head
              label="Sustainability Across Our Value Chain"
              title="Environmental Responsibility Beyond Our Facilities"
            />
            <Reveal as="p" className="sus-text">{valueChainText}</Reveal>
            <ul className="sus-checks">
              {valueChain.map((v, i) => (
                <Reveal as="li" key={v} delay={i * 0.06}><span><Icon name="check" size={14} /></span>{v}</Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Commitment and contact */}
      <section className="sus-commit" id="sus-commitment">
        <div className="container sus-commit-grid">
          <div>
            <span className="sus-label">Our Sustainability Commitment</span>
            <h2>
              {commitmentLines.map((line, i) => (
                <Reveal as="span" key={line} delay={i * 0.15}>{line}</Reveal>
              ))}
            </h2>
          </div>
          <div>
            <Reveal as="p">{commitment}</Reveal>
            <Reveal className="sus-actions" delay={0.3}>
              <Link to={CONTACT} className="btn btn-primary">Contact Our Team <Arrow /></Link>
              <Link to={APPLICATION} className="btn sus-btn-ghost">Send Your Application Details <Arrow /></Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
