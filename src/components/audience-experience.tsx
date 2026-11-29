import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductExhibition } from "@/components/product-exhibition";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products, type Audience } from "@/lib/catalog";

const audienceCopy = {
  women: {
    label: "WOMEN'S EDITION",
    headline: "THE WOMEN'S EDITION",
    subhead: "21 DISTINCT PIECES. ONE UNIQUE PERSPECTIVE.",
    supporting: "A considered collection of distinctive designs. Discover your next favourite piece.",
    image: "photo-1539109136881-3be0616acf4b",
    alt: "Womenswear editorial in a sculptural silhouette",
  },
  men: {
    label: "MEN'S EDITION",
    headline: "THE MEN'S EDITION",
    subhead: "21 DISTINCT PIECES. ONE UNIQUE PERSPECTIVE.",
    supporting: "A considered collection of distinctive designs. Discover pieces that define your perspective.",
    image: "photo-1617137968427-85924c800a22",
    alt: "Man in a tailored navy suit",
  },
} as const;

export function AudienceExperience({ audience }: { audience: Audience }) {
  const copy = audienceCopy[audience];
  const selection = products.filter((product) => product.audience === audience);
  const categories = [...new Set(selection.map((product) => product.category))];

  return (
    <div className={`audience-theme audience-theme--${audience}`}>
      <SiteHeader />
      <main className="audience-main">
        <section className={`audience-hero audience-hero--${audience}`} aria-labelledby="audience-title">
          <div className="audience-hero-copy">
            <p className="audience-kicker">21 EDITION / {copy.label}</p>
            <h1 id="audience-title">{copy.headline}</h1>
            <p className="audience-subhead">{copy.subhead}</p>
            <p className="audience-description">{copy.supporting}</p>
            <p className="audience-count">
              {selection.length} of 21 {audience === "men" ? "men's" : "women's"} designs currently in the catalog.
              {selection.length < 21 ? " This edition is incomplete." : ""}
            </p>
            <a href="#pieces" className="audience-cta">
              {selection.length ? `EXPLORE THE ${selection.length} LISTED PIECES` : "EXPLORE THE EDITION"}
              <ArrowRight size={15} />
            </a>
          </div>
          <div className="audience-hero-image">
            <Image
              src={`https://images.unsplash.com/${copy.image}?auto=format&fit=crop&w=1200&q=82`}
              alt={copy.alt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 58vw"
              className="object-cover"
            />
            <span className="audience-image-caption">A NEW PERSPECTIVE / {copy.label}</span>
          </div>
        </section>

        <ProductExhibition products={selection} audience={audience} />

        <section className="audience-edition-note" aria-labelledby="edition-note-heading">
          <div>
            <p className="audience-kicker">A CONSIDERED RHYTHM</p>
            <h2 id="edition-note-heading">A new edition, every 21 days.</h2>
          </div>
          <div>
            <p>
              {copy.label} is curated independently. Variants are not separate designs, and no pieces are repeated to fill the collection.
            </p>
            <p className="edition-calendar-note">
              Edition dates and countdowns will appear when a collection schedule is published.
            </p>
          </div>
        </section>

        <nav className="audience-category-nav" aria-label={`${copy.label} categories`}>
          <span>EXPLORE BY CATEGORY</span>
          {categories.map((category) => (
            <Link
              key={category}
              href={`/collections/${audience}/${category.toLowerCase().replace(/ /g, "-")}`}
            >
              {category} <ArrowRight size={13} />
            </Link>
          ))}
        </nav>
      </main>
      <SiteFooter />
    </div>
  );
}
