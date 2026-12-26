// Seals - Hydraulic page: product viewer, two screens of its own, order band, related products (from App.jsx).
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { families, shHero } from '../../../content/sealsHydraulic';
import { downholeItems } from '../../../content/oilGasProducts';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/hydraulic.webp';
import HydraulicScreens from './HydraulicScreens';
import imgPiston from './assets/Piston Seals.webp';
import imgRod from './assets/Rod Seals.webp';
import imgWiper from './assets/Wiper Seals.webp';
import imgWear from './assets/profiles/wear-ring.webp';

const BROCHURE = brochureLink('Seals - Hydraulic');
// the back-up ring is the fifth choice (it used to have a page of its own)
const ring = downholeItems.find((x) => x.label === 'PEEK Back-up Ring');
const backup = {
  name: 'Back-up Ring', photo: 'backup', job: 'Prevents extrusion of the primary seal', uses: ring.application,
  subtitle: 'Anti-extrusion support for the primary seal under high pressure',
  points: ['Works with a primary seal such as an O-ring', 'Closes the extrusion gap', 'Uncut, scarf-cut and spiral-cut', 'Supporting element, not a primary seal'],
};
const IMAGES = {
  'backup': ring.image,
  'piston': imgPiston,
  'rod': imgRod,
  'wiper': imgWiper,
  'wear': imgWear,
};
const items = buildItems([...families, backup], {
  prefix: 'SH',
  image: (x) => IMAGES[x.photo],
  shorts: ['Piston', 'Rod', 'Wiper', 'Wear ring', 'Back-up ring'],
  specs: x=>[['Function',x.job]],
});
items[3].size = 'min(100%, 440px)'; // the wear ring picture is wide and looked too big

export default function Page() {
  usePageMeta('Seals - Hydraulic', shHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={shHero.label} title="Seals - Hydraulic" banner={banner} items={items} brochure={BROCHURE} />
      <HydraulicScreens brochure={BROCHURE} />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
