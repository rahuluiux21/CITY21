import type { Metadata } from "next";
import { AudienceExperience } from "@/components/audience-experience";

export const metadata: Metadata = {
  title: "The Men's Edition | 21 EDITION",
  description: "A considered menswear collection. A New Perspective on Style.",
};

export default function MenPage() {
  return <AudienceExperience audience="men" />;
}
