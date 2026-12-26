// Machined Products, short "informative" version (December 2026).
// No sizes, tolerances, temperatures, lead times or minimum quantities: Mithson has not supplied them.
// Materials per part, where used, material notes and dots, and parts per industry are general engineering
// wording the user approved from the preview; an engineer still has to confirm them.
import bushes from '../pages/Products/CustomManufacturing/assets/machined/parts-bushes-black.webp';
import washers from '../pages/Products/CustomManufacturing/assets/machined/parts-ptfe-white.webp';
import seats from '../pages/Products/CustomManufacturing/assets/machined/parts-filled-ptfe.webp';
import rings from '../pages/Products/CustomManufacturing/assets/machined/parts-wear-ring.webp';
import complex from '../pages/Products/CustomManufacturing/assets/machined/parts-custom-blocks.webp';
import industryTiles from './industryTiles';

export const machinedProducts = {
  label: 'Custom manufacturing',
  name: 'Machined Products',
  accent: 'Cut to your drawing,',
  rest: 'from solid polymer.',
  lead: 'Mithson manufactures precision-machined engineering polymer components for demanding industrial requirements. From a simple cylindrical bush or sealing ring to a complex custom-engineered component, parts are machined to your dimensions, material and operating conditions.',
  facts: [
    ['lathe', '5 part types', 'Bushes to complex parts'],
    ['flask', '7 main materials', 'PTFE, PEEK, POM, Nylon and more'],
    ['drawing', 'From your drawing', '2D, 3D CAD or a sample'],
    ['caliper', 'Inspected to drawing', 'Dimensional and visual'],
  ],
  // screen 2
  partsTitle: 'Machined Components We Manufacture',
  partsSub: 'Five part families, machined from solid polymer to your drawing.',
  howLabel: 'How it is machined',
  parts: [
    { name: 'Bushes & Sleeves', image: bushes, line: 'Cut from solid engineering plastic to support and protect shafts.', examples: 'Polymer bushes, PTFE and PEEK sleeves, inserts', materials: 'PTFE, PEEK, POM, Nylon', used: 'Pumps, valves, cylinders and bearings', how: 'CNC turning and boring', links: [['Bushes and bearings', '/products/uni-lube-bearing']] },
    { name: 'Washers & Spacers', image: washers, line: 'Cut from solid engineering plastic to set gaps and spread load.', examples: 'Washers, spacers, insulating parts', materials: 'PTFE, POM, Nylon, PEEK', used: 'Transmissions, flanges and assemblies', how: 'CNC turning and drilling', links: [['Thrust washers', '/products/washers-transmission']] },
    { name: 'Valve Seats & Seals', image: seats, line: 'Precision sealing surfaces for flow control.', examples: 'Valve seats, sealing rings, sealing components', materials: 'PTFE, Modified PTFE, PEEK, PFA', used: 'Ball valves and fluid control equipment', how: 'CNC turning and finishing', links: [['Valve seats', '/products/seals-valve#pick=Seat']] },
    { name: 'Wear & Guide Rings', image: rings, line: 'Keep metal surfaces apart and guide movement.', examples: 'Wear rings, guide rings, wear strips', materials: 'PTFE, PEEK, UHMW-PE, Nylon', used: 'Hydraulic cylinders and reciprocating pumps', how: 'CNC turning and milling', links: [['Wear rings', '/products/seals-hydraulic#pick=Hydraulic%20Wear%20Rings']] },
    { name: 'Custom & Complex Parts', image: complex, line: 'Special shapes made to your drawing.', examples: 'Special profiles, grooves, bores and threads', materials: 'Chosen for the application', used: 'Equipment with non-standard parts', how: 'CNC turning, milling, drilling and threading', links: [] },
  ],
  // screen 3: suits follows the order of conditions
  materialsSub: 'Choose a material to see its strengths and limits, or compare all seven below.',
  conditions: ['Aggressive chemicals', 'Low friction', 'High load and strength', 'High temperature', 'Abrasion and impact'],
  materials: [
    { short: 'PTFE', name: 'Fluoropolymer', good: 'Resists almost any chemical, very low friction', limit: 'Creeps under heavy constant load', uses: 'Seals, valve seats, sliding parts', suits: [1, 1, 0, 1, 0] },
    { short: 'PEEK', name: 'High-performance polymer', good: 'High strength, wear and heat resistance', limit: 'Higher material cost', uses: 'Bushes, valve parts, back-up rings', suits: [1, 0, 1, 1, 1] },
    { short: 'Modified PTFE', name: 'Improved PTFE', good: 'Chemical resistance of PTFE with better shape stability', limit: 'High mechanical load', uses: 'Valve seats and seals', suits: [1, 1, 0, 1, 0] },
    { short: 'PFA', name: 'Fluoropolymer', good: 'Suited to high-purity chemical and fluid service', limit: 'Heavy load or wear', uses: 'Fluid handling parts', suits: [1, 1, 0, 1, 0] },
    { short: 'POM', name: 'Acetal', good: 'Stiff and dimensionally stable, machines accurately', limit: 'Strong acids and high temperature', uses: 'Gears, spacers, guides', suits: [0, 1, 1, 0, 0] },
    { short: 'Nylon', name: 'Polyamide', good: 'Tough, impact and wear resistant', limit: 'Absorbs water, which changes size', uses: 'Bushes and rollers', suits: [0, 0, 1, 0, 1] },
    { short: 'UHMW-PE', name: 'Polyethylene', good: 'Excellent abrasion and impact resistance, low friction', limit: 'High temperature', uses: 'Wear strips and liners', suits: [1, 1, 0, 0, 1] },
  ],
  // screen 4: [title, what we do, your label, your part, icon path]
  steps: [
    ['Share your need', 'Send a 2D drawing, 3D CAD model, sample or just the conditions. Tell us how the present part performs.', 'You send', 'media, temperature, load, movement and quantity.', 'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7'],
    ['Material selection', 'We compare engineering polymers for the media, temperature, load and wear the part will see.', 'You get', 'a material recommendation for your service.', 'M9 3h6M10 3v6L5 19q-1 2 1 2h12q2 0 1-2L14 9V3M8 15h8'],
    ['Drawing review', 'Dimensions, fits, tolerances and surface finish are reviewed against how the part works.', 'You confirm', 'the drawing before machining starts.', 'M4 20l4-1L19 8l-3-3L5 16zM14 7l3 3M12 20h9'],
    ['Sample part', 'No mold is needed, so a first part can be machined and checked before a larger batch.', 'You approve', 'the sample before production.', 'M4 12a8 8 0 1 0 16 0a8 8 0 1 0-16 0M8 12l3 3 5-6'],
    ['CNC machining', 'CNC turning, CNC milling, drilling, threading, boring and internal profiling from solid polymer.', 'We choose', 'the machining route for your shape and quantity.', 'M5 3h14v6H5zM8 9v3h8V9M5 21h14v-6H5z'],
    ['Inspection and support', 'Dimensional and visual inspection against your drawing. We stay in touch after delivery.', 'You receive', 'parts verified to drawing, and ongoing support.', 'M12 3l8 3v6q0 6-8 9q-8-3-8-9V6zM8 12l3 3 5-6'],
  ],
  // screen 5
  industries: industryTiles(['Valve seats, bushes and wear rings', 'Bushes, washers and spacers', 'PTFE and PFA fluid parts', 'Wear strips, liners and bushes', 'PTFE, PFA and PEEK parts', 'Guides, spacers and bushes', 'PEEK and PTFE components']),
};
