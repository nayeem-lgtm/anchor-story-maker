const routes = [
  { path: "M128 246 Q280 62 480 206", delay: "0s" },
  { path: "M480 206 Q690 34 930 172", delay: "-1.3s" },
  { path: "M480 206 Q705 302 894 326", delay: "-2.6s" },
  { path: "M128 246 Q490 438 894 326", delay: "-3.9s" },
  { path: "M930 172 Q1072 216 1128 276", delay: "-5.2s" },
]

const nodes = [
  { cx: 128, cy: 246, delay: "0s" },
  { cx: 480, cy: 206, delay: "-.7s" },
  { cx: 930, cy: 172, delay: "-1.4s" },
  { cx: 894, cy: 326, delay: "-2.1s" },
  { cx: 1128, cy: 276, delay: "-2.8s" },
]

const signals = [
  { label: "Solar lead", region: "CA", className: "left-[5%] top-[34%]" },
  { label: "Inbound call", region: "TX", className: "right-[6%] top-[29%]" },
  { label: "Insurance lead", region: "FL", className: "left-[12%] bottom-[18%]" },
  { label: "Live transfer", region: "NY", className: "right-[12%] bottom-[15%]" },
]

export function GlobalTrafficMap() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="traffic-map-grid absolute inset-0 opacity-28" />
      <div
        className="absolute left-1/2 top-1/2 h-[560px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(ellipse, color-mix(in oklch, var(--color-keppel-300) 17%, transparent), transparent 70%)" }}
      />

      <svg viewBox="0 0 1240 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-60">
        <defs>
          <linearGradient id="heroLand" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="var(--color-keppel-100)" stopOpacity=".56" />
            <stop offset="1" stopColor="var(--color-baltic-sea-800)" stopOpacity=".3" />
          </linearGradient>
          <filter id="heroSignalGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g fill="url(#heroLand)" stroke="var(--color-keppel-400)" strokeOpacity=".18" strokeWidth="1.3">
          <path d="M38 152l63-81 89-29 73 23 34 52-44 38-11 64-64 38-27 68-47-11-27-67-59-38z" />
          <path d="M237 316l49 25 39 78-21 90-36 61-29-61 10-72-39-61z" />
          <path d="M394 91l66-35 95 13 38 34-36 36-59-10-23 38-61-13z" />
          <path d="M459 185l77-25 74 43 23 68-43 122-65 88-42-55 5-87-47-67z" />
          <path d="M576 91l142-60 197 27 119 79-38 60-96 15-46 61-78-13-55-56-88-15-48-46z" />
          <path d="M890 331l71-31 73 43-23 70-78 21-61-45z" />
        </g>

        <g fill="none" stroke="var(--color-keppel-500)" strokeLinecap="round">
          {routes.map((route) => (
            <g key={route.path}>
              <path d={route.path} strokeOpacity=".12" strokeWidth="1.8" />
              <path d={route.path} className="traffic-route" strokeWidth="2.5" pathLength="100" style={{ animationDelay: route.delay }} />
            </g>
          ))}
        </g>

        {nodes.map((node) => (
          <g key={`${node.cx}-${node.cy}`}>
            <circle cx={node.cx} cy={node.cy} r="15" className="traffic-node-ring" fill="none" stroke="var(--color-keppel-500)" strokeWidth="1.3" style={{ animationDelay: node.delay }} />
            <circle cx={node.cx} cy={node.cy} r="4.5" fill="var(--color-keppel-600)" fillOpacity=".85" filter="url(#heroSignalGlow)" />
          </g>
        ))}
      </svg>

      {signals.map((signal, index) => (
        <div
          key={signal.label}
          className={`traffic-signal absolute hidden items-center gap-2 border border-[var(--color-keppel-300)]/22 bg-[var(--card)]/48 px-2.5 py-2 shadow-sm backdrop-blur-md md:flex ${signal.className}`}
          style={{ animationDelay: `${index * -1.4}s` }}
        >
          <span className="traffic-live-dot h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-500)]" />
          <span className="font-mono text-[9px] uppercase text-[var(--color-baltic-sea-300)]">{signal.label}</span>
          <span className="font-mono text-[8px] text-[var(--color-keppel-700)]">{signal.region}</span>
        </div>
      ))}

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,color-mix(in_oklch,var(--background)_36%,transparent)_55%,var(--background)_100%)]" />
    </div>
  )
}