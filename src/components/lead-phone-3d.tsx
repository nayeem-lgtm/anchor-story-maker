"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, UserPlus, ShieldCheck, SolarPanel, Stethoscope, Coins, Wrench, Car, type Icon } from "@phosphor-icons/react"

type Notif = {
  id: number
  icon: Icon
  title: string
  body: string
  kind: "call" | "lead"
}

const TEMPLATES: Omit<Notif, "id">[] = [
  { icon: Phone, title: "Inbound call", body: "Final Expense · TX · 42s", kind: "call" },
  { icon: SolarPanel, title: "New lead", body: "Solar · CA · verified", kind: "lead" },
  { icon: Stethoscope, title: "Inbound call", body: "Medicare · AZ · 68s", kind: "call" },
  { icon: Coins, title: "New lead", body: "Debt Relief · FL · verified", kind: "lead" },
  { icon: Wrench, title: "New lead", body: "HVAC · OH · verified", kind: "lead" },
  { icon: ShieldCheck, title: "Inbound call", body: "Insurance · GA · 55s", kind: "call" },
  { icon: Car, title: "New lead", body: "Auto · NC · verified", kind: "lead" },
]

export function LeadPhone3D() {
  const nextId = useRef(TEMPLATES.length)
  const [notifs, setNotifs] = useState<Notif[]>(() =>
    TEMPLATES.slice(0, 4).map((t, i) => ({ ...t, id: i }))
  )

  useEffect(() => {
    const t = setInterval(() => {
      const tpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)]
      nextId.current += 1
      setNotifs((prev) => [{ ...tpl, id: nextId.current }, ...prev].slice(0, 4))
    }, 2200)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      className="relative w-full max-w-[280px] select-none"
      style={{ perspective: "1400px" }}
      aria-label="Live leads and calls arriving on a phone"
    >
      {/* Ambient glow behind the device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--color-keppel-400) 32%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Orbiting ring signals */}
      <div
        aria-hidden="true"
        className="hero-animate pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-keppel-400)]/20"
        style={{ animation: "phone-ring 4.5s ease-out infinite" }}
      />
      <div
        aria-hidden="true"
        className="hero-animate pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-keppel-400)]/20"
        style={{ animation: "phone-ring 4.5s ease-out 2.2s infinite" }}
      />

      <div
        className="hero-animate relative will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          animation: "phone-float 9s ease-in-out infinite",
        }}
      >
        {/* Device body — curved edges, glass sheen */}
        <div
          className="relative rounded-[2.75rem] p-[3px]"
          style={{
            background:
              "linear-gradient(150deg, color-mix(in oklch, var(--color-keppel-300) 55%, transparent), color-mix(in oklch, var(--color-baltic-sea-800) 60%, transparent) 45%, color-mix(in oklch, var(--color-keppel-500) 45%, transparent))",
            boxShadow:
              "0 45px 90px -30px rgba(0,0,0,0.75), 0 0 70px -20px color-mix(in oklch, var(--color-keppel-500) 60%, transparent)",
          }}
        >
          <div className="relative overflow-hidden rounded-[2.6rem] bg-[var(--color-baltic-sea-950)]">
            {/* screen curvature highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 rounded-[2.6rem]"
              style={{
                background:
                  "linear-gradient(115deg, rgba(255,255,255,0.16) 0%, transparent 32%, transparent 68%, rgba(255,255,255,0.07) 100%)",
              }}
            />

            {/* notch */}
            <div className="relative z-10 flex justify-center pt-3">
              <div className="h-1.5 w-16 rounded-full bg-[var(--color-baltic-sea-800)]" />
            </div>

            {/* Screen */}
            <div className="relative px-3.5 pb-5 pt-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-widest text-[var(--color-keppel-300)]">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-keppel-400)] opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-400)]" />
                  </span>
                  RAY DELIVERY
                </span>
                <span className="font-mono text-[10px] text-[var(--color-baltic-sea-500)]">now</span>
              </div>

              <ul className="flex flex-col gap-2">
                {notifs.map((n, i) => (
                  <li
                    key={n.id}
                    className="flex items-center gap-2.5 rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/70 px-2.5 py-2.5 backdrop-blur-sm animate-in fade-in slide-in-from-top-3 duration-500"
                    style={{ opacity: Math.max(0.35, 1 - i * 0.2) }}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                        n.kind === "call"
                          ? "bg-[var(--color-keppel-500)] text-[var(--color-keppel-950)]"
                          : "bg-[var(--color-baltic-sea-800)] text-[var(--color-keppel-300)]"
                      }`}
                      aria-hidden="true"
                    >
                      <n.icon size={16} weight="fill" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold text-[var(--color-baltic-sea-50)]">
                        {n.title}
                      </span>
                      <span className="block truncate text-[10px] text-[var(--color-baltic-sea-400)]">
                        {n.body}
                      </span>
                    </span>
                    {n.kind === "lead" && (
                      <UserPlus
                        size={12}
                        weight="fill"
                        className="ml-auto shrink-0 text-[var(--color-keppel-400)]"
                        aria-hidden="true"
                      />
                    )}
                  </li>
                ))}
              </ul>

              {/* Answer bar */}
              <div className="mt-4 flex items-center justify-between rounded-2xl border border-[var(--color-keppel-400)]/30 bg-[var(--color-keppel-500)]/10 px-3 py-2.5">
                <span className="text-[11px] font-medium text-[var(--color-keppel-300)]">
                  Routing to buyer
                </span>
                <span
                  className="hero-animate flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-keppel-500)] text-[var(--color-keppel-950)]"
                  style={{ animation: "phone-pulse 1.8s ease-in-out infinite" }}
                  aria-hidden="true"
                >
                  <Phone size={14} weight="fill" />
                </span>
              </div>

              <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--color-baltic-sea-800)]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
