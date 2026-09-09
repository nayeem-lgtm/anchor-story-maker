import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export function AnimatedItem({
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

export function LegalShell({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen text-[var(--color-baltic-sea-100)]">
      <Header />
      <main className="relative pt-40 pb-24">
        <div className="mx-auto max-w-[1400px] px-2.5 sm:px-6 lg:px-12">
          {/* Hero */}
          <AnimatedItem className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-700)]/50 bg-[var(--color-keppel-950)]/40 px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--color-keppel-400)] uppercase">
              {eyebrow}
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 text-sm font-medium text-[var(--color-keppel-400)]">{updated}</p>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-baltic-sea-300)] sm:text-lg">
              {intro}
            </p>
            <div className="mt-10 h-px w-full bg-gradient-to-r from-[var(--color-keppel-500)]/50 via-[var(--color-baltic-sea-800)] to-transparent" />
          </AnimatedItem>

          {/* Content */}
          <div className="mt-14 max-w-3xl space-y-14">{children}</div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function LegalSection({
  index,
  title,
  children,
  delay = 0,
}: {
  index?: string;
  title: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <AnimatedItem delay={delay}>
      <section className="scroll-mt-28">
        <div className="flex items-baseline gap-4">
          {index && (
            <span className="font-mono text-sm font-semibold text-[var(--color-keppel-400)]">
              {index}
            </span>
          )}
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)]">
            {title}
          </h2>
        </div>
        <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[var(--color-baltic-sea-300)] [&_strong]:font-semibold [&_strong]:text-[var(--color-baltic-sea-100)] [&_a]:text-[var(--color-keppel-400)] [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-[var(--color-keppel-300)]">
          {children}
        </div>
      </section>
    </AnimatedItem>
  );
}

export function LegalSubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="pt-2 text-base font-semibold text-[var(--color-baltic-sea-100)]">{children}</h3>
  );
}

export function LegalList({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-keppel-400)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function LegalContactCard() {
  return (
    <div className="rounded-2xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/50 p-6 sm:p-8">
      <p className="text-sm font-semibold text-[var(--color-baltic-sea-50)]">RAY Advertising</p>
      <div className="mt-4 grid gap-4 text-sm text-[var(--color-baltic-sea-300)] sm:grid-cols-3">
        <div>
          <p className="text-xs font-medium tracking-wide text-[var(--color-keppel-400)] uppercase">Address</p>
          <p className="mt-1.5">1267 Willis St, Ste 200<br />Redding, CA 96001, USA</p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-wide text-[var(--color-keppel-400)] uppercase">Phone</p>
          <p className="mt-1.5">
            <a href="tel:+18888709196">(888) 870-9196</a>
          </p>
        </div>
        <div>
          <p className="text-xs font-medium tracking-wide text-[var(--color-keppel-400)] uppercase">Email</p>
          <p className="mt-1.5">
            <a href="mailto:contact@rayadvertising.com">contact@rayadvertising.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
