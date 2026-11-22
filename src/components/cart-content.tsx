"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { useStore, type CartLine } from "@/components/store-provider";
import { formatPrice, getProduct, getStock } from "@/lib/catalog";

export function CartContent() {
  const { cart, wishlist, updateQuantity, removeFromBag, toggleWishlist } = useStore();
  const [promoMessage, setPromoMessage] = useState("");
  const items = cart.flatMap((line) => {
    const product = getProduct(line.productSlug);
    const variant = product?.variants.find((item) => item.id === line.variantId);
    return product && variant ? [{ line, product, variant }] : [];
  });
  const subtotal = items.reduce((total, item) => total + item.product.price * item.line.quantity, 0);

  if (!items.length) {
    return (
      <EmptyState
        title="Your bag is empty."
        description="Explore the local preview selection and add a size to see how the bag works."
        action={<Link href="/collections" className="text-sm underline underline-offset-4">Continue exploring</Link>}
      />
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
      <section aria-label="Bag items">
        <p className="mb-6 text-xs leading-5 text-secondary">
          This preview bag is saved on this device. Prices and sample stock are illustrative; nothing is reserved or purchased.
        </p>
        <ul className="divide-y" style={{ borderColor: "var(--border)" }}>
          {items.map(({ line, product, variant }) => (
            <CartItem
              key={`${line.productSlug}-${line.variantId}-${line.size}`}
              line={line}
              product={product}
              variantLabel={variant.label}
              onQuantity={updateQuantity}
              onRemove={removeFromBag}
              onSave={() => {
                if (!wishlist.includes(product.slug)) toggleWishlist(product.slug);
                removeFromBag(line);
              }}
            />
          ))}
        </ul>
        <Link href="/collections" className="mt-6 inline-block text-sm underline underline-offset-4">Continue shopping</Link>
      </section>

      <aside className="h-fit border p-5 sm:p-7 lg:sticky lg:top-28" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-lg">Order summary</h2>
        <div className="mt-6 flex justify-between border-b pb-4 text-sm" style={{ borderColor: "var(--border)" }}>
          <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between border-b py-4 text-sm" style={{ borderColor: "var(--border)" }}>
          <span>Delivery</span><span className="text-secondary">Not calculated</span>
        </div>
        <div className="flex justify-between py-4 text-sm font-medium">
          <span>Preview total</span><span>{formatPrice(subtotal)}</span>
        </div>
        <p className="text-xs leading-5 text-secondary">Shipping and taxes are not included. No payment or order is processed.</p>
        <form
          className="mt-6 border-t pt-5"
          style={{ borderColor: "var(--border)" }}
          onSubmit={(event) => {
            event.preventDefault();
            setPromoMessage("Promo codes are not configured in this preview.");
          }}
        >
          <label htmlFor="promo-code" className="text-xs font-medium uppercase tracking-[0.12em]">Promo code</label>
          <div className="mt-3 flex gap-2">
            <input id="promo-code" disabled placeholder="Unavailable in preview" className="min-w-0 flex-1 border-b bg-transparent text-sm outline-none disabled:opacity-60" />
            <button type="submit" className="text-xs font-medium uppercase tracking-[0.12em]">Apply</button>
          </div>
          {promoMessage ? <p role="status" className="mt-3 text-xs text-secondary">{promoMessage}</p> : null}
        </form>
        <Link href="/checkout" className="mt-6 flex min-h-12 items-center justify-center bg-foreground px-6 text-sm text-white transition-opacity hover:opacity-80">
          Continue to preview checkout
        </Link>
      </aside>
    </div>
  );
}

function CartItem({
  line,
  product,
  variantLabel,
  onQuantity,
  onRemove,
  onSave,
}: {
  line: CartLine;
  product: NonNullable<ReturnType<typeof getProduct>>;
  variantLabel: string;
  onQuantity: (line: CartLine, quantity: number) => void;
  onRemove: (line: CartLine) => void;
  onSave: () => void;
}) {
  const stock = getStock(product, line.variantId, line.size);
  return (
    <li className="grid grid-cols-[96px_1fr] gap-4 py-5 sm:grid-cols-[120px_1fr] sm:gap-6">
      <Link href={`/products/${product.slug}`} className="relative aspect-[4/5] overflow-hidden bg-[#e6e2da]">
        <Image src={product.images[0]} alt={product.name} fill sizes="120px" className="object-cover" />
      </Link>
      <div className="flex min-w-0 flex-col items-start">
        <div className="flex w-full justify-between gap-3">
          <div>
            <Link href={`/products/${product.slug}`} className="text-sm hover:underline underline-offset-4">{product.name}</Link>
            <p className="mt-1 text-xs text-secondary">{variantLabel} · {line.size}</p>
          </div>
          <p className="shrink-0 text-sm">{formatPrice(product.price * line.quantity)}</p>
        </div>
        <p className="mt-3 text-xs text-secondary">{formatPrice(product.price)} each</p>
        <div className="mt-auto flex w-full flex-wrap items-center justify-between gap-3 pt-4">
          <label className="flex items-center gap-2 text-xs text-secondary">
            Quantity
            <select
              value={line.quantity}
              onChange={(event) => onQuantity(line, Number(event.target.value))}
              className="min-h-9 border-b bg-transparent text-sm text-foreground outline-none"
              aria-label={`Quantity for ${product.name}`}
            >
              {Array.from({ length: Math.max(line.quantity, stock) }, (_, index) => index + 1)
                .filter((quantity) => quantity <= stock)
                .map((quantity) => <option key={quantity} value={quantity}>{quantity}</option>)}
            </select>
          </label>
          <div className="flex gap-4 text-xs">
            <button type="button" className="underline underline-offset-4" onClick={onSave}>Save for later</button>
            <button type="button" className="text-secondary underline underline-offset-4" onClick={() => onRemove(line)}>Remove</button>
          </div>
        </div>
      </div>
    </li>
  );
}
