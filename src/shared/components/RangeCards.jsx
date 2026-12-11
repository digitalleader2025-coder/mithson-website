import ScrollReveal from './ScrollReveal';
import './RangeCards.css';

export default function RangeCards({ items }) {
  return (
    <ul className="range-grid">
      {items.map((item, i) => (
        <li key={item.label}>
          <ScrollReveal delay={(i % 3) * 0.07}>
            <article className="range-card">
              <div className="range-photo"><img src={item.image} alt={item.label} loading="lazy" /></div>
              <div className="range-body">
                <h3>{item.label}</h3>
                <p>{item.desc}</p>
                <dl>
                  {item.materials && <><dt>Material</dt><dd>{item.materials}</dd></>}
                  {item.application && <><dt>Application</dt><dd>{item.application}</dd></>}
                </dl>
              </div>
            </article>
          </ScrollReveal>
        </li>
      ))}
    </ul>
  );
}
