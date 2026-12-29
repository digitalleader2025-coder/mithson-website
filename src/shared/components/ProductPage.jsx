import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './ProductPage.css';

/* ----------------------------------------------------------------
   Reusable product page section components
   Used by every product page — data driven via data.js
   ---------------------------------------------------------------- */

/** Breadcrumb navigation */
export function ProductBreadcrumb({ productName }) {
  return (
    <nav className="product-breadcrumb" aria-label="Breadcrumb">
      <ol>
        <li><Link to="/">Home</Link></li>
        <li aria-hidden="true">›</li>
        <li><Link to="/products">Products</Link></li>
        <li aria-hidden="true">›</li>
        <li aria-current="page">{productName}</li>
      </ol>
    </nav>
  );
}

/** Material highlights list */
export function ProductMaterials({ materials }) {
  if (!materials?.length) return null;
  return (
    <div className="product-materials">
      <h3 className="product-section-label">Materials</h3>
      <div className="materials-grid">
        {materials.map((m, i) => (
          <span key={i} className="material-chip">{m}</span>
        ))}
      </div>
    </div>
  );
}

/** Feature highlights */
export function ProductHighlights({ highlights }) {
  if (!highlights?.length) return null;
  return (
    <div className="product-highlights">
      <h3 className="product-section-label">Key Features</h3>
      <ul className="highlights-list">
        {highlights.map((h, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.5 }}
            className="highlight-item"
          >
            <span className="highlight-dot" aria-hidden="true" />
            {h}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

/** Applications list */
export function ProductApplications({ applications }) {
  if (!applications?.length) return null;
  return (
    <div className="product-applications">
      <h3 className="product-section-label">Applications</h3>
      <div className="applications-grid">
        {applications.map((a, i) => (
          <div key={i} className="application-card glass-card">
            <span className="application-icon" aria-hidden="true">⬡</span>
            <span>{a}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Related products carousel */
export function RelatedProducts({ currentSlug, products }) {
  const related = products.filter((p) => p.slug !== currentSlug).slice(0, 4);
  if (!related.length) return null;
  const photo = (p) => p.carouselImage ?? (Array.isArray(p.image) ? p.image[0] : p.image);
  return (
    <section className="related-products section">
      <div className="container">
        <div className="related-head">
          <div>
            <span className="related-label">More from Mithson</span>
            <h2 className="section-title">Related products</h2>
          </div>
        </div>
        <div className="related-grid">
          {related.map((p) => (
            <Link key={p.slug} to={p.path} className="related-card" id={`related-${p.slug}`}>
              <span className="related-card-photo">
                {photo(p) && <img src={photo(p)} alt="" loading="lazy" />}
              </span>
              <span className="related-card-body">
                <span className="related-card-accent" style={{ background: p.accent }} aria-hidden="true" />
                <h3 className="related-card-name">{p.name}</h3>
                <p className="related-card-tagline">{p.tagline}</p>
                <span className="related-card-go">View product <i aria-hidden="true">→</i></span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** CTA Banner */
export function ProductCTA({ productName }) {
  return (
    <section className="product-cta-section">
      <div className="container product-cta-inner">
        <div>
          <h2 className="product-cta-title">Ready to specify {productName}?</h2>
          <p className="product-cta-sub">
            Contact our engineering team for technical consultation, drawings and samples.
          </p>
        </div>
        <div className="product-cta-actions">
          <Link to="/connect-with-us" className="btn btn-primary" id="product-cta-contact">
            Get in Touch
          </Link>
          <a href="mailto:sales@mithson.com" className="btn btn-outline" id="product-cta-email">
            sales@mithson.com
          </a>
        </div>
      </div>
    </section>
  );
}
