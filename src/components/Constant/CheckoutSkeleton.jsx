export default function CheckoutSkeleton() {
  return (
    <main className="bg-gray-50 min-h-screen max-w-360 mx-auto py-10 sm:py-28 animate-pulse">
      <div className="px-4 sm:px-7 py-6 lg:hidden space-y-3">
        <div className="h-6 w-48 bg-gray-200 rounded" />
        <div className="h-4 w-full bg-gray-200 rounded" />
        <div className="h-4 w-5/6 bg-gray-200 rounded" />
      </div>

      <div className="mx-auto px-4 flex flex-col-reverse lg:flex-row gap-10">
        <div className="flex-1 space-y-4">
          <div className="h-12 bg-gray-200 rounded" />
          <div className="h-12 bg-gray-200 rounded" />
          <div className="h-12 bg-gray-200 rounded" />
          <div className="h-12 bg-gray-200 rounded" />
          <div className="h-14 bg-gray-300 rounded" />
        </div>
        <div className="w-full lg:w-[400px] xl:w-[550px] space-y-5">
          <div className="h-28 sm:h-32 bg-gray-200 rounded-lg" />
          <div className="h-40 bg-gray-200 rounded-lg" />
          <div className="hidden md:block h-28 bg-gray-200 rounded-lg" />
        </div>
      </div>
    </main>
  );
}
