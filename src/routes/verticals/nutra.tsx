import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import { NutraQuiz } from "@/components/nutra-quiz";
import { CategoriesMarquee } from "@/components/nutra-graphics";
import {
  Lightning,
  Barbell,
  GenderMale,
  GenderFemale,
  Bone,
  Sparkle,
  Scissors,
  MoonStars,
  Stethoscope,
  Pill,
  MagnifyingGlass,
  ShieldCheck,
  Certificate,
  PhoneCall,
  ArrowRight,
  MapPin,
  CaretDown,
} from "@phosphor-icons/react/dist/ssr";

const title = "Nutra Leads & Calls | RAY Advertising";
const description =
  "Health-conscious buyers ready to purchase, connected to your offer in real time — inbound calls, live transfers, and real-time leads for weight loss, men's & women's health, joint, beauty, sleep and more.";

export const Route = createFileRoute("/verticals/nutra")({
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
  component: NutraPage,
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
    icon: Barbell,
    name: "Weight Loss",
    line: "High-intent dieters and GLP-1-era shoppers actively comparing offers.",
    formats: ["Inbound calls", "Web leads"],
  },
  {
    icon: GenderMale,
    name: "Men's Health",
    line: "T-support, performance, and vitality buyers with strong AOVs.",
    formats: ["Live transfers", "Web leads"],
  },
  {
    icon: GenderFemale,
    name: "Women's Health",
    line: "Hormonal, wellness, and life-stage specific demand.",
    formats: ["Inbound calls", "Web leads"],
  },
  {
    icon: Bone,
    name: "Joint & Mobility",
    line: "45+ buyers looking for relief — loyal, refill-friendly customers.",
    formats: ["Live transfers", "Inbound calls"],
  },
  {
    icon: Sparkle,
    name: "Skin & Beauty",
    line: "Anti-aging and glow-up shoppers with high repeat purchase rates.",
    formats: ["Web leads", "Ping/post"],
  },
  {
    icon: Scissors,
    name: "Hair Care",
    line: "Growth, repair, and thickening buyers comparing treatments now.",
    formats: ["Web leads", "Exclusive leads"],
  },
  {
    icon: MoonStars,
    name: "Sleep",
    line: "Supplement and device shoppers tired of waiting — literally.",
    formats: ["Inbound calls", "Web leads"],
  },
  {
    icon: Stethoscope,
    name: "Digestive Health",
    line: "Gut, bloating, and comfort seekers ready to commit to a regimen.",
    formats: ["Live transfers", "Web leads"],
  },
  {
    icon: Pill,
    name: "Probiotics",
    line: "Subscription-minded buyers with the best retention curves in nutra.",
    formats: ["Inbound calls", "Exclusive leads"],
  },
];

const LEAD_TYPES = [
  { name: "Inbound calls", who: "Best if your team closes on the phone and wants zero dial time." },
  { name: "Live transfers", who: "Best if you want a screened shopper already on the line." },
  { name: "Real-time web leads", who: "Best if you have a fast follow-up process and a CRM." },
  { name: "Ping/post", who: "Best if you want to bid on the orders that fit your offer." },
];

const TARGETING_FILTERS = [
  "Category & offer type",
  "Age & gender",
  "State / geo",
  "First-time vs. repeat buyer",
  "AOV & billing model",
  "Subscription-friendly",
  "Traffic source",
];

const FAQS = [
  {
    question: "Are the calls and leads exclusive to me?",
    answer:
      "You choose. Exclusive calls and leads go only to your brand. Shared options cost less per lead — and an exclusive lead is never quietly resold.",
  },
  {
    question: "Do buyers match my offer's audience?",
    answer:
      "Yes. We target by category, age, gender, geo, and billing model, so the shoppers delivered actually fit your product and price point.",
  },
  {
    question: "What's the return or credit policy?",
    answer:
      "If a call or lead falls outside the agreed criteria — wrong category, out of geo, invalid contact, duplicate — submit it for review and credit under a clear, documented policy.",
  },
  {
    question: "How fast are leads delivered?",
    answer:
      "In seconds. Shopper requests are screened, consent-verified, and routed live as a call, a transfer, or a lead post while buying intent is still hot.",
  },
  {
    question: "Is there a minimum volume?",
    answer:
      "Minimums depend on category and traffic source. Tell us your offer and caps and we'll structure a pilot that proves quality first.",
  },
];

/* ------------------------------ page ------------------------------ */

