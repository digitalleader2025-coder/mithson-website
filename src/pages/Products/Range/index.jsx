// Valve Seals: product viewer, plug sleeve screen, valve seat screen, order band, related products (from App.jsx).
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { valveSeals as page } from '../../../content/productRanges';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/valve.webp';
import SeatScreen from './SeatScreens';
import PlugScreen from './PlugScreens';

const brochure = brochureLink(page.title);
const items = buildItems(page.items, { prefix: 'VS', image: (x) => x.image, specs: (x) => x.specs })
  .map((item, n) => ({ ...item, size: page.items[n].size }));

export default function ValveSealsPage() {
  usePageMeta(page.title, page.subtitle);
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={page.label} title={page.title} banner={banner} items={items} brochure={brochure} />
      <PlugScreen brochure={brochure} />
      <SeatScreen brochure={brochure} />
      <OrderBand brochure={brochure} />
    </div>
  );
}
