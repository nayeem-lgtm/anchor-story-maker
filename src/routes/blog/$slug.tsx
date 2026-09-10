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

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = getPost(params.slug);
    const load = files[`/src/content/blog/${params.slug}.md`];
    if (!post || !load) throw notFound();
    return { post, content: await load() };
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

  const related = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  )
    .concat(BLOG_POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);

  return (
    <>
      <Header />

      {/* Reading progress */}
      <div className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
        <div
          className="h-full bg-[var(--color-keppel-500)] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      <main className="relative pt-28 pb-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden">
          <div className="absolute left-1/2 top-[-200px] h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[var(--color-keppel-300)]/12 blur-3xl" />
        </div>

        <article className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-[var(--color-baltic-sea-300)] transition-colors hover:text-[var(--color-keppel-600)]"
          >
            <ArrowLeft weight="bold" className="h-4 w-4" />
            All articles
          </Link>

          <div className="mt-8">
            <span className="inline-flex rounded-full border border-[var(--color-keppel-300)]/40 bg-[var(--color-keppel-950)] px-3 py-1 text-xs font-medium text-[var(--color-keppel-600)]">
              {post.category}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-[var(--color-baltic-sea-50)] sm:text-4xl lg:text-[2.75rem]">
            {post.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-center gap-5 border-b border-[var(--color-baltic-sea-700)] pb-6 text-xs text-[var(--color-baltic-sea-400)]">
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

          <img
            src={post.image}
            alt={post.title}
            className="mt-8 w-full rounded-3xl border border-[var(--color-baltic-sea-700)] object-cover"
          />

          <div
            className="prose prose-lg mt-10 max-w-none
              prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-[var(--color-baltic-sea-50)]
              prose-h2:mt-12 prose-h2:text-2xl prose-h3:mt-8 prose-h3:text-xl
              prose-p:text-[var(--color-baltic-sea-200)] prose-p:leading-relaxed
              prose-li:text-[var(--color-baltic-sea-200)] prose-li:marker:text-[var(--color-keppel-500)]
              prose-strong:text-[var(--color-baltic-sea-50)]
              prose-a:text-[var(--color-keppel-600)] prose-a:no-underline hover:prose-a:underline
              prose-img:rounded-2xl prose-img:border prose-img:border-[var(--color-baltic-sea-700)]
              prose-blockquote:border-l-[var(--color-keppel-400)] prose-blockquote:text-[var(--color-baltic-sea-200)]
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
