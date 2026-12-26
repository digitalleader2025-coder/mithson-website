// The products screen on the industry pages: it stays still while the scroll moves through the products.
// Its styles are the .og5-* rules in EnergyOilGas/OilGas.css.
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';

const DATA = '/connect-with-us/application-data';
const EASE = [0.22, 1, 0.36, 1];

// the gentle entrance both pages use
export const rise = (delay = 0, x = 0) => ({
  initial: { opacity: 0, x, y: x ? 0 : 24 },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.7, delay, ease: EASE },
});

// scrolls the product story to the given product
export function showProduct(id, i, count) {
  const el = document.getElementById(id);
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + ((i + 0.6) / count) * (el.offsetHeight - window.innerHeight), behavior: 'smooth' });
}

// the blue ring round a number fills as the reader scrolls through that product
function Step({ i, n, name, id, active, progress }) {
  const fill = useTransform(progress, [i / n, (i + 0.85) / n], [0, 1]);
  const seen = useTransform(fill, (v) => (v > 0.001 ? 1 : 0));
  return (
    <li>
      <button type="button" className={active === i ? 'is-on' : ''} aria-label={name} aria-current={active === i ? 'step' : undefined} onClick={() => showProduct(id, i, n)}>
        <svg viewBox="0 0 60 60" aria-hidden="true">
          <circle cx="30" cy="30" r="26" />
          <motion.circle className="og5-fill" cx="30" cy="30" r="26" transform="rotate(-90 30 30)" style={{ pathLength: fill, opacity: seen }} />
        </svg>
        <span>{i + 1}</span>
      </button>
    </li>
  );
}

// the next product turns into place where the last one stood; nothing travels up or down
const turn = {
  hidden: { opacity: 0, scale: 0.7, rotateY: -75, filter: 'blur(10px)' },
  shown: { opacity: 1, scale: 1, rotateY: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
  gone: { opacity: 0, scale: 1.15, rotateY: 60, filter: 'blur(10px)', transition: { duration: 0.4 } },
};
const group = { shown: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } }, gone: { opacity: 0, transition: { duration: 0.2 } } };
const line = {
  hidden: { opacity: 0, x: 26, filter: 'blur(6px)' },
  shown: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE } },
};

export default function ProductStory({ id, title, products, onOpen }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(Math.max(0, Math.min(products.length - 1, Math.floor(v * products.length)))));
  const x = products[active];
  return (
    <section id={id} className="og5-story mu2-tint" ref={ref} style={{ '--n': products.length }}>
      <div className="og5-stick">
        <div className="container">
          <span className="mu2-k">Products</span>
          <h2>{title}</h2>
          <div className="og5-row">
            <ol className="og5-steps">
              {products.map((p, i) => <Step key={p.name} i={i} n={products.length} name={p.name} id={id} active={active} progress={scrollYProgress} />)}
            </ol>
            <div className="og5-product">
              <div className="og5-show">
                <div className="og5-stage">
                  {/* the product's name, large and faint, behind its picture */}
                  <AnimatePresence initial={false}>
                    <motion.span key={x.name} className="og5-ghost" aria-hidden="true" style={{ '--len': x.name.length }} initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.8, ease: EASE }}>
                      {x.name}
                    </motion.span>
                  </AnimatePresence>
                  <AnimatePresence initial={false}>
                    <motion.img key={x.name} src={x.image} alt={x.name} variants={turn} initial="hidden" animate="shown" exit="gone" />
                  </AnimatePresence>
                </div>
              </div>
              <div className="og5-info">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={x.name} variants={group} initial="hidden" animate="shown" exit="gone">
                    <motion.h3 variants={line}>{x.name}</motion.h3>
                    <motion.p className="og5-lead" variants={line}>{x.line}</motion.p>
                    <motion.p className="og5-overview" variants={line}>{x.about}</motion.p>
                    <motion.ul variants={line}>{x.benefits.map((b) => <li key={b}>{b}</li>)}</motion.ul>
                    <motion.p variants={line}><strong>Used in:</strong> {x.uses}</motion.p>
                    <motion.p variants={line}><strong>Material:</strong> {x.material}</motion.p>
                    <motion.div className="og5-buttons" variants={line}>
                      {x.path
                        ? <Link to={x.path} className="btn btn-primary">View Product</Link>
                        : <button type="button" className="btn btn-primary" onClick={() => onOpen(x)}>View Product</button>}
                      <Link to={DATA} className="btn btn-outline">Enquire Now</Link>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
