import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { PageShell } from "@/components/page-shell";

export default function AccountPage() {
  return (
    <PageShell
      eyebrow="Your CITY21"
      title="Explorer account"
      description="Your orders, saved pieces, and rewards will live here."
    >
      <EmptyState
        title="Accounts are not available yet."
        description="Secure customer authentication is not configured. This preview will not create a fake sign-in or expose account data."
        action={<Link href="/collections" className="text-sm underline underline-offset-4">Browse as a guest</Link>}
      />
      <section className="mt-8 border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-lg">Guest shopping is available</h2>
        <p className="mt-2 text-sm leading-6 text-secondary">
          Your preview bag and wishlist are stored on this device only. Orders, saved addresses, profile editing, and account sync require a configured sign-in and database service.
        </p>
        <div className="mt-5 flex flex-wrap gap-5 text-sm">
          <Link href="/account/profile" className="underline underline-offset-4">Profile</Link>
          <Link href="/account/orders" className="underline underline-offset-4">Orders</Link>
          <Link href="/account/addresses" className="underline underline-offset-4">Addresses</Link>
          <Link href="/account/settings" className="underline underline-offset-4">Settings</Link>
          <Link href="/bag" className="underline underline-offset-4">Preview bag</Link>
          <Link href="/wishlist" className="underline underline-offset-4">Preview wishlist</Link>
          <Link href="/faq" className="underline underline-offset-4">Frequently asked</Link>
        </div>
      </section>
    </PageShell>
  );
}
