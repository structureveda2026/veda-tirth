import type { Metadata } from "next";
import { inter, devanagari, vedaSerif, vedaSerifDeva } from "@/lib/fonts";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AccountProvider } from "@/context/AccountContext";
import SmoothScroll from "@/components/SmoothScroll";
import { PujaEnquiryProvider } from "@/components/PujaEnquiryProvider";
import { Toaster } from "sonner";



export const metadata: Metadata = {
  metadataBase: new URL("https://vedatirth.com"),
  title: {
    default: "Veda Structure — Sacred Temple Prasad Delivery & Online Vedic Puja Booking",
    template: "%s | Veda Structure",
  },
  description:
    "Receive authentic, sanctified Mahaprasad directly from Kashi Vishwanath, Ayodhya Ram Lalla, and Vrindavan Banke Bihari. Pure satvik Mahaprasad—vacuum-sealed and sent with Gangajal and sacred Kalava—delivered to your doorstep across India.",
  keywords: [
    "Online Prasad Delivery",
    "Veda Structure",
    "Kashi Vishwanath Prasad",
    "Ayodhya Ram Mandir Prasad",
    "Banke Bihari Prasad Vrindavan",
    "Online Puja Booking",
    "Tirth Prasad Home Delivery",
    "Sankalp Puja",
    "Holy Blessings India",
    "Devotional Offerings Delivery",
  ],
  authors: [{ name: "Veda Structure" }],
  creator: "Veda Structure",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vedatirth.com",
    siteName: "Veda Structure - Sacred Temple Prasad",
    title: "Veda Structure — Sacred Temple Prasad Delivery & Online Vedic Puja Booking",
    description:
      "Direct from Holy Temples: Kashi, Ayodhya & Vrindavan to your home with Purity & Freshness Guarantee.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Veda Structure Sacred Temple Prasad Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veda Structure — Sacred Temple Prasad Delivery",
    description: "Receive sanctified Mahaprasad from Kashi, Ayodhya & Vrindavan at your doorstep.",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://vedatirth.com",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${devanagari.variable} ${vedaSerif.variable} ${vedaSerifDeva.variable}`}
    >
      <head>
        {/* Structured Data: Organization & Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "ReligiousOrganization",
                name: "Veda Structure",
                url: "https://vedatirth.com",
                logo: "/veda-structure-logo.avif",
                description:
                  "Authentic temple prasad delivery from Kashi Vishwanath, Ayodhya Ram Mandir, and Vrindavan with Vedic online puja booking.",
                areaServed: "India",
                contactPoint: {
                  "@type": "ContactPoint",
                  telephone: "+91-96213-40116",
                  contactType: "Devotee Helpline",
                },
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                name: "Veda Structure",
                url: "https://vedatirth.com",
                potentialAction: {
                  "@type": "SearchAction",
                  target: "https://vedatirth.com/?search={search_term_string}",
                  "query-input": "required name=search_term_string",
                },
              },
            ]),
          }}
        />
      </head>
      <body
        className="min-h-screen flex flex-col bg-[#FFF8EC] text-[#2A1A12] antialiased font-sans selection:bg-[#D9A441]/30 selection:text-[#2A1A12]"
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#7E0F15] focus:text-white focus:text-sm focus:font-semibold focus:shadow-lg"
        >
          Skip to main content
        </a>
        <AccountProvider>
          <CartProvider>
            <SmoothScroll>
              <PujaEnquiryProvider>{children}</PujaEnquiryProvider>
            </SmoothScroll>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  background: "#FFF9EF",
                  color: "#2A1A12",
                  border: "1px solid #E3D3B3",
                },
              }}
            />
          </CartProvider>
        </AccountProvider>
      </body>
    </html>
  );
}
