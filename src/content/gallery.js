// The gallery shows only the products on the product pages, with the same picture as each page's first screen.
import mithPlate from '../pages/Products/MITH-PLATE/assets/mith-plate.webp';
import cantiSeal from '../pages/Products/M-UNI-Seal/assets/cut/canti.webp';
import idFaceSeal from '../pages/Products/M-UNI-Seal/assets/cut/id-face.webp';
import odFaceSeal from '../pages/Products/M-UNI-Seal/assets/cut/od-face.webp';
import stemPackingSet from '../pages/Products/M-UNI-Seal/assets/cut/stem-packing.webp';
import plugValveSleeve from '../pages/Products/Range/assets/sleeve/sleeve-ptfe.webp';
import gateValveSeatSeal from '../pages/Products/Range/assets/seat-ring.webp';
import blackORing from '../pages/Products/Encapsulated-O-Ring/assets/orings/black.webp';
import redORing from '../pages/Products/Encapsulated-O-Ring/assets/orings/red.webp';
import ptfeORing from '../pages/Products/Encapsulated-O-Ring/assets/orings/white.webp';
import encapsulatedORing from '../pages/Products/Encapsulated-O-Ring/assets/viewer/fkm-core.webp';
import pistonSeals from '../pages/Products/Seals-Hydraulic/assets/Piston Seals.webp';
import rodSeals from '../pages/Products/Seals-Hydraulic/assets/Rod Seals.webp';
import wiperSeals from '../pages/Products/Seals-Hydraulic/assets/Wiper Seals.webp';
import wearRings from '../pages/Products/Seals-Hydraulic/assets/profiles/wear-ring.webp';
import peekBackUpRing from '../assets/downhole/Peek Back-Up Ring.webp';
import selfLubeBearing from '../pages/Products/UNI-LUBE-Bearing/assets/MSS-MF Self Lube - 1.webp';
import preLubeBearing from '../pages/Products/UNI-LUBE-Bearing/assets/MSS-MP Pre Lube - 1.webp';
import biMetalBearing from '../pages/Products/UNI-LUBE-Bearing/assets/MSS-BIM BI-Metal.webp';
import solidBush from '../pages/Products/UNI-LUBE-Bearing/assets/MSS-MB Solid Bush.webp';
import mithlonBearing from '../pages/Products/UNI-LUBE-Bearing/assets/MSS-Mithlon.webp';
import aoddPumpDiaphragm from '../pages/Products/Diaphragm-AODD/assets/viewer/diaphragm.webp';
import aoddPumpPilotShaft from '../pages/Products/Diaphragm-AODD/assets/viewer/pilot-shaft.webp';
import ptfeCheckBall from '../pages/Products/Diaphragm-AODD/assets/viewer/check-ball.webp';
import peekThrustWasher from '../pages/Products/Washers-Transmission/assets/PEEK-Thrust Washer.webp';
import peekSplitLockWasher from '../pages/Products/Washers-Transmission/assets/PEEK-Split Lock Washer.webp';
import ptfeArcQuenchingNozzle from '../pages/Products/Nozzles-Power-Grid/assets/screens/nozzle-ptfe-white.webp';
import ptfeInsulatingNozzle from '../pages/Products/Nozzles-Power-Grid/assets/screens/nozzle-sky-blue.webp';

export const galleryItems = [
  { label: 'Canti Seal', category: 'Seals', image: cantiSeal },
  { label: 'ID Face Seal', category: 'Seals', image: idFaceSeal },
  { label: 'OD Face Seal', category: 'Seals', image: odFaceSeal },
  { label: 'Stem Packing Set', category: 'Seals', image: stemPackingSet },
  { label: 'Black O-Ring', category: 'Seals', image: blackORing },
  { label: 'Red O-Ring', category: 'Seals', image: redORing },
  { label: 'PTFE O-Ring', category: 'Seals', image: ptfeORing },
  { label: 'Encapsulated O-Ring', category: 'Seals', image: encapsulatedORing },
  { label: 'Plug Valve Sleeve', category: 'Seals', image: plugValveSleeve },
  { label: 'Gate Valve Seat Seal', category: 'Seals', image: gateValveSeatSeal },
  { label: 'Piston Seals', category: 'Hydraulic', image: pistonSeals },
  { label: 'Rod Seals', category: 'Hydraulic', image: rodSeals },
  { label: 'Wiper Seals', category: 'Hydraulic', image: wiperSeals },
  { label: 'Wear Rings', category: 'Hydraulic', image: wearRings },
  { label: 'PEEK Back-up Ring', category: 'Hydraulic', image: peekBackUpRing },
  { label: 'MITH PLATE', category: 'Compressors', image: mithPlate },
  { label: 'AODD Pump Diaphragm', category: 'AODD', image: aoddPumpDiaphragm },
  { label: 'AODD Pump Pilot Shaft', category: 'AODD', image: aoddPumpPilotShaft },
  { label: 'PTFE Check Ball', category: 'AODD', image: ptfeCheckBall },
  { label: 'Self Lube Bearing', category: 'Bearings', image: selfLubeBearing },
  { label: 'Pre Lube Bearing', category: 'Bearings', image: preLubeBearing },
  { label: 'Bi-Metal Bearing', category: 'Bearings', image: biMetalBearing },
  { label: 'Solid Bush', category: 'Bearings', image: solidBush },
  { label: 'Mithlon Bearing', category: 'Bearings', image: mithlonBearing },
  { label: 'PEEK Thrust Washer', category: 'Transmission', image: peekThrustWasher },
  { label: 'PEEK Split-Lock Washer', category: 'Transmission', image: peekSplitLockWasher },
  { label: 'PTFE Arc-Quenching Nozzle', category: 'Power Grid', image: ptfeArcQuenchingNozzle },
  { label: 'PTFE Insulating Nozzle', category: 'Power Grid', image: ptfeInsulatingNozzle },
];

export const galleryCategories = ['All', 'Seals', 'Bearings', 'Hydraulic', 'AODD', 'Transmission', 'Power Grid', 'Compressors'];
