import { useRef, useEffect, useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { useMotionValue, useInView } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import HeroBackdrop from './HeroBackdrop';
import ScrollReveal from '../../shared/components/ScrollReveal';
import ProductCarousel from '../../shared/components/ProductCarousel';

import { products } from '../../content/products';
import { company } from '../../content/company';
import imgCustom from '../../assets/site-images/custom-manufacturing.webp';

import HyperiuxDimensionalSwitch from '../../shared/components/HyperiuxDimensionalSwitch';
import imgOil from '../../assets/industries/Oil & Gas.webp';
import imgAuto from '../../assets/industries/Automotive.webp';
import imgLife from '../../assets/industries/Life Science.webp';
import imgMining from '../../assets/industries/Mining.webp';
import imgSemi from '../../assets/industries/Semiconductor.webp';
import imgRobo from '../../assets/industries/Robotics.webp';
import imgAero from '../../assets/industries/Aerospace.webp';

const industryItems = [
  { src: imgOil, alt: 'Oil & Gas', title: 'Oil & Gas' },
  { src: imgAuto, alt: 'Automotive', title: 'Automotive' },
  { src: imgLife, alt: 'Life Science', title: 'Life Science' },
  { src: imgMining, alt: 'Mining', title: 'Mining' },
  { src: imgSemi, alt: 'Semiconductor', title: 'Semiconductor' },
  { src: imgRobo, alt: 'Robotics', title: 'Robotics' },
  { src: imgAero, alt: 'Aerospace', title: 'Aerospace' },
];

import './Home.css';

const CtaRings = lazy(() => import('./CtaRings'));

gsap.registerPlugin(ScrollTrigger);


/* ----- Industry sectors ----- */
const sectors = company.sectors.map((s, i) => ({
  label: s,
  icon: ['🛢️', '🚗', '🔬', '⛏️', '💻', '🤖', '✈️'][i] || '⬡',
}));

/* ================================================================
   HOME PAGE
   ================================================================ */
export default function HomePage() {
  return (
    <div className="home-page page-wrapper">
      <HeroSection />
      <IndustriesSection />
      <ProductCarousel />
      <CustomManufacturingSection />
      <HomeCTA />
    </div>
  );
}

/* ----- Hero ----- */
function HeroSection() {
  const textRef = useRef();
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
    <section className="hero-section hero-section--center" aria-labelledby="hero-title">
      <HeroBackdrop />
      <div className="hero-content container" ref={textRef}>
        <div className="hero-text">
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
            <Link to="/book-a-meeting" className="btn btn-primary" id="hero-book-meeting">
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
              Custom Components Manufactured to Drawing
            </h2>
            <p className="section-subtitle">
              For non-standard requirements, Mithson supports selection of the material and the
              manufacturing route for your application.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <Link to="/products/custom-manufacturing" className="custom-home-card">
            <div className="custom-home-image">
              <img src={imgCustom} alt="Vernier caliper measuring a white polymer seal ring, with a seat ring, diaphragm and O-ring beside it" loading="lazy" />
            </div>
            <div className="custom-home-body">
              <h3>Custom Manufacturing</h3>
              <p>
                O-rings, diaphragms, packers, seat rings, back-up rings and thrust washers, molded or
                machined to equipment geometry in elastomers, PTFE, PEEK and other engineering polymers.
                Finished components are dimensionally inspected to drawing.
              </p>
              <span className="custom-home-link">View details</span>
            </div>
          </Link>
        </ScrollReveal>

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

/* ----- Home CTA ----- */
function HomeCTA() {
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: '600px' });
  return (
    <section ref={ref} className="home-cta-section" aria-labelledby="home-cta-title">
      {/* Subtle 3D rings */}
      <div className="home-cta-canvas" aria-hidden="true">
        {near && (
          <Suspense fallback={null}>
            <CtaRings />
          </Suspense>
        )}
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
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