function NutraPage() {
  const [leadsToday, setLeadsToday] = useState(5874);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setLeadsToday((n) => n + Math.floor(Math.random() * 3) + 1);
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const handleAsk = (_category: string) => {
    document.getElementById("nutra-cta")?.scrollIntoView({ behavior: "smooth" });
  };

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
                    Health-conscious buyers ready to purchase — delivered to your offer{" "}
                    <span className="text-[var(--color-keppel-400)]">in real time</span>
                  </h1>
                  <p className="mt-5 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                    Weight loss, men's & women's health, joint & mobility, beauty, sleep, digestive
                    and dozens more categories — delivered as inbound calls, live transfers, or
                    real-time leads matched to your audience.
                  </p>

                  <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                    {[
                      "Exclusive or shared — your call",
                      "Age, gender & geo targeting",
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
                      nutra leads today
                    </span>
                  </div>
                </div>
              </AnimatedItem>

              <AnimatedItem delay={150}>
                <div id="nutra-quote" className="lg:sticky lg:top-28 scroll-mt-28">
                  <NutraQuiz
                    submitted={formSubmitted}
                    onSubmit={() => setFormSubmitted(true)}
                    heading="Get nutra leads & calls"
                    sub="Three quick questions, then your details — about a minute."
                  />
                </div>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* We know nutra */}
        <section className="py-20 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-10 text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  We know nutra
                </span>
                <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                  These buyers are emotional, urgent, and comparing offers right now. The brand that
                  reaches them first usually gets the order — and the refill.
                </p>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                { title: "Intent-first sourcing", text: "Shoppers actively researching a fix — not recycled data lists." },
                { title: "Audience matched", text: "Age, gender, and geo filters aligned to your offer's sweet spot." },
                { title: "Compliance built in", text: "Documented opt-in on every call and lead, certificates on file." },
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

        {/* Featured categories */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  Featured categories
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Our strongest categories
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

            {/* And many more — categories in motion */}
            <AnimatedItem delay={200} className="mt-14">
              <div>
                <div className="mb-4 flex flex-wrap items-baseline gap-3">
                  <h3 className="text-xl font-bold text-[var(--color-baltic-sea-100)]">And many more</h3>
                  <p className="text-sm text-[var(--color-baltic-sea-400)]">
                    Whatever your category, we cover it — tap one to ask about volume.
                  </p>
                </div>
                <CategoriesMarquee onAsk={handleAsk} />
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
                    Ready to buy nutra leads?
                  </h3>
                  <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                    Get a tailored traffic plan for your category, audience, and daily caps — live in days.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a href="#nutra-cta">
                      <Button
                        size="lg"
                        className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-8 h-12 font-semibold"
                      >
                        <Lightning weight="fill" className="mr-2 h-4 w-4" />
                        Get nutra leads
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
                  From shopper request to your pipeline — in seconds
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
              {[
                { icon: MagnifyingGlass, title: "Shopper request", text: "A buyer researches a solution and submits a request through our compliant campaigns." },
                { icon: ShieldCheck, title: "QA screening", text: "We confirm the category, audience fit, and genuine buying intent." },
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
                  Only the buyers your offer fits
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
                    Real intent, matched to your audience
                  </h2>
                  <ul className="mt-8 space-y-4">
                    {[
                      "Shoppers actively looking right now — not aged or recycled data",
                      "Every call and lead screened for category and audience fit",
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
                    "The weight loss and joint calls come in already screened and matched to our
                    offer. Conversion rate doubled and refunds dropped within the first month."
                  </blockquote>
                  <p className="mt-3 text-sm text-[var(--color-baltic-sea-500)]">
                    — Director of Marketing, DTC supplement brand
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
                  Nutra buyer questions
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
        <section id="nutra-cta" className="py-24 border-t border-[var(--color-baltic-sea-900)] scroll-mt-28">
          <div className="mx-auto max-w-[900px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Start buying nutra leads
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                  Tell us your categories and audience — your inquiry arrives pre-qualified, and a
                  dedicated account manager follows up within one business day.
                </p>
                <a href="tel:+18888709196" className="mt-4 inline-flex min-h-6 items-center gap-2 py-0.5 text-sm font-medium text-[var(--color-keppel-400)] hover:underline">
                  <PhoneCall weight="fill" className="h-4 w-4" />
                  Prefer to talk? (888) 870-9196
                </a>
              </div>
              <NutraQuiz
                idPrefix="cta"
                submitted={formSubmitted}
                onSubmit={() => setFormSubmitted(true)}
                heading="Request nutra leads"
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
          <a href="#nutra-cta" className="flex-[1.4]">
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
