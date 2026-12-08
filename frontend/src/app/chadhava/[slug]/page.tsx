import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CHADHAVA_OFFERINGS, getChadhavaById } from "@/data/chadhavaData";
import ChadhavaDetailPage from "@/components/ChadhavaDetailPage";

export async function generateStaticParams() {
  return CHADHAVA_OFFERINGS.map((offering) => ({
    slug: offering.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const offering = getChadhavaById(slug);

  if (!offering) {
    return {
      title: "Chadhava Offering Not Found | VedaTirth",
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
      title: `${offering.name} | VedaTirth Sacred Chadhava`,
      description: offering.description,
      url: `https://vedatirth.com/chadhava/${offering.id}`,
      siteName: "VedaTirth Seva",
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

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const offering = getChadhavaById(slug);

  if (!offering) {
    notFound();
  }

  return <ChadhavaDetailPage offering={offering} />;
}