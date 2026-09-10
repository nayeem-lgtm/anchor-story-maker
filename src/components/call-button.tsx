"use client"

import { PhoneCall } from "@phosphor-icons/react/dist/ssr"

const PHONE_DISPLAY = "(888) 870-9196"
const PHONE_HREF = "tel:+18888709196"

/**
 * Signal-pulse call button: a compact handset dial that emits live radar rings
 * and expands on hover/focus to reveal the number.
 */
export function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={PHONE_HREF}
      aria-label={`Call RAY Advertising at ${PHONE_DISPLAY}`}
      className={`group relative flex h-11 items-center rounded-full border border-[var(--color-keppel-400)]/40 bg-[var(--color-keppel-400)]/10 pl-1 pr-1 backdrop-blur-md transition-all duration-500 ease-out hover:border-[var(--color-keppel-400)] hover:bg-[var(--color-keppel-400)]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-keppel-400)]/50 ${className}`}
    >
      {/* radar rings */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-1 top-1 h-9 w-9 rounded-full border border-[var(--color-keppel-400)]/50 motion-safe:animate-ping"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute left-1 top-1 h-9 w-9 rounded-full bg-[var(--color-keppel-400)]/25 blur-md transition-opacity duration-500 group-hover:opacity-100 motion-safe:opacity-70"
      />

      {/* handset dial */}
      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] shadow-lg shadow-[var(--color-keppel-400)]/30 transition-transform duration-500 group-hover:rotate-[12deg]">
        <PhoneCall weight="fill" className="h-4 w-4" />
      </span>

      {/* number reveal */}
      <span className="relative z-10 grid overflow-hidden transition-[grid-template-columns] duration-500 ease-out [grid-template-columns:0fr] group-hover:[grid-template-columns:1fr] group-focus-visible:[grid-template-columns:1fr]">
        <span className="min-w-0 overflow-hidden">
          <span className="flex flex-col whitespace-nowrap px-3 leading-tight">
            <span className="flex items-center gap-1.5 text-[0.6rem] font-medium uppercase tracking-[0.16em] text-[var(--color-keppel-500)]">
              <span className="h-1 w-1 rounded-full bg-[var(--color-keppel-400)] motion-safe:animate-pulse" />
              Talk now
            </span>
            <span className="text-sm font-semibold tabular-nums text-[var(--color-baltic-sea-100)]">
              {PHONE_DISPLAY}
            </span>
          </span>
        </span>
      </span>
    </a>
  )
}
