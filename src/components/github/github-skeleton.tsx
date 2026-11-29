export function GitHubSkeleton() {
  return (
    <div aria-busy="true" className="space-y-6">
      <span className="sr-only">Loading GitHub data...</span>
      <div className="flex items-center gap-4">
        <div className="skeleton h-10 w-10 rounded-full" />
        <div className="skeleton h-4 w-48" />
      </div>
      <div className="skeleton h-[100px] w-full" />
      <div className="space-y-3">
        <div className="skeleton h-4 w-2/3" />
        <div className="skeleton h-4 w-1/2" />
        <div className="skeleton h-4 w-3/5" />
      </div>
    </div>
  );
}
