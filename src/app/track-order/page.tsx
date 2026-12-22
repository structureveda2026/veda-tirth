import type { Metadata } from "next";
import { Suspense } from "react";
import TrackOrderClient from "./TrackOrderClient";

export const metadata: Metadata = {
  title: "Track Sacred Prasad Order & Puja Video Status - Veda Structure",
  description:
    "Track your consecrated temple Prasad parcel from the Garbhagriha to your home altar, and watch your personalized Sanctum Puja Sankalp video proof in real time. 100% sacred, vacuum-sealed delivery across India.",
  keywords: [
    "Track Sacred Prasad Order",
    "Puja Video Proof Status",
    "Veda Structure Order Tracking",
    "Kashi Vishwanath Prasad Delivery Status",
    "Ayodhya Ram Mandir Prasad Tracking",
    "Vrindavan Banke Bihari Prasad Tracking",
    "Temple Sanctum Consecration Timeline",
    "Vedic Mahaprasad Courier",
    "Online Puja Gotra Video Status",
  ],
  authors: [{ name: "Veda Structure" }],
  creator: "Veda Structure",
  publisher: "Veda Structure Sacred Temple Network",
  alternates: {
    canonical: "https://vedatirth.com/track-order",
  },
  openGraph: {
    title: "Track Sacred Prasad Order & Puja Video Status - Veda Structure",
    description:
      "Direct temple-to-home dispatch tracking for Kashi Vishwanath, Ayodhya Ram Mandir, and Vrindavan. Watch your Garbhagriha Sankalp video proof online.",
    url: "https://vedatirth.com/track-order",
    siteName: "Veda Structure",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/hero_prasad_box.jpg",
        width: 1200,
        height: 630,
        alt: "Veda Structure Sacred Temple Dispatch & Live Order Tracking",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Track Sacred Prasad Order & Puja Video Status - Veda Structure",
    description:
      "Track your consecrated Prasad parcel and watch your Sanctum Puja Sankalp video proof in real time.",
    images: ["/hero_prasad_box.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TrackOrderPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    name: "Track Sacred Prasad Order & Puja Video Status",
    description:
      "Live tracking portal for authentic temple Prasad parcels and sanctum puja video proofs from Kashi, Ayodhya, and Vrindavan.",
    url: "https://vedatirth.com/track-order",
    provider: {
      "@type": "ReligiousOrganization",
      name: "Veda Structure",
      url: "https://vedatirth.com",
      telephone: "+91-+91 96213 40116",
      areaServed: "India",
    },
    potentialAction: {
      "@type": "TrackAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://vedatirth.com/track-order?id={order_id}",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      "query-input": "required name=order_id",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FFFFFF] flex flex-col items-center justify-center p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-[8px] border-4 border-[#D9A441] border-t-transparent animate-spin" />
            <p className="font-sans text-lg font-bold text-[#4A0E0E]">
              ॥ श्री गणेशाय नमः ॥
            </p>
            <p className="font-devanagari text-sm text-[#555555]">
              पवित्र तीर्थ महाप्रसाद एवं पूजा संकल्प ट्रैकिंग लोड हो रहा है...
            </p>
          </div>
        }
      >
        <TrackOrderClient />
      </Suspense>
    </>
  );
}
