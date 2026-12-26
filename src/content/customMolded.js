// Custom Molded Products, short "informative" version approved by the user (December 2026).
// No sizes, tolerances, temperatures, lead times or minimum quantities: Mithson has not supplied them.
// Materials per part, where used, the condition dots and parts per industry are general engineering
// wording the user approved from the preview; an engineer still has to confirm them.
import seals from '../pages/Products/CustomManufacturing/assets/molded/seals-gaskets.webp';
import diaphragms from '../pages/Products/CustomManufacturing/assets/molded/diaphragms-group.webp';
import bushes from '../pages/Products/CustomManufacturing/assets/molded/polymer-bushes.webp';
import wear from '../pages/Products/CustomManufacturing/assets/molded/pu-parts.webp';
import bonded from '../pages/Products/CustomManufacturing/assets/molded/rubber-metal-bonded.webp';
import industryTiles from './industryTiles';

export const customMolded = {
  label: 'Custom manufacturing',
  name: 'Custom Molded Products',
  accent: 'Your drawing.',
  rest: 'Our mold.',
  lead: 'From the first design conversation and material selection through tooling, prototyping, precision molding and final inspection, the whole route is handled in one place. Send a drawing, a sample or just the conditions the part has to survive.',
  facts: [
    ['mold', '5 part types', 'Seals to rubber-to-metal'],
    ['flask', '6 materials', 'NBR, HNBR, FKM, EPDM, PU, PTFE'],
    ['drawing', 'From your drawing', 'Or a sample, or conditions'],
    ['layers', 'Prototype to production', 'First sample to repeat orders'],
  ],
  // screen 2
  partsTitle: 'Molded Components We Manufacture',
  partsSub: 'Five part families, each made to your drawing or sample.',
  howLabel: 'How it is molded',
  parts: [
    { name: 'Seals & Gaskets', image: seals, line: 'Static and dynamic sealing components for leak-tight joints.', examples: 'O-rings, gaskets, hydraulic seals, special profiles', materials: 'NBR, HNBR, FKM, EPDM, PTFE', used: 'Pumps, valves, cylinders and flanges', how: 'Compression, transfer, injection, PTFE compression', links: [['O-Rings', '/products/encapsulated-o-ring'], ['Hydraulic seals', '/products/seals-hydraulic']] },
    { name: 'Diaphragms', image: diaphragms, line: 'Flexible elements for pressure and fluid control.', examples: 'Pump and valve diaphragms, flexible membranes', materials: 'NBR, EPDM, FKM, PTFE', used: 'Diaphragm pumps, control valves, actuators', how: 'Compression and transfer', links: [['Pump diaphragms', '/products/diaphragm-aodd#pick=Diaphragms']] },
    { name: 'Molded Bushes & Guides', image: bushes, line: 'Formed in a mold to align and support moving parts.', examples: 'Rubber, PU and PTFE bushes, guide rings', materials: 'Rubber, PU, PTFE', used: 'Shafts, stems, cylinders and bearings', how: 'Compression and PTFE compression', links: [['Bushes and bearings', '/products/uni-lube-bearing']] },
    { name: 'Wear Components', image: wear, line: 'Replaceable parts that protect equipment from abrasion.', examples: 'Wear pads, wear rings, liners, scrapers', materials: 'PU, HNBR, NBR, PTFE', used: 'Cylinders, pumps and material handling', how: 'Compression, transfer, injection', links: [['Wear rings', '/products/seals-hydraulic#pick=Hydraulic%20Wear%20Rings'], ['Thrust washers', '/products/washers-transmission']] },
    { name: 'Rubber-to-Metal Parts', image: bonded, line: 'Vibration isolation with structural strength.', examples: 'Bonded bushes, vibration mounts, metal-reinforced seals', materials: 'NBR, HNBR, EPDM with metal inserts', used: 'Machine supports and sealed assemblies', how: 'Rubber-to-metal bonding', links: [] },
  ],
  // screen 3: suits follows the order of conditions
  materialsSub: 'Choose a material to see its strengths and limits, or compare all six below.',
  conditions: ['Oils and fuels', 'Water, steam, weather', 'High temperature', 'Abrasion and load', 'Aggressive chemicals'],
  materials: [
    { short: 'NBR', name: 'Nitrile rubber', good: 'Good resistance to mineral oils, fuels and hydraulic fluids', limit: 'Weather and ozone exposure', uses: 'Hydraulic seals, O-rings, gaskets', suits: [1, 0, 0, 0, 0] },
    { short: 'HNBR', name: 'Hydrogenated nitrile', good: 'Higher heat, ageing and wear resistance than NBR', limit: 'Verify for aggressive chemicals', uses: 'Oilfield and hydraulic seals', suits: [1, 0, 1, 1, 0] },
    { short: 'FKM', name: 'Fluoroelastomer', good: 'High temperature and broad chemical resistance', limit: 'Verify grade for steam and hot water', uses: 'Pump, valve and fuel system seals', suits: [1, 0, 1, 0, 1] },
    { short: 'EPDM', name: 'Ethylene propylene', good: 'Resists water, steam, ozone and weathering', limit: 'Mineral oils and fuels', uses: 'Water and steam gaskets', suits: [0, 1, 0, 0, 0] },
    { short: 'PU', name: 'Polyurethane', good: 'High abrasion and tear strength, load bearing', limit: 'High temperature and hot water', uses: 'Wear rings, scrapers, bushes', suits: [0, 0, 0, 1, 0] },
    { short: 'PTFE', name: 'Fluoropolymer', good: 'Excellent chemical resistance, very low friction', limit: 'Creeps under sustained load', uses: 'Seals, bushes, bearing rings', suits: [0, 0, 1, 0, 1] },
  ],
  // screen 4: [title, what we do, your label, your part, icon path]
  steps: [
    ['Share your need', 'Send a drawing, a sample or just the conditions. Tell us how the present part performs and where it fails.', 'You send', 'media, temperature, pressure, motion and quantity.', 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7'],
    ['Material selection', 'We compare elastomers, fluoropolymers and thermoplastics for the media, temperature and service life you need.', 'You get', 'a material recommendation for your service.', 'M9 3h6M10 3v6L5 19q-1 2 1 2h12q2 0 1-2L14 9V3M8 15h8'],
    ['Part and mold design', 'The profile, hardware fit and clearances are reviewed together. The mold is then prepared for your part.', 'You confirm', 'the design before parts are made.', 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3M12 20h9'],
    ['Prototype and testing', 'A sample is made and checked: dimensional, mechanical and chemical testing.', 'You approve', 'the sample before production starts.', 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M8 12l3 3 5-6'],
    ['Production', 'Compression, transfer or injection molding, PTFE compression molding or rubber-to-metal bonding, with checks at each stage.', 'We choose', 'the molding method for your shape, material and quantity.', 'M5 3h14v6H5zM8 9v3h8V9M5 21h14v-6H5z'],
    ['Inspection and support', 'Final dimensional, visual and functional check against your drawing. We stay in touch after delivery.', 'You receive', 'parts verified to drawing, and ongoing support.', 'M12 3l8 3v6q0 6-8 9q-8-3-8-9V6zM8 12l3 3 5-6'],
  ],
  // screen 5
  industries: industryTiles(['Seals, bushes and bonded parts', 'Gaskets, seals and mounts', 'Diaphragms, seals and gaskets', 'Wear parts, liners and mounts', 'Seals and PTFE parts', 'Guides, seals and bushes', 'Seals, gaskets and bonded parts']),
};
