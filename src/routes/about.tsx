import { createFileRoute, Link } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { OrbitEcosystem } from "@/components/orbit-ecosystem";
import { Button } from "@/components/ui/button";
import offervaultBadge from "@/assets/offervault-badge.asset.json";
import {
  Lightning,
  Target,
  Eye,
  ShieldCheck,
  Scales,
  Broadcast,
  Handshake,
  PhoneIncoming,
  Leaf,
  ShoppingBag,
  Gift,
  Funnel,
  UsersThree,
  ChartLineUp,
} from "@phosphor-icons/react/dist/ssr";

const title = "About Us | RAY Advertising";
const description =
  "RAY Advertising is a performance marketing and lead-generation network connecting businesses with real, ready-to-convert customers through high-intent leads and inbound calls.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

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


const DIFFERENTIATORS = [
  {
    icon: ShieldCheck,
    title: "Quality-first, always",
    description:
      "Every source is screened by a dedicated QA team, and every lead is freshly generated — never aged or recycled.",
  },
  {
    icon: Scales,
    title: "Compliance built in",
    description:
      "TCPA opt-in, TrustedForm, and Jornaya verification give our buyers documented consent on every record.",
  },
  {
    icon: Broadcast,
    title: "Real-time and transparent",
    description:
      "Leads and calls are delivered live, with source-level reporting so buyers see exactly what's working.",
  },
  {
    icon: Handshake,
    title: "A true partnership",
    description:
      "Dedicated account managers optimize campaigns alongside our clients — we grow when they grow.",
  },
];

const VERTICALS_SERVED = [
  { icon: ShieldCheck, label: "Insurance" },
  { icon: PhoneIncoming, label: "Home Services" },
  { icon: ChartLineUp, label: "Finance" },
  { icon: Leaf, label: "Nutra" },
  { icon: ShoppingBag, label: "Ecommerce" },
  { icon: Gift, label: "Sweepstakes" },
];

function AboutPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        {/* Hero */}
        <section className="pt-44 pb-24">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem delay={0}>
              <div className="mx-auto max-w-3xl text-center">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  About RAY Advertising
                </span>
                <h1 className="mt-4 text-4xl font-bold text-[var(--color-baltic-sea-100)] md:text-6xl text-balance">
                  We connect businesses with customers who are{" "}
                  <span className="text-[var(--color-keppel-400)]">ready to buy</span>
                </h1>
                <p className="mt-6 text-lg text-[var(--color-baltic-sea-400)] text-pretty md:text-xl">
                  A performance marketing and lead-generation network built to do one thing
                  exceptionally well — and measured by one thing only: your growth.
                </p>
              </div>
            </AnimatedItem>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <AnimatedItem delay={0}>
                <div className="relative lg:sticky lg:top-32 self-start">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 blur-2xl"
                    style={{
                      background:
                        "radial-gradient(55% 60% at 30% 50%, color-mix(in oklch, var(--background) 82%, transparent) 0%, color-mix(in oklch, var(--background) 45%, transparent) 50%, transparent 78%)",
                    }}
                  />
                  <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                    Who we are
                  </span>
                  <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                    The partner that keeps qualified prospects flowing
                  </h2>

                  <BentoCard className="mt-10 flex flex-col items-center justify-center gap-6 p-8 text-center">
                    <img
                      src={offervaultBadge.url}
                      alt="OfferVault Winner badge — RAY Advertising, Top Pay Per Call Network"
                      className="mx-auto block h-auto w-48 md:w-56"
                      loading="lazy"
                    />
                    <div className="mx-auto">
                      <p className="text-base font-semibold text-[var(--color-baltic-sea-100)]">
                        Top Pay Per Call Network
                      </p>
                      <p className="mt-1 text-sm text-[var(--color-baltic-sea-400)]">
                        Recognized by OfferVault two years running — 2025 &amp; 2026
                      </p>
                    </div>
                  </BentoCard>
                </div>
              </AnimatedItem>
              <AnimatedItem delay={150}>
                <div className="space-y-5 text-base leading-relaxed text-[var(--color-baltic-sea-400)]">
                  <p>
                    RAY Advertising is a performance marketing and lead-generation network built to
                    do one thing exceptionally well: connect business owners with customers who are
                    ready to buy.
                  </p>
                  <p>
                    We generate high-intent leads and inbound calls across insurance, home services,
                    finance, and legal — and deliver them, in real time, to the advertisers and
                    business owners who can serve them. For the agency owner buying final expense
                    calls, the solar company that needs its phones ringing, the debt-relief firm
                    that lives or dies by lead quality — we're the partner that keeps qualified
                    prospects flowing so their teams can focus on closing, not chasing.
                  </p>
                  <p>
                    Our work hasn't gone unnoticed: RAY Advertising has been recognized as a Top Pay
                    Per Call Network by OfferVault two years in a row — 2025 and 2026 — a reflection
                    of the quality, compliance, and consistency our partners count on every day.
                  </p>
                  <p>
                    Every lead and call we send is freshly generated, screened by a dedicated QA
                    team, and backed by full TCPA compliance — because we know a lead is only worth
                    something if it's real, consented, and ready to convert. That's the standard we
                    hold on every campaign, whether a buyer needs a handful of exclusive calls a day
                    or thousands of leads a month.
                  </p>
                  <p>
                    More than a lead vendor, we work as an extension of our clients' businesses: a
                    dedicated account manager, transparent real-time reporting, and the flexibility
                    to scale volume up or down as their goals change. When our clients grow, we grow
                    — and that's exactly how we've built RAY Advertising.
                  </p>
                </div>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
              {/* Left: content */}
              <AnimatedItem delay={0}>
                <div>
                  <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                    What we do
                  </span>
                  <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                    We turn marketing traffic into real business
                  </h2>
                  <div className="mt-6 space-y-5 text-base leading-relaxed text-[var(--color-baltic-sea-400)]">
                    <p>
                      We generate the phone calls and qualified leads that keep our clients'
                      pipelines full — freshly generated, screened by our QA team, and fully
                      TCPA-compliant before they ever reach you.
                    </p>
                    <p>
                      Our media buyers run compliant campaigns across search, social, and native,
                      then route every consumer in real time to the advertiser best suited to serve
                      them — no aged data, no recycled records, no surprises.
                    </p>
                    <p>
                      Buyers choose the volume, the geography, and the delivery method: exclusive
                      inbound calls, real-time lead posts, or a blend of both, with source-level
                      reporting so they always know what's working.
                    </p>
                  </div>

                  <div className="mt-10">
                    <div className="flex items-center gap-3">
                      <p className="text-sm font-medium text-[var(--color-baltic-sea-100)] uppercase tracking-wider">
                        Verticals we serve
                      </p>
                      <span className="h-px flex-1 bg-[var(--color-baltic-sea-900)]" />
                    </div>
                    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                      {VERTICALS_SERVED.map((v) => (
                        <li
                          key={v.label}
                          className="neo-glow-tile group relative overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-900)] bg-[var(--color-baltic-sea-950)]/40 px-5 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-keppel-400)]/50"
                        >
                          <span className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-[var(--color-keppel-400)]/10 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100" />
                          <div className="relative flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-keppel-900)] transition-transform duration-300 group-hover:scale-110">
                              <v.icon
                                weight="duotone"
                                className="h-5 w-5 text-[var(--color-keppel-400)]"
                              />
                            </span>
                            <p className="text-base font-semibold text-[var(--color-baltic-sea-100)]">
                              {v.label}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </AnimatedItem>

              {/* Right: orbiting partner ecosystem */}
              <AnimatedItem delay={150} className="h-full">
                <div className="flex h-full min-h-[480px] w-full items-center justify-center lg:min-h-[640px]">
                  <OrbitEcosystem />
                </div>
              </AnimatedItem>
            </div>
          </div>
        </section>


        {/* Mission & Vision */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-4 lg:grid-cols-2">
              <AnimatedItem delay={100} className="h-full">
                <BentoCard className="flex h-full flex-col p-8 md:p-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-keppel-900)] transition-transform duration-300 group-hover:scale-110">
                    <Target weight="duotone" className="h-7 w-7 text-[var(--color-keppel-400)]" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-[var(--color-baltic-sea-100)]">
                    Our Mission
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-baltic-sea-400)]">
                    To help business owners grow by connecting them with real, ready-to-convert
                    customers. We exist to take the guesswork out of customer acquisition —
                    delivering high-intent leads and inbound calls that are vetted, compliant, and
                    built to close, so our clients can spend less time chasing prospects and more
                    time closing them.
                  </p>
                </BentoCard>
              </AnimatedItem>
              <AnimatedItem delay={200} className="h-full">
                <BentoCard className="flex h-full flex-col p-8 md:p-10">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-keppel-900)] transition-transform duration-300 group-hover:scale-110">
                    <Eye weight="duotone" className="h-7 w-7 text-[var(--color-keppel-400)]" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-[var(--color-baltic-sea-100)]">
                    Our Vision
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[var(--color-baltic-sea-400)]">
                    To become the most trusted lead and call partner in performance marketing — the
                    name business owners think of first when they want to grow. We're building a
                    network where quality always outranks volume, where every lead is one a business
                    would be glad to answer, and where our clients' growth is the truest measure of
                    our success.
                  </p>
                </BentoCard>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* What Sets Us Apart */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem delay={0}>
              <div className="relative mb-16 max-w-2xl">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-x-8 -inset-y-6 -z-10 blur-2xl"
                  style={{
                    background:
                      "radial-gradient(55% 60% at 30% 50%, color-mix(in oklch, var(--background) 82%, transparent) 0%, color-mix(in oklch, var(--background) 45%, transparent) 50%, transparent 78%)",
                  }}
                />
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  The RAY standard
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  What sets us apart
                </h2>
              </div>
            </AnimatedItem>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DIFFERENTIATORS.map((item, i) => (
                <AnimatedItem key={item.title} delay={120 * (i + 1)} className="h-full">
                  <BentoCard className="flex h-full flex-col">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-keppel-900)] transition-transform duration-300 group-hover:scale-110">
                      <item.icon
                        weight="duotone"
                        className="h-6 w-6 text-[var(--color-keppel-400)]"
                      />
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-[var(--color-baltic-sea-100)] text-balance">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">
                      {item.description}
                    </p>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-12 border-t border-[var(--color-baltic-sea-100)]/60">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem delay={0}>
              <div className="relative mx-auto max-w-xl overflow-hidden rounded-full border border-[var(--color-baltic-sea-200)]/70 bg-white/90 px-8 py-6 text-center shadow-[0_12px_32px_-12px_rgba(15,23,42,0.06)] backdrop-blur-sm md:py-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 opacity-50"
                  style={{
                    background:
                      "radial-gradient(70% 50% at 50% 0%, color-mix(in oklch, var(--color-keppel-100) 60%, transparent) 0%, transparent 60%)",
                  }}
                />

                <div className="relative flex flex-col items-center gap-3">
                  <h2 className="text-lg font-semibold text-[var(--color-baltic-sea-100)] md:text-xl text-balance">
                    When our clients grow, we grow
                  </h2>
                  <p className="mx-auto max-w-sm text-sm text-[var(--color-baltic-sea-300)] text-pretty">
                    Stop chasing prospects. Start closing them.
                  </p>
                  <div className="mt-1 flex flex-wrap items-center justify-center gap-2.5">
                    <Link to="/contact">
                      <Button className="rounded-full bg-[var(--color-keppel-500)] px-5 py-2 h-auto text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[var(--color-keppel-600)] hover:shadow-md">
                        <Lightning weight="fill" className="mr-1.5 h-3.5 w-3.5" />
                        Get Started
                      </Button>
                    </Link>
                    <Link to="/services">
                      <Button
                        variant="outline"
                        className="rounded-full border-[var(--color-baltic-sea-200)] bg-white px-5 py-2 h-auto text-xs font-semibold text-[var(--color-baltic-sea-200)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-keppel-400)] hover:text-[var(--color-keppel-700)]"
                      >
                        Explore Services
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </AnimatedItem>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
