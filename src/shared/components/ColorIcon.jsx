// The website's coloured icons, drawn on a 48px grid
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
  calendar: (
    <>
      <rect x="5" y="8" width="38" height="36" rx="5" fill="#fff" stroke="#90a4ae" strokeWidth="1.5" />
      <path d="M5 19v-6a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v6H5Z" fill="#e53935" />
      <path d="M15 4v8M33 4v8" stroke="#0336a3" strokeWidth="4" strokeLinecap="round" />
      <g fill="#42a4ff"><path d="M11 24h6v6h-6zM21 24h6v6h-6zM11 34h6v6h-6zM21 34h6v6h-6z" /></g>
      <path d="M31 24h6v6h-6z" fill="#ffb300" /><path d="M31 34h6v6h-6z" fill="#43a047" />
    </>
  ),
  pin: (
    <>
      <ellipse cx="24" cy="42" rx="13" ry="4" fill="#a5d6a7" />
      <path d="M24 42C15 31 9 25 9 17a15 15 0 0 1 30 0c0 8-6 14-15 25Z" fill="#e53935" />
      <path d="M24 42V2a15 15 0 0 1 15 15c0 8-6 14-15 25Z" fill="#c62828" />
      <circle cx="24" cy="17" r="6.5" fill="#fff" />
    </>
  ),
  factory: (
    <>
      <path d="M8 6h7l1 20H7L8 6Z" fill="#e53935" /><path d="M7.7 12h7.600l.2 4h-8z" fill="#fff" />
      <path d="M4 43V26l13-8v8l13-8v8l14-8v25H4Z" fill="#1e88e5" />
      <path d="M4 38h40v6H4z" fill="#0336a3" />
      <g fill="#ffca28"><path d="M10 29h6v5h-6zM21 29h6v5h-6zM32 29h6v5h-6z" /></g>
    </>
  ),
  people: (
    <>
      <circle cx="12" cy="17" r="5.5" fill="#f2b88f" /><path d="M2 38c0-8 4-13 10-13s10 5 10 13H2Z" fill="#43a047" />
      <circle cx="36" cy="17" r="5.5" fill="#f2b88f" /><path d="M26 38c0-8 4-13 10-13s10 5 10 13H26Z" fill="#ffb300" />
      <path d="M11 44c0-10 5-17 13-17s13 7 13 17H11Z" fill="#1565c0" stroke="#fff" strokeWidth="1.5" />
      <path d="m20 28 4 6 4-6" fill="#fff" />
      <circle cx="24" cy="18" r="7.5" fill="#f2b88f" /><path d="M16.5 17a7.5 7.5 0 0 1 15 0c-5 0-8-1-10-3-1 2-3 3-5 3Z" fill="#5d4037" />
    </>
  ),
  feather: (
    <>
      <path d="M43 4C27 4 11 13 11 29c0 3 1 6 1 6s4 1 8 1C36 36 44 20 43 4Z" fill="#42a4ff" />
      <path d="M43 4 12 35s4 1 8 1C36 36 44 20 43 4Z" fill="#1565c0" />
      <path d="M21 27v-9M27 21v-9M20 27h10M26 21h10" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M33 14 5 43" stroke="#ffb300" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  damper: (
    <>
      <path d="M24 2v12M24 36v10" stroke="#546e7a" strokeWidth="5" strokeLinecap="round" />
      <rect x="19" y="10" width="10" height="28" rx="2" fill="#90a4ae" />
      <path d="M13 15l22 4M13 22l22 4M13 29l22 4" stroke="#e53935" strokeWidth="4" strokeLinecap="round" />
      <rect x="10" y="7" width="28" height="5" rx="2.5" fill="#0336a3" /><rect x="10" y="36" width="28" height="5" rx="2.5" fill="#0336a3" />
      <path d="M6 18c-3 4-3 8 0 12M42 18c3 4 3 8 0 12" fill="none" stroke="#ffb300" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  particles: (
    <>
      <circle cx="24" cy="24" r="19" fill="#e3f2fd" stroke="#1e88e5" strokeWidth="3" />
      <path d="m12 18 6-4 5 5-4 6-7-2v-5Z" fill="#8d6e63" /><path d="m27 12 7 1 2 6-6 3-5-4 2-6Z" fill="#ffb300" />
      <path d="m27 27 7-2 4 5-4 6-7-2v-7Z" fill="#78909c" /><path d="m14 30 6-1 3 5-4 4-6-3 1-5Z" fill="#fb8c00" />
    </>
  ),
  seal: (
    <>
      <circle cx="24" cy="24" r="21" fill="#90a4ae" /><circle cx="24" cy="24" r="17" fill="#cfd8dc" />
      <circle cx="24" cy="24" r="12" fill="#fff" stroke="#1e88e5" strokeWidth="6" />
      <path d="M24 12a12 12 0 0 1 12 12" fill="none" stroke="#ffb300" strokeWidth="6" />
      <circle cx="24" cy="24" r="4" fill="#0336a3" />
    </>
  ),
  chat: (
    <>
      <path d="M8 5h26a5 5 0 0 1 5 5v13a5 5 0 0 1-5 5H18l-9 8v-8H8a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5Z" fill="#1e88e5" />
      <path d="M21 19h20a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4v7l-8-7H21a4 4 0 0 1-4-4V23a4 4 0 0 1 4-4Z" fill="#ffb300" stroke="#fff" strokeWidth="1.5" />
      <g fill="#fff"><circle cx="25" cy="28.5" r="2" /><circle cx="31" cy="28.5" r="2" /><circle cx="37" cy="28.5" r="2" /></g>
      <path d="M10 12h20" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  phone: (
    <>
      <path d="M9 5h7a3 3 0 0 1 3 2l3 8a3 3 0 0 1-1 3.500l-4 3a24 24 0 0 0 10 10l3-4a3 3 0 0 1 3.5-1l8 3a3 3 0 0 1 2 3v7a4 4 0 0 1-4 4C20 43 5 28 5 9a4 4 0 0 1 4-4Z" fill="#43a047" />
      <path d="M28 5a15 15 0 0 1 15 15M28 12a8 8 0 0 1 8 8" fill="none" stroke="#ffb300" strokeWidth="3.5" strokeLinecap="round" />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="21" fill="#1565c0" /><circle cx="24" cy="24" r="16" fill="#fff" />
      <path d="M24 13v11" stroke="#0336a3" strokeWidth="3.5" strokeLinecap="round" /><path d="m24 24 8 5" stroke="#e53935" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="24" cy="24" r="2.5" fill="#ffb300" />
    </>
  ),
  globe: (
    <>
      <circle cx="24" cy="24" r="21" fill="#42a4ff" />
      <path d="M9 9.500c6-5 12-6 17-6.5 1 4-1 6-4 7s-2 5-6 6-2 5-6 6-5-1-7-1c.5-4 2-8 6-11.500ZM28 21c4-3 9-2 13 0 1 1 3 2 4 3-.3 7-4 13-9 16.5-4-2-3-6-5-9s-6-7-3-10.500ZM11 28c4 0 7 3 8 6s-1 6-2 9c-6-2-10-6-12.5-12 1.5-2 4-3 6.5-3Z" fill="#43a047" />
      <path d="M24 3a21 21 0 0 1 0 42c9-8 11-31 0-42Z" fill="#0336a3" opacity=".18" />
    </>
  ),
  video: (
    <>
      <path d="m30 21 12-8a2 2 0 0 1 3 1.700v18.600a2 2 0 0 1-3 1.700l-12-8v-6Z" fill="#ffb300" />
      <rect x="3" y="10" width="30" height="28" rx="6" fill="#1e88e5" />
      <circle cx="18" cy="20" r="4.5" fill="#fff" /><path d="M10 32c0-5 3-7 8-7s8 2 8 7H10Z" fill="#fff" />
    </>
  ),
  tree: (
    <>
      <path d="M21 26h6l1 18h-8l1-18Z" fill="#8d6e63" />
      <circle cx="15" cy="22" r="10" fill="#2e7d32" /><circle cx="33" cy="22" r="10" fill="#43a047" /><circle cx="24" cy="14" r="11" fill="#7cb342" />
      <path d="M8 44h32" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" />
    </>
  ),
  bolt: (
    <>
      <circle cx="24" cy="24" r="21" fill="#0336a3" />
      <path d="M27 7 12 27h10l-2 14 16-21H25l2-13Z" fill="#ffca28" />
    </>
  ),
};

export default function ColorIcon({ name, size = 34 }) {
  return <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">{ICONS[name]}</svg>;
}
