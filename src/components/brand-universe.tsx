import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DimensionHero } from "@/components/dimension-hero";
import type { CatalogProduct, Audience } from "@/lib/catalog";

const audiences: {
  audience: Audience;
  title: string;
  image: string;
  alt: string;
  note: string;
}[] = [
  {
    audience: "women",
    title: "Women",
    image: "photo-1539109136881-3be0616acf4b",
    alt: "Womenswear editorial in a sculptural silhouette",
    note: "A distinct point of view",
  },
  {
    audience: "men",
    title: "Men",
    image: "photo-1617137968427-85924c800a22",
    alt: "Man in a tailored navy suit",
    note: "A considered wardrobe",
  },
];

export function BrandUniverse({ products }: { products: CatalogProduct[] }) {
  return (
    <>
      <DimensionHero />

      <section className="edition-selector" id="choose-edition" aria-labelledby="edition-selector-title">
        <div className="edition-selector-heading">
          <p className="brand-universe-kicker edition-selector-kicker">TWO DISTINCT PERSPECTIVES</p>
          <h2 id="edition-selector-title">Choose your edition.</h2>
          <p className="edition-selector-description">Explore the collection curated for you.</p>
        </div>
        <div className="collection-entry">
          {audiences.map((item) => {
            const count = products.filter((product) => product.audience === item.audience).length;
            return (
              <Link
                key={item.audience}
                href={`/${item.audience}`}
                className={`collection-entry-panel collection-entry-panel--${item.audience}`}
              >
                <Image
                  src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=1200&q=82`}
                  alt={item.alt}
                  fill
                  priority
                  sizes="(max-width: 700px) 100vw, 50vw"
                  className="collection-entry-image"
                />
                <span className="collection-entry-wash" aria-hidden="true" />
                <span className="collection-entry-content">
                  <span className="collection-entry-note">{item.note}</span>
                  <span className="collection-entry-title">{item.title}</span>
                  <span className="collection-entry-count">
                    {count} of 21 designs currently in the catalog
                  </span>
                  <span className="collection-entry-action">
                    ENTER THE {item.title.toUpperCase()}&apos;S EDITION
                    <ArrowUpRight size={17} strokeWidth={1.5} />
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
        <p className="brand-universe-footnote">
          Each edition is curated independently. The current catalog is a preview and does not yet contain a complete 21-design collection.
        </p>
      </section>
    </>
  );
}
