// Navigation structure — exact labels from AGENT.md / website-content.txt

// A type listed under a product in the menu. `pick` names the tab(s) to open on that page ('|' = one after another).
// `types` is separate from `children` so the footer does not list them.
const type = (label, page, pick) => ({ label, to: `${page}${pick ? `#pick=${encodeURIComponent(pick)}` : ''}` });
const MUNI = '/products/m-uni-seal';
const VALVE = '/products/seals-valve';
const PLUG = '/products/plug-lined-valve';
const LUBE = '/products/uni-lube-bearing';
const HYD = '/products/seals-hydraulic';
const AODD = '/products/diaphragm-aodd';
const WASHER = '/products/washers-transmission';
const NOZZLE = '/products/nozzles-power-grid';
const ORING = '/products/encapsulated-o-ring';
export const navigation = [
  {
    label: 'Company',
    path: '/who-we-are',
    activePaths: ['/who-we-are'],
    children: [
      { label: 'About Us', path: '/' }, // the home page; listed in the footer only
      { label: 'HSSE & Quality', path: '/who-we-are/hsse-and-quality' },
      { label: 'Facilities', path: '/who-we-are/facilities' },
      { label: 'Sustainability', path: '/who-we-are/sustainability' },
    ],
  },
  {
    label: 'Products',
    path: '/products',
    activePaths: ['/products', '/product-gallery'],
    children: [
      { label: 'Custom Manufacturing', path: '/products/custom-manufacturing' },
      { label: 'MITH PLATE', path: '/products/mith-plate' },
      {
        label: 'M-UNI Seal', path: '/products/m-uni-seal',
        types: [
          type('Spring Energized Seals', MUNI),
          type('Stem Packing', MUNI),
        ],
      },
      {
        label: 'Seals - Valve', path: '/products/seals-valve',
        types: [
          type('Valve Seats', VALVE, 'Seat'),
          type('Insert Metal Seats', VALVE, 'All|PEEK Insert Metal Seat'),
          type('Chevron & Stem Packing', VALVE, 'Packing'),
          type('Spring Energized Seals & O-Rings', VALVE, 'All|Spring Energised Lip Seals'),
        ],
      },
      {
        label: 'Plug & Lined - Valve', path: '/products/plug-lined-valve',
        types: [
          type('Plugs', PLUG, 'PTFE Plug Components'),
          type('Lined Discs', PLUG, 'PFA Lined Disc'),
        ],
      },
      {
        label: 'UNI-LUBE Bearing', path: '/products/uni-lube-bearing',
        types: [
          type('Self Lube', LUBE, 'MSS-MF Self Lube'),
          type('Pre Lube', LUBE, 'MSS-MP Pre Lube'),
          type('Bi-Metal', LUBE, 'MSS-BIM Bi-Metal'),
          type('Solid Bush', LUBE, 'MSS-MB Solid Bush'),
          type('MITHLON', LUBE, 'MSS-MITHLON'),
        ],
      },
      {
        label: 'Seals - Hydraulic', path: '/products/seals-hydraulic',
        types: [
          type('Piston Seals', HYD, 'Hydraulic Piston Seals'),
          type('Rod Seals', HYD, 'Hydraulic Rod Seals'),
          type('Wiper Seals', HYD, 'Hydraulic Wiper Seals'),
          type('Wear Rings', HYD, 'Hydraulic Wear Rings'),
        ],
      },
      {
        label: 'Diaphragm - AODD', path: '/products/diaphragm-aodd',
        types: [
          type('Diaphragm', AODD, 'Diaphragms'),
          type('Pilot Shaft', AODD, 'Pilot Shafts'),
          type('PTFE Ball', AODD, 'PTFE Balls'),
        ],
      },
      {
        label: 'Washers - Transmission', path: '/products/washers-transmission',
        types: [
          type('Thrust Washers', WASHER, 'PEEK Thrust Washer'),
          type('Split-Lock Washers', WASHER, 'PEEK Split-Lock Washer'),
        ],
      },
      {
        label: 'Nozzles - Power Grid', path: '/products/nozzles-power-grid',
        types: [
          type('Arc-Quenching', NOZZLE, 'PTFE Arc-Quenching Nozzles'),
          type('Insulating', NOZZLE, 'PTFE Insulating Nozzles'),
        ],
      },
      {
        label: 'Encapsulated O-Ring', menuLabel: 'O-Ring', path: '/products/encapsulated-o-ring',
        types: [
          type('O-Ring', ORING, 'Black O-Ring'),
          type('Encapsulated O-Ring', ORING, 'FKM core'),
        ],
      },
      { label: 'Product Gallery', path: '/product-gallery' },
    ],
  },
  {
    label: 'Capabilities',
    path: '/capabilities',
    children: [
      { label: 'Overview', path: '/capabilities' },
      { label: 'Engineering & Simulation', path: '/capabilities/engineering-simulation' },
      { label: 'In-House Testing', path: '/capabilities/in-house-testing' },
      { label: 'Customer Support', path: '/capabilities/customer-support' },
    ],
  },
  {
    label: 'Resources',
    path: '/resources',
    children: [
      { label: 'Document Center', path: '/resources' },
      { label: 'Glossary', path: '/resources/glossary' },
    ],
  },
  {
    label: 'Career',
    path: '/careers',
    children: [],
  },
  {
    label: 'Enquire Now',
    path: '/connect-with-us',
    children: [
      { label: 'Send an Enquiry', path: '/connect-with-us' },
      { label: 'Application Data Form', path: '/connect-with-us/application-data' },
    ],
  },
];

// The menu bar's own Products list, read left to right, two to a row: the seal families (each opens
// a box of its products), then single products. The footer keeps the full list above.
const productPages = navigation.find((item) => item.label === 'Products').children;
const single = (path, label) => ({ label, path });

const MENU_PRODUCTS = [
  productPages.find((child) => child.label === 'Custom Manufacturing'),
  {
    label: 'Oil & Gas Seals', // no page of its own: it only opens this list
    types: [
      type('M-UNI Seals', MUNI),
      type('Valve Seals', '/products/valve-seals'),
      type('O-Rings', ORING), // encapsulated O-rings are on the same page
    ],
  },
  {
    label: 'Hydraulic Seals', path: HYD,
    types: [
      type('Piston Seals', HYD, 'Hydraulic Piston Seals'),
      type('Rod Seals', HYD, 'Hydraulic Rod Seals'),
      type('Wiper Seals', HYD, 'Hydraulic Wiper Seals'),
      type('Wear Rings', HYD, 'Hydraulic Wear Rings'),
      type('Back-up Rings', '/products/back-up-rings'),
    ],
  },
  single('/products/mith-plate', 'MITH PLATE'),
  single(AODD, 'AODD Diaphragm'),
  single(LUBE, 'UNI-LUBE Bearing'),
  single(WASHER, 'Transmission Parts'),
  single(NOZZLE, 'Power Grid Nozzles'),
  single('/product-gallery', 'Product Gallery'),
];

export const menuNavigation = navigation.map((item) => ({
  ...item,
  children: item.label === 'Products' ? MENU_PRODUCTS : item.children?.filter((child) => child.path !== '/'),
}));
