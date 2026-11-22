import Link from "next/link";

type BrandLogoProps = {
  light?: boolean;
};

export function BrandLogo({ light = false }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label="21 Edition home"
      className={`inline-flex items-center gap-2.5 ${light ? "text-white" : "text-foreground"}`}
    >
      <span className="font-serif text-[2.1rem] leading-none tracking-[-0.09em]">21</span>
      <span className={`flex flex-col border-l pl-2.5 ${light ? "border-white/70" : "border-foreground"}`}>
        <span className="text-[0.72rem] font-medium leading-none tracking-[0.24em]">EDITION</span>
        <span className={`mt-1.5 whitespace-nowrap text-[0.42rem] font-medium uppercase leading-none tracking-[0.11em] ${light ? "text-white/70" : "text-secondary"}`}>
          A New Perspective on Style
        </span>
      </span>
    </Link>
  );
}
