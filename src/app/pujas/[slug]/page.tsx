import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_PUJAS,
  getPujaById,
  getCategoryBySlug,
} from "@/data/pujaData";
import PujaOfferingDetailPage from "@/components/PujaOfferingDetailPage";

const existingPujas = new Set([
  "rudrabhishek-kashi",
  "ram-lalla-archana",
  "banke-bihari-chhappan-bhog-seva",
]);

export async function generateStaticParams() {
  const slugSet = new Set<string>();

  for (const puja of ALL_PUJAS) {
    if (!existingPujas.has(puja.id)) {
      slugSet.add(puja.id);
    }
    if (puja.slug && !existingPujas.has(puja.slug)) {
      slugSet.add(puja.slug);
    }
    if (puja.aliases) {
      for (const alias of puja.aliases) {
        if (!existingPujas.has(alias)) {
          slugSet.add(alias);
        }
      }
    }
  }

  return Array.from(slugSet).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const offering = getPujaById(slug);

  if (!offering) {
    return {
      title: "Puja Offering Not Found | Veda Structure",
      description: "The requested sacred Vedic puja offering could not be located.",
    };
  }

  const title = `${offering.title} (${offering.hindiTitle}) | Veda Structure Online Puja`;
  const description = `${offering.description} Book live Vedic puja in your Gotra with HD video proof and doorstep prasad delivery from ${offering.temple}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://vedatirth.com/pujas/${offering.id}`,
    },
    openGraph: {
      title,
      description,
      url: `https://vedatirth.com/pujas/${offering.id}`,
      siteName: "Veda Structure",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: offering.image,
          width: 1200,
          height: 630,
          alt: offering.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [offering.image],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offering = getPujaById(slug);

  if (!offering) {
    return <PujaOfferingDetailPage slug={slug} />;
  }

  const category = getCategoryBySlug(offering.categorySlug);

  // Injected JSON-LD structured schemas: Service, BreadcrumbList, FAQPage
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `https://vedatirth.com/pujas/${offering.id}#service`,
        name: offering.title,
        alternateName: offering.hindiTitle,
        serviceType: "Vedic Puja & Temple Ritual",
        provider: {
          "@type": "Organization",
          name: "Veda Structure",
          url: "https://vedatirth.com",
        },
        areaServed: {
          "@type": "Country",
          name: "India",
        },
        description: offering.description,
        offers: {
          "@type": "Offer",
          price: offering.startingPrice || offering.onlinePrice,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `https://vedatirth.com/all-pujas?puja=${offering.id}&mode=online`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://vedatirth.com/pujas/${offering.id}#breadcrumb`,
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
            name: "Online Puja Seva",
            item: "https://vedatirth.com/all-pujas",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category ? category.title : "Puja Sevas",
            item: category
              ? `https://vedatirth.com/pujas/category/${category.slug}`
              : "https://vedatirth.com/all-pujas",
          },
          {
            "@type": "ListItem",
            position: 4,
            name: offering.title,
            item: `https://vedatirth.com/pujas/${offering.id}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `https://vedatirth.com/pujas/${offering.id}#faq`,
        mainEntity: (offering.faqs || []).map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PujaOfferingDetailPage offering={offering} />
    </>
  );
}
