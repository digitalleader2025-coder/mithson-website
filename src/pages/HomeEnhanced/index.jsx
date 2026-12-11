import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import SceneWrapper from '../../shared/3d/SceneWrapper';
import HeroBackdrop from './HeroBackdrop';
import heroVideo from '../../assets/video/plug-valve.mp4';
import heroPoster from '../../assets/video/plug-valve-poster.webp';
import ParticleField from '../../shared/3d/ParticleField';
import FloatingRing from '../../shared/3d/FloatingRing';
import ScrollReveal from '../../shared/components/ScrollReveal';
import ProductCarousel from '../../shared/components/ProductCarousel';
import OurJourney from '../../shared/components/OurJourney';

import { products } from '../../content/products';
import { company } from '../../content/company';
import { customProducts } from '../../content/customManufacturing';

import HyperiuxDimensionalSwitch from '../../shared/components/HyperiuxDimensionalSwitch';
import imgOil from '../../assets/industries/Oil & Gas.webp';
import imgAuto from '../../assets/industries/Automotive.webp';
import imgLife from '../../assets/industries/Life Science.webp';
import imgMining from '../../assets/industries/Mining.webp';
import imgSemi from '../../assets/industries/Semiconductor.webp';
import imgRobo from '../../assets/industries/Robotics.webp';
import imgAero from '../../assets/industries/Aerospace.webp';
import imgSusAgri from '../../assets/site-images/sustainability-agriculture.webp';
import imgSusEv from '../../assets/site-images/sustainability-ev.webp';
import imgSusSolar from '../../assets/site-images/sustainability-solar.webp';
import imgSusScrap from '../../assets/site-images/manufacturing.webp';
import imgSusCarbon from '../../assets/industries/EnvironmentalSustainablility.webp';

const industryItems = [
  { src: imgOil, alt: 'Oil & Gas', title: 'Oil & Gas' },
  { src: imgAuto, alt: 'Automotive', title: 'Automotive' },
  { src: imgLife, alt: 'Life Science', title: 'Life Science' },
  { src: imgMining, alt: 'Mining', title: 'Mining' },
  { src: imgSemi, alt: 'Semiconductor', title: 'Semiconductor' },
  { src: imgRobo, alt: 'Robotics', title: 'Robotics' },
  { src: imgAero, alt: 'Aerospace', title: 'Aerospace' },
];

import '../Home/Home.css';
import './HomeEnhanced.css';

gsap.registerPlugin(ScrollTrigger);


/* ----- Industry sectors ----- */
const sectors = company.sectors.map((s, i) => ({
  label: s,
  icon: ['🛢️', '🚗', '🔬', '⛏️', '💻', '🤖', '✈️'][i] || '⬡',
}));

/* ================================================================
   HOME PAGE
   ================================================================ */
export default function HomeEnhancedPage() {
  return (
    <div className="home-page home-enhanced page-wrapper">
      <ScrollExtras />
      <HeroSection />
      <ProductCarousel />
      <CustomManufacturingSection />
      <OurJourney />
      <IndustriesSection />
      <CertificationSection />
      <SustainabilitySection />
      <HomeCTA />
    </div>
  );
}

