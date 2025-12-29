export function Advantages() {
  return (
    <section id="advantages" className="bg-slate-50 dark:bg-slate-900 py-8 md:py-12 lg:py-24">
      <div className="container mx-auto px-4 space-y-6">
        <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
          <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl font-bold">
            Why PocketFlowGo?
          </h2>
          <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
            A simple, robust, and extensible workflow engine.
          </p>
        </div>
        
        <div className="mx-auto grid max-w-[64rem] grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12 pt-8">
            <div className="flex flex-col gap-2 p-6 bg-background rounded-lg shadow-sm border dark:border-zinc-800">
                <h3 className="text-xl font-bold">Simple & Lightweight</h3>
                <p className="text-muted-foreground">
                    Written in Go with minimal dependencies. Easy to deploy and manage with a single binary and SQLite database.
                </p>
            </div>
            <div className="flex flex-col gap-2 p-6 bg-background rounded-lg shadow-sm border dark:border-zinc-800">
                <h3 className="text-xl font-bold">Flexible Execution</h3>
                <p className="text-muted-foreground">
                    Supports both Push (HTTP) and Pull (Queue) modes, making it adaptable to various network topologies and worker constraints.
                </p>
            </div>
            <div className="flex flex-col gap-2 p-6 bg-background rounded-lg shadow-sm border dark:border-zinc-800">
                <h3 className="text-xl font-bold">Reliable & Durable</h3>
                <p className="text-muted-foreground">
                    Built-in mechanisms for lease management, retries, and crash recovery ensure your workflows complete reliably.
                </p>
            </div>
             <div className="flex flex-col gap-2 p-6 bg-background rounded-lg shadow-sm border dark:border-zinc-800">
                <h3 className="text-xl font-bold">Extensible Design</h3>
                <p className="text-muted-foreground">
                    Designed with a clear data model and modular components. Future support planned for Postgres and SDKs in multiple languages.
                </p>
            </div>
        </div>
      </div>
    </section>
  );
}
