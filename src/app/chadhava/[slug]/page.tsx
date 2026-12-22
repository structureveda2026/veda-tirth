import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CHADHAVA_OFFERINGS } from "@/data/chadhavaData";
import { fetchChadhavaBySlug, fetchChadhavaOfferings } from "@/services/chadhavaApi";
import ChadhavaDetailPage from "@/components/ChadhavaDetailPage";
import Loading from "@/app/loading";

export async function generateStaticParams() {
  const offerings = await fetchChadhavaOfferings({ limit: 100 });
  const list = offerings.length > 0 ? offerings : CHADHAVA_OFFERINGS;
  return list.map((offering) => ({
    slug: offering.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const offering = await fetchChadhavaBySlug(slug);

  if (!offering) {
    return {
      title: "Chadhava Offering Not Found | Veda Structure",
      description: "The requested sacred temple offering could not be found.",
    };
  }

  const destinationMeta: Record<string, { name: string; hindiName: string }> = {
    kashi: { name: "Kashi (Varanasi)", hindiName: "श्री काशी विश्वनाथ धाम" },
    ayodhya: { name: "Ayodhya Dham", hindiName: "श्री अयोध्या धाम" },
    vrindavan: { name: "Vrindavan Dham", hindiName: "श्री वृन्दावन धाम" },
    haridwar: { name: "Haridwar Devbhumi", hindiName: "श्री हरिद्वार धाम" },
    "shani-shingnapur": { name: "Shani Shingnapur", hindiName: "शनि शिंगणापुर" },
  };

  const destinationInfo = destinationMeta[offering.destination] || destinationMeta.kashi;

  return {
    title: `${offering.name} (${offering.hindiName}) | ${offering.templeName}`,
    description: `Book ${offering.name} at ${offering.templeName}. ${offering.description} Sacred offering with Gotra Sankalp and WhatsApp video darshan.`,
    alternates: {
      canonical: `https://vedatirth.com/chadhava/${offering.id}`,
    },
    openGraph: {
      title: `${offering.name} | Veda Structure Sacred Chadhava`,
      description: offering.description,
      url: `https://vedatirth.com/chadhava/${offering.id}`,
      siteName: "Veda Structure",
      images: [
        {
          url: offering.image,
          width: 1200,
          height: 630,
          alt: offering.name,
        },
      ],
      type: "website",
    },
  };
}

async function ChadhavaDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offering = await fetchChadhavaBySlug(slug);

  if (!offering) {
    notFound();
  }

  return <ChadhavaDetailPage offering={offering} />;
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <ChadhavaDetailContent params={params} />
    </Suspense>
  );
}