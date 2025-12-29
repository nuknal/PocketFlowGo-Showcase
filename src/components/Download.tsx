import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Terminal } from "lucide-react";

export function Download() {
  return (
    <section id="get-started" className="bg-primary text-primary-foreground py-8 md:py-12 lg:py-24 dark:bg-zinc-900 dark:text-zinc-50">
       <div className="container mx-auto px-4 text-center space-y-6">
         <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Quick Start
         </h2>
         <p className="mx-auto max-w-[600px] text-primary-foreground/80 dark:text-zinc-400 text-lg">
            Get up and running with PocketFlowGo in minutes.
         </p>
         
         <div className="mx-auto max-w-[800px] bg-black/30 dark:bg-zinc-950/50 rounded-lg p-6 text-left overflow-x-auto border border-white/10 dark:border-zinc-800">
            <pre className="text-sm font-mono text-white dark:text-zinc-100">
{`# Start the Scheduler
SCHEDULER_DB=./scheduler.db go run cmd/scheduler/main.go

# Start a Worker
REGISTRY_URL=http://localhost:8070 \\
WORKER_URL=http://localhost:8080 \\
go run cmd/worker/main.go

# Run the CLI demo
SCHEDULER_BASE=http://localhost:8070 go run cmd/cli/main.go`}
            </pre>
         </div>

         <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
             <Link href="https://github.com/nuknal/PocketFlowGo" target="_blank" rel="noreferrer">
                 <Button size="lg" variant="secondary" className="w-full sm:w-auto gap-2 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
                    <Terminal className="h-5 w-5" />
                    View on GitHub
                 </Button>
             </Link>
         </div>
       </div>
    </section>
  );
}
