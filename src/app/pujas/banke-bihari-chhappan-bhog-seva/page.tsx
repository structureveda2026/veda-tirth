import type { Metadata } from "next";
import PujaOfferingDetailPage from "@/components/PujaOfferingDetailPage";

export const metadata: Metadata = {
  title: "Banke Bihari Chhappan Bhog Seva Vrindavan | Veda Structure",
  description:
    "Offer Chhappan Bhog & Shringar Seva at Shri Banke Bihari Mandir, Vrindavan in your family Gotra with video proof and prasad.",
  alternates: { canonical: "https://vedatirth.com/pujas/banke-bihari-chhappan-bhog-seva" },
};

export default function Page() {
  return <PujaOfferingDetailPage id="banke-bihari-chhappan-bhog-seva" />;
}
