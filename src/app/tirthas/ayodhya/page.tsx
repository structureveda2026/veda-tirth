import type { Metadata } from "next";
import { TirthDetailPage } from "@/components/NavDetailPages";

export const metadata: Metadata = {
  title: "Ayodhya Ram Mandir — Pujas, Timings & Prasad | Veda Structure",
  description:
    "Explore Ayodhya Ram Janmabhoomi darshan timings, Aarti schedule, online pujas, Chadhava, and Ram Lalla prasad.",
  alternates: { canonical: "https://vedatirth.com/tirthas/ayodhya" },
};

export default function Page() {
  return <TirthDetailPage id="ayodhya" />;
}
