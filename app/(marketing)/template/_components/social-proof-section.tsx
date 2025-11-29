import { Container } from "../../_components/ui/container";

export function SocialProofSection() {
  return (
    <section className="py-12 bg-muted/30">
      <Container>
        <p className="text-sm text-center text-muted-foreground mb-8">
          Trusted by enterprise sales teams
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center">
          <div className="flex items-center justify-center h-12 w-full text-muted-foreground text-sm">
            Enterprise SaaS teams
          </div>
          <div className="flex items-center justify-center h-12 w-full text-muted-foreground text-sm">
            Global account sales
          </div>
          <div className="flex items-center justify-center h-12 w-full text-muted-foreground text-sm">
            Mid–market + enterprise SDR/AE teams
          </div>
          <div className="flex items-center justify-center h-12 w-full text-muted-foreground text-sm">
            RevOps & Sales Ops teams
          </div>
          <div className="flex items-center justify-center h-12 w-full text-muted-foreground text-sm">
            Sales leadership groups
          </div>
          <div className="flex items-center justify-center h-12 w-full text-muted-foreground text-sm">
            Deal coaching cohorts
          </div>
        </div>
      </Container>
    </section>
  );
}

