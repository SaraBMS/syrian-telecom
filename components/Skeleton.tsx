/**
 * Shimmer placeholders (blueprint §5.3). Server-safe: no hooks, no state.
 * `.skeleton` is defined in styles/globals.css and stops under reduced motion.
 */
export function SkeletonBar({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`skeleton block ${className}`} />;
}

/** Route-level fallback (app/[lang]/loading.tsx): a navy hero band and a few content rows. */
export function PageSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="page-loading">
      <div className="bg-navy pb-16 pt-[calc(var(--header-h)+3rem)]">
        <div className="wrap flex flex-col gap-4">
          <span className="block h-4 w-40 rounded-md bg-white/10" />
          <span className="block h-10 w-3/4 max-w-xl rounded-md bg-white/15" />
          <span className="block h-5 w-1/2 max-w-md rounded-md bg-white/10" />
        </div>
      </div>
      <div className="wrap grid gap-5 py-12 laptop:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex flex-col gap-3 rounded-lg border border-line bg-white p-6 animate-row-in" style={{ animationDelay: `${i * 60}ms` }}>
            <SkeletonBar className="h-6 w-2/3" />
            <SkeletonBar className="h-4 w-full" />
            <SkeletonBar className="h-4 w-5/6" />
          </div>
        ))}
      </div>
    </div>
  );
}
