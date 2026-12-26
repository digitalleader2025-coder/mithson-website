// Home page "Our Journey" (design P): each year unlocks its picture, and at the end every picture is on show.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { journeyData } from '../../shared/components/OurJourney';
import './JourneyStage.css';

// Phones, short screens and reduced motion get a plain list with everything visible
const FLAT = '(max-width: 900px), (max-height: 600px), (prefers-reduced-motion: reduce)';

const shots = journeyData.flatMap((item, step) => (item.places
  ? item.places.map((p) => ({ step, src: p.src, label: p.label }))
  : [{ step, src: item.image, label: `${item.year} · ${item.title}` }]));

// The two building widths follow each photo's shape (1.47 and 1.78), so both show at the same height, uncropped
const building = (i, height) => (i === 3 ? [0, 0, 44.7, height] : [45.7, 0, 54.3, height]);
const small = (i, top, height) => [i * 33.7, top, 32.6, height];

// [left, top, width, height] in % for picture i; phase 4 is the final "everything" view
function place(i, step, phase) {
  if (phase >= 3) {
    const wall = phase === 4;
    if (step === 3) return building(i, wall ? 56 : 70);
    return small(i, wall ? 58 : 73, wall ? 42 : 27);
  }
  if (step === phase) return [0, 0, 100, phase ? 70 : 100];
  if (step < phase) return small(step, 73, 27);
  return [20, 20, 60, 60];
}

export default function JourneyStage() {
  const section = useRef(null);
  const zoom = useRef(null);
  const [phase, setPhase] = useState(0);
  const [big, setBig] = useState(null);
  const [flat, setFlat] = useState(() => window.matchMedia(FLAT).matches);

  useEffect(() => {
    const query = window.matchMedia(FLAT);
    const update = () => setFlat(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  // "Our Journey" links elsewhere point at /#journey
  const { hash } = useLocation();
  // jump before the page is drawn, so the top of the home page never flashes up first
  useLayoutEffect(() => {
    if (hash !== '#journey') return undefined;
    const jump = () => {
      // offsetTop ignores the page's fade-in slide
      let y = 0;
      for (let el = section.current; el; el = el.offsetParent) y += el.offsetTop;
      window.lenis?.resize();
      window.lenis?.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
    };
    jump();
    const timer = setTimeout(jump, 150); // in case something above was still settling
    return () => clearTimeout(timer);
  }, [hash]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  // the blue line follows the mouse wheel, reaching each dot as its year opens
  const line = useTransform(scrollYProgress, [0, 0.6], [0, 1]);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setPhase(Math.max(0, Math.min(4, Math.floor(v * 5)))));

  const goTo = (step) => {
    if (flat) return;
    const el = section.current;
    const y = el.getBoundingClientRect().top + window.scrollY + ((step + 0.5) / 5) * (el.offsetHeight - window.innerHeight);
    if (window.lenis) window.lenis.scrollTo(y);
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const open = (shot) => { setBig(shot); zoom.current.showModal(); };

  return (
    <section id="journey" className={`jr${flat ? ' jr--flat' : ''}`} ref={section} aria-labelledby="jr-title">
      <div className="jr-pin">
        <div className="container jr-grid">
          <div className="jr-left">
            <span className="section-label">History</span>
            <h2 className="section-title" id="jr-title">Our Journey</h2>
            <p className="jr-intro">From PTFE components made in Chennai in 1996 to Mithson Sealing Solutions today: polymer seals for Oil &amp; Gas, Aerospace, Automotive and beyond.</p>
            <motion.ol className="jr-steps" style={{ '--line': flat ? 1 : line }}>
              {journeyData.map((item, i) => {
                const on = flat || i === Math.min(phase, 3);
                const done = flat || phase === 4 || i < phase;
                return (
                  <li key={item.year}>
                    <button type="button" className={`jr-step${on ? ' on' : ''}${done ? ' done' : ''}`} aria-current={!flat && on ? 'step' : undefined} onClick={() => goTo(i)}>
                      <b>{item.year}</b>
                      <strong>{item.title}</strong>
                      <span className="jr-text"><span>{item.description}</span></span>
                    </button>
                  </li>
                );
              })}
            </motion.ol>
          </div>

          <div className="jr-stage">
            {shots.map((shot, i) => {
              const [left, top, width, height] = place(i, shot.step, phase);
              const show = flat || phase === 4 || shot.step <= phase;
              return (
                <button
                  type="button"
                  key={shot.label}
                  className={`jr-shot${show ? ' show' : ''}${shot.step === 3 ? ' jr-shot--building' : ''}`}
                  style={flat ? undefined : { left: `${left}%`, top: `${top}%`, width: `${width}%`, height: `${height}%` }}
                  onClick={() => open(shot)}
                  aria-label={`Enlarge picture: ${shot.label}`}
                >
                  <img src={shot.src} alt={shot.label} />
                  <span className="jr-caption">{shot.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <dialog ref={zoom} className="jr-zoom" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        {big && (
          <figure>
            <img src={big.src} alt={big.label} />
            <figcaption>{big.label}</figcaption>
          </figure>
        )}
        <form method="dialog"><button className="btn btn-primary btn--sm">Close</button></form>
      </dialog>
    </section>
  );
}
