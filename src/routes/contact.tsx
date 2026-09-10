import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useEffect, useRef, useState } from "react";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { BentoCard } from "@/components/bento-card";
import { Button } from "@/components/ui/button";
import { ContactSignalDiagram } from "@/components/contact-graphics";
import { BookingCalendar } from "@/components/booking-calendar";

import {
  MapPin,
  Phone,
  EnvelopeSimple,
  Clock,
  
  LinkedinLogo,
  FacebookLogo,
  InstagramLogo,
  XLogo,
  ArrowRight,
  PaperPlaneTilt,
  CheckCircle,
  Megaphone,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";

const title = "Contact RAY Advertising | Buy Calls & Leads";
const description =
  "Talk to RAY Advertising about high-intent calls and leads. Call (888) 870-9196, email contact@rayadvertising.com, or send us your vertical and volume — we reply within one business day.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

/* ---------------------------------- shared --------------------------------- */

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

const DETAILS = [
  {
    icon: MapPin,
    label: "Address",
    lines: ["1267 Willis St, Ste 200", "Redding, CA 96001, USA"],
  },
  {
    icon: Phone,
    label: "Phone",
    lines: ["(888) 870-9196"],
    href: "tel:+18888709196",
  },
  {
    icon: EnvelopeSimple,
    label: "Email",
    lines: ["contact@rayadvertising.com"],
    href: "mailto:contact@rayadvertising.com",
  },
  {
    icon: Clock,
    label: "Business Hours",
    lines: ["Monday–Friday, 6:00 AM–3:00 PM (PST)", "We typically respond within 1 business day."],
  },
];

const SOCIALS = [
  { icon: LinkedinLogo, label: "LinkedIn", href: "https://linkedin.com/company/rayadvertising", color: "#0A66C2" },
  { icon: FacebookLogo, label: "Facebook", href: "https://www.facebook.com/rayadvertisingllc", color: "#1877F2" },
  { icon: InstagramLogo, label: "Instagram", href: "https://www.instagram.com/ray_advertising/", color: "#E4405F" },
  { icon: XLogo, label: "X (Twitter)", href: "https://x.com/RayAdvertising", color: "#1DA1F2" },
];

const PATHS = [
  {
    icon: Megaphone,
    kicker: "For Advertisers & Buyers",
    body:
      "Ready to fill your pipeline with high-intent calls and leads? Tell us your vertical and volume and we'll get you live in days.",
    cta: "Buy Leads & Calls",
  },
  {
    icon: UsersThree,
    kicker: "For Affiliates & Publishers",
    body:
      "Have traffic to monetize? Join a network that pays well and pays on time.",
    cta: "Become an Affiliate",
  },
];

const INTERESTS = ["Buy Calls", "Buy Leads", "Both", "Become an Affiliate", "Other"];
const VERTICALS = [
  "Insurance",
  "Home Services",
  "Finance",
  "Ecommerce",
  "Nutra / Health & Wellness",
  "Sweepstakes",
  "Education",
  "Travel & Flights",
  "MVAS",
  "App Installs",
  "iGaming",
  "Adult",
  "COD",
  "Software",
  "Telecom",
  "Jobs",
  "Legal",
  "Other",
];

const FIELD =
  "w-full rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/80 px-4 py-3 text-base sm:text-sm text-[var(--color-baltic-sea-100)] placeholder:text-[var(--color-baltic-sea-500)] outline-none transition-colors focus:border-[var(--color-keppel-500)]";
const LABEL =
  "mb-2 block text-xs font-medium uppercase tracking-wider text-[var(--color-baltic-sea-300)]";

/* ----------------------------------- form ---------------------------------- */

function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <BentoCard className="p-6 md:p-10">
      {sent ? (
        <div
          role="status"
          aria-live="polite"
          className="flex min-h-[420px] flex-col items-center justify-center text-center"
        >
          <CheckCircle weight="fill" className="h-14 w-14 text-[var(--color-keppel-400)]" />
          <h3 className="mt-6 text-2xl font-bold text-[var(--color-baltic-sea-100)]">
            Message sent
          </h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">
            Thanks for reaching out — we'll get back to you within one business day.
          </p>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-6 text-sm text-[var(--color-keppel-400)] underline-offset-4 hover:underline"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form
          className="grid gap-5 sm:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <div className="sm:col-span-2">
            <h2 className="text-2xl font-bold text-[var(--color-baltic-sea-100)] md:text-3xl">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-[var(--color-baltic-sea-400)]">
              Tell us what you need — we'll do the rest.
            </p>
          </div>

          <div>
            <label className={LABEL} htmlFor="fullName">
              Full Name *
            </label>
            <input id="fullName" name="fullName" required placeholder="Jane Doe" className={FIELD} />
          </div>
          <div>
            <label className={LABEL} htmlFor="email">
              Business Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jane@company.com"
              className={FIELD}
            />
          </div>
          <div>
            <label className={LABEL} htmlFor="phone">
              Phone Number
            </label>
            <input id="phone" name="phone" type="tel" placeholder="(555) 123-4567" className={FIELD} />
          </div>
          <div>
            <label className={LABEL} htmlFor="company">
              Company Name
            </label>
            <input id="company" name="company" placeholder="Company" className={FIELD} />
          </div>
          <div>
            <label className={LABEL} htmlFor="interest">
              I'm interested in
            </label>
            <select id="interest" name="interest" defaultValue="" className={FIELD}>
              <option value="" disabled>
                Select an option
              </option>
              {INTERESTS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={LABEL} htmlFor="vertical">
              Vertical
            </label>
            <select id="vertical" name="vertical" defaultValue="" className={FIELD}>
              <option value="" disabled>
                Select a vertical
              </option>
              {VERTICALS.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className={LABEL} htmlFor="message">
              Message *
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Vertical, target states, monthly volume, delivery method…"
              className={`${FIELD} resize-none`}
            />
          </div>

          <div className="sm:col-span-2 flex flex-wrap items-center gap-4">
            <Button
              type="submit"
              className="rounded-full bg-[var(--color-keppel-400)] px-6 py-3 h-auto text-sm text-[var(--color-keppel-950)] shadow-lg shadow-[var(--color-keppel-400)]/20 hover:bg-[var(--color-keppel-300)]"
            >
              <PaperPlaneTilt weight="fill" className="mr-1.5 h-4 w-4" />
              Send Message
            </Button>
            <span className="text-xs text-[var(--color-baltic-sea-500)]">
              We'll get back to you within one business day.
            </span>
          </div>
        </form>
      )}
    </BentoCard>
  );
}

/* ----------------------------------- page ---------------------------------- */

function ContactPage() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        {/* Hero */}
        <section className="pt-44 pb-16">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <AnimatedItem delay={0}>
                <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">
                  Contact Us
                </span>
                <h1 className="mt-4 text-4xl font-bold text-[var(--color-baltic-sea-100)] md:text-6xl text-balance">
                  Let's grow your business{" "}
                  <span className="text-[var(--color-keppel-400)]">together</span>
                </h1>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-baltic-sea-400)] text-pretty">
                  Whether you're ready to buy high-intent calls and leads, or just want to talk
                  through what would work for your business, our team is here to help. Tell us what
                  you need — we'll do the rest.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a href="#contact-form">
                    <Button className="rounded-full bg-[var(--color-keppel-400)] px-6 py-3 h-auto text-sm text-[var(--color-keppel-950)] shadow-lg shadow-[var(--color-keppel-400)]/20 hover:bg-[var(--color-keppel-300)]">
                      <PaperPlaneTilt weight="fill" className="mr-1.5 h-4 w-4" />
                      Get in touch
                    </Button>
                  </a>
                  <a href="tel:+18888709196">
                    <Button
                      variant="outline"
                      className="rounded-full border-[var(--color-baltic-sea-700)] bg-transparent px-6 py-3 h-auto text-sm text-[var(--color-baltic-sea-200)] hover:bg-[var(--color-baltic-sea-800)] hover:text-[var(--color-baltic-sea-100)]"
                    >
                      <Phone weight="fill" className="mr-2 h-4 w-4" />
                      (888) 870-9196
                    </Button>
                  </a>
                </div>
              </AnimatedItem>

              <AnimatedItem delay={140}>
                <BentoCard className="p-4 md:p-6">
                  <ContactSignalDiagram className="h-auto w-full" />
                  <p className="mt-2 text-center text-xs text-[var(--color-baltic-sea-500)]">
                    However you reach us, it lands with a real person — and turns into live traffic.
                  </p>
                </BentoCard>
              </AnimatedItem>
            </div>
          </div>
        </section>

        {/* Two clear paths */}
        <section className="border-t border-[var(--color-baltic-sea-900)] py-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-6 md:grid-cols-2">
              {PATHS.map((p, i) => (
                <AnimatedItem key={p.kicker} delay={i * 120}>
                  <BentoCard className="flex h-full flex-col p-8">
                    <p.icon
                      weight="duotone"
                      className="h-9 w-9 text-[var(--color-keppel-400)]"
                    />
                    <h3 className="mt-5 text-xl font-bold text-[var(--color-baltic-sea-100)] md:text-2xl text-balance">
                      {p.kicker}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-[var(--color-baltic-sea-400)] text-pretty">
                      {p.body}
                    </p>
                    <a
                      href="#contact-form"
                      className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[var(--color-keppel-400)]"
                    >
                      {p.cta}
                      <ArrowRight
                        weight="bold"
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      />
                    </a>
                  </BentoCard>
                </AnimatedItem>
              ))}
            </div>
          </div>
        </section>

        {/* Details + form */}
        <section
          id="contact-form"
          className="scroll-mt-28 border-t border-[var(--color-baltic-sea-900)] py-24"
        >
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-12 lg:grid-cols-[380px_1fr] lg:gap-16">
              {/* Left column: details */}
              <AnimatedItem delay={0}>
                <h2 className="text-2xl font-bold text-[var(--color-baltic-sea-100)] md:text-3xl">
                  Get in touch
                </h2>
                <ul className="mt-8 space-y-6">
                  {DETAILS.map((d) => (
                    <li key={d.label} className="flex gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]">
                        <d.icon weight="duotone" className="h-5 w-5 text-[var(--color-keppel-400)]" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-baltic-sea-300)]">
                          {d.label}
                        </p>
                        {d.href ? (
                          <a
                            href={d.href}
                            className="mt-1 block break-words text-base text-[var(--color-baltic-sea-100)] hover:text-[var(--color-keppel-400)]"
                          >
                            {d.lines[0]}
                          </a>
                        ) : (
                          d.lines.map((l) => (
                            <p
                              key={l}
                              className="mt-1 text-base leading-relaxed text-[var(--color-baltic-sea-200)]"
                            >
                              {l}
                            </p>
                          ))
                        )}
                      </div>
                    </li>
                  ))}
                </ul>


                {/* Follow us */}
                <div className="mt-8">
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-baltic-sea-300)]">
                    Follow us
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-baltic-sea-400)]">
                    Stay connected and see what's new at RAY Advertising.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {SOCIALS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        aria-label={s.label}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-baltic-sea-700)]/60 bg-[var(--color-baltic-sea-950)]/60 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-baltic-sea-500)] hover:shadow-md"
                        style={{ color: s.color }}
                      >
                        <s.icon weight="fill" className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </div>
              </AnimatedItem>

              {/* Right column: form */}
              <AnimatedItem delay={120}>
                <ContactForm />
              </AnimatedItem>
            </div>

            {/* Booking calendar */}
            <AnimatedItem delay={0}>
              <BookingCalendar />
            </AnimatedItem>


          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
