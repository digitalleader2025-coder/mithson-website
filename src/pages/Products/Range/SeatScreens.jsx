// Valve Seals, screen 3: valve seats. Wording supplied by Mithson.
import { Link } from 'react-router-dom';
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import Acc from '../../../shared/components/Acc';
import tightSeal from './assets/seats/tight-seal.webp';
import ptfe from './assets/seats/cut-ptfe.webp';
import carbon from './assets/seats/cut-carbon.webp';
import peek from './assets/seats/cut-peek.webp';
import devlon from './assets/seats/cut-devlon.webp';
import './SeatScreens.css';

const DATA = '/connect-with-us/application-data';

const GAINS = [
  ['Leakage control', 'seals the interface between the ball and the valve body.'],
  ['Wear protection', 'prevents metal-to-metal contact between ball and body.'],
  ['Low operating torque', 'a low-friction sealing face reduces resistance to rotation.'],
];

const MATERIALS = [
  { name: 'PTFE', image: ptfe, traits: ['Service: low torque and corrosive media'], more: 'Very low coefficient of friction and broad chemical resistance.' },
  { name: 'Carbon Graphite Filled PTFE', image: carbon, traits: ['Service: high-cycle valves'], more: 'Higher wear resistance than virgin PTFE.' },
  { name: 'PEEK', image: peek, traits: ['Service: high mechanical load'], more: 'High strength, stiffness and wear resistance.' },
  { name: 'Devlon', image: devlon, traits: ['Service: oil and gas valves'], more: 'An engineering thermoplastic with good dimensional stability under load.' },
];

export function Strip({ title, text, brochure }) {
  return (
    <div className="vs-strip">
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <Link to={DATA} className="btn btn-primary">Enquire Now</Link>
      <Link to={brochure} className="btn btn-outline">Request Brochure</Link>
    </div>
  );
}

export default function SeatScreen({ brochure }) {
  return (
    <ProductScreen label="Valve seats: types and materials" title="Valve Seat Geometry and Material Selection" sub="A contoured seat matches the spherical surface of a ball valve. A flat-faced seat seals against the gate of a gate valve.">
      <div className="vs-grid">
        <div className="mu2-card vs-tight">
          <img src={tightSeal} alt="The seat between the valve body and the closed ball, holding the fluid back with no leak" loading="lazy" />
          <h3>Sealing at the Ball-to-Seat Interface</h3>
          <p>The seat is located between the valve body and the ball. In the closed position it applies uniform contact pressure to the ball and isolates the process media.</p>
          <ul>{GAINS.map(([term, text]) => <li key={term}><strong>{term}:</strong> {text}</li>)}</ul>
          <p className="vs-fit">Precision-machined to the valve design.</p>
        </div>
        <Acc cls="vs-mats" rows={MATERIALS} />
      </div>
      <Strip title="Seat Selection Support" text="Submit the valve type, process media and cycling frequency, with a drawing or photo where available." brochure={brochure} />
    </ProductScreen>
  );
}
