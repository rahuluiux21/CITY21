import { PageShell } from "@/components/page-shell";

export default function PrivacyPage() {
  return (
    <PageShell
      eyebrow="Policy draft · business review required"
      title="Privacy"
      description="A final privacy notice has not been approved or published."
    >
      <div className="max-w-2xl border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm leading-7 text-secondary">
          This page is a review marker, not a complete privacy policy or legal advice. Before launch, document the actual data collected, processors, retention and deletion practices, user rights, and contact channel with qualified counsel.
        </p>
      </div>
    </PageShell>
  );
}
