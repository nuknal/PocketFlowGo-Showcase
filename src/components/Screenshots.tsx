import Image from "next/image";

export function Screenshots() {
  return (
    <section id="screenshots" className="container mx-auto py-8 md:py-12 lg:py-24 px-4">
      <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center mb-12">
        <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
          See it in Action
        </h2>
        <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
          Clean and intuitive interface for managing your workflows.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
             <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold">Flow Visualization</h3>
                <p className="text-muted-foreground">Visualize your workflow logic clearly with our graph view.</p>
             </div>
             <div className="overflow-hidden rounded-xl border bg-muted/50 shadow-xl ring-1 ring-inset ring-foreground/10">
                <Image
                  src="/screenshots/FlowDetails.png"
                  alt="Flow Details Screenshot"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-cover transition-all hover:scale-[1.02] duration-500"
                />
             </div>
        </div>
        <div className="flex flex-col gap-4">
             <div className="text-center space-y-2">
                <h3 className="text-2xl font-bold">Task Execution</h3>
                <p className="text-muted-foreground">Monitor task execution details and logs in real-time.</p>
             </div>
             <div className="overflow-hidden rounded-xl border bg-muted/50 shadow-xl ring-1 ring-inset ring-foreground/10">
                <Image
                  src="/screenshots/TaskDetails.png"
                  alt="Task Details Screenshot"
                  width={1200}
                  height={800}
                  className="w-full h-auto object-cover transition-all hover:scale-[1.02] duration-500"
                />
             </div>
        </div>
      </div>
    </section>
  );
}
