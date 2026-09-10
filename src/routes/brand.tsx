import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnimatedItem } from "@/components/legal-layout";

const title = "Brand Guidelines | RAY Advertising";
const description =
  "The official RAY Advertising brand guidelines: Keppel teal and Baltic Sea colour palette, Geist typography system, tokens, usage rules, and contrast guidance.";

export const Route = createFileRoute("/brand")({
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
  component: BrandPage,
});

type Swatch = {
  name: string;
  token: string;
  hex: string;
  oklch: string;
  use: string;
  dark?: boolean;
};

const keppel: Swatch[] = [
  { name: "Keppel 50", token: "--color-keppel-50", hex: "#F2FDFA", oklch: "oklch(98.4% 0.012 181)", use: "Faintest teal wash — large section backgrounds." },
  { name: "Keppel 100", token: "--color-keppel-100", hex: "#DDF7F0", oklch: "oklch(95.5% 0.028 179)", use: "Tinted cards, badge fills, quiet highlights." },
  { name: "Keppel 200", token: "--color-keppel-200", hex: "#BFEDE1", oklch: "oklch(91% 0.05 178)", use: "Borders and dividers on light surfaces." },
  { name: "Keppel 300", token: "--color-keppel-300", hex: "#2CA18D", oklch: "oklch(64% 0.105 179)", use: "Hover states, icons, animated accents.", dark: true },
  { name: "Keppel 400", token: "--color-keppel-400", hex: "#008A77", oklch: "oklch(56% 0.115 180)", use: "Eyebrow labels, links, small accent text.", dark: true },
  { name: "Keppel 500 — Primary", token: "--color-keppel-500", hex: "#007766", oklch: "oklch(50% 0.11 180.5)", use: "The signature brand teal. Primary buttons, focus rings, key emphasis.", dark: true },
  { name: "Keppel 600", token: "--color-keppel-600", hex: "#006355", oklch: "oklch(44% 0.095 181)", use: "Pressed button states, deep accents.", dark: true },
  { name: "Keppel 700", token: "--color-keppel-700", hex: "#005046", oklch: "oklch(38% 0.08 182.5)", use: "Darkest teal — outlines on dark bands.", dark: true },
];

const baltic: Swatch[] = [
  { name: "Baltic 50", token: "--color-baltic-sea-50", hex: "#171720", oklch: "oklch(21% 0.018 285)", use: "Headlines and highest-contrast text.", dark: true },
  { name: "Baltic 100", token: "--color-baltic-sea-100", hex: "#21212A", oklch: "oklch(25% 0.017 285)", use: "Default body text colour.", dark: true },
  { name: "Baltic 200", token: "--color-baltic-sea-200", hex: "#34343D", oklch: "oklch(33% 0.015 285)", use: "Secondary text, strong labels.", dark: true },
  { name: "Baltic 300", token: "--color-baltic-sea-300", hex: "#5A5A62", oklch: "oklch(47% 0.013 285)", use: "Paragraph text on light backgrounds.", dark: true },
  { name: "Baltic 400", token: "--color-baltic-sea-400", hex: "#717178", oklch: "oklch(55% 0.012 285)", use: "Muted copy, captions, metadata.", dark: true },
  { name: "Baltic 500", token: "--color-baltic-sea-500", hex: "#919198", oklch: "oklch(66% 0.01 285)", use: "Placeholder text, disabled labels." },
  { name: "Baltic 600", token: "--color-baltic-sea-600", hex: "#BDBDC3", oklch: "oklch(80% 0.008 285)", use: "Hairlines, subtle icon strokes." },
  { name: "Baltic 700", token: "--color-baltic-sea-700", hex: "#DCDCE0", oklch: "oklch(89.5% 0.006 285)", use: "Default border colour." },
  { name: "Baltic 800", token: "--color-baltic-sea-800", hex: "#EEEEF2", oklch: "oklch(95% 0.005 285)", use: "Inputs, muted panels, soft fills." },
  { name: "Baltic 900", token: "--color-baltic-sea-900", hex: "#F8F8FB", oklch: "oklch(98% 0.004 285)", use: "Raised card backgrounds." },
  { name: "Baltic 950", token: "--color-baltic-sea-950", hex: "#FDFDFF", oklch: "oklch(99.4% 0.003 285)", use: "Near-white card surfaces." },
];

