import { createFileRoute } from "@tanstack/react-router";

import {
  LegalShell,
  LegalSection,
  LegalSubHeading,
  LegalList,
  LegalContactCard,
} from "@/components/legal-layout";

const title = "Privacy Policy | RAY Advertising";
const description =
  "How RAY Advertising collects, uses, and protects your personal information — including TCPA consent practices, your opt-out rights, and California privacy rights.";

export const Route = createFileRoute("/privacy")({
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
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Privacy Policy"
      updated="Last Updated: October 1, 2026"
      intro="RAY Advertising (“RAY Advertising,” “we,” “us,” or “our”) respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect, how we use and share it, and the choices and rights you have."
    >
      <LegalSection index="01" title="Introduction">
        <p>
          This Policy applies to{" "}
          <a href="https://www.rayadvertising.com" target="_blank" rel="noreferrer noopener">
            www.rayadvertising.com
          </a>{" "}
          and all related services (the “Services”). By using our Services or submitting your
          information to us, you agree to the practices described in this Policy.
        </p>
      </LegalSection>

      <LegalSection index="02" title="Information We Collect">
        <p>We may collect the following categories of information:</p>
        <LegalList
          items={[
            <>
              <strong>Information you provide directly</strong> — such as your name, email address,
              phone number, mailing address, company name, and any details you submit through our
              forms, requests, or when you inquire about buying or supplying leads and calls.
            </>,
            <>
              <strong>Consumer lead information</strong> — when you submit a request through one of
              our or our partners’ web properties (for example, requesting an insurance, home
              services, finance, or ecommerce offer), we may collect the information you provide along
              with records of your consent (including TrustedForm and/or Jornaya certificates).
            </>,
            <>
              <strong>Information collected automatically</strong> — such as your IP address,
              browser type, device information, pages visited, referring URLs, and similar data
              collected through cookies and comparable technologies (see our Cookie Policy).
            </>,
            <>
              <strong>Information from third parties</strong> — such as our affiliates, publishers,
              lead sources, data-verification providers, and service partners.
            </>,
          ]}
        />
      </LegalSection>

      <LegalSection index="03" title="How We Use Your Information">
        <p>We use the information we collect to:</p>
        <LegalList
          items={[
            "Operate, provide, and improve our Services;",
            "Generate, verify, and deliver leads and calls to advertisers and buyers;",
            "Match consumer inquiries with relevant advertisers, partners, and service providers;",
            "Communicate with you, respond to inquiries, and provide support;",
            "Maintain records of consent and comply with legal and regulatory obligations (including TCPA);",
            "Detect, prevent, and address fraud, abuse, or security issues;",
            "Send marketing or informational communications (where permitted, and subject to your opt-out rights).",
          ]}
        />
      </LegalSection>

      <LegalSection index="04" title="How We Share Your Information">
        <p>We may share your information with:</p>
        <LegalList
          items={[
            <>
              <strong>Advertisers, buyers, and partners</strong> — where you have submitted a
              request or consented to be contacted, we may share your information with the
              advertisers, agents, brokers, or service providers who can fulfill your inquiry;
            </>,
            <>
              <strong>Affiliates and publishers</strong> within our network;
            </>,
            <>
              <strong>Service providers</strong> who perform functions on our behalf (hosting,
              analytics, call routing, data verification, CRM, etc.);
            </>,
            <>
              <strong>Legal and regulatory authorities</strong> where required by law, subpoena, or
              to protect our rights, safety, or property;
            </>,
            <>
              <strong>Business transfers</strong> — in connection with a merger, acquisition,
              financing, or sale of assets.
            </>,
          ]}
        />
        <p>We do not sell information about individuals we know to be under 16 years of age.</p>
      </LegalSection>

      <LegalSection index="05" title="Your Consent to Be Contacted (TCPA Compliance & Consent)">
        <p>
          RAY Advertising is committed to full compliance with the Telephone Consumer Protection Act
          (TCPA), the Telemarketing Sales Rule (TSR), and all applicable federal and state
          telemarketing and consumer-protection laws.
        </p>
        <LegalSubHeading>Prior express written consent</LegalSubHeading>
        <p>
          When you submit your information through our or our partners’ forms, you may be asked to
          provide prior express written consent to be contacted by RAY Advertising and/or identified
          marketing partners at the telephone number(s) you provide — including via automatic
          telephone dialing systems, prerecorded or artificial voice messages, text messages
          (SMS/MMS), and email — even if your number appears on a state or federal Do-Not-Call
          registry. Consent is not a condition of purchasing any goods or services. Message and data
          rates may apply.
        </p>
        <LegalSubHeading>Consent documentation</LegalSubHeading>
        <p>
          We maintain records of consumer consent, including certificates from third-party
          verification providers such as TrustedForm and Jornaya (LeadiD), capturing the time, date,
          and manner in which consent was obtained. These records are available to our buyers and
          partners to support their own compliance requirements.
        </p>
        <LegalSubHeading>Partner standards</LegalSubHeading>
        <p>
          All affiliates, publishers, and traffic partners in the RAY Advertising network are
          contractually required to collect leads only with valid prior express written consent, use
          compliant and transparent disclosures, avoid misleading or incentivized consent methods,
          maintain consent documentation, and comply with all applicable laws. Our Quality Assurance
          team monitors sources and may suspend or remove any partner found to be non-compliant.
        </p>
        <LegalSubHeading>Government affiliation disclaimer</LegalSubHeading>
        <p>
          RAY Advertising is a private company and is not affiliated with, endorsed by, or
          connected to Medicare, the Centers for Medicare &amp; Medicaid Services (CMS), the Health
          Insurance Marketplace, or any federal or state government agency or program. Any
          information provided is for the purpose of connecting consumers with licensed agents,
          brokers, or advertisers.
        </p>
      </LegalSection>

      <LegalSection index="06" title="Your Choices and Opt-Out / Unsubscribe Rights">
        <p>
          You have the right to opt out of marketing communications and to revoke consent at any
          time:
        </p>
        <LegalList
          items={[
            <>
              <strong>Email:</strong> Click “unsubscribe” in any marketing email, or email us at{" "}
              <a href="mailto:contact@rayadvertising.com">contact@rayadvertising.com</a> with the
              subject “UNSUBSCRIBE.”
            </>,
            <>
              <strong>Text messages:</strong> Reply STOP to any text message to stop further texts;
              reply HELP for help.
            </>,
            <>
              <strong>Calls:</strong> Ask any caller to place you on their internal Do-Not-Call
              list, or contact us using the details below.
            </>,
            <>
              <strong>General requests:</strong> Contact us at{" "}
              <a href="mailto:contact@rayadvertising.com">contact@rayadvertising.com</a> or{" "}
              <a href="tel:+18888709196">(888) 870-9196</a> to request that we stop contacting you
              or delete your information.
            </>,
          ]}
        />
        <p>
          We will honor opt-out and revocation requests promptly and within the timeframes required
          by applicable law. Please note that opting out of marketing does not stop transactional or
          service-related messages.
        </p>
      </LegalSection>

      <LegalSection index="07" title="Your California Privacy Rights (CCPA / CPRA)">
        <p>
          If you are a California resident, the California Consumer Privacy Act (as amended by the
          CPRA) provides you with specific rights regarding your personal information:
        </p>
        <LegalList
          items={[
            <>
              <strong>Right to Know</strong> — request the categories and specific pieces of
              personal information we have collected about you, the sources, the purposes, and the
              categories of third parties with whom we share it.
            </>,
            <>
              <strong>Right to Delete</strong> — request that we delete personal information we
              collected from you, subject to certain exceptions.
            </>,
            <>
              <strong>Right to Correct</strong> — request correction of inaccurate personal
              information.
            </>,
            <>
              <strong>Right to Opt Out of Sale or Sharing</strong> — you have the right to opt out
              of the “sale” or “sharing” of your personal information as those terms are defined
              under California law.
            </>,
            <>
              <strong>Right to Limit Use of Sensitive Personal Information</strong> — where
              applicable.
            </>,
            <>
              <strong>Right to Non-Discrimination</strong> — we will not discriminate against you
              for exercising any of these rights.
            </>,
          ]}
        />
        <LegalSubHeading>Do Not Sell or Share My Personal Information</LegalSubHeading>
        <p>
          To exercise your right to opt out of the sale or sharing of your personal information, use
          the “Do Not Sell or Share My Personal Information” link in our website footer, or contact
          us at <a href="mailto:contact@rayadvertising.com">contact@rayadvertising.com</a> or{" "}
          <a href="tel:+18888709196">(888) 870-9196</a>.
        </p>
        <LegalSubHeading>How to submit a request</LegalSubHeading>
        <p>
          You (or your authorized agent) may submit a request by emailing{" "}
          <a href="mailto:contact@rayadvertising.com">contact@rayadvertising.com</a> or calling{" "}
          <a href="tel:+18888709196">(888) 870-9196</a>. We will verify your identity before
          fulfilling your request and respond within the timeframes required by law.
        </p>
      </LegalSection>

      <LegalSection index="08" title="Data Retention">
        <p>
          We retain personal information for as long as necessary to fulfill the purposes described
          in this Policy, including maintaining consent records, complying with legal obligations,
          resolving disputes, and enforcing our agreements.
        </p>
      </LegalSection>

      <LegalSection index="09" title="Data Security">
        <p>
          We maintain reasonable administrative, technical, and physical safeguards designed to
          protect your information. However, no method of transmission or storage is completely
          secure, and we cannot guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection index="10" title="Children’s Privacy">
        <p>
          Our Services are not directed to children under 18, and we do not knowingly collect
          personal information from children. If you believe a child has provided us with personal
          information, please contact us and we will take steps to delete it.
        </p>
      </LegalSection>

      <LegalSection index="11" title="Third-Party Links">
        <p>
          Our Services may contain links to third-party websites. We are not responsible for the
          privacy practices of those sites, and we encourage you to review their policies.
        </p>
      </LegalSection>

      <LegalSection index="12" title="Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. The “Last Updated” date reflects the
          most recent changes. Your continued use of the Services after changes are posted
          constitutes acceptance of the updated Policy.
        </p>
      </LegalSection>

      <LegalSection index="13" title="Contact Us">
        <LegalContactCard />
      </LegalSection>
    </LegalShell>
  );
}
