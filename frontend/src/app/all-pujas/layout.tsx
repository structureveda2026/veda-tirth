import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All 21 Sacred Vedic Pujas & Gotra Sevas Catalog | VedaTirth",
  description:
    "Explore all 21 sacred Vedic Pujas across Kashi Vishwanath, Ayodhya Janmabhoomi, Vrindavan Banke Bihari, and Haridwar. Certified temple priests perform personal Gotra Archana with WhatsApp video proof and home prasad delivery.",
  keywords: [
    "All Sacred Pujas",
    "Vedic Puja Catalog",
    "Kashi Vishwanath Pujas",
    "Ayodhya Ram Mandir Pujas",
    "Banke Bihari Seva",
    "Haridwar Ganga Aarti",
    "Online Gotra Sankalp",
    "Hindu Temple Rituals",
    "VedaTirth Seva",
  ],
  alternates: {
    canonical: "https://vedatirth.com/all-pujas",
  },
  openGraph: {
    title: "All 21 Sacred Vedic Pujas & Sevas Catalog | VedaTirth",
    description:
      "Browse consecrated pujas across Kashi, Ayodhya, Vrindavan, and Haridwar. 100% authentic temple rituals with WhatsApp video proof.",
    url: "https://vedatirth.com/all-pujas",
    siteName: "VedaTirth Seva",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "All Sacred Vedic Pujas - VedaTirth",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "All 21 Sacred Vedic Pujas & Sevas Catalog | VedaTirth",
    description:
      "Explore all 21 consecrated Vedic Pujas across Kashi, Ayodhya, and Vrindavan. Book personalized Gotra Sankalp.",
  },
};

export default function AllPujasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
