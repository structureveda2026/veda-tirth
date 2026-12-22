import type { Metadata } from "next";
import { TirthDetailPage } from "@/components/NavDetailPages";

export const metadata: Metadata = {
  title: "Vrindavan Banke Bihari — Pujas, Timings & Prasad | Veda Structure",
  description:
    "Explore Vrindavan Banke Bihari darshan timings, Rajbhog Aarti, online Chhappan Bhog seva, Chadhava, and Mathura Peda prasad.",
  alternates: { canonical: "https://vedatirth.com/tirthas/vrindavan" },
};

export default function Page() {
  return <TirthDetailPage id="vrindavan" />;
}
