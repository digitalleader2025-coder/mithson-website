// Screens 2 to 5 of the short product pages: parts, materials, steps, industries. All copy comes from `page`.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import './ProductScreens.css';

const DRAWING = '/connect-with-us/application-data';

// Steps through `count` items by itself; holds while the pointer or keyboard focus is on the screen.
function useAuto(count, ms) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const still = useReducedMotion();
  useEffect(() => {
    if (held || still) return undefined;
    const timer = setTimeout(() => setActive((active + 1) % count), ms);
    return () => clearTimeout(timer);
  }, [active, held, still, count, ms]);
  const hold = {
    onMouseEnter: () => setHeld(true),
    onMouseLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };
  return [active, setActive, hold];
}

function Screen({ label, title, sub, tint, children, ...rest }) {
  return (
    <section className={`cm-screen${tint ? ' cm-tint' : ''}`} {...rest}>
      <div className="container">
        <p className="cm-k">{label}</p>
        <h2>{title}</h2>
        <p className="cm-sub">{sub}</p>
        {children}
      </div>
    </section>
  );
}

function Products({ page }) {
  const [active, setActive, hold] = useAuto(page.parts.length, 6000);
  const part = page.parts[active];
  return (
    <Screen label="Product range" title={page.partsTitle} sub={page.partsSub} {...hold}>
      <div className="cm-show">
        <div className="cm-names">
          {page.parts.map((p, i) => (
            <button type="button" key={p.name} className={`cm-card${i === active ? ' on' : ''}`} aria-pressed={i === active} onClick={() => setActive(i)}>{p.name}</button>
          ))}
        </div>
        <div className="cm-card cm-stage" key={part.name}>
          <img src={part.image} alt={part.name} />
          <div className="cm-in">
            <h3>{part.name}</h3>
            <p>{part.line}</p>
            <dl className="cm-spec">
              {[['Examples', part.examples], ['Common materials', part.materials], ['Where used', part.used], [page.howLabel, part.how]].map(([term, text]) => (
                <div key={term}><dt className="cm-k">{term}</dt><dd>{text}</dd></div>
              ))}
            </dl>
            <div className="cm-links">
              {part.links.length
                ? part.links.map(([label, to]) => <Link key={to} to={to}>View {label} →</Link>)
                : <Link to={DRAWING}>Ask about these parts →</Link>}
            </div>
          </div>
        </div>
      </div>
    </Screen>
  );
}

function Materials({ page }) {
  const [active, setActive, hold] = useAuto(page.materials.length, 3600);
  const material = page.materials[active];
  return (
    <Screen tint label="Materials" title="Material Selection Guide" sub={page.materialsSub} {...hold}>
      <div className="cm-chips" style={{ '--n': page.materials.length }}>
        {page.materials.map((m, i) => (
          <button type="button" key={m.short} className={`cm-card${i === active ? ' on' : ''}`} aria-pressed={i === active} onClick={() => setActive(i)}>{m.short}<small>{m.name}</small></button>
        ))}
      </div>
      <div className="cm-three" key={material.short}>
        {[['Key properties', material.good], ['Limitations', material.limit], ['Typical applications', material.uses]].map(([term, text]) => (
          <div key={term} className="cm-card cm-in"><span className="cm-k">{term}</span>{text}</div>
        ))}
      </div>
      <div className="cm-card cm-table">
        <table>
          <thead>
            <tr><th scope="col">Material</th>{page.conditions.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {page.materials.map((m, i) => (
              <tr key={m.short} className={i === active ? 'on' : undefined}>
                <th scope="row">{m.short}</th>
                {m.suits.map((yes, n) => (
                  <td key={page.conditions[n]}>{yes ? <i role="img" aria-label="Suitable" /> : '–'}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="cm-note">A starting guide. The final grade is confirmed against your media, temperature and pressure.</p>
    </Screen>
  );
}

export function Steps({ page }) {
  return (
    <Screen label="Customization" title="From Your Drawing to a Finished Part" sub="Six steps, with what we do and what you send, confirm or receive at each one.">
      <ol className="cm-six">
        {page.steps.map(([title, text, label, yours, icon], i) => (
          <li key={title} className="cm-card" style={{ '--i': i }}>
            <header>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path pathLength="100" d={icon} /></svg>
              <h3><span className="cm-k">Step {i + 1}</span>{title}</h3>
            </header>
            <p>{text}</p>
            <p className="cm-yours"><b>{label}:</b> {yours}</p>
          </li>
        ))}
      </ol>
    </Screen>
  );
}

function Industries({ page }) {
  return (
    <Screen tint label="Industries served" title="Industries and Contact" sub="Choose your industry to see how we serve it.">
      <div className="cm-tiles">
        {page.industries.map((ind) => (
          <Link key={ind.to} to={ind.to} className="cm-card cm-tile">
            <img src={ind.image} alt="" loading="lazy" />
            <span><b>{ind.name}</b>{ind.parts}</span>
          </Link>
        ))}
        <div className="cm-card cm-drawing">
          <h3>Have a drawing?</h3>
          <Link to={DRAWING} className="btn btn-primary">Send your drawing</Link>
          <Link to="/book-a-meeting" className="btn btn-outline">Book a meeting</Link>
        </div>
      </div>
    </Screen>
  );
}

export default function ProductScreens({ page }) {
  return (
    <>
      <Products page={page} />
      <Materials page={page} />
      <Steps page={page} />
      <Industries page={page} />
    </>
  );
}
