import { useEffect, useRef } from "react";

import affSummitEastLogo from "@/assets/conf2-affiliate-summit-east.png.asset.json";
import affSummitWestLogo from "@/assets/conf2-affiliate-summit-west.png.asset.json";
import affWorldLogo from "@/assets/conf2-affiliate-world.png.asset.json";
import contactIoLogo from "@/assets/conf2-contact-io.png.asset.json";
import leadgenWorldLogo from "@/assets/conf2-leadgen-world.png.asset.json";
import affyExpoLogo from "@/assets/conf-affy-expo.png.asset.json";
import digimarconLogo from "@/assets/conf-digimarcon.png.asset.json";
import dmexcoLogo from "@/assets/conf-dmexco.png.asset.json";
import igbAffiliateLogo from "@/assets/conf-igb-affiliate.png.asset.json";
import leadsconLogo from "@/assets/conf-leadscon.png.asset.json";
import medicariansLogo from "@/assets/conf-medicarians.png.asset.json";
import sbcEventsLogo from "@/assets/conf-sbc-events.png.asset.json";
import sigmaLogo from "@/assets/conf-sigma.png.asset.json";
import tesAffiliateLogo from "@/assets/conf-tes-affiliate.png.asset.json";
import rayLogo from "@/assets/ray-advertising-logo.png.asset.json";

interface OrbitLogo {
  src: string;
  alt: string;
  ring: 0 | 1 | 2;
  angleOffset: number;
  speed: number;
  bobPhase: number;
  /** taller marks (stacked wordmarks) get more vertical room */
  fit?: "tall";
}

const TWO_PI = Math.PI * 2;

/** Ring 0 = inner, Ring 1 = middle, Ring 2 = outer */
const RING_RADIUS = [0.52, 0.70, 0.83];
const RING_SPEED = [0.045, -0.032, 0.024];

const onRing = (i: number, count: number, offset: number) => offset + (TWO_PI / count) * i;

const LOGOS: OrbitLogo[] = [
  { src: leadsconLogo.url, alt: "LeadsCon", ring: 0, angleOffset: onRing(0, 3, 0), speed: RING_SPEED[0], bobPhase: 0 },
  { src: medicariansLogo.url, alt: "Medicarians", ring: 0, angleOffset: onRing(1, 3, 0), speed: RING_SPEED[0], bobPhase: 2.8 },
  { src: affyExpoLogo.url, alt: "Affy Expo", ring: 0, angleOffset: onRing(2, 3, 0), speed: RING_SPEED[0], bobPhase: 4.2 },

  { src: sigmaLogo.url, alt: "SiGMA", ring: 1, angleOffset: onRing(0, 5, 0.35), speed: RING_SPEED[1], bobPhase: 0.6 },
  { src: dmexcoLogo.url, alt: "DMEXCO", ring: 1, angleOffset: onRing(1, 5, 0.35), speed: RING_SPEED[1], bobPhase: 1.7, fit: "tall" },
  { src: igbAffiliateLogo.url, alt: "iGB Affiliate", ring: 1, angleOffset: onRing(2, 5, 0.35), speed: RING_SPEED[1], bobPhase: 2.6 },
  { src: contactIoLogo.url, alt: "Contact.io", ring: 1, angleOffset: onRing(3, 5, 0.35), speed: RING_SPEED[1], bobPhase: 3.5 },
  { src: affWorldLogo.url, alt: "Affiliate World Conference", ring: 1, angleOffset: onRing(4, 5, 0.35), speed: RING_SPEED[1], bobPhase: 4.4, fit: "tall" },

  { src: tesAffiliateLogo.url, alt: "TES Affiliate Conferences", ring: 2, angleOffset: onRing(0, 6, 0.7), speed: RING_SPEED[2], bobPhase: 0.9, fit: "tall" },
  { src: sbcEventsLogo.url, alt: "SBC Events", ring: 2, angleOffset: onRing(1, 6, 0.7), speed: RING_SPEED[2], bobPhase: 1.9 },
  { src: digimarconLogo.url, alt: "DigiMarCon", ring: 2, angleOffset: onRing(2, 6, 0.7), speed: RING_SPEED[2], bobPhase: 2.9, fit: "tall" },
  { src: leadgenWorldLogo.url, alt: "Lead Generation World", ring: 2, angleOffset: onRing(3, 6, 0.7), speed: RING_SPEED[2], bobPhase: 3.9, fit: "tall" },
  { src: affSummitEastLogo.url, alt: "Affiliate Summit East", ring: 2, angleOffset: onRing(4, 6, 0.7), speed: RING_SPEED[2], bobPhase: 4.9, fit: "tall" },
  { src: affSummitWestLogo.url, alt: "Affiliate Summit West", ring: 2, angleOffset: onRing(5, 6, 0.7), speed: RING_SPEED[2], bobPhase: 5.6, fit: "tall" },
];


