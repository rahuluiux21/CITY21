import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/container";
import { ProductDetail } from "@/components/product-detail";
import { ProductCard } from "@/components/product-card";
import { RecentlyViewed } from "@/components/recently-viewed";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProduct, products } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  return product
    ? { title: `${product.name} | 21 EDITION`, description: product.description }
    : { title: "Product | 21 EDITION" };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const relatedProducts = products
    .filter((item) => item.audience === product.audience && item.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className={`min-h-screen audience-theme audience-theme--${product.audience}`}>
      <SiteHeader />
      <main>
        <Container className="py-10 sm:py-16">
          <ProductDetail product={product} />
          {relatedProducts.length ? (
            <section className="mt-20 border-t pt-12 sm:mt-28 sm:pt-16" style={{ borderColor: "var(--border)" }}>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">Continue exploring</p>
              <h2 className="mt-3 font-heading text-3xl tracking-tight sm:text-4xl">Considered with this piece.</h2>
              <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-6">
                {relatedProducts.map((item) => <ProductCard key={item.slug} product={item} />)}
              </div>
            </section>
          ) : null}
          <RecentlyViewed currentSlug={product.slug} />
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
