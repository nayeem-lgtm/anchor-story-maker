import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import { CallFlowDiagram, LeadRoutingDiagram, TrafficDiagram } from "@/components/service-graphics";
import { ArrowRight, Check } from "@phosphor-icons/react/dist/ssr";

const title = "Our Services | RAY Advertising";
const description =
  "Pay Per Call, Lead Generation, and Traffic from RAY Advertising — inbound calls, qualified leads, clicks, views, and booked appointments, delivered in real time and built to convert.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

/* ---------------------------------- shared --------------------------------- */

function AnimatedItem({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${
        isVisible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-10 blur-sm"
      }`}
    >
      {children}
    </div>
  );
}

type Service = {
  id: string;
  index: string;
  label: string;
  tagline: string;
  intro: string;
  deliveryHeading: string;
  deliveryTypes: { title: string; description: string }[];
  benefits: string[];
  graphic: React.ReactNode;
  graphicCaption: string;
};

/* --------------------------------- content -------------------------------- */

const PAY_PER_CALL: Service = {
  id: "pay-per-call",
  index: "01",
  label: "Pay Per Call",
  tagline: "High-intent, customer-initiated calls — delivered straight to your team.",
  intro:
    "The strongest signal a customer can send is picking up the phone. Our Pay Per Call service connects real, ready-to-talk consumers directly to your business, so your agents spend their time closing instead of dialing. Every call is generated from compliant, intent-driven traffic and screened before it ever rings your line.",
  deliveryHeading: "Two ways calls reach your team",
  deliveryTypes: [
    {
      title: "Inbound Calls",
      description:
        "Consumers who are actively searching for a solution reach out on their own and are routed directly to you. Because the customer initiated the call, intent is high and conversion rates follow — you're talking to someone who wants to buy, right now.",
    },
    {
      title: "Live Transfers",
      description:
        "Pre-qualified callers are warm-transferred to your team by a live agent, so the prospect is already engaged and matched to your criteria before they reach you. No cold outreach, no wasted minutes — just qualified conversations handed off live.",
    },
  ],
  benefits: [
    "Real-time, customer-initiated calls",
    "Warm live transfers, pre-screened to your filters",
    "Target by state, vertical, and call criteria",
    "TCPA-compliant, QA-screened traffic",
    "Pay only for calls that meet your agreed duration and quality",
  ],
  graphic: <CallFlowDiagram className="h-auto w-full" />,
  graphicCaption: "Intent in, screened call out — routed live to your closers.",
};

const LEAD_GENERATION: Service = {
  id: "lead-generation",
  index: "02",
  label: "Lead Generation",
  tagline: "High-intent leads, delivered your way.",
  intro:
    "Not every business runs on phone calls — so we deliver leads in whatever format fits how you work. Our Lead Generation service captures high-intent prospects from compliant, freshly generated traffic and routes them to you in real time, filtered to your exact criteria so you only pay for leads that fit.",
  deliveryHeading: "However you want to receive them, we make it seamless",
  deliveryTypes: [
    {
      title: "Direct-to-Website Leads",
      description:
        "We drive high-intent traffic straight to your own website or landing page, so prospects convert in your funnel, under your brand. You own the experience — we bring the customers.",
    },
    {
      title: "Ping/Post Delivery",
      description:
        "Leads are offered to you in real time through a ping/post connection: you receive the lead's key details, decide instantly whether to accept, and only pay for the ones you take. Full control, zero waste — ideal for buyers who want to bid on and filter every lead.",
    },
    {
      title: "Direct Post Delivery",
      description:
        "Leads are posted directly into your CRM, dialer, or system in real time via a simple integration. The moment a lead is generated, it's in your platform and ready to work — no manual handling, no delay.",
    },
  ],
  benefits: [
    "Real-time, exclusive-or-shared leads",
    "Delivery your way — to your site, via ping/post, or direct post",
    "Filter by state, age, coverage type, and 20+ attributes",
    "TCPA, TrustedForm & Jornaya verified",
    "Seamless integration with your CRM or landing pages",
  ],
  graphic: <LeadRoutingDiagram className="h-auto w-full" />,
  graphicCaption: "One filtered stream, three delivery rails — you choose the destination.",
};

const TRAFFIC: Service = {
  id: "traffic",
  index: "03",
  label: "Traffic",
  tagline: "Clicks, sales, and booked appointments — on demand.",
  intro:
    "When you need volume you can switch on like a tap, our Traffic service delivers. We run and optimize campaigns across search, social, and display, then route the results however they serve you best — raw clicks to your pages, verified sales actions, or sales appointments booked straight onto your calendar.",
  deliveryHeading: "Three outcomes, one traffic engine",
  deliveryTypes: [
    {
      title: "Clicks",
      description:
        "High-intent clicks driven straight to your website or landing pages from search, social, and native placements. You pay per click — we handle targeting, optimization, and quality so the traffic actually converts.",
    },
    {
      title: "Sales",
      description:
        "Traffic that moves beyond the click and generates real sales actions — form fills, quote requests, checkouts, or any outcome you define. We optimize toward conversions, not just impressions.",
    },
    {
      title: "Booked Appointments",
      description:
        "We don't stop at the click — interested prospects are qualified and booked directly onto your sales calendar. Your team walks into scheduled conversations with people who already raised their hand.",
    },
  ],
  benefits: [
    "Clicks, sales, and booked appointments from one partner",
    "Search, social, native, and display coverage",
    "Pay-per-click or per-outcome pricing",
    "Geo, demographic, and interest targeting",
    "Brand-safe, fraud-screened traffic",
    "Appointments booked directly to your calendar",
  ],
  graphic: <TrafficDiagram className="h-auto w-full" />,
  graphicCaption: "Search, social, and display in — clicks, sales, and booked appointments out.",
};

const SERVICES = [PAY_PER_CALL, LEAD_GENERATION, TRAFFIC];

const COMBINED_BENEFITS = [
  "Real-time, customer-initiated calls",
  "Warm live transfers, pre-screened to your filters",
  "Pay only for calls that meet your agreed duration and quality",
  "Real-time, exclusive-or-shared leads",
  "Delivery your way — to your site, via ping/post, or direct post",
  "Seamless integration with your CRM or landing pages",
  "Clicks, sales, and booked appointments from one partner",
  "Search, social, native, and display coverage",
  "Pay-per-click or per-outcome pricing",
  "Appointments booked directly to your calendar",
  "Targeting by state, vertical, demographic, interest, and 20+ lead attributes",
  "TCPA-compliant, TrustedForm & Jornaya verified, brand-safe and fraud-screened",
];

/* -------------------------------- section ---------------------------------- */

function ServiceSection({ service, flip }: { service: Service; flip?: boolean }) {
  return (
    <section
      id={service.id}
      className="scroll-mt-28 border-t border-[var(--color-baltic-sea-900)] py-24"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
        {/* Header + graphic */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimatedItem delay={0} className={flip ? "lg:order-2" : ""}>
            <div className="flex items-baseline gap-4">
              <span className="text-5xl font-bold tabular-nums leading-none text-[var(--color-baltic-sea-200)]">
                {service.index}
              </span>
              <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">
                {service.label}
              </span>
            </div>
            <h2 className="mt-6 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-5xl text-balance">
              {service.tagline}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-[var(--color-baltic-sea-400)] text-pretty">
              {service.intro}
            </p>
          </AnimatedItem>

          <AnimatedItem delay={140} className={flip ? "lg:order-1" : ""}>
            <BentoCard className="neo-glow p-4 md:p-6">
              {service.graphic}
              <p className="mt-2 text-center text-xs text-[var(--color-baltic-sea-500)]">
                {service.graphicCaption}
              </p>
            </BentoCard>
          </AnimatedItem>
        </div>

        {/* Delivery types */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <AnimatedItem delay={0}>
            <h3 className="text-2xl font-bold text-[var(--color-baltic-sea-100)] md:text-3xl text-balance">
              {service.deliveryHeading}
            </h3>
          </AnimatedItem>

          <div>
            {service.deliveryTypes.map((d, i) => (
              <AnimatedItem key={d.title} delay={100 * (i + 1)}>
                <div
                  className={`group grid gap-3 py-8 md:grid-cols-[64px_1fr] md:gap-8 ${
                    i > 0 ? "border-t border-[var(--color-baltic-sea-900)]" : ""
                  }`}
                >
                  <span className="text-3xl font-bold tabular-nums leading-none text-[var(--color-baltic-sea-300)] transition-colors duration-500 group-hover:text-[var(--color-keppel-500)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-xl font-semibold text-[var(--color-baltic-sea-100)] text-balance md:text-2xl">
                      {d.title}
                    </h4>
                    <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-baltic-sea-400)] text-pretty">
                      {d.description}
                    </p>
                  </div>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

/* ----------------------------------- page ---------------------------------- */

function ServicesPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        {/* Hero */}
        <section className="pt-44 pb-16">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem delay={0}>
              <div className="mx-auto max-w-3xl text-center">
                <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">
                  Our Services
                </span>
                <h1 className="mt-4 text-4xl font-bold text-[var(--color-baltic-sea-100)] md:text-6xl text-balance">
                  Three ways we fill your pipeline with{" "}
                  <span className="text-[var(--color-keppel-400)]">high-intent prospects</span>
                </h1>
                <p className="mt-6 text-lg text-[var(--color-baltic-sea-400)] text-pretty md:text-xl">
                  Inbound phone calls, qualified leads, and on-demand traffic — delivered in real
                  time, screened for quality, and built to convert.
                </p>
              </div>
            </AnimatedItem>

            <AnimatedItem delay={120}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                {SERVICES.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="group flex items-center gap-2 rounded-full border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/70 px-5 py-2.5 text-sm text-[var(--color-baltic-sea-200)] backdrop-blur-md transition-colors hover:border-[var(--color-keppel-700)] hover:text-[var(--color-baltic-sea-100)]"
                  >
                    <span className="text-xs tabular-nums text-[var(--color-keppel-400)]">
                      {s.index}
                    </span>
                    {s.label}
                    <ArrowRight
                      weight="bold"
                      className="h-3.5 w-3.5 rotate-90 text-[var(--color-baltic-sea-500)] transition-transform group-hover:translate-y-0.5"
                    />
                  </a>
                ))}
              </div>
            </AnimatedItem>
          </div>
        </section>

        {SERVICES.map((s, i) => (
          <ServiceSection key={s.id} service={s} flip={i % 2 === 1} />
        ))}

        <section className="border-t border-[var(--color-baltic-sea-900)] py-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem delay={0}>
              <BentoCard className="neo-glow relative overflow-hidden p-8 md:p-14">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--color-keppel-400)]/12 blur-3xl"
                />
                <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-400)]/30 bg-[var(--color-keppel-400)]/10 px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-keppel-500)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-400)]" />
                      One performance partner
                    </span>
                    <h2 className="mt-5 max-w-3xl text-3xl font-bold tracking-tight text-[var(--color-baltic-sea-100)] text-balance md:text-[2.75rem] md:leading-[1.1]">
                      Everything you get with RAY
                    </h2>
                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-baltic-sea-400)] md:text-lg">
                      Calls, leads, and traffic work together as one acquisition system, built around your targets and delivery needs.
                    </p>
                  </div>
                  <a href="/contact" className="shrink-0">
                    <Button className="group h-auto rounded-full bg-[var(--color-keppel-400)] px-7 py-3.5 text-sm font-medium text-[var(--color-keppel-950)] shadow-lg shadow-[var(--color-keppel-400)]/25 transition-all hover:bg-[var(--color-keppel-300)] hover:shadow-xl hover:shadow-[var(--color-keppel-400)]/30">
                      Start growing
                      <ArrowRight
                        weight="bold"
                        className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                      />
                    </Button>
                  </a>
                </div>

                <div className="relative mt-10 h-px w-full bg-gradient-to-r from-[var(--color-keppel-400)]/50 via-[var(--color-baltic-sea-800)] to-transparent" />

                <ul className="relative mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {COMBINED_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="group flex items-start gap-3 rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/40 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-keppel-400)]/40 hover:bg-[var(--color-keppel-400)]/[0.06]"
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-keppel-400)]/35 bg-[var(--color-keppel-400)]/12 text-[var(--color-keppel-500)] transition-colors group-hover:bg-[var(--color-keppel-400)] group-hover:text-[var(--color-keppel-950)]">
                        <Check weight="bold" className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[0.95rem] leading-relaxed text-[var(--color-baltic-sea-200)]">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </AnimatedItem>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
