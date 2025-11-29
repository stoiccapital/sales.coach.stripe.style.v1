import { Container } from "../../_components/ui/container";

export function ProblemSolutionSection() {
  return (
    <section id="product" className="py-20 scroll-mt-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Problem Column */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">The problem</h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Enterprise sales teams struggle with inconsistent deal workflows. Critical opportunities are single-threaded, stages don't reflect real progress, and late surprises appear at the end of the quarter. Forecasts drift away from reality and managers spend time reconciling opinions instead of working a clear model.
            </p>
          </div>
          {/* Solution Column */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">The solution</h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
              Enterprise Deal OS solves this by defining a simple, modular operating model for running deals. A weekly Deal Loop, a Pipeline Model, a Multi-Thread Workflow, and a Forecast Engine work together to keep pipeline hygiene high, highlight real risk early, and align forecasts with actual momentum. Teams get a shared way of working instead of individual habits.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

