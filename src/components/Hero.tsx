import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="space-y-6 pb-8 pt-6 md:pb-12 md:pt-10 lg:py-32">
      <div className="container mx-auto flex max-w-[64rem] flex-col items-center gap-4 text-center px-4">
        <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
          Lightweight Workflow Engine in Go
        </h1>
        <p className="max-w-[42rem] leading-normal text-muted-foreground sm:text-xl sm:leading-8">
          PocketFlowGo is a centralized task orchestration service. 
          Define flows as versioned graphs, execute tasks across remote workers, and persist state for durability.
        </p>
        <div className="space-x-4">
          <Link href="#get-started">
            <Button size="lg" className="gap-2">
              Get Started <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="https://github.com/nuknal/PocketFlowGo" target="_blank" rel="noreferrer">
            <Button variant="outline" size="lg">
              GitHub
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
