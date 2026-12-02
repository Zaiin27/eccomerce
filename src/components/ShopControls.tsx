"use client";

import { useCallback, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { formatPrice } from "@/lib/format";
import { swatchFor } from "@/lib/catalog-data";
import { CloseIcon } from "@/components/icons";

export type Facets = {
  categories: { value: string; count: number }[];
  rooms: { value: string; count: number }[];
  colors: { value: string; count: number }[];
  maxPrice: number;
};

export type ShopCollection = { slug: string; name: string; tagline: string };

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "rating", label: "Top rated" },
  { value: "name", label: "Alphabetical" },
];

export function ShopControls({
  facets,
  collections,
  resultCount,
  children,
}: {
  facets: Facets;
  collections: ShopCollection[];
  resultCount: number;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [panelOpen, setPanelOpen] = useState(false);

  const selectedCollections = searchParams.getAll("collection");
  const selectedCategories = searchParams.getAll("category");
  const selectedRooms = searchParams.getAll("room");
  const selectedColors = searchParams.getAll("color");
  const sort = searchParams.get("sort") ?? "featured";
  const maxParam = searchParams.get("max");
  const query = searchParams.get("q") ?? "";

  const activeCount =
    selectedCollections.length +
    selectedCategories.length +
    selectedRooms.length +
    selectedColors.length +
    (maxParam ? 1 : 0) +
    (query ? 1 : 0);

  const buildUrl = useCallback(
    (mutate: (params: URLSearchParams) => void) => {
      const params = new URLSearchParams(searchParams.toString());
      mutate(params);
      const qs = params.toString();
      return qs ? `${pathname}?${qs}` : pathname;
    },
    [pathname, searchParams],
  );

  const toggleMulti = useCallback(
    (key: string, value: string) => {
      router.push(
        buildUrl((params) => {
          const current = params.getAll(key);
          params.delete(key);
          const next = current.includes(value)
            ? current.filter((item) => item !== value)
            : [...current, value];
          next.forEach((item) => params.append(key, item));
        }),
        { scroll: false },
      );
    },
    [buildUrl, router],
  );

  const setSingle = useCallback(
    (key: string, value: string | null) => {
      router.push(
        buildUrl((params) => {
          if (!value) params.delete(key);
          else params.set(key, value);
        }),
        { scroll: false },
      );
    },
    [buildUrl, router],
  );

  const clearAll = useCallback(() => {
    const params = new URLSearchParams();
    const sortValue = searchParams.get("sort");
    if (sortValue && sortValue !== "featured") params.set("sort", sortValue);
    router.push(params.toString() ? `${pathname}?${params}` : pathname, {
      scroll: false,
    });
  }, [pathname, router, searchParams]);

  const activeChips = useMemo(
    () => [
      ...selectedCollections.map((value) => ({
        label: collections.find((c) => c.slug === value)?.name ?? value,
        key: "collection",
        value,
      })),
      ...selectedCategories.map((value) => ({ label: value, key: "category", value })),
      ...selectedRooms.map((value) => ({ label: value, key: "room", value })),
      ...selectedColors.map((value) => ({ label: value, key: "color", value })),
    ],
    [collections, selectedCategories, selectedCollections, selectedColors, selectedRooms],
  );

  const maxPriceValue = maxParam ? Number(maxParam) : facets.maxPrice;

  const filterBody = (
    <div className="space-y-8">
      <FilterGroup title="Collection">
        <div className="space-y-1">
          {collections.map((collection) => {
            const checked = selectedCollections.includes(collection.slug);
            return (
              <label
                key={collection.slug}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition hover:bg-sand-100"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleMulti("collection", collection.slug)}
                  className="peer sr-only"
                />
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition ${
                    checked
                      ? "border-clay-600 bg-clay-600 text-sand-50"
                      : "border-sand-400 bg-sand-50"
                  }`}
                >
                  {checked && (
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M2 6.5l2.5 2.5L10 3.5" />
                    </svg>
                  )}
                </span>
                <span className="text-[13px] text-ink-soft">{collection.name}</span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Room">
        <div className="flex flex-wrap gap-2">
          {facets.rooms.map((room) => {
            const checked = selectedRooms.includes(room.value);
            return (
              <button
                key={room.value}
                type="button"
                onClick={() => toggleMulti("room", room.value)}
                className={`rounded-full border px-3.5 py-1.5 text-[12px] transition ${
                  checked
                    ? "border-espresso bg-espresso text-sand-100"
                    : "border-sand-300 bg-sand-50 text-ink-soft hover:border-sand-400"
                }`}
              >
                {room.value}
                <span className="ml-1.5 text-[10px] opacity-60">{room.count}</span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Category">
        <div className="space-y-1">
          {facets.categories.map((category) => {
            const checked = selectedCategories.includes(category.value);
            return (
              <label
                key={category.value}
                className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-1.5 transition hover:bg-sand-100"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleMulti("category", category.value)}
                    className="peer sr-only"
                  />
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition ${
                      checked
                        ? "border-clay-600 bg-clay-600 text-sand-50"
                        : "border-sand-400 bg-sand-50"
                    }`}
                  >
                    {checked && (
                      <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M2 6.5l2.5 2.5L10 3.5" />
                      </svg>
                    )}
                  </span>
                  <span className="text-[13px] text-ink-soft">{category.value}</span>
                </span>
                <span className="text-[11px] text-ink-muted">{category.count}</span>
              </label>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Colour">
        <div className="grid grid-cols-4 gap-3">
          {facets.colors.map((color) => {
            const checked = selectedColors.includes(color.value);
            return (
              <button
                key={color.value}
                type="button"
                title={`${color.value} (${color.count})`}
                onClick={() => toggleMulti("color", color.value)}
                className={`group flex flex-col items-center gap-1.5 rounded-lg p-1.5 transition ${
                  checked ? "bg-sand-200" : "hover:bg-sand-100"
                }`}
              >
                <span
                  className={`h-7 w-7 rounded-full ring-1 ring-inset transition ${
                    checked ? "ring-2 ring-clay-600 ring-offset-2" : "ring-black/10"
                  }`}
                  style={{ backgroundColor: swatchFor(color.value) }}
                />
                <span className="w-full truncate text-center text-[10px] text-ink-muted">
                  {color.value}
                </span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      <FilterGroup title="Max price">
        <input
          type="range"
          min={0}
          max={facets.maxPrice}
          step={2000}
          value={maxPriceValue}
          onChange={(event) => {
            const next = Number(event.target.value);
            setSingle("max", next >= facets.maxPrice ? null : String(next));
          }}
          className="w-full accent-clay-600"
        />
        <div className="mt-2 flex justify-between text-[12px] text-ink-muted">
          <span>$0</span>
          <span className="font-medium text-ink-soft">
            {maxPriceValue >= facets.maxPrice
              ? "Any price"
              : `Up to ${formatPrice(maxPriceValue)}`}
          </span>
        </div>
      </FilterGroup>

      {activeCount > 0 && (
        <button
          type="button"
          onClick={clearAll}
          className="w-full rounded-full border border-sand-300 px-4 py-2.5 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:border-clay-500 hover:text-clay-600"
        >
          Clear {activeCount} filter{activeCount === 1 ? "" : "s"}
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-sand-200 pb-5">
        <p className="text-[13px] text-ink-muted">
          <span className="font-display text-lg text-espresso">{resultCount}</span>{" "}
          {resultCount === 1 ? "piece" : "pieces"}
          {query && (
            <>
              {" "}
              for <span className="text-ink-soft">“{query}”</span>
            </>
          )}
        </p>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPanelOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-sand-300 px-4 py-2 text-[11px] uppercase tracking-widest-xs text-ink-soft transition hover:border-clay-500 hover:text-clay-600 lg:hidden"
          >
            Filters
            {activeCount > 0 && (
              <span className="rounded-full bg-clay-600 px-1.5 text-[10px] text-sand-50">
                {activeCount}
              </span>
            )}
          </button>
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-widest-xs text-ink-muted">
            <span className="hidden sm:inline">Sort</span>
            <select
              value={sort}
              onChange={(event) => setSingle("sort", event.target.value)}
              className="rounded-full border border-sand-300 bg-sand-50 px-4 py-2 text-[12px] normal-case tracking-normal text-ink outline-none transition hover:border-sand-400 focus:border-clay-500"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="mb-8 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={`${chip.key}-${chip.value}`}
              type="button"
              onClick={() => toggleMulti(chip.key, chip.value)}
              className="inline-flex items-center gap-2 rounded-full bg-sand-200 px-3 py-1.5 text-[12px] text-ink-soft transition hover:bg-clay-500 hover:text-sand-50"
            >
              {chip.label}
              <CloseIcon className="h-3 w-3" />
            </button>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="text-[11px] uppercase tracking-widest-xs text-ink-muted underline-offset-4 hover:text-clay-600 hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      <div className="grid gap-10 lg:grid-cols-[240px_1fr] lg:gap-12">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block">
          <div className="sticky top-32">{filterBody}</div>
        </aside>

        <div>{children}</div>
      </div>

      {/* Mobile panel */}
      <div className={`fixed inset-0 z-[65] lg:hidden ${panelOpen ? "" : "pointer-events-none"}`}>
        <div
          onClick={() => setPanelOpen(false)}
          className={`absolute inset-0 bg-espresso/40 transition-opacity duration-400 ${
            panelOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <div
          className={`absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-2xl bg-sand-50 px-6 pb-8 pt-5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            panelOpen ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="mb-6 flex items-center justify-between">
            <p className="font-display text-xl">Filters</p>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              className="rounded-full p-2 hover:bg-sand-200"
              aria-label="Close filters"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          {filterBody}
          <button
            type="button"
            onClick={() => setPanelOpen(false)}
            className="mt-8 w-full rounded-full bg-espresso px-6 py-3.5 text-[11px] uppercase tracking-widest-xs text-sand-100"
          >
            Show {resultCount} results
          </button>
        </div>
      </div>
    </>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-[11px] uppercase tracking-widest-xs text-ink-muted">{title}</p>
      {children}
    </div>
  );
}