const surfaces: Swatch[] = [
  { name: "Page background", token: "--background", hex: "#F8FBFD", oklch: "oklch(98.6% 0.004 250)", use: "Site-wide off-white canvas — never pure white." },
  { name: "Card", token: "--card", hex: "#FFFFFF", oklch: "oklch(100% 0 0)", use: "White cards floating on the off-white canvas." },
  { name: "Contrast band", token: "surface-dark", hex: "#121019", oklch: "oklch(18% 0.018 295)", use: "Full-bleed dark sections such as the closing CTA.", dark: true },
  { name: "Contrast card", token: "surface-dark card", hex: "#191721", oklch: "oklch(21% 0.02 295)", use: "Cards inside a dark contrast band.", dark: true },
  { name: "Footer slate", token: "surface-soft-dark", hex: "#32323A", oklch: "oklch(32% 0.014 285)", use: "Softer dark used for the footer.", dark: true },
  { name: "Ink 900", token: "--color-ink-900", hex: "#1E1E29", oklch: "oklch(24% 0.02 285)", use: "Deep ink for intentionally dark type areas.", dark: true },
];

const status: Swatch[] = [
  { name: "Success", token: "--phone-accept", hex: "#2A9450", oklch: "oklch(59% 0.14 151)", use: "Confirmations, accepted calls, positive deltas.", dark: true },
  { name: "Alert", token: "--phone-decline", hex: "#E24945", oklch: "oklch(62% 0.19 26)", use: "Errors, declines, destructive actions.", dark: true },
];

function SwatchCard({ s }: { s: Swatch }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)] transition-shadow hover:shadow-lg">
      <div
        className="flex h-28 items-end justify-between p-4"
        style={{ backgroundColor: s.hex }}
      >
        <span
          className="font-mono text-xs font-semibold tracking-wide"
          style={{ color: s.dark ? "#FFFFFF" : "#21212A" }}
        >
          {s.hex}
        </span>
      </div>
      <div className="space-y-2 p-4">
        <p className="text-sm font-semibold text-[var(--color-baltic-sea-50)]">{s.name}</p>
        <p className="font-mono text-[11px] break-all text-[var(--color-keppel-400)]">{s.token}</p>
        <p className="font-mono text-[11px] break-all text-[var(--color-baltic-sea-400)]">{s.oklch}</p>
        <p className="text-[13px] leading-relaxed text-[var(--color-baltic-sea-300)]">{s.use}</p>
      </div>
    </div>
  );
}

function Section({
  index,
  title: heading,
  intro,
  swatches,
}: {
  index: string;
  title: string;
  intro: string;
  swatches: Swatch[];
}) {
  return (
    <AnimatedItem>
      <section className="scroll-mt-28">
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-sm font-semibold text-[var(--color-keppel-400)]">
            {index}
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-3xl">
            {heading}
          </h2>
        </div>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[var(--color-baltic-sea-300)]">
          {intro}
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {swatches.map((s) => (
            <SwatchCard key={s.name} s={s} />
          ))}
        </div>
      </section>
    </AnimatedItem>
  );
}

const ratios = [
  { pair: "Baltic 100 text on page background", ratio: "14.2 : 1", verdict: "AAA — default body text" },
  { pair: "Baltic 300 text on page background", ratio: "6.5 : 1", verdict: "AA — paragraphs, long copy" },
  { pair: "Baltic 400 text on page background", ratio: "4.6 : 1", verdict: "AA — captions only, 14px+" },
  { pair: "White text on Keppel 500", ratio: "5.2 : 1", verdict: "AA — primary buttons" },
  { pair: "Keppel 400 text on page background", ratio: "4.5 : 1", verdict: "AA — links and eyebrows" },
  { pair: "Keppel 300 text on contrast band", ratio: "5.8 : 1", verdict: "AA — accents on dark" },
];

