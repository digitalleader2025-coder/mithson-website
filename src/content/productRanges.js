// The combined pages behind the Products menu. Every name, photo and sentence here already
// exists elsewhere on the site; this file only groups them.
import { api6aItems, wellServiceItems, api6dItems, downholeItems } from './oilGasProducts';
import { catalogue as valveCatalogue } from './sealsValve';
import { components as xmasParts } from './xmasTree';
import { products as plugProducts } from './plugLinedValve';

import imgLipSeal from '../pages/Products/Seals-Valve/assets/Spring Energized Seals.webp';
import imgSleeve from '../pages/Products/Plug-Lined-Valve/assets/Image1.webp';
import imgPlug from '../pages/Products/Plug-Lined-Valve/assets/Image2.webp';
import imgLiner from '../pages/Products/Plug-Lined-Valve/assets/Image3.webp';
import imgDisc from '../pages/Products/Plug-Lined-Valve/assets/PFA Lined Disc.webp';

import imgCgChevron from '../pages/Products/Seals-Valve/assets/PTFE Carbon Graphite Chevron Packing.webp';
import imgChevron from '../pages/Products/Seals-Valve/assets/PTFE Chevron Packing.webp';
import imgCgSeat from '../pages/Products/Seals-Valve/assets/PTFE Carbon Graphite Seat.webp';
import imgCavity from '../pages/Products/Seals-Valve/assets/PTFE Cavity Seat.webp';
import imgPtfeSeat from '../pages/Products/Seals-Valve/assets/PTFE Seat.webp';
import imgPeekRing from '../pages/Products/Seals-Valve/assets/Peek Seat Ring.webp';
import imgPeekInsert from '../pages/Products/Seals-Valve/assets/Peek Insert Metal Seat.webp';
import imgDevlonRing from '../pages/Products/Seals-Valve/assets/Devlon Seat Ring.webp';
import imgDevlonInsert from '../pages/Products/Seals-Valve/assets/Devlon Insert Metal Seat.webp';
import imgSeatSeal from '../pages/Products/Seals-X-Mas-Tree/assets/genre/SEAT Seal.webp';

const VALVE_IMAGES = {
  chevron: imgChevron,
  cgchevron: imgCgChevron,
  cgseat: imgCgSeat,
  cavity: imgCavity,
  ptfeseat: imgPtfeSeat,
  peekring: imgPeekRing,
  peekinsert: imgPeekInsert,
  devlonring: imgDevlonRing,
  devloninsert: imgDevlonInsert,
  spring: imgLipSeal,
};
const PLUG_IMAGES = { sleeve: imgSleeve, plug: imgPlug, liner: imgLiner, disc: imgDisc };

const pick = (list, label) => list.find((item) => item.label === label);
const fromValve = (key) => {
  const item = valveCatalogue.find((c) => c.key === key);
  return { label: item.name, image: VALVE_IMAGES[key], desc: item.text, application: item.uses };
};
const seatSeal = xmasParts.find((t) => t.key === 'seat');

// Shown on the M-UNI Seals page, under its spring-energised types
export const wellheadSeals = [
  pick(api6aItems, 'Stem Seal'),
  pick(api6aItems, 'Stem Packing Set'),
  { label: seatSeal.name, image: imgSeatSeal, desc: seatSeal.text },
  pick(api6aItems, 'BOP Seal'),
];

export const productRanges = {
  'pump-seals': {
    title: 'Pump Seals',
    label: 'Oil & Gas Seals',
    subtitle: 'Packing sets, liner seals and valve seat inserts for mud pumps, frac pumps and plunger pumps.',
    items: wellServiceItems,
    back: { to: '/oil-gas-seal', text: 'All Oil & Gas Seals' },
  },
  'packers-stack-seals': {
    title: 'Packers & Stack Seals',
    label: 'Oil & Gas Seals',
    subtitle: 'Packer elements and unified stack seals for downhole well tools.',
    items: [pick(downholeItems, 'Packer'), pick(downholeItems, 'Unified Stack Seal')],
    back: { to: '/oil-gas-seal', text: 'All Oil & Gas Seals' },
  },
  'back-up-rings': {
    title: 'Back-up Rings',
    label: 'Hydraulic Seals',
    subtitle: 'Secondary rings that stop a softer seal being pushed out of place under high pressure.',
    items: [pick(downholeItems, 'PEEK Back-up Ring')],
    back: { to: '/products/seals-hydraulic', text: 'All Hydraulic Seals' },
  },
};

// The four categories on the API 6D Ball Valve Seals page, in the order shown
export const api6dGroups = [
  {
    id: 'lip-seals',
    title: 'Lip Seals',
    intro: 'Spring-energised seals for the stem, the seat and the body joint.',
    items: [fromValve('spring'), pick(api6aItems, 'Stem Seal'), pick(api6dItems, 'Body-Bonnet Seal'), pick(api6dItems, 'Seat Retainer')],
  },
  {
    id: 'seats',
    title: 'Seats',
    intro: 'The rings the ball presses against to shut off the flow.',
    items: ['ptfeseat', 'cgseat', 'peekring', 'devlonring', 'cavity', 'peekinsert', 'devloninsert'].map(fromValve),
  },
  {
    id: 'seals-packing',
    title: 'Seals & Packing',
    intro: 'V-shaped packing rings that seal around the valve stem.',
    items: [fromValve('chevron'), fromValve('cgchevron')],
  },
  {
    id: 'plugs-lined-discs',
    title: 'Plugs & Lined Discs',
    intro: 'Polymer parts for plug valves and butterfly valves.',
    items: plugProducts.map((item) => ({ label: item.name, image: PLUG_IMAGES[item.key], desc: item.text, application: item.uses })),
  },
];
