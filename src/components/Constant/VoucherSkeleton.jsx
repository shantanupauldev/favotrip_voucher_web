export default function VoucherSkeleton() {
  return (
    <main className="bg-white pt-14 md:pt-24 animate-pulse">
      {/* Hero */}
      <div className="relative h-[150px] md:h-[490px] w-full bg-gray-200" />

      <div className="mx-auto max-w-6xl sm:px-6">
        {/* Header card */}
        <section className="relative z-10 sm:-mt-24">
          <div className="bg-white p-5 sm:p-6 lg:p-8 space-y-4">
            {/* Title */}
            <div className="h-6 w-3/4 rounded bg-gray-200" />

            {/* Price + CTA */}
            <div className="flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
              <div className="h-6 w-32 rounded bg-gray-200" />
              <div className="h-12 w-full lg:w-[400px] rounded bg-gray-200" />
            </div>
          </div>
        </section>

        {/* Gallery skeleton */}
        <section className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-2">
          <div className="h-44 sm:h-64 bg-gray-200 rounded" />
          <div className="h-44 sm:h-64 bg-gray-200 rounded" />
          <div className="hidden sm:block h-44 sm:h-64 bg-gray-200 rounded" />
        </section>

        {/* Content blocks */}
        <section className="mt-8 space-y-4">
          <div className="h-4 w-full bg-gray-200 rounded" />
          <div className="h-4 w-11/12 bg-gray-200 rounded" />
          <div className="h-4 w-10/12 bg-gray-200 rounded" />
          <div className="h-4 w-9/12 bg-gray-200 rounded" />
        </section>
      </div>
    </main>
  );
}
