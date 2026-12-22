import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRASAD_PRODUCTS } from "@/data/tirthData";
import { fetchPrasadBySlug, fetchPrasadProducts } from "@/services/prasadApi";
import PrasadDetailPage from "@/components/PrasadDetailPage";
import Loading from "@/app/loading";

export async function generateStaticParams() {
  const products = await fetchPrasadProducts();
  const list = products.length > 0 ? products : PRASAD_PRODUCTS;
  if (list.length > 0) {
    return list.map((product) => ({
      slug: product.slug,
    }));
  }
  return [
    { slug: "kashi-vishwanath-mahaprasad" },
    { slug: "ayodhya-ram-lalla-prasad" },
    { slug: "vrindavan-banke-bihari-chhappan-bhog" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchPrasadBySlug(slug);
  if (!product) {
    return {
      title: "Prasad Not Found | Veda Structure",
      description: "The requested consecrated temple prasad could not be found.",
    };
  }

  return {
    title: `${product.name} (${product.hindiName}) | Mandir Consecrated Mahaprasad`,
    description: `Order authentic ${product.name} from ${product.templeName}. Sanctified with holy Gangajal, vacuum-sealed in pure Desi Cow Ghee, delivered fresh across India.`,
    alternates: {
      canonical: `https://vedatirth.com/prasad/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Veda Structure Sacred Temple Prasad`,
      description: product.shortDesc,
      url: `https://vedatirth.com/prasad/${product.slug}`,
      siteName: "Veda Structure",
      images: [
        {
          url: product.images[0],
          width: 1200,
          height: 630,
          alt: product.name,
        },
      ],
      type: "website",
    },
  };
}

async function PrasadDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await fetchPrasadBySlug(slug);

  if (!product) {
    notFound();
  }

  return <PrasadDetailPage product={product} />;
}

export default function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<Loading />}>
      <PrasadDetailContent params={params} />
    </Suspense>
  );
}
