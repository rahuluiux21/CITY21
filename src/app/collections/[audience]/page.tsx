import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/catalog";

const collectionDetails = {
  men: {
    title: "Men",
    intro: "A focused edit of considered essentials and pieces with a point of view.",
    categories: ["T-shirts", "Shirts", "Pants", "Accessories"],
  },
  women: {
    title: "Women",
    intro: "Thoughtful forms, considered details, and room to make them your own.",
    categories: ["Tops", "T-shirts", "Dresses", "Pants", "Accessories"],
  },
} as const;

type Audience = keyof typeof collectionDetails;

function isAudience(value: string): value is Audience {
  return value in collectionDetails;
}

export function generateStaticParams() {
  return Object.keys(collectionDetails).map((audience) => ({ audience }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ audience: string }>;
}): Promise<Metadata> {
  const { audience } = await params;
  if (!isAudience(audience)) return { title: "Collection | CITY21" };
  return { title: `${collectionDetails[audience].title} | CITY21` };
}

export default async function AudienceCollectionPage({
  params,
}: {
  params: Promise<{ audience: string }>;
}) {
  const { audience } = await params;
  if (!isAudience(audience)) notFound();

  const collection = collectionDetails[audience];

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Container className="py-16 sm:py-24">
          <Link href="/collections" className="mb-10 inline-flex items-center gap-2 text-sm text-secondary">
            <ArrowLeft size={15} /> All collections
          </Link>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">The CITY21 edit</p>
          <h1 className="font-heading text-7xl leading-[0.9] tracking-[-0.07em] sm:text-9xl">{collection.title}</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-secondary">{collection.intro}</p>

          <div className="mt-14 flex flex-wrap gap-2 border-y py-5" style={{ borderColor: "var(--border)" }}>
            {collection.categories.map((category) => (
              <Link
                key={category}
                href={`/collections/${audience}/${category.toLowerCase().replace(/ /g, "-")}`}
                className="border px-4 py-2 text-xs font-medium uppercase tracking-[0.12em]"
                style={{ borderColor: "var(--border)" }}
              >
                {category}
              </Link>
            ))}
          </div>
          <div className="mb-6 mt-10 flex flex-wrap items-center justify-between gap-3 text-sm">
            <span>{products.filter((product) => product.audience === audience).length} preview designs</span>
            <span className="text-secondary">Illustrative preview data · no live inventory</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {products.filter((product) => product.audience === audience).map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
