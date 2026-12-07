"use client";

import { useMemo, useState } from "react";
import { DirectoryBusinessCard } from "@/components/DirectoryBusinessCard";
import type { DirectoryBusiness } from "@/data/directory";

interface DiscoveryBrowserProps {
  businesses: DirectoryBusiness[];
}

/**
 * Interactive discovery browser with search and category filtering for all directory listings.
 */
export function DiscoveryBrowser({ businesses }: DiscoveryBrowserProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(businesses.map((item) => item.category))),
    ],
    [businesses],
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return businesses.filter((business) => {
      const matchesCategory =
        selectedCategory === "All" || business.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;

      const haystack = [
        business.name,
        business.category,
        business.tagline,
        business.description,
        business.serviceArea,
        ...business.services,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalized);
    });
  }, [businesses, query, selectedCategory]);

  return (
    <div>
      {/* Search & Category Filter Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-surface/85 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="w-full sm:max-w-sm">
          <label htmlFor="discovery-search" className="sr-only">
            Search businesses and services
          </label>
          <input
            id="discovery-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search businesses, services, or area..."
            className="w-full rounded-xl border border-border bg-background/85 px-4 py-2.5 text-sm text-white placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  active
                    ? "bg-accent text-[#030b24]"
                    : "border border-border bg-background/70 text-muted hover:border-accent/60 hover:text-white"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-6 font-mono text-xs text-muted">
        Showing{" "}
        <span className="font-semibold text-white">{filtered.length}</span> of{" "}
        {businesses.length}{" "}
        {businesses.length === 1 ? "listing" : "listings"}
      </p>

      {/* Listings Grid */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-border bg-surface/85 p-10 text-center">
          <p className="text-base font-semibold text-white">
            No matching businesses found
          </p>
          <p className="mt-2 text-sm text-muted">
            Try clearing your search or selecting a different category.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((business) => (
            <DirectoryBusinessCard key={business.slug} business={business} />
          ))}
        </div>
      )}
    </div>
  );
}
