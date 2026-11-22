import { PageShell } from "@/components/page-shell";

export default function ShippingReturnsPage() {
  return (
    <PageShell
      eyebrow="Before you order"
      title="Shipping & returns"
      description="Delivery and returns terms have not been configured for this preview."
    >
      <div className="max-w-2xl border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm leading-7 text-secondary">
          No shipping provider, delivery rates, return window, or returns process is connected. We will not invent delivery promises or present unapproved policy as final. This preview checkout cannot place an order.
        </p>
      </div>
    </PageShell>
  );
}
