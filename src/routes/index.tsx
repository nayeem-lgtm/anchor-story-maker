import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/header";
import { Reveal } from "@/components/reveal";
import { HeroSection } from "@/components/hero-section";
import { LiveDeliverySection } from "@/components/live-delivery-section";
import { LogoCloud } from "@/components/logo-cloud";
import { WhyRay } from "@/components/why-ray";
import { RequirementsFlow } from "@/components/requirements-flow";
import { DemandEngine } from "@/components/demand-engine";
import { Testimonials } from "@/components/testimonials";
import { Comparison } from "@/components/comparison";
import { FAQ } from "@/components/faq";
import { FinalCTA } from "@/components/final-cta";
import { Footer } from "@/components/footer";

const title = "RAY Advertising | High-Intent Leads & Calls";
const description =
  "Grow with high-intent leads and inbound calls from RAY Advertising, built around quality, compliance, and measurable performance.";

export const Route = createFileRoute("/")({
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
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <LiveDeliverySection />
        <Reveal>
          <LogoCloud />
        </Reveal>
        <Reveal>
          <WhyRay />
        </Reveal>
        <Reveal>
          <RequirementsFlow />
        </Reveal>
        <Reveal>
          <DemandEngine />
        </Reveal>
        <Reveal>
          <Testimonials />
        </Reveal>
        <Reveal>
          <Comparison />
        </Reveal>
        <Reveal>
          <FAQ />
        </Reveal>
        <Reveal>
          <FinalCTA />
        </Reveal>
      </main>
      <Footer />
    </div>
  );
}
