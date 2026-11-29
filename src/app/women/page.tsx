import type { Metadata } from "next";
import { AudienceExperience } from "@/components/audience-experience";

export const metadata: Metadata = {
  title: "The Women's Edition | 21 EDITION",
  description: "A considered womenswear collection. A New Perspective on Style.",
};

export default function WomenPage() {
  return <AudienceExperience audience="women" />;
}
