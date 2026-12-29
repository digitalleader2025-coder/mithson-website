// Diaphragm - AODD, screen 2 (Mithson parts in the pump) and screen 3 (the three parts).
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import pump from './assets/viewer/aodd-pump.webp';
import diaphragm from './assets/viewer/diaphragm.webp';
import shaft from './assets/viewer/pilot-shaft.webp';
import ball from './assets/viewer/check-ball.webp';
import './AoddScreens.css';

const PARTS = [
  {
    name: 'Diaphragm', image: diaphragm,
    text: 'A flexible membrane that reciprocates to displace the fluid and separates the air chamber from the liquid chamber. It is subject to cyclic flexing, so the material must be compatible with the pumped media.',
    label: 'Material options', keys: ['PTFE', 'PTFE with backing', 'EPDM', 'NBR'],
  },
  {
    name: 'Pilot Shaft', image: shaft,
    text: 'A precision shaft that connects the two diaphragms and transfers reciprocating motion between them. Dimensions, sealing and surface finish must match the pump design.',
    label: 'Matched to the pump', keys: ['Diameter', 'Length', 'Thread', 'Surface finish'],
  },
  {
    name: 'Check Ball', image: ball,
    text: 'A one-way valve element that lifts to admit flow and reseats to prevent backflow. Sphericity and surface finish determine the sealing contact at the valve seat.',
    label: 'Matched to the pump', keys: ['PTFE', 'Ball diameter', 'Density', 'Valve seat'],
  },
];

export default function AoddScreens() {
  return (
    <>
      <ProductScreen label="How it works" title="Mithson Components in an AODD Pump">
        <div className="mu2-card ao-how">
          <img src={pump} alt="Cutaway of a blue air-operated double diaphragm pump showing the diaphragm, shaft and check balls" width="896" height="1337" loading="lazy" />
          <div className="ao-text">
            <p>
              Compressed air drives two <strong>Mithson AODD diaphragms</strong>, which displace the process fluid and isolate it from the air side.
              The <strong>Mithson pilot shaft</strong> connects both diaphragms, so one chamber discharges while the other draws fluid in.
              {' '}<strong>Mithson PTFE check balls</strong> lift to admit flow and reseat to prevent backflow.
            </p>
            <p className="ao-more">
              On the discharge side, chamber volume decreases and fluid leaves through the upper check valve.
              On the suction side, chamber volume increases and pressure falls, so fluid enters through the lower check valve.
              The air supply then changes over and the two chambers exchange functions.
            </p>
            <p className="ao-more">
              Diaphragm flexibility, shaft dimensional accuracy and ball seating influence suction performance, flow consistency and internal leakage.
              Material selection is based on the chemical compatibility, abrasiveness and temperature of the pumped media.
            </p>
          </div>
        </div>
      </ProductScreen>

      <ProductScreen label="Pump components" title="Diaphragm, Pilot Shaft and Check Ball" sub="Each component is matched to the pump model and the process media." tint>
        <div className="ao-parts">
          {PARTS.map((p) => (
            <article key={p.name} className="mu2-card ao-part">
              <img src={p.image} alt={p.name} loading="lazy" />
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <div>
                <strong>{p.label}</strong>
                <ul>{p.keys.map((k) => <li key={k}>{k}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <p className="ao-note">Some pumps also use a separate pilot shaft in the air valve. Specify the required shaft in the enquiry.</p>
      </ProductScreen>
    </>
  );
}
