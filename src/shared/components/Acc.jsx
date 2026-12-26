import { useState } from 'react';
import './Acc.css';

// One row open at a time. Opens on hover, and on tap or keyboard for phones.
export default function Acc({ rows, cls }) {
  const [open, setOpen] = useState(0);
  return (
    <ul className={cls}>
      {rows.map((r, i) => (
        <li key={r.name} className={`mu2-card acc${open === i ? ' is-open' : ''}`} onMouseEnter={() => setOpen(i)}>
          <button type="button" className="acc-head" aria-expanded={open === i} onClick={() => setOpen(i)}>
            <img src={r.image} alt="" loading="lazy" />
            <span className="acc-title"><strong>{r.name}</strong>{r.traits ? <span className="acc-tags">{r.traits.map((t) => <i key={t}>{t}</i>)}</span> : <em>{r.text}</em>}</span>
            <svg className="acc-arrow" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <div className="acc-body"><p>{r.more}</p></div>
        </li>
      ))}
    </ul>
  );
}
