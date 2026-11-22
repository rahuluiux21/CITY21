"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/store-provider";
import { EmptyState } from "@/components/empty-state";
import { formatPrice, getStock, getProduct } from "@/lib/catalog";

export function WishlistContent() {
  const { wishlist, toggleWishlist, addToBag } = useStore();
  const [message, setMessage] = useState("");
  const saved = wishlist.map(getProduct).filter((product) => product !== undefined);

  if (!saved.length) {
    return (
      <EmptyState
        title="Nothing saved just yet."
        description="Save a piece from the preview edit and it will be kept here on this device."
        action={<Link href="/collections" className="text-sm underline underline-offset-4">Explore the preview edit</Link>}
      />
    );
  }

  return (
    <>
      <p className="mb-6 text-xs leading-5 text-secondary">
        Preview wishlist is stored on this device only. Sign-in and account sync are not configured.
      </p>
      {message ? <p role="status" className="mb-5 text-sm">{message}</p> : null}
      <div className="grid gap-6 sm:grid-cols-2">
        {saved.map((product) => {
          const variant = product.variants.find((item) =>
            Object.keys(item.stockBySize).some((itemSize) => getStock(product, item.id, itemSize) > 0),
          );
          if (!variant) return null;
          const size = Object.keys(variant.stockBySize).find((item) => getStock(product, variant.id, item) > 0) ?? "";
          return (
            <article key={product.slug} className="grid grid-cols-[96px_1fr] gap-4 border-b pb-5 sm:grid-cols-[120px_1fr]" style={{ borderColor: "var(--border)" }}>
              <Link href={`/products/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-[#e6e2da]">
                <Image src={product.images[0]} alt={product.name} fill sizes="120px" className="object-cover" />
              </Link>
              <div className="flex flex-col items-start">
                <Link href={`/products/${product.slug}`} className="text-sm hover:underline underline-offset-4">{product.name}</Link>
                <p className="mt-1 text-xs text-secondary">{product.category}</p>
                <p className="mt-3 text-sm">{formatPrice(product.price)}</p>
                <div className="mt-auto flex flex-wrap gap-4 pt-4 text-xs">
                  <button
                    type="button"
                    className="underline underline-offset-4"
                    onClick={() => {
                      const result = addToBag({ productSlug: product.slug, variantId: variant.id, size, quantity: 1 });
                      setMessage(result.message);
                    }}
                  >
                    {size ? "Move to bag" : "Unavailable"}
                  </button>
                  <button type="button" className="text-secondary underline underline-offset-4" onClick={() => toggleWishlist(product.slug)}>
                    Remove
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
