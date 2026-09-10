import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import { EcommerceQuiz } from "@/components/ecommerce-quiz";
import { EcommerceCategoriesMarquee } from "@/components/ecommerce-graphics";
import {
  Lightning,
  Sparkle,
  Heartbeat,
  Cpu,
  DeviceMobile,
  Headphones,
  CookingPot,
  MagnifyingGlass,
  ShieldCheck,
  Certificate,
  PhoneCall,
  ArrowRight,
  MapPin,
  CaretDown,
} from "@phosphor-icons/react/dist/ssr";

const title = "Ecommerce Traffic & Buyers | RAY Advertising";
const description =
  "High-intent shoppers delivered to your store in real time — skincare & hair care, health & wellness, electronics, mobile accessories, gadgets, home & kitchen and dozens more product categories.";

export const Route = createFileRoute("/verticals/ecommerce")({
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
  component: EcommercePage,
});

/* ------------------------------ helpers ------------------------------ */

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
        if (entry?.isIntersecting) {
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

/* ------------------------------ data ------------------------------ */

const CATEGORIES = [
  {
    icon: Sparkle,
    name: "Skincare & Hair Care",
    line: "Routine-driven shoppers with the strongest repeat and subscription rates.",
    formats: ["Native & social", "Search intent"],
  },
  {
    icon: Heartbeat,
    name: "Health & Wellness Products",
    line: "Supplements, devices, and daily-use products for buyers already comparing.",
    formats: ["Native", "Email & push"],
  },
  {
    icon: Cpu,
    name: "Electronics",
    line: "Higher-AOV buyers researching specs and price right before checkout.",
    formats: ["Search intent", "Display"],
  },
  {
    icon: DeviceMobile,
    name: "Mobile Accessories",
    line: "Fast, impulse-friendly demand that scales well with volume pricing.",
    formats: ["Social", "Native"],
  },
  {
    icon: Headphones,
    name: "Gadgets",
    line: "Trend-led products where speed to market decides who wins the sale.",
    formats: ["Social", "Influencer"],
  },
  {
    icon: CookingPot,
    name: "Home & Kitchen",
    line: "Broad mass-market appeal with strong bundle and upsell economics.",
    formats: ["Native", "Search intent"],
  },
];

const TRAFFIC_TYPES = [
  { name: "Managed media buying", who: "Best if you want us to run and optimise the spend." },
  { name: "Native & display", who: "Best for discovery-led products and new offers." },
  { name: "Search intent", who: "Best when shoppers are already comparing and ready to buy." },
  { name: "Social & influencer", who: "Best for trend-driven and visual product categories." },
];

const TARGETING_FILTERS = [
  "Product category",
  "Age & gender",
  "State / geo",
  "First-time vs. repeat buyer",
  "AOV & price point",
  "Subscription-friendly",
  "Device & traffic source",
];

const FAQS = [
  {
    question: "Which product categories do you cover?",
    answer:
      "Our strongest categories are skincare & hair care, health & wellness, electronics, mobile accessories, gadgets, and home & kitchen — but we run traffic across fashion, footwear, jewelry, home improvement, pet, baby, toys, gaming, automotive, food & beverage, gifts and more.",
  },
  {
    question: "How is traffic priced?",
    answer:
      "Depending on the category, we work on a managed media budget, a cost-per-click, or a performance model tied to your target return on ad spend. We'll recommend the structure that fits your margins.",
  },
  {
    question: "Can you work with my existing store?",
    answer:
      "Yes. We drive shoppers straight to your Shopify, WooCommerce, Amazon, or custom storefront and track through your existing pixels and analytics.",
  },
  {
    question: "How fast can we launch?",
    answer:
      "Most ecommerce campaigns go live within days. We start with a controlled pilot to prove quality and creative performance, then scale caps once the numbers hold.",
  },
  {
    question: "What if a product is seasonal or a limited drop?",
    answer:
      "Caps and creative refresh on a daily basis, so seasonal products, launches, and limited drops get concentrated volume in the window that matters.",
  },
];

/* ------------------------------ page ------------------------------ */

function EcommercePage() {
  const [shoppersToday, setShoppersToday] = useState(9142);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setShoppersToday((n) => n + Math.floor(Math.random() * 4) + 1);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const handleAsk = (_category: string) => {
    document.getElementById("ecom-cta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        {/* Hero */}
        <section className="pt-36 pb-14">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <AnimatedItem delay={0}>
                <div>
                  <h1 className="text-4xl font-bold text-[var(--color-baltic-sea-100)] md:text-5xl lg:text-[3.4rem] lg:leading-[1.05] text-balance">
                    Ready-to-buy shoppers, delivered to your store{" "}
                    <span className="text-[var(--color-keppel-400)]">in real time</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                    Skincare & hair care, health & wellness, electronics, mobile accessories,
                    gadgets, home & kitchen — plus dozens more categories, matched to your product,
                    price point, and margin.
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {[
                      "Category & audience matched",
                      "Managed media buying included",
                      "Live in days, not months",
                      "Transparent performance reporting",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[var(--color-baltic-sea-300)]">
                        <ShieldCheck weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-keppel-400)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <a href="tel:+18888709196">
                      <Button
                        variant="outline"
                        className="rounded-full border-[var(--color-keppel-500)] px-6 py-3 h-auto text-sm text-[var(--color-keppel-400)] hover:bg-[var(--color-keppel-950)]/40"
                      >
                        <PhoneCall weight="fill" className="mr-1.5 h-4 w-4" />
                        (888) 870-9196
                      </Button>
                    </a>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/60 px-4 py-2 text-sm text-[var(--color-baltic-sea-400)]">
                      <span className="h-2 w-2 rounded-full bg-[var(--color-keppel-400)] animate-pulse" />
                      <span className="font-semibold tabular-nums text-[var(--color-baltic-sea-100)]">
                        {shoppersToday.toLocaleString()}
                      </span>
                      shoppers routed today
                    </span>
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem delay={150}>
                <div id="ecom-quote" className="lg:sticky lg:top-28 scroll-mt-28">
                  <EcommerceQuiz
                    submitted={formSubmitted}
                    onSubmit={() => setFormSubmitted(true)}
                    heading="Get ecommerce traffic"
                    sub="Three quick questions, then your details — about a minute."
                  />
                </div>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* We know ecommerce */}
        <section className="py-20 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-10 text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  We know ecommerce
                </span>
                <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                  Online shoppers compare fast and buy faster. The brand that reaches them at the
                  right moment gets the order — and the repeat purchase.
                </p>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { title: "Intent-first sourcing", text: "Shoppers actively browsing and comparing — not cold audiences." },
                { title: "Margin aware", text: "Price point, AOV, and target ROAS built into the media plan." },
                { title: "Creative that converts", text: "Angles and landing flows tested per category, refreshed weekly." },
              ].map((h, i) => (
                <AnimatedItem key={h.title} delay={100 * (i + 1)} className="h-full">
                  <BentoCard className="h-full p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-keppel-700)]/60">
                    <h3 className="text-base font-semibold text-[var(--color-keppel-400)]">{h.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{h.text}</p>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </section>

        {/* Main categories */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  Main categories
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Our strongest product categories
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((c, i) => (
                <AnimatedItem key={c.name} delay={80 * (i + 1)} className="h-full">
                  <BentoCard className="group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-keppel-700)]/60">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-keppel-900)]">
                      <c.icon weight="duotone" className="h-6 w-6 text-[var(--color-keppel-400)]" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[var(--color-baltic-sea-100)]">{c.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{c.line}</p>
                    <div className="mt-4 flex flex-wrap gap-2 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                      {c.formats.map((f) => (
                        <span
                          key={f}
                          className="rounded-full border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40 px-3 py-1 text-[11px] font-medium text-[var(--color-keppel-300)]"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>

            {/* And many more */}
            <AnimatedItem delay={200} className="mt-14">
              <div>
                <div className="mb-4 flex flex-wrap items-baseline gap-3">
                  <h3 className="text-xl font-bold text-[var(--color-baltic-sea-100)]">And many more</h3>
                  <p className="text-sm text-[var(--color-baltic-sea-400)]">
                    Whatever you sell, we cover it — tap one to ask about volume.
                  </p>
                </div>
                <EcommerceCategoriesMarquee onAsk={handleAsk} />
              </div>
            </AnimatedItem>
          </div>
        </section>

        {/* Mid-page CTA band */}
        <section className="py-20 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="neo-glow relative overflow-hidden rounded-3xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/30 p-8 text-center sm:p-10">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-[var(--color-baltic-sea-100)] sm:text-3xl text-balance">
                    Ready to scale your store?
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                    Get a tailored traffic plan for your products, margins, and daily caps — live in days.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a href="#ecom-cta">
                      <Button
                        size="lg"
                        className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-8 h-12 font-semibold"
                      >
                        <Lightning weight="fill" className="mr-2 h-4 w-4" />
                        Get ecommerce traffic
                      </Button>
                    </a>
                    <a href="tel:+18888709196">
                      <Button
                        size="lg"
                        variant="outline"
                        className="rounded-full border-[var(--color-keppel-500)] px-8 h-12 text-[var(--color-keppel-400)] hover:bg-[var(--color-keppel-950)]/40"
                      >
                        <PhoneCall weight="fill" className="mr-2 h-4 w-4" />
                        (888) 870-9196
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          </div>
        </section>

        {/* How it works */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  How it works
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  From product brief to paying customers
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {[
                { icon: MagnifyingGlass, title: "Product brief", text: "We map your categories, price points, margins, and target return on ad spend." },
                { icon: ShieldCheck, title: "Audience match", text: "Shoppers sourced by category, demographic, geo, and buying behaviour." },
                { icon: Certificate, title: "Creative & landing", text: "Angles, creatives, and landing flows tested per category before we scale." },
                { icon: Lightning, title: "Scale what works", text: "Caps and budget shift daily toward the placements producing orders." },
              ].map((step, i) => (
                <AnimatedItem key={step.title} delay={120 * (i + 1)} className="h-full">
                  <BentoCard className="relative flex h-full flex-col p-6">
                    <span className="absolute right-5 top-5 text-4xl font-bold text-[var(--color-baltic-sea-800)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-keppel-900)]">
                      <step.icon weight="duotone" className="h-6 w-6 text-[var(--color-keppel-400)]" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[var(--color-baltic-sea-100)]">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{step.text}</p>
                    {i < 3 && (
                      <ArrowRight
                        weight="bold"
                        className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-[var(--color-keppel-400)] md:block"
                      />
                    )}
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TRAFFIC_TYPES.map((l, i) => (
                <AnimatedItem key={l.name} delay={80 * (i + 1)} className="h-full">
                  <BentoCard className="h-full p-5">
                    <p className="text-sm font-semibold text-[var(--color-keppel-300)]">{l.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-baltic-sea-400)]">{l.who}</p>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </section>

        {/* Targeting options */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  Targeting options
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Only the shoppers your product fits
                </h2>
                <p className="mt-4 text-base text-[var(--color-baltic-sea-400)]">
                  Audience matching is the default, not an upsell.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {TARGETING_FILTERS.map((f) => (
                    <span
                      key={f}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-700)]/50 bg-[var(--color-keppel-950)]/40 px-4 py-2 text-sm text-[var(--color-baltic-sea-200)] transition-colors hover:border-[var(--color-keppel-500)] hover:text-[var(--color-baltic-sea-50)]"
                    >
                      <MapPin weight="fill" className="h-3.5 w-3.5 text-[var(--color-keppel-400)]" />
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedItem>
          </div>
        </section>

        {/* Why it converts + testimonial */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <AnimatedItem>
                <div>
                  <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                    Why it converts
                  </span>
                  <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                    Real demand, matched to your catalogue
                  </h2>
                  <ul className="mt-8 space-y-4">
                    {[
                      "Shoppers reached while they're actively comparing products",
                      "Category, price point, and margin factored into every placement",
                      "Brand-safe, fraud-screened inventory across every source",
                      "Daily optimisation toward the placements producing orders",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[var(--color-baltic-sea-300)]">
                        <ShieldCheck weight="fill" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-keppel-400)]" />
                        <span className="text-base leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimatedItem>
              <AnimatedItem delay={150}>
                <BentoCard className="flex h-full flex-col justify-center p-8">
                  <blockquote className="text-base leading-relaxed text-[var(--color-baltic-sea-300)]">
                    "We launched two skincare bundles and a kitchen gadget in the same quarter. RAY
                    found the audience for each one and our blended return on ad spend went up, not
                    down, as we scaled."
                  </blockquote>
                  <p className="mt-3 text-sm text-[var(--color-baltic-sea-500)]">
                    — Head of Growth, DTC ecommerce brand
                  </p>
                </BentoCard>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[800px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">FAQ</span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl">
                  Ecommerce brand questions
                </h2>
              </div>
            </AnimatedItem>
            <AnimatedItem delay={150}>
              <div>
                {FAQS.map((faq, i) => (
                  <div key={faq.question} className="border-b border-[var(--color-baltic-sea-800)]">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="group flex w-full items-center justify-between py-5 text-left"
                    >
                      <span className="font-medium text-[var(--color-baltic-sea-200)] transition-colors group-hover:text-[var(--color-keppel-400)]">
                        {faq.question}
                      </span>
                      <CaretDown
                        weight="bold"
                        className={`h-5 w-5 shrink-0 text-[var(--color-baltic-sea-500)] transition-all duration-300 group-hover:text-[var(--color-keppel-400)] ${openFaq === i ? "rotate-180 text-[var(--color-keppel-400)]" : ""}`}
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${openFaq === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-5 leading-relaxed text-[var(--color-baltic-sea-400)]">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedItem>
          </div>
        </section>

        {/* CTA + form */}
        <section id="ecom-cta" className="py-24 border-t border-[var(--color-baltic-sea-900)] scroll-mt-28">
          <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Start scaling your ecommerce sales
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                  Tell us what you sell and who buys it — a dedicated account manager follows up
                  within one business day with a plan.
                </p>
                <a href="tel:+18888709196" className="mt-4 inline-flex min-h-6 items-center gap-2 py-0.5 text-sm font-medium text-[var(--color-keppel-400)] hover:underline">
                  <PhoneCall weight="fill" className="h-4 w-4" />
                  Prefer to talk? (888) 870-9196
                </a>
              </div>
              <EcommerceQuiz
                idPrefix="cta"
                submitted={formSubmitted}
                onSubmit={() => setFormSubmitted(true)}
                heading="Request ecommerce traffic"
                sub="Answer three quick questions — volume live within days."
              />
            </AnimatedItem>
          </div>
        </section>

        {/* Sticky conversion bar (mobile) */}
        <div className="fixed bottom-4 inset-x-4 z-40 flex gap-2 md:hidden">
          <a href="tel:+18888709196" className="flex-1">
            <Button
              variant="outline"
              className="w-full rounded-full border-[var(--color-keppel-500)] bg-[var(--color-baltic-sea-950)] py-3 h-auto text-sm text-[var(--color-keppel-400)]"
            >
              <PhoneCall weight="fill" className="mr-1.5 h-4 w-4" />
              Call
            </Button>
          </a>
          <a href="#ecom-cta" className="flex-[1.4]">
            <Button className="w-full bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full py-3 h-auto text-sm shadow-lg shadow-[var(--color-keppel-400)]/20">
              <Lightning weight="fill" className="mr-1.5 h-4 w-4" />
              Get traffic
            </Button>
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
