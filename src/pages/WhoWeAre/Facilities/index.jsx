import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { capabilityCards, facilitiesIntro, facilityFacts, locations } from '../../../content/facilitiesPage';
import imgBuilding from '../../../assets/about/mithson-building.webp';
import imgUnit2 from '../../../assets/about/unit-2.webp';
// the capability cards use the same pictures as the pages they open
import imgSimulation from '../../Capabilities/Redesign/assets/sim-pressure.webp';
import imgTesting from '../../Capabilities/Redesign/assets/testing-samples.webp';
import imgSupport from '../../Capabilities/Redesign/assets/support.webp';
import imgSemiconductor from '../../../assets/industries/Semiconductor.webp';
import './Facilities.css';

// Card pictures, by the `image` name in facilitiesPage.js.
const PICTURES = { simulation: imgSimulation, testing: imgTesting, support: imgSupport };

// The two buildings at the top. ratio is the photo's own width / height, so neither gets cropped.
const SITES = [
  { name: 'Mithson Corporate Office, OMR', image: imgBuilding, ratio: 1381 / 941, ...pick(0) },
  { name: 'Mithson Unit-II, Thiruporur', image: imgUnit2, ratio: 1400 / 786, ...pick(1) },
];

function pick(i) {
  const { address, directions } = locations[i];
  return { address: address.join(' '), directions };
}

const EASE = [0.22, 1, 0.36, 1];

