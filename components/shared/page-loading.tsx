export function PageLoading() {
  return (
    <div className="animate-pulse">
      <div className="h-[320px] w-full bg-navy-100 md:h-[380px]" />
      <div className="container-page section-py space-y-6">
        <div className="h-4 w-32 rounded bg-navy-100" />
        <div className="h-8 w-2/3 rounded bg-navy-100" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="space-y-3 rounded-xl border border-navy-100 p-5">
              <div className="h-40 w-full rounded-lg bg-navy-100" />
              <div className="h-4 w-3/4 rounded bg-navy-100" />
              <div className="h-3 w-1/2 rounded bg-navy-100" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
