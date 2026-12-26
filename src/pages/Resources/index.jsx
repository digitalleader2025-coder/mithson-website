import { useMemo, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import usePageMeta from '../../shared/hooks/usePageMeta';
import {
  documentProducts,
  documents,
  glossary,
  resourceTabs,
} from '../../content/resources';
import { PageActions, PageHero } from '../Capabilities/CapabilityPage';
import '../Capabilities/Capabilities.css';

const unique = (items, key) => ['All', ...new Set(items.map((item) => item[key]))];

function DocumentCenter() {
  const [type, setType] = useState('All');
  const [product, setProduct] = useState('All products');
  const [industry, setIndustry] = useState('All');

  const rows = useMemo(() => documents.filter((doc) =>
    (type === 'All' || doc.type === type)
    && (product === 'All products' || doc.product === product || doc.product === 'All products')
    && (industry === 'All' || doc.industry === industry)), [type, product, industry]);

  return (
    <>
      <div className="capability-tools">
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            {unique(documents, 'type').map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Product
          <select value={product} onChange={(e) => setProduct(e.target.value)}>
            {documentProducts.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <label>
          Industry
          <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
            {unique(documents, 'industry').map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
      </div>
      <div className="capability-grid" aria-live="polite">
        {rows.map((doc) => (
          <Link key={doc.title} to={doc.href} className="capability-card">
            <h3>{doc.title}</h3>
            <p>{doc.type} · {doc.industry}</p>
            <span className="capability-more">Request →</span>
          </Link>
        ))}
      </div>
      {!rows.length && <p className="capability-empty">No documents match these filters.</p>}
    </>
  );
}

const VIEWS = {
  documents: {
    title: 'Document Center',
    intro: 'Request product information, certificates and quality records from Mithson.',
    render: () => <DocumentCenter />,
  },
  glossary: {
    title: 'Glossary',
    intro: 'Definitions of common sealing and polymer engineering terms.',
    render: () => (
      <dl className="glossary-list">
        {glossary.map(({ term, meaning }) => <div key={term}><dt>{term}</dt><dd>{meaning}</dd></div>)}
      </dl>
    ),
  },
};

export default function ResourcesPage({ view = 'documents' }) {
  const page = VIEWS[view];
  usePageMeta(page.title, page.intro);

  return (
    <div className="page-wrapper">
      <PageHero label="Resources" title={page.title} intro={page.intro} photo="resources" />
      <section className="section">
        <div className="container">
          <nav className="resource-tabs" aria-label="Resources">
            {resourceTabs.map(({ label, path }) => <NavLink key={path} to={path} end>{label}</NavLink>)}
          </nav>
          <div className="capability-heading">{page.render()}</div>
          <PageActions />
        </div>
      </section>
    </div>
  );
}
