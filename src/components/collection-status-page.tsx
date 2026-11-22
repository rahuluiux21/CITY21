import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const sections = {
  current: {
    eyebrow: "The current chapter",
    title: "Current drop",
    description: "There is no published collection connected to this preview.",
    note: "The sample products are local development data, not an active 21-design drop. No countdown or launch date is shown because a collection schedule has not been configured.",
  },
  upcoming: {
    eyebrow: "A new perspective",
    title: "Upcoming drop",
    description: "The next collection has not been announced.",
    note: "Collection dates and countdowns must come from a published schedule. This preview does not invent a launch date.",
  },
  archive: {
    eyebrow: "Previous chapters",
    title: "Collection archive",
    description: "There are no archived collections available in this preview.",
    note: "Archived designs will remain visible when collection history is connected to the catalog.",
  },
  "last-chance": {
    eyebrow: "The final edit",
    title: "Last chance",
    description: "There are no published Last Chance designs.",
    note: "Retired products are not automatically moved into this section. Availability must be confirmed by the catalog team.",
  },
} as const;

type CollectionStatus = keyof typeof sections;

export function CollectionStatusPage({ status }: { status: CollectionStatus }) {
  const section = sections[status];
  return (
    <PageShell eyebrow={section.eyebrow} title={section.title} description={section.description}>
      <div className="border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <p className="max-w-2xl text-sm leading-7 text-secondary">{section.note}</p>
        <div className="mt-7 flex flex-wrap gap-5 text-sm">
          <Link href="/collections" className="underline underline-offset-4">Browse preview collections</Link>
          <Link href="/collections/upcoming" className="underline underline-offset-4">Upcoming drop</Link>
          <Link href="/collections/archive" className="underline underline-offset-4">Archive</Link>
          <Link href="/collections/last-chance" className="underline underline-offset-4">Last chance</Link>
        </div>
      </div>
    </PageShell>
  );
}
