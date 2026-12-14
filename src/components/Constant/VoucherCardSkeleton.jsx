

export const Skeleton = ({ className = "" }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);


export function HeroVouchersSkeleton() {
  return (
    <div className="w-full h-[280px] lg:h-[360px] bg-gray-200 animate-pulse rounded-xl mb-6" />
  );
}

export function FiltersSkeleton() {
  return (
    <aside className="hidden lg:flex w-72 flex-col px-6 py-6 space-y-6">
      <Skeleton className="h-8 w-1/2" />

      <div className="space-y-4">
        <Skeleton className="h-5 w-2/3" />
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex justify-between items-center">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-6" />
          </div>
        ))}
      </div>

      <div className="space-y-4 pt-6">
        <Skeleton className="h-5 w-1/2" />
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-4 w-3/4" />
        ))}
      </div>
    </aside>
  );
}


export function VoucherCardSkeleton() {
  return (
    <div className="shadow-md rounded-2xl flex flex-col lg:flex-row mb-8 bg-white overflow-hidden">
      {/* IMAGE */}
      <Skeleton className="w-full lg:w-[30rem] h-56 lg:h-[290px]" />

      {/* CONTENT */}
      <div className="p-4 flex flex-col justify-between flex-1 space-y-4">
        {/* Icons row */}
        <div className="flex gap-3">
          <Skeleton className="w-5 h-5" />
          <Skeleton className="w-3 h-3" />
          <Skeleton className="w-5 h-5" />
        </div>

        {/* Title */}
        <Skeleton className="h-4 w-5/6" />

        {/* Location */}
        <Skeleton className="h-3 w-1/2" />

        {/* Bullet points */}
        <div className="space-y-2 pt-2">
          <Skeleton className="h-3 w-full" />
          <Skeleton className="h-3 w-5/6" />
          <Skeleton className="h-3 w-4/6" />
        </div>
      </div>

      {/* PRICE */}
      <div className="p-4 flex flex-col items-end justify-between min-w-40">
        <Skeleton className="h-7 w-24" />
        <Skeleton className="h-4 w-16" />
      </div>
    </div>
  );
}
