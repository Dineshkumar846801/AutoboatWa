export default function Home() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center bg-background">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

        <div className="container relative z-10 mx-auto px-4 py-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl text-balance">
              {"The Complete Platform to "}
              <span className="text-foreground">{"Build the Web"}</span>
            </h1>

            <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl text-pretty">
              {
                "Empower your entire organization to create at the speed of thought, while ensuring security remains at the forefront."
              }
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row"></div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                {"Trusted by 10,000+ teams"}
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                {"99.9% uptime SLA"}
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                {"Enterprise ready"}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
