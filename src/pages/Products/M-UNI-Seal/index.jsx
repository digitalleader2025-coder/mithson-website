// M-UNI Seal page: product viewer, profile and spring, materials, then the order band.
// Related products come from App.jsx. The ball valve "where used" screen is in git tag before-muni-profiles.
import { mUniViewer } from '../../../content/mUniViewer';
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import serviceV from './assets/cut/service-v.webp';
import serviceRound from './assets/cut/service-round.webp';
import profileV from './assets/cut/profile-v.webp';
import profileRound from './assets/cut/profile-round.webp';
import springCoil from './assets/cut/spring-coil.webp';
import springVJacket from './assets/cut/spring-v-jacket.webp';
import springHelical from './assets/cut/spring-helical-jacket.webp';
import metalHastelloy from './assets/cut/metal-hastelloy.webp';
import metalInconel from './assets/cut/metal-inconel.webp';
import metalElgiloy from './assets/cut/metal-elgiloy.webp';
import jacketPtfe from './assets/cut/jacket-ptfe.webp';
import jacketFilled from './assets/cut/jacket-filled.webp';
import jacketPeek from './assets/cut/jacket-peek.webp';
import { ProductViewer, ProductScreen, OrderBand } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/m-uni.webp';
import Acc from '../../../shared/components/Acc';
import './MUniScreens.css';

const BROCHURE = brochureLink('M-UNI Seal');
const items = mUniViewer.map((p) => ({ ...p, specs: [['Material', p.material], ['Spring', p.spring]] }));

// screen 2
const profiles = [
  {
    name: 'V-spring profile', service: serviceV, profile: profileV,
    text: 'A V-section metal spring energises the polymer jacket and loads both sealing lips radially against the mating surfaces. System pressure adds to the spring load, so contact stress rises with pressure.',
  },
  {
    name: 'Round-spring profile', service: serviceRound, profile: profileRound,
    text: 'A round-section spring in the jacket groove applies uniform load to both sealing lips. A helical spring provides high unit load for static sealing. A coil spring offers higher deflection and simpler installation.',
  },
];
const springTypes = [
  { name: 'Cantilever (V) spring', image: springVJacket, traits: ['Good dynamic performance', 'Medium to high deflection', 'Medium spring force'], more: 'A V-section metal strip with an elastic deflection range suited to dynamic sealing of valve stems and shafts. It compensates for lip wear and minor groove tolerance variation.' },
  { name: 'Helical spring', image: springHelical, traits: ['Good static performance', 'High spring force', 'Low deflection'], more: 'A helically wound spring with the highest unit load of the three types. Suited to static and slow dynamic sealing. Its low deflection range requires close control of groove dimensions.' },
  { name: 'Wire or coil spring', image: springCoil, traits: ['Good dynamic performance', 'High deflection', 'Low to medium spring force', 'Easier to install'], more: 'A coiled wire spring with high deflection at low unit load. Suited to friction-sensitive dynamic sealing, with the simplest installation of the three types.' },
];

// screen 3
const jackets = [
  { name: 'Virgin PTFE', image: jacketPtfe },
  { name: 'Carbon and graphite filled PTFE', image: jacketFilled },
  { name: 'PEEK', image: jacketPeek },
];
const springMetals = [
  { name: 'Stainless steel', image: springCoil, text: 'SS 301, 302, 304 and 316. General-purpose corrosion resistance.', more: 'Standard energiser material for general service. SS 316 offers improved chloride resistance and is commonly specified for seawater exposure.' },
  { name: 'Elgiloy', image: metalElgiloy, text: 'High strength with strong corrosion resistance.', more: 'A cobalt-chromium-nickel alloy with good spring-load retention and corrosion resistance, for duties beyond the capability of stainless steel.' },
  { name: 'Hastelloy C276', image: metalHastelloy, text: 'For aggressive, corrosive media.', more: 'A nickel-molybdenum-chromium alloy resistant to strong acids and chlorides, specified for severe chemical and sour service.' },
  { name: 'Inconel', image: metalInconel, text: 'Mechanical strength and corrosion resistance at elevated temperature.', more: 'A nickel-chromium alloy that retains mechanical strength and resists oxidation in high-temperature service.' },
];

export default function MUniSealPage() {
  usePageMeta('M-UNI Spring-Energised PTFE Seals', 'M-UNI spring-energised PTFE seals for wellhead and Christmas tree valves: stem packing and face seals, made to your drawing. Request a quote.');
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker="Spring-energised polymer seals" title="M-UNI Seals" banner={banner} items={items} brochure={BROCHURE} />

      <ProductScreen label="Seal design" title="Jacket Profile and Spring Energiser" sub="The spring energiser provides initial lip contact load at low pressure. System pressure then increases the contact stress at the sealing interface.">
        <div className="mp2">
          <div className="mp2-cards">
            {profiles.map((p) => (
              <article key={p.name} className="mu2-card mp2-card">
                <img className="mp2-service" src={p.service} alt={`${p.name} fitted in its groove, with spring force and system pressure`} loading="lazy" />
                <div className="mp2-head"><img src={p.profile} alt="" loading="lazy" /><h3>{p.name}</h3></div>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
          <div>
            <h3>Spring energiser types</h3>
            <Acc cls="mp2-types" rows={springTypes} />
          </div>
        </div>
      </ProductScreen>

      <ProductScreen tint label="Materials" title="Jacket and Spring Materials">
        <div className="mp3">
          <h3>Jacket (lip seal) materials</h3>
          <ul className="mp3-jackets">
            {jackets.map((m) => (
              <li key={m.name} className="mu2-card"><img src={m.image} alt="" loading="lazy" /><strong>{m.name}</strong></li>
            ))}
          </ul>
          <h3>Spring materials</h3>
          <ul className="mp3-metals">
            {springMetals.map((m) => (
              <li key={m.name} className="mu2-card">
                <img src={m.image} alt="" loading="lazy" />
                <strong>{m.name}</strong>
                <p><b>{m.text}</b> {m.more}</p>
              </li>
            ))}
          </ul>
        </div>
      </ProductScreen>

      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
