import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import ScrollReveal from '../../../shared/components/ScrollReveal';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import {
  aboutIndustries,
  aboutStats,
  lifecycle,
  whoWeAreShort,
} from '../../../content/about';
import imgHeroProducts from '../../../assets/about/hero-seals-disc.webp';
import imgBuilding from '../../../assets/about/mithson-building.webp';
import imgFcs from '../../../assets/history/FCS.webp';
import imgUnit2 from '../../../assets/about/unit-2.webp';
import imgOilGas from '../../../assets/industries/Oil & Gas.webp';
import imgAutomotive from '../../../assets/industries/Automotive.webp';
import imgLifeScience from '../../../assets/industries/Life Science.webp';
import imgSemiconductor from '../../../assets/industries/Semiconductor.webp';
import imgAerospace from '../../../assets/industries/Aerospace.webp';
import imgMining from '../../../assets/industries/Mining.webp';
import imgDownholetools from '../../../assets/industries/Downhole Tools.webp';
import './AboutUs.css';

const INDUSTRY_IMAGES = {
  'Oil & Gas': imgOilGas,
  Automotive: imgAutomotive,
  'Life Science': imgLifeScience,
  Semiconductor: imgSemiconductor,
  Aerospace: imgAerospace,
  Mining: imgMining,
  'Downhole Tools': imgDownholetools,
};

const PLACES = [
  { unit: 'Unit 01', name: 'Corporate Office and R&D Division', location: 'Located in OMR, Thoraipakkam', image: imgBuilding },
  { unit: 'Unit 02', name: 'Advanced Polymer Seals Manufacturing Division', location: 'Located in Kayar, Mambakkam', image: imgFcs },
  { unit: 'Unit 03', name: 'Oilfield Polymer Products Manufacturing Division', location: 'Located in Kayar, Mambakkam', image: imgUnit2 },
];

// Line icons, drawn on a 24px grid
const ICONS = {
  calendar: <path d="M4 5h16v15H4zM4 9h16M9 3v4M15 3v4" />,
  layers: <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  sectors: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  flask: <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10" />,
  gear: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z" /></>,
  tools: <path d="m14.7 6.3 3-3a4 4 0 0 1-5.4 5.4L6 15l-2 1-1 2 1 1 2-1 1-2 6.3-6.3M15 15l5 5M17 13l4 4-2 2-4-4" />,
  shield: <><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></>,
  search: <><circle cx="11" cy="11" r="6" /><path d="m20 20-4.5-4.5M8.5 11h5M11 8.5v5" /></>,
  ruler: <path d="M3 17 17 3l4 4L7 21l-4-4ZM7 13l2 2M10 10l2 2M13 7l2 2" />,
  cube: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9M12 12 4 7.5" />,
  factory: <path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17H3ZM7 17h2M12 17h2M17 17h1" />,
  rig: <path d="M12 3 7 21M12 3l5 18M8.5 15h7M10 9h4M5 21h14M12 3V1" />,
  car: <><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z" /><circle cx="7.5" cy="16" r="1.5" /><circle cx="16.5" cy="16" r="1.5" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  plane: <path d="M10 14 3 12l1-2 7 1 4-7h2l-1 8 5 1v2l-5 1 1 5h-2l-4-5-1 4H8l1-5Z" />,
  truck: <><path d="M2 16V8h11l3 4h5v4H2Z" /><circle cx="6" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
};

const STAT_ICONS = ['calendar', 'layers', 'sectors', 'pin'];
const LIFECYCLE_ICONS = ['search', 'layers', 'ruler', 'cube', 'factory', 'shield'];
const INDUSTRY_ICONS = { 'Oil & Gas': 'rig', Automotive: 'car', 'Life Sciences': 'flask', Semiconductor: 'chip', Aerospace: 'plane', Mining: 'truck', 'Downhole Tools': 'factory' };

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

/** Number that counts up the first time it scrolls into view. */
function CountUp({ value, suffix = '', plain }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const reduceMotion = useReducedMotion();
  const [shown, setShown] = useState(plain || reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView || plain || reduceMotion) return undefined;
    const controls = animate(0, value, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setShown(Math.round(v)) });
    return () => controls.stop();
  }, [inView, plain, reduceMotion, value]);

  return <span ref={ref}>{shown}{suffix}</span>;
}

