import Link from "next/link";
import { Container } from "../../_components/ui/container";
import { Button } from "../../_components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 sm:py-32 scroll-mt-24" id="cta">
      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
            Ready to get started?
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Get a 15-minute review of your active pipeline and see how Enterprise Deal OS would plug into your current deals.
          </p>
          <div className="pt-4">
            <Link href="#cta">
              <Button variant="primary" className="px-8 py-4 bg-gradient-to-r from-brand to-brand/90 hover:from-brand/90 hover:to-brand shadow-md hover:shadow-lg">
                Get a 15-minute pipeline review
                <ArrowRight className="ml-2 w-4 h-4" strokeWidth={2} />
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

