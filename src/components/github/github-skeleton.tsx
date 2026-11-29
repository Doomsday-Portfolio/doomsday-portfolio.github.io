export function GitHubSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading GitHub data...</span>
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-4">
            <div className="skeleton h-16 w-16 rounded-full!" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-2/3" />
              <div className="skeleton h-3 w-1/3" />
            </div>
          </div>
          <div className="mt-5 space-y-2">
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-4/5" />
          </div>
          <div className="skeleton mt-6 h-1.5 w-full" />
        </div>
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div key={i} className="space-y-2 bg-surface/60 px-5 py-4">
                <div className="skeleton h-3 w-16" />
                <div className="skeleton h-6 w-12" />
              </div>
            ))}
          </div>
          <div className="glass flex-1 rounded-2xl p-6">
            <div className="skeleton mb-4 h-3 w-48" />
            <div className="skeleton h-[110px] w-full" />
          </div>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="glass space-y-3 rounded-2xl p-5">
            <div className="skeleton h-4 w-1/2" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-3/4" />
            <div className="skeleton h-3 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
