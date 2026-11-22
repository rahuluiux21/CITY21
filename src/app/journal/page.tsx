import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { journalStories } from "@/lib/journal";

export default function JournalPage() {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Container className="py-16 sm:py-24 lg:py-32">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">Ideas, not noise</p>
          <h1 className="font-heading text-7xl tracking-[-0.07em] sm:text-9xl">The Journal</h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-secondary">
            Notes on dressing, design, and the pleasure of finding your own point of view.
          </p>
          <div className="mt-16 border-t" style={{ borderColor: "var(--border)" }}>
            {journalStories.map((story, index) => (
              <article
                id={story.slug}
                key={story.slug}
                className="grid gap-8 border-b py-10 sm:grid-cols-[1fr_2fr] sm:gap-16 sm:py-14"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e2da] sm:aspect-[4/5]">
                  <Image
                    src={story.image}
                    alt={story.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
                <div className="max-w-2xl">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-secondary">{story.category}</p>
                  <p className="mt-3 text-xs font-medium text-secondary">CITY21 / 0{index + 1}</p>
                  <h2 className="font-heading text-4xl tracking-[-0.06em] sm:text-5xl">
                    <Link href={`/journal/${story.slug}`} className="hover:opacity-70">{story.title}</Link>
                  </h2>
                  <p className="mt-5 text-base leading-8 text-secondary">{story.summary}</p>
                  <Link href={`/journal/${story.slug}`} className="mt-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em]">
                    Read story <ArrowRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
