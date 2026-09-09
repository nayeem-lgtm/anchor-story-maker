"use client";

import { useEffect, useState } from "react";
import { CheckCircle, PhoneCall, UserPlus, ShieldCheck } from "@phosphor-icons/react/dist/ssr";

/**
 * LeadConveyorGraphic — a live intake conveyor: raw demand chips travel down
 * three lanes, cross a scanning beam that stamps consent, and land in the
 * buyer tray. Deliberately different from the converging-node diagrams used
 * elsewhere on the site.
 */
export function LeadConveyorGraphic() {
  const lanes = [
    {
      label: "Health / ACA",
      duration: "18s",
      chips: ["ZIP 94110 · age 41", "family of 4 · SEP", "ZIP 30303 · age 33", "subsidy check"],
    },
    {
      label: "Medicare",
      duration: "23s",
      chips: ["turning 65 · Nov", "Advantage compare", "ZIP 85008 · Part D", "AEP window"],
    },
    {
      label: "Auto / Home",
      duration: "20s",
      chips: ["rate increase · switch", "new vehicle · bind", "homeowner bundle", "6-mo policy end"],
    },
  ];

  const [verified, setVerified] = useState(3128);
  useEffect(() => {
    const id = setInterval(() => setVerified((n) => n + 1), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="insurance-animate relative overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/70 p-4 sm:p-6">
      {/* header strip */}
      <div className="relative z-20 mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-baltic-sea-300)]">
          <span className="h-2 w-2 rounded-full bg-[var(--color-keppel-400)] animate-pulse" />
          Live intake · consent scanner running
        </div>
        <div className="flex items-center gap-2 rounded-full border border-[var(--color-keppel-700)]/50 bg-[var(--color-keppel-950)]/60 px-3 py-1 text-xs text-[var(--color-keppel-300)]">
          <ShieldCheck weight="fill" className="h-3.5 w-3.5" />
          <span className="font-semibold tabular-nums text-[var(--color-baltic-sea-100)]">
            {verified.toLocaleString()}
          </span>
          verified this hour
        </div>
      </div>

      <div className="relative">
        {/* scanning beam */}
        <div
          className="pointer-events-none absolute inset-y-0 left-[38%] z-10 w-16 -translate-x-1/2"
          aria-hidden
        >
          <div className="mx-auto h-full w-px bg-gradient-to-b from-transparent via-[var(--color-keppel-400)] to-transparent" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--color-keppel-500)_0%,transparent_70%)] opacity-25" />
        </div>

        {/* lanes */}
        <div className="relative space-y-3 overflow-hidden">
          {lanes.map((lane, li) => (
            <div key={lane.label} className="relative">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-baltic-sea-500)]">
                  {lane.label}
                </span>
                <span className="text-[10px] text-[var(--color-baltic-sea-600)]">lane {li + 1}</span>
              </div>
              <div className="relative overflow-hidden rounded-xl border border-[var(--color-baltic-sea-800)]/80 bg-[var(--color-baltic-sea-900)]/40 py-2">
                <div
                  className="flex w-max gap-2 pl-2"
                  style={{
                    animation: `lane-drift ${lane.duration} linear infinite`,
                    animationDelay: `-${li * 3}s`,
                  }}
                >
                  {[...lane.chips, ...lane.chips].map((chip, i) => (
                    <span
                      key={`${chip}-${i}`}
                      className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--color-baltic-sea-700)]/70 bg-[var(--color-baltic-sea-950)]/90 px-3 py-1.5 text-[11px] text-[var(--color-baltic-sea-300)]"
                    >
                      {li === 1 ? (
                        <PhoneCall weight="fill" className="h-3 w-3 text-[var(--color-keppel-400)]" />
                      ) : (
                        <UserPlus weight="fill" className="h-3 w-3 text-[var(--color-keppel-400)]" />
                      )}
                      {chip}
                      <CheckCircle
                        weight="fill"
                        className="h-3 w-3 text-[var(--color-keppel-300)]"
                        style={{
                          animation: `stamp-pop ${lane.duration} linear infinite`,
                          animationDelay: `-${li * 3 + i * 0.4}s`,
                        }}
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* delivery tray */}
        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-[var(--color-baltic-sea-100)]">
              Delivered to your team in real time
            </p>
            <p className="mt-0.5 text-xs text-[var(--color-baltic-sea-400)]">
              API · ping/post · CRM · warm transfer — TCPA opt-in on every record
            </p>
          </div>
          <div className="flex gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="h-8 w-2 rounded-full bg-[var(--color-keppel-400)]"
                style={{
                  animation: "ledger-tick 2.4s ease-in-out infinite",
                  animationDelay: `${i * 0.18}s`,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * ConsentLedgerGraphic — a running compliance ledger: each record ticks
 * through its checks in sequence with a live certificate readout.
 */
export function ConsentLedgerGraphic() {
  const rows = [
    { id: "RC-88214", check: "TCPA opt-in captured", meta: "timestamp + IP" },
    { id: "RC-88215", check: "TrustedForm certificate", meta: "cert stored 90d" },
    { id: "RC-88216", check: "Jornaya LeadiD match", meta: "session verified" },
    { id: "RC-88217", check: "QA screening passed", meta: "intent confirmed" },
    { id: "RC-88218", check: "Freshness under 60s", meta: "routed live" },
  ];

  return (
    <div className="insurance-animate rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/70 p-5">
      <div className="mb-4 flex items-center justify-between border-b border-[var(--color-baltic-sea-800)] pb-3">
        <p className="text-sm font-semibold text-[var(--color-baltic-sea-100)]">Consent ledger</p>
        <span className="text-[11px] font-medium text-[var(--color-keppel-300)]">auditable · per record</span>
      </div>
      <div className="space-y-2.5">
        {rows.map((r, i) => (
          <div
            key={r.id}
            className="flex items-center gap-3 rounded-xl border border-[var(--color-baltic-sea-800)]/70 bg-[var(--color-baltic-sea-900)]/40 px-3 py-2.5"
            style={{ animation: "ledger-tick 5s ease-in-out infinite", animationDelay: `${i * 0.6}s` }}
          >
            <CheckCircle weight="fill" className="h-4 w-4 shrink-0 text-[var(--color-keppel-400)]" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-[var(--color-baltic-sea-100)]">{r.check}</p>
              <p className="text-[10px] text-[var(--color-baltic-sea-500)]">{r.meta}</p>
            </div>
            <span className="shrink-0 font-mono text-[10px] text-[var(--color-baltic-sea-600)]">{r.id}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 h-1 overflow-hidden rounded-full bg-[var(--color-baltic-sea-800)]">
        <div
          className="h-full w-1/3 rounded-full bg-[var(--color-keppel-400)]"
          style={{ animation: "lane-drift 6s linear infinite" }}
        />
      </div>
    </div>
  );
}
