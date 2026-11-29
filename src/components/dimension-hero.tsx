"use client";

import type { PointerEvent } from "react";
import { ArrowDownRight } from "lucide-react";

function moveHeroImage(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType === "touch" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const bounds = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
  const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1;
  event.currentTarget.style.setProperty("--hero-pan-x", `${x * -0.3}%`);
  event.currentTarget.style.setProperty("--hero-pan-y", `${y * -0.3}%`);
}

function resetHeroImage(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--hero-pan-x");
  event.currentTarget.style.removeProperty("--hero-pan-y");
}

export function DimensionHero() {
  return (
    <section
      className="dimension-hero"
      aria-labelledby="dimension-hero-title"
      onPointerMove={moveHeroImage}
      onPointerLeave={resetHeroImage}
    >
      <picture className="dimension-hero-media">
        <source
          media="(max-width: 760px)"
          srcSet="/images/21-edition-campaign-mobile.webp"
        />
        <img
          className="dimension-hero-photo"
          src="/images/21-edition-campaign.webp"
          alt=""
          width="2200"
          height="1350"
          fetchPriority="high"
          decoding="async"
        />
      </picture>
      <div className="dimension-hero-shade" aria-hidden="true" />
      <div className="dimension-hero-layout">
        <div className="dimension-hero-copy">
          <p className="dimension-hero-kicker">A NEW PERSPECTIVE ON STYLE</p>
          <h1 className="dimension-hero-brand" id="dimension-hero-title">
            <span>21</span>
            <span>EDITION</span>
          </h1>
          <p className="dimension-hero-headline">Fashion doesn&apos;t need endless choices.</p>
          <p className="dimension-hero-description">
            Thoughtful selection. Distinctive design. Every 21 days, a new edition arrives:
            a considered collection for women, and one for men.
          </p>
          <a className="dimension-hero-cta" href="#choose-edition">
            EXPLORE YOUR PERSPECTIVE <ArrowDownRight size={17} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
