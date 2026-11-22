import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getJournalStory, journalStories } from "@/lib/journal";

export function generateStaticParams() {
  return journalStories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = getJournalStory(slug);
  return story
    ? { title: `${story.title} | 21 EDITION Journal`, description: story.summary }
    : { title: "Journal | 21 EDITION" };
}

export default async function JournalStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getJournalStory(slug);
  if (!story) notFound();

  const related = journalStories.filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main>
        <Container className="py-12 sm:py-20">
          <Link href="/journal" className="inline-flex items-center gap-2 text-sm text-secondary hover:text-foreground">
            <ArrowLeft size={15} /> The Journal
          </Link>
          <article className="mx-auto mt-12 max-w-4xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-secondary">{story.category}</p>
            <h1 className="mt-4 font-heading text-5xl leading-[0.98] tracking-[-0.06em] sm:text-7xl">{story.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-secondary">{story.summary}</p>
            <div className="relative mt-10 aspect-[4/3] overflow-hidden bg-[#e6e2da] sm:mt-14">
              <Image src={story.image} alt={story.alt} fill priority sizes="(max-width: 1024px) 100vw, 896px" className="object-cover" />
            </div>
            <div className="mx-auto mt-10 max-w-2xl">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-6 text-base leading-8 text-secondary">{paragraph}</p>
              ))}
            </div>
          </article>
          <section className="mt-20 border-t pt-10 sm:mt-28 sm:pt-14" style={{ borderColor: "var(--border)" }}>
            <h2 className="font-heading text-3xl tracking-tight">More perspectives</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link key={item.slug} href={`/journal/${item.slug}`} className="group border-b py-5" style={{ borderColor: "var(--border)" }}>
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-secondary">{item.category}</p>
                  <p className="mt-2 text-xl group-hover:underline underline-offset-4">{item.title}</p>
                  <span className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em]">Read story <ArrowRight size={14} /></span>
                </Link>
              ))}
            </div>
          </section>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
