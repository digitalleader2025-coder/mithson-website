// Coloured icons for the HSSE & Quality and Facilities pages, drawn on a 48px grid
const GEAR_TEETH = [0, 45, 90, 135, 180, 225, 270, 315];
const Gear = ({ cx, cy, r, fill, hole = '#fff' }) => (
  <g transform={`translate(${cx} ${cy})`}>
    {GEAR_TEETH.map((a) => <rect key={a} x={-r * 0.2} y={-r * 1.3} width={r * 0.4} height={r * 0.6} rx={r * 0.1} fill={fill} transform={`rotate(${a})`} />)}
    <circle r={r} fill={fill} />
    <circle r={r * 0.42} fill={hole} />
  </g>
);

const Tick = ({ d, stroke = '#fff', width = 3 }) => <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />;

const ICONS = {
  gear: <><Gear cx={19} cy={20} r={12} fill="#1e88e5" /><Gear cx={36} cy={35} r={7} fill="#ffb300" /></>,
  shield: (
    <>
      <path d="M24 4 7 10v13c0 11 7 18 17 21 10-3 17-10 17-21V10L24 4Z" fill="#1e88e5" />
      <path d="M24 4v40c10-3 17-10 17-21V10L24 4Z" fill="#1565c0" />
      <Tick d="m16 24 6 6 11-12" width={4} />
    </>
  ),
  layers: (
    <>
      <path d="M24 24 5 33l19 10 19-10-19-9Z" fill="#0336a3" />
      <path d="M24 15 5 24l19 10 19-10-19-9Z" fill="#42a4ff" />
      <path d="M24 5 5 15l19 10 19-10L24 5Z" fill="#ffb300" />
    </>
  ),
  recycle: ['#2e7d32', '#43a047', '#7cb342'].map((color, i) => (
    <g key={color} transform={`rotate(${i * 120} 24 24)`}>
      <path d="M12.5 16.5A14 14 0 0 1 31 12" fill="none" stroke={color} strokeWidth="6" />
      <path d="m29 4 11 13-15 3Z" fill={color} />
    </g>
  )),
  leaf: (
    <>
      <path d="M7 38c4-5 10-7 17-7s13 2 17 7v5H7v-5Z" fill="#8d6e63" />
      <path d="M24 33V18" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" />
      <path d="M24 24C12 25 7 18 6 9c11-1 18 4 18 15Z" fill="#43a047" />
      <path d="M24 19c0-9 6-15 18-14 0 9-6 15-18 14Z" fill="#7cb342" />
    </>
  ),
  cloud: (
    <>
      <path d="M13 32a9 9 0 1 1 1.500-17.800A12 12 0 0 1 37 16a8 8 0 0 1-1 16H13Z" fill="#78909c" />
      <text x="24" y="27" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="11" fill="#fff">CO₂</text>
      <path d="M21 34h6v5h5l-8 8-8-8h5v-5Z" fill="#43a047" />
    </>
  ),
  alert: (
    <>
      <path d="M21 6.500a3.500 3.500 0 0 1 6 0l17 30a3.500 3.500 0 0 1-3 5.500H7a3.500 3.500 0 0 1-3-5.500l17-30Z" fill="#ffb300" />
      <path d="M24 17v11" stroke="#263238" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="24" cy="35" r="2.600" fill="#263238" />
    </>
  ),
  machine: (
    <>
      <Gear cx={20} cy={20} r={13} fill="#546e7a" />
      <path d="m33 20-11 4v8c0 7 5 11 11 13 6-2 11-6 11-13v-8l-11-4Z" fill="#43a047" stroke="#fff" strokeWidth="2" />
      <Tick d="m28 32 4 4 7-8" />
    </>
  ),
  helmet: (
    <>
      <path d="M7 32a17 17 0 0 1 34 0H7Z" fill="#ffb300" />
      <path d="M19 12.500a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3V26H19V12.500Z" fill="#ffca28" />
      <path d="M14 18v9M34 18v9" stroke="#f57c00" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="3" y="31" width="42" height="7" rx="3.5" fill="#f57c00" />
    </>
  ),
  worker: (
    <>
      <path d="M6 45c0-10 7-16 18-16s18 6 18 16H6Z" fill="#1565c0" />
      <path d="M14 31c3-1.300 6-2 10-2s7 .7 10 2v14H14V31Z" fill="#fb8c00" />
      <path d="M14 38h20" stroke="#fff59d" strokeWidth="3" />
      <path d="m20 29 4 6 4-6" fill="#fff" />
      <circle cx="24" cy="19" r="8.5" fill="#f2b88f" />
      <path d="M14 17a10 10 0 0 1 20 0H14Z" fill="#ffca28" />
      <rect x="12" y="15.5" width="24" height="3.5" rx="1.700" fill="#f9a825" />
    </>
  ),
  siren: (
    <>
      <path d="M24 3v5M7 10l4 4M41 10l-4 4M3 25h5M40 25h5" stroke="#ffb300" strokeWidth="3" strokeLinecap="round" />
      <path d="M13 36V25a11 11 0 0 1 22 0v11H13Z" fill="#e53935" />
      <path d="M18 32v-7a6 6 0 0 1 5-6" fill="none" stroke="#ff8a80" strokeWidth="3" strokeLinecap="round" />
      <rect x="8" y="35" width="32" height="9" rx="2.5" fill="#455a64" />
    </>
  ),
  drawing: (
    <>
      <rect x="4" y="7" width="36" height="34" rx="3" fill="#1e88e5" />
      <g fill="none" stroke="#fff" strokeWidth="2">
        <circle cx="19" cy="22" r="8.5" /><circle cx="19" cy="22" r="4" />
        <path d="M10.500 36h17M10.500 33.500v5M27.500 33.500v5" />
      </g>
      <path d="m43 14 4 4-15 15-6 2 2-6 15-15Z" fill="#ffb300" stroke="#fff" strokeWidth="1.5" />
      <path d="m26 35 1.100-3.300 2.200 2.200L26 35Z" fill="#263238" />
    </>
  ),
  certificate: (
    <>
      <rect x="4" y="7" width="40" height="28" rx="3" fill="#fff8e1" stroke="#ffb300" strokeWidth="2.5" />
      <path d="M12 15h24M12 21h13M12 27h9" stroke="#0336a3" strokeWidth="2.5" strokeLinecap="round" />
      <path d="m29 33-2 13 6-4 6 4-2-13h-8Z" fill="#c62828" />
      <circle cx="33" cy="29" r="7.5" fill="#e53935" /><circle cx="33" cy="29" r="3.700" fill="#ffca28" />
    </>
  ),
  clipboard: (
    <>
      <rect x="7" y="7" width="34" height="38" rx="4" fill="#0336a3" />
      <rect x="11" y="12" width="26" height="29" rx="1.5" fill="#fff" />
      <rect x="16" y="3" width="16" height="9" rx="3" fill="#90a4ae" />
      <Tick d="m14.500 20 2 2 3.500-4M14.500 28l2 2 3.500-4M14.500 36l2 2 3.500-4" stroke="#43a047" width={2.4} />
      <path d="M24 20h9M24 28h9M24 36h9" stroke="#90a4ae" strokeWidth="2.400" strokeLinecap="round" />
    </>
  ),
  flask: (
    <>
      <path d="M19 6v13L7.500 38a4.500 4.500 0 0 0 4 6.500h25a4.500 4.500 0 0 0 4-6.500L29 19V6H19Z" fill="#e3f2fd" stroke="#1565c0" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14.500 29h19l5.300 9.500a2.700 2.700 0 0 1-2.400 4H11.600a2.700 2.700 0 0 1-2.400-4L14.500 29Z" fill="#26c6da" />
      <circle cx="20" cy="36" r="2.5" fill="#fff" /><circle cx="28" cy="33.5" r="1.800" fill="#fff" />
      <rect x="15.5" y="3" width="17" height="5" rx="2.5" fill="#1565c0" />
    </>
  ),
  book: (
    <>
      <path d="M8 8a5 5 0 0 1 5-5h27v36H13a5 5 0 0 0-5 3V8Z" fill="#00897b" />
      <path d="M13 38h27v7H13a3.500 3.500 0 0 1 0-7Z" fill="#fff" stroke="#00695c" strokeWidth="2" />
      <Gear cx={25} cy={20} r={8} fill="#fff" hole="#00897b" />
    </>
  ),
  chart: (
    <>
      <path d="M20 35h8l2 7H18l2-7Z" fill="#78909c" />
      <rect x="12" y="41" width="24" height="4" rx="2" fill="#546e7a" />
      <rect x="3" y="4" width="42" height="32" rx="4" fill="#0336a3" />
      <rect x="7" y="8" width="34" height="24" rx="1.5" fill="#e3f2fd" />
      <path d="M11 24h5v8h-5z" fill="#43a047" /><path d="M19 20h5v12h-5z" fill="#ffb300" /><path d="M27 22h5v10h-5z" fill="#42a4ff" /><path d="M34 15h5v17h-5z" fill="#e53935" />
      <Tick d="m12 19 9-6 8 3 8-6" stroke="#0336a3" width={2.4} />
    </>
  ),
  headset: (
    <>
      <path d="M8 27v-4a16 16 0 0 1 32 0v4" fill="none" stroke="#0336a3" strokeWidth="4.5" />
      <path d="M40 34v2a7 7 0 0 1-7 7h-6" fill="none" stroke="#546e7a" strokeWidth="3" strokeLinecap="round" />
      <rect x="4" y="24" width="10" height="15" rx="4.5" fill="#1e88e5" /><rect x="34" y="24" width="10" height="15" rx="4.5" fill="#1e88e5" />
      <rect x="11" y="25" width="5" height="13" rx="2.5" fill="#ffb300" /><rect x="32" y="25" width="5" height="13" rx="2.5" fill="#ffb300" />
      <rect x="19" y="39.5" width="10" height="6.5" rx="3.25" fill="#e53935" />
    </>
  ),
  building: (
    <>
      <rect x="2" y="41" width="44" height="4" rx="2" fill="#43a047" />
      <path d="M26 17h17v25H26z" fill="#ffb300" />
      <path d="M6 7 28 3v39H6V7Z" fill="#1e88e5" /><path d="M6 7 28 3v4L6 11V7Z" fill="#0336a3" />
      <g fill="#e3f2fd"><path d="M10 15h5v5h-5zM19 15h5v5h-5zM10 24h5v5h-5zM19 24h5v5h-5z" /></g>
      <path d="M13.500 33h7v9h-7z" fill="#0336a3" />
      <g fill="#fff8e1"><path d="M32 21h7v4h-7zM32 28h7v4h-7zM32 35h7v4h-7z" /></g>
    </>
  ),
};

export default function ColorIcon({ name, size = 34 }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">{ICONS[name]}</svg>;
}
