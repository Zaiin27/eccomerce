"use client";

import { useCallback, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";

export function ProductGallery(props: {
  images: string[];
  name: string;
  badge?: string | null;
}) {
  return <ProductGalleryContent key={props.images.join("|")} {...props} />;
}

function ProductGalleryContent({
  images,
  name,
  badge,
}: {
  images: string[];
  name: string;
  badge?: string | null;
}) {
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState(false);

  const go = useCallback(
    (direction: number) => {
      setActive((current) => {
        const next = (current + direction + images.length) % images.length;
        return next;
      });
      setLoaded(false);
    },
    [images.length],
  );

  return (
    <div className="lg:sticky lg:top-32">
      <div className="relative overflow-hidden rounded-2xl bg-sand-200">
        <div className="relative aspect-[4/5] w-full">
          {images.map((src, index) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={src}
              src={src}
              alt={`${name} — view ${index + 1}`}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                index === active
                  ? "scale-100 opacity-100"
                  : "scale-[1.03] opacity-0"
              }`}
              onLoad={() => index === active && setLoaded(true)}
              loading={index === 0 ? "eager" : "lazy"}
            />
          ))}
        </div>

        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-espresso/90 px-3 py-1 text-[10px] uppercase tracking-widest-xs text-sand-100 backdrop-blur">
            {badge}
          </span>
        )}

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-sand-50/90 p-2.5 text-espresso shadow-lg backdrop-blur transition hover:bg-sand-50 hover:text-clay-600"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-sand-50/90 p-2.5 text-espresso shadow-lg backdrop-blur transition hover:bg-sand-50 hover:text-clay-600"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
              {images.map((src, index) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => {
                    setActive(index);
                    setLoaded(false);
                  }}
                  aria-label={`View image ${index + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === active ? "w-6 bg-sand-50" : "w-1.5 bg-sand-50/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
        <span
          className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
            loaded ? "opacity-0" : "opacity-100"
          }`}
          style={{
            background:
              "linear-gradient(100deg, rgba(0,0,0,0.04) 20%, rgba(255,255,255,0.35) 50%, rgba(0,0,0,0.04) 80%)",
            backgroundSize: "200% 100%",
            animation: loaded ? "none" : "shimmer 1.6s linear infinite",
          }}
        />
      </div>

      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              onClick={() => {
                setActive(index);
                setLoaded(false);
              }}
              className={`relative overflow-hidden rounded-xl bg-sand-200 transition ${
                index === active
                  ? "ring-2 ring-clay-600 ring-offset-2 ring-offset-sand-50"
                  : "opacity-70 hover:opacity-100"
              }`}
              aria-label={`View image ${index + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt=""
                className="aspect-square w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
