import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarBlank,
  ChartLine,
  Clock,
  Megaphone,
  PhoneCall,
  Sparkle,
  Tag,
  Target,
  TrendUp,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";

const title = "RAY Advertising Blog | Performance Marketing Insights";
const description =
  "Actionable insights on pay-per-call, lead generation, affiliate marketing, and media buying from the RAY Advertising team.";

export const Route = createFileRoute("/blog")({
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
  component: BlogPage,
});

type Category = "All" | "Pay Per Call" | "Lead Generation" | "Affiliate" | "Media Buying" | "Company";

const CATEGORIES: { label: Category; icon: typeof Tag }[] = [
  { label: "All", icon: Tag },
  { label: "Pay Per Call", icon: PhoneCall },
  { label: "Lead Generation", icon: Target },
  { label: "Affiliate", icon: UsersThree },
  { label: "Media Buying", icon: ChartLine },
  { label: "Company", icon: Megaphone },
];

const FEATURED = {
  title: "Why Pay-Per-Call Outperforms Form Leads in High-Intent Verticals",
  excerpt:
    "A live caller is the strongest buying signal you can capture. We break down the conversion gap between inbound calls and web-form leads across insurance, home services, and finance — and why buyers are shifting budgets accordingly.",
  category: "Pay Per Call" as Category,
  date: "Sep 2, 2026",
  readTime: "8 min read",
  author: "RAY Advertising",
};

const POSTS = [
  {
    title: "The 2026 Lead Generation Playbook: Quality Over Volume",
    excerpt:
      "TCPA-compliant consent, real-time verification, and buyer-side scoring are no longer optional. Here's how performance marketers are rebuilding their funnels around lead quality.",
    category: "Lead Generation" as Category,
    date: "Aug 28, 2026",
    readTime: "6 min read",
    author: "RAY Advertising",
  },
  {
    title: "Affiliate Onboarding: What Top Publishers Do Differently",
    excerpt:
      "The best affiliates treat compliance and quality as growth levers, not roadblocks. We share the onboarding practices that separate partners who scale from those who stall.",
    category: "Affiliate" as Category,
    date: "Aug 21, 2026",
    readTime: "5 min read",
    author: "RAY Advertising",
  },
  {
    title: "Media Buying for Pay-Per-Call: Where the Profitable Calls Come From",
    excerpt:
      "Search intent, social, and native each produce different caller profiles. We compare cost-per-call, duration, and conversion across channels so you can allocate with confidence.",
    category: "Media Buying" as Category,
    date: "Aug 14, 2026",
    readTime: "7 min read",
    author: "RAY Advertising",
  },
  {
    title: "Routing Logic 101: How Call Flows Protect Buyer Quality",
    excerpt:
      "Geographic filters, IVR qualification, and concurrency caps are the invisible layer between a caller and a buyer. A practical guide to getting them right.",
    category: "Pay Per Call" as Category,
    date: "Aug 7, 2026",
    readTime: "6 min read",
    author: "RAY Advertising",
  },
  {
    title: "Consent Records: Building a Compliance Moat That Scales",
    excerpt:
      "Every lead you deliver carries a legal footprint. We explain how a clean, auditable consent record becomes a competitive advantage — and a buyer retention tool.",
    category: "Lead Generation" as Category,
    date: "Jul 31, 2026",
    readTime: "5 min read",
    author: "RAY Advertising",
  },
  {
    title: "RAY Advertising at Affiliate World: What We Learned",
    excerpt:
      "Conference takeaways on the evolving performance landscape, emerging verticals, and where the smartest buyers are placing their bets in 2026.",
    category: "Company" as Category,
    date: "Jul 24, 2026",
    readTime: "4 min read",
    author: "RAY Advertising",
  },
];

