import Link from "next/link";
import { Container } from "../../_components/ui/container";
import { Button } from "../../_components/ui/button";

export function HeroSection() {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Column - 55% */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              A system for managing enterprise deals with more consistency.
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl">
              Enterprise Deal OS defines clear checks, cadences, and rules for how you qualify, advance, and forecast complex opportunities, so stages, risks, and forecasts are less opinion-driven.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="#cta">
                <Button variant="primary">Get a 15-minute pipeline review</Button>
              </Link>
              <Link href="#product">
                <Button variant="secondary">See how it works</Button>
              </Link>
            </div>
          </div>
          {/* Visual Column - 45% */}
          <div className="lg:col-span-5">
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl bg-muted border border-border shadow-sm ring-1 ring-border/40 flex items-center justify-center">
              <span className="text-sm text-muted-foreground">
                Deal and pipeline operating model overview
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

