type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p
          className="mb-5 text-xs font-medium uppercase tracking-[0.22em]"
          style={{ color: "var(--secondary)" }}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-heading text-5xl leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-[6.5rem]">
        {title}
      </h2>
      {description ? (
        <p
          className="mt-6 max-w-xl text-base leading-7 sm:text-lg"
          style={{ color: "var(--secondary)" }}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
