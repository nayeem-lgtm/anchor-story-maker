/* Lightweight, dependency-free SVG diagrams used on the Services page. */

const KEPPEL = "var(--color-keppel-400)";
const LINE = "var(--color-baltic-sea-800)";
const TEXT = "var(--color-baltic-sea-100)";
const MUTED = "var(--color-baltic-sea-300)";

/* ------------------------------ Pay Per Call ------------------------------ */

export function CallFlowDiagram({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 460 320"
      role="img"
      aria-label="Diagram: consumer search leads to a screened, routed inbound call to your sales team"
      className={className}
    >
      <defs>
        <linearGradient id="ppcGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-keppel-400)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--color-keppel-400)" stopOpacity="0" />
        </linearGradient>
        <marker id="ppcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={KEPPEL} opacity="0.8" />
        </marker>
      </defs>

      {/* orbit halo */}
      <circle cx="260" cy="160" r="96" fill="url(#ppcGlow)" />
      <circle cx="260" cy="160" r="86" fill="none" stroke={LINE} strokeDasharray="3 7" />

      {/* connectors */}
      <path d="M108 84 C 170 84 170 160 224 160" fill="none" stroke={LINE} strokeWidth="1.5" markerEnd="url(#ppcArrow)" />
      <path d="M108 236 C 170 236 170 160 224 160" fill="none" stroke={LINE} strokeWidth="1.5" markerEnd="url(#ppcArrow)" />
      <path d="M296 160 L 356 160" fill="none" stroke={KEPPEL} strokeWidth="1.5" opacity="0.65" markerEnd="url(#ppcArrow)" />

      {/* animated pulses along all three connectors */}
      <circle r="3.5" fill={KEPPEL}>
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M108 84 C 170 84 170 160 224 160" />
        <animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle r="3.5" fill={KEPPEL}>
        <animateMotion dur="2.4s" begin="1.2s" repeatCount="indefinite" path="M108 236 C 170 236 170 160 224 160" />
        <animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="1.2s" repeatCount="indefinite" />
      </circle>
      <circle r="3.5" fill={KEPPEL}>
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M296 160 L 356 160" />
        <animate attributeName="opacity" values="0;1;0" dur="2.4s" repeatCount="indefinite" />
      </circle>

      {/* left nodes */}
      <g>
        <rect x="10" y="60" width="98" height="48" rx="12" fill="var(--color-baltic-sea-950)" stroke={LINE} />
        <text x="59" y="82" textAnchor="middle" fontSize="12.5" fill={TEXT} fontWeight="600">Search intent</text>
        <text x="59" y="97" textAnchor="middle" fontSize="11" fill={MUTED}>consumer dials</text>
      </g>
      <g>
        <rect x="10" y="212" width="98" height="48" rx="12" fill="var(--color-baltic-sea-950)" stroke={LINE} />
        <text x="59" y="234" textAnchor="middle" fontSize="12.5" fill={TEXT} fontWeight="600">Live agent</text>
        <text x="59" y="249" textAnchor="middle" fontSize="11" fill={MUTED}>warm transfer</text>
      </g>

      {/* center screening hub */}
      <g>
        <circle cx="260" cy="160" r="46" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeOpacity="0.5" />
        <circle cx="260" cy="160" r="58" fill="none" stroke={KEPPEL} strokeOpacity="0.18" />
        <text x="260" y="156" textAnchor="middle" fontSize="12.5" fill="var(--color-baltic-sea-100)" fontWeight="700">QA + TCPA</text>
        <text x="260" y="172" textAnchor="middle" fontSize="11" fill={MUTED}>screening</text>
      </g>

      {/* right node */}
      <g>
        <rect x="356" y="132" width="96" height="56" rx="12" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeOpacity="0.45" />
        <text x="404" y="156" textAnchor="middle" fontSize="12.5" fill="var(--color-baltic-sea-100)" fontWeight="700">Your team</text>
        <text x="404" y="171" textAnchor="middle" fontSize="11" fill={MUTED}>call connected</text>
      </g>

      {/* duration ticks */}
      <g opacity="0.7">
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect
            key={i}
            x={150 + i * 22}
            y={288 - (i % 3) * 6}
            width="6"
            height={10 + (i % 3) * 6}
            rx="3"
            fill={KEPPEL}
            opacity={0.25 + (i % 3) * 0.2}
          />
        ))}
        <text x="150" y="312" fontSize="10.5" fill={MUTED}>billable call duration</text>
      </g>
    </svg>
  );
}

