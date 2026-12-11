import OilGasSealTemplate from '../../OilGasSeal/OilGasSealTemplate';
import RangeCards from '../../../shared/components/RangeCards';
import { api6dGroups } from '../../../content/productRanges';
import imgLipSeal from '../Seals-Valve/assets/Spring Energized Seals.webp';
import './API6DSeals.css';

export default function API6DBallValveSealsPage() {
  return (
    <OilGasSealTemplate
      title="API 6D Ball Valve Seals"
      label="Products"
      subtitle="Sealing parts for pipeline ball valves, led by the spring-energised lip seal."
      pageId="api6d-seals"
      backLink={{ to: '/products', text: 'All Products' }}
    >
      <div className="a6d-intro">
        <div>
          <h2 className="section-title">The lip seal comes first</h2>
          <p>API 6D is the American Petroleum Institute standard for pipeline valves, including ball valves. A ball valve stops the flow with a ball that turns a quarter turn, and its seals keep the fluid in around the ball, the stem and the body joint.</p>
          <p>The spring-energised lip seal is the key seal here: a polymer jacket with a metal spring inside. The spring keeps the lips pressed against the surface, even when the pressure is low.</p>
        </div>
        <figure>
          <img src={imgLipSeal} alt="Spring-energised lip seals" />
        </figure>
      </div>

      <nav className="a6d-jump" aria-label="Product categories">
        {api6dGroups.map((group) => <a key={group.id} href={`#${group.id}`} className="btn btn-ghost btn--sm">{group.title}</a>)}
      </nav>

      {api6dGroups.map((group) => (
        <section key={group.id} id={group.id} className="a6d-group">
          <h2 className="section-title">{group.title}</h2>
          <p className="section-subtitle">{group.intro}</p>
          <RangeCards items={group.items} />
        </section>
      ))}
    </OilGasSealTemplate>
  );
}
