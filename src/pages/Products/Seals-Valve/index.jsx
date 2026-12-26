// Seals - Valve page: product viewer, order band, related products (from App.jsx).
// Screens 2 and 3 are paused on purpose; the earlier full page is in git tag before-all-products.
import usePageMeta from '../../../shared/hooks/usePageMeta';
import { brochureLink } from '../../../content/brochureRequest';
import { catalogue, svHero } from '../../../content/sealsValve';
import { ProductViewer, OrderBand, buildItems } from '../../../shared/components/ProductShowcase';
import banner from '../../../shared/components/ProductShowcase/banners/valve.webp';
import imgSpring from './assets/Spring Energized Seals.webp';
import imgORing from './assets/Elastomer O-Ring.webp';
import imgStem from './assets/Stem packing API 6A.webp';
import imgChevron from './assets/PTFE Chevron Packing.webp';
import imgCgChevron from './assets/PTFE Carbon Graphite Chevron Packing.webp';
import imgCgSeat from './assets/PTFE Carbon Graphite Seat.webp';
import imgCavity from './assets/PTFE Cavity Seat.webp';
import imgPtfeSeat from './assets/PTFE Seat.webp';
import imgPeekRing from './assets/Peek Seat Ring.webp';
import imgPeekInsert from './assets/Peek Insert Metal Seat.webp';
import imgDevlonRing from './assets/Devlon Seat Ring.webp';
import imgDevlonInsert from './assets/Devlon Insert Metal Seat.webp';

const BROCHURE = brochureLink('Seals - Valve');
const IMAGES = {
  'Spring Energized Seals': imgSpring,
  'Elastomer O-Ring': imgORing,
  'Stem packing API 6A': imgStem,
  'PTFE Chevron Packing': imgChevron,
  'PTFE Carbon Graphite Chevron Packing': imgCgChevron,
  'PTFE Carbon Graphite Seat': imgCgSeat,
  'PTFE Cavity Seat': imgCavity,
  'PTFE Seat': imgPtfeSeat,
  'Peek Seat Ring': imgPeekRing,
  'Peek Insert Metal Seat': imgPeekInsert,
  'Devlon Seat Ring': imgDevlonRing,
  'Devlon Insert Metal Seat': imgDevlonInsert,
};
const items = buildItems(catalogue, {
  prefix: 'SV',
  image: (x) => IMAGES[x.image],
  shorts: ['Spring seal', 'O-ring', 'Stem packing', 'Chevron', 'CG chevron', 'CG seat', 'Cavity seat', 'PTFE seat', 'PEEK ring', 'PEEK insert', 'Devlon ring', 'Devlon insert'],
  specs: x=>[['Type',x.family]],
});

export default function Page() {
  usePageMeta('Seals - Valve', svHero.lead.slice(0, 155));
  return (
    <div className="page-wrapper mp-page mu-page mu2">
      <ProductViewer kicker={svHero.label} title="Seals - Valve" banner={banner} items={items} brochure={BROCHURE} />
      <OrderBand brochure={BROCHURE} />
    </div>
  );
}