const rules = [
  {
    title: "One accent, used sparingly",
    body: "Keppel teal is the only accent colour. It marks the single most important action or signal in a view — buttons, links, live indicators. If everything is teal, nothing is.",
  },
  {
    title: "Off-white, never pure white",
    body: "The page canvas is #F8FBFD. Pure white (#FFFFFF) is reserved for cards, so surfaces layer visibly without borders doing all the work.",
  },
  {
    title: "Neutrals carry the layout",
    body: "Structure, text, and borders all come from the Baltic Sea neutral scale. It has a faint violet cast (hue 285) which keeps greys from feeling flat next to the teal.",
  },
  {
    title: "Dark bands for rhythm",
    body: "Deep contrast sections punctuate long pages. Inside them the scale inverts automatically — light text on deep slate, brighter teal accents.",
  },
  {
    title: "No gradients as brand colour",
    body: "Gradients are allowed only as soft glow or fade effects at low opacity. They never replace a flat brand colour on a button, badge, or logo.",
  },
  {
    title: "Status colours stay functional",
    body: "Green and red communicate state only — accepted, declined, error, success. They never appear as decoration or marketing accent.",
  },
];

const typeScale = [
  { style: "Display", size: "text-4xl / sm:text-5xl", weight: "600", use: "Page headlines" },
  { style: "H2", size: "text-2xl / sm:text-3xl", weight: "600", use: "Section headings" },
  { style: "H3", size: "text-xl", weight: "600", use: "Card titles" },
  { style: "Body", size: "text-[15px] / sm:text-base", weight: "400", use: "Paragraphs and descriptions" },
  { style: "Caption", size: "text-xs", weight: "500", use: "Badges, labels, metadata" },
  { style: "Mono", size: "text-[11px] / text-xs", weight: "500", use: "Tokens, values, ratios" },
];

