// The parts every short product page shares: the product viewer (screen 1), a picture with clickable
// seal points (used for screen 2 on pages that need it), and the order band (screen 4).
// Related products (screen 5) come from App.jsx.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '../../../pages/Products/MITH-PLATE/MithPlate.css';
import useScreenSteps from './useScreenSteps';
import './ProductShowcase.css';

const DATA = '/connect-with-us/application-data';

/** Screen 1: a photo with the page title that stays still while the product slides over it, then one large picture with its name behind it; the picture choices change everything together. */
export function ProductViewer({ kicker, title, banner, items, brochure, renderPhoto, panelExtra }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true); // turns itself until the customer touches it
  const item = items[active];
  const section = useRef(null);
  useScreenSteps(section);
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % items.length), 5000);
    return () => clearTimeout(timer);
  }, [active, auto, items.length]);
  const pick = (i) => { setAuto(false); setActive((i + items.length) % items.length); };

  // the item name, centred behind the picture; a custom photo gets it to place inside its own picture box
  const bg = (<span className="mv-code-bg" key={`bg-${item.code}`} style={{ '--n': Math.max(9, item.name.length) }} aria-hidden="true">{item.name}</span>);

  return (
    <section
      ref={section}
      className="mv"
      aria-label={`${title} product types`}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') pick(active + 1); if (e.key === 'ArrowLeft') pick(active - 1); }}
    >
      <div className="mv-banner">
        <img src={banner} alt="" fetchPriority="high" />
        <p>{kicker}</p>
        <h1>{title}</h1>
      </div>
      <div className="container mv-box">
        <div className="mv-stage">
          <div className="mv-photo">
            {renderPhoto ? renderPhoto(item, bg) : <>{bg}<img key={item.code} style={{ maxWidth: item.size }} src={item.main ?? item.image} alt={item.name} fetchPriority="high" /></>}
          </div>
          {items.length > 1 && (
            <div className="mv-arrows">
              <button type="button" aria-label="Previous product" onClick={() => pick(active - 1)}>‹</button>
              <span>{active + 1} / {items.length}</span>
              <button type="button" aria-label="Next product" onClick={() => pick(active + 1)}>›</button>
            </div>
          )}
        </div>

        <div className="mv-panel">
          <div className="mv-info" key={item.code} aria-live={auto ? 'off' : 'polite'}>
            <h2>{item.name}</h2>
            <p>{item.line}</p>
            <ul className="mv-points">{item.points.map((p) => <li key={p}>{p}</li>)}</ul>
            {item.specs.length > 0 && <dl className="mv-spec" style={{ '--cols': item.specs.length }}>
              {item.specs.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
            </dl>}
          </div>
          {items.length > 1 && (
            <>
              <p className="mu2-k">Product types ({items.length})</p>
              <div className="mv-thumbs" style={{ '--tcols': items.length > 8 ? 6 : items.length === 5 ? 5 : 4 }}>
                {items.map((p, i) => (
                  <button key={p.code} type="button" aria-pressed={i === active} aria-label={p.name} title={p.name} onClick={() => pick(i)}>
                    <img src={p.image} alt="" />
                    <span>{p.short}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          {panelExtra}
          <div className="mv-actions">
            <Link to={DATA} className="btn btn-primary">Request a quote</Link>
            <Link to={brochure} className="btn btn-outline">Request brochure</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** A screen with a heading, used for every unique screen. */
export function ProductScreen({ label, title, sub, tint, children }) {
  return (
    <section className={`mu2-screen${tint ? ' mu2-tint' : ''}`}>
      <div className="container">
        <span className="mu2-k">{label}</span>
        <h2>{title}</h2>
        {sub && <p className="mu2-sub">{sub}</p>}
        {children}
      </div>
    </section>
  );
}

/** A picture with seal icons on it. Pick an icon, or let it tour them, and the picture zooms to that seal. */
export function SealMap({ label, title, sub, image, ratio, note, alt, points }) {
  const [active, setActive] = useState(-1); // -1 shows the whole picture
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setTimeout(() => setActive(active + 1 < points.length ? active + 1 : -1), 3500);
    return () => clearTimeout(timer);
  }, [active, auto, points.length]);
  const pick = (i) => { setAuto(false); setActive(i === active ? -1 : i); };
  const focus = points[active];

  return (
    <ProductScreen label={label} title={title} sub={sub}>
      <div className="mu2-used">
        <div className="mu2-points">
          {points.map((p, i) => (
            <button key={p.name} type="button" className="mu2-card mu2-point" aria-pressed={i === active} onClick={() => pick(i)}>
              <img className="mu2-icon" src={p.icon} alt="" />
              <span><strong>{p.name}</strong>{p.text}</span>
            </button>
          ))}
        </div>
        <figure className="mu2-card mu2-diagram">
          <div className="mu2-window" style={{ aspectRatio: ratio, '--r': `calc(${ratio})` }}>
            <div className="mu2-zoom" style={{ transformOrigin: focus ? `${focus.x}% ${focus.y}%` : '50% 50%', transform: focus ? 'scale(1.7)' : 'none' }}>
              <img src={image} alt={alt} />
              {points.map((p, i) => (
                <button key={p.name} type="button" style={{ left: `${p.x}%`, top: `${p.y}%`, scale: focus ? '0.6' : '1' }} aria-pressed={i === active} aria-label={p.name} onClick={() => pick(i)}><img src={p.icon} alt="" /></button>
              ))}
            </div>
          </div>
          <figcaption>
            <span>{note}</span>
            {focus && <button type="button" className="btn btn-outline" onClick={() => { setAuto(false); setActive(-1); }}>Show whole picture</button>}
          </figcaption>
        </figure>
      </div>
    </ProductScreen>
  );
}

/** Screen 4: the same band on every page, with the two order buttons. */
export function OrderBand({ brochure }) {
  return (
    <section className="mp-cta">
      <div className="container mp-cta-grid">
        <div>
          <span className="mp-label mp-label--dark">Engineering review</span>
          <h2>Let&apos;s find the right sealing configuration</h2>
          <p>Share your drawing and operating conditions, or ask for our brochure.</p>
          <p className="mp-cta-contact">Contact Mithson: <a href="mailto:sales@mithson.com">sales@mithson.com</a></p>
        </div>
        <div className="mp-cta-actions">
          <Link to={DATA} className="btn btn-white">Send application data →</Link>
          <Link to={brochure} className="btn mp-btn-ghost">Request brochure →</Link>
        </div>
      </div>
    </section>
  );
}

const sentence = (t = '') => (t.match(/^.*?[.!?](\s|$)/)?.[0] ?? t).trim();

/** Turns a page's own content list into the items the viewer shows. Codes are placeholders (MSS-<prefix>-<number>). */
export function buildItems(list, { prefix, image, shorts = [], specs }) {
  return list.map((x, i) => {
    const points = (x.points ?? []).filter((p) => typeof p === 'string');
    return {
      code: `MSS-${prefix}-${String(i + 1).padStart(2, '0')}`,
      name: x.name,
      short: shorts[i] ?? x.short ?? x.name,
      image: image(x),
      line: x.subtitle ?? sentence(x.text),
      points: (points.length ? points : (x.text ?? '').split(/(?<=[.!?])\s+/)).slice(0, 4),
      specs: specs ? specs(x) : [],
    };
  });
}
