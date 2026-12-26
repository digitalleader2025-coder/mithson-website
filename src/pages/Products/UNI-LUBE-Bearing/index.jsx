// UNI-LUBE Bearing page: product viewer, the five bearing types, order band, related products (from App.jsx).
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { families, ulHero } from '../../../content/uniLubeBearing';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/uni-lube.webp';
import imgMf from './assets/MSS-MF Self Lube - 1.webp';
import imgMp from './assets/MSS-MP Pre Lube - 1.webp';
import imgBim from './assets/MSS-BIM BI-Metal.webp';
import imgMb from './assets/MSS-MB Solid Bush.webp';
import imgMithlon from './assets/MSS-Mithlon.webp';
import BearingRange from './BearingRange';

const BROCHURE = brochureLink('UNI-LUBE Bearing');
const IMAGES = {
  'mf': imgMf,
  'mp': imgMp,
  'bim': imgBim,
  'mb': imgMb,
  'mithlon': imgMithlon,
};
const items = buildItems(families, {
  prefix: 'UL',
  image: (x) => IMAGES[x.photo],
  shorts: ['Self lube', 'Pre lube', 'Bi-metal', 'Solid bush', 'Mithlon'],
  specs: x=>[['Lubrication',x.lube]],
});

export default function Page() {
  usePageMeta('UNI-LUBE Bearing', ulHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={ulHero.label} title="UNI-LUBE Bearing" banner={banner} items={items} brochure={BROCHURE} />
      <BearingRange families={families} images={IMAGES} />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
