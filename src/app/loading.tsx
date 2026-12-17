export default function Loading() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-sea-mist border-t-copper" aria-hidden="true" />
          <p className="font-[family-name:var(--font-display)] text-lg text-petrol">Loading Anonymous phones/gadgets...</p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="h-6 w-40 animate-pulse rounded-full bg-sea-mist/50" />
            <div className="h-14 w-3/4 animate-pulse rounded-2xl bg-sea-mist/40" />
            <div className="h-14 w-2/3 animate-pulse rounded-2xl bg-sea-mist/30" />
            <div className="h-20 w-full max-w-lg animate-pulse rounded-2xl bg-sea-mist/30" />
            <div className="flex gap-3">
              <div className="h-12 w-40 animate-pulse rounded-full bg-copper/20" />
              <div className="h-12 w-40 animate-pulse rounded-full bg-sea-mist/40" />
            </div>
          </div>
          <div className="h-[420px] animate-pulse rounded-[2rem] bg-[linear-gradient(135deg,#c9dad4,#f2f6f5,#e6efec)]" />
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-2xl border border-line bg-white p-4">
              <div className="aspect-[4/5] animate-pulse rounded-xl bg-sea-mist/30" />
              <div className="mt-4 h-4 w-2/3 animate-pulse rounded bg-sea-mist/30" />
              <div className="mt-2 h-4 w-1/3 animate-pulse rounded bg-sea-mist/20" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
