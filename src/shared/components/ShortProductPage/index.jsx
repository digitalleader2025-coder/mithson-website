// The top of the short "informative" product page; the screens under it are passed as children.
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import usePageMeta from '../../hooks/usePageMeta';
import './ShortProductPage.css';

const DRAWING = '/connect-with-us/application-data';
const ICONS = {
  lathe: <><rect x="2" y="9" width="6" height="8" rx="1.5" /><rect x="8" y="11" width="10" height="4" rx="1" /><path d="M20 4v7l-3 2" /><path d="M2 21h20" /></>,
  mold: <><rect x="4" y="4" width="16" height="6" rx="1.5" /><rect x="4" y="14" width="16" height="6" rx="1.5" /><path d="M12 10v4" /></>,
  flask: <path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7 15h10" />,
  drawing: <><path d="M5 3h10l4 4v14H5z" /><path d="M8 13h8M8 17h5M14 3v5h5" /></>,
  caliper: <><path d="M5 3v18M19 3v18" /><path d="M5 8h14M9 8v4M15 8v4" /></>,
  layers: <path d="M12 3 3 8l9 5 9-5-9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" />,
};

function Rise({ as = 'div', delay = 0, children, ...rest }) {
  const reduceMotion = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export default function ShortProductPage({ page, image, children }) {
  usePageMeta(page.name, page.lead);

  return (
    <div className="page-wrapper sp-page">
      <section className="sp-hero">
        <div className="container sp-hero-grid">
          <Rise>
            <span className="sp-label">{page.label}</span>
            <h1>{page.name}. <span>{page.accent}</span> {page.rest}</h1>
            <p>{page.lead}</p>
            <div className="sp-actions">
              <Link to={DRAWING} className="btn btn-primary">Send your drawing</Link>
              <Link to="/book-a-meeting" className="btn btn-outline">Book a meeting</Link>
            </div>
          </Rise>
          <Rise delay={0.1} className="sp-hero-photo">
            <img src={image} alt={page.name} />
          </Rise>
        </div>
        {page.facts && (<div className="container">
        <ul className="sp-facts">
          {page.facts.map(([icon, title, text]) => (
            <li key={title}>
              <span className="sp-fact-icon">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[icon]}</svg>
              </span>
              <div><strong>{title}</strong><span>{text}</span></div>
            </li>
          ))}
        </ul>
        </div>)}
      </section>

      {children}
    </div>
  );
}
