import { MetadataRoute } from "next";
import { PRASAD_PRODUCTS, ACTIVE_PUJAS } from "@/data/tirthData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vedatirth.com";
  const currentDate = new Date().toISOString();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/prasad`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/puja-booking`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/all-pujas`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tirthas`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/sanctity`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/track-order`,
      lastModified: currentDate,
      changeFrequency: "daily",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/support`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  // Dynamic Prasad Product Deep Links
  const prasadRoutes: MetadataRoute.Sitemap = PRASAD_PRODUCTS.map((product) => ({
    url: `${baseUrl}/prasad#prasad-${product.slug || product.id}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  // Dynamic Puja Booking Deep Links
  const pujaRoutes: MetadataRoute.Sitemap = ACTIVE_PUJAS.map((puja) => ({
    url: `${baseUrl}/puja-booking?puja=${puja.id}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [...coreRoutes, ...prasadRoutes, ...pujaRoutes];
}
