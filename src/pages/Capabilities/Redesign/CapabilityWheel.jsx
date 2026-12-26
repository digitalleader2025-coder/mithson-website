// The picture on the first screen of Capabilities > Overview: four capabilities around the Mithson logo.
import logo from '../../../../images/mithson-logo/Mithson-logo.webp';

const PARTS = [
  [['Engineering', '& Simulation'], '#2b8cec', '#1b78d8'],
  [['Manufacturing'], '#1a70d2', '#0f5dbb'],
  [['In-House', 'Testing'], '#0a4fb4', '#07429c'],
  [['Customer', 'Support'], '#0336a3', '#022a80'],
];
const INNER = 140;
const START = -13; // puts the names on the diagonals
const LEAN = 26; // how far each joint leans, in degrees
const xy = (r, deg) => [r * Math.sin((deg * Math.PI) / 180), -r * Math.cos((deg * Math.PI) / 180)];
const at = (r, deg) => xy(r, deg).map((n) => n.toFixed(1)).join(' ');

// One blade, drawn once and turned for the other three. Its outer edge grows from 266 to 293 on the way
// round, so it stands proud of the next blade. Both joints lie on the same line, so no gap shows.
const from = xy(INNER - 10, START);
const to = xy(293, START + LEAN);
const onJoint = (t) => from.map((n, i) => n + (to[i] - n) * t);
let t = 1;
while (Math.hypot(...onJoint(t)) > 266) t -= 0.001;
const outer = Array.from({ length: 29 }, (_, i) => (i + 2) * 3).map((d) => at(266 + d * 0.3, START + LEAN + d));
const BLADE = `M${at(INNER - 10, START)} L${onJoint(t).map((n) => n.toFixed(1)).join(' ')} L${outer.join(' L')} L${at(INNER - 10, START + 90)} A${INNER - 10} ${INNER - 10} 0 0 0 ${at(INNER - 10, START)}Z`;

export default function CapabilityWheel() {
  return (
    <svg className="cp-wheel" viewBox="-305 -305 610 610" role="img" aria-label="Mithson capabilities: engineering and simulation, manufacturing, in-house testing and customer support">
      <defs>
        <filter id="cw-soft" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9" /></filter>
        {PARTS.map(([, light, dark], i) => (
          <linearGradient key={light} id={`cw-g${i}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor={light} /><stop offset="1" stopColor={dark} /></linearGradient>
        ))}
        <clipPath id="cw-blade"><path d={BLADE} /></clipPath>
      </defs>
      <circle r="268" cy="12" fill="#0336a3" opacity=".22" filter="url(#cw-soft)" />
      {PARTS.map(([lines, light], i) => (
        <g key={light}>
          <g transform={`rotate(${i * 90})`}>
            <path d={BLADE} fill={`url(#cw-g${i})`} stroke={light} strokeWidth="0.6" />
            {/* the shadow the blade before it casts across the joint */}
            <g clipPath="url(#cw-blade)">
              <path d={`M${from} L${to}`} stroke="#011c55" strokeWidth="16" opacity=".6" filter="url(#cw-soft)" />
            </g>
            <circle r="7" transform={`translate(${at(262, START + 98)})`} fill={light} stroke="#fff" strokeWidth="3.5" />
          </g>
          <text transform={`translate(${at(208, 45 + i * 90)})`} textAnchor="middle" fill="#fff">
            {lines.map((line, n) => <tspan key={line} x="0" y={(n - (lines.length - 1) / 2) * 25 + 7}>{line}</tspan>)}
          </text>
        </g>
      ))}
      <circle r={INNER} cy="6" fill="#011c55" opacity=".5" filter="url(#cw-soft)" />
      <circle r={INNER} fill="#fff" />
      <image href={logo} x="-116" y="-60" width="232" height="120" />
    </svg>
  );
}
