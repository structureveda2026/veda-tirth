import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Devotee Support & Temple Trust Helpdesk - Veda Structure",
  description:
    "Dedicated Devotee Satsang & Seva Support. Connect directly via WhatsApp (+91 96213 40116), +91 96213 40116 Toll-Free helpline, or visit our sanctum seva offices at Kashi Vishwanath Corridor, Ayodhya Ram Janmabhoomi Path, and Vrindavan Raman Reti.",
  keywords: [
    "Devotee Support",
    "Temple Trust Helpdesk",
    "Veda Structure Support",
    "Prasad Delivery Help",
    "Online Puja Support",
    "Gotra Sankalp Assistance",
    "Kashi Vishwanath Office",
    "Ayodhya Ram Mandir Helpdesk",
    "Banke Bihari Vrindavan Seva",
    "Devotee WhatsApp Helpline",
    "Vedic Temple Helpdesk",
  ],
  alternates: {
    canonical: "https://vedatirth.com/support",
  },
  openGraph: {
    title: "Devotee Support & Temple Trust Helpdesk - Veda Structure",
    description:
      "॥ देवो भव ॥ Dedicated Devotee Satsang & Seva Support. WhatsApp helpline, +91 96213 40116 toll-free assistance, sanctum temple offices & instant answers.",
    url: "https://vedatirth.com/support",
    siteName: "Veda Structure",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Veda Structure Devotee Support and Sanctum Temple Helpdesk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Devotee Support & Temple Trust Helpdesk - Veda Structure",
    description:
      "Dedicated Devotee Seva Kendra. Toll-Free +91 96213 40116, WhatsApp Support & Sanctum Seva Offices.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SupportLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
