import { Container } from "../../_components/ui/container";

export function MetricsSection() {
  const metrics = [
    {
      number: "4",
      label: "Core workflows",
      context: "Deal Loop, Pipeline Model, Multi-Threading, and Forecast Engine.",
    },
    {
      number: "30",
      label: "Minutes per week",
      context: "Typical time required per seller once the system is in place.",
    },
    {
      number: "12",
      label: "Weeks to embed",
      context: "Usually enough cycles to establish the new operating rhythm.",
    },
    {
      number: "1",
      label: "Shared model",
      context: "A single structure for deals, pipeline, and forecasts.",
    },
  ];

  return (
    <section className="py-32 bg-muted/30">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <p className="text-lg text-muted-foreground">
            A lightweight system designed for consistent execution
          </p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center space-y-2">
              <div className="text-4xl sm:text-5xl font-bold">{metric.number}</div>
              <div className="text-sm font-medium">{metric.label}</div>
              <div className="text-xs text-muted-foreground">{metric.context}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

