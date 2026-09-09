import { SmoothFlow } from "@/components/smooth-flow"
import glassChart from "@/assets/glass-chart.png"
import glassPhoneIcon from "@/assets/glass-phone-icon.png"
import glassRocket from "@/assets/glass-rocket.png"
import glassOrb from "@/assets/glass-orb.png"

const GLASS_OBJECTS = [
  { src: glassRocket, className: "top-[12%] left-[6%] h-24 w-24 sm:h-32 sm:w-32", duration: "26s", delay: "0s" },
  { src: glassOrb, className: "top-[34%] right-[7%] h-20 w-20 sm:h-28 sm:w-28", duration: "30s", delay: "2s" },
  { src: glassChart, className: "top-[58%] left-[9%] h-20 w-20 sm:h-28 sm:w-28", duration: "28s", delay: "4s" },
  { src: glassPhoneIcon, className: "top-[76%] right-[10%] h-20 w-20 sm:h-24 sm:w-24", duration: "32s", delay: "1s" },
  { src: glassOrb, className: "top-[92%] left-[42%] h-16 w-16 sm:h-24 sm:w-24", duration: "34s", delay: "3s" },
]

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

      {/* Drifting glass objects across the whole page */}
      <div className="absolute inset-0 h-[200%]">
        {GLASS_OBJECTS.map((o, i) => (
          <img
            key={i}
            src={o.src}
            alt=""
            width={816}
            height={816}
            loading="lazy"
            className={`ambient-animate absolute opacity-[0.22] blur-[0.4px] drop-shadow-[0_18px_36px_rgba(0,0,0,0.25)] ${o.className}`}
            style={{ animation: `glass-drift ${o.duration} ease-in-out ${o.delay} infinite` }}
          />
        ))}
      </div>

      {/* Soft flowing light animation */}
      <SmoothFlow />
    </div>
  )
}
