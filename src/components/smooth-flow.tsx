const BEAMS = [
  {
    top: "-12%",
    left: "-25%",
    width: "78vw",
    delay: "0s",
    duration: "26s",
    rotate: "-14deg",
    color: "var(--color-keppel-300)",
    opacity: 0.28,
  },
  {
    top: "18%",
    left: "-15%",
    width: "92vw",
    delay: "-9s",
    duration: "32s",
    rotate: "-10deg",
    color: "var(--color-keppel-200)",
    opacity: 0.34,
  },
  {
    top: "48%",
    left: "-30%",
    width: "84vw",
    delay: "-17s",
    duration: "29s",
    rotate: "-16deg",
    color: "var(--color-keppel-400)",
    opacity: 0.2,
  },
  {
    top: "72%",
    left: "-20%",
    width: "95vw",
    delay: "-5s",
    duration: "36s",
    rotate: "-8deg",
    color: "var(--color-keppel-200)",
    opacity: 0.3,
  },
]

// Big, very soft colour clouds that slowly breathe and drift.
const AURORAS = [
  {
    top: "-18%",
    left: "-10%",
    size: "62vw",
    color: "var(--color-keppel-200)",
    opacity: 0.35,
    duration: "48s",
    delay: "0s",
  },
  {
    top: "22%",
    left: "58%",
    size: "54vw",
    color: "var(--color-keppel-300)",
    opacity: 0.26,
    duration: "58s",
    delay: "-14s",
  },
  {
    top: "62%",
    left: "-14%",
    size: "58vw",
    color: "var(--color-keppel-100)",
    opacity: 0.4,
    duration: "52s",
    delay: "-28s",
  },
  {
    top: "70%",
    left: "52%",
    size: "50vw",
    color: "var(--color-keppel-200)",
    opacity: 0.28,
    duration: "64s",
    delay: "-8s",
  },
]

const FLOATERS = [
  { top: "14%", left: "12%", size: 7, delay: "0s", duration: "14s" },
  { top: "28%", left: "72%", size: 5, delay: "-4s", duration: "17s" },
  { top: "52%", left: "38%", size: 6, delay: "-8s", duration: "15s" },
  { top: "66%", left: "82%", size: 5, delay: "-2s", duration: "18s" },
  { top: "80%", left: "20%", size: 7, delay: "-11s", duration: "16s" },
  { top: "38%", left: "56%", size: 4, delay: "-6s", duration: "13s" },
  { top: "88%", left: "60%", size: 5, delay: "-13s", duration: "19s" },
  { top: "8%", left: "44%", size: 4, delay: "-9s", duration: "21s" },
  { top: "46%", left: "8%", size: 5, delay: "-16s", duration: "20s" },
  { top: "74%", left: "46%", size: 4, delay: "-3s", duration: "22s" },
]

// Slow horizontal shimmer lines that sweep across the page.
const SHIMMERS = [
  { top: "30%", duration: "34s", delay: "0s", opacity: 0.5 },
  { top: "58%", duration: "42s", delay: "-15s", opacity: 0.38 },
  { top: "86%", duration: "38s", delay: "-25s", opacity: 0.42 },
]

/**
 * Slow, soft background motion: breathing colour clouds, wide diagonal light
 * beams, sweeping shimmer lines, a drifting wave and a few floating specks.
 * Non-techy, continuous, and respects prefers-reduced-motion.
 */
