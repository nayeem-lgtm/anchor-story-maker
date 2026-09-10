import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";

import { CareersGraphic } from "@/components/careers-graphic";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Button } from "@/components/ui/button";
import {
  ArrowDown,
  ArrowRight,
  Briefcase,
  CheckCircle,
  Clock,
  GlobeHemisphereWest,
  GraduationCap,
  Heart,
  Lightning,
  MapPin,
  TrendUp,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr";

const title = "Careers at RAY Advertising | Join Our Team";
const description =
  "Explore flexible and hybrid careers at RAY Advertising in partnerships, affiliate management, and media buying. Find your role and apply online.";

export const Route = createFileRoute("/careers")({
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
  component: CareersPage,
});

const ROLES = [
  {
    title: "Senior Partnership Manager",
    team: "Partnerships",
    type: "Full-time",
    summary: "Build high-value advertiser relationships and turn ambitious growth goals into scalable campaigns.",
    responsibilities: [
      "Own strategic advertiser relationships from discovery through expansion",
      "Translate buyer goals into clear campaign economics and delivery plans",
      "Partner with media, affiliate, and operations teams to improve performance",
      "Identify new verticals, budgets, and long-term growth opportunities",
    ],
    qualifications: [
      "5+ years in performance marketing, lead generation, or digital partnerships",
      "Strong commercial judgment and confident client communication",
      "Experience managing revenue targets and complex partner relationships",
    ],
  },
  {
    title: "Affiliate Manager",
    team: "Publisher Growth",
    type: "Full-time",
    summary: "Recruit, support, and grow quality-focused publishing partners across our performance network.",
    responsibilities: [
      "Source and onboard affiliates aligned with campaign quality standards",
      "Guide partners on offers, traffic strategy, compliance, and optimization",
      "Monitor performance trends and resolve delivery issues quickly",
      "Build durable partner relationships through responsive communication",
    ],
    qualifications: [
      "3+ years in affiliate marketing, account management, or lead generation",
      "Comfort reading campaign data and identifying practical improvements",
      "Organized, proactive, and skilled at building trust remotely",
    ],
  },
  {
    title: "Media Buyer",
    team: "Growth Media",
    type: "Full-time",
    summary: "Launch and optimize intent-driven campaigns that connect consumers with businesses ready to serve them.",
    responsibilities: [
      "Plan, launch, and scale campaigns across paid search and social channels",
      "Run structured creative, audience, bid, and landing-page experiments",
      "Manage budgets against quality, volume, and acquisition targets",
      "Share actionable performance insights with creative and partner teams",
    ],
    qualifications: [
      "3+ years of hands-on paid media buying experience",
      "Strong command of attribution, testing, pacing, and unit economics",
      "A disciplined approach to data with sharp creative instincts",
    ],
  },
] as const;

const VALUES = [
  { icon: TrendUp, title: "Own the outcome", text: "See your work move real campaigns, partner growth, and business results." },
  { icon: UsersThree, title: "Win as one team", text: "Partnerships, media, and operations solve problems together — without silos." },
  { icon: GraduationCap, title: "Keep getting better", text: "Test ideas, share what works, and build expertise in a fast-moving industry." },
  { icon: GlobeHemisphereWest, title: "Work flexibly", text: "Blend focused remote work with intentional in-person collaboration." },
];

const FIELD =
  "w-full rounded-lg border border-[var(--color-baltic-sea-700)] bg-[var(--color-baltic-sea-950)]/80 px-4 py-3 text-sm text-[var(--color-baltic-sea-100)] outline-hidden transition-colors placeholder:text-[var(--color-baltic-sea-500)] focus:border-[var(--color-keppel-500)] focus:ring-2 focus:ring-[var(--color-keppel-500)]/15";
const LABEL = "mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--color-baltic-sea-300)]";

function CareersPage() {
  const applicationRef = useRef<HTMLElement>(null);
  const [expandedRole, setExpandedRole] = useState(0);
  const [selectedRole, setSelectedRole] = useState<(typeof ROLES)[number]["title"]>(ROLES[0].title);
  const [submitted, setSubmitted] = useState(false);

  const applyFor = (role: (typeof ROLES)[number]["title"]) => {
    setSelectedRole(role);
    setSubmitted(false);
    requestAnimationFrame(() => applicationRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        <section className="overflow-hidden pb-24 pt-40 lg:pt-44">
          <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:px-12">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 border-l-2 border-[var(--color-keppel-400)] pl-3 text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">
                Careers at RAY Advertising
              </div>
              <h1 className="mt-5 max-w-2xl text-4xl font-bold leading-tight text-[var(--color-baltic-sea-50)] sm:text-5xl lg:text-6xl">
                Build the work that <span className="text-[var(--color-keppel-400)]">drives growth.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-baltic-sea-300)]">
                Join a team where smart partnerships, sharp media strategy, and decisive execution turn consumer intent into measurable results.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 text-sm text-[var(--color-baltic-sea-300)]">
                <span className="inline-flex items-center gap-2 rounded-md border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/70 px-3 py-2"><MapPin className="text-[var(--color-keppel-400)]" /> Flexible / Hybrid</span>
                <span className="inline-flex items-center gap-2 rounded-md border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/70 px-3 py-2"><Briefcase className="text-[var(--color-keppel-400)]" /> {ROLES.length} open positions</span>
              </div>
              <Button onClick={() => document.getElementById("open-positions")?.scrollIntoView({ behavior: "smooth" })} size="lg" className="mt-9 rounded-full bg-[var(--color-keppel-400)] px-6 text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)]">
                Explore open positions <ArrowDown weight="bold" className="ml-2 h-4 w-4" />
              </Button>
            </div>
            <CareersGraphic />
          </div>
        </section>

        <section className="border-y border-[var(--color-baltic-sea-900)] py-20">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-6 lg:px-12">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">How we work</span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-50)] md:text-4xl">High standards. Low ego.</h2>
                <p className="mt-4 leading-relaxed text-[var(--color-baltic-sea-400)]">We move quickly, communicate clearly, and care deeply about quality — for our clients, partners, and each other.</p>
              </div>
              <div className="grid gap-px overflow-hidden rounded-lg border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-800)] sm:grid-cols-2">
                {VALUES.map((value) => (
                  <article key={value.title} className="bg-[var(--color-baltic-sea-950)] p-6 transition-colors hover:bg-[var(--color-baltic-sea-900)]">
                    <value.icon weight="duotone" className="h-7 w-7 text-[var(--color-keppel-400)]" />
                    <h3 className="mt-5 text-lg font-semibold text-[var(--color-baltic-sea-100)]">{value.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">{value.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="open-positions" className="scroll-mt-24 py-24">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">Open positions</span>
                <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-50)] md:text-4xl">Find your next opportunity</h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">Every role works closely with the people shaping campaign strategy and partner success.</p>
            </div>

            <div className="mt-10 space-y-3">
              {ROLES.map((role, index) => {
                const open = expandedRole === index;
                return (
                  <article key={role.title} className={`overflow-hidden rounded-lg border transition-colors ${open ? "border-[var(--color-keppel-700)] bg-[var(--color-keppel-950)]/20" : "border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-950)]/70"}`}>
                    <Button variant="ghost" onClick={() => setExpandedRole(open ? -1 : index)} aria-expanded={open} className="grid h-auto w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-5 rounded-none px-5 py-6 text-left hover:bg-[var(--color-baltic-sea-900)] sm:px-7">
                      <span className="min-w-0">
                        <span className="block truncate text-lg font-semibold text-[var(--color-baltic-sea-100)] sm:text-xl">{role.title}</span>
                        <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--color-baltic-sea-400)]">
                          <span>{role.team}</span><span>Flexible / Hybrid</span><span>{role.type}</span>
                        </span>
                      </span>
                      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-baltic-sea-700)] text-[var(--color-keppel-400)] transition-transform ${open ? "rotate-180" : ""}`}><ArrowDown weight="bold" /></span>
                    </Button>
                    {open && (
                      <div className="border-t border-[var(--color-baltic-sea-800)] px-5 py-7 sm:px-7">
                        <p className="max-w-3xl text-base leading-relaxed text-[var(--color-baltic-sea-300)]">{role.summary}</p>
                        <div className="mt-7 grid gap-8 md:grid-cols-2">
                          {[{ heading: "What you'll do", items: role.responsibilities }, { heading: "What you bring", items: role.qualifications }].map((group) => (
                            <div key={group.heading}>
                              <h3 className="font-semibold text-[var(--color-baltic-sea-100)]">{group.heading}</h3>
                              <ul className="mt-4 space-y-3">
                                {group.items.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-[var(--color-baltic-sea-400)]"><CheckCircle weight="fill" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-keppel-500)]" />{item}</li>)}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <Button onClick={() => applyFor(role.title)} className="mt-8 rounded-full bg-[var(--color-keppel-400)] px-6 text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)]">Apply for this role <ArrowRight weight="bold" className="ml-2" /></Button>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section ref={applicationRef} className="scroll-mt-24 border-t border-[var(--color-baltic-sea-900)] py-24">
          <div className="mx-auto grid max-w-[1100px] gap-10 px-5 sm:px-6 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <span className="text-sm font-medium uppercase tracking-wider text-[var(--color-keppel-400)]">Apply now</span>
              <h2 className="mt-3 text-3xl font-bold text-[var(--color-baltic-sea-50)]">Bring your ambition.</h2>
              <p className="mt-4 leading-relaxed text-[var(--color-baltic-sea-400)]">Tell us where you create the most value. We review every application with care.</p>
              <div className="mt-8 space-y-4 text-sm text-[var(--color-baltic-sea-300)]">
                <div className="flex items-center gap-3"><Clock className="h-5 w-5 text-[var(--color-keppel-400)]" /> Thoughtful review process</div>
                <div className="flex items-center gap-3"><Heart className="h-5 w-5 text-[var(--color-keppel-400)]" /> People-first conversations</div>
                <div className="flex items-center gap-3"><Lightning className="h-5 w-5 text-[var(--color-keppel-400)]" /> Direct access to the team</div>
              </div>
            </div>

            <div className="rounded-xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)] p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[480px] flex-col items-center justify-center text-center">
                  <CheckCircle weight="fill" className="h-14 w-14 text-[var(--color-keppel-400)]" />
                  <h3 className="mt-5 text-2xl font-bold text-[var(--color-baltic-sea-100)]">Application received</h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--color-baltic-sea-400)]">Thank you for applying for {selectedRole}. Our team will review your details.</p>
                  <Button variant="outline" onClick={() => setSubmitted(false)} className="mt-6 border-[var(--color-baltic-sea-700)]">Submit another application</Button>
                </div>
              ) : (
                <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <h3 className="text-xl font-semibold text-[var(--color-baltic-sea-100)]">Your application</h3>
                    <p className="mt-2 text-sm text-[var(--color-baltic-sea-400)]">Fields marked with * are required.</p>
                  </div>
                  <div className="sm:col-span-2"><label htmlFor="career-role" className={LABEL}>Position *</label><select id="career-role" required value={selectedRole} onChange={(e) => setSelectedRole(e.target.value as (typeof ROLES)[number]["title"])} className={FIELD}>{ROLES.map((role) => <option key={role.title}>{role.title}</option>)}</select></div>
                  <div><label htmlFor="career-name" className={LABEL}>Full name *</label><input id="career-name" name="name" required maxLength={100} autoComplete="name" className={FIELD} placeholder="Your full name" /></div>
                  <div><label htmlFor="career-email" className={LABEL}>Email *</label><input id="career-email" name="email" type="email" required maxLength={255} autoComplete="email" className={FIELD} placeholder="you@email.com" /></div>
                  <div><label htmlFor="career-phone" className={LABEL}>Phone</label><input id="career-phone" name="phone" type="tel" maxLength={30} autoComplete="tel" className={FIELD} placeholder="(555) 123-4567" /></div>
                  <div><label htmlFor="career-location" className={LABEL}>Location *</label><input id="career-location" name="location" required maxLength={100} autoComplete="address-level2" className={FIELD} placeholder="City, State / Country" /></div>
                  <div><label htmlFor="career-experience" className={LABEL}>Years of experience *</label><select id="career-experience" name="experience" required defaultValue="" className={FIELD}><option value="" disabled>Select range</option><option>1–2 years</option><option>3–5 years</option><option>6–9 years</option><option>10+ years</option></select></div>
                  <div><label htmlFor="career-profile" className={LABEL}>LinkedIn or résumé link *</label><input id="career-profile" name="profile" type="url" required maxLength={500} className={FIELD} placeholder="https://" /></div>
                  <div className="sm:col-span-2"><label htmlFor="career-message" className={LABEL}>Why RAY? *</label><textarea id="career-message" name="message" required minLength={40} maxLength={1200} rows={5} className={`${FIELD} resize-none`} placeholder="Share the experience and strengths you would bring to this role." /></div>
                  <div className="sm:col-span-2"><Button type="submit" size="lg" className="w-full rounded-full bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)] hover:bg-[var(--color-keppel-300)]">Submit application <ArrowRight weight="bold" className="ml-2" /></Button><p className="mt-3 text-center text-xs text-[var(--color-baltic-sea-500)]">Your information will only be used to review your application.</p></div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}