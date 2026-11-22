import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/catalog";

const audiences = [
  {
    name: "Men",
    href: "/collections/men",
    image: "photo-1515886657613-9f3515b0c78f",
  },
  {
    name: "Women",
    href: "/collections/women",
    image: "photo-1539109136881-3be0616acf4b",
  },
];

export default function CollectionsPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Container className="py-16 sm:py-24">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">The CITY21 edit</p>
          <h1 className="max-w-4xl font-heading text-6xl leading-[0.9] tracking-[-0.07em] sm:text-8xl">
            Collections,
            <br /> considered.
          </h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-secondary">
            Two perspectives, one considered edit. Choose where you would like to begin.
          </p>
          <nav aria-label="Collection chapters" className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs uppercase tracking-[0.12em]">
            <Link href="/collections/current" className="underline underline-offset-4">Current drop</Link>
            <Link href="/collections/upcoming" className="underline underline-offset-4">Upcoming</Link>
            <Link href="/collections/archive" className="underline underline-offset-4">Archive</Link>
            <Link href="/collections/last-chance" className="underline underline-offset-4">Last chance</Link>
          </nav>
          <div className="mt-14 grid gap-5 sm:grid-cols-2">
            {audiences.map((audience) => (
              <Link key={audience.name} href={audience.href} className="group relative aspect-[4/5] overflow-hidden bg-[#d8d5cf]">
                <Image
                  src={`https://images.unsplash.com/${audience.image}?auto=format&fit=crop&w=1200&q=82`}
                  alt={`${audience.name} fashion editorial`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute inset-x-7 bottom-7 flex items-end justify-between text-white">
                  <h2 className="font-heading text-6xl tracking-[-0.06em]">{audience.name}</h2>
                  <ArrowRight className="mb-2" />
                </div>
              </Link>
            ))}
          </div>
          <section className="mt-20 border-t pt-12 sm:mt-28 sm:pt-16" style={{ borderColor: "var(--border)" }}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">The preview edit</p>
                <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">Pieces to discover.</h2>
              </div>
              <p className="max-w-sm text-xs leading-5 text-secondary">
                Product details, prices, and stock shown here are illustrative local preview data, not a live offer.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {products.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