function BlogPage() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? POSTS : POSTS.filter((p) => p.category === active);

  return (
    <>
      <Header />

      <main className="relative pt-32 pb-24">
        <div className="mx-auto max-w-[1400px] px-2.5 sm:px-6 lg:px-12">
          {/* Hero */}
          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/30 px-4 py-1.5">
              <Sparkle weight="fill" className="h-3.5 w-3.5 text-[var(--color-keppel-400)]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-keppel-400)]">
                RAY Advertising Blog
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Insights for performance marketers
            </h1>
            <p className="mt-5 text-base text-[var(--color-baltic-sea-300)] sm:text-lg">
              Practical, data-driven perspectives on pay-per-call, lead generation, affiliate growth,
              and media buying — from the team doing it every day.
            </p>
          </div>

          {/* Featured post */}
          <div className="mt-16">
            <div className="group relative overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/60 p-8 sm:p-12">
              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--color-keppel-500)]/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[var(--color-keppel-700)]/10 blur-3xl" />

              <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
                {/* Visual placeholder */}
                <div className="order-2 lg:order-1">
                  <div className="flex h-full min-h-[240px] items-center justify-center rounded-2xl border border-[var(--color-baltic-sea-800)] bg-gradient-to-br from-[var(--color-baltic-sea-950)] to-[var(--color-baltic-sea-900)] p-8">
                    <div className="text-center">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40">
                        <PhoneCall weight="fill" className="h-8 w-8 text-[var(--color-keppel-400)]" />
                      </div>
                      <p className="mt-4 text-sm font-medium text-[var(--color-baltic-sea-300)]">
                        Inbound call vs. web-form
                      </p>
                      <p className="mt-1 text-xs text-[var(--color-baltic-sea-500)]">
                        Conversion comparison
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="order-1 lg:order-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-keppel-950)]/50 px-3 py-1 text-xs font-medium text-[var(--color-keppel-400)] border border-[var(--color-keppel-700)]/40">
                      <PhoneCall weight="fill" className="h-3 w-3" />
                      {FEATURED.category}
                    </span>
                    <span className="text-xs text-[var(--color-baltic-sea-500)]">Featured</span>
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl lg:text-4xl leading-tight">
                    {FEATURED.title}
                  </h2>
                  <p className="mt-4 text-sm text-[var(--color-baltic-sea-300)] sm:text-base leading-relaxed">
                    {FEATURED.excerpt}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--color-baltic-sea-500)]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarBlank className="h-3.5 w-3.5" />
                      {FEATURED.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {FEATURED.readTime}
                    </span>
                  </div>
                  <Button className="mt-8 bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-5 py-2.5 h-auto text-sm">
                    Read article
                    <ArrowRight weight="bold" className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Category filter */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-2.5">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              const isActive = active === cat.label;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActive(cat.label)}
                  className={`
                    inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-200
                    ${isActive
                      ? "border-[var(--color-keppel-600)] bg-[var(--color-keppel-950)]/50 text-[var(--color-keppel-300)]"
                      : "border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/50 text-[var(--color-baltic-sea-400)] hover:border-[var(--color-baltic-sea-700)] hover:text-[var(--color-baltic-sea-200)]"
                    }
                  `}
                >
                  <Icon weight="fill" className="h-3.5 w-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Posts grid */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <article
                key={post.title}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/50 p-6 transition-all duration-300 hover:border-[var(--color-keppel-700)]/50 hover:bg-[var(--color-baltic-sea-900)]/70 hover:-translate-y-1"
              >
                {/* Category + arrow */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-keppel-950)]/40 px-2.5 py-1 text-[11px] font-medium text-[var(--color-keppel-400)] border border-[var(--color-keppel-700)]/30">
                    {post.category}
                  </span>
                  <ArrowUpRight
                    weight="bold"
                    className="h-4 w-4 text-[var(--color-baltic-sea-600)] transition-all duration-300 group-hover:text-[var(--color-keppel-400)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-5 text-lg font-semibold leading-snug text-white transition-colors group-hover:text-[var(--color-keppel-200)]">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">
                  {post.excerpt}
                </p>

                {/* Meta */}
                <div className="mt-6 flex items-center gap-4 text-xs text-[var(--color-baltic-sea-600)]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarBlank className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* Newsletter CTA */}
          <div className="mt-20 overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/50 p-8 sm:p-12 text-center">
            <div className="mx-auto max-w-2xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--color-keppel-700)]/40 bg-[var(--color-keppel-950)]/40">
                <TrendUp weight="fill" className="h-7 w-7 text-[var(--color-keppel-400)]" />
              </div>
              <h2 className="mt-6 text-2xl font-semibold text-white sm:text-3xl">
                Stay ahead of the curve
              </h2>
              <p className="mt-4 text-sm text-[var(--color-baltic-sea-400)] sm:text-base">
                Get the latest performance marketing insights delivered to your inbox. No fluff — just
                what works.
              </p>
              <form
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full sm:w-80 rounded-full border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/60 px-5 py-3 text-sm text-white placeholder:text-[var(--color-baltic-sea-600)] focus:border-[var(--color-keppel-600)] focus:outline-none transition-colors"
                />
                <Button
                  type="submit"
                  className="bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)] rounded-full px-6 py-3 h-auto text-sm whitespace-nowrap"
                >
                  Subscribe
                  <ArrowRight weight="bold" className="ml-1.5 h-4 w-4" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
