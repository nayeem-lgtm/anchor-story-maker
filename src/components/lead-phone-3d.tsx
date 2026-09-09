"use client"

import { useEffect, useRef, useState } from "react"
import {
  Phone,
  ShieldCheck,
  SolarPanel,
  Stethoscope,
  Coins,
  Wrench,
  Car,
  CellSignalFull,
  WifiHigh,
  BatteryFull,
  PhoneX,
  type Icon,
} from "@phosphor-icons/react"

type Notif = {
  id: number
  icon: Icon
  title: string
  body: string
  time: string
  kind: "call" | "lead"
}

const TEMPLATES: Omit<Notif, "id">[] = [
  { icon: Phone, title: "Inbound call", body: "Final Expense · TX · 42s", time: "now", kind: "call" },
  { icon: SolarPanel, title: "New lead", body: "Solar · CA · verified", time: "1m", kind: "lead" },
  { icon: Stethoscope, title: "Inbound call", body: "Medicare · AZ · 68s", time: "2m", kind: "call" },
  { icon: Coins, title: "New lead", body: "Debt Relief · FL · verified", time: "3m", kind: "lead" },
  { icon: Wrench, title: "New lead", body: "HVAC · OH · verified", time: "4m", kind: "lead" },
  { icon: ShieldCheck, title: "Inbound call", body: "Insurance · GA · 55s", time: "5m", kind: "lead" },
  { icon: Car, title: "New lead", body: "Auto · NC · verified", time: "6m", kind: "lead" },
]

