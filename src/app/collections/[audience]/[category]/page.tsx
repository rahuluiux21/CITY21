import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryListing } from "@/components/category-listing";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/catalog";

type RouteParams = { audience: string; category: string };

function matchingProducts({ audience, category }: RouteParams) {
  return products.filter(
    (product) =>
      product.audience === audience &&
      product.category.toLowerCase().replace(/ /g, "-") === category,
  );
}

export function generateStaticParams() {
  const routes = new Set<string>();
  return products.flatMap((product) => {
    const category = product.category.toLowerCase().replace(/ /g, "-");
    const key = `${product.audience}/${category}`;
    if (routes.has(key)) return [];
    routes.add(key);
    return [{ audience: product.audience, category }];
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const route = await params;
  const items = matchingProducts(route);
  return items.length
    ? { title: `${items[0].category} | 21 EDITION` }
    : { title: "Category | 21 EDITION" };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const route = await params;
  const initialProducts = matchingProducts(route);
  if (!initialProducts.length) notFound();

  const categoryName = initialProducts[0].category;

  return (
    <div className={`min-h-screen audience-theme audience-theme--${route.audience}`}>
      <SiteHeader />
      <main>
        <Container className="py-16 sm:py-24">
          <nav aria-label="Breadcrumb" className="mb-10 text-xs text-secondary">
            <Link href="/collections" className="hover:underline">Collections</Link>
            <span className="px-2">/</span>
            <Link href={`/collections/${route.audience}`} className="capitalize hover:underline">{route.audience}</Link>
            <span className="px-2">/</span>{categoryName}
          </nav>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">The CITY21 edit</p>
          <h1 className="font-heading text-6xl leading-[0.9] tracking-[-0.07em] sm:text-8xl">{categoryName}</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-secondary">
            A considered preview of {categoryName.toLowerCase()} from the {route.audience} edit.
          </p>
          <p className="mt-4 text-xs leading-5 text-secondary">
            Illustrative preview prices and stock only. Live catalog and purchasing are not connected.
          </p>
          <CategoryListing products={initialProducts} />
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
