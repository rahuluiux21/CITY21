import { CheckoutPreview } from "@/components/checkout-preview";
import { PageShell } from "@/components/page-shell";

export default function CheckoutPage() {
  return (
    <PageShell
      eyebrow="Secure checkout"
      title="Checkout"
      description="Review your order and delivery details."
    >
      <CheckoutPreview />
    </PageShell>
  );
}
