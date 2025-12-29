import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GitBranch, Box, Network, Database, ShieldCheck, Activity } from "lucide-react";

const features = [
  {
    title: "Versioned Workflows",
    description: "Manage flows with version control: flows → flow_versions → tasks.",
    icon: GitBranch,
  },
  {
    title: "Rich Node Types",
    description: "Support for executor, choice, parallel, subflow, timer, foreach, wait_event, and approval nodes.",
    icon: Box,
  },
  {
    title: "Remote Workers",
    description: "Execute tasks over HTTP with registration, heartbeat, and load-aware allocation.",
    icon: Network,
  },
  {
    title: "Durable State",
    description: "Persist state and run history in SQLite for durability and recovery.",
    icon: Database,
  },
  {
    title: "Crash-Safe",
    description: "Crash-safe scheduling loop that resumes leased tasks automatically.",
    icon: ShieldCheck,
  },
  {
    title: "Async Queue",
    description: "Support for Pull Mode for workers behind firewalls or long-running tasks.",
    icon: Activity,
  },
];

export function Features() {
  return (
    <section id="features" className="container mx-auto space-y-6 py-8 md:py-12 lg:py-24 px-4">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
        <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
          Key Highlights
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Explore the powerful capabilities of PocketFlowGo.
        </p>
      </div>
      <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col items-center text-center border-none shadow-none bg-background">
            <CardHeader>
              <div className="p-4 bg-primary/10 rounded-full mb-4">
                <feature.icon className="h-8 w-8 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <CardTitle className="mb-2 text-xl">{feature.title}</CardTitle>
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
