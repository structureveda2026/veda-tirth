import type { Metadata } from "next";
import { TirthDetailPage } from "@/components/NavDetailPages";

export const metadata: Metadata = {
  title: "Haridwar Har Ki Pauri — Ganga Aarti, Pujas & Prasad | Veda Structure",
  description:
    "Explore Har Ki Pauri Ganga Aarti timings, online Sankalp pujas, Deepdaan Chadhava, and Haridwar prasad.",
  alternates: { canonical: "https://vedatirth.com/tirthas/haridwar" },
};

export default function Page() {
  return <TirthDetailPage id="haridwar" />;
}
