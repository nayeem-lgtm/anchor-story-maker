"use client"

import { PhoneCall } from "@phosphor-icons/react/dist/ssr"

const PHONE_DISPLAY = "(888) 870-9196"
const PHONE_HREF = "tel:+18888709196"

/**
 * Live-line call control: a solid keppel pill with a radar-pulsing handset,
 * an animated signal equalizer and the number always visible.
 */
export function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PHONE_HREF}
      aria-label={`Call RAY Advertising at ${PHONE_DISPLAY}`}
      className={`group relative flex h-12 items-center gap-3 overflow-hidden rounded-full border border-[var(--color-keppel-400)]/50 bg-[var(--color-keppel-400)]/12 py-1 pl-1 pr-5 backdrop-blur-md transition-all duration-500 ease-out hover:border-[var(--color-keppel-400)] hover:bg-[var(--color-keppel-400)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-keppel-400)]/50 ${className}`}
    >
      {/* sweeping shine */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[var(--color-keppel-200)]/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[420%]"
      />

      {/* handset dial + radar rings */}
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
        <span
          aria-hidden
          className="absolute inset-0 rounded-full border border-[var(--color-keppel-400)]/60 motion-safe:animate-ping"
        />
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-[var(--color-keppel-400)]/30 blur-md"
        />
        <span className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] shadow-lg shadow-[var(--color-keppel-400)]/40 transition-transform duration-500 group-hover:rotate-[14deg]">
          <PhoneCall weight="fill" className="h-[1.05rem] w-[1.05rem]" />
        </span>
      </span>

      {/* label + number */}
      <span className="relative z-10 flex flex-col whitespace-nowrap leading-tight text-left">
        <span className="flex items-center gap-1.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-[var(--color-keppel-500)]">
          <span className="h-1 w-1 rounded-full bg-[var(--color-keppel-400)] motion-safe:animate-pulse" />
          Line open
        </span>
        <span className="text-sm font-semibold tabular-nums text-[var(--color-baltic-sea-100)]">
          {PHONE_DISPLAY}
        </span>
      </span>

      {/* signal equalizer */}
      <span aria-hidden className="relative z-10 flex h-5 items-end gap-[3px]">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="w-[3px] rounded-full bg-[var(--color-keppel-400)]/80 motion-safe:animate-pulse"
            style={{
              height: `${6 + ((i * 5) % 13)}px`,
              animationDelay: `${i * 140}ms`,
              animationDuration: "1.2s",
            }}
          />
        ))}
      </span>
    </a>
  )
}
