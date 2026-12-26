// Diaphragm - AODD page: product viewer, how it works, the three parts, order band, related products (from App.jsx).
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { components, aoddHero } from '../../../content/diaphragmAodd';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/aodd.webp';
import imgDiaphragm from './assets/viewer/diaphragm.webp';
import imgShaft from './assets/viewer/pilot-shaft.webp';
import imgBall from './assets/viewer/check-ball.webp';
import AoddScreens from './AoddScreens';

const BROCHURE = brochureLink('Diaphragm - AODD');
const IMAGES = {
  'diaphragm': imgDiaphragm,
  'shaft': imgShaft,
  'ball': imgBall,
};
// widest each big picture is drawn on screen 1
const SIZES = ['min(100%, 460px)', 'min(100%, 520px)', 'min(100%, 300px)'];
const items = buildItems(components, {
  prefix: 'AO',
  image: (x) => IMAGES[x.photo],
  shorts: ['Diaphragm', 'Pilot shaft', 'Check ball'],
  specs: x=>[['Function',x.job]],
}).map((item, i) => ({ ...item, size: SIZES[i] }));

export default function Page() {
  usePageMeta('Diaphragm - AODD', aoddHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={aoddHero.label} title="Diaphragm - AODD" banner={banner} items={items} brochure={BROCHURE} />
      <AoddScreens />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
