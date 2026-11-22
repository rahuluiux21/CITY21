import { Suspense } from "react";
import { SearchExperience } from "@/components/search-experience";
import { PageShell } from "@/components/page-shell";

async function SearchResults({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  return <SearchExperience initialQuery={q} />;
}

export default function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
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
