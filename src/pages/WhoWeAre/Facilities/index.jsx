import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import ColorIcon from '../../../shared/components/ColorIcon';
import { capabilityCards, facilitiesIntro, facilityFacts, locations } from '../../../content/facilitiesPage';
import imgBuilding from '../../../assets/about/mithson-building.webp';
import imgUnit2 from '../../../assets/about/unit-2.webp';
// the capability card pictures: simulation squared to the front, testing without the scale
import imgSimulation from '../../../assets/about/facility-simulation.webp';
import imgTesting from '../../../assets/about/facility-testing.webp';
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
            <Link to="/book-a-meeting" className="btn fac-btn-ghost">Book a Meeting</Link>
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
                <ColorIcon name="pin" size={20} /> Get Directions
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="container">
        <motion.ul className="fac-facts" initial="hidden" animate="shown" variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.5 } } }}>
          {facilityFacts.map((f) => (
            <motion.li key={f.title} variants={{ hidden: { opacity: 0, y: 20 }, shown: { opacity: 1, y: 0 } }}>
              <span className="fac-icon"><ColorIcon name={f.icon} size={32} /></span>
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
                    <span className="fac-icon"><ColorIcon name={cap.icon} size={32} /></span>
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
            <span className="fac-cta-icon"><ColorIcon name="building" size={52} /></span>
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
            <Link to="/connect-with-us/application-data" className="btn btn-primary"><ColorIcon name="clipboard" size={20} /> Send Your Application Data <Arrow /></Link>
            <Link to="/book-a-meeting" className="btn fac-btn-ghost">Book a Meeting <Arrow /></Link>
            <Link to="/connect-with-us" className="btn fac-btn-ghost"><ColorIcon name="phone" size={20} /> Contact Our Team <Arrow /></Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
