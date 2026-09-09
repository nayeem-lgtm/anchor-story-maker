import { Handshake, Megaphone, Target, TrendUp, UsersThree } from "@phosphor-icons/react/dist/ssr";

const ROLES = [
  { icon: Handshake, label: "Partnerships", position: "left-[4%] top-[16%]", delay: "0s" },
  { icon: UsersThree, label: "Affiliates", position: "right-[2%] top-[28%]", delay: "-1.3s" },
  { icon: Megaphone, label: "Media Buying", position: "left-[12%] bottom-[8%]", delay: "-2.6s" },
];

export function CareersGraphic() {
  return (
    <div
      className="relative mx-auto aspect-[4/3] w-full max-w-[620px] overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/80"
      role="img"
      aria-label="RAY teams connecting partnerships, affiliates, and media buying to create growth"
    >
      <div className="absolute inset-0 careers-grid opacity-40" aria-hidden="true" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 600 450" aria-hidden="true">
        <path className="career-path" d="M110 115 C210 80 220 205 300 225 C385 245 400 130 515 155" />
        <path className="career-path career-path-delay" d="M130 360 C205 280 235 305 300 225 C365 145 415 315 505 330" />
        <circle className="career-signal" r="5">
          <animateMotion dur="4.8s" repeatCount="indefinite" path="M110 115 C210 80 220 205 300 225 C385 245 400 130 515 155" />
        </circle>
        <circle className="career-signal career-signal-warm" r="4">
          <animateMotion dur="5.6s" repeatCount="indefinite" path="M130 360 C205 280 235 305 300 225 C365 145 415 315 505 330" />
        </circle>
      </svg>

      <div className="absolute left-1/2 top-1/2 z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--color-keppel-600)] bg-[var(--color-baltic-sea-950)] shadow-lg">
        <div className="absolute inset-3 rounded-full border border-dashed border-[var(--color-keppel-700)] career-spin" />
        <div className="text-center">
          <TrendUp weight="bold" className="mx-auto h-7 w-7 text-[var(--color-keppel-300)]" />
          <span className="mt-2 block text-[10px] font-semibold uppercase tracking-widest text-[var(--color-keppel-300)]">
            Growth
          </span>
        </div>
      </div>

      {ROLES.map((role) => (
        <div
          key={role.label}
          className={`career-node absolute z-10 ${role.position} flex min-w-32 items-center gap-3 rounded-lg border border-[var(--color-baltic-sea-700)] bg-[var(--color-baltic-sea-900)]/95 p-3 shadow-xl backdrop-blur-sm`}
          style={{ animationDelay: role.delay }}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--color-keppel-800)] bg-[var(--color-keppel-950)] text-[var(--color-keppel-300)]">
            <role.icon weight="duotone" className="h-5 w-5" />
          </span>
          <span className="text-xs font-semibold text-[var(--color-baltic-sea-100)]">{role.label}</span>
        </div>
      ))}

      <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-md border border-[var(--color-keppel-800)] bg-[var(--color-keppel-950)]/80 px-3 py-2">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-keppel-400)] opacity-60" />
          <span className="relative h-2 w-2 rounded-full bg-[var(--color-keppel-400)]" />
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-widest text-[var(--color-keppel-300)]">Team signal live</span>
      </div>

      <div className="absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--color-keppel-900)]/70" />
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[var(--color-baltic-sea-800)]/70" />
      <Target className="absolute right-[13%] top-[9%] h-5 w-5 text-[var(--color-keppel-600)]" />
    </div>
  );
}