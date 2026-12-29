import type { Metadata } from "next";
import { OfferLetterEditor } from "@/components/docs/offer-letter-editor";

export const metadata: Metadata = {
  title: "Offer Letter & Recommendation Generator",
  description: "Edit generate date, candidate name, email, and intern designation and download as PDF.",
  robots: { index: false, follow: false },
};

export default function OfferLetterDocPage() {
  return <OfferLetterEditor />;
}
