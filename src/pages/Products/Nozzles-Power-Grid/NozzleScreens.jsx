// Nozzles - Power Grid, screen 2. Wording supplied by Mithson.
import { Link } from 'react-router-dom';
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import white from './assets/screens/nozzle-ptfe-white.webp';
import grey from './assets/screens/nozzle-grey.webp';
import blue from './assets/screens/nozzle-sky-blue.webp';
import './NozzleScreens.css';

const DATA = '/connect-with-us/application-data';

const NOZZLES = [
  { name: 'Arcing Nozzle', material: 'White, high-purity PTFE', image: white, fill: '#eef1f5', used: 'SF₆ gas circuit breakers in substations.', why: 'High dielectric strength, with a smooth internal flow path for the gas.' },
  { name: 'Arcing Nozzle', material: 'Grey, filled PTFE', image: grey, fill: '#a3aab5', used: 'SF₆ breakers with frequent switching or heavy duty.', why: 'The same geometry, with fillers that improve resistance to repeated arc erosion.' },
  { name: 'Insulating Nozzle', material: 'Sky-blue PTFE', image: blue, fill: '#7cc4f4', used: 'High-voltage breaker and switchgear assemblies.', why: 'The long divergent cone provides a controlled exhaust path for hot gas and maintains insulation.' },
];

function NozzleCard({ nozzle }) {
  return (
    <article className="mu2-card nz-card">
      <div className="nz-pic">
        <img src={nozzle.image} alt={`${nozzle.material} ${nozzle.name.toLowerCase()}`} loading="lazy" />
      </div>
      <div className="nz-text">
        <h3>{nozzle.name}</h3>
        <p className="nz-material"><i style={{ background: nozzle.fill }} />{nozzle.material}</p>
        <h4>Application</h4>
        <p>{nozzle.used}</p>
        <h4>Design characteristics</h4>
        <p>{nozzle.why}</p>
        <div className="nz-actions">
          <Link to={DATA} className="btn btn-primary">Request a Quote</Link>
        </div>
      </div>
    </article>
  );
}

export default function NozzleScreens() {
  return (
    <ProductScreen label="Nozzle types" title="Nozzle Selection for Circuit Breakers" sub="Two PTFE nozzle geometries, manufactured to customer drawings for high-voltage switchgear." tint>
      <div className="nz-cards">
        {NOZZLES.map((n) => <NozzleCard key={n.material} nozzle={n} />)}
      </div>
    </ProductScreen>
  );
}
