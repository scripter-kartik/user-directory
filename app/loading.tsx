export default function Loading() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-6">
          <div className="h-9 w-64 animate-pulse rounded-md bg-muted" />
          <div className="mt-2 h-5 w-48 animate-pulse rounded-md bg-muted" />
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-6 h-7 w-32 animate-pulse rounded-md bg-muted" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-xl border bg-muted/50"
            />
          ))}
        </div>
      </section>
    </main>
  );
}