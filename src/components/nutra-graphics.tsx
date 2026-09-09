/**
 * CategoriesMarquee — long-tail nutra categories in motion. Two seamless rows
 * drifting in opposite directions, each chip gently bobbing on its own phase
 * with a soft shimmer sweep and a glowy hover. Pause on hover, click-to-ask.
 */
export function CategoriesMarquee({ onAsk }: { onAsk?: (category: string) => void }) {
  const rowA = [
    "Vitamins & Supplements",
    "Sexual Wellness",
    "Heart Health",
    "Blood Pressure",
    "Blood Sugar / Diabetes",
    "Metabolic Health",
    "Vision / Eye Health",
    "Hearing Health",
    "Cognitive Health / Nootropics",
    "Energy & Stamina",
  ];
  const rowB = [
    "CBD / Wellness",
    "Anti-Aging",
    "Acne / Skincare",
    "Keto / Detox",
    "Muscle & Fitness",
    "Immune Support",
    "Oral / Dental Health",
    "Allergy Support",
    "Pain Relief",
    "Men's Prostate Health",
    "Women's Menopause Health",
  ];

  const Row = ({ items, reverse }: { items: string[]; reverse?: boolean }) => (
    <div className="group flex overflow-hidden py-2.5">
      <div
        className="flex w-max gap-3 group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee ${reverse ? "44s" : "38s"} linear infinite`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        {[...items, ...items].map((t, i) => (
          <button
            key={`${t}-${i}`}
            type="button"
            onClick={() => onAsk?.(t)}
            className="trade-chip relative shrink-0 overflow-hidden rounded-full border border-[var(--color-keppel-200)] bg-white/85 px-4 py-2 text-sm font-medium text-[var(--color-baltic-sea-600)] shadow-[0_6px_18px_-10px_rgba(15,118,110,0.35)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:scale-[1.05] hover:border-[var(--color-keppel-400)] hover:bg-[var(--color-keppel-50)] hover:text-[var(--color-keppel-700)] hover:shadow-[0_14px_30px_-12px_var(--color-keppel-400)]"
            style={{ animation: `trade-bob 5.5s ease-in-out ${(i % items.length) * -0.8}s infinite` }}
          >
            <span className="trade-shine pointer-events-none absolute inset-0" />
            <span className="relative">{t}</span>
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="home-animate relative overflow-hidden">
      <Row items={rowA} />
      <Row items={rowB} reverse />
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-background to-transparent" />
      <style>{`
        @keyframes trade-bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .trade-chip .trade-shine {
          background: linear-gradient(115deg, transparent 30%, color-mix(in oklch, var(--color-keppel-300) 35%, transparent) 50%, transparent 70%);
          transform: translateX(-120%);
          animation: trade-shine 7s ease-in-out infinite;
        }
        @keyframes trade-shine {
          0%, 60% { transform: translateX(-120%); }
          80%, 100% { transform: translateX(120%); }
        }
        .trade-chip:hover .trade-shine { animation: none; transform: translateX(120%); transition: transform 0.5s ease; }
        @media (prefers-reduced-motion: reduce) {
          .trade-chip, .trade-chip .trade-shine { animation: none !important; }
        }
      `}</style>
    </div>
  );
}
