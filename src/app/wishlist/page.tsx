import { WishlistContent } from "@/components/wishlist-content";
import { PageShell } from "@/components/page-shell";

export default function WishlistPage() {
  return (
    <PageShell
      eyebrow="Keep what catches your eye"
      title="Wishlist"
      description="A place for Artifacts you would like to come back to."
    >
      <WishlistContent />
    </PageShell>
  );
}
