import { createFileRoute, Link } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import {
  GraduationCap,
  AirplaneTilt,
  DeviceMobile,
  DownloadSimple,
  DiceFive,
  Heart,
  Package,
  Code,
  WifiHigh,
  Briefcase,
  Scales,
  Lightning,
  PhoneCall,
  ShieldCheck,
  Globe,
  ChartLineUp,
  Users,
  ArrowRight,
} from "@phosphor-icons/react/dist/ssr";

const title = "Other Verticals We Work In | RAY Advertising";
const description =
  "Beyond lead generation — we run performance campaigns across education, travel, MVAS, app installs, iGaming, adult, COD, software, telecom, jobs and legal.";

export const Route = createFileRoute("/verticals/other")({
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
  component: OtherVerticalsPage,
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

const VERTICALS = [
  {
    icon: GraduationCap,
    name: "Education",
    line: "Degree programs, online courses, certifications, and vocational training — matched to students by field of study, location, and stage of research.",
    tags: ["Enrolment intent", "Search & native"],
  },
  {
    icon: AirplaneTilt,
    name: "Travel & Flights",
    line: "Flight, hotel, cruise, and package demand where seasonality and route-level targeting decide the whole campaign.",
    tags: ["Seasonal scaling", "Route targeting"],
  },
  {
    icon: DeviceMobile,
    name: "MVAS",
    line: "Mobile value-added services and carrier billing flows, run with carrier-compliant creatives and clean traffic sources.",
    tags: ["Carrier billing", "Compliance-first"],
  },
  {
    icon: DownloadSimple,
    name: "App Installs",
    line: "User acquisition for iOS and Android with post-install event tracking, so we optimise toward active users, not just downloads.",
    tags: ["CPI & CPE", "Event tracking"],
  },
  {
    icon: DiceFive,
    name: "iGaming",
    line: "Casino, sportsbook, and betting acquisition in regulated markets, targeted by geo, licence, and depositor quality.",
    tags: ["Geo-licensed", "Depositor quality"],
  },
  {
    icon: Heart,
    name: "Adult",
    line: "Mainstream-compliant adult campaigns run through vetted networks and placements with strict brand-safety rules.",
    tags: ["Vetted placements", "Age-gated"],
  },
  {
    icon: Package,
    name: "COD",
    line: "Cash-on-delivery offers in emerging markets, tuned for delivery rate and order confirmation, not just raw order volume.",
    tags: ["Emerging markets", "Delivery-rate focus"],
  },
  {
    icon: Code,
    name: "Software",
    line: "SaaS trials, downloads, utilities, and security products — from free-trial signups to paid conversion tracking.",
    tags: ["Trials & demos", "B2B & B2C"],
  },
  {
    icon: WifiHigh,
    name: "Telecom",
    line: "Internet, mobile, TV, and bundle offers with address- and carrier-level availability targeting.",
    tags: ["Serviceability", "Calls & web"],
  },
  {
    icon: Briefcase,
    name: "Jobs",
    line: "Recruitment and job-board traffic for high-volume hiring, targeted by role, location, and licence or certification.",
    tags: ["High-volume hiring", "Role targeting"],
  },
  {
    icon: Scales,
    name: "Legal",
    line: "Mass tort, personal injury, and legal services campaigns run with strict claim-language and qualification standards.",
    tags: ["Case qualification", "Strict claims review"],
  },
];

const HOW_WE_WORK = [
  {
    icon: Globe,
    title: "We start with your market",
    text: "Every vertical has its own rules, seasonality, and buyer behaviour. We map the market, the competition, and the regulation before a dollar is spent.",
  },
  {
    icon: Users,
    title: "We source the right audience",
    text: "Our media network spans search, native, social, display, email, push, and direct placements — chosen per vertical, not applied as a template.",
  },
  {
    icon: ShieldCheck,
    title: "We keep it compliant",
    text: "Creative review, brand-safety rules, and fraud screening are built into the workflow, with the extra checks each regulated vertical demands.",
  },
  {
    icon: ChartLineUp,
    title: "We optimise on your metric",
    text: "Whether that's cost per install, first-time depositor, confirmed delivery, enrolment, or signed case — we report and optimise on the number that pays you.",
  },
];

const MODELS = [
  { name: "CPA / CPL", who: "Pay per acquisition or qualified action." },
  { name: "CPI / CPE", who: "Pay per install or post-install event." },
  { name: "CPC / CPM", who: "Managed media buying at scale." },
  { name: "Revenue share", who: "Aligned on long-term customer value." },
];

/* ------------------------------ page ------------------------------ */

function OtherVerticalsPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        {/* Hero */}
        <section className="pt-36 pb-16">
          <div className="mx-auto max-w-[1000px] px-5 sm:px-6 lg:px-12 text-center">
            <AnimatedItem>
              <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                Other verticals
              </span>
              <h1 className="mt-4 text-4xl font-bold text-[var(--color-baltic-sea-100)] md:text-5xl lg:text-[3.3rem] lg:leading-[1.06] text-balance">
                Lead generation is where we started —{" "}
                <span className="text-[var(--color-keppel-400)]">not where we stop</span>
              </h1>
              <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                Alongside our core lead and call verticals, we run performance campaigns across a
                wide set of industries — each with its own audience, rules, and success metric. If
                your offer converts, we can find the people for it.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link to="/contact">
                  <Button
                    size="lg"
                    className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-8 h-12 font-semibold"
                  >
                    <Lightning weight="fill" className="mr-2 h-4 w-4" />
                    Talk about your vertical
                  </Button>
                </Link>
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
            </AnimatedItem>
          </div>
        </section>

        {/* Vertical grid */}
        <section className="py-20 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  Where else we work
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  Industries we run campaigns in
                </h2>
                <p className="mt-4 text-lg text-[var(--color-baltic-sea-400)] text-pretty">
                  Some of these are lead-driven, some are install- or order-driven, and some are
                  pure media buying. The approach changes with the vertical.
                </p>
              </div>
            </AnimatedItem>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VERTICALS.map((v, i) => (
                <AnimatedItem key={v.name} delay={70 * (i + 1)} className="h-full">
                  <BentoCard className="group h-full p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-keppel-700)]/60">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-keppel-900)]">
                      <v.icon weight="duotone" className="h-6 w-6 text-[var(--color-keppel-400)]" />
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[var(--color-baltic-sea-100)]">{v.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{v.line}</p>
                    <div className="mt-4 flex flex-wrap gap-2 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                      {v.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40 px-3 py-1 text-[11px] font-medium text-[var(--color-keppel-300)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </BentoCard>
                </AnimatedItem>
              ))}

              {/* Your vertical card */}
              <AnimatedItem delay={70 * (VERTICALS.length + 1)} className="h-full">
                <Link to="/contact" className="block h-full">
                  <BentoCard className="group flex h-full flex-col justify-center border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/30 p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--color-keppel-500)]">
                    <h3 className="text-lg font-semibold text-[var(--color-baltic-sea-100)]">
                      Not listed here?
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">
                      Tell us the offer and the market. If there's real demand behind it, we'll build
                      the plan to reach it.
                    </p>
                    <span className="mt-4 inline-flex items-center justify-center gap-1.5 text-sm font-medium text-[var(--color-keppel-400)]">
                      Start a conversation
                      <ArrowRight weight="bold" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </BentoCard>
                </Link>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* How we approach a new vertical */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="mb-14 max-w-2xl">
                <span className="text-sm font-medium text-[var(--color-keppel-400)] uppercase tracking-wider">
                  How we work
                </span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-100)] md:text-4xl text-balance">
                  The same discipline, whatever the industry
                </h2>
              </div>
            </AnimatedItem>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HOW_WE_WORK.map((h, i) => (
                <AnimatedItem key={h.title} delay={110 * (i + 1)} className="h-full">
                  <BentoCard className="flex h-full gap-4 p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--color-keppel-900)]">
                      <h.icon weight="duotone" className="h-6 w-6 text-[var(--color-keppel-400)]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-[var(--color-baltic-sea-100)]">{h.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{h.text}</p>
                    </div>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MODELS.map((m, i) => (
                <AnimatedItem key={m.name} delay={80 * (i + 1)} className="h-full">
                  <BentoCard className="h-full p-5">
                    <p className="text-sm font-semibold text-[var(--color-keppel-300)]">{m.name}</p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-baltic-sea-400)]">{m.who}</p>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-24 border-t border-[var(--color-baltic-sea-900)]">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6 lg:px-12">
            <AnimatedItem>
              <div className="neo-glow relative overflow-hidden rounded-3xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/30 p-8 text-center sm:p-12">
                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-[var(--color-baltic-sea-100)] sm:text-3xl text-balance">
                    Tell us about your vertical
                  </h2>
                  <p className="mx-auto mt-3 max-w-xl text-base text-[var(--color-baltic-sea-400)]">
                    Share your offer, your market, and the metric that matters. We'll come back with
                    an honest view of what's possible — and how quickly.
                  </p>
                  <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link to="/contact">
                      <Button
                        size="lg"
                        className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-8 h-12 font-semibold"
                      >
                        <Lightning weight="fill" className="mr-2 h-4 w-4" />
                        Get in touch
                      </Button>
                    </Link>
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
      </main>
      <Footer />
    </div>
  );
}
