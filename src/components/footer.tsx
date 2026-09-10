import { LinkedinLogo, FacebookLogo, InstagramLogo, XLogo } from "@phosphor-icons/react/dist/ssr"
import { MotionToggle } from "@/components/motion-toggle"
import offervaultBadge from "@/assets/offervault-badge.asset.json"
import rayLogo from "@/assets/ray-logo-site.png"

const SOCIALS = [
  { icon: LinkedinLogo, label: "LinkedIn", href: "https://linkedin.com/company/rayadvertising", color: "#0A66C2", bg: "#E8F4FD" },
  { icon: FacebookLogo, label: "Facebook", href: "https://www.facebook.com/rayadvertisingllc", color: "#1877F2", bg: "#EAF4FF" },
  { icon: InstagramLogo, label: "Instagram", href: "https://www.instagram.com/ray_advertising/", color: "#E4405F", bg: "#FDEDF1" },
  { icon: XLogo, label: "X (Twitter)", href: "https://x.com/RayAdvertising", color: "#0F1419", bg: "#ECECF0" },
]

const TRUST_BADGES = [
  { name: "Top Pay Per Call Network", src: offervaultBadge.url },
  { name: "Trustpilot", src: "/images/trust-badges/trustpilot.svg" },
  { name: "Inc. 5000", src: "/images/trust-badges/inc-5000.svg" },
  { name: "BBB Accredited Business", src: "/images/trust-badges/bbb.svg" },
  { name: "Clutch", src: "/images/trust-badges/clutch.svg" },
]


const FOOTER_LINKS: {
  title: string
  links: { label: string; href: string; external?: boolean; nowrap?: boolean }[]
}[] = [
  {
    title: "Products",
    links: [
      { label: "Pay Per Call", href: "/services#pay-per-call" },
      { label: "Lead Generation", href: "/services#lead-generation" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Advertiser Login", href: "https://rayadvertising.everflowclient.io", external: true },
      { label: "Affiliate Login", href: "https://rayadvertising.everflowclient.io", external: true },
      { label: "Advertiser Sign Up", href: "https://rayadvertising.everflowclient.io/advertiser/signup", external: true },
      { label: "Affiliate Sign Up", href: "https://rayadvertising.everflowclient.io/affiliate/signup", external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms & Conditions", href: "/terms", nowrap: true },
      { label: "Cookie Policy", href: "/cookies" },
      { label: "Brand Colors", href: "/brand" },
    ],
  },
]

export function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-[var(--color-baltic-sea-700)] bg-[var(--color-baltic-sea-950)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--color-keppel-400)] to-transparent opacity-60" />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-28 sm:px-6 lg:px-10">
        {/* Main grid — clean, no boxes */}
        <div className="grid gap-12 border-t border-[var(--color-baltic-sea-700)] pt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <img src={rayLogo} alt="RAY Advertising" className="h-16 w-auto max-w-[180px] object-contain" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--color-baltic-sea-300)]">
              High intent. High impact. Connecting real consumer demand with businesses ready to serve it.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={s.label}
                  className="group flex h-11 w-11 items-center justify-center rounded-full shadow-sm ring-1 ring-black/5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  style={{ backgroundColor: s.bg }}
                >
                  <s.icon
                    weight="fill"
                    className="h-6 w-6 transition-transform duration-200 group-hover:scale-110"
                    style={{ color: s.color }}
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_LINKS.map((column) => (
              <div key={column.title}>
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-baltic-sea-400)]">
                  {column.title}
                </h4>
                <ul className="mt-3 space-y-0.5 sm:mt-4 sm:space-y-1">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={link.external ? "_blank" : undefined}
                        rel={link.external ? "noreferrer noopener" : undefined}
                        className={`inline-flex min-h-[36px] items-center text-sm text-[var(--color-baltic-sea-300)] transition-colors hover:text-[var(--color-keppel-600)] ${link.nowrap ? "whitespace-nowrap" : ""}`}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Trust badges — one clean uniform strip */}
        <div className="mt-14 border-t border-[var(--color-baltic-sea-700)] pt-10">
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-baltic-sea-400)]">
            Trusted &amp; recognized
          </p>
          <div
            aria-label="Trust and recognition badges"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14"
          >
            {TRUST_BADGES.map((badge) => (
              <img
                key={badge.name}
                src={badge.src}
                alt={badge.name}
                title={badge.name}
                loading="lazy"
                className="h-12 w-auto max-w-[150px] object-contain transition-transform duration-300 hover:-translate-y-1 sm:h-14"
              />
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--color-baltic-sea-700)] pt-7 sm:flex-row">
          <span className="text-xs text-[var(--color-baltic-sea-400)]">
            © 2025 RAY Advertising. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <MotionToggle />
            <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-keppel-500)] opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-keppel-500)]" />
            </span>
              <span className="text-xs text-[var(--color-baltic-sea-400)]">All systems operational</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

