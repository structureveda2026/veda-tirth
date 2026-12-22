import type { Metadata } from "next";
import PujaOfferingDetailPage from "@/components/PujaOfferingDetailPage";

export const metadata: Metadata = {
  title: "Ram Lalla Sahasranama Archana in Ayodhya | Veda Structure",
  description:
    "Book Shri Ram Lalla Archana at Ayodhya Dham in your family Gotra with WhatsApp video proof and consecrated temple prasad.",
  alternates: { canonical: "https://vedatirth.com/pujas/ram-lalla-archana" },
};

export default function Page() {
  return <PujaOfferingDetailPage id="ram-lalla-archana" />;
}
