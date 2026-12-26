// The nine products of the Products menu, used by the Home carousel and by Related products.
// Names follow the menu, and each picture is the first one on that product's own page.
import muni from '../pages/Products/M-UNI-Seal/assets/cut/canti.webp';
import valve from '../pages/Products/Range/assets/sleeve/sleeve-ptfe.webp';
import oring from '../pages/Products/Encapsulated-O-Ring/assets/orings/black.webp';
import hydraulic from '../pages/Products/Seals-Hydraulic/assets/Piston Seals.webp';
import plate from '../pages/Products/MITH-PLATE/assets/mith-plate.webp';
import aodd from '../pages/Products/Diaphragm-AODD/assets/viewer/diaphragm.webp';
import bearing from '../pages/Products/UNI-LUBE-Bearing/assets/MSS-MF Self Lube - 1.webp';
import washer from '../pages/Products/Washers-Transmission/assets/PEEK-Thrust Washer.webp';
import nozzle from '../pages/Products/Nozzles-Power-Grid/assets/screens/nozzle-ptfe-white.webp';

export const menuProducts = [
  ['m-uni-seal', 'M-UNI Seals', 'Spring-Energized Lip Seals', muni],
  ['valve-seals', 'Valve Seals', 'Plug Valve Sleeves and Gate Valve Seat Seals', valve],
  ['encapsulated-o-ring', 'O-Rings', 'Elastomer, PTFE and Encapsulated O-Rings', oring],
  ['seals-hydraulic', 'Hydraulic Seals', 'Polyurethane Seals for Hydraulic Cylinders', hydraulic],
  ['mith-plate', 'MITH PLATE', 'Valve Plates for Reciprocating Compressors', plate],
  ['diaphragm-aodd', 'AODD Diaphragm', 'Air-Operated Double Diaphragm Pump Components', aodd],
  ['uni-lube-bearing', 'UNI-LUBE Bearing', 'Self-Lubricating Bearings and Bushes', bearing],
  ['washers-transmission', 'Transmission Parts', 'PEEK Thrust and Split-Lock Washers', washer],
  ['nozzles-power-grid', 'Power Grid Nozzles', 'PTFE Nozzles for SF6 Circuit Breakers', nozzle],
].map(([slug, name, tagline, image]) => ({ slug, name, tagline, image, path: `/products/${slug}`, accent: '#42a4ff' }));
