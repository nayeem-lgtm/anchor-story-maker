"use client";

import { useEffect, useState } from "react";
import {
  CheckCircle,
  Crosshair,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Target,
} from "@phosphor-icons/react/dist/ssr";

const stroke = "var(--color-keppel-400)";
const dim = "var(--color-baltic-sea-700)";

/**
 * ServiceRadiusMap — a local coverage map: a dotted service grid with an
 * expanding radius around the contractor's shop and homeowner pins dropping
 * inside the ring as jobs come in.
 */
export function ServiceRadiusMap() {
  const matches = [
    { x: 104, y: 72, label: "Plumbing", distance: "4.2 mi", delay: "0s" },
    { x: 226, y: 70, label: "Roofing", distance: "9.8 mi", delay: "1.2s" },
    { x: 245, y: 150, label: "HVAC", distance: "12.5 mi", delay: "2.4s" },
    { x: 78, y: 157, label: "Windows", distance: "7.1 mi", delay: "3.6s" },
  ];

  const dots: { x: number; y: number }[] = [];
  for (let x = 24; x <= 300; x += 16) {
    for (let y = 28; y <= 200; y += 16) {
      const dx = (x - 160) / 140;
      const dy = (y - 112) / 92;
      if (dx * dx + dy * dy <= 1) dots.push({ x, y });
    }
  }

  return (
    <div className="home-animate relative overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/70 p-4 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--color-keppel-400)]">Buyer control 01</p>
          <h3 className="mt-1 text-lg font-semibold text-[var(--color-baltic-sea-100)]">Only buy jobs your crews can take</h3>
        </div>
        <Crosshair weight="duotone" className="h-7 w-7 shrink-0 text-[var(--color-keppel-400)]" />
      </div>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">
        Set the trade, territory and job value. The matching happens before an opportunity reaches your team.
      </p>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/35">
        <svg viewBox="0 0 320 226" className="w-full" role="img" aria-label="Buyer territory matching nearby home service opportunities">
          {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y + 5} r="1.3" fill={dim} opacity="0.6" />)}
          <path d="M160 117 C124 87 88 76 58 51 M160 117 C194 90 233 78 266 47 M160 117 C201 134 232 157 270 181 M160 117 C123 138 94 160 54 184" fill="none" stroke={stroke} strokeWidth="1" opacity="0.18" strokeDasharray="3 5" />
          <g transform="translate(160 117)">
            <circle r="91" fill="none" stroke={stroke} strokeWidth="1" opacity="0.22" strokeDasharray="3 7" />
            <circle className="buyer-radar-sweep" r="72" fill="none" stroke={stroke} strokeWidth="36" opacity="0.07" strokeDasharray="112 340" />
            <circle r="17" fill="var(--color-keppel-950)" stroke={stroke} strokeWidth="1.5" />
            <circle r="5" fill="var(--color-keppel-400)" />
            <text y="32" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--color-keppel-300)">YOUR CREW</text>
          </g>
          {matches.map((item, index) => (
            <g key={item.label} transform={`translate(${item.x} ${item.y})`}>
              <g className="buyer-match-node" style={{ animationDelay: item.delay }}>
                <circle r="14" fill="var(--color-baltic-sea-900)" stroke={stroke} strokeWidth="1" />
                <circle r="5" fill="var(--color-keppel-400)" />
                <text y="28" textAnchor="middle" fontSize="9" fontWeight="600" fill="var(--color-baltic-sea-200)">{item.label}</text>
                <text y="39" textAnchor="middle" fontSize="8" fill="var(--color-keppel-300)">{item.distance}</text>
                <circle r="20" fill="none" stroke={stroke} strokeWidth="1" className="buyer-match-ring" style={{ animationDelay: item.delay }} />
                <text y="4" textAnchor="middle" fontSize="7" fontWeight="700" fill="var(--color-keppel-950)" opacity="0">{index + 1}</text>
              </g>
            </g>
          ))}
        </svg>
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-[var(--color-keppel-700)]/50 bg-[var(--color-baltic-sea-950)]/90 px-2.5 py-1.5 text-[10px] font-semibold text-[var(--color-keppel-300)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-400)] animate-pulse" />
          SCANNING YOUR BUYING RULES
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {[['TRADE', 'Plumbing'], ['AREA', '≤ 25 miles'], ['JOB VALUE', '$500+']].map(([label, value]) => (
          <div key={label} className="rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/40 p-2.5">
            <p className="text-[9px] font-semibold text-[var(--color-baltic-sea-500)]">{label}</p>
            <p className="mt-1 text-xs font-semibold text-[var(--color-baltic-sea-100)]">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs font-medium text-[var(--color-keppel-300)]">
        <CheckCircle weight="fill" className="h-4 w-4" /> You control what counts as a qualified opportunity.
      </p>
    </div>
  );
}

/**
 * SpeedToLeadGauge — a plain-language race: how fast a screened homeowner
 * reaches your phone versus a form that sits in an inbox.
 */
export function SpeedToLeadGauge() {
  const checkpoints = [
    { icon: MapPin, label: "In your area", detail: "ZIP 96001" },
    { icon: Target, label: "Right job", detail: "Emergency plumbing" },
    { icon: ShieldCheck, label: "Consent verified", detail: "Permission recorded" },
  ];
  const [secs, setSecs] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSecs((s) => {
        const next = s >= 9 ? 0 : s + 1;
        return next;
      });
    }, 700);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="home-animate rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/70 p-4 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase text-[var(--color-keppel-400)]">Buyer control 02</p>
          <h3 className="mt-1 text-lg font-semibold text-[var(--color-baltic-sea-100)]">See why every call qualifies</h3>
        </div>
        <ShieldCheck weight="duotone" className="h-7 w-7 shrink-0 text-[var(--color-keppel-400)]" />
      </div>
      <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">A verified opportunity carries its qualification details with it, then connects while intent is highest.</p>

      <div className="relative mt-5 overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/35 p-4">
        <div className="absolute inset-y-0 left-0 w-px bg-[var(--color-keppel-400)]/30 buyer-scan-line" />
        <div className="buyer-passport rounded-xl border border-[var(--color-keppel-700)]/60 bg-[var(--color-baltic-sea-950)] p-4">
          <div className="flex items-center justify-between border-b border-dashed border-[var(--color-baltic-sea-700)] pb-3">
            <div>
              <p className="text-[9px] font-semibold uppercase text-[var(--color-baltic-sea-500)]">Opportunity passport</p>
              <p className="mt-1 text-sm font-semibold text-[var(--color-baltic-sea-100)]">Burst pipe repair</p>
            </div>
            <span className="rounded-full bg-[var(--color-keppel-900)] px-2.5 py-1 text-[10px] font-bold text-[var(--color-keppel-300)]">LIVE</span>
          </div>
          <div className="mt-3 space-y-2.5">
            {checkpoints.map((item, index) => (
              <div key={item.label} className="buyer-checkpoint flex items-center gap-3" style={{ animationDelay: `${index * 1.2}s` }}>
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-keppel-900)] text-[var(--color-keppel-300)]"><item.icon weight="fill" className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold text-[var(--color-baltic-sea-100)]">{item.label}</p>
                  <p className="truncate text-[10px] text-[var(--color-baltic-sea-500)]">{item.detail}</p>
                </div>
                <CheckCircle weight="fill" className="h-4 w-4 text-[var(--color-keppel-400)]" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-4 flex items-center gap-3">
          <div className="h-px flex-1 overflow-hidden bg-[var(--color-baltic-sea-700)]"><span className="buyer-signal block h-px bg-[var(--color-keppel-400)]" /></div>
          <span className="buyer-phone-ring flex h-11 w-11 items-center justify-center rounded-full bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)]"><PhoneCall weight="fill" className="h-5 w-5" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[var(--color-baltic-sea-100)]">Connected to your team</p>
            <p className="text-[10px] text-[var(--color-keppel-300)]">Live at {secs}s</p>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/40 p-3"><p className="text-[10px] text-[var(--color-baltic-sea-500)]">Your team receives</p><p className="mt-1 text-xs font-semibold text-[var(--color-baltic-sea-100)]">A ready-to-talk homeowner</p></div>
        <div className="rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/40 p-3"><p className="text-[10px] text-[var(--color-baltic-sea-500)]">You avoid</p><p className="mt-1 text-xs font-semibold text-[var(--color-baltic-sea-100)]">Bad area & wrong-job waste</p></div>
      </div>
    </div>
  );
}

