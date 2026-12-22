import type { Metadata } from "next";
import { ReviewsPage } from "@/components/NavDetailPages";

export const metadata: Metadata = {
  title: "Devotee Reviews & Experiences | Veda Structure",
  description:
    "Read devotee experiences for online Vedic pujas, temple Chadhava, and consecrated prasad delivery across India.",
  alternates: { canonical: "https://vedatirth.com/reviews" },
};

export default function Page() {
  return <ReviewsPage />;
}
