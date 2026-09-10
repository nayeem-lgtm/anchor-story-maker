import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { BLOG_POSTS, getPost } from "@/data/blog-posts";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarBlank,
  Clock,
  UserCircle,
} from "@phosphor-icons/react/dist/ssr";

const files = import.meta.glob("/src/content/blog/*.md", {
  query: "?raw",
  import: "default",
}) as Record<string, () => Promise<string>>;

/** Removes the duplicated leading H1 + hero image that the source articles ship with. */
function cleanContent(raw: string, title: string) {
  const lines = raw.split("\n");
  let removedImage = false;
  const out: string[] = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i] ?? "";
    const trimmed = line.trim();
    const stillInHead = out.join("").trim() === "";

    if (stillInHead && trimmed === "") continue;
    if (stillInHead && /^#\s+/.test(trimmed)) {
      const heading = trimmed.replace(/^#\s+/, "").replace(/\*/g, "").trim().toLowerCase();
      if (heading === title.trim().toLowerCase()) continue;
    }
    if (!removedImage && i < 8 && /^!\[[^\]]*\]\([^)]+\)$/.test(trimmed)) {
      removedImage = true;
      continue;
    }
    out.push(line);
  }

  return out.join("\n").trim();
}

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    const load = files[`/src/content/blog/${params.slug}.md`];
    if (!post || !load) throw notFound();
    return { post, content: cleanContent(await load(), post.title) };
  },
  head: ({ loaderData }) => {
    const post = loaderData?.post;
    if (!post) return {};
    return {
      meta: [
        { title: `${post.title} | RAY Advertising` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { property: "og:image", content: post.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: post.image },
      ],
    };
  },
  component: BlogArticle,
});

function useReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

