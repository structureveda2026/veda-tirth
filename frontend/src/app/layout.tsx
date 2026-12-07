import type { Metadata } from "next";
import { Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { AccountProvider } from "@/context/AccountContext";
import SmoothScroll from "@/components/SmoothScroll";
import { Toaster } from "sonner";

const inter = Inter({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vedatirth.com"),
  title: {
    default: "VedaTirth Seva — Sacred Temple Prasad Delivery & Online Vedic Puja Booking",
    template: "%s | VedaTirth Seva",
  },
  description:
    "Receive authentic, sanctified Mahaprasad directly from Kashi Vishwanath, Ayodhya Ram Lalla, and Vrindavan Banke Bihari. 100% pure satvik, vacuum-sealed with Gangajal & sacred Kalava delivered to your doorstep across India.",
  keywords: [
    "Online Prasad Delivery",
    "VedaTirth Seva",
    "Kashi Vishwanath Prasad",
    "Ayodhya Ram Mandir Prasad",
    "Banke Bihari Prasad Vrindavan",
    "Online Puja Booking",
    "Tirth Prasad Home Delivery",
    "Sankalp Puja",
    "Holy Blessings India",
    "Devotional Offerings Delivery",
  ],
  authors: [{ name: "VedaTirth Seva Platform" }],
  creator: "VedaTirth",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vedatirth.com",
    siteName: "VedaTirth Seva - Sacred Temple Prasad",
    title: "VedaTirth Seva — Sacred Temple Prasad Delivery & Online Vedic Puja Booking",
    description:
      "Direct from Holy Temples: Kashi, Ayodhya & Vrindavan to your home with Purity & Freshness Guarantee.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "VedaTirth Seva Sacred Temple Prasad Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VedaTirth Seva — Sacred Temple Prasad Delivery",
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
      className={`${inter.variable} ${inter.className} ${notoDevanagari.variable}`}
    >
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="preload" as="image" href="/hero_vedic_altar_banner.jpg" fetchPriority="high" />
        {/* Structured Data: Organization & Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "ReligiousOrganization",
                name: "VedaTirth Seva",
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
                name: "VedaTirth Seva",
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
        className={`${inter.className} min-h-screen flex flex-col bg-[#FFFFFF] text-[#111111] antialiased font-sans selection:bg-[#FFD21F]/40 selection:text-[#111111]`}
      >
        <AccountProvider>
          <CartProvider>
            <SmoothScroll>
              {children}
            </SmoothScroll>
            <Toaster
              position="top-center"
              toastOptions={{
                style: {
                  background: "#FFFFFF",
                  color: "#111111",
                  border: "1px solid #E5E5E5",
                },
              }}
            />
          </CartProvider>
        </AccountProvider>
      </body>
    </html>
  );
}
