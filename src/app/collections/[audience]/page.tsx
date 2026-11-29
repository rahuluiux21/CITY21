import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AudienceExperience } from "@/components/audience-experience";
import type { Audience } from "@/lib/catalog";

const audiences: Audience[] = ["men", "women"];

function isAudience(value: string): value is Audience {
  return value === "men" || value === "women";
}

export function generateStaticParams() {
  return audiences.map((audience) => ({ audience }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ audience: string }>;
}): Promise<Metadata> {
  const { audience } = await params;
  return isAudience(audience)
    ? { title: `The ${audience} edition | 21 EDITION` }
    : { title: "Edition | 21 EDITION" };
}

export default async function AudienceCollectionPage({
  params,
}: {
  params: Promise<{ audience: string }>;
}) {
  const { audience } = await params;
  if (!isAudience(audience)) notFound();
  return <AudienceExperience audience={audience} />;
}