function BlogArticle() {
  const { post, content } = Route.useLoaderData();
  const progress = useReadingProgress();

  const index = BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const previous = index > 0 ? BLOG_POSTS[index - 1] : undefined;
  const next = index >= 0 && index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : undefined;

  const related = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  )
    .concat(BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);

  return (
    <>
      <Header />

      {/* Reading progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent">
        <div
          className="h-full bg-[var(--color-keppel-500)] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main id="main-content" className="relative pb-24">
        {/* Article hero */}
        <section className="relative overflow-hidden pt-28 pb-10">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[460px]">
            <div className="absolute left-1/2 top-[-220px] h-[440px] w-[860px] -translate-x-1/2 rounded-full bg-[var(--color-keppel-300)]/12 blur-3xl" />
          </div>

          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <nav className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-baltic-sea-400)]">
              <Link to="/blog" className="transition-colors hover:text-[var(--color-keppel-600)]">
                Blog
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[var(--color-keppel-600)]">{post.category}</span>
            </nav>

            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--color-baltic-sea-50)] sm:text-4xl lg:text-[2.75rem]">
              {post.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-[var(--color-baltic-sea-300)]">
              {post.excerpt}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[var(--color-baltic-sea-700)] pt-5 text-xs text-[var(--color-baltic-sea-400)]">
              <span className="inline-flex items-center gap-1.5">
                <UserCircle weight="fill" className="h-4 w-4 text-[var(--color-keppel-500)]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarBlank className="h-3.5 w-3.5" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                {post.readTime}
              </span>
            </div>
          </div>
        </section>

        <article className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <img
            src={post.image}
            alt={post.title}
            className="w-full rounded-3xl border border-[var(--color-baltic-sea-700)] object-cover"
          />

          <div
            className="prose prose-base sm:prose-lg mt-10 max-w-none prose-table:block prose-table:overflow-x-auto prose-pre:overflow-x-auto sm:mt-12
              prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[var(--color-baltic-sea-50)]
              prose-h2:mt-14 prose-h2:mb-4 prose-h2:text-[1.6rem] prose-h2:leading-snug
              prose-h3:mt-10 prose-h3:mb-3 prose-h3:text-xl
              prose-p:text-[1.0625rem] prose-p:leading-[1.85] prose-p:text-[var(--color-baltic-sea-200)]
              prose-li:text-[var(--color-baltic-sea-200)] prose-li:leading-[1.8] prose-li:marker:text-[var(--color-keppel-500)]
              prose-strong:text-[var(--color-baltic-sea-50)]
              prose-a:text-[var(--color-keppel-600)] prose-a:underline prose-a:decoration-[var(--color-keppel-300)] prose-a:underline-offset-4
              prose-img:rounded-2xl prose-img:border prose-img:border-[var(--color-baltic-sea-700)]
              prose-blockquote:rounded-r-xl prose-blockquote:border-l-4 prose-blockquote:border-l-[var(--color-keppel-400)] prose-blockquote:bg-[var(--color-keppel-950)] prose-blockquote:py-1 prose-blockquote:not-italic prose-blockquote:text-[var(--color-baltic-sea-200)]
              prose-table:text-sm prose-th:text-[var(--color-baltic-sea-50)] prose-td:text-[var(--color-baltic-sea-200)]
              prose-hr:border-[var(--color-baltic-sea-700)]"
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
          </div>

          {/* CTA */}
          <div className="mt-16 overflow-hidden rounded-3xl bg-[var(--color-ink-900)] p-8 text-center sm:p-12">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              Ready to turn intent into revenue?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/70 sm:text-base">
              Talk to the RAY team about pay-per-call, lead generation and media buying built around
              measurable performance.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-keppel-400)] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--color-keppel-300)]"
            >
              Get in touch
              <ArrowRight weight="bold" className="h-4 w-4" />
            </Link>
          </div>

          {/* Prev / next */}
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                to="/blog/$slug"
                params={{ slug: previous.slug }}
                className="group rounded-2xl border border-[var(--color-baltic-sea-700)] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--color-keppel-300)]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-baltic-sea-400)]">
                  <ArrowLeft weight="bold" className="h-3.5 w-3.5" />
                  Previous
                </span>
                <p className="mt-2 text-sm font-semibold leading-snug text-[var(--color-baltic-sea-50)] group-hover:text-[var(--color-keppel-600)]">
                  {previous.title}
                </p>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next ? (
              <Link
                to="/blog/$slug"
                params={{ slug: next.slug }}
                className="group rounded-2xl border border-[var(--color-baltic-sea-700)] bg-white p-5 text-right transition-all hover:-translate-y-0.5 hover:border-[var(--color-keppel-300)]"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[var(--color-baltic-sea-400)]">
                  Next
                  <ArrowRight weight="bold" className="h-3.5 w-3.5" />
                </span>
                <p className="mt-2 text-sm font-semibold leading-snug text-[var(--color-baltic-sea-50)] group-hover:text-[var(--color-keppel-600)]">
                  {next.title}
                </p>
              </Link>
            ) : null}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-baltic-sea-700)] px-5 py-2.5 text-sm text-[var(--color-baltic-sea-200)] transition-colors hover:border-[var(--color-keppel-300)] hover:text-[var(--color-keppel-600)]"
            >
              <ArrowLeft weight="bold" className="h-4 w-4" />
              Back to all articles
            </Link>
          </div>
        </article>

        {/* Related */}
        <section className="relative mx-auto mt-20 max-w-[1400px] px-4 sm:px-6 lg:px-12">
          <h2 className="text-xl font-semibold text-[var(--color-baltic-sea-50)] sm:text-2xl">
            Keep reading
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-700)] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-keppel-300)]"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[var(--color-baltic-sea-800)]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-keppel-600)]">
                    {p.category}
                  </span>
                  <h3 className="mt-2 text-base font-semibold leading-snug text-[var(--color-baltic-sea-50)]">
                    {p.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between text-xs text-[var(--color-baltic-sea-400)]">
                    {p.readTime}
                    <ArrowUpRight
                      weight="bold"
                      className="h-4 w-4 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-keppel-500)]"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
