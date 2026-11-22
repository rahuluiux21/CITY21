import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";

const accountSections = {
  login: {
    title: "Sign in",
    description: "Secure customer authentication is not configured. No credentials are requested or stored by this preview.",
  },
  register: {
    title: "Create an account",
    description: "Account registration is unavailable until a verified authentication provider and customer database are connected.",
  },
  "forgot-password": {
    title: "Reset password",
    description: "Password recovery is unavailable because customer authentication is not configured.",
  },
  "reset-password": {
    title: "Choose a new password",
    description: "A verified password-reset link and authentication provider are required before passwords can be changed.",
  },
  profile: {
    title: "My profile",
    description: "Profile information is available only after secure sign-in is connected.",
  },
  orders: {
    title: "My orders",
    description: "No customer orders are stored. Preview checkout does not create orders or payment records.",
  },
  addresses: {
    title: "Address book",
    description: "Saved addresses require secure customer sign-in and a connected database.",
  },
  settings: {
    title: "Account settings",
    description: "Account preferences are unavailable until customer authentication is configured.",
  },
} as const;

type AccountSection = keyof typeof accountSections;

function isAccountSection(value: string): value is AccountSection {
  return Object.hasOwn(accountSections, value);
}

export function generateStaticParams() {
  return Object.keys(accountSections).map((section) => ({ section }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const content = isAccountSection(section) ? accountSections[section] : undefined;
  return { title: content ? `${content.title} | 21 EDITION` : "Account | 21 EDITION" };
}

export default async function AccountSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!isAccountSection(section)) notFound();
  const content = accountSections[section];

  return (
    <PageShell eyebrow="Your CITY21" title={content.title} description={content.description}>
      <div className="max-w-2xl border p-6 sm:p-8" style={{ borderColor: "var(--border)" }}>
        <p className="text-sm leading-7 text-secondary">
          This route is intentionally gated rather than backed by simulated identity or customer data. Guest bag and wishlist features remain available on this device.
        </p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm">
          <Link href="/account" className="underline underline-offset-4">Account overview</Link>
          <Link href="/bag" className="underline underline-offset-4">Guest bag</Link>
          <Link href="/wishlist" className="underline underline-offset-4">Guest wishlist</Link>
        </div>
      </div>
    </PageShell>
  );
}
