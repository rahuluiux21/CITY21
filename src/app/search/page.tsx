import { Suspense } from "react";
import { SearchExperience } from "@/components/search-experience";
import type { Audience } from "@/lib/catalog";
import { PageShell } from "@/components/page-shell";

async function SearchResults({ searchParams }: { searchParams: Promise<{ q?: string; audience?: string }> }) {
  const { q = "", audience } = await searchParams;
  const initialAudience: Audience | "all" =
    audience === "men" || audience === "women" ? audience : "all";
  return <SearchExperience initialQuery={q} initialAudience={initialAudience} />;
}

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string; audience?: string }> }) {
  return (
    <PageShell
      eyebrow="Find your next Artifact"
      title="Search"
      description="Search the local preview selection by name, category, audience, or detail."
    >
      <Suspense fallback={<p role="status" className="text-sm text-secondary">Loading preview search…</p>}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </PageShell>
  );
}
