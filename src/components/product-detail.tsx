"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Minus, Plus, ZoomIn, ZoomOut } from "lucide-react";
import { PrimaryButton, SecondaryButton } from "@/components/buttons";
import { useStore } from "@/components/store-provider";
import { formatPrice, getStock, type CatalogProduct } from "@/lib/catalog";

export function ProductDetail({ product }: { product: CatalogProduct }) {
  const router = useRouter();
  const { addToBag, isWishlisted, toggleWishlist, recordViewed } = useStore();
  const [variantId, setVariantId] = useState(product.variants[0]?.id ?? "");
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  useEffect(() => recordViewed(product.slug), [product.slug, recordViewed]);

  const variant = product.variants.find((item) => item.id === variantId) ?? product.variants[0];
  if (!variant) return <p role="status">This preview piece has no available variants.</p>;
  const gallery = variant.images?.length ? variant.images : product.images;
  const stock = size ? getStock(product, variantId, size) : 0;
  const saved = isWishlisted(product.slug);

  function chooseVariant(nextId: string) {
    setVariantId(nextId);
    setSize("");
    setActiveImage(0);
    setZoomed(false);
    setQuantity(1);
    setFeedback("");
  }

  function addProduct(goToCheckout = false) {
    if (!size) {
      setFeedback("Choose a size before adding this piece to your bag.");
      return;
    }
    if (quantity > stock) {
      setFeedback(`Only ${stock} available in this preview.`);
      return;
    }
    const result = addToBag({ productSlug: product.slug, variantId, size, quantity });
    setFeedback(result.message);
    if (result.ok && goToCheckout) router.push("/checkout");
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
      <div>
        <div className="relative aspect-[4/5] overflow-hidden bg-[#e6e2da]">
          <Image
            src={gallery[activeImage] ?? product.images[0]}
            alt={`${product.name}, view ${activeImage + 1}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 58vw"
            className={`object-cover transition-transform duration-300 ${zoomed ? "scale-125" : ""}`}
          />
          <button type="button" aria-label={zoomed ? "Zoom out" : "Zoom image"} onClick={() => setZoomed((value) => !value)} className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full bg-background/90">
            {zoomed ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
        </div>
        {gallery.length > 1 ? (
          <div className="mt-3 grid grid-cols-4 gap-3">
            {gallery.map((image, index) => (
              <button
                type="button"
                key={`${image}-${index}`}
                className={`relative aspect-[4/5] overflow-hidden bg-[#e6e2da] ${index === activeImage ? "ring-1 ring-foreground" : ""}`}
                aria-label={`View product image ${index + 1}`}
                aria-pressed={index === activeImage}
                onClick={() => { setActiveImage(index); setZoomed(false); }}
              >
                <Image src={image} alt="" fill sizes="20vw" className="object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <section className="lg:sticky lg:top-28 lg:self-start">
        <nav aria-label="Breadcrumb" className="mb-8 text-xs text-secondary">
          <Link href="/collections" className="hover:underline">Collections</Link>
          <span className="px-2">/</span>
          <Link href={`/collections/${product.audience}`} className="hover:underline capitalize">{product.audience}</Link>
          <span className="px-2">/</span>
          <span>{product.category}</span>
        </nav>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">Preview selection</p>
        <h1 className="mt-3 font-heading text-4xl leading-tight tracking-[-0.05em] sm:text-5xl">{product.name}</h1>
        <p className="mt-4 text-lg">{formatPrice(product.price)}</p>
        <p className="mt-6 max-w-xl text-sm leading-7 text-secondary">{product.description}</p>

        <fieldset className="mt-8">
          <legend className="text-xs font-medium uppercase tracking-[0.14em]">
            Colour <span className="text-secondary">/ {variant.label}</span>
          </legend>
          <div className="mt-3 flex gap-3">
            {product.variants.map((item) => (
              <button
                type="button"
                key={item.id}
                className={`grid size-9 place-items-center rounded-full border ${item.id === variantId ? "border-foreground" : "border-transparent"}`}
                aria-label={`Select ${item.label}`}
                aria-pressed={item.id === variantId}
                onClick={() => chooseVariant(item.id)}
              >
                <span className="size-7 rounded-full border border-black/10" style={{ backgroundColor: item.swatch }} />
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-8">
          <div className="flex items-center justify-between">
            <legend className="text-xs font-medium uppercase tracking-[0.14em]">Size</legend>
            <button type="button" className="text-xs underline underline-offset-4" onClick={() => setShowSizeGuide((open) => !open)}>
              {showSizeGuide ? "Close size guide" : "Size guide"}
            </button>
          </div>
          <div className="mt-3 grid grid-cols-5 gap-2">
            {Object.keys(variant.stockBySize).map((itemSize) => {
              const available = getStock(product, variantId, itemSize) > 0;
              return (
                <button
                  type="button"
                  key={itemSize}
                  disabled={!available}
                  aria-pressed={size === itemSize}
                  onClick={() => {
                    setSize(itemSize);
                    setQuantity(1);
                    setFeedback("");
                  }}
                  className={`min-h-11 border text-sm disabled:cursor-not-allowed disabled:opacity-35 ${size === itemSize ? "border-foreground bg-foreground text-white" : "border-[var(--border)]"}`}
                >
                  {itemSize}
                </button>
              );
            })}
          </div>
          {showSizeGuide ? (
            <p className="mt-4 border-l pl-4 text-sm leading-6 text-secondary" style={{ borderColor: "var(--border)" }}>
              {product.category === "Accessories"
                ? "This piece is one size. Approximate dimensions are noted in the fit details."
                : "This preview uses standard international sizing. Check the fit notes below for guidance; sample inventory is illustrative."}
            </p>
          ) : null}
        </fieldset>

        <div className="mt-8 flex items-center justify-between border-y py-4" style={{ borderColor: "var(--border)" }}>
          <span className="text-xs font-medium uppercase tracking-[0.14em]">Quantity</span>
          <div className="flex items-center gap-5">
            <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
              <Minus size={16} />
            </button>
            <span aria-live="polite" className="min-w-4 text-center text-sm">{quantity}</span>
            <button type="button" aria-label="Increase quantity" disabled={!size || quantity >= stock} onClick={() => setQuantity((value) => Math.min(stock, value + 1))}>
              <Plus size={16} />
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-secondary" role="status">
          {size ? (stock > 0 ? `${stock} available in this preview` : "This size is unavailable") : "Select a size to check availability"}
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto]">
          <PrimaryButton type="button" onClick={() => addProduct()}>Add to bag</PrimaryButton>
          <SecondaryButton type="button" className="gap-2" aria-pressed={saved} onClick={() => toggleWishlist(product.slug)}>
            <Heart size={16} fill={saved ? "currentColor" : "none"} /> {saved ? "Saved" : "Wishlist"}
          </SecondaryButton>
        </div>
        <button type="button" className="mt-3 min-h-12 w-full border border-foreground px-6 text-sm transition-colors hover:bg-foreground hover:text-white" onClick={() => addProduct(true)}>
          Buy now
        </button>
        {feedback ? <p className="mt-4 text-sm" role="status">{feedback}</p> : null}
        <p className="mt-5 text-xs leading-5 text-secondary">
          Preview store only. Prices and stock are illustrative; orders and payments are not processed.
        </p>

        <div className="mt-8 border-t" style={{ borderColor: "var(--border)" }}>
          {[
            ["Details", product.description],
            ["Fabric", product.fabric],
            ["Fit", product.fit],
            ["Care", product.care],
            ["Delivery & returns", "Shipping and returns are not available in this local preview."],
          ].map(([label, value]) => (
            <details key={label} className="border-b py-4" style={{ borderColor: "var(--border)" }}>
              <summary className="cursor-pointer text-xs font-medium uppercase tracking-[0.14em]">{label}</summary>
              <p className="mt-3 text-sm leading-6 text-secondary">{value}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
