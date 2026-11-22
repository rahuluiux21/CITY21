"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { CatalogProduct } from "@/lib/catalog";

export function CategoryListing({ products }: { products: CatalogProduct[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const shown = useMemo(() => {
    const filtered = products.filter((product) =>
      `${product.name} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase()),
    );
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [products, query, sort]);

  return (
    <>
      <div className="mt-10 flex flex-wrap items-end gap-4 border-y py-5" style={{ borderColor: "var(--border)" }}>
        <label className="flex flex-col gap-2 text-xs text-secondary">
          Search this edit
          <input value={query} onChange={(event) => setQuery(event.target.value)} className="min-h-10 border-b bg-transparent text-sm text-foreground outline-none" placeholder="Product name" />
        </label>
        <label className="flex flex-col gap-2 text-xs text-secondary">
          Sort by
          <select value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-10 border-b bg-transparent text-sm text-foreground outline-none">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
        <p className="ml-auto text-sm text-secondary" aria-live="polite">{shown.length} pieces</p>
      </div>
      {shown.length ? (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-6">
          {shown.map((product) => <ProductCard key={product.slug} product={product} />)}
        </div>
      ) : (
        <div className="mt-10 border py-16 text-center" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-xl">No pieces found</h2>
          <p className="mt-2 text-sm text-secondary">Try another search in this preview edit.</p>
        </div>
      )}
    </>
  );
}
