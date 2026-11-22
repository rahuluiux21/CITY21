import type { ReactNode } from "react";

type CollectionCardProps = {
  media: ReactNode;
  title: ReactNode;
  href?: string;
};

export function CollectionCard({ media, title, href = "#" }: CollectionCardProps) {
  return (
    <article>
      <a href={href} className="group block">
        <div className="aspect-[3/4] overflow-hidden" style={{ background: "var(--surface)" }}>
          {media}
        </div>
        <h3 className="mt-4 text-xl tracking-tight">{title}</h3>
      </a>
    </article>
  );
}
