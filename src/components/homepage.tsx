import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  MoveUpRight,
} from "lucide-react";
import { Container } from "@/components/container";
import { EditorialReveal } from "@/components/editorial-reveal";
import { ProductCard } from "@/components/product-card";
import { NewsletterForm } from "@/components/newsletter-form";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/lib/catalog";

const categories = [
  {
    name: "Men",
    href: "/collections/men",
    image: "photo-1515886657613-9f3515b0c78f",
    alt: "Contemporary menswear in warm natural light",
    note: "A considered wardrobe",
  },
  {
    name: "Women",
    href: "/collections/women",
    image: "photo-1539109136881-3be0616acf4b",
    alt: "Contemporary womenswear in a sculptural silhouette",
    note: "A different perspective",
  },
];

const journalStories = [
  {
    id: "the-art-of-choosing-less",
    title: "The Art of Choosing Less.",
    category: "Perspective",
    image: "photo-1483985988355-763728e1935b",
    alt: "A considered edit of contemporary clothing",
  },
  {
    id: "a-wardrobe-considered",
    title: "A New Perspective on Everyday Style.",
    category: "Notes on dressing",
    image: "photo-1490481651871-ab68de25d43d",
    alt: "Thoughtfully arranged wardrobe essentials",
  },
  {
    id: "the-rhythm-of-a-new-drop",
    title: "Behind the 21-Day Drop.",
    category: "Inside CITY21",
    image: "photo-1529139574466-a303027c1d8b",
    alt: "Fashion editorial from the CITY21 journal",
  },
];

