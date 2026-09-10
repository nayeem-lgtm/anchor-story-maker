import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { ConsentLedgerGraphic } from "@/components/insurance-graphics";
import { InsuranceQuiz } from "@/components/insurance-quiz";
import { CoverageShowcase } from "@/components/coverage-showcase";
import { Button } from "@/components/ui/button";
import {
  Lightning,
  Heartbeat,
  UserFocus,
  FlowerLotus,
  CarProfile,
  House,
  MagnifyingGlass,
  Certificate,
  ArrowRight,
  ShieldCheck,
  MapPin,
  CaretDown,
  PhoneCall,
} from "@phosphor-icons/react/dist/ssr";

const title = "Insurance Leads & Calls | RAY Advertising";
const description =
  "High-intent insurance shoppers delivered the moment they're ready to buy — live transfers, inbound calls, and real-time leads across Health/ACA, Medicare, Final Expense, Auto, and Home.";

export const Route = createFileRoute("/verticals/insurance")({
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
  component: InsurancePage,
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


/* ------------------------------ data ------------------------------ */

const SUB_VERTICALS = [
  {
    icon: Heartbeat,
    name: "Health / ACA",
    who: "Individuals and families shopping during open enrollment or after a qualifying life event.",
    formats: "Live transfers, inbound calls, web leads",
  },
  {
    icon: UserFocus,
    name: "Medicare",
    who: "Seniors approaching or past 65 exploring Advantage, Supplement, and Part D options.",
    formats: "Live transfers, inbound calls, ping/post leads",
  },
  {
    icon: FlowerLotus,
    name: "Final Expense",
    who: "Seniors seeking affordable burial and whole-life coverage for their families.",
    formats: "Inbound calls, exclusive web leads",
  },
  {
    icon: CarProfile,
    name: "Auto",
    who: "Drivers comparing rates, switching carriers, or insuring a new vehicle.",
    formats: "Live transfers, ping/post, web leads",
  },
  {
    icon: House,
    name: "Home",
    who: "Homeowners bundling coverage, moving, or reacting to a rate increase.",
    formats: "Inbound calls, web leads",
  },
];

const TARGETING_FILTERS = [
  "State / ZIP",
  "Age band",
  "Coverage type",
  "Income range",
  "Homeowner status",
  "Vehicle & driving profile",
  "Medicare eligibility",
];

const FAQS = [
  {
    question: "Are your insurance leads exclusive?",
    answer:
      "You choose. We offer exclusive leads and calls delivered only to you, as well as shared options at a lower cost per lead. An exclusive lead is never quietly resold.",
  },
  {
    question: "How fast will I start receiving volume?",
    answer:
      "Most buyers are live within days. We match vetted traffic to your filters, configure delivery (API, ping/post, or CRM), and monitor quality from day one.",
  },
  {
    question: "What is your return / credit policy?",
    answer:
      "If a lead falls outside the agreed criteria — wrong vertical, invalid contact info, duplicate, or out of geography — you can submit it for review and credit under a clear, documented policy.",
  },
  {
    question: "Is there a minimum volume commitment?",
    answer:
      "Minimums vary by sub-vertical and format. Tell us your targets and we'll structure a pilot that proves quality before you scale.",
  },
  {
    question: "How do you stay compliant?",
    answer:
      "Every lead is TCPA opt-in and backed by TrustedForm and/or Jornaya certificates, giving you documented consent on every record. Campaigns follow carrier and regulatory guidelines for each insurance line.",
  },
];

/* ------------------------------ page ------------------------------ */

function InsurancePage() {
  const [leadsToday, setLeadsToday] = useState(12847);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setLeadsToday((n) => n + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        {/* Hero — landing page style: promise left, form right */}
        <section className="pt-36 pb-14">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <AnimatedItem delay={0}>
                <div>
                  <h1 className="text-4xl font-bold text-[var(--color-baltic-sea-100)] md:text-5xl lg:text-[3.4rem] lg:leading-[1.05] text-balance">
                    Insurance calls &amp; leads that are{" "}
                    <span className="text-[var(--color-keppel-400)]">ready to buy today</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                    Live transfers, inbound calls, and real-time leads across Health/ACA, Medicare,
                    Final Expense, Auto, and Home — matched to your states, filters, and daily caps.
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {[
                      "Exclusive or shared — your call",
                      "TrustedForm / Jornaya on every record",
                      "Live in days, not months",
                      "Clear return & credit policy",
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
                        {leadsToday.toLocaleString()}
                      </span>
                      leads delivered today
                    </span>
                  </div>

                </div>
              </AnimatedItem>

              <AnimatedItem delay={150}>
                <div id="insurance-quote" className="lg:sticky lg:top-28 scroll-mt-28">
                  <InsuranceQuiz
                    submitted={formSubmitted}
                    onSubmit={() => setFormSubmitted(true)}
                    heading="Get insurance leads & calls"
                    sub="Four quick questions, then your details — about a minute."
                  />
                </div>
              </AnimatedItem>

            </div>

          </div>
        </section>

        {/* We get insurance — three quick highlights */}
        <section className="py-20 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-10 text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  We get insurance
                </span>
                <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                  Insurance demand is calendar-driven and unforgiving about freshness — so we buy it that way.
                </p>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { title: "AEP timing", text: "Medicare campaigns built around enrollment windows." },
                { title: "Same-day fresh", text: "Final expense demand delivered while it's hot." },
                { title: "True switch-intent", text: "Auto & home shoppers ready to bind today." },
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


        {/* Sub-vertical breakdown */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  Sub-verticals
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Coverage across every major insurance line
                </h2>
              </div>
            </AnimatedItem>
            <AnimatedItem delay={100}>
              <CoverageShowcase />
            </AnimatedItem>

            {/* Mid-page CTA band */}
            <AnimatedItem delay={200} className="mt-10">
              <div className="neo-glow relative overflow-hidden rounded-3xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/30 p-8 text-center sm:p-10">
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-[var(--color-baltic-sea-100)] sm:text-3xl text-balance">
                    Ready to buy insurance leads?
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                    Get a tailored traffic plan for your states, lines, and daily caps — live in days.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a href="#insurance-cta">
                      <Button
                        size="lg"
                        className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-8 h-12 font-semibold"
                      >
                        <Lightning weight="fill" className="mr-2 h-4 w-4" />
                        Get insurance leads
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

        {/* How delivery works */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  How delivery works
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  From consumer request to your pipeline — in seconds
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {[
                { icon: MagnifyingGlass, title: "Consumer request", text: "A shopper searches, compares, or requests a quote through our compliant campaigns." },
                { icon: ShieldCheck, title: "QA screening", text: "Our QA team vets the source and screens the interaction for genuine intent." },
                { icon: Certificate, title: "Consent verified", text: "TCPA opt-in confirmed and documented with TrustedForm / Jornaya certificates." },
                { icon: PhoneCall, title: "Delivered to you", text: "The call or lead routes live to your team, matched to your exact filters." },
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
                  Buy on the filters that matter to you
                </h2>
                <p className="mt-4 text-base text-[var(--color-baltic-sea-400)]">
                  Precision isn't an add-on — it's how every campaign is configured.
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

        {/* Quality & compliance + proof */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <AnimatedItem>
                <div>
                  <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                    Quality &amp; compliance
                  </span>
                  <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                    In insurance, compliance is a buying criterion — not fine print
                  </h2>
                  <ul className="mt-8 space-y-4">
                    {[
                      "Dedicated QA team screens every traffic source before it reaches you",
                      "Full TCPA opt-in on every lead and call",
                      "TrustedForm & Jornaya certificates on every record",
                      "Freshly generated demand — never aged or recycled data",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[var(--color-baltic-sea-300)]">
                        <ShieldCheck weight="fill" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-keppel-400)]" />
                        <span className="text-base leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs leading-relaxed text-[var(--color-baltic-sea-600)]">
                    RAY Advertising is not affiliated with or endorsed by Medicare, CMS, or any
                    government agency.
                  </p>
                </div>
              </AnimatedItem>
              <AnimatedItem delay={150}>
                <div className="flex h-full flex-col items-center justify-center gap-6">
                  <ConsentLedgerGraphic />
                  <BentoCard className="w-full p-6">
                    <blockquote className="text-base leading-relaxed text-[var(--color-baltic-sea-300)]">
                      "The Medicare transfers from RAY outperformed every other source we tested
                      last AEP — cleaner consent, longer calls, better close rates."
                    </blockquote>
                    <p className="mt-3 text-sm text-[var(--color-baltic-sea-500)]">
                      — Director of Sales, national insurance agency
                    </p>
                  </BentoCard>
                </div>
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
                  Insurance buyer questions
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
                        className={`h-5 w-5 text-[var(--color-baltic-sea-500)] transition-all duration-300 group-hover:text-[var(--color-keppel-400)] ${openFaq === i ? "rotate-180 text-[var(--color-keppel-400)]" : ""}`}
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
        <section id="insurance-cta" className="py-24 border-t border-[var(--color-baltic-sea-900)] scroll-mt-28">
          <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Start buying insurance leads
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                  Tell us what you need — your inquiry arrives pre-qualified, and a dedicated
                  account manager follows up within one business day.
                </p>
                <a href="tel:+18888709196" className="mt-4 inline-flex min-h-6 items-center gap-2 py-0.5 text-sm font-medium text-[var(--color-keppel-400)] hover:underline">
                  <PhoneCall weight="fill" className="h-4 w-4" />
                  Prefer to talk? (888) 870-9196
                </a>
              </div>
              <InsuranceQuiz
                idPrefix="cta"
                submitted={formSubmitted}
                onSubmit={() => setFormSubmitted(true)}
                heading="Request insurance leads"
                sub="Answer four quick questions — volume live within days."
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
          <a href="#insurance-cta" className="flex-[1.4]">
            <Button className="w-full bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full py-3 h-auto text-sm shadow-lg shadow-[var(--color-keppel-400)]/20">
              <Lightning weight="fill" className="mr-1.5 h-4 w-4" />
              Get leads
            </Button>
          </a>
        </div>

      </main>
      <Footer />
    </div>
  );
}
