import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sacred Temple Prasad Store | 100% Consecrated Mandir Prasadam - Veda Structure",
  description:
    "Order authentic, sanctified Mahaprasad directly from Kashi Vishwanath, Ayodhya Ram Mandir, Banke Bihari Vrindavan, Hanuman Garhi & Maa Annapurna. Prepared in 100% pure Desi Cow Ghee, vacuum-sealed with Gangajal & Raksha Sutra, delivered fresh to your doorstep.",
  keywords: [
    "Sacred Temple Prasad Store",
    "100% Consecrated Mandir Prasadam",
    "Kashi Vishwanath Prasad",
    "Ayodhya Ram Mandir Prasad",
    "Banke Bihari Chhappan Bhog",
    "Hanuman Garhi Sindoor Laddoo",
    "Maa Annapurna Akshat",
    "Radha Vallabh Peda",
    "Online Prasad Delivery India",
    "Pure Desi Cow Ghee Prasad",
    "Vedic Temple Prasadam Online",
    "Veda Structure Prasad Store",
  ],
  alternates: {
    canonical: "https://vedatirth.com/prasad",
  },
  openGraph: {
    title: "Sacred Temple Prasad Store | 100% Consecrated Mandir Prasadam - Veda Structure",
    description:
      "Direct from Temple Sanctum Sanctorum to your home altar. Consecrated during morning Aarti, vacuum-sealed with sacred Gangajal & Kalava.",
    url: "https://vedatirth.com/prasad",
    siteName: "Veda Structure",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero_prasad_box.jpg",
        width: 1200,
        height: 630,
        alt: "Veda Structure Sacred Temple Prasad Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sacred Temple Prasad Store | 100% Consecrated Mandir Prasadam - Veda Structure",
    description:
      "Authentic consecrated Temple Prasad from Kashi, Ayodhya, and Vrindavan delivered to your doorstep.",
    images: ["/hero_prasad_box.jpg"],
  },
};

export default function PrasadLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
