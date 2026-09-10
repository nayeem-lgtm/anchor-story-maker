import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import { FinanceQuiz } from "@/components/finance-quiz";
import {
  Lightning,
  ShieldCheck,
  Certificate,
  PhoneCall,
  ArrowRight,
  MapPin,
  CaretDown,
  MagnifyingGlass,
  HandCoins,
  Scales,
  CreditCard,
  Wrench,
  ChartLineUp,
  Bank,
  Car,
  GraduationCap,
  House,
  Heartbeat,
  Coins,
  PiggyBank,
} from "@phosphor-icons/react/dist/ssr";

const title = "Finance Leads & Calls | RAY Advertising";
const description =
  "High-intent finance consumers delivered as inbound calls, live transfers, and real-time leads — personal loans, debt settlement, credit repair, mortgage, and more.";

export const Route = createFileRoute("/verticals/finance")({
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
  component: FinancePage,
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

const PRODUCTS = [
  {
    icon: HandCoins,
    name: "Personal Loans",
    line: "Pre-qualified borrowers actively comparing personal loan offers.",
    formats: ["Inbound calls", "Web leads"],
  },
  {
    icon: Scales,
    name: "Debt Settlement",
    line: "Consumers carrying $10k+ in unsecured debt, ready to enroll.",
    formats: ["Live transfers", "Web leads"],
  },
  {
    icon: CreditCard,
    name: "Credit Card Debt",
    line: "Card holders looking for consolidation and relief options.",
    formats: ["Live transfers", "Inbound calls"],
  },
  {
    icon: Wrench,
    name: "Credit Repair",
    line: "Consumers disputing errors and rebuilding their credit profile.",
    formats: ["Inbound calls", "Web leads"],
  },
  {
    icon: ChartLineUp,
    name: "Credit Score",
    line: "Score monitoring and report users with proven financial intent.",
    formats: ["Web leads", "Ping/post"],
  },
  {
    icon: Bank,
    name: "Mortgage",
    line: "Purchase and refinance shoppers matched to your loan officers.",
    formats: ["Live transfers", "Exclusive leads"],
  },
];

const MORE_PRODUCTS = [
  { icon: Car, name: "Auto Loans" },
  { icon: GraduationCap, name: "Student Loans" },
  { icon: House, name: "Home Equity" },
  { icon: Heartbeat, name: "Medical Debt" },
  { icon: Coins, name: "Payday Alternatives" },
  { icon: PiggyBank, name: "Banking & Savings" },
];

const LEAD_TYPES = [
  { name: "Inbound calls", who: "Best if your agents close on the phone and want zero dial time." },
  { name: "Live transfers", who: "Best if you want a pre-qualified consumer already on the line." },
  { name: "Real-time web leads", who: "Best if you have a fast follow-up process and a CRM." },
  { name: "Ping/post", who: "Best if you want to bid on the consumers that fit your filters." },
];

const TARGETING_FILTERS = [
  "Product type",
  "State / geo",
  "Debt or loan amount",
  "Credit band",
  "Homeowner status",
  "Income range",
  "Age of request",
];

const FAQS = [
  {
    question: "Are the calls and leads exclusive to me?",
    answer:
      "You choose. Exclusive calls and leads go only to your company. Shared options cost less per lead — and an exclusive lead is never quietly resold.",
  },
  {
    question: "Can you filter by credit, debt amount, or state?",
    answer:
      "Yes. Campaigns are built around your exact filters — state licensing, minimum debt, credit band, homeowner status, and more — before a lead or call ever reaches you.",
  },
  {
    question: "How do you handle compliance in finance?",
    answer:
      "Every consumer opts in with full TCPA consent, documented with TrustedForm and/or Jornaya certificates. Campaign copy follows a compliance checklist before it ever runs.",
  },
  {
    question: "How fast are leads delivered?",
    answer:
      "In seconds. Consumer requests are screened, consent-verified, and routed live as a call, a transfer, or a lead post while the intent is still hot.",
  },
  {
    question: "Is there a minimum volume?",
    answer:
      "Minimums depend on product and target states. Tell us your filters and capacity and we'll structure a pilot that proves quality first.",
  },
];

/* ------------------------------ page ------------------------------ */

function FinancePage() {
  const [callsToday, setCallsToday] = useState(2964);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setCallsToday((n) => n + Math.floor(Math.random() * 3) + 1);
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
                    Finance consumers with real intent — delivered to your team{" "}
                    <span className="text-[var(--color-keppel-400)]">in real time</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                    Personal loans, debt settlement, credit card debt, credit repair, credit score,
                    mortgage and more — as inbound calls, live transfers, or real-time leads matched
                    to your filters.
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {[
                      "Exclusive or shared — your call",
                      "State & credit-band targeting",
                      "Live in days, not months",
                      "Full TCPA consent on file",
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
                        {callsToday.toLocaleString()}
                      </span>
                      finance calls today
                    </span>
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem delay={150}>
                <div id="finance-quote" className="lg:sticky lg:top-28 scroll-mt-28">
                  <FinanceQuiz
                    submitted={formSubmitted}
                    onSubmit={() => setFormSubmitted(true)}
                    heading="Get finance leads & calls"
                    sub="Four quick questions, then your details — about a minute."
                  />
                </div>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* We know finance */}
        <section className="py-20 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-10 text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  We know finance
                </span>
                <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                  Financial decisions are urgent and emotional. A consumer buried in card debt isn't
                  browsing — they're ready to talk to whoever answers first.
                </p>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { title: "Filtered by default", text: "State, credit band, debt amount — matched before delivery." },
                { title: "Motivated, not curious", text: "Consumers with a real problem and a decision to make today." },
                { title: "Speed wins the deal", text: "Screened demand routed to your agents in seconds, not minutes." },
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

        {/* Featured products */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  Featured products
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Our strongest finance verticals
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((p, i) => (
                <AnimatedItem key={p.name} delay={80 * (i + 1)} className="h-full">
                  <BentoCard className="group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-keppel-700)]/60">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-keppel-900)]">
                      <p.icon weight="duotone" className="h-6 w-6 text-[var(--color-keppel-400)]" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[var(--color-baltic-sea-100)]">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{p.line}</p>
                    <div className="mt-4 flex flex-wrap gap-2 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                      {p.formats.map((f) => (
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
                    Whatever your finance offer, we cover it.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {MORE_PRODUCTS.map((m) => (
                    <div
                      key={m.name}
                      className="flex items-center gap-2.5 rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/40 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-keppel-600)]/60 hover:bg-[var(--color-keppel-950)]/25"
                    >
                      <m.icon weight="duotone" className="h-5 w-5 shrink-0 text-[var(--color-keppel-400)]" />
                      <span className="text-sm font-medium text-[var(--color-baltic-sea-200)]">{m.name}</span>
                    </div>
                  ))}
                </div>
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
                    Ready to buy finance leads?
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                    Get a tailored traffic plan for your product, target states, and daily caps — live in days.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a href="#finance-cta">
                      <Button
                        size="lg"
                        className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-8 h-12 font-semibold"
                      >
                        <Lightning weight="fill" className="mr-2 h-4 w-4" />
                        Get finance leads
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
                  From consumer request to your agent — in seconds
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {[
                { icon: MagnifyingGlass, title: "Consumer request", text: "A consumer compares options and submits a request through our compliant campaigns." },
                { icon: ShieldCheck, title: "Filter screening", text: "We confirm product, state, debt or loan amount, and your custom filters." },
                { icon: Certificate, title: "Consent verified", text: "TCPA opt-in documented with TrustedForm and/or Jornaya certificates." },
                { icon: PhoneCall, title: "Delivered to you", text: "Routed live as an inbound call, a warm transfer, or a real-time lead post." },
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

            {/* Lead & call types */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {LEAD_TYPES.map((l, i) => (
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
                  Only the consumers your team can close
                </h2>
                <p className="mt-4 text-base text-[var(--color-baltic-sea-400)]">
                  Your filters are the default, not an upsell.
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
                    Speed plus intent, matched to your filters
                  </h2>
                  <ul className="mt-8 space-y-4">
                    {[
                      "Consumers actively comparing options right now — not aged or recycled data",
                      "Every call and lead screened for product, state, and your custom filters",
                      "Full TCPA opt-in with TrustedForm & Jornaya certificates on file",
                      "Delivered while intent is highest, as a call, transfer, or lead post",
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
                    "The debt settlement transfers come in pre-qualified and inside our licensed
                    states. Our agents stopped cold dialing and started enrolling the same week."
                  </blockquote>
                  <p className="mt-3 text-sm text-[var(--color-baltic-sea-500)]">
                    — Director, national debt relief company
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
                  Finance buyer questions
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
        <section id="finance-cta" className="py-24 border-t border-[var(--color-baltic-sea-900)] scroll-mt-28">
          <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Start buying finance leads
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                  Tell us your products and target states — your inquiry arrives pre-qualified, and
                  a dedicated account manager follows up within one business day.
                </p>
                <a href="tel:+18888709196" className="mt-4 inline-flex min-h-6 items-center gap-2 py-0.5 text-sm font-medium text-[var(--color-keppel-400)] hover:underline">
                  <PhoneCall weight="fill" className="h-4 w-4" />
                  Prefer to talk? (888) 870-9196
                </a>
              </div>
              <FinanceQuiz
                idPrefix="cta"
                submitted={formSubmitted}
                onSubmit={() => setFormSubmitted(true)}
                heading="Request finance leads"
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
          <a href="#finance-cta" className="flex-[1.4]">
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
