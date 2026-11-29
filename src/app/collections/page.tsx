import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const audiences = [
  {
    name: "Men",
    href: "/men",
    image: "photo-1617137968427-85924c800a22",
  },
  {
    name: "Women",
    href: "/women",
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
            Two independent editions. Choose the perspective you would like to explore.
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
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
