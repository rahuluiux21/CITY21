"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { formatPrice, type CatalogProduct } from "@/lib/catalog";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.slug);

  return (
    <article className="group min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e6e2da]">
        <Link href={`/products/${product.slug}`} aria-label={`View ${product.name}`} className="absolute inset-0">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-all duration-700 group-hover:scale-[1.025] group-hover:opacity-0"
          />
          {product.images[1] ? (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-all duration-700 group-hover:scale-[1.025] group-hover:opacity-100"
            />
          ) : null}
        </Link>
        <button
          type="button"
          className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-background/90 transition-colors hover:bg-white"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.slug)}
        >
          <Heart size={18} strokeWidth={1.5} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="flex items-start justify-between gap-3 pt-4">
        <div>
          <Link href={`/products/${product.slug}`} className="text-sm underline-offset-4 hover:underline">
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-secondary">{product.category}</p>
        </div>
        <span className="shrink-0 text-sm">{formatPrice(product.price)}</span>
      </div>
    </article>
  );
}
