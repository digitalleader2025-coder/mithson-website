// One Custom Manufacturing page for both molded and machined parts (December 2026).
// No sizes, tolerances, temperatures, lead times or minimum quantities: Mithson has not supplied them.
import hero from '../assets/api6a/Stem Packing Set.webp';
import waysImage from '../pages/Products/CustomManufacturingHub/assets/molded-and-machined-parts.webp';
import input from '../pages/Capabilities/Redesign/assets/step-design.webp';
import material from '../pages/Capabilities/Redesign/assets/step-material.webp';
import review from '../pages/Products/CustomManufacturingHub/assets/step-review.webp';
import sample from '../pages/Products/CustomManufacturingHub/assets/step-sample.webp';
import production from '../pages/Products/CustomManufacturingHub/assets/step-production.webp';
import inspect from '../pages/Capabilities/Redesign/assets/step-test.webp';

export const customManufacturingHub = {
  label: 'Products',
  name: 'Custom Manufacturing',
  accent: 'Molded or machined,',
  rest: 'manufactured to drawing.',
  lead: 'Where standard components do not meet the requirement, Mithson manufactures polymer components to customer drawings, samples or operating conditions. Each component is molded in dedicated tooling or machined from solid polymer. Mithson engineers support route and material selection.',
  image: hero,
  // screen 2: the picture and the text beside it
  waysImage,
  ways: [
    { name: 'Custom Molded Products', text: 'Components formed in a design-specific mold, where elastomer or polymer is shaped under pressure. This route suits flexible components such as seals, gaskets, diaphragms and bushes, and repeat production.' },
    { name: 'Custom Machined Products', text: 'Components machined from solid polymer to drawing by turning, milling and drilling, with no mold required. This route suits rigid components, special geometries, samples and smaller batches.' },
  ],
  waysNote: 'Many components can be produced by either route, and PTFE components often combine both. Mithson engineers advise on route selection.',
  // screen 3: [title, what we do, picture, what the customer sends, confirms or receives]
  steps: [
    ['Requirement Input', 'Drawing, CAD model, sample or operating conditions, with data for the existing component.', input, 'You send: service conditions and quantity.'],
    ['Material Selection', 'Elastomers, fluoropolymers and thermoplastics compared against service conditions.', material, 'You get: a material recommendation.'],
    ['Design Review', 'Dimensions, fits and surface finish reviewed. Mold preparation for molded components.', review, 'You confirm: the drawing before manufacture.'],
    ['Sample Part', 'First article produced and inspected before batch production.', sample, 'You approve: the sample.'],
    ['Production', 'Molded in dedicated tooling, or CNC turned, milled, drilled and threaded.', production, 'We choose: the molding or machining route.'],
    ['Inspection and Support', 'Dimensional and visual inspection to drawing, with technical support after delivery.', inspect, 'You receive: components verified to drawing.'],
  ],
};
