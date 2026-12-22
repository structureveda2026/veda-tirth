import type { Metadata } from "next";
import PujaOfferingDetailPage from "@/components/PujaOfferingDetailPage";

export const metadata: Metadata = {
  title: "Rudrabhishek Puja in Kashi Vishwanath | Veda Structure",
  description:
    "Book Maha Rudrabhishek Puja at Shri Kashi Vishwanath Dham in your family Gotra with WhatsApp HD video proof and temple prasad.",
  alternates: { canonical: "https://vedatirth.com/pujas/rudrabhishek-kashi" },
};

export default function Page() {
  return <PujaOfferingDetailPage id="rudrabhishek-kashi" />;
}
