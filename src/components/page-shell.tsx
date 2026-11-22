import type { ReactNode } from "react";
import { Container } from "@/components/container";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type PageShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageShell({ eyebrow, title, description, children }: PageShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Container className="py-16 sm:py-24 lg:py-32">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-secondary">{eyebrow}</p>
          <h1 className="max-w-4xl font-heading text-6xl leading-[0.9] tracking-[-0.07em] sm:text-8xl">{title}</h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-secondary">{description}</p>
          {children ? <div className="mt-12">{children}</div> : null}
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
