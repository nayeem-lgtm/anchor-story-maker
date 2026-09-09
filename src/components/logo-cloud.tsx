"use client"

import type React from "react"

const GoogleLogo = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>
const MetaLogo = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 3.536 1.423 5.521 4.439 5.521 2.66 0 4.095-2.118 7.57-8.428 3.264 5.359 4.487 8.428 7.865 8.428 2.829 0 4.126-1.867 4.126-5.56 0-5.66-2.96-10.38-6.8-10.38-2.021 0-3.743 1.671-5.153 3.538C10.402 5.49 8.915 4.03 6.915 4.03zm.061 2.606c1.316 0 2.321 1.028 3.807 3.025-2.849 4.378-4.672 7.721-6.343 7.721-1.08 0-1.847-1.02-1.847-2.84 0-4.113 1.873-7.906 4.383-7.906zm10.1-.553c2.724 0 4.638 4.12 4.638 8.399 0 1.906-.557 2.9-1.839 2.9-1.568 0-2.698-2.07-5.113-6.39 1.112-1.76 1.503-2.468 2.314-3.47.688-.85 1.318-1.439 2-1.439z" /></svg>
const PlayLogo = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4L15.8 12l-6.3 3.6z" /></svg>

type Partner = { name: string; icon?: React.ReactNode; x: number; y: number; delay: string }

const PARTNERS: Partner[] = [
  { name: "Google", icon: <GoogleLogo />, x: 10, y: 19, delay: "0s" },
  { name: "Meta", icon: <MetaLogo />, x: 29, y: 8, delay: "-1.4s" },
  { name: "Taboola", x: 71, y: 8, delay: "-2.8s" },
  { name: "MGID", x: 90, y: 19, delay: "-4.2s" },
  { name: "RevContent", x: 7, y: 72, delay: "-3.5s" },
  { name: "Xevio", x: 28, y: 88, delay: "-1.8s" },
  { name: "TikTok", x: 72, y: 88, delay: "-5s" },
  { name: "YouTube", icon: <PlayLogo />, x: 93, y: 72, delay: "-2.2s" },
  { name: "Pinterest", x: 11, y: 45, delay: "-4.8s" },
  { name: "Microsoft", x: 89, y: 45, delay: "-0.8s" },
]

export function LogoCloud() {
  return (
    <section className="border-t border-[var(--color-baltic-sea-900)] py-20" aria-label="Trusted marketing partners">
      <div className="mx-auto max-w-[1400px] px-2.5 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[var(--color-keppel-500)]">Marketing Partners</p>
          <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] sm:text-4xl">One connected growth network</h2>
        </div>

        <div className="partner-network relative mx-auto mt-10 hidden aspect-[2/1] w-full max-w-6xl overflow-hidden rounded-[2rem] border border-[var(--color-baltic-sea-800)] bg-[var(--card)]/60 sm:block">
          <div className="partner-network-grid absolute inset-0" aria-hidden="true" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
            {PARTNERS.map((partner, index) => (
              <g key={partner.name}>
                <path className="partner-connection" style={{ animationDelay: `${index * -0.55}s` }} d={`M500 250 Q ${500 + (partner.x - 50) * 4} ${250 + (partner.y - 50) * 1.1}, ${partner.x * 10} ${partner.y * 5}`} />
                <circle className="partner-pulse" style={{ animationDelay: `${index * -0.55}s` }} r="3">
                  <animateMotion dur="4.8s" repeatCount="indefinite" path={`M500 250 Q ${500 + (partner.x - 50) * 4} ${250 + (partner.y - 50) * 1.1}, ${partner.x * 10} ${partner.y * 5}`} />
                </circle>
              </g>
            ))}
          </svg>

          <div className="partner-core absolute left-1/2 top-1/2 z-20 flex h-36 w-36 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-keppel-400)]/40 bg-[var(--card)] shadow-xl">
            <span className="absolute inset-3 rounded-full border border-dashed border-[var(--color-keppel-400)]/40" aria-hidden="true" />
            <img src="/images/ray-logo.png" alt="RAY Advertising" className="relative w-[72%] object-contain" />
          </div>

          {PARTNERS.map((partner) => (
            <div key={partner.name} className="partner-node absolute z-10 -translate-x-1/2 -translate-y-1/2" style={{ left: `${partner.x}%`, top: `${partner.y}%`, animationDelay: partner.delay }}>
              <div className="flex min-w-28 items-center justify-center gap-2 rounded-lg border border-[var(--color-baltic-sea-700)] bg-[var(--card)]/90 px-3 py-2.5 text-sm font-semibold text-[var(--color-baltic-sea-200)] shadow-sm backdrop-blur-md">
                {partner.icon && <span className="text-[var(--color-keppel-500)]">{partner.icon}</span>}
                {partner.name}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2 sm:hidden">
          {PARTNERS.map((partner, index) => (
            <div key={partner.name} className="partner-node flex items-center gap-2 rounded-lg border border-[var(--color-baltic-sea-700)] bg-[var(--card)]/90 px-3 py-3 text-sm font-semibold text-[var(--color-baltic-sea-200)]" style={{ animationDelay: `${index * -0.45}s` }}>
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[var(--color-keppel-900)] text-[var(--color-keppel-500)]">{partner.icon ?? <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-500)]" />}</span>
              {partner.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}