export function Homepage() {
  return (
    <div className="min-h-screen">
      <SiteHeader overHero />
      <main>
        <section className="relative min-h-[min(820px,100svh)] overflow-hidden text-white">
          <Image
            src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=2400&q=85"
            alt="Fashion campaign portrait against an architectural city backdrop"
            fill
            priority
            sizes="100vw"
            className="hero-image-zoom object-cover object-[center_38%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-black/5" />
          <Container className="relative flex min-h-[min(820px,100svh)] flex-col justify-end pb-12 pt-28 sm:pb-16 lg:pb-20">
            <EditorialReveal>
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-white/75">
                The CITY21 edit
              </p>
              <h1 className="max-w-5xl font-heading text-[clamp(4.5rem,15vw,13rem)] leading-[0.78] tracking-[-0.09em]">
                21 DAYS.
                <br />
                21 PICKS.
              </h1>
              <div className="mt-8 flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-xs text-sm uppercase leading-6 tracking-[0.18em] text-white/80">
                  A whole new drop.
                </p>
                <Link
                  href="/collections"
                  className="inline-flex min-h-12 w-fit items-center gap-8 border border-white/60 px-5 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:bg-white hover:text-black"
                >
                  Explore the collection <MoveUpRight size={16} strokeWidth={1.5} />
                </Link>
              </div>
            </EditorialReveal>
          </Container>
          <a
            href="#current-drop"
            className="absolute bottom-8 right-5 hidden items-center gap-2 text-[10px] font-medium uppercase tracking-[0.18em] text-white/75 lg:flex"
          >
            Discover CITY21 <ArrowDown size={14} />
          </a>
        </section>

        <section className="py-20 sm:py-28 lg:py-36" id="current-drop">
          <Container>
            <div className="grid gap-10 border-b pb-10 sm:grid-cols-[1fr_auto] sm:items-end" style={{ borderColor: "var(--border)" }}>
              <EditorialReveal>
                <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">
                  The current chapter
                </p>
                <h2 className="max-w-3xl font-heading text-4xl leading-[1.05] tracking-[-0.06em] sm:text-6xl">
                  A new perspective,
                  <br className="hidden sm:block" /> every 21 days.
                </h2>
              </EditorialReveal>
              <p className="max-w-xs text-sm leading-6 text-secondary">
                Each collection is a considered selection of 21 distinct
                designs. No endless scroll. Just pieces worth finding.
              </p>
            </div>
            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div className="border-l pl-5" style={{ borderColor: "var(--border)" }}>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">Current drop</p>
                <p className="mt-3 font-heading text-2xl tracking-tight">Upcoming collection</p>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  The catalog and confirmed launch dates are not available yet.
                </p>
              </div>
              <div className="border-l pl-5" style={{ borderColor: "var(--border)" }}>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">Next drop</p>
                <p className="mt-3 font-heading text-2xl tracking-tight">Date to be announced</p>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  We&apos;ll share the next release when it has been confirmed.
                </p>
              </div>
            </div>
            <p className="mt-8 border-t pt-5 text-xs font-medium uppercase tracking-[0.15em] text-secondary" style={{ borderColor: "var(--border)" }}>
              Drop calendar not connected — countdown unavailable
            </p>
          </Container>
        </section>

        <section className="pb-20 sm:pb-28 lg:pb-36">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-6">
              <SectionHeading eyebrow="Find your point of view" title="Explore." />
              <span className="hidden pb-2 text-xs font-medium uppercase tracking-[0.16em] text-secondary sm:block">
                Two perspectives
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              {categories.map((category, index) => (
                <EditorialReveal key={category.name} delay={index * 0.08}>
                  <Link
                    href={category.href}
                    className="group relative block aspect-[4/5] overflow-hidden bg-[#d8d5cf] sm:aspect-[0.88/1]"
                  >
                    <Image
                      src={`https://images.unsplash.com/${category.image}?auto=format&fit=crop&w=1200&q=82`}
                      alt={category.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-white sm:inset-x-8 sm:bottom-8">
                      <div>
                        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-white/75">{category.note}</p>
                        <h3 className="font-heading text-5xl tracking-[-0.06em] sm:text-7xl">{category.name}</h3>
                        <span className="mt-3 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]">
                          Explore {category.name} <ArrowRight size={14} />
                        </span>
                      </div>
                      <span className="grid size-11 place-items-center border border-white/60 transition-colors group-hover:bg-white group-hover:text-black">
                        <ArrowUpRight size={18} strokeWidth={1.5} />
                      </span>
                    </div>
                  </Link>
                </EditorialReveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-20 sm:py-28 lg:py-36" id="featured-artifacts">
          <Container>
            <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow="The 21 selection"
                title="21 pieces. No unnecessary choices."
                description="A considered selection of pieces, chosen for this moment."
              />
              <Link href="/collections" className="inline-flex w-fit shrink-0 items-center gap-2 text-sm underline underline-offset-4">
                Explore all 21 picks <ArrowRight size={15} />
              </Link>
            </div>
            <p className="mb-6 text-xs leading-5 text-secondary">
              Preview catalog for local browsing only. Product details, prices, and stock are illustrative; orders are not processed.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {products.slice(0, 4).map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
            <Link href="/collections" className="mt-8 inline-flex items-center gap-2 text-sm underline underline-offset-4">
              Browse the preview edit <ArrowRight size={15} />
            </Link>
          </Container>
        </section>

        <section className="py-24 sm:py-32 lg:py-40" id="philosophy">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <EditorialReveal>
                <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-secondary">The CITY21 philosophy</p>
                <h2 className="max-w-3xl font-heading text-5xl leading-[0.92] tracking-[-0.07em] sm:text-7xl lg:text-8xl">
                  LESS CHOICE.
                  <br />
                  BETTER
                  <br />
                  DISCOVERY.
                </h2>
              </EditorialReveal>
              <div className="max-w-md lg:justify-self-end">
                <p className="text-lg leading-8">
                  We believe great style doesn&apos;t need endless options.
                  Every 21 days, we bring together a considered selection of
                  designs.
                </p>
                <p className="mt-5 text-sm leading-7 text-secondary">
                  No endless scrolling. No overwhelming catalogues. Just
                  distinct picks, each chosen to earn its place.
                </p>
                <Link href="/journal#the-art-of-choosing-less" className="mt-7 inline-flex items-center gap-2 text-sm underline underline-offset-4">
                  Read our point of view <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <section className="relative isolate overflow-hidden bg-[#282a26] py-20 text-white sm:py-28 lg:py-36" id="next-chapter">
          <Image
            src="https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=2200&q=82"
            alt="Sculptural modern architecture in warm evening light"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/55" />
          <Container className="relative z-10 grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-white/70">The next chapter</p>
              <h2 className="font-heading text-5xl leading-[0.95] tracking-[-0.07em] sm:text-7xl">
                SOMETHING NEW
                <br />
                IS TAKING SHAPE.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-white/75">
                The next collection is not yet announced. Sign up for early
                access and we&apos;ll let you know when there&apos;s news.
              </p>
              <NewsletterForm id="early-access-email" />
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">
              Release date to be confirmed
            </p>
          </Container>
        </section>

        <section className="py-20 sm:py-28 lg:py-36" id="virtual-try-on">
          <Container className="grid overflow-hidden bg-[#efede7] lg:grid-cols-2">
            <div className="relative min-h-[24rem] lg:min-h-[36rem]">
              <Image
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1400&q=82"
                alt="Fashion portrait in a contemporary silhouette"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-[center_35%]"
              />
            </div>
            <div className="flex flex-col items-start justify-center px-7 py-12 sm:px-12 lg:px-16">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">Virtual try-on</p>
              <h2 className="font-heading text-5xl leading-[0.95] tracking-[-0.07em] sm:text-7xl">
                SEE IT
                <br />
                ON YOU.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-7 text-secondary">
                Your style. Your photograph. Discover how CITY21 looks on you.
                This feature is not available until a try-on provider is
                configured.
              </p>
              <Link
                href="/try-on"
                className="mt-8 inline-flex min-h-12 items-center gap-6 border border-foreground px-5 text-xs font-medium uppercase tracking-[0.15em] transition-colors hover:bg-foreground hover:text-white"
              >
                Try CITY21 on me <ArrowUpRight size={16} />
              </Link>
            </div>
          </Container>
        </section>

        <section className="py-20 sm:py-28 lg:py-36" id="journal">
          <Container>
            <div className="mb-10 flex items-end justify-between gap-6">
              <SectionHeading eyebrow="Stories worth discovering" title="The CITY21 Journal." />
              <Link href="/journal" className="hidden items-center gap-2 pb-2 text-sm underline underline-offset-4 sm:inline-flex">
                Read the journal <ArrowRight size={15} />
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {journalStories.map((story, index) => (
                <EditorialReveal key={story.id} delay={index * 0.08}>
                  <Link href={`/journal#${story.id}`} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e2da]">
                      <Image
                        src={`https://images.unsplash.com/${story.image}?auto=format&fit=crop&w=900&q=82`}
                        alt={story.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                      />
                    </div>
                    <p className="mt-5 text-xs font-medium uppercase tracking-[0.16em] text-secondary">{story.category}</p>
                    <h3 className="mt-3 max-w-sm font-heading text-2xl leading-tight tracking-[-0.04em] sm:text-3xl">{story.title}</h3>
                    <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]">
                      Read story <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </EditorialReveal>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-[#eae7e0] py-20 sm:py-28 lg:py-32" id="newsletter">
          <Container className="grid gap-10 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-secondary">The CITY21 letter</p>
              <h2 className="max-w-2xl font-heading text-5xl leading-[0.95] tracking-[-0.07em] sm:text-7xl">
                BE FIRST TO
                <br />
                DISCOVER.
              </h2>
            </div>
            <div className="max-w-sm">
              <p className="text-sm leading-6 text-secondary">
                New collections. Early access. Stories worth discovering.
              </p>
              <NewsletterForm />
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
