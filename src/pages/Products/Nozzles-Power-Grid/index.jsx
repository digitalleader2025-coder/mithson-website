// Nozzles - Power Grid page: product viewer, nozzle types, order band, related products (from App.jsx).
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { nozzles, nzHero } from '../../../content/nozzlesPowerGrid';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/power-grid.webp';
import imgNozzle1 from './assets/screens/nozzle-ptfe-white.webp';
import imgNozzle2 from './assets/screens/nozzle-sky-blue.webp';
import NozzleScreens from './NozzleScreens';

const BROCHURE = brochureLink('Nozzles - Power Grid');
const IMAGES = {
  'nozzle1': imgNozzle1,
  'nozzle2': imgNozzle2,
};
const items = buildItems(nozzles, {
  prefix: 'NP',
  image: (x) => IMAGES[x.photo],
  shorts: ['Arcing', 'Insulating'],
  specs: x=>[['Function',x.job]],
// the nozzles are tall and narrow, so their width sets a sensible height
}).map((item) => ({ ...item, size: 'min(60%, clamp(120px, 23svh, 200px))' }));

export default function Page() {
  usePageMeta('Nozzles - Power Grid', nzHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={nzHero.label} title="Nozzles - Power Grid" banner={banner} items={items} brochure={BROCHURE} />
      <NozzleScreens />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