/**
 * TradesMarquee — long-tail trades in motion. Two seamless rows drifting in
 * opposite directions, each chip gently bobbing on its own phase with a soft
 * shimmer sweep and a glowy hover. Pause on hover, click-to-ask.
 */
export function TradesMarquee({ onAsk }: { onAsk?: (trade: string) => void }) {
  const rowA = [
    "Kitchen Remodel",
    "Flooring",
    "Gutters",
    "Siding",
    "Water Damage",
    "Solar",
    "Appliance Repair",
  ];
  const rowB = [
    "Electricians",
    "Locksmith",
    "Home Security",
    "Garage Doors",
    "Fencing",
    "Concrete",
    "Tree Service",
  ];

  const Row = ({ items, reverse }: { items: string[]; reverse?: boolean }) => (
    <div className="group flex overflow-hidden py-2.5">
      <div
        className="flex w-max gap-3 group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee ${reverse ? "36s" : "30s"} linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[...items, ...items].map((t, i) => (
          <button
            key={`${t}-${i}`}
            type="button"
            onClick={() => onAsk?.(t)}
            className="trade-chip relative shrink-0 overflow-hidden rounded-full border border-[var(--color-keppel-200)] bg-white/85 px-4 py-2 text-sm font-medium text-[var(--color-baltic-sea-600)] shadow-[0_6px_18px_-10px_rgba(15,118,110,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.05] hover:border-[var(--color-keppel-400)] hover:bg-[var(--color-keppel-50)] hover:text-[var(--color-keppel-700)] hover:shadow-[0_14px_30px_-12px_var(--color-keppel-400)]"
            style={{ animation: `trade-bob 5.5s ease-in-out ${(i % items.length) * -0.8}s infinite` }}
          >
            <span className="trade-shine pointer-events-none absolute inset-0" />
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="home-animate relative overflow-hidden">
      <Row items={rowA} />
      <Row items={rowB} reverse />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent" />
      <style>{`
        @keyframes trade-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .trade-chip .trade-shine {
          background: linear-gradient(115deg, transparent 30%, color-mix(in oklch, var(--color-keppel-300) 35%, transparent) 50%, transparent 70%);
          transform: translateX(-120%);
          animation: trade-shine 7s ease-in-out infinite;
        }
        @keyframes trade-shine {
          0%, 60% { transform: translateX(-120%); }
          80%, 100% { transform: translateX(120%); }
        }
        .trade-chip:hover .trade-shine { animation: none; transform: translateX(120%); transition: transform 0.5s ease; }
        @media (prefers-reduced-motion: reduce) {
          .trade-chip, .trade-chip .trade-shine { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
