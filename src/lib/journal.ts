export type JournalStory = {
  slug: string;
  category: string;
  title: string;
  image: string;
  alt: string;
  summary: string;
  paragraphs: string[];
};

const image = (photo: string) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1200&q=82`;

export const journalStories: JournalStory[] = [
  {
    slug: "the-art-of-choosing-less",
    category: "Perspective",
    title: "The Art of Choosing Less.",
    image: image("photo-1483985988355-763728e1935b"),
    alt: "A considered edit of contemporary clothing",
    summary: "A wardrobe is not made more personal by making it larger. The pieces we return to are often the ones that ask the least of us.",
    paragraphs: [
      "A wardrobe is not made more personal by making it larger. The pieces we return to are often the ones that ask the least of us: well-considered, easy to live in, and made with room for a life to happen.",
      "A smaller edit is an invitation to notice. To look at cut, feel, and the details that make something earn its place. That is the thought behind twenty-one designs: a beginning for discovery, not another list to get through.",
    ],
  },
  {
    slug: "a-wardrobe-considered",
    category: "Notes on dressing",
    title: "A New Perspective on Everyday Style.",
    image: image("photo-1490481651871-ab68de25d43d"),
    alt: "Thoughtfully arranged wardrobe essentials",
    summary: "Getting dressed is a small, everyday act of authorship. Start with what feels natural; keep what you reach for.",
    paragraphs: [
      "Getting dressed is a small, everyday act of authorship. The best wardrobe leaves space for instinct while offering pieces that work together without asking for attention.",
      "Start with what feels natural. Keep what you reach for. Let the rest be a little more deliberate.",
    ],
  },
  {
    slug: "the-rhythm-of-a-new-drop",
    category: "Inside CITY21",
    title: "Behind the 21-Day Drop.",
    image: image("photo-1529139574466-a303027c1d8b"),
    alt: "Fashion editorial from the CITY21 journal",
    summary: "Every twenty-one days, a new collection gives us a reason to look again. Each Drop is built around a defined set of designs.",
    paragraphs: [
      "Every twenty-one days, a new collection gives us a reason to look again. Each Drop is built around a defined set of designs; the cadence is a way to make discovery feel intentional.",
      "When a collection moves on, its pieces are archived rather than erased. We believe good design deserves a longer memory.",
    ],
  },
];

export function getJournalStory(slug: string) {
  return journalStories.find((story) => story.slug === slug);
}
