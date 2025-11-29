import Link from "next/link";
import { Container } from "../../_components/ui/container";
import { Button } from "../../_components/ui/button";

export function PricingSection() {
  const plans = [
    {
      name: "Silver — System Access",
      price: "Custom",
      period: "/engagement",
      description: "For teams that want the full operating model and group-based guidance.",
      features: [
        "Full access to the Enterprise Deal OS workflows and templates",
        "Deal Loop, Pipeline Model, and Forecast Engine definitions",
        "Example checklists and review sheets",
        "Group implementation calls focused on real pipelines",
      ],
    },
    {
      name: "Gold — Guided Execution",
      price: "Custom",
      period: "/engagement",
      description: "For teams that want structured rollout plus private deal reviews.",
      features: [
        "Everything in Silver",
        "1:1 reviews on active opportunities",
        "Support on risk, stakeholders, and next steps",
        "Help applying the model to your current pipeline",
        "Guidance on integrating with your existing CRM process",
      ],
    },
    {
      name: "Platinum — Complex Accounts",
      price: "Custom",
      period: "/engagement",
      description: "For high-quota sellers and teams managing large, multi-threaded accounts.",
      features: [
        "Everything in Gold",
        "Ongoing support on large strategic accounts",
        "Help designing multi-threading plans for complex buying groups",
        "Deeper work on forecast calibration across regions or segments",
        "Support for quarterly and annual planning cycles",
        "Optional sessions with leadership on operating model design",
      ],
    },
  ];

  return (
    <section className="py-20 scroll-mt-24" id="pricing">
      <Container>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-12 tracking-tight">
          Simple, transparent programs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const isFeatured = index === 1; // Middle plan is featured
            return (
            <div
              key={index}
              className={`p-8 rounded-2xl border border-border bg-background transition-shadow ring-1 ring-border/40 ${
                isFeatured 
                  ? "shadow-md hover:shadow-lg" 
                  : "shadow-sm hover:shadow-md"
              }`}
            >
              <h3 className="text-xl font-semibold mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-6">
                {plan.description}
              </p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start text-sm">
                    <span className="mr-2 text-brand">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="#cta" className="block w-full">
                <Button variant={isFeatured ? "primary" : "secondary"} className="w-full">
                  Get a 15-minute pipeline review
                </Button>
              </Link>
            </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

