// Washers - Transmission page: product viewer, both washers on one screen, order band, related products (from App.jsx).
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { products, wtHero } from '../../../content/washersTransmission';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/transmission.webp';
import imgThrust from './assets/PEEK-Thrust Washer.webp';
import imgSplit from './assets/PEEK-Split Lock Washer.webp';
import WasherRange from './WasherRange';

const BROCHURE = brochureLink('Washers - Transmission');
const IMAGES = {
  'thrust': imgThrust,
  'split': imgSplit,
};
const items = buildItems(products, {
  prefix: 'WT',
  image: (x) => IMAGES[x.photo],
  shorts: ['Thrust', 'Split-lock'],
  specs: x=>[['Function',x.job]],
});

export default function Page() {
  usePageMeta('Washers - Transmission', wtHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={wtHero.label} title="Washers - Transmission" banner={banner} items={items} brochure={BROCHURE} />
      <WasherRange />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
