import { createFileRoute } from "@tanstack/react-router";

import {
  LegalShell,
  LegalSection,
  LegalList,
  LegalContactCard,
} from "@/components/legal-layout";

const title = "Terms & Conditions | RAY Advertising";
const description =
  "The terms governing your use of RAY Advertising's performance marketing, lead-generation, and pay-per-call services.";

export const Route = createFileRoute("/terms")({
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
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalShell
      eyebrow="Legal"
      title="Terms & Conditions"
      updated="Effective Date: October 1, 2026"
      intro="By accessing or using www.rayadvertising.com or any services provided by RAY Advertising, you agree to be bound by these Terms & Conditions. Please read them carefully."
    >
      <LegalSection index="01" title="Acceptance of Terms">
        <p>
          By accessing or using{" "}
          <a href="https://www.rayadvertising.com" target="_blank" rel="noreferrer noopener">
            www.rayadvertising.com
          </a>{" "}
          or any services provided by RAY Advertising (“RAY Advertising,” “we,” “us”), you agree
          to be bound by these Terms &amp; Conditions (“Terms”). If you do not agree, please do not
          use our Services.
        </p>
      </LegalSection>

      <LegalSection index="02" title="Description of Services">
        <p>
          RAY Advertising is a performance marketing and lead-generation network that generates and
          distributes leads and inbound calls to advertisers, buyers, and partners across various
          industries. Our Services are intended for business use by advertisers, affiliates,
          publishers, and partners.
        </p>
      </LegalSection>

      <LegalSection index="03" title="Eligibility">
        <p>
          You must be at least 18 years old and have the authority to enter into these Terms on
          behalf of yourself or the entity you represent.
        </p>
      </LegalSection>

      <LegalSection index="04" title="Use of the Services">
        <p>
          You agree to use the Services only for lawful purposes and in compliance with all
          applicable laws and regulations, including TCPA, CAN-SPAM, TSR, and applicable
          data-protection laws. You agree not to:
        </p>
        <LegalList
          items={[
            "Use the Services in any fraudulent, deceptive, or misleading manner;",
            "Collect, transmit, or use consumer data without proper consent;",
            "Interfere with or disrupt the Services or associated systems;",
            "Infringe the intellectual property or rights of RAY Advertising or any third party.",
          ]}
        />
      </LegalSection>

      <LegalSection index="05" title="Accounts">
        <p>
          If you register for an advertiser or affiliate account, you are responsible for
          maintaining the confidentiality of your login credentials and for all activity under your
          account.
        </p>
      </LegalSection>

      <LegalSection index="06" title="Leads, Calls, and Payment">
        <p>
          Specific terms regarding lead and call purchases, pricing, delivery, returns, credits, and
          payment are governed by separate insertion orders or agreements between you and RAY
          Advertising. In the absence of a separate agreement, all sales are subject to the terms
          communicated at the time of purchase.
        </p>
      </LegalSection>

      <LegalSection index="07" title="Intellectual Property">
        <p>
          All content, trademarks, logos, and materials on the Services are the property of RAY
          Advertising or its licensors and are protected by applicable intellectual property
          laws. You may not copy, reproduce, or distribute any content without our prior written
          permission.
        </p>
      </LegalSection>

      <LegalSection index="08" title="Third-Party Links and Services">
        <p>
          The Services may reference or link to third-party websites or services. We are not
          responsible for the content, policies, or practices of any third party.
        </p>
      </LegalSection>

      <LegalSection index="09" title="Disclaimer of Warranties">
        <p>
          The Services are provided “as is” and “as available” without warranties of any kind,
          express or implied, including but not limited to merchantability, fitness for a particular
          purpose, and non-infringement. We do not warrant that the Services will be uninterrupted,
          error-free, or that leads or calls will result in any specific outcome.
        </p>
      </LegalSection>

      <LegalSection index="10" title="Limitation of Liability">
        <p>
          To the fullest extent permitted by law, RAY Advertising shall not be liable for any
          indirect, incidental, consequential, special, or punitive damages, or any loss of profits
          or revenues, arising out of or related to your use of the Services. Our total liability
          shall not exceed the amount paid by you to RAY Advertising in the three (3) months
          preceding the event giving rise to the claim.
        </p>
      </LegalSection>

      <LegalSection index="11" title="Indemnification">
        <p>
          You agree to indemnify and hold harmless RAY Advertising and its officers, directors,
          employees, and agents from any claims, damages, liabilities, and expenses arising out of
          your use of the Services or breach of these Terms.
        </p>
      </LegalSection>

      <LegalSection index="12" title="Governing Law">
        <p>
          These Terms are governed by the laws of the State of California, without regard to its
          conflict-of-laws principles. Any disputes shall be resolved in the state or federal courts
          located in Shasta County, California.
        </p>
      </LegalSection>

      <LegalSection index="13" title="Changes to These Terms">
        <p>
          We may modify these Terms at any time. Changes are effective when posted. Your continued
          use of the Services constitutes acceptance of the revised Terms.
        </p>
      </LegalSection>

      <LegalSection index="14" title="Contact">
        <LegalContactCard />
      </LegalSection>
    </LegalShell>
  );
}
