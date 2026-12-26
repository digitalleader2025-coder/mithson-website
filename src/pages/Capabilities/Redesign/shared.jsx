// Shared pieces of the Capabilities pages. The earlier pages are in git tag before-capabilities-7pages.
import { Link } from 'react-router-dom';
import { MotionConfig, motion } from 'framer-motion';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import { rise } from '../../Industries/ProductStory';
import '../../Industries/EnergyOilGas/OilGas.css';
import './Redesign.css';

export const DATA = '/connect-with-us/application-data';
export const MEETING = '/book-a-meeting';
export { ProductScreen, rise, motion, Link };

// first screen: words on the left, one picture on the right
export function CapHero({ label, title, text, actions, wide, children }) {
  return (
    <section className="mu2-screen cp-hero">
      <div className={`container cp-hero-grid${wide ? ' cp-hero-grid--wide' : ''}`}>
        <div className="cp-hero-text">
          <motion.span className="mu2-k" {...rise()}>{label}</motion.span>
          <motion.h1 {...rise(0.1)}>{title}</motion.h1>
          <motion.p {...rise(0.2)}>{text}</motion.p>
          {actions && <motion.div className="og4-actions" {...rise(0.3)}>{actions}</motion.div>}
        </div>
        <motion.div className="cp-hero-media" {...rise(0.15, 50)}>{children}</motion.div>
      </div>
    </section>
  );
}

// a first screen that is one working block (title, then the block) instead of words beside a picture
export function FirstScreen({ label, title, sub, children }) {
  return (
    <section className="mu2-screen cp-first">
      <div className="container">
        <motion.span className="mu2-k" {...rise()}>{label}</motion.span>
        <motion.h1 {...rise(0.1)}>{title}</motion.h1>
        <motion.p className="mu2-sub" {...rise(0.2)}>{sub}</motion.p>
        {children}
      </div>
    </section>
  );
}

// every page: motion respects reduced-motion, and the title is set once
export default function CapPage({ title, description, children }) {
  usePageMeta(title, description);
  return (
    <MotionConfig reducedMotion="user">
      <div className="page-wrapper mp-page mu-page mu2 og4 cp">{children}</div>
    </MotionConfig>
  );
}

// a pill that slides under the chosen tab
export function Tabs({ items, on, pick, label, id }) {
  const onKey = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    const next = (on + step + items.length) % items.length;
    pick(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };
  return (
    <div className="cp-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
      {items.map((t, i) => (
        <button key={t} type="button" role="tab" id={`${id}-tab-${i}`} aria-selected={on === i} aria-controls={`${id}-panel`} tabIndex={on === i ? 0 : -1} onClick={() => pick(i)}>
          {on === i && <motion.span layoutId={`${id}-pill`} className="cp-pill" />}
          <b>{t}</b>
        </button>
      ))}
    </div>
  );
}
