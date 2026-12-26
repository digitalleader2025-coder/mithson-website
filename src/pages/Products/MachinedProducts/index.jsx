import ShortProductPage from '../../../shared/components/ShortProductPage';
import ProductScreens from '../../../shared/components/ProductScreens';
import { customManufacturing } from '../../../content/customManufacturing';
import { machinedProducts } from '../../../content/machinedProducts';

export default function MachinedProductsPage() {
  return (
    <ShortProductPage page={machinedProducts} image={customManufacturing['machined-products'].image}>
      <ProductScreens page={machinedProducts} />
    </ShortProductPage>
  );
}
