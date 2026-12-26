// Resources section. Add approved brochures and datasheets to `approvedDocuments` with a file
// `href`, and case studies or installation guides with their content when Mithson supplies them.
import { products } from './products';

export const resourceTabs = [
  { label: 'Document Center', path: '/resources' },
  { label: 'Glossary', path: '/resources/glossary' },
];

const INDUSTRY_BY_CATEGORY = { oilfield: 'Oil & Gas', valves: 'Oil & Gas', power: 'Power Grid' };
const requestLink = (subject) => `/connect-with-us?subject=${encodeURIComponent(subject)}`;

const approvedDocuments = [];

const productRequests = products.map(({ name }) => ({ name }));

export const documents = [
  ...approvedDocuments,
  ...products.map((product) => ({
    title: `${product.name} technical information`,
    type: 'Product information',
    product: product.name,
    industry: INDUSTRY_BY_CATEGORY[product.category] ?? 'General',
    href: requestLink(`Technical information: ${product.name}`),
  })),
  { title: 'Certificate copies', type: 'Certificates', product: 'All products', industry: 'General', href: requestLink('Certificate copies') },
  { title: 'Material traceability records', type: 'Quality records', product: 'All products', industry: 'General', href: requestLink('Material traceability records') },
];

export const documentProducts = ['All products', ...productRequests.map(({ name }) => name)];

export const glossary = [
  ['AODD pump', 'Air-operated double diaphragm pump: a positive displacement pump using two reciprocating diaphragms.'],
  ['Back-up ring', 'A rigid ring that prevents extrusion of the primary seal into the clearance gap.'],
  ['Compression set', 'The permanent deformation remaining in an elastomer after a compressive load is removed.'],
  ['Creep', 'Time-dependent deformation of a material under constant load.'],
  ['Durometer', 'A measure of the indentation hardness of elastomers and plastics, on the Shore scales.'],
  ['Elastomer', 'A polymer with high elasticity that recovers its original shape after deformation.'],
  ['Extrusion', 'Displacement of seal material into a clearance gap under pressure, causing damage.'],
  ['FE analysis', 'Finite element analysis: a numerical method that predicts stress, strain and deformation in a component.'],
  ['Filler', 'An additive that modifies the wear resistance, strength or friction of a base polymer.'],
  ['Fluoropolymer', 'A polymer containing fluorine, such as PTFE, with high chemical resistance and low friction.'],
  ['Gland', 'The machined cavity in the hardware that houses a seal.'],
  ['HPHT', 'High pressure, high temperature service.'],
  ['Media', 'The process fluid, liquid or gas, in contact with the seal.'],
  ['RGD', 'Rapid gas decompression: internal damage to an elastomer when dissolved gas expands during a sudden pressure drop.'],
  ['Sour service', 'Service conditions in which the media contains hydrogen sulfide (H₂S).'],
  ['Spring-energized seal', 'A polymer jacket with an internal metal spring that maintains contact load at the sealing lips.'],
  ['Thermoplastic', 'A polymer that softens on heating and solidifies on cooling, reversibly.'],
  ['Traceability', 'Documentation linking a finished component to its material batch and production records.'],
].map(([term, meaning]) => ({ term, meaning }));
