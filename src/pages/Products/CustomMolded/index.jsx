import ShortProductPage from '../../../shared/components/ShortProductPage';
import ProductScreens from '../../../shared/components/ProductScreens';
import { customManufacturing } from '../../../content/customManufacturing';
import { customMolded } from '../../../content/customMolded';

export default function CustomMoldedPage() {
  return (
    <ShortProductPage page={customMolded} image={customManufacturing['custom-molded-products'].image}>
      <ProductScreens page={customMolded} />
    </ShortProductPage>
  );
}
