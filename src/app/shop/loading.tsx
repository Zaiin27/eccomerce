export default function ShopLoading() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-10 sm:px-8">
      <div className="h-3 w-40 animate-pulse rounded-full bg-sand-200" />
      <div className="mt-6 h-12 w-2/3 animate-pulse rounded-xl bg-sand-200" />
      <div className="mt-4 h-4 w-1/2 animate-pulse rounded-full bg-sand-200" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[240px_1fr]">
        <div className="hidden space-y-4 lg:block">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-5 w-full animate-pulse rounded-full bg-sand-200" />
          ))}
        </div>
        <div>
          <div className="mb-8 h-10 w-full animate-pulse rounded-full bg-sand-200" />
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index}>
                <div
                  className="w-full animate-pulse rounded-xl bg-sand-200"
                  style={{ aspectRatio: "4 / 5", animationDelay: `${index * 80}ms` }}
                />
                <div className="mt-4 h-4 w-2/3 animate-pulse rounded-full bg-sand-200" />
                <div className="mt-2 h-3 w-1/2 animate-pulse rounded-full bg-sand-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
