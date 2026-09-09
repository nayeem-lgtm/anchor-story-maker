import { LiveDeliveryPanel } from "@/components/live-delivery-panel"

export function LiveDeliverySection() {
  return (
    <section className="relative border-y border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/55 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--color-keppel-600)]">Live lead delivery</span>
          <h2 className="mt-4 max-w-md text-3xl font-bold leading-tight text-[var(--color-baltic-sea-50)] sm:text-4xl">
            Demand delivered the moment it happens.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--color-baltic-sea-400)]">
            Qualified leads and inbound calls move from verified consumer intent to active buyers in real time.
          </p>
        </div>
        <LiveDeliveryPanel />
      </div>
    </section>
  )
}