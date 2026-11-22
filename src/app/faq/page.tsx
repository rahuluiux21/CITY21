import Link from "next/link";
import { PageShell } from "@/components/page-shell";

const questions = [
  ["What is the 21-day collection idea?", "21 EDITION is designed around focused collections and a considered selection of designs. No live collection dates are configured in this preview."],
  ["Can I buy the sample products?", "No. Product descriptions, prices, and stock on this site are illustrative local preview data. Checkout does not place an order or take payment."],
  ["Can I save products?", "Yes. Guest bag and wishlist selections are stored locally on this device. They are not synced to an account."],
  ["How do I sign in or manage an order?", "Customer authentication and order management are not connected. No customer accounts or orders are created by this preview."],
  ["Where can I find delivery and returns information?", "Approved delivery and returns terms are not published yet. See the current status on the shipping page."],
];

export default function FAQPage() {
  return (
    <PageShell eyebrow="A few useful answers" title="Frequently asked" description="What is currently available in the 21 EDITION preview.">
      <div className="max-w-3xl border-t" style={{ borderColor: "var(--border)" }}>
        {questions.map(([question, answer]) => (
          <details key={question} className="border-b py-5" style={{ borderColor: "var(--border)" }}>
            <summary className="cursor-pointer text-base">{question}</summary>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary">{answer}</p>
          </details>
        ))}
        <p className="mt-6 text-sm text-secondary">
          Still need help? <Link href="/contact" className="underline underline-offset-4">Support contact status</Link>
        </p>
      </div>
    </PageShell>
  );
}