/* ----- Enhancements: a reading line, a back-to-top button, a magnetic main button, a lit hero panel ----- */
function ScrollExtras() {
  const barRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      setShowTop(window.scrollY > 700);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <>
      <div className="he-progress" ref={barRef} aria-hidden="true" />
      <button
        type="button"
        className={`he-top${showTop ? ' he-top--on' : ''}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
      </button>
    </>
  );
}

/* Mouse only: the main button leans toward the cursor, the hero panel turns a few degrees */
function usePointerLean(ref, { strength, tilt }) {
  useEffect(() => {
    const el = ref.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || !fine || calm) return undefined;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = tilt
        ? `perspective(1600px) rotateY(${-7 + x * 6}deg) rotateX(${2 - y * 6}deg)`
        : `translate(${x * strength}px, ${y * strength}px)`;
    };
    const leave = () => { el.style.transform = ''; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); leave(); };
  }, [ref, strength, tilt]);
}

/* ----- Hero ----- */
function HeroSection() {
  const textRef = useRef();
  const ctaRef = useRef(null);
  const mediaRef = useRef(null);
  usePointerLean(ctaRef, { strength: 14 });
  usePointerLean(mediaRef, { tilt: true });
  const reduceMotion = typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        opacity: 0,
        y: 40,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        delay: 0.3,
      });
    }, textRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="hero-content container" ref={textRef}>
        <div className="hero-text">
          <motion.div
            className="hero-badge hero-line"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <span className="badge badge-blue">Engineering the future of sealing technology</span>
          </motion.div>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-line hero-title-line">Engineering the</span>
            <span className="hero-line hero-title-line text-gradient">Future of</span>
            <span className="hero-line hero-title-line">Sealing Technology</span>
          </h1>

          <p className="hero-subtitle hero-line">
            High-performance polymer seals and components for Oil & Gas, Aerospace, Automotive and beyond —
            engineered with {company.experience} years of expertise.
          </p>

          <div className="hero-actions hero-line">
            <Link to="/book-a-meeting" className="btn btn-primary he-magnet" id="hero-book-meeting" ref={ctaRef}>
              Book a Meeting
            </Link>
          </div>

          {/* Cert strip */}
          <div className="hero-certs hero-line" aria-label="Certifications">
            {company.certifications.map((c) => (
              <span key={c} className="hero-cert-chip">{c}</span>
            ))}
          </div>
        </div>

        {/* Plug valve cutaway: plays once and holds its last frame; a new visit to this page starts it again */}
        <div className="hero-media" aria-hidden="true" ref={mediaRef}>
          <video
            className="hero-video"
            src={heroVideo}
            poster={heroPoster}
            autoPlay={!reduceMotion}
            muted
            playsInline
            preload="metadata"
            tabIndex={-1}
          />
        </div>
      </div>
    </section>
  );
}



/* ----- Custom manufacturing ----- */
function CustomManufacturingSection() {
  return (
    <section className="custom-home-section section" aria-labelledby="custom-home-title">
      <div className="container">
        <ScrollReveal>
          <div className="custom-home-intro">
            <span className="section-label">Custom Manufacturing</span>
            <h2 className="section-title" id="custom-home-title">
              Need something made to your drawing?
            </h2>
            <p className="section-subtitle">
              When a standard part is not the right fit, we can help you choose the material and the
              manufacturing route for your application.
            </p>
          </div>
        </ScrollReveal>

        <div className="custom-home-grid">
          {customProducts.map((item) => (
            <ScrollReveal key={item.slug}>
              <Link to={item.path} className="custom-home-card">
                <div className="custom-home-image">
                  <img src={item.image} alt={item.name} loading="lazy" />
                </div>
                <div className="custom-home-body">
                  <h3>{item.name}</h3>
                  <p>{item.homeText}</p>
                  <span className="custom-home-link">View details</span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <div className="custom-home-actions">
          <Link
            to={`/connect-with-us?drawing=1&subject=${encodeURIComponent('Custom part enquiry')}`}
            className="btn btn-navy"
          >
            Send your drawing
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ----- Industries section ----- */
function IndustriesSection() {
  return (
    <section className="industries-section section--lg" aria-labelledby="industries-title">
      <div className="container">
        <div className="industries-layout">
          {/* Left text */}
          <div className="industries-text">
            <ScrollReveal>
              <span className="section-label">Industries</span>
              <h2 className="section-title" id="industries-title">
                Serving Global Industries
              </h2>
              <p className="section-subtitle" style={{ marginTop: '1rem' }}>
                From extreme-pressure Oil & Gas environments to precision Life Science applications —
                Mithson polymer expertise spans the most demanding sectors.
              </p>
              <Link to="/industries" className="btn btn-outline" style={{ marginTop: '2rem' }} id="home-industries-link">
                Explore Industries
              </Link>
            </ScrollReveal>
          </div>

          {/* Right side: Hyperiux Dimensional Switch animation */}
          <div className="sectors-carousel-wrapper" style={{ width: '100%', position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <HyperiuxDimensionalSwitch items={industryItems} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ----- Certification section ----- */
function CertificationSection() {
  return (
    <section className="cert-section" aria-labelledby="cert-title">
      <div className="container">
        <ScrollReveal>
          <div className="cert-inner glass-card">
            <div className="cert-text">
              <span className="section-label">Quality</span>
              <h2 className="section-title" id="cert-title">
                Certified to the Highest Standards
              </h2>
              <p className="section-subtitle" style={{ marginTop: '1rem' }}>
                Every product is manufactured under ISO 9001:2015 quality management, with
                materials compliant with NORSOK M-710, materials tested to BAM requirements and
                material compliance to API 6A as per customer requirement.
              </p>
              <Link to="/who-we-are/hsse-and-quality" className="btn btn-primary" style={{ marginTop: '1.5rem' }} id="home-cert-link">
                Our Certifications
              </Link>
            </div>
            <div className="cert-badges">
              {company.certifications.map((c) => (
                <div key={c} className="cert-badge-card glass">
                  <svg className="he-tick" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-6.5" /></svg>
                  <span className="cert-badge-name">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

// One photo per published initiative, keyed by its wording in company.js
const SUSTAIN_IMAGES = {
  'Sustainable agriculture': imgSusAgri,
  'EV goods movement': imgSusEv,
  'Solar energy adoption': imgSusSolar,
  'Scrap reduction': imgSusScrap,
  'Targeting Scope 1, 2 & 3 carbon reduction': imgSusCarbon,
};

/* ----- Sustainability section ----- */
// Hovering a line floats its photo alongside the cursor. Spring values match the
// Framer PortfolioCursorList the user asked for. Touch screens get an inline photo instead.
const PREVIEW_W = 320;
const PREVIEW_H = 220;

function SustainabilitySection() {
  const items = company.sustainability;
  const [active, setActive] = useState(null);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setCanHover(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const follow = (event) => {
    if (!canHover || event.pointerType === 'touch') return;
    const pad = 16;
    // flip to the left of the cursor when there is no room on the right
    const flip = event.clientX + 24 + PREVIEW_W > window.innerWidth - pad;
    const nx = flip ? event.clientX - 24 - PREVIEW_W : event.clientX + 24;
    const ny = Math.min(Math.max(event.clientY - PREVIEW_H / 2, pad), window.innerHeight - PREVIEW_H - pad);
    x.set(nx);
    y.set(ny);
  };

  return (
    <section className="sustain-section section" aria-labelledby="sustain-title">
      <div className="container">
        <div className="sustain-layout">
          <ScrollReveal>
            <span className="section-label">Sustainability</span>
            <h2 className="section-title" id="sustain-title">
              Committed to a <span className="text-gradient-blue">Greener Future</span>
            </h2>
          </ScrollReveal>

          <ul
            className={`sustain-list${active !== null ? ' is-hovering' : ''}`}
            onPointerMove={follow}
            onPointerLeave={() => setActive(null)}
          >
            {items.map((item, i) => (
              <ScrollReveal key={item} delay={i * 0.07}>
                <li
                  className={`sustain-row${active === i ? ' is-active' : ''}`}
                  onPointerEnter={(e) => { if (e.pointerType !== 'touch') { setActive(i); follow(e); } }}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  tabIndex={0}
                >
                  <img className="sustain-row-img" src={SUSTAIN_IMAGES[item]} alt="" loading="lazy" />
                  <span className="sustain-row-text">{item}</span>
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </div>

      {canHover && active !== null && (
        <motion.div
          className="sustain-preview"
          aria-hidden="true"
          style={{ x, y }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <img src={SUSTAIN_IMAGES[items[active]]} alt="" />
        </motion.div>
      )}
    </section>
  );
}

/* ----- Home CTA ----- */
function HomeCTA() {
  return (
    <section className="home-cta-section" aria-labelledby="home-cta-title">
      {/* Subtle 3D rings */}
      <div className="home-cta-canvas" aria-hidden="true">
        <SceneWrapper
          camera={{ position: [0, 0, 6], fov: 50 }}
          dpr={[1, 1.2]}
          style={{ height: '100%' }}
        >
          <ambientLight intensity={0.5} />
          <FloatingRing position={[-2, 0, 0]} scale={1.5} color="#42A4FF" speed={0.5} />
          <FloatingRing position={[2, 0, 0]} scale={1.5} color="#0336A3" speed={0.4} tubeRadius={0.05} />
          <ParticleField count={200} spread={10} size={0.02} color="#42A4FF" />
        </SceneWrapper>
      </div>
      <div className="home-cta-gradient" aria-hidden="true" />
      <div className="container home-cta-content">
        <ScrollReveal>
          <h2 className="home-cta-title" id="home-cta-title">
            Ready to Solve Your <span className="text-gradient">Sealing Challenge?</span>
          </h2>
          <p className="home-cta-sub">
            Talk to our engineering team today for technical consultation, custom solutions and rapid sampling.
          </p>
          <div className="home-cta-actions">
            <Link to="/connect-with-us" className="btn btn-primary" id="home-cta-contact">
              Contact Us
            </Link>
            <Link to="/oil-gas-seal" className="btn btn-ghost" id="home-cta-oil-gas">
              Oil & Gas Seals
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
