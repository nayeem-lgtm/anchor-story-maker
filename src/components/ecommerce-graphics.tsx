/**
 * CategoriesMarquee (ecommerce) — long-tail product categories in motion.
 * Two seamless rows drifting in opposite directions with a soft shimmer sweep,
 * gentle bob, pause on hover and click-to-ask.
 */
export function EcommerceCategoriesMarquee({ onAsk }: { onAsk?: (category: string) => void }) {
  const rowA = [
    "Fashion & Apparel",
    "Shoes & Sneakers",
    "Jewelry & Accessories",
    "Beauty & Cosmetics",
    "Home Improvement",
    "Furniture & Décor",
    "Appliances",
    "Fitness & Sports Equipment",
    "Outdoor & Camping",
    "Pet Products",
  ];
  const rowB = [
    "Baby & Kids Products",
    "Toys & Games",
    "Gaming Products",
    "Automotive Accessories",
    "Tools & Hardware",
    "Consumer Products",
    "Subscription Boxes",
    "Food & Beverage",
    "Specialty Products",
    "Seasonal Products",
    "Gifts",
    "Digital / Physical Bundles",
  ];

  const Row = ({ items, reverse }: { items: string[]; reverse?: boolean }) => (
    <div className="group flex overflow-hidden py-2.5">
      <div
        className="flex w-max gap-3 group-hover:[animation-play-state:paused]"
        style={{
          animation: `marquee ${reverse ? "46s" : "40s"} linear infinite`,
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
