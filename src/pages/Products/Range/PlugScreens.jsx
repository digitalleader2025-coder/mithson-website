// Valve Seals, screen 2: the plug sleeve.
import { ProductScreen } from '../../../shared/components/ProductShowcase';
import Acc from '../../../shared/components/Acc';
import { Strip } from './SeatScreens';
import cutaway from './assets/sleeve/valve-cutaway.webp';
import ptfe from './assets/sleeve/sleeve-ptfe.webp';
import carbon from './assets/sleeve/sleeve-carbon.webp';
import glass from './assets/sleeve/sleeve-glass.webp';
import './PlugScreens.css';

const MATERIALS = [
  { name: 'Virgin PTFE', image: ptfe, text: 'Lowest coefficient of friction. For aggressive media and low operating torque.' },
  { name: 'Carbon Graphite Filled PTFE', image: carbon, text: 'Improved wear resistance for frequent cycling.' },
  { name: 'Glass Filled PTFE', image: glass, text: 'Higher load capacity and dimensional stability.' },
];

export default function PlugScreen({ brochure }) {
  return (
    <ProductScreen label="Plug sleeve: fit and material" title="PTFE Sleeves for Plug Valves" sub="The sleeve is installed between the metal plug and the valve body and prevents metal-to-metal contact." tint>
      <div className="ps-fit">
        <div className="mu2-card ps-shape">
          <img src={cutaway} alt="Cut-away plug valve: the white PTFE sleeve sits around the metal plug, inside the valve body" width="1232" height="980" loading="lazy" />
          <div>
            <h3>Function of the Plug Sleeve</h3>
            <p>The plug sleeve is a PTFE component that surrounds the metal plug. It is retained in the valve body while the plug rotates within it. The sleeve provides a full circumferential sealing surface to help prevent leakage, and its low coefficient of friction reduces operating torque.</p>
          </div>
        </div>
        <div>
          <h3 className="ps-mat-title">Sleeve Material Options</h3>
          <Acc cls="ps-mats" rows={MATERIALS} />
        </div>
      </div>
      <Strip title="Sleeve Replacement" text="Seat leakage in the closed position or increased operating torque indicates sleeve wear. Submit the valve make and model, process media, and a drawing or photo of the sleeve." brochure={brochure} />
    </ProductScreen>
  );
}
