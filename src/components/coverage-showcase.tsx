"use client";

import { useState } from "react";
import { Plus, Minus } from "@phosphor-icons/react/dist/ssr";

/* ------------------------------- data ------------------------------- */

const LINES = [
  {
    key: "health",
    name: "Health / ACA",
    tag: "Open enrollment & SEP",
    who: "Individuals and families shopping during open enrollment or right after a qualifying life event.",
    detail:
      "We build around enrollment deadlines and qualifying-event triggers, so your agents talk to people with a reason to buy this week — not a list that went cold in October.",
    formats: ["Live transfers", "Inbound calls", "Web leads"],
    stat: { value: "Under 60s", label: "avg. time to delivery" },
  },
  {
    key: "medicare",
    name: "Medicare",
    tag: "AEP-timed demand",
    who: "Seniors approaching or past 65 comparing Advantage, Supplement, and Part D options.",
    detail:
      "Volume is planned against the AEP calendar and age-in cohorts, with strict compliance screening on every senior conversation before it reaches a licensed agent.",
    formats: ["Live transfers", "Inbound calls", "Ping/post"],
    stat: { value: "Oct–Dec", label: "peak enrollment window" },
  },
  {
    key: "final-expense",
    name: "Final Expense",
    tag: "Same-day fresh",
    who: "Seniors seeking affordable burial and whole-life coverage for the people they leave behind.",
    detail:
      "Final expense demand decays fast, so records move to you the same day they're generated — exclusive by default, never quietly resold behind your back.",
    formats: ["Inbound calls", "Exclusive web leads"],
    stat: { value: "Exclusive", label: "never quietly resold" },
  },
  {
    key: "auto",
    name: "Auto",
    tag: "True switch intent",
    who: "Drivers comparing rates, reacting to a premium hike, switching carriers, or insuring a new vehicle.",
    detail:
      "We screen for real switch triggers — renewal increases, new vehicles, coverage lapses — so your quotes land on shoppers who are ready to bind, not browse.",
    formats: ["Live transfers", "Ping/post", "Web leads"],
    stat: { value: "Bind-ready", label: "shoppers, not browsers" },
  },
  {
    key: "home",
    name: "Home",
    tag: "Bundle & renewal",
    who: "Homeowners bundling policies, moving, or shopping after a renewal rate increase.",
    detail:
      "Filtered by ZIP, homeowner status, and property profile before delivery, so you only pay for households inside the territory and risk appetite you actually write.",
    formats: ["Inbound calls", "Web leads"],
    stat: { value: "Filtered", label: "by ZIP & homeowner status" },
  },
];

/* ----------------------------- component ----------------------------- */

export function CoverageShowcase() {
  const [open, setOpen] = useState<string | null>("health");

  return (
    <div className="overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/40">
      {LINES.map((line, i) => {
        const isOpen = open === line.key;
        return (
          <div
            key={line.key}
            className={`border-[var(--color-baltic-sea-800)] transition-colors duration-300 ${
              i > 0 ? "border-t" : ""
            } ${isOpen ? "bg-[var(--color-keppel-950)]/30" : "hover:bg-[var(--color-baltic-sea-900)]/30"}`}
          >
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : line.key)}
              aria-expanded={isOpen}
              className="flex w-full items-center gap-4 px-5 py-6 text-left sm:gap-8 sm:px-8"
            >
              <span
                className={`hidden w-10 shrink-0 text-sm font-semibold tabular-nums transition-colors sm:block ${
                  isOpen ? "text-[var(--color-keppel-400)]" : "text-[var(--color-baltic-sea-600)]"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-xl font-bold text-[var(--color-baltic-sea-100)] sm:text-2xl">
                  {line.name}
                </span>
                <span className="mt-1 block text-[11px] font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">
                  {line.tag}
                </span>
              </span>

              <span className="hidden max-w-xs flex-1 text-sm leading-relaxed text-[var(--color-baltic-sea-400)] lg:block">
                {line.who}
              </span>

              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 border-[var(--color-keppel-500)] bg-[var(--color-keppel-950)]/60 text-[var(--color-keppel-400)]"
                    : "border-[var(--color-baltic-sea-800)] text-[var(--color-baltic-sea-500)]"
                }`}
              >
                {isOpen ? (
                  <Minus weight="bold" className="h-4 w-4" />
                ) : (
                  <Plus weight="bold" className="h-4 w-4" />
                )}
              </span>
            </button>

            <div
              className={`grid transition-all duration-500 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-6 px-5 pb-8 sm:px-8 lg:grid-cols-[1.4fr_0.6fr] lg:pl-[4.5rem]">
                  <div>
                    <p className="max-w-2xl text-base leading-relaxed text-[var(--color-baltic-sea-300)]">
                      {line.detail}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[var(--color-baltic-sea-400)] lg:hidden">
                      {line.who}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {line.formats.map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40 px-3 py-1.5 text-xs font-medium text-[var(--color-keppel-300)]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="self-start rounded-2xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40 px-5 py-4">
                    <p className="text-2xl font-bold text-[var(--color-keppel-300)]">
                      {line.stat.value}
                    </p>
                    <p className="mt-1 text-xs text-[var(--color-baltic-sea-400)]">
                      {line.stat.label}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
