import { CartContent } from "@/components/cart-content";
import { PageShell } from "@/components/page-shell";

export default function BagPage() {
  return (
    <PageShell
      eyebrow="Your selection"
      title="The bag"
      description="Your chosen Artifacts will be gathered here."
    >
      <CartContent />
    </PageShell>
  );
}
