import { PageShell } from "@/components/page-shell";

export default function AdminPage() {
  return (
    <PageShell
      eyebrow="CITY21 operations"
      title="Admin"
      description="The private product and drop management workspace."
    >
      <p className="max-w-xl border p-6 text-sm leading-6 text-secondary" style={{ borderColor: "var(--border)" }}>
        Admin access is disabled until Supabase authentication and role-based authorization are configured. No management actions or customer data are exposed on this page.
      </p>
    </PageShell>
  );
}