/** Vertical squash that fakes a tilted 3D orbit plane */
const TILT = 0.9;

export function OrbitEcosystem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoveredRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const rafRef = useRef<number>(0);
  const sizeRef = useRef(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const next = Math.min(rect.width, rect.height);
      if (next > 0) sizeRef.current = next;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const speedFactor = hoveredRef.current !== null ? 0.2 : 1;
      timeRef.current += reduceMotion ? 0 : dt * speedFactor;
      const t = timeRef.current;
      const size = sizeRef.current || containerRef.current?.getBoundingClientRect().width || 0;
      sizeRef.current = size;
      const half = size / 2;

      LOGOS.forEach((logo, i) => {
        const node = logoRefs.current[i];
        if (!node) return;
        const angle = logo.angleOffset + t * logo.speed * TWO_PI;
        const r = half * RING_RADIUS[logo.ring];
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r * TILT + Math.sin(t * 1.4 + logo.bobPhase) * 4;
        const depth = (Math.sin(angle) + 1) / 2; // 0 = far, 1 = near
        const baseScale = logo.ring === 0 ? 0.9 : logo.ring === 1 ? 0.86 : 0.82;
        const scale = baseScale + depth * 0.2 + (hoveredRef.current === i ? 0.16 : 0);
        const opacity = 0.88 + depth * 0.12;
        node.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`;
        node.style.opacity = String(hoveredRef.current !== null && hoveredRef.current !== i ? opacity * 0.8 : opacity);
        node.style.zIndex = String(30 + Math.round(depth * 20) + (hoveredRef.current === i ? 40 : 0));
      });

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);


  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[760px] select-none"
      role="img"
      aria-label="RAY Advertising at the center of an orbit of marketing conference partners"
    >
      {/* Subtle orbit rings */}
      {RING_RADIUS.map((r, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-border"
          style={{ width: `${r * 100}%`, height: `${r * 100 * TILT}%` }}
        />
      ))}

      {/* Soft glow behind center */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-[46%] w-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(45,212,191,0.18) 0%, transparent 70%)" }}
      />

      {/* Center Ray logo */}
      <div className="absolute left-1/2 top-1/2 z-10 flex h-[21%] w-[21%] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white shadow-lg">
        <img
          src={rayLogo.url}
          alt="RAY Advertising"
          className="h-auto w-[82%] object-contain"
          loading="lazy"
        />
      </div>

      {/* Orbiting logos */}
      {LOGOS.map((logo, i) => (
          <div
            key={logo.alt}
            ref={(el) => {
              logoRefs.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 flex items-center justify-center rounded-xl border border-border bg-white px-2.5 py-1.5 shadow-sm transition-shadow duration-300 hover:shadow-lg"
            style={{
              width: logo.ring === 0 ? "17%" : logo.ring === 1 ? "16%" : "15%",
              height: logo.fit === "tall" ? "11%" : "9%",
              willChange: "transform, opacity",
            }}
            onMouseEnter={() => (hoveredRef.current = i)}
            onMouseLeave={() => (hoveredRef.current = null)}
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="max-h-full w-full object-contain"
              decoding="async"
              draggable={false}
            />
          </div>
        ))}
    </div>
  );
}
