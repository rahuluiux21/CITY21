"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, MoveUpRight } from "lucide-react";
import { useStore } from "@/components/store-provider";
import { formatPrice, type Audience, type CatalogProduct } from "@/lib/catalog";

const editionSize = 21;

export function ProductExhibition({
  products,
  audience,
}: {
  products: CatalogProduct[];
  audience: Audience;
}) {
  const totalPieces = Math.max(editionSize, products.length);

  return (
    <section
      id="pieces"
      className={`product-exhibition product-exhibition--${audience}`}
      aria-labelledby="product-exhibition-heading"
    >
      <div className="product-exhibition-heading">
        <div>
          <p className="product-exhibition-kicker">{audience === "women" ? "THE WOMEN'S EDITION" : "THE MEN'S EDITION"}</p>
          <h2 id="product-exhibition-heading">A considered selection.</h2>
        </div>
      </div>

      <div className="product-exhibition-grid">
        {products.map((product, index) => (
          <SculptureProduct
            key={product.slug}
            product={product}
            index={index}
            total={totalPieces}
          />
        ))}
        {Array.from({ length: totalPieces - products.length }, (_, index) => (
          <PlaceholderPiece
            key={`placeholder-${index}`}
            index={products.length + index}
            total={totalPieces}
            audience={audience}
          />
        ))}
      </div>
    </section>
  );
}

function PlaceholderPiece({
  index,
  total,
  audience,
}: {
  index: number;
  total: number;
  audience: Audience;
}) {
  const pieceNumber = String(index + 1).padStart(2, "0");
  const audienceLabel = audience === "women" ? "WOMEN'S EDITION" : "MEN'S EDITION";

  return (
    <article
      className="product-sculpture product-sculpture--placeholder"
      aria-label={`Placeholder piece ${pieceNumber} of ${total}; product information is pending`}
    >
      <div className="sculpture-scene sculpture-placeholder-scene" aria-hidden="true">
        <span className="sculpture-placeholder-mark">21</span>
        <span className="sculpture-placeholder-note">Product details pending</span>
      </div>
      <div className="sculpture-caption">
        <div>
          <p className="sculpture-number">{pieceNumber} / {String(total).padStart(2, "0")}</p>
          <h3>Placeholder piece</h3>
          <p className="sculpture-category">{audienceLabel}</p>
        </div>
        <span className="sculpture-placeholder-label">PLACEHOLDER</span>
      </div>
    </article>
  );
}

function SculptureProduct({
  product,
  index,
  total,
}: {
  product: CatalogProduct;
  index: number;
  total: number;
}) {
  const { isWishlisted, toggleWishlist } = useStore();
  const saved = isWishlisted(product.slug);

  return (
    <article className="product-sculpture">
      <div className="sculpture-scene">
        <span className="sculpture-light" aria-hidden="true" />
        <Link
          href={`/products/${product.slug}`}
          className="sculpture-image-link"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 700px) 76vw, (max-width: 1100px) 42vw, 34vw"
            priority={index < 2}
            className="sculpture-image"
          />
        </Link>
        <div className="sculpture-plinth" aria-hidden="true" />
        <button
          type="button"
          className="sculpture-wishlist"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.slug)}
        >
          <Heart size={17} strokeWidth={1.5} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <div className="sculpture-caption">
        <div>
          <p className="sculpture-number">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>
          <h3>{product.name}</h3>
          <p className="sculpture-category">{product.category}</p>
        </div>
        <div className="sculpture-details">
          <span>{formatPrice(product.price)}</span>
          <Link href={`/products/${product.slug}`} aria-label={`View piece ${product.name}`}>
            View piece <MoveUpRight size={14} />
          </Link>
        </div>
      </div>
    </article>
  );
}
