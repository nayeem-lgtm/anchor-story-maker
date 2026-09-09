import { createFileRoute } from "@tanstack/react-router";

import {
  LegalShell,
  LegalSection,
  LegalList,
  LegalContactCard,
} from "@/components/legal-layout";

const title = "Cookie Policy & Accessibility Statement | RAY Advertising";
const description =
  "How RAY Advertising uses cookies and similar technologies, how you can manage them, and our commitment to digital accessibility.";

export const Route = createFileRoute("/cookies")({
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
  component: CookiesPage,
});

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-4 pt-4">
      <span className="text-xs font-semibold tracking-widest text-[var(--color-keppel-400)] uppercase">
        {label}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-[var(--color-keppel-500)]/50 via-[var(--color-baltic-sea-800)] to-transparent" />
    </div>
  );
}

function CookiesPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Cookie Policy & Accessibility Statement"
      updated="Last Updated: October 1, 2026"
      intro="How RAY Advertising uses cookies and similar technologies on www.rayadvertising.com — and our ongoing commitment to making our website accessible to everyone."
    >
      <Divider label="Part 1 — Cookie Policy" />

      <LegalSection index="01" title="What Are Cookies?">
        <p>
          Cookies are small text files placed on your device when you visit a website. They help
          websites function properly, remember your preferences, and understand how visitors use the
          site. This policy explains how RAY Advertising uses cookies and similar technologies
          on{" "}
          <a href="https://www.rayadvertising.com" target="_blank" rel="noreferrer noopener">
            www.rayadvertising.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection index="02" title="How We Use Cookies">
        <p>
          We use cookies and similar technologies (such as pixels, tags, and web beacons) for the
          following purposes:
        </p>
        <LegalList
          items={[
            <>
              <strong>Essential / Strictly Necessary</strong> — enable core site functionality and
              security. The site cannot function properly without them.
            </>,
            <>
              <strong>Performance &amp; Analytics</strong> — help us understand how visitors
              interact with our site (e.g., which pages are visited and how long users stay) so we
              can measure and improve performance.
            </>,
            <>
              <strong>Functionality</strong> — remember your preferences and settings to provide a
              more personalized experience.
            </>,
            <>
              <strong>Advertising &amp; Marketing</strong> — help us deliver and measure the
              relevance of marketing, and support lead attribution and verification, including
              through third-party tools such as TrustedForm and Jornaya.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection index="03" title="Third-Party Cookies">
        <p>
          Some cookies are placed by third-party service providers, such as analytics or advertising
          partners. These third parties may collect information about your online activities over
          time and across different websites. We do not control these cookies, and we encourage you
          to review the privacy and cookie policies of those providers.
        </p>
      </LegalSection>

      <LegalSection index="04" title="Your Choices">
        <p>You can control and manage cookies in several ways:</p>
        <LegalList
          items={[
            <>
              <strong>Browser settings</strong> — most browsers let you refuse or delete cookies.
              Disabling cookies may affect site functionality.
            </>,
            <>
              <strong>Cookie banner</strong> — where presented on our site, you can accept or manage
              your cookie preferences directly.
            </>,
            <>
              <strong>Opt-out tools</strong> — you can opt out of certain advertising cookies
              through industry tools such as the Digital Advertising Alliance (optout.aboutads.info)
              or the Network Advertising Initiative (optout.networkadvertising.org).
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection index="05" title="Changes to This Cookie Policy">
        <p>
          We may update this Cookie Policy from time to time to reflect changes in technology, law,
          or our practices. The “Last Updated” date above indicates the most recent revision.
        </p>
      </LegalSection>

      <Divider label="Part 2 — Accessibility Statement" />

      <LegalSection index="06" title="Our Commitment">
        <p>
          RAY Advertising is committed to ensuring digital accessibility for people with
          disabilities. We are continually improving the user experience for everyone and applying
          the relevant accessibility standards to make our website usable for as many people as
          possible.
        </p>
      </LegalSection>

      <LegalSection index="07" title="Conformance Status">
        <p>
          We strive to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.
          These guidelines explain how to make web content more accessible to people with a wide
          range of disabilities, including visual, auditory, physical, speech, cognitive, and
          neurological disabilities.
        </p>
      </LegalSection>

      <LegalSection index="08" title="Measures We Take">
        <p>To support accessibility, we work to:</p>
        <LegalList
          items={[
            "Use sufficient color contrast and readable typography;",
            "Provide text alternatives for non-text content, such as images;",
            "Ensure the site can be navigated using a keyboard;",
            "Structure content with proper headings and semantic markup;",
            "Design forms and interactive elements to be usable with assistive technologies;",
            "Test our site with accessibility considerations in mind.",
          ]}
        />
      </LegalSection>

      <LegalSection index="09" title="Feedback">
        <p>
          We welcome your feedback on the accessibility of our website. If you encounter any
          barriers or have suggestions for improvement, please contact us:
        </p>
        <LegalList
          items={[
            <>
              <strong>Email:</strong>{" "}
              <a href="mailto:contact@rayadvertising.com">contact@rayadvertising.com</a>
            </>,
            <>
              <strong>Phone:</strong> <a href="tel:+18888709196">(888) 870-9196</a>
            </>,
            <>
              <strong>Address:</strong> 1267 Willis St, Ste 200, Redding, CA 96001, USA
            </>,
          ]}
        />
        <p>We aim to respond to accessibility feedback within five (5) business days.</p>
      </LegalSection>

      <LegalSection index="10" title="Ongoing Effort">
        <p>
          Accessibility is an ongoing effort. We remain committed to reviewing and improving our
          website as standards evolve and as we receive feedback from our users.
        </p>
      </LegalSection>

      <LegalSection index="11" title="Contact Us">
        <p>For any questions about this Cookie Policy &amp; Accessibility Statement:</p>
        <LegalContactCard />
      </LegalSection>
    </LegalShell>
  );
}
