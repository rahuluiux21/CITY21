import { PageShell } from "@/components/page-shell";

export default function TermsPage() {
  return (
    <PageShell
      eyebrow="Policy draft · business review required"
      title="Terms"
      description="Terms of sale and service have not been approved or published."
    >
      <div className="max-w-2xl border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm leading-7 text-secondary">
          This page is a review marker, not binding terms or legal advice. Before launch, approve terms covering product listings, pricing, payment, fulfilment, cancellations, returns, and applicable law with qualified counsel.
        </p>
      </div>
    </PageShell>
  );
}
