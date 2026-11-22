import { Container } from "@/components/container";
import { BrandLogo } from "@/components/brand-logo";
import Link from "next/link";

const footerGroups = [
  {
    title: "Shop",
    links: [
      { label: "Men", href: "/collections/men" },
      { label: "Women", href: "/collections/women" },
      { label: "New Drop", href: "/#current-drop" },
      { label: "Collections", href: "/collections" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Our story", href: "/#philosophy" },
      { label: "Journal", href: "/journal" },
      { label: "Virtual try-on", href: "/try-on" },
    ],
  },
  {
    title: "Your CITY21",
    links: [
      { label: "Search", href: "/search" },
      { label: "Wishlist", href: "/wishlist" },
      { label: "Shopping bag", href: "/bag" },
      { label: "Account", href: "/account" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Frequently asked", href: "/faq" },
      { label: "Shipping & returns", href: "/shipping-returns" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t" style={{ borderColor: "var(--border)" }}>
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            <BrandLogo />
            <p className="mt-4 max-w-56 text-xs uppercase leading-5 tracking-[0.12em] text-secondary">
              A New Perspective on Style
            </p>
          </div>
          {footerGroups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="text-xs font-medium uppercase tracking-[0.15em] text-secondary">{group.title}</h2>
              <ul className="mt-4 flex flex-col items-start gap-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm transition-opacity hover:opacity-60">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t pt-5 text-xs text-secondary sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--border)" }}>
          <p>&copy; CITY21</p>
          <p>Instagram &amp; Pinterest — coming soon</p>
        </div>
      </Container>
    </footer>
  );
}
