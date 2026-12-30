import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Puja Enquiry | Veda Structure",
  description:
    "Send a puja enquiry for Kashi, Ayodhya, Vrindavan or Haridwar. The seva desk will confirm availability and share the next steps on WhatsApp.",
  keywords: [
    "Vedic Puja Booking",
    "Gotra Sankalp",
    "Kashi Vishwanath Rudrabhishek",
    "Ram Lalla Archana Ayodhya",
    "Banke Bihari Chhappan Bhog",
    "Online Puja Booking India",
    "Veda Structure",
    "WhatsApp Video Darshan",
    "Temple Consecrated Prasad",
  ],
  alternates: {
    canonical: "https://vedatirth.com/puja-booking",
  },
  openGraph: {
    title: "Puja Enquiry | Veda Structure",
    description:
      "Share your preferred puja and contact details. The seva desk will follow up on WhatsApp.",
    url: "https://vedatirth.com/puja-booking",
    siteName: "Veda Structure",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Veda Structure Puja Enquiry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Puja Enquiry | Veda Structure",
    description:
      "Send a puja enquiry and get availability and next steps from the seva desk.",
  },
};

export default function PujaBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
