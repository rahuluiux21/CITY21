"use client";

import Link from "next/link";
import { useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { useStore } from "@/components/store-provider";
import { formatPrice, getProduct } from "@/lib/catalog";

export function CheckoutPreview() {
  const { cart, ready } = useStore();
  const [submitted, setSubmitted] = useState(false);
  const items = cart.flatMap((line) => {
    const product = getProduct(line.productSlug);
    return product ? [{ line, product }] : [];
  });
  const subtotal = items.reduce((total, item) => total + item.product.price * item.line.quantity, 0);

  if (!ready) return <p className="text-sm text-secondary" role="status">Loading your preview bag…</p>;
  if (!items.length) {
    return (
      <EmptyState
        title="Your bag is empty."
        description="Add a preview piece before continuing to checkout."
        action={<Link href="/collections" className="text-sm underline underline-offset-4">Explore the preview edit</Link>}
      />
    );
  }

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
      <form
        className="space-y-10"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <section>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">01 / Contact</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Full name" name="name" autoComplete="name" required />
            <Field label="Email" name="email" type="email" autoComplete="email" required />
            <Field label="Mobile number" name="phone" type="tel" autoComplete="tel" pattern="[+0-9 ()-]{8,20}" required />
          </div>
        </section>
        <section className="border-t pt-8" style={{ borderColor: "var(--border)" }}>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">02 / Delivery address</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Address" name="address" autoComplete="address-line1" required />
            <Field label="Apartment / house" name="address2" autoComplete="address-line2" />
            <Field label="Landmark" name="landmark" />
            <Field label="City" name="city" autoComplete="address-level2" required />
            <Field label="State" name="state" autoComplete="address-level1" required />
            <Field label="PIN code" name="postalCode" autoComplete="postal-code" inputMode="numeric" pattern="[0-9]{6}" required />
          </div>
        </section>
        <section className="border-t pt-8" style={{ borderColor: "var(--border)" }}>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">03 / Payment</p>
          <p className="mt-4 border p-4 text-sm leading-6 text-secondary" style={{ borderColor: "var(--border)" }}>
            Online payment is unavailable. No payment provider or server-side order service is configured, so this preview cannot place or charge an order.
          </p>
        </section>
        <button type="submit" className="min-h-12 w-full bg-foreground px-6 text-sm text-white transition-opacity hover:opacity-80 sm:w-auto">
          Validate preview details
        </button>
        {submitted ? (
          <p role="status" className="border-l pl-4 text-sm leading-6" style={{ borderColor: "var(--accent)" }}>
            Your details passed browser validation. This is a local preview only: no order was placed, no data was sent, and no payment was taken.
          </p>
        ) : null}
      </form>

      <aside className="h-fit border p-5 sm:p-7 lg:sticky lg:top-28" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-lg">Preview summary</h2>
        <ul className="mt-5 divide-y" style={{ borderColor: "var(--border)" }}>
          {items.map(({ line, product }) => (
            <li key={`${line.productSlug}-${line.variantId}-${line.size}`} className="flex justify-between gap-4 py-4 text-sm">
              <span>{product.name} <span className="text-secondary">× {line.quantity}</span><span className="block text-xs text-secondary">{line.size}</span></span>
              <span className="shrink-0">{formatPrice(product.price * line.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="flex justify-between border-t pt-4 text-sm font-medium" style={{ borderColor: "var(--border)" }}>
          <span>Subtotal</span><span>{formatPrice(subtotal)}</span>
        </div>
        <p className="mt-4 text-xs leading-5 text-secondary">
          Illustrative values only. Shipping, tax, inventory confirmation, and payment are not available.
        </p>
        <Link href="/bag" className="mt-5 inline-block text-xs underline underline-offset-4">Return to bag</Link>
      </aside>
    </div>
  );
}

function Field({
  label,
  name,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  const id = `checkout-${name}`;
  return (
    <label htmlFor={id} className="block text-xs text-secondary">
      {label}
      <input
        id={id}
        name={name}
        className="mt-2 min-h-11 w-full border-b bg-transparent text-sm text-foreground outline-none focus:border-foreground"
        {...props}
      />
    </label>
  );
}
