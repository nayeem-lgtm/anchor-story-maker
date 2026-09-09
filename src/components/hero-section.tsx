import { Button } from "@/components/ui/button"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"
import { LiveDeliveryPanel } from "@/components/live-delivery-panel"
import { GlobalTrafficMap } from "@/components/global-traffic-map"
import heroBackdrop from "@/assets/hero-glass-backdrop.jpg"
import glassChart from "@/assets/glass-chart.png"
import glassPhoneIcon from "@/assets/glass-phone-icon.png"

export function HeroSection() {
  return (
    <section className="relative pb-16 overflow-hidden">
      {/* Cinematic 3D backdrop */}
      <div aria-hidden="true" className="absolute inset-0 -top-24 overflow-hidden">
        <img
          src={heroBackdrop}
          alt=""
          width={1920}
          height={1280}
          className="h-full w-full scale-110 object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        {/* Floating glass objects */}
        <img
          src={glassChart}
          alt=""
          width={816}
          height={816}
          loading="lazy"
          className="hero-animate absolute bottom-[8%] left-[4%] h-28 w-28 opacity-90 drop-shadow-[0_20px_40px_rgba(0,0,0,0.18)] sm:h-36 sm:w-36 xl:h-52 xl:w-52"
          style={{ animation: "glass-drift 13s ease-in-out infinite" }}
        />
        <img
          src={glassPhoneIcon}
          alt=""
          width={816}
          height={816}
          loading="lazy"
          className="hero-animate absolute top-[26%] right-[3%] h-24 w-24 opacity-90 drop-shadow-[0_20px_40px_rgba(0,0,0,0.18)] sm:h-32 sm:w-32 xl:h-40 xl:w-40"
          style={{ animation: "glass-drift 16s ease-in-out 1.5s infinite" }}
        />

        {/* Rotating aurora spotlight */}
        <div
          className="hero-animate absolute left-1/2 top-[40%] h-[820px] w-[820px] -translate-x-1/2 rounded-full blur-[130px] will-change-transform"
          style={{
            background:
              "conic-gradient(from 0deg, color-mix(in oklch, var(--color-keppel-500) 20%, transparent), transparent 35%, color-mix(in oklch, var(--color-keppel-700) 16%, transparent) 60%, transparent 85%, color-mix(in oklch, var(--color-keppel-500) 20%, transparent))",
            animation: "hero-spotlight 40s linear infinite",
          }}
        />

        {/* Sweeping light beam */}
        <div className="absolute inset-x-0 top-[30%] h-px overflow-hidden opacity-60">
          <div
            className="hero-animate absolute inset-y-0 w-2/3 will-change-transform"
            style={{
              background:
                "linear-gradient(to right, transparent, color-mix(in oklch, var(--color-keppel-400) 70%, transparent), transparent)",
              animation: "beam-sweep 11s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1500px] px-2.5 sm:px-6 lg:px-10 pt-36 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8">
          {/* Left — animated global demand map */}
          <div className="order-2 flex justify-center lg:order-1">
            <GlobalTrafficMap />
          </div>

          {/* Center — headline */}
          <div className="relative order-1 flex flex-col items-center text-center lg:order-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-10 -inset-y-8 -z-10 blur-2xl"
              style={{
                background:
                  "radial-gradient(60% 55% at 50% 50%, color-mix(in oklch, var(--background) 85%, transparent) 0%, color-mix(in oklch, var(--background) 50%, transparent) 50%, transparent 78%)",
              }}
            />

            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-400)]/30 bg-[var(--color-baltic-sea-900)]/60 px-3.5 py-1.5 font-mono text-[11px] tracking-widest text-[var(--color-keppel-300)] backdrop-blur-sm">
              PERFORMANCE-DRIVEN ACQUISITION
            </span>

            <h1 className="text-5xl font-bold leading-[1.05] tracking-tight text-balance text-[var(--color-baltic-sea-50)] sm:text-6xl lg:text-7xl">
              High Intent.
              <br />
              <span className="text-[var(--color-keppel-400)]">High Impact.</span>
            </h1>

            <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--color-baltic-sea-200)]">
              We connect your business with consumers who are ready to act.
            </p>

            <p className="mt-4 max-w-md text-base leading-relaxed text-pretty text-[var(--color-baltic-sea-400)]">
              Reach qualified customers through performance-driven acquisition — real consumer demand
              matched to businesses ready to serve it, built around intent, relevance, and measurable
              performance.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-[var(--color-keppel-500)] px-6 font-semibold text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-600)]"
              >
                Get High Intent Traffic
                <ArrowRight className="ml-2 h-4 w-4" weight="bold" />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="text-[var(--color-baltic-sea-300)] hover:bg-[var(--color-baltic-sea-900)] hover:text-[var(--color-baltic-sea-100)]"
              >
                See how it works
              </Button>
            </div>
          </div>

          {/* Right — live delivery feed */}
          <div className="order-3 flex justify-center lg:order-3">
            <LiveDeliveryPanel />
          </div>
        </div>
      </div>
    </section>
  )
}
