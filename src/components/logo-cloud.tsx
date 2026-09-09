"use client"

import type React from "react"

const GoogleLogo = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" /></svg>
const MetaLogo = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M6.915 4.03c-1.968 0-3.683 1.28-4.871 3.113C.704 9.208 0 11.883 0 14.449c0 3.536 1.423 5.521 4.439 5.521 2.66 0 4.095-2.118 7.57-8.428 3.264 5.359 4.487 8.428 7.865 8.428 2.829 0 4.126-1.867 4.126-5.56 0-5.66-2.96-10.38-6.8-10.38-2.021 0-3.743 1.671-5.153 3.538C10.402 5.49 8.915 4.03 6.915 4.03zm.061 2.606c1.316 0 2.321 1.028 3.807 3.025-2.849 4.378-4.672 7.721-6.343 7.721-1.08 0-1.847-1.02-1.847-2.84 0-4.113 1.873-7.906 4.383-7.906zm10.1-.553c2.724 0 4.638 4.12 4.638 8.399 0 1.906-.557 2.9-1.839 2.9-1.568 0-2.698-2.07-5.113-6.39 1.112-1.76 1.503-2.468 2.314-3.47.688-.85 1.318-1.439 2-1.439z" /></svg>
const PlayLogo = () => <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.5 15.6V8.4L15.8 12l-6.3 3.6z" /></svg>

type Partner = { name: string; icon?: React.ReactNode }

const PARTNERS: Partner[] = [
  { name: "Google", icon: <GoogleLogo /> },
  { name: "Meta", icon: <MetaLogo /> },
  { name: "Taboola" },
  { name: "MGID" },
  { name: "RevContent" },
  { name: "Xevio" },
  { name: "TikTok" },
  { name: "YouTube", icon: <PlayLogo /> },
  { name: "Pinterest" },
  { name: "Microsoft" },
]

function PartnerRail() {
  return (
    <div className="flex shrink-0 items-center gap-12 pr-12 sm:gap-16 sm:pr-16">
      {PARTNERS.map((partner) => (
        <div key={partner.name} className="flex shrink-0 items-center gap-2 text-[15px] font-semibold text-[var(--color-baltic-sea-300)] transition-colors duration-300 hover:text-[var(--color-keppel-600)]">
          {partner.icon && <span className="text-[var(--color-keppel-500)]">{partner.icon}</span>}
          <span>{partner.name}</span>
        </div>
      ))}
    </div>
  )
}

export function LogoCloud() {
  return (
    <section className="border-y border-[var(--color-baltic-sea-800)] py-10 sm:py-12" aria-label="Trusted marketing partners">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col items-center gap-7">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-keppel-600)]">Marketing Partners</p>
          <div className="partner-rail relative w-full overflow-hidden py-2">
            <div className="partner-marquee flex w-max items-center">
              <PartnerRail />
              <div aria-hidden="true"><PartnerRail /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}