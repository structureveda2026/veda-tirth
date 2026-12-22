import type { Metadata } from "next";
import { TirthDetailPage } from "@/components/NavDetailPages";

export const metadata: Metadata = {
  title: "Kashi Vishwanath Dham — Pujas, Timings & Prasad | Veda Structure",
  description:
    "Explore Kashi Vishwanath darshan timings, Aarti schedule, online Rudrabhishek pujas, Chadhava, and Banarasi Mahaprasad.",
  alternates: { canonical: "https://vedatirth.com/tirthas/kashi" },
};

export default function Page() {
  return <TirthDetailPage id="kashi" />;
}
