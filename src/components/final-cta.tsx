"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight, Rocket } from "@phosphor-icons/react/dist/ssr"

export function FinalCTA() {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} className="py-24 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-2.5 sm:px-6 lg:px-12">
        <div
          className={`neo-glow relative rounded-3xl border border-[var(--color-keppel-700)]/40 bg-[var(--card)] p-8 lg:p-16 text-center overflow-hidden transition-all duration-1000 ease-out ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
          style={{
            boxShadow: isVisible ? "0 24px 60px -35px rgba(15,23,42,0.28)" : "none",
            transitionProperty: "opacity, transform, box-shadow",
          }}
        >


          <div
            className={`absolute inset-0 transition-opacity duration-1000 delay-500 ${isVisible ? "opacity-10" : "opacity-0"}`}
            style={{
              backgroundImage: `radial-gradient(var(--color-keppel-600) 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />

          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-2 h-2 rounded-full bg-[var(--color-keppel-500)]/25 transition-all duration-1000 ${
                  isVisible ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  left: `${15 + i * 15}%`,
                  top: `${20 + (i % 3) * 30}%`,
                  transitionDelay: `${800 + i * 100}ms`,
                  animation: isVisible ? `float ${3 + i * 0.5}s ease-in-out infinite` : "none",
                }}
              />
            ))}
          </div>

          <div className="relative z-10">
            <div
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--color-keppel-900)] border border-[var(--color-keppel-600)]/40 mb-6 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 -translate-y-4 scale-90"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <Rocket weight="duotone" className="h-4 w-4 text-[var(--color-keppel-600)]" />
              <span className="text-sm font-medium text-[var(--color-keppel-700)]">Live campaigns in days, not months</span>
            </div>

            <h2
              className={`text-3xl md:text-5xl font-bold text-[var(--color-baltic-sea-100)] mb-4 text-balance transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-8 blur-sm"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              Ready for high-intent leads &amp; calls?
            </h2>

            <p
              className={`text-lg text-[var(--color-baltic-sea-300)] max-w-xl mx-auto mb-8 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "500ms" }}
            >
              Tell us your verticals, geos, and volume — we&apos;ll build a traffic plan around them.
            </p>


            <div
              className={`flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "600ms" }}
            >
              <Button
                size="lg"
                className={`bg-[var(--color-keppel-600)] text-[var(--color-keppel-50)] hover:bg-[var(--color-keppel-700)] rounded-full h-12 px-8 font-semibold transition-all duration-500 hover:shadow-lg ${
                  isVisible ? "translate-x-0" : "-translate-x-8"
                }`}
                style={{ transitionDelay: "700ms" }}
              >
                Get high intent traffic
                <ArrowRight weight="bold" className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className={`text-[var(--color-baltic-sea-200)] hover:text-[var(--color-baltic-sea-100)] hover:bg-[var(--color-keppel-900)] rounded-full h-12 px-8 transition-all duration-500 ${
                  isVisible ? "translate-x-0" : "translate-x-8"
                }`}
                style={{ transitionDelay: "700ms" }}
              >
                Talk to our team
              </Button>
            </div>

            <p
              className={`mt-6 text-sm text-[var(--color-baltic-sea-400)] transition-all duration-700 ${
                isVisible ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "800ms" }}
            >
              Exclusive leads · QA screened · TCPA &amp; TrustedForm compliant

            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