/* --------------------------------- Traffic -------------------------------- */

export function TrafficDiagram({ className = "" }: { className?: string }) {
  const sources = [
    { label: "Search ads", note: "high-intent queries", y: 56 },
    { label: "Social & native", note: "targeted reach", y: 136 },
    { label: "Display", note: "contextual placements", y: 216 },
  ];
  const outputs = [
    { label: "Clicks", note: "CPC, to your pages", y: 56 },
    { label: "Sales", note: "conversions that count", y: 136 },
    { label: "Appointments", note: "booked on your calendar", y: 216 },
  ];

  return (
    <svg
      viewBox="0 0 460 320"
      role="img"
      aria-label="Diagram: search, social, and display traffic optimized by RAY and delivered as clicks, views, and appointments"
      className={className}
    >
      <defs>
        <linearGradient id="tfGlow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-keppel-400)" stopOpacity="0.26" />
          <stop offset="100%" stopColor="var(--color-keppel-400)" stopOpacity="0" />
        </linearGradient>
        <marker id="tfArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={KEPPEL} opacity="0.8" />
        </marker>
      </defs>

      {/* halo behind the hub */}
      <circle cx="230" cy="160" r="78" fill="url(#tfGlow)" />
      <circle cx="230" cy="160" r="70" fill="none" stroke={LINE} strokeDasharray="3 7">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 230 160"
          to="360 230 160"
          dur="30s"
          repeatCount="indefinite"
        />
      </circle>

      {/* source → hub connectors with pulses */}
      {sources.map((s, i) => {
        const path = `M118 ${s.y + 24} C 150 ${s.y + 24} 150 160 186 160`;
        return (
          <g key={s.label}>
            <path d={path} fill="none" stroke={LINE} strokeWidth="1.5" markerEnd="url(#tfArrow)" />
            <circle r="3.5" fill={KEPPEL}>
              <animateMotion dur="2.2s" begin={`${i * 0.5}s`} repeatCount="indefinite" path={path} />
              <animate attributeName="opacity" values="0;1;0" dur="2.2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <rect x="10" y={s.y} width="108" height="48" rx="12" fill="var(--color-baltic-sea-950)" stroke={LINE} />
            <text x="64" y={s.y + 21} textAnchor="middle" fontSize="12" fill={TEXT} fontWeight="600">{s.label}</text>
            <text x="64" y={s.y + 35} textAnchor="middle" fontSize="10.5" fill={MUTED}>{s.note}</text>
          </g>
        );
      })}

      {/* hub → output connectors with pulses */}
      {outputs.map((o, i) => {
        const path = `M274 160 C 310 160 310 ${o.y + 24} 342 ${o.y + 24}`;
        return (
          <g key={o.label}>
            <path d={path} fill="none" stroke={KEPPEL} strokeOpacity="0.45" strokeWidth="1.5" markerEnd="url(#tfArrow)" />
            <circle r="3.5" fill={KEPPEL}>
              <animateMotion dur="2.2s" begin={`${0.3 + i * 0.5}s`} repeatCount="indefinite" path={path} />
              <animate attributeName="opacity" values="0;1;0" dur="2.2s" begin={`${0.3 + i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <rect x="342" y={o.y} width="108" height="48" rx="12" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeOpacity="0.35" />
            <text x="396" y={o.y + 21} textAnchor="middle" fontSize="12" fill={TEXT} fontWeight="700">{o.label}</text>
            <text x="396" y={o.y + 35} textAnchor="middle" fontSize="10.5" fill={MUTED}>{o.note}</text>
          </g>
        );
      })}

      {/* center optimization hub */}
      <g>
        <circle cx="230" cy="160" r="42" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeOpacity="0.5" />
        <circle cx="230" cy="160" r="52" fill="none" stroke={KEPPEL} strokeOpacity="0.18" />
        <text x="230" y="155" textAnchor="middle" fontSize="12.5" fill={TEXT} fontWeight="700">RAY traffic</text>
        <text x="230" y="171" textAnchor="middle" fontSize="11" fill={MUTED}>optimize + route</text>
        {/* gentle pulse ring */}
        <circle cx="230" cy="160" r="42" fill="none" stroke={KEPPEL}>
          <animate attributeName="r" values="42;58" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.5;0" dur="2.4s" repeatCount="indefinite" />
        </circle>
      </g>
    </svg>
  );
}

/* ---------------------------- Lead Generation ---------------------------- */

export function LeadRoutingDiagram({ className = "" }: { className?: string }) {
  const rows = [
    { label: "Your website", note: "your funnel, your brand" },
    { label: "Ping / Post", note: "bid, accept, pay per keep" },
    { label: "Direct Post", note: "into your CRM or dialer" },
  ];

  return (
    <svg
      viewBox="0 0 460 320"
      role="img"
      aria-label="Diagram: verified lead traffic filtered and routed to your website, ping/post, or direct post"
      className={className}
    >
      <defs>
        <linearGradient id="lgGlow" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--color-keppel-400)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--color-keppel-400)" stopOpacity="0" />
        </linearGradient>
        <marker id="lgArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill={KEPPEL} opacity="0.8" />
        </marker>
      </defs>

      

      {/* source */}
      <rect x="10" y="132" width="104" height="56" rx="12" fill="var(--color-baltic-sea-950)" stroke={LINE} />
      <text x="62" y="156" textAnchor="middle" fontSize="12.5" fill={TEXT} fontWeight="600">Fresh traffic</text>
      <text x="62" y="171" textAnchor="middle" fontSize="11" fill={MUTED}>consented + verified</text>

      {/* filter stack */}
      <g>
        <rect x="152" y="104" width="112" height="112" rx="16" fill="var(--color-baltic-sea-950)" stroke={KEPPEL} strokeOpacity="0.45" />
        <text x="208" y="128" textAnchor="middle" fontSize="12" fill="var(--color-baltic-sea-100)" fontWeight="700">Filter engine</text>
        {["state", "age", "coverage", "20+ fields"].map((f, i) => (
          <g key={f}>
            <rect x="166" y={140 + i * 17} width="84" height="12" rx="6" fill={LINE} />
            <rect x="166" y={140 + i * 17} width={30 + i * 16} height="12" rx="6" fill={KEPPEL} opacity="0.55" />
            <text x="172" y={149 + i * 17} fontSize="9" fill="var(--color-baltic-sea-950)" fontWeight="700">{f}</text>
          </g>
        ))}
      </g>

      <path d="M114 160 L 148 160" stroke={LINE} strokeWidth="1.5" markerEnd="url(#lgArrow)" fill="none" />

      {/* three delivery rails */}
      {rows.map((r, i) => {
        const y = 76 + i * 84;
        const path = `M264 160 C 300 160 300 ${y + 24} 338 ${y + 24}`;
        return (
          <g key={r.label}>
            <path d={path} fill="none" stroke={KEPPEL} strokeOpacity="0.4" strokeWidth="1.5" markerEnd="url(#lgArrow)" />
            <circle r="3" fill={KEPPEL}>
              <animateMotion dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={path} />
              <animate attributeName="opacity" values="0;1;1;0" dur="3s" begin={`${i * 0.6}s`} repeatCount="indefinite" />
            </circle>
            <rect x="338" y={y} width="112" height="48" rx="12" fill="var(--color-baltic-sea-950)" stroke={LINE} />
            <text x="394" y={y + 21} textAnchor="middle" fontSize="12" fill="var(--color-baltic-sea-100)" fontWeight="700">{r.label}</text>
            <text x="394" y={y + 35} textAnchor="middle" fontSize="10.5" fill={MUTED}>{r.note}</text>
          </g>
        );
      })}
    </svg>
  );
}