/** Children fade up one after another when the group scrolls into view. */
function Stagger({ as = 'div', className, children, step = 0.08 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      ref={ref}
      className={className}
      initial={reduceMotion ? false : 'hidden'}
      animate={inView ? 'shown' : undefined}
      variants={{ shown: { transition: { staggerChildren: step } } }}
    >
      {children}
    </Tag>
  );
}

const item = {
  hidden: { opacity: 0, y: 24 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

function Section({ id, label, title, intro, tint, aside, children }) {
  return (
    <section id={id} className={`section about-section${tint ? ' about-tint' : ''}`}>
      <div className="container">
        <ScrollReveal>
          <div className="about-head">
            <div>
              {label && <span className="section-label">{label}</span>}
              <h2 className="section-title about-title">{title}</h2>
              {intro && <p className="about-intro">{intro}</p>}
            </div>
            {aside}
          </div>
        </ScrollReveal>
        <div className="about-body">{children}</div>
      </div>
    </section>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '18%']);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -60]);

  return (
    <section ref={ref} className="about-hero">
      <motion.div className="about-hero-bg" style={{ y: bgY, backgroundImage: `url("${imgOilGas}")` }} aria-hidden="true" />
      <div className="container">
        <div className="about-hero-grid">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="section-label">Advanced Polymer Sealing Solutions</span>
            <h1 className="about-hero-title">Engineering Precision. Delivering Reliable Sealing Solutions.</h1>
            <p className="about-hero-text">
              A polymer engineering company with over 25 years of group heritage, designing and manufacturing
              high-performance sealing solutions for critical industries.
            </p>
            <div className="about-actions">
              <Link to="/products" className="btn btn-primary">Explore Products <Arrow /></Link>
              <Link to="/capabilities" className="btn btn-outline">Our Capabilities</Link>
            </div>
          </motion.div>
          <motion.div
            className="about-hero-visual"
            style={{ y: imageY }}
            initial={{ opacity: 0, scale: 0.9, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            <span className="about-hero-glow" aria-hidden="true" />
            <img className="about-hero-float" src={imgHeroProducts} alt="PTFE spring-energized seals, O-rings and a packing set on a blue disc" />
            <span className="about-caption">Illustrative image</span>
          </motion.div>
        </div>

        <Stagger as="ul" className="about-stats">
          {aboutStats.map((stat, index) => (
            <motion.li key={stat.label} variants={item}>
              <span className="about-icon"><Icon name={STAT_ICONS[index]} /></span>
              <div>
                <strong><CountUp value={stat.value} suffix={stat.suffix} plain={stat.plain} /></strong>
                <span>{stat.label}</span>
              </div>
            </motion.li>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Builds the U-shaped line through the step icons (01 → 03, round the bend, 04 → 06). */
function useFlowPath(ref) {
  const [shape, setShape] = useState(null);
  useEffect(() => {
    const box = ref.current;
    if (!box) return undefined;
    const measure = () => {
      const icons = box.querySelectorAll('.about-flow-icon');
      if (icons.length < 6) return;
      const origin = box.getBoundingClientRect();
      const centre = (i) => {
        const r = icons[i].getBoundingClientRect();
        return { x: r.left - origin.left + r.width / 2, y: r.top - origin.top + r.height / 2 };
      };
      const [a, c, d, f] = [centre(0), centre(2), centre(3), centre(5)];
      if (d.y <= c.y + 1) { setShape(null); return; }
      // The bend runs through the side gutter; tablets have no gutter, so their rows get straight lines only
      const edge = origin.width - 6;
      const straight = window.matchMedia('(max-width: 900px)').matches;
      setShape({
        w: origin.width,
        h: origin.height,
        d: straight
          ? `M${a.x} ${a.y} H${c.x} M${d.x} ${d.y} H${f.x}`
          : `M${a.x} ${a.y} H${c.x} C${edge} ${c.y} ${edge} ${d.y} ${d.x} ${d.y} H${f.x}`,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    return () => observer.disconnect();
  }, [ref]);
  return shape;
}

function Lifecycle() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduceMotion = useReducedMotion();
  const shape = useFlowPath(ref);

  return (
    <div ref={ref} className="about-flow">
      {shape && (
        <svg className="about-flow-path" viewBox={`0 0 ${shape.w} ${shape.h}`} aria-hidden="true">
          <path className="about-flow-track" d={shape.d} />
          <motion.path
            d={shape.d}
            initial={{ pathLength: reduceMotion ? 1 : 0 }}
            animate={inView ? { pathLength: 1 } : undefined}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
          />
        </svg>
      )}
      <ol>
        {lifecycle.map((stage, index) => (
          <motion.li
            key={stage.title}
            className={`about-flow-step about-flow-step--${index + 1}`}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.45, delay: 0.2 + index * 0.22 }}
          >
            <span className="about-flow-icon"><Icon name={LIFECYCLE_ICONS[index]} size={26} /></span>
            <span className="about-flow-number">{String(index + 1).padStart(2, '0')}</span>
            <h3>{stage.title}</h3>
            <p>{stage.text}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

export default function AboutUsPage() {
  usePageMeta('About Us', 'Mithson Sealing Solutions designs and manufactures high-performance polymer seals and precision components, with over 25 years of group heritage.');

  return (
    <div className="page-wrapper about-page">
      {/* 01 Hero with key facts */}
      <Hero />

      {/* 02 Who we are */}
      <section id="who-we-are" className="section about-section about-who">
        <div className="container">
          <ScrollReveal>
            <span className="section-label">Who We Are</span>
            <h2 className="section-title about-title">A Trusted Name in Polymer Engineering</h2>
            <p className="about-who-text">{whoWeAreShort}</p>
          </ScrollReveal>

          <Stagger className="about-places">
            {PLACES.map((place) => (
              <motion.figure key={place.name} variants={item} className="about-place">
                <div className="about-place-photo">
                  <img src={place.image} alt={place.name} loading="lazy" />
                </div>
                <figcaption>
                  <span className="about-place-unit">{place.unit}</span>
                  <strong>{place.name}</strong>
                  <p><Icon name="pin" size={18} />{place.location}</p>
                </figcaption>
              </motion.figure>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 03 Industries */}
      <Section id="industries" label="Industries We Serve" title="Engineering Solutions Across Multiple Sectors.">
        <Stagger className="about-industries" step={0.06}>
          {aboutIndustries.map((industry) => (
            <motion.div key={industry.title} variants={item} className={`about-industry-cell${industry.image ? '' : ' about-industry-cell--plain'}`}>
              <div className="about-industry" tabIndex={0}>
                {industry.image && <img src={INDUSTRY_IMAGES[industry.image]} alt="" loading="lazy" />}
                <span className="about-industry-icon"><Icon name={INDUSTRY_ICONS[industry.title]} size={28} /></span>
                <div className="about-industry-text">
                  <h3>{industry.title}</h3>
                  <p>{industry.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </Stagger>
      </Section>

      {/* 04 Engineering & manufacturing lifecycle */}
      <Section
        id="capabilities"
        label="Engineering & Manufacturing"
        title="From Application Requirements to Finished Components."
        intro="We focus on supporting customers throughout the product development and manufacturing lifecycle."
        tint
        aside={<Link to="/capabilities" className="btn btn-outline about-head-link">View Capabilities <Arrow /></Link>}
      >
        <Lifecycle />
      </Section>

      {/* 05 CTA */}
      <section className="section about-cta-section">
        <div className="container">
          <ScrollReveal>
            <div className="about-cta">
              <div className="about-cta-bg" style={{ backgroundImage: `url("${imgAerospace}")` }} aria-hidden="true" />
              <div className="about-cta-text">
                <span className="section-label">Get in Touch</span>
                <h2>Let's Engineer Your Next Sealing Solution.</h2>
                <p>
                  Every application has its own engineering challenges. Whether you require a standard component, an
                  application-specific seal, or support with product development, connect with Mithson Sealing Solutions.
                </p>
              </div>
              <div className="about-cta-actions">
                <Link to="/connect-with-us/application-data" className="btn btn-white">Discuss Your Application <Arrow /></Link>
                <Link to="/products" className="btn btn-outline-white">Explore Our Products <Arrow /></Link>
                <Link to="/book-a-meeting" className="btn btn-outline-white">Book a Meeting <Arrow /></Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
