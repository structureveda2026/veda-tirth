import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sacred Tirth Dhaams of India | Kashi, Ayodhya, Vrindavan Pilgrimage - Veda Structure",
  description:
    "Explore the eternal pilgrimage holy Dhaams of India: Shri Kashi Vishwanath Dham, Ayodhya Ram Janmabhoomi, Vrindavan Banke Bihari, and Haridwar-Rishikesh Ganga Dwar. View daily Aarti darshan schedules, order sanctified temple prasad with Gangajal, and book personalized online Vedic pujas with live WhatsApp video proof.",
  keywords: [
    "Sacred Tirth Dhaams of India",
    "Kashi Vishwanath Mandir Varanasi",
    "Ayodhya Ram Janmabhoomi Darshan",
    "Vrindavan Banke Bihari Temple Aarti Timings",
    "Haridwar Ganga Aarti Har Ki Pauri",
    "Authentic Temple Prasad Delivery",
    "Online Vedic Puja Booking",
    "Char Dham Yatra India",
    "Veda Structure",
    "Sanctified Gangajal and Prasad",
  ],
  authors: [{ name: "Veda Structure" }],
  creator: "Veda Structure",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vedatirth.com/tirthas",
    siteName: "Veda Structure - Sacred Temple Prasad & Pilgrimage",
    title: "Sacred Tirth Dhaams of India | Kashi, Ayodhya, Vrindavan Pilgrimage - Veda Structure",
    description:
      "Journey through India's supreme holy Dhaams: Kashi Vishwanath, Ayodhya Ram Mandir, Vrindavan Dham, and Haridwar. Sanctified prasad delivery, daily aarti schedules, and online pujas.",
    images: [
      {
        url: "/hero_kashi_temple.jpg",
        width: 1200,
        height: 630,
        alt: "Sacred Tirth Dhaams of India - Veda Structure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sacred Tirth Dhaams of India | Veda Structure",
    description:
      "Daily Aarti schedules, sanctified prasad delivery & online puja booking from Kashi, Ayodhya, Vrindavan & Haridwar.",
    images: ["/hero_kashi_temple.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TirthasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Schema.org Rich Structured Data for Pilgrimage Destinations & Organization */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://vedatirth.com"
                  },
                  {
                    "@type": "ListItem",
                    "position": 2,
                    "name": "Sacred Tirth Dhaams",
                    "item": "https://vedatirth.com/tirthas"
                  }
                ]
              },
              {
                "@type": "ItemPage",
                "@id": "https://vedatirth.com/tirthas#webpage",
                "url": "https://vedatirth.com/tirthas",
                "name": "Sacred Tirth Dhaams of India | Kashi, Ayodhya, Vrindavan Pilgrimage",
                "description": "Comprehensive spiritual guide, daily Aarti schedules, online Vedic puja booking, and authentic temple prasad delivery from India's four greatest holy Dhaams.",
                "isPartOf": {
                  "@type": "WebSite",
                  "@id": "https://vedatirth.com/#website",
                  "name": "Veda Structure",
                  "url": "https://vedatirth.com"
                }
              },
              {
                "@type": "TouristDestination",
                "name": "Shri Kashi Vishwanath Dham",
                "description": "Eternal city of Lord Shiva on the sacred crescent of River Ganga in Varanasi, featuring the sacred Jyotirlinga and Dashashwamedh Aarti.",
                "touristType": "Spiritual Pilgrimage",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Varanasi",
                  "addressRegion": "Uttar Pradesh",
                  "postalCode": "221001",
                  "addressCountry": "IN"
                }
              },
              {
                "@type": "TouristDestination",
                "name": "Shri Ayodhya Ram Janmabhoomi",
                "description": "Divine birthplace of Maryada Purushottam Prabhu Shri Ram on the banks of sacred River Sarayu, Ayodhya.",
                "touristType": "Spiritual Pilgrimage",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Ayodhya",
                  "addressRegion": "Uttar Pradesh",
                  "postalCode": "224123",
                  "addressCountry": "IN"
                }
              },
              {
                "@type": "TouristDestination",
                "name": "Shri Banke Bihari & Radha Vallabh Dham",
                "description": "The sacred land of divine love, flute pastimes, and holy Yamuna ghats in Vrindavan and Mathura.",
                "touristType": "Spiritual Pilgrimage",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Vrindavan",
                  "addressRegion": "Uttar Pradesh",
                  "postalCode": "281121",
                  "addressCountry": "IN"
                }
              },
              {
                "@type": "TouristDestination",
                "name": "Haridwar & Rishikesh Devbhumi Ganga Dwar",
                "description": "The Himalayan gateway where sacred River Ganga enters the plains, world famous for Har Ki Pauri Maha Aarti.",
                "touristType": "Spiritual Pilgrimage",
                "address": {
                  "@type": "PostalAddress",
                  "addressLocality": "Haridwar",
                  "addressRegion": "Uttarakhand",
                  "postalCode": "249401",
                  "addressCountry": "IN"
                }
              }
            ]
          }),
        }}
      />
      {children}
    </>
  );
}
