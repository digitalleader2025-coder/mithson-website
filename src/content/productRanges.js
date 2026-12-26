// The Valve Seals page: plug sleeves and valve seats together (December 2026).
// No sizes, pressures or temperatures: Mithson has not supplied them.
import seatRing from '../pages/Products/Range/assets/seat-ring.webp';
import imgSleeve from '../pages/Products/Range/assets/sleeve/sleeve-ptfe.webp';

export const valveSeals = {
  title: 'Valve Seals',
  label: 'Oil & Gas Seals',
  subtitle: 'PTFE sleeves for plug valves, and seats for ball and gate valves.',
  items: [
    {
      name: 'Plug Valve Sleeve',
      short: 'Plug Sleeve',
      text: 'A PTFE sleeve installed between the metal plug and the valve body, providing a full circumferential seal.',
      image: imgSleeve,
      size: 'min(100%, 320px)',
      points: ['Full circumferential sealing around the plug', 'Low coefficient of friction for reduced operating torque', 'Prevents metal-to-metal contact between plug and body', 'Machined to the valve geometry'],
      specs: [['Material', 'Virgin PTFE, carbon graphite filled PTFE, glass filled PTFE']],
    },
    {
      name: 'Gate Valve Seat Seal',
      short: 'Valve Seat',
      text: 'Seal for the gate and seat interface of a gate valve.',
      image: seatRing,
      size: 'min(100%, 400px)',
      points: ['Seals between the gate and seat assembly', 'Precision-machined sealing profiles', 'Low-friction PTFE options with broad chemical resistance', 'PEEK option for mechanical strength and wear resistance'],
      specs: [['Material', 'PTFE, carbon graphite filled PTFE, PEEK, Devlon']],
    },
  ],
};
