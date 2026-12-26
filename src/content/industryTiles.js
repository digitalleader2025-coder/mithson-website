// The seven industry tiles on the short product pages; each page passes its own parts line per tile.
import oilGas from '../assets/industries/Oil & Gas.webp';
import automotive from '../assets/industries/Automotive.webp';
import lifeScience from '../assets/industries/Life Science.webp';
import mining from '../assets/industries/Mining.webp';
import semiconductor from '../assets/industries/Semiconductor.webp';
import robotics from '../assets/industries/Robotics.webp';
import aerospace from '../assets/industries/Aerospace.webp';

const TILES = [
  { name: 'Oil and Gas', image: oilGas, to: '/oil-gas-seal' },
  { name: 'Automotive', image: automotive, to: '/industries/automotive' },
  { name: 'Life Sciences', image: lifeScience, to: '/industries/life-science' },
  { name: 'Mining', image: mining, to: '/industries/mining' },
  { name: 'Semiconductor', image: semiconductor, to: '/industries/semiconductor' },
  { name: 'Robotics', image: robotics, to: '/industries/robotics' },
  { name: 'Aerospace', image: aerospace, to: '/industries/aerospace' },
];

export default (lines) => TILES.map((tile, i) => ({ ...tile, parts: lines[i] }));
