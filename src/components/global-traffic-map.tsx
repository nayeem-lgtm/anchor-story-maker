import { ArrowUpRight, Broadcast, GlobeHemisphereWest } from "@phosphor-icons/react/dist/ssr"

const routes = [
  { path: "M92 134 Q154 42 232 117", delay: "0s" },
  { path: "M232 117 Q308 42 372 102", delay: "-1.4s" },
  { path: "M232 117 Q302 150 345 171", delay: "-2.8s" },
  { path: "M92 134 Q208 204 345 171", delay: "-4.2s" },
]

const nodes = [
  { cx: 92, cy: 134, label: "US", value: "42%", delay: "0s" },
  { cx: 232, cy: 117, label: "EU", value: "31%", delay: "-.8s" },
  { cx: 372, cy: 102, label: "APAC", value: "18%", delay: "-1.6s" },
  { cx: 345, cy: 171, label: "MEA", value: "9%", delay: "-2.4s" },
]

export function GlobalTrafficMap() {
  return (
    <div className="relative w-full max-w-[440px] select-none" aria-label="Animated global traffic map showing live demand routes">
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -z-10 h-[310px] w-[410px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, color-mix(in oklch, var(--color-keppel-400) 24%, transparent), transparent 70%)" }}
      />

      <div className="traffic-map-shell relative overflow-hidden rounded-lg border border-[var(--color-keppel-300)]/35 bg-[var(--card)]/72 p-3 shadow-2xl backdrop-blur-xl sm:p-4">
        <div className="mb-3 flex items-center justify-between border-b border-[var(--color-baltic-sea-700)]/70 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[var(--color-keppel-100)] text-[var(--color-keppel-600)]">
              <GlobeHemisphereWest size={18} weight="duotone" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--color-baltic-sea-100)]">Global traffic</p>
              <p className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-baltic-sea-400)]">Live demand network</p>
            </div>
          </div>
          <span className="flex items-center gap-1.5 rounded-full bg-[var(--color-keppel-100)] px-2 py-1 font-mono text-[9px] font-semibold uppercase text-[var(--color-keppel-700)]">
            <span className="traffic-live-dot h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-500)]" /> Live
          </span>
        </div>

        <div className="relative aspect-[1.55/1] overflow-hidden rounded-md bg-[var(--color-keppel-50)]/55">
          <div aria-hidden="true" className="traffic-map-grid absolute inset-0 opacity-55" />
          <svg viewBox="0 0 460 260" className="absolute inset-0 h-full w-full" role="img" aria-label="Traffic moving between North America, Europe, Asia and Africa">
            <defs>
              <linearGradient id="land" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="var(--color-keppel-100)" />
                <stop offset="1" stopColor="var(--color-baltic-sea-800)" />
              </linearGradient>
              <filter id="signalGlow" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
              </filter>
            </defs>

            <g fill="url(#land)" stroke="var(--color-keppel-300)" strokeOpacity=".35" strokeWidth="1">
              <path d="M30 79l23-30 35-12 29 9 13 20-17 14-4 25-24 14-10 25-18-4-10-26-22-14z" />
              <path d="M105 151l19 10 15 30-8 36-14 24-11-24 4-29-15-24z" />
              <path d="M181 55l26-14 38 5 15 13-14 14-23-4-9 15-24-5z" />
              <path d="M207 92l31-10 30 17 9 27-17 49-26 35-17-22 2-35-19-27z" />
              <path d="M252 55l57-24 78 11 47 31-15 24-38 6-18 24-31-5-22-22-35-6-19-18z" />
              <path d="M365 179l28-12 29 17-9 28-31 8-24-18z" />
            </g>

            <g fill="none" stroke="var(--color-keppel-500)" strokeLinecap="round">
              {routes.map((route) => (
                <g key={route.path}>
                  <path d={route.path} strokeOpacity=".18" strokeWidth="1.5" />
                  <path d={route.path} className="traffic-route" strokeWidth="2" pathLength="100" style={{ animationDelay: route.delay }} />
                </g>
              ))}
            </g>

            {nodes.map((node) => (
              <g key={node.label}>
                <circle cx={node.cx} cy={node.cy} r="11" className="traffic-node-ring" fill="none" stroke="var(--color-keppel-500)" style={{ animationDelay: node.delay }} />
                <circle cx={node.cx} cy={node.cy} r="4" fill="var(--color-keppel-600)" filter="url(#signalGlow)" />
              </g>
            ))}
          </svg>

          <div className="absolute bottom-2 left-2 right-2 grid grid-cols-4 gap-1.5">
            {nodes.map((node) => (
              <div key={node.label} className="border border-[var(--color-keppel-200)]/80 bg-[var(--card)]/85 px-1.5 py-1.5 text-center shadow-sm backdrop-blur-sm">
                <span className="block font-mono text-[8px] text-[var(--color-baltic-sea-400)]">{node.label}</span>
                <span className="block text-[10px] font-semibold text-[var(--color-baltic-sea-100)]">{node.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[10px] text-[var(--color-baltic-sea-400)]">
            <Broadcast size={13} weight="fill" className="text-[var(--color-keppel-500)]" aria-hidden="true" />
            1,284 active signals
          </span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-[var(--color-keppel-700)]">
            +18.6% <ArrowUpRight size={11} weight="bold" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  )
}