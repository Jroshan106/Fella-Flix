const mobileGrid = "grid grid-cols-2 gap-3 sm:gap-4";
export const featuredGrid = `${mobileGrid} md:grid-cols-3 lg:grid-cols-5 lg:gap-6`;
export const catalogGrid = `${mobileGrid} md:grid-cols-4 lg:grid-cols-5 lg:gap-6`;
export const savedGrid = `${mobileGrid} md:grid-cols-3 sm:gap-5 lg:grid-cols-5 lg:gap-6 2xl:grid-cols-6`;

export function SavedTitlesSkeleton() {
  return <div role="status" className={savedGrid + " motion-safe:animate-pulse"}>
    <span className="sr-only">Loading saved titles…</span>
    {Array.from({ length: 6 }, (_, index) => (
      <div key={index} className="overflow-hidden rounded-xl bg-card" aria-hidden="true">
        <div className="aspect-[2/3] bg-primary/10" />
        <div className="p-2 sm:p-3">
          <div className="flex h-11 items-center justify-between gap-3">
            <div className="h-4 w-2/3 rounded bg-primary/15" />
            <div className="size-11 shrink-0 rounded-lg bg-primary/10" />
          </div>
          <div className="mt-2 h-4 w-1/3 rounded bg-primary/15" />
        </div>
      </div>
    ))}
  </div>;
}

function PosterSkeletons({ featured = false }: { featured?: boolean }) {
  return <div className={featured ? featuredGrid : catalogGrid} aria-hidden="true">
    {Array.from({ length: featured ? 10 : 20 }, (_, index) => (
      <div key={index} className="overflow-hidden rounded-xl bg-card">
        <div className="aspect-[2/3] bg-primary/10" />
        <div className={featured ? "p-2 sm:p-4" : "p-2 sm:p-3"}>
          <div className="flex h-11 items-center justify-between gap-3">
            <div className="h-4 w-2/3 rounded bg-primary/15" />
            <div className="size-11 shrink-0 rounded-lg bg-primary/10" />
          </div>
          <div className="mt-2 flex h-4 items-center justify-between">
            <div className="h-3 w-10 rounded bg-primary/15" />
            <div className="h-3 w-8 rounded bg-primary/15" />
          </div>
        </div>
      </div>
    ))}
  </div>;
}

export function CatalogSkeleton() {
  return <div role="status" className="motion-safe:animate-pulse">
    <span className="sr-only">Loading titles…</span>
    <div className="mb-5 h-5 w-24 rounded bg-primary/15" aria-hidden="true" />
    <PosterSkeletons />
  </div>;
}

export function CatalogPageSkeleton() {
  return <div className="mx-auto w-full max-w-[1600px] px-4 py-8 sm:px-8 lg:px-12 2xl:px-16">
    <div className="mb-8 h-[72px] w-2/3 rounded-xl bg-card motion-safe:animate-pulse" aria-hidden="true" />
    <CatalogSkeleton />
  </div>;
}

export function HomeSkeleton() {
  return <div role="status" className="motion-safe:animate-pulse">
    <span className="sr-only">Loading featured titles…</span>
    <div className="mb-12 aspect-[4/5] min-h-80 rounded-3xl bg-card sm:aspect-video md:aspect-auto md:min-h-[31.25rem] lg:min-h-[37.5rem]" aria-hidden="true" />
    {["Movies", "Series"].map(kind => (
      <div key={kind} className="mb-12" aria-hidden="true">
        <h2 className="mb-6 border-l-4 border-primary pl-4 text-2xl font-bold tracking-tight md:text-3xl">Featured {kind}</h2>
        <PosterSkeletons featured />
      </div>
    ))}
  </div>;
}
