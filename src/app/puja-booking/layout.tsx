import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vedic Puja & Gotra Sankalp Booking | VedaTirth",
  description:
    "Book individualized Vedic Puja & Gotra Sankalp at Shri Kashi Vishwanath, Ayodhya Janmabhoomi, and Vrindavan Banke Bihari. 100% WhatsApp video proof and consecrated prasad delivery to your home.",
  keywords: [
    "Vedic Puja Booking",
    "Gotra Sankalp",
    "Kashi Vishwanath Rudrabhishek",
    "Ram Lalla Archana Ayodhya",
    "Banke Bihari Chhappan Bhog",
    "Online Puja Booking India",
    "VedaTirth Seva",
    "WhatsApp Video Darshan",
    "Temple Consecrated Prasad",
  ],
  alternates: {
    canonical: "https://vedatirth.com/puja-booking",
  },
  openGraph: {
    title: "Vedic Puja & Gotra Sankalp Booking | VedaTirth",
    description:
      "Individualized Gotra Sankalp chanted before sanctum sanctorum by authorized Matha priests with 100% WhatsApp video proof.",
    url: "https://vedatirth.com/puja-booking",
    siteName: "VedaTirth Seva",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VedaTirth Sacred Puja Booking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vedic Puja & Gotra Sankalp Booking | VedaTirth",
    description:
      "Authorized Vedic Puja at Kashi, Ayodhya, and Vrindavan with personal Gotra Archana & WhatsApp video proof.",
  },
};

export default function PujaBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
