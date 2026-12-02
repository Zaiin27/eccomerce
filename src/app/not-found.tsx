import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="text-[11px] uppercase tracking-widest-xs text-clay-600">404</p>
      <h1 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-light leading-tight">
        This room doesn&apos;t exist
      </h1>
      <p className="mt-5 text-sm leading-relaxed text-ink-muted">
        The page you were looking for has been moved, retired, or was never made. Our
        full collection is a click away.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          href="/shop"
          className="rounded-full bg-espresso px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100 transition hover:bg-clay-600"
        >
          Shop all products
        </Link>
        <Link
          href="/"
          className="rounded-full border border-sand-300 px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:border-clay-500 hover:text-clay-600"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
