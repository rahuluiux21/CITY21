import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { PageShell } from "@/components/page-shell";

export default function TryOnPage() {
  return (
    <PageShell
      eyebrow="Virtual try-on"
      title="See it on you."
      description="A private preview experience for exploring how a CITY21 piece might look on you."
    >
      <EmptyState
        title="Virtual try-on is not available yet."
        description="No AI provider is configured, so we will not request or upload your photograph. When available, try-on will require your explicit consent and provide photo deletion controls."
        action={
          <Link href="/collections" className="text-sm underline underline-offset-4">
            Explore collections
          </Link>
        }
      />
    </PageShell>
  );
}
