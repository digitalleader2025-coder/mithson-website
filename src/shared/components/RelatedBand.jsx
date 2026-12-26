// The same "Related products" cards at the end of every product page. App.jsx shows it, so pages don't add their own.
import { useLocation } from 'react-router-dom';
import { RelatedProducts } from './ProductPage';
import { menuProducts } from '../../content/menuProducts';

// The four closest products for each page, by service and by how the part works
const RELATED = {
  'm-uni-seal': ['valve-seals', 'encapsulated-o-ring', 'seals-hydraulic', 'mith-plate'],
  'valve-seals': ['m-uni-seal', 'encapsulated-o-ring', 'mith-plate', 'seals-hydraulic'],
  'encapsulated-o-ring': ['m-uni-seal', 'valve-seals', 'seals-hydraulic', 'diaphragm-aodd'],
  'seals-hydraulic': ['encapsulated-o-ring', 'm-uni-seal', 'uni-lube-bearing', 'washers-transmission'],
  'mith-plate': ['m-uni-seal', 'valve-seals', 'uni-lube-bearing', 'encapsulated-o-ring'],
  'diaphragm-aodd': ['encapsulated-o-ring', 'valve-seals', 'uni-lube-bearing', 'm-uni-seal'],
  'uni-lube-bearing': ['washers-transmission', 'seals-hydraulic', 'mith-plate', 'diaphragm-aodd'],
  'washers-transmission': ['uni-lube-bearing', 'seals-hydraulic', 'encapsulated-o-ring', 'mith-plate'],
  'nozzles-power-grid': ['encapsulated-o-ring', 'valve-seals', 'm-uni-seal', 'uni-lube-bearing'],
  'custom-manufacturing': ['valve-seals', 'nozzles-power-grid', 'diaphragm-aodd', 'washers-transmission'],
};
// older pages that are not in the menu
RELATED['seals-valve'] = RELATED['plug-lined-valve'] = ['valve-seals', 'm-uni-seal', 'encapsulated-o-ring', 'mith-plate'];

export default function RelatedBand() {
  const { pathname } = useLocation();
  const slug = pathname.startsWith('/products/') && pathname.split('/')[2];
  if (!RELATED[slug]) return null;
  const products = RELATED[slug].map((key) => menuProducts.find((p) => p.slug === key));
  return <RelatedProducts currentSlug={slug} products={products} />;
}
