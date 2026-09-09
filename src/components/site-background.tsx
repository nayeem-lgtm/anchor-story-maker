import { SmoothFlow } from "@/components/smooth-flow"

export function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Very soft dot texture */}
      <div
        className="absolute inset-0 opacity-[0.45]"
        style={{
          backgroundImage: "radial-gradient(var(--color-baltic-sea-700) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
          maskImage: "radial-gradient(ellipse 120% 100% at 50% 40%, black 45%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 120% 100% at 50% 40%, black 45%, transparent 100%)",
        }}
      />

      {/* Warm mint wash, top-right */}
      <div
        className="ambient-animate absolute -top-40 right-[-10%] h-[620px] w-[620px] rounded-full blur-[140px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--color-keppel-300) 14%, transparent) 0%, transparent 70%)",
          animation: "drift-a 32s ease-in-out infinite",
        }}
      />

      {/* Cool wash, mid-left */}
      <div
        className="ambient-animate absolute top-[45%] left-[-14%] h-[560px] w-[560px] rounded-full blur-[150px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--color-keppel-200) 55%, transparent) 0%, transparent 70%)",
          animation: "drift-b 36s ease-in-out infinite",
        }}
      />

      {/* Neutral wash, lower-center */}
      <div
        className="ambient-animate absolute bottom-[-8%] left-1/2 h-[520px] w-[720px] rounded-full blur-[150px] will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in oklch, var(--color-keppel-100) 70%, transparent) 0%, transparent 70%)",
          animation: "drift-c 34s ease-in-out infinite",
        }}
      />

      {/* Soft flowing light animation */}
      <SmoothFlow />
    </div>
  )
}
