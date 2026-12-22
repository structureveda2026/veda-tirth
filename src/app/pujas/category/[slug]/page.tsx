import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PUJA_CATEGORIES,
  getCategoryBySlug,
  getPujasByCategory,
} from "@/data/pujaData";
import PujaCategoryPage from "@/components/PujaCategoryPage";

export async function generateStaticParams() {
  return PUJA_CATEGORIES.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Puja Category Not Found | Veda Structure",
      description: "The requested sacred Vedic puja category could not be found.",
    };
  }

  const title = `${category.title} (${category.hindiTitle}) | Veda Structure Vedic Sevas`;
  const description = `${category.description} Book authentic temple rituals conducted live in your family Gotra across Kashi, Ayodhya, Vrindavan, and Haridwar with HD video proof and doorstep prasad.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://vedatirth.com/pujas/category/${category.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://vedatirth.com/pujas/category/${category.slug}`,
      siteName: "Veda Structure",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: category.heroImage,
          width: 1200,
          height: 630,
          alt: category.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [category.heroImage],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const offerings = getPujasByCategory(category.slug);

  // JSON-LD Structured Data for SEO: CollectionPage, BreadcrumbList, ItemList
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `https://vedatirth.com/pujas/category/${category.slug}#webpage`,
        "url": `https://vedatirth.com/pujas/category/${category.slug}`,
        "name": `${category.title} - ${category.hindiTitle}`,
        "description": category.description,
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://vedatirth.com/#website",
          "name": "Veda Structure",
          "url": "https://vedatirth.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://vedatirth.com/pujas/category/${category.slug}#breadcrumb`,
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://vedatirth.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Online Puja Categories",
            "item": "https://vedatirth.com/pujas/category",
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": category.title,
            "item": `https://vedatirth.com/pujas/category/${category.slug}`,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `https://vedatirth.com/pujas/category/${category.slug}#itemlist`,
        "name": `${category.title} Offerings`,
        "numberOfItems": offerings.length,
        "itemListElement": offerings.map((offering, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": offering.title,
          "description": offering.description,
          "url": `https://vedatirth.com/pujas/${offering.id}`,
          "image": `https://vedatirth.com${offering.image}`,
          "offers": {
            "@type": "Offer",
            "price": offering.startingPrice,
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock",
            "url": `https://vedatirth.com/puja-booking?puja=${offering.id}&mode=online`,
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
      <PujaCategoryPage category={category} offerings={offerings} />
    </>
  );
}