export function SmoothFlow() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {AURORAS.map((cloud, index) => (
        <div
          key={`aurora-${index}`}
          className="flow-aurora absolute rounded-full will-change-transform"
          style={{
            top: cloud.top,
            left: cloud.left,
            width: cloud.size,
            height: cloud.size,
            opacity: cloud.opacity,
            background: `radial-gradient(circle at 50% 50%, color-mix(in oklch, ${cloud.color} 80%, transparent) 0%, transparent 70%)`,
            filter: "blur(70px)",
            animation: `aurora-breathe ${cloud.duration} ease-in-out ${cloud.delay} infinite alternate`,
          }}
        />
      ))}

      {BEAMS.map((beam, index) => (
        <div
          key={`beam-${index}`}
          className="flow-beam absolute h-[26vh] rounded-full will-change-transform"
          style={
            {
              top: beam.top,
              left: beam.left,
              width: beam.width,
              opacity: beam.opacity,
              "--beam-rotate": beam.rotate,
              transform: `rotate(${beam.rotate})`,
              background: `linear-gradient(90deg, transparent 0%, color-mix(in oklch, ${beam.color} 55%, transparent) 45%, color-mix(in oklch, ${beam.color} 75%, transparent) 55%, transparent 100%)`,
              filter: "blur(60px)",
              animation: `flow-drift ${beam.duration} ease-in-out ${beam.delay} infinite alternate`,
            } as React.CSSProperties
          }
        />
      ))}

      <svg
        className="flow-wave absolute inset-x-0 bottom-0 h-[46vh] w-full"
        viewBox="0 0 1440 400"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="flow-wave-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--color-keppel-200)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--color-keppel-300)" stopOpacity="0.5" />
            <stop offset="100%" stopColor="var(--color-keppel-200)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          className="flow-wave-path"
          fill="none"
          stroke="url(#flow-wave-grad)"
          strokeWidth="2"
          d="M-200,240 C60,160 220,320 480,240 C740,160 900,320 1160,240 C1420,160 1580,320 1840,240"
        />
        <path
          className="flow-wave-path flow-wave-path-2"
          fill="none"
          stroke="url(#flow-wave-grad)"
          strokeWidth="1.5"
          d="M-200,300 C60,230 220,370 480,300 C740,230 900,370 1160,300 C1420,230 1580,370 1840,300"
        />
      </svg>

      {SHIMMERS.map((line, index) => (
        <div
          key={`shimmer-${index}`}
          className="flow-shimmer absolute h-px w-[36vw] will-change-transform"
          style={{
            top: line.top,
            left: "-40vw",
            opacity: line.opacity,
            background:
              "linear-gradient(90deg, transparent, color-mix(in oklch, var(--color-keppel-400) 70%, transparent), transparent)",
            animation: `shimmer-sweep ${line.duration} linear ${line.delay} infinite`,
          }}
        />
      ))}

      {FLOATERS.map((dot, index) => (
        <span
          key={`dot-${index}`}
          className="flow-dot absolute rounded-full"
          style={{
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            background: "var(--color-keppel-500)",
            boxShadow: "0 0 14px 4px color-mix(in oklch, var(--color-keppel-300) 65%, transparent)",
            animation: `float-soft ${dot.duration} ease-in-out ${dot.delay} infinite alternate`,
          }}
        />
      ))}

      <style>{`
        @keyframes flow-drift {
          from { transform: translateX(-6%) translateY(0) rotate(var(--beam-rotate, -12deg)); }
          to   { transform: translateX(16%) translateY(3%) rotate(var(--beam-rotate, -12deg)); }
        }
        @keyframes aurora-breathe {
          from { transform: translate3d(0, 0, 0) scale(1); }
          50%  { transform: translate3d(3%, -2%, 0) scale(1.12); }
          to   { transform: translate3d(-3%, 3%, 0) scale(1.04); }
        }
        @keyframes shimmer-sweep {
          from { transform: translateX(0); }
          to   { transform: translateX(180vw); }
        }
        @keyframes wave-slide {
          from { transform: translateX(0); }
          to   { transform: translateX(-320px); }
        }
        .flow-wave-path {
          animation: wave-slide 28s linear infinite;
        }
        .flow-wave-path-2 {
          animation: wave-slide 44s linear infinite reverse;
        }
        @keyframes float-soft {
          from { transform: translate3d(0, 0, 0); opacity: 0.25; }
          50%  { opacity: 0.7; }
          to   { transform: translate3d(24px, -36px, 0); opacity: 0.3; }
        }
        @media (prefers-reduced-motion: reduce) {
          .flow-beam, .flow-dot, .flow-aurora, .flow-shimmer, .flow-wave-path { animation: none !important; }
        }
      `}</style>
    </div>
  )
}
