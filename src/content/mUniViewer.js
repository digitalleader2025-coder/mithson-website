// The product types on the first screen of the short M-UNI page. Wording comes from content Mithson's
// pages already carry. Codes are PLACEHOLDERS (MSS-<two letters>-<number>): Mithson will send the real ones.
import canti from '../pages/Products/M-UNI-Seal/assets/cut/canti.webp';
import idFace from '../pages/Products/M-UNI-Seal/assets/cut/id-face.webp';
import odFace from '../pages/Products/M-UNI-Seal/assets/cut/od-face.webp';
import packing from '../pages/Products/M-UNI-Seal/assets/cut/stem-packing.webp';

const SPRING_JACKET = 'PTFE jacket';
const WELLHEAD = 'PEEK, filled PTFE';

export const mUniViewer = [
  {
    code: 'MSS-CA-01', name: 'Canti Seal', short: 'Canti', image: canti, size: 'min(100%, 340px)',
    line: 'Spring-energised PTFE seal with a V-shaped cantilever spring.',
    points: ['V-section spring applies cantilever load to the jacket', 'Progressive load for many dynamic arrangements', 'Initial sealing contact even at low pressure', 'Profile and size matched to the hardware'],
    material: SPRING_JACKET, spring: 'Cantilever (V) spring, corrosion-resistant metal', used: 'Reciprocating and dynamic sealing',
  },
  {
    code: 'MSS-ID-03', name: 'ID Face Seal', short: 'ID Face', image: idFace, size: 'max(64%, 300px)',
    line: 'Face seal energised towards the inside diameter.',
    points: ['Seals between two opposing surfaces', 'Spring maintains jacket contact load', 'Configured for the pressure direction', 'Profile and size matched to the hardware'],
    material: SPRING_JACKET, spring: 'Metal spring energiser', used: 'Face and flange sealing',
  },
  {
    code: 'MSS-OD-04', name: 'OD Face Seal', short: 'OD Face', image: odFace, size: 'max(72%, 300px)',
    line: 'Face seal energised towards the outside diameter.',
    points: ['Seals between two opposing surfaces', 'Selected for contact force, pressure and movement', 'Spring maintains jacket contact load', 'Profile and size matched to the hardware'],
    material: SPRING_JACKET, spring: 'Metal spring energiser', used: 'Face and flange sealing',
  },
  {
    code: 'MSS-ST-06', name: 'Stem Packing Set', short: 'Stem Packing', image: packing, size: 'min(100%, 280px)',
    line: 'Stacked valve stem packing for demanding service.',
    points: ['Stacked rings seal along the valve stem', 'Maintains sealing under pressure and temperature variation', 'Made from materials that meet API requirements', 'Manufactured to the valve drawing'],
    material: WELLHEAD, spring: 'Elgiloy or stainless steel', used: 'Wellhead gate valve',
  },
];
