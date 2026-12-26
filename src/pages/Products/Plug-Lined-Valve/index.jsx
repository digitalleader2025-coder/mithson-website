// Plug & Lined - Valve page: product viewer, order band, related products (from App.jsx).
// Screens 2 and 3 are paused on purpose; the earlier full page is in git tag before-all-products.
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { products, plHero } from '../../../content/plugLinedValve';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/valve.webp';
import imgSleeve from './assets/Image1.webp';
import imgPlug from './assets/Image2.webp';
import imgLiner from './assets/Image3.webp';
import imgDisc from './assets/viewer/pfa-lined-disc.webp';

const BROCHURE = brochureLink('Plug & Lined - Valve');
const IMAGES = {
  'sleeve': imgSleeve,
  'plug': imgPlug,
  'liner': imgLiner,
  'disc': imgDisc,
};
const items = buildItems(products, {
  prefix: 'PL',
  image: (x) => IMAGES[x.image],
  shorts: ['Sleeve', 'Plug', 'Liner', 'Lined disc'],
});

export default function Page() {
  usePageMeta('Plug & Lined - Valve', plHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={plHero.label} title="Plug & Lined - Valve" banner={banner} items={items} brochure={BROCHURE} />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
