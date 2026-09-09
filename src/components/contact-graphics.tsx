/* Animated, dependency-free SVG graphic used on the Contact page. */

const KEPPEL = "var(--color-keppel-400)";
const LINE = "var(--color-baltic-sea-800)";
const TEXT = "var(--color-baltic-sea-100)";
const MUTED = "var(--color-baltic-sea-300)";

/* Simplified continental-US outline, hand-plotted for a 460x300 frame. */
const US_PATH =
  "M 66 50 L 60 74 L 72 108 L 80 148 L 98 174 L 122 166 L 150 174 L 196 182 " +
  "L 226 204 L 252 182 L 280 182 L 302 194 L 318 230 L 336 196 L 344 168 " +
  "L 362 148 L 374 126 L 386 106 L 402 84 L 416 58 L 398 50 L 372 56 " +
  "L 330 48 L 250 42 L 150 40 Z";

/* Redding, CA — HQ position on the map. */
const HQ = { x: 88, y: 96 };

/* Partner signal origins across the country. */
const NODES = [
  { label: "Seattle", x: 68, y: 54, begin: 0 },
  { label: "Chicago", x: 300, y: 92, begin: 0.7 },
  { label: "Dallas", x: 224, y: 182, begin: 1.4 },
  { label: "Miami", x: 318, y: 224, begin: 2.1 },
  { label: "New York", x: 394, y: 88, begin: 2.8 },
];

/** Arc from a node up over the map and down into HQ. */
function arcPath(x: number, y: number) {
  const mx = (x + HQ.x) / 2;
  const my = Math.min(y, HQ.y) - 34 - Math.abs(x - HQ.x) * 0.08;
  return `M ${x} ${y} Q ${mx} ${my} ${HQ.x} ${HQ.y}`;
}

/**
 * "Nationwide signal map": partner signals arc from across the US into the
 * RAY desk in Redding, CA, and every channel gets answered within one
 * business day.
 */
export function ContactSignalDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 300"
      role="img"
      aria-label="Map graphic: partner signals from Seattle, Chicago, Dallas, Miami and New York arc into the RAY desk in Redding, California"
      className={className}
    >
      <defs>
        <radialGradient id="ctHq" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={KEPPEL} stopOpacity="0.45" />
          <stop offset="55%" stopColor={KEPPEL} stopOpacity="0.12" />
          <stop offset="100%" stopColor={KEPPEL} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ctArc" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={KEPPEL} stopOpacity="0.05" />
          <stop offset="100%" stopColor={KEPPEL} stopOpacity="0.55" />
        </linearGradient>
        <pattern id="ctDots" width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill={LINE} />
        </pattern>
      </defs>

      {/* dotted landmass */}
      <path d={US_PATH} fill="url(#ctDots)" stroke={LINE} strokeOpacity="0.9" strokeWidth="1.2" />

      {/* HQ halo + pinging rings */}
      <circle cx={HQ.x} cy={HQ.y} r="46" fill="url(#ctHq)" />
      {[0, 1.4].map((b) => (
        <circle key={b} cx={HQ.x} cy={HQ.y} r="10" fill="none" stroke={KEPPEL}>
          <animate attributeName="r" values="10;46" dur="2.8s" begin={`${b}s`} repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.5;0" dur="2.8s" begin={`${b}s`} repeatCount="indefinite" />
        </circle>
      ))}

      {/* arcs + travelling pulses */}
      {NODES.map((n) => {
        const p = arcPath(n.x, n.y);
        return (
          <g key={n.label}>
            <path d={p} fill="none" stroke="url(#ctArc)" strokeWidth="1.4" strokeDasharray="1 0" />
            <circle r="3" fill={KEPPEL}>
              <animateMotion dur="3.5s" begin={`${n.begin}s`} repeatCount="indefinite" path={p} />
              <animate
                attributeName="opacity"
                values="0;1;1;0"
                keyTimes="0;0.15;0.85;1"
                dur="3.5s"
                begin={`${n.begin}s`}
                repeatCount="indefinite"
              />
            </circle>
            {/* origin node */}
            <circle cx={n.x} cy={n.y} r="7" fill={KEPPEL} opacity="0.18">
              <animate
                attributeName="opacity"
                values="0.18;0.45;0.18"
                dur="3.5s"
                begin={`${n.begin}s`}
                repeatCount="indefinite"
              />
            </circle>
            <circle cx={n.x} cy={n.y} r="3" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeWidth="1.2" />
            <text x={n.x} y={n.y - 12} textAnchor="middle" fontSize="9.5" fill={MUTED}>
              {n.label}
            </text>
          </g>
        );
      })}

      {/* HQ marker + label */}
      <circle cx={HQ.x} cy={HQ.y} r="7" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeWidth="1.6" />
      <circle cx={HQ.x} cy={HQ.y} r="2.6" fill={KEPPEL} />
      <g>
        <rect x={HQ.x - 56} y={HQ.y + 16} width="112" height="34" rx="9" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeOpacity="0.5" />
        <text x={HQ.x} y={HQ.y + 30} textAnchor="middle" fontSize="11" fill={TEXT} fontWeight="700">
          RAY desk
        </text>
        <text x={HQ.x} y={HQ.y + 43} textAnchor="middle" fontSize="9.5" fill={MUTED}>
          Redding, CA
        </text>
      </g>

      {/* live channel status strip */}
      <g>
        <rect x="8" y="252" width="444" height="40" rx="10" fill="var(--color-baltic-sea-950)" stroke={LINE} />
        {[
          { label: "Call", note: "(888) 870-9196", x: 24 },
          { label: "Email", note: "contact@rayadvertising.com", x: 150 },
          { label: "Form", note: "this page", x: 318 },
        ].map((c, i) => (
          <g key={c.label}>
            <circle cx={c.x} cy="272" r="3" fill={KEPPEL}>
              <animate
                attributeName="opacity"
                values="0.3;1;0.3"
                dur="2.4s"
                begin={`${i * 0.6}s`}
                repeatCount="indefinite"
              />
            </circle>
            <text x={c.x + 10} y="270" fontSize="11" fill={TEXT} fontWeight="700">
              {c.label}
            </text>
            <text x={c.x + 10} y="284" fontSize="9" fill={MUTED}>
              {c.note}
            </text>
          </g>
        ))}
        <text x="444" y="268" textAnchor="end" fontSize="9.5" fill={MUTED}>
          replies in
        </text>
        <text x="444" y="282" textAnchor="end" fontSize="10.5" fill={KEPPEL} fontWeight="700">
          1 business day
        </text>
      </g>
    </svg>
  );
}
