import type { Metadata } from "next";
import SanctityClientView from "./SanctityClientView";

export const metadata: Metadata = {
  title: "Sanctity Guarantee & Vedic Purity Protocol - Veda Structure",
  description:
    "Discover Veda Structure's uncompromised Vedic purity protocol: 100% Mandir Sourced from Kashi, Ayodhya & Vrindavan sanctum trusts, pure Bilona Desi cow ghee, certified Vedic Brahmin Gotra Sankalp, tamper-proof vacuum packaging, FSSAI certification & WhatsApp HD video video darshan proof.",
  keywords: [
    "Sanctity Guarantee",
    "Vedic Purity Protocol",
    "Temple Prasad Authenticity",
    "Kashi Vishwanath Prasad Purity",
    "Ayodhya Ram Mandir Prasad",
    "Bilona Desi Cow Ghee Prasad",
    "Vedic Brahmin Gotra Sankalp",
    "FSSAI Certified Temple Prasad",
    "Holy Gangajal Crystal Vial",
    "WhatsApp Video Darshan Proof",
    "Veda Structure Purity Guarantee",
    "Satvik Temple Offerings Delivery",
  ],
  authors: [{ name: "Veda Structure Council" }],
  creator: "Veda Structure",
  publisher: "Veda Structure",
  metadataBase: new URL("https://vedatirth.com"),
  alternates: {
    canonical: "/sanctity",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://vedatirth.com/sanctity",
    siteName: "Veda Structure - Sacred Temple Prasad",
    title: "Sanctity Guarantee & Vedic Purity Protocol - Veda Structure",
    description:
      "Every sacred offering is consecrated at the sanctum sanctorum during morning Mangala Aarti, crafted in pure A2 Bilona cow ghee, and vacuum-sealed with holy Kashi Gangajal & video proof.",
    images: [
      {
        url: "/hero_prasad_box.jpg",
        width: 1200,
        height: 630,
        alt: "Veda Structure Sanctity Guarantee & Vedic Purity Protocol",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanctity Guarantee & Vedic Purity Protocol - Veda Structure",
    description:
      "100% Mandir Sourced, Bilona Desi Cow Ghee, Certified Vedic Brahmins, FSSAI Lab Tested & WhatsApp Video Proof.",
    images: ["/hero_prasad_box.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function SanctityPage() {
  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://vedatirth.com/sanctity/#webpage",
        url: "https://vedatirth.com/sanctity",
        name: "Sanctity Guarantee & Vedic Purity Protocol - Veda Structure",
        description:
          "Veda Structure Vedic Purity Protocol: 100% Mandir Sourced, Bilona Desi Cow Ghee, Certified Vedic Brahmins, NABL Lab Reports, FSSAI License, and WhatsApp Video Proof.",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://vedatirth.com",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Sanctity Guarantee",
              item: "https://vedatirth.com/sanctity",
            },
          ],
        },
      },
      {
        "@type": "ReligiousOrganization",
        "@id": "https://vedatirth.com/#organization",
        name: "Veda Structure",
        url: "https://vedatirth.com",
        logo: "https://vedatirth.com/logo.png",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-+91 96213 40116",
          contactType: "Devotee Helpline",
          areaServed: "India",
          availableLanguage: ["Hindi", "English", "Sanskrit"],
        },
      },
      {
        "@type": "Service",
        "@id": "https://vedatirth.com/sanctity/#service",
        name: "Vedic Sanctity Assurance & Temple Prasad Consecration Protocol",
        provider: {
          "@id": "https://vedatirth.com/#organization",
        },
        serviceType: "Sacred Temple Consecration & Pure Satvik Prasad Delivery",
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Sanctity Inclusions",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Holy Gangajal Crystal Vial (Brahmavart Ghat, Kashi)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Energized Bhasma / Vibhuti (Maha Rudra Homa Consecrated)",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Product",
                name: "Sanctified Raksha Sutra (Gayatri Consecrated Kalava)",
              },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        "@id": "https://vedatirth.com/sanctity/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "क्या यह प्रसाद वास्तव में मुख्य मंदिर के गर्भगृह से ही अर्पण होता है?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "हाँ, शत-प्रतिशत। Veda Structure सीधे श्री काशी विश्वनाथ धाम, अयोध्या राम जन्मभूमि और वृन्दावन बांके बिहारी मंदिर न्यास के साथ समन्वय से कार्य करता है। प्रातःकालीन मंगला आरती के समय गर्भगृह में भोग लगाने के पश्चात ही प्रसाद प्राप्त कर उसी दिन डिस्पैच किया जाता है।",
            },
          },
          {
            "@type": "Question",
            name: "क्या घी और अन्य सामग्री 100% सात्विक है?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "हाँ। निर्माण केवल शुद्ध बिलोना देसी गोघृत, शुद्ध कश्मीरी केसर, इलायची एवं ड्राई फ्रूट्स से होता है। लहसुन, प्याज, कृत्रिम रंग अथवा रासायनिक प्रिजर्वेटिव का उपयोग 100% निषिद्ध है।",
            },
          },
          {
            "@type": "Question",
            name: "घर तक पहुँचने में कितने दिन लगते हैं और क्या प्रसाद खराब नहीं होगा?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "मेट्रो शहरों एवं उत्तर भारत में डिलीवरी 2 दिनों के भीतर हो जाती है। हमारा फ़ूड-ग्रेड हाई-बैरियर गोल्ड फॉइल कंटेनर नाइट्रोजन फ्लश के साथ वैक्यूम सील होता है, जिससे 30 दिनों तक ताजगी सुरक्षित रहती है।",
            },
          },
          {
            "@type": "Question",
            name: "मुझे कैसे पता चलेगा कि मेरे ही गोत्र और नाम से संकल्प हुआ है?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "पूजा एवं भोग अर्पण से पूर्व, मंदिर के शास्त्री जी कैमरा के समक्ष आपका नाम, गोत्र और निवास स्थान स्पष्ट रूप से बोलकर संकल्प का पाठ करते हैं। यह वीडियो फुटेज बिना किसी संपादन के सीधे आपके व्हाट्सएप पर भेजा जाता है।",
            },
          },
          {
            "@type": "Question",
            name: "क्या गंगाजल असली और प्राकृतिक है?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "हाँ। काशी में माँ गंगा जहाँ उत्तरवाहिनी होती हैं (ब्रह्मवर्त घाट), वहाँ से ब्रह्ममुहूर्त में शुद्ध तांबे के पात्रों में गंगाजल का संचयन किया जाता है।",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />
      {/* Interactive Client View */}
      <SanctityClientView />
    </>
  );
}
