export default function ProductLoading() {
  return (
    <div className="mx-auto max-w-[1400px] px-5 pb-24 pt-8 sm:px-8">
      <div className="h-3 w-56 animate-pulse rounded-full bg-sand-200" />
      <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <div
            className="w-full animate-pulse rounded-2xl bg-sand-200"
            style={{ aspectRatio: "4 / 5" }}
          />
          <div className="mt-4 grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="aspect-square w-full animate-pulse rounded-xl bg-sand-200"
                style={{ animationDelay: `${index * 70}ms` }}
              />
            ))}
          </div>
        </div>
        <div className="space-y-5">
          <div className="h-10 w-2/3 animate-pulse rounded-xl bg-sand-200" />
          <div className="h-4 w-1/2 animate-pulse rounded-full bg-sand-200" />
          <div className="h-6 w-32 animate-pulse rounded-full bg-sand-200" />
          <div className="mt-10 space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="h-4 w-full animate-pulse rounded-full bg-sand-200"
                style={{ animationDelay: `${index * 60}ms` }}
              />
            ))}
          </div>
          <div className="h-14 w-full animate-pulse rounded-full bg-sand-200" />
        </div>
      </div>
    </div>
  );
}
