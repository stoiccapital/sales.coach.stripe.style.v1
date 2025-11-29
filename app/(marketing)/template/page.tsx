import { HeroSection } from "./_components/hero-section";
import { SocialProofSection } from "./_components/social-proof-section";
import { ProblemSolutionSection } from "./_components/problem-solution-section";
import { FeatureSection } from "./_components/feature-section";
import { UseCasesSection } from "./_components/use-cases-section";
import { MetricsSection } from "./_components/metrics-section";
import { PricingSection } from "./_components/pricing-section";
import { FAQSection } from "./_components/faq-section";
import { CTASection } from "./_components/cta-section";

export default function TemplatePage() {
  return (
    <>
      <HeroSection />
      <SocialProofSection />
      <ProblemSolutionSection />
      <FeatureSection
        variant="image-left"
        headline="Deal Loop"
        description="A weekly review that checks each active opportunity for single-threading, unclear decision criteria, weak or missing next steps, and unrealistic close dates. The output is a dated, owned next step tied to a customer action—or an explicit decision to deprioritize the deal."
      />
      <FeatureSection
        variant="image-right"
        headline="Pipeline Model"
        description="A scoring method that evaluates each deal on stakeholder coverage, quality of discovery notes, evidence of business impact, and alignment between stage and actual progress. The result is a ranked pipeline that shows which deals to advance, which to monitor, and which to clean out."
      />
      <FeatureSection
        variant="image-left"
        headline="Forecast Engine"
        description="A small set of rules for when a deal can enter commit, how to treat late-stage slippage, and how to adjust for missing stakeholders or weak evidence. This supports forecasts that track closer to actual close rates and reduces end-of-quarter surprises."
      />
      <UseCasesSection />
      <MetricsSection />
      <PricingSection />
      <FAQSection />
      <CTASection />
    </>
  );
}

