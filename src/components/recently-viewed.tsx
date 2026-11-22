"use client";

import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store-provider";
import { getProduct } from "@/lib/catalog";

export function RecentlyViewed({ currentSlug }: { currentSlug: string }) {
  const { recentlyViewed, ready } = useStore();
  const recent = recentlyViewed
    .filter((slug) => slug !== currentSlug)
    .map(getProduct)
    .filter((product) => product !== undefined)
    .slice(0, 4);

  if (!ready || !recent.length) return null;

  return (
    <section className="mt-20 border-t pt-12 sm:mt-28 sm:pt-16" style={{ borderColor: "var(--border)" }}>
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">Your browsing</p>
      <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">Recently viewed.</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
        {recent.map((product) => <ProductCard key={product.slug} product={product} />)}
      </div>
    </section>
  );
}