function BrandPage() {
  return (
    <div className="min-h-screen text-[var(--color-baltic-sea-100)]">
      <Header />
      <main id="main-content" className="relative pt-32 pb-24 sm:pt-40">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
          <AnimatedItem className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-keppel-200)] bg-[var(--color-keppel-50)] px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--color-keppel-500)] uppercase">
              Brand Guidelines
            </span>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-5xl">
              Colour palette &amp; typography
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-baltic-sea-300)] sm:text-lg">
              The complete RAY Advertising brand system: a single teal accent, a violet-leaning
              neutral scale, layered surfaces, two functional status colours, and the Geist
              typefaces used across every page.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["#007766", "#2CA18D", "#21212A", "#F8FBFD", "#121019"].map((c) => (
                <span
                  key={c}
                  className="h-12 w-12 rounded-xl border border-[var(--color-baltic-sea-700)] shadow-sm"
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
            <div className="mt-10 h-px w-full bg-gradient-to-r from-[var(--color-keppel-500)]/50 via-[var(--color-baltic-sea-700)] to-transparent" />
          </AnimatedItem>

          <div className="mt-16 space-y-20">
            <Section
              index="01"
              title="Keppel — the brand teal"
              intro="Keppel is RAY's identity colour. Keppel 500 (#007766) is the primary brand value used for buttons, focus rings, and the logo mark. Lighter steps tint backgrounds and borders; darker steps handle pressed states and accents on deep surfaces."
              swatches={keppel}
            />

            <Section
              index="02"
              title="Baltic Sea — neutrals"
              intro="An eleven-step neutral scale with a subtle violet undertone. Low numbers are ink for text, high numbers are near-white for surfaces and borders. On dark sections the scale inverts, so the same token names keep working."
              swatches={baltic}
            />

            <Section
              index="03"
              title="Surfaces"
              intro="Three levels of depth on light pages — canvas, card, and tinted panel — plus two dark bands used to break up long pages and frame the closing call to action."
              swatches={surfaces}
            />

            <Section
              index="04"
              title="Status colours"
              intro="Reserved strictly for state. These are the only colours outside teal and the neutrals that appear in the interface."
              swatches={status}
            />

            <AnimatedItem>
              <section>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[var(--color-keppel-400)]">
                    05
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-3xl">
                    Proportions
                  </h2>
                </div>
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[var(--color-baltic-sea-300)]">
                  A balanced RAY page holds roughly this mix. Teal earns its impact by being rare.
                </p>
                <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--color-baltic-sea-700)]">
                  <div className="flex h-16">
                    <div className="flex-[70]" style={{ backgroundColor: "#F8FBFD" }} />
                    <div className="flex-[20]" style={{ backgroundColor: "#21212A" }} />
                    <div className="flex-[8]" style={{ backgroundColor: "#007766" }} />
                    <div className="flex-[2]" style={{ backgroundColor: "#2A9450" }} />
                  </div>
                  <div className="grid grid-cols-2 gap-4 bg-[var(--card)] p-5 text-sm sm:grid-cols-4">
                    <p className="text-[var(--color-baltic-sea-300)]">
                      <span className="block font-semibold text-[var(--color-baltic-sea-50)]">
                        ~70% surfaces
                      </span>
                      Canvas, cards, panels
                    </p>
                    <p className="text-[var(--color-baltic-sea-300)]">
                      <span className="block font-semibold text-[var(--color-baltic-sea-50)]">
                        ~20% neutrals
                      </span>
                      Text, borders, icons
                    </p>
                    <p className="text-[var(--color-baltic-sea-300)]">
                      <span className="block font-semibold text-[var(--color-baltic-sea-50)]">
                        ~8% Keppel teal
                      </span>
                      Actions and accents
                    </p>
                    <p className="text-[var(--color-baltic-sea-300)]">
                      <span className="block font-semibold text-[var(--color-baltic-sea-50)]">
                        ~2% status
                      </span>
                      State signals only
                    </p>
                  </div>
                </div>
              </section>
            </AnimatedItem>

            <AnimatedItem>
              <section>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[var(--color-keppel-400)]">
                    06
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-3xl">
                    Typography
                  </h2>
                </div>
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[var(--color-baltic-sea-300)]">
                  RAY uses two typefaces from the Geist family: Geist Sans for every interface and
                  marketing word, and Geist Mono for code, data, and compact labels. Both are variable
                  fonts, so a single file controls weight and width.
                </p>

                <div className="mt-8 grid gap-5 lg:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)] p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-baltic-sea-50)]">Geist Sans</p>
                        <p className="text-xs text-[var(--color-baltic-sea-400)]">Primary typeface · Headings &amp; body</p>
                      </div>
                      <span className="shrink-0 rounded-md border border-[var(--color-baltic-sea-700)] px-2 py-1 font-mono text-[11px] text-[var(--color-baltic-sea-400)]">
                        font-sans
                      </span>
                    </div>
                    <div className="mt-8 space-y-5">
                      <p className="text-4xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)]">Display</p>
                      <p className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)]">Headline</p>
                      <p className="text-base leading-relaxed text-[var(--color-baltic-sea-300)]">
                        Body copy is set in a regular weight with a relaxed line height so long
                        marketing pages stay readable on every screen size.
                      </p>
                    </div>
                    <div className="mt-8 grid grid-cols-4 gap-2 text-center">
                      {[
                        { label: "400", cls: "font-normal" },
                        { label: "500", cls: "font-medium" },
                        { label: "600", cls: "font-semibold" },
                        { label: "700", cls: "font-bold" },
                      ].map((w) => (
                        <div
                          key={w.label}
                          className="rounded-lg bg-[var(--color-baltic-sea-950)] py-3"
                        >
                          <p className={`text-lg text-[var(--color-baltic-sea-50)] ${w.cls}`}>{w.label}</p>
                          <p className="mt-1 text-[10px] uppercase tracking-wider text-[var(--color-baltic-sea-400)]">wght</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)] p-6 sm:p-8">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-[var(--color-baltic-sea-50)]">Geist Mono</p>
                        <p className="text-xs text-[var(--color-baltic-sea-400)]">Monospaced · Code &amp; data</p>
                      </div>
                      <span className="shrink-0 rounded-md border border-[var(--color-baltic-sea-700)] px-2 py-1 font-mono text-[11px] text-[var(--color-baltic-sea-400)]">
                        font-mono
                      </span>
                    </div>
                    <div className="mt-8 space-y-5 font-mono">
                      <p className="text-sm text-[var(--color-keppel-500)]">data-lead-count: 42,918</p>
                      <p className="text-sm text-[var(--color-baltic-sea-300)]">section-index: 06</p>
                      <p className="text-xs leading-relaxed text-[var(--color-baltic-sea-400)]">
                        Mono is used for tokens, hex values, contrast ratios, and small numbered
                        labels. It never replaces Geist Sans for body text.
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {["Labels", "Code", "Metrics", "Tables"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--color-keppel-200)] bg-[var(--color-keppel-50)] px-3 py-1 text-xs font-medium text-[var(--color-keppel-500)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)]">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--color-baltic-sea-700)] text-xs tracking-wide text-[var(--color-baltic-sea-400)] uppercase">
                        <th className="px-5 py-4 font-medium">Style</th>
                        <th className="px-5 py-4 font-medium">Size</th>
                        <th className="px-5 py-4 font-medium">Weight</th>
                        <th className="px-5 py-4 font-medium">Use</th>
                      </tr>
                    </thead>
                    <tbody>
                      {typeScale.map((t) => (
                        <tr
                          key={t.style}
                          className="border-b border-[var(--color-baltic-sea-800)] last:border-0"
                        >
                          <td className="px-5 py-4 font-semibold text-[var(--color-baltic-sea-50)]">{t.style}</td>
                          <td className="px-5 py-4 font-mono text-[var(--color-baltic-sea-400)]">{t.size}</td>
                          <td className="px-5 py-4 text-[var(--color-baltic-sea-300)]">{t.weight}</td>
                          <td className="px-5 py-4 text-[var(--color-baltic-sea-300)]">{t.use}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </AnimatedItem>

            <AnimatedItem>
              <section>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[var(--color-keppel-400)]">
                    07
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-3xl">
                    Rules of use
                  </h2>
                </div>
                <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {rules.map((r) => (
                    <div
                      key={r.title}
                      className="rounded-2xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)] p-6"
                    >
                      <p className="text-base font-semibold text-[var(--color-baltic-sea-50)]">
                        {r.title}
                      </p>
                      <p className="mt-3 text-[14px] leading-relaxed text-[var(--color-baltic-sea-300)]">
                        {r.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedItem>

            <AnimatedItem>
              <section>
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[var(--color-keppel-400)]">
                    08
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-3xl">
                    Contrast &amp; accessibility
                  </h2>
                </div>
                <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-[var(--color-baltic-sea-300)]">
                  Approximate contrast ratios for the pairings used across the site. All meet WCAG AA
                  at their intended text size.
                </p>
                <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)]">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-[var(--color-baltic-sea-700)] text-xs tracking-wide text-[var(--color-baltic-sea-400)] uppercase">
                        <th className="px-5 py-4 font-medium">Pairing</th>
                        <th className="px-5 py-4 font-medium">Ratio</th>
                        <th className="px-5 py-4 font-medium">Verdict</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ratios.map((r) => (
                        <tr
                          key={r.pair}
                          className="border-b border-[var(--color-baltic-sea-800)] last:border-0"
                        >
                          <td className="px-5 py-4 text-[var(--color-baltic-sea-200)]">{r.pair}</td>
                          <td className="px-5 py-4 font-mono text-[var(--color-baltic-sea-50)]">
                            {r.ratio}
                          </td>
                          <td className="px-5 py-4 text-[var(--color-keppel-500)]">{r.verdict}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </AnimatedItem>

            <AnimatedItem>
              <section className="rounded-3xl border border-[var(--color-keppel-200)] bg-[var(--color-keppel-50)] p-6 sm:p-10">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-sm font-semibold text-[var(--color-keppel-500)]">
                    09
                  </span>
                  <h2 className="text-2xl font-semibold tracking-tight text-[var(--color-baltic-sea-50)] sm:text-3xl">
                    Quick reference
                  </h2>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-baltic-sea-300)]">
                  Copy these five values when you need the brand in another tool — print, slides,
                  social, or a partner deck.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {[
                    { label: "Brand teal", hex: "#007766" },
                    { label: "Teal light", hex: "#2CA18D" },
                    { label: "Ink", hex: "#21212A" },
                    { label: "Canvas", hex: "#F8FBFD" },
                    { label: "Deep slate", hex: "#121019" },
                  ].map((c) => (
                    <div
                      key={c.hex}
                      className="rounded-xl border border-[var(--color-baltic-sea-700)] bg-[var(--card)] p-4"
                    >
                      <span
                        className="block h-14 w-full rounded-lg border border-[var(--color-baltic-sea-700)]"
                        style={{ backgroundColor: c.hex }}
                      />
                      <p className="mt-3 text-sm font-semibold text-[var(--color-baltic-sea-50)]">
                        {c.label}
                      </p>
                      <p className="font-mono text-xs text-[var(--color-baltic-sea-400)]">{c.hex}</p>
                    </div>
                  ))}
                </div>
              </section>
            </AnimatedItem>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
