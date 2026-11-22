import { PageShell } from "@/components/page-shell";

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="We're here to help"
      title="Contact"
      description="Our customer support channel is not configured in this preview."
    >
      <div className="max-w-2xl border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <h2 className="text-xl">Support details are not published</h2>
        <p className="mt-4 text-sm leading-7 text-secondary">
          No verified support email address, contact destination, or ticketing service is configured. We have not added a form that could silently discard your message.
        </p>
      </div>
    </PageShell>
  );
}