export function LeadPhone3D() {
  const nextId = useRef(TEMPLATES.length)
  const [notifs, setNotifs] = useState<Notif[]>(() =>
    TEMPLATES.slice(0, 3).map((t, i) => ({ ...t, id: i }))
  )

  useEffect(() => {
    const t = setInterval(() => {
      const tpl = TEMPLATES[Math.floor(Math.random() * TEMPLATES.length)]
      nextId.current += 1
      setNotifs((prev) => [{ ...tpl, id: nextId.current }, ...prev].slice(0, 3))
    }, 2600)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      className="relative w-full max-w-[272px] select-none"
      style={{ perspective: "1600px" }}
      aria-label="Live leads and calls arriving on a phone"
    >
      {/* Ambient glow behind the device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--color-keppel-400) 26%, transparent) 0%, transparent 70%)",
        }}
      />

      {/* Signal rings */}
      <div
        aria-hidden="true"
        className="hero-animate pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-keppel-400)]/20"
        style={{ animation: "phone-ring 5s ease-out infinite" }}
      />
      <div
        aria-hidden="true"
        className="hero-animate pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-keppel-400)]/20"
        style={{ animation: "phone-ring 5s ease-out 2.5s infinite" }}
      />

      <div
        className="hero-animate relative will-change-transform"
        style={{
          transformStyle: "preserve-3d",
          animation: "phone-float 11s ease-in-out infinite",
        }}
      >
        {/* Titanium frame */}
        <div
          className="relative rounded-[2.9rem] p-[2px]"
          style={{
            background:
              "linear-gradient(145deg, var(--color-keppel-100) 0%, var(--color-keppel-500) 18%, var(--color-baltic-sea-100) 42%, var(--color-keppel-700) 62%, var(--color-baltic-sea-800) 82%, var(--color-baltic-sea-200) 100%)",
            boxShadow:
              "0 50px 90px -32px color-mix(in oklch, var(--color-baltic-sea-50) 78%, transparent), 0 0 70px -24px color-mix(in oklch, var(--color-keppel-500) 55%, transparent)",
          }}
        >
          {/* Side buttons */}
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-[22%] h-7 w-[3px] rounded-l-sm"
            style={{ background: "linear-gradient(to right, var(--color-keppel-200), var(--color-baltic-sea-100))" }}
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-[32%] h-12 w-[3px] rounded-l-sm"
            style={{ background: "linear-gradient(to right, var(--color-keppel-200), var(--color-baltic-sea-100))" }}
          />
          <span
            aria-hidden="true"
            className="absolute -left-[3px] top-[47%] h-12 w-[3px] rounded-l-sm"
            style={{ background: "linear-gradient(to right, var(--color-keppel-200), var(--color-baltic-sea-100))" }}
          />
          <span
            aria-hidden="true"
            className="absolute -right-[3px] top-[36%] h-16 w-[3px] rounded-r-sm"
            style={{ background: "linear-gradient(to left, var(--color-keppel-200), var(--color-baltic-sea-100))" }}
          />

          {/* Inner bezel */}
          <div className="rounded-[2.8rem] bg-[var(--color-baltic-sea-50)] p-[7px]">
            <div
              className="relative aspect-[9/19.5] overflow-hidden rounded-[2.4rem]"
               style={{ background: "var(--color-baltic-sea-100)" }}
            >
              {/* Wallpaper */}
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(130% 75% at 50% -12%, var(--color-keppel-500) 0%, transparent 62%), radial-gradient(110% 65% at 18% 112%, var(--color-keppel-700) 0%, transparent 66%)",
                }}
              />

              {/* Glass reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-30"
                style={{
                  background:
                    "linear-gradient(118deg, color-mix(in oklch, var(--color-keppel-50) 16%, transparent) 0%, color-mix(in oklch, var(--color-keppel-50) 4%, transparent) 26%, transparent 46%, transparent 72%, color-mix(in oklch, var(--color-keppel-50) 7%, transparent) 100%)",
                }}
              />

              {/* Status bar */}
              <div className="relative z-20 flex items-center justify-between px-6 pt-3.5 text-[10px] font-semibold text-white">
                <span className="tracking-tight">9:41</span>
                <span className="flex items-center gap-1 opacity-90">
                  <CellSignalFull size={12} weight="fill" aria-hidden="true" />
                  <WifiHigh size={12} weight="fill" aria-hidden="true" />
                  <BatteryFull size={14} weight="fill" aria-hidden="true" />
                </span>
              </div>

              {/* Dynamic island */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 top-2.5 z-40 flex h-[26px] w-[86px] -translate-x-1/2 items-center justify-end rounded-full bg-[var(--color-baltic-sea-50)] pr-2.5"
              >
                <span className="h-[7px] w-[7px] rounded-full bg-[#0d1a1c] ring-1 ring-white/10" />
              </div>

              {/* Lock-screen content */}
              <div className="relative z-20 px-3 pb-4">
                <div className="mt-7 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/50">
                    Wednesday, Sep 10
                  </p>
                  <p className="mt-0.5 text-4xl font-light leading-none text-white">9:41</p>
                </div>

                {/* Incoming call card */}
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/10 p-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="hero-animate flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-keppel-500)] text-white"
                      style={{ animation: "phone-pulse 1.6s ease-in-out infinite" }}
                      aria-hidden="true"
                    >
                      <Phone size={16} weight="fill" />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold text-white">
                        RAY Advertising
                      </span>
                      <span className="block truncate text-[10px] text-white/60">
                        Incoming call · routing to buyer
                      </span>
                    </span>
                  </div>
                  <div className="mt-2.5 flex gap-2">
                    <span className="flex flex-1 items-center justify-center gap-1 rounded-full bg-[#ff3b30] py-1.5 text-[10px] font-semibold text-white">
                      <PhoneX size={11} weight="fill" aria-hidden="true" /> Decline
                    </span>
                    <span className="flex flex-1 items-center justify-center gap-1 rounded-full bg-[#34c759] py-1.5 text-[10px] font-semibold text-white">
                      <Phone size={11} weight="fill" aria-hidden="true" /> Accept
                    </span>
                  </div>
                </div>

                {/* Notification stack */}
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {notifs.map((n, i) => (
                    <li
                      key={n.id}
                      className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.08] px-2 py-2 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-500"
                      style={{ opacity: Math.max(0.45, 1 - i * 0.22) }}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                          n.kind === "call"
                            ? "bg-[var(--color-keppel-500)] text-white"
                            : "bg-white/15 text-[var(--color-keppel-200)]"
                        }`}
                        aria-hidden="true"
                      >
                        <n.icon size={14} weight="fill" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[10px] font-semibold text-white">
                          {n.title}
                        </span>
                        <span className="block truncate text-[9px] text-white/60">{n.body}</span>
                      </span>
                      <span className="shrink-0 text-[9px] text-white/40">{n.time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Home indicator */}
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-1/2 z-30 h-[4px] w-[92px] -translate-x-1/2 rounded-full bg-white/70"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
