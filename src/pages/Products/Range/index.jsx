import OilGasSealTemplate from '../../OilGasSeal/OilGasSealTemplate';
import RangeCards from '../../../shared/components/RangeCards';
import { productRanges } from '../../../content/productRanges';

export default function ProductRangePage({ slug }) {
  const range = productRanges[slug];
  return (
    <OilGasSealTemplate title={range.title} label={range.label} subtitle={range.subtitle} pageId={slug} backLink={range.back}>
      <RangeCards items={range.items} />
    </OilGasSealTemplate>
  );
}