const ICONS = {
  gear: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></>,
  pin: <><path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></>,
  layers: <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
  people: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 2 6 5.5" /></>,
  cube: <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9M12 12 4 7.5" />,
  chart: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M7 12l3-3 3 2 4-4M8 20h8M12 16v4" /></>,
  ruler: <path d="M3 17 17 3l4 4L7 21l-4-4ZM7 13l2 2M10 10l2 2M13 7l2 2" />,
  flask: <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10" />,
  headset: <><path d="M4 14v-2a8 8 0 0 1 16 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></>,
  rig: <path d="M12 3 7 21M12 3l5 18M8.5 15h7M10 9h4M5 21h14" />,
  car: <><path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3z" /><circle cx="7.5" cy="16" r="1.5" /><circle cx="16.5" cy="16" r="1.5" /></>,
  truck: <><path d="M2 16V8h11l3 4h5v4H2Z" /><circle cx="6" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></>,
  chip: <><rect x="7" y="7" width="10" height="10" rx="1.5" /><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" /></>,
  plane: <path d="M10 14 3 12l1-2 7 1 4-7h2l-1 8 5 1v2l-5 1 1 5h-2l-4-5-1 4H8l1-5Z" />,
  building: <path d="M4 21V5l8-2v18M12 21V9l8 3v9M2 21h20M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2" />,
  calendar: <path d="M4 5h16v15H4zM4 9h16M9 3v4M15 3v4" />,
  phone: <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />,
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

function Head({ label, title, intro }) {
  return (
    <Reveal className="fac-head">
      <span className="fac-label">{label}</span>
      <h2>{title}</h2>
      {intro && <p>{intro}</p>}
    </Reveal>
  );
}

/** A picture shown whole (never cropped). */
function Picture({ name, className = '' }) {
  return (
    <span className={`fac-pic ${className}`}>
      <img src={PICTURES[name]} alt="" loading="lazy" />
    </span>
  );
}

function Hero() {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduceMotion ? '0%' : '20%']);

  return (
    <section ref={ref} className="fac-hero">
      <motion.div className="fac-hero-bg" style={{ y: bgY, backgroundImage: `url("${imgSemiconductor}")` }} aria-hidden="true" />
      <div className="container fac-hero-grid">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
          <span className="fac-label">Facilities</span>
          <h1>Engineering, Manufacturing and Customer Support — Connected <span>Across Our Locations</span></h1>
          <p>{facilitiesIntro[0]}</p>
          <div className="fac-actions">
            <Link to="/connect-with-us/application-data" className="btn btn-primary">Send Your Application Data <Arrow /></Link>
            <Link to="/book-a-meeting" className="btn fac-btn-ghost"><Icon name="calendar" size={18} /> Book a Meeting</Link>
          </div>
        </motion.div>
        <ul className="fac-sites">
          {SITES.map((site, i) => (
            <motion.li
              key={site.name}
              className="fac-site"
              style={{ '--ratio': site.ratio }}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15, ease: EASE }}
            >
              <div className="fac-site-photo">
                <img src={site.image} alt={site.name} />
              </div>
              <h2>{site.name}</h2>
              <p>{site.address}</p>
              <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn btn-navy btn--sm" aria-label={`Get directions to ${site.name}`}>
                <Icon name="pin" size={16} /> Get Directions
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="container">
        <motion.ul className="fac-facts" initial="hidden" animate="shown" variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}>
          {facilityFacts.map((f) => (
            <motion.li key={f.title} variants={{ hidden: { opacity: 0, y: 20 }, shown: { opacity: 1, y: 0 } }}>
              <span className="fac-icon"><Icon name={f.icon} /></span>
              <div><strong>{f.title}</strong><span>{f.text}</span></div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

export default function FacilitiesPage() {
  usePageMeta('Facilities', 'Mithson Sealing Solutions corporate office in Chennai and Unit-II manufacturing facility in Thiruporur, Chengalpattu, Tamil Nadu.');

  return (
    <div className="page-wrapper fac-page">
      <Hero />

      {/* Heritage */}
      <section className="fac-intro">
        <div className="container fac-intro-grid">
          {facilitiesIntro.slice(1).map((p, i) => <Reveal key={p} as="p" delay={i * 0.1}>{p}</Reveal>)}
        </div>
      </section>

      {/* Capabilities */}
      <section className="section fac-section fac-tint">
        <div className="container">
          <Head
            label="Our Manufacturing & Engineering Capabilities"
            title="Turning Material Expertise into Precision Components"
            intro="Mithson works with a range of advanced polymers, fluoropolymers, thermoplastics and elastomers to develop sealing solutions for industrial equipment. Our manufacturing and engineering activities are focused on translating application requirements into components with the required geometry, material characteristics and dimensional specifications."
          />
          <div className="fac-caps">
            {capabilityCards.map((cap, index) => (
              <Reveal key={cap.title} delay={(index % 3) * 0.08}>
                <Link to={cap.path} className="fac-cap">
                  <Picture name={cap.image} className="fac-cap-pic" />
                  <div className="fac-cap-body">
                    <span className="fac-icon"><Icon name={cap.icon} /></span>
                    <h3>{cap.title}</h3>
                    <p>{cap.text}</p>
                    <span className="fac-more">Learn more <Arrow /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="fac-cta">
        <div className="container fac-cta-grid">
          <Reveal className="fac-cta-text">
            <span className="fac-cta-icon"><Icon name="building" size={40} /></span>
            <div>
              <span className="fac-label">Plan a Visit or Discuss Your Requirements</span>
              <h2>Connect with the Right Team</h2>
              <p>
                Whether you are looking for a custom polymer component, an application-specific sealing solution or information about
                our manufacturing capabilities, our team is available to discuss your requirements.
              </p>
              <p>Share your product drawings, material requirements, application details or project specifications so that the relevant team can understand your needs.</p>
            </div>
          </Reveal>
          <Reveal className="fac-cta-actions" delay={0.15}>
            <Link to="/connect-with-us/application-data" className="btn btn-primary"><Icon name="layers" size={18} /> Send Your Application Data <Arrow /></Link>
            <Link to="/book-a-meeting" className="btn fac-btn-ghost"><Icon name="calendar" size={18} /> Book a Meeting <Arrow /></Link>
            <Link to="/connect-with-us" className="btn fac-btn-ghost"><Icon name="phone" size={18} /> Contact Our Team <Arrow /></Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
