import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data/blog-posts";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarBlank,
  Clock,
  MagnifyingGlass,
  Sparkle,
} from "@phosphor-icons/react/dist/ssr";

const title = "RAY Advertising Blog | Performance Marketing Insights";
const description =
  "Actionable insights on pay-per-call, lead generation, affiliate marketing, and media buying from the RAY Advertising team.";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: BLOG_POSTS[0]?.image ?? "" },
      { name: "twitter:image", content: BLOG_POSTS[0]?.image ?? "" },
    ],
  }),
  component: BlogIndex,
});

const PAGE_SIZE = 9;

function BlogIndex() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  const featured = BLOG_POSTS[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((p) => {
      const matchesCat = active === "All" || p.category === active;
      const matchesQuery =
        !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [active, query]);

  const shown = filtered.slice(0, visible);

  return (
    <>
      <Header />

      <main id="main-content" className="relative pt-32 pb-24">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden">
          <div className="absolute left-1/2 top-[-180px] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[var(--color-keppel-300)]/12 blur-3xl" />
          <div className="absolute right-[8%] top-[60px] h-[260px] w-[260px] rounded-full bg-[var(--color-keppel-200)]/40 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
          {/* Hero */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-300)]/40 bg-[var(--color-keppel-950)] px-4 py-1.5">
              <Sparkle weight="fill" className="h-3.5 w-3.5 text-[var(--color-keppel-500)]" />
              <span className="text-xs font-medium uppercase tracking-widest text-[var(--color-keppel-600)]">
                RAY Advertising Blog
              </span>
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-5xl lg:text-6xl">
              Insights for performance marketers
            </h1>
            <p className="mt-5 text-base text-[var(--color-baltic-sea-300)] sm:text-lg">
              Practical, data-driven perspectives on pay-per-call, lead generation, affiliate growth
              and media buying — from the team doing it every day.
            </p>

            {/* Search */}
            <div className="relative mx-auto mt-8 max-w-md">
              <MagnifyingGlass className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-baltic-sea-400)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
                placeholder="Search articles…"
                aria-label="Search articles"
                className="w-full rounded-full border border-[var(--color-baltic-sea-700)] bg-white/80 py-3 pl-11 pr-5 text-sm text-[var(--color-baltic-sea-100)] shadow-sm outline-none transition-colors placeholder:text-[var(--color-baltic-sea-400)] focus:border-[var(--color-keppel-400)]"
              />
            </div>
          </div>

          {/* Featured */}
          {featured ? (
            <Link
              to="/blog/$slug"
              params={{ slug: featured.slug }}
              className="group mt-16 block overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-700)] bg-white shadow-[0_20px_60px_-40px_rgba(16,32,40,0.5)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-keppel-300)]"
            >
              <div className="grid gap-0 lg:grid-cols-2">
                <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px]">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[var(--color-keppel-600)] backdrop-blur">
                    Featured · {featured.category}
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <h2 className="text-2xl font-semibold leading-tight text-[var(--color-baltic-sea-50)] sm:text-3xl lg:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-baltic-sea-300)] sm:text-base">
                    {featured.excerpt}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[var(--color-baltic-sea-400)]">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarBlank className="h-3.5 w-3.5" />
                      {featured.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {featured.readTime}
                    </span>
                  </div>
                  <span className="mt-8 inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-keppel-500)] px-5 py-2.5 text-sm font-medium text-white transition-colors group-hover:bg-[var(--color-keppel-400)]">
                    Read article
                    <ArrowRight weight="bold" className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ) : null}

          {/* Category filter */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-2.5">
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = active === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActive(cat);
                    setVisible(PAGE_SIZE);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all duration-200 ${
                    isActive
                      ? "border-[var(--color-keppel-400)] bg-[var(--color-keppel-500)] text-white"
                      : "border-[var(--color-baltic-sea-700)] bg-white text-[var(--color-baltic-sea-300)] hover:border-[var(--color-keppel-300)] hover:text-[var(--color-baltic-sea-100)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-center text-xs text-[var(--color-baltic-sea-400)]">
            {filtered.length} article{filtered.length === 1 ? "" : "s"}
          </p>

          {/* Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-700)] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-keppel-300)] hover:shadow-[0_24px_50px_-32px_rgba(16,32,40,0.45)]"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-[var(--color-baltic-sea-800)]">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[var(--color-keppel-600)] backdrop-blur">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold leading-snug text-[var(--color-baltic-sea-50)] transition-colors group-hover:text-[var(--color-keppel-600)]">
                    {post.title}
                  </h3>
                  <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-baltic-sea-300)]">
                    {post.excerpt}
                  </p>
                  <div className="mt-6 flex items-center justify-between text-xs text-[var(--color-baltic-sea-400)]">
                    <span className="inline-flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarBlank className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5" />
                        {post.readTime}
                      </span>
                    </span>
                    <ArrowUpRight
                      weight="bold"
                      className="h-4 w-4 text-[var(--color-baltic-sea-500)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-keppel-500)]"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {shown.length === 0 ? (
            <p className="mt-12 text-center text-sm text-[var(--color-baltic-sea-300)]">
              No articles match that search yet.
            </p>
          ) : null}

          {visible < filtered.length ? (
            <div className="mt-12 flex justify-center">
              <Button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="h-auto rounded-full bg-[var(--color-baltic-sea-50)] px-6 py-3 text-sm text-white hover:bg-[var(--color-baltic-sea-100)]"
              >
                Load more articles
                <ArrowRight weight="bold" className="ml-1.5 h-4 w-4" />
              </Button>
            </div>
          ) : null}
        </div>
      </main>

      <Footer />
    </>
  );
}
