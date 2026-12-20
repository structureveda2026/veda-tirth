import { MetadataRoute } from "next";
import { PRASAD_PRODUCTS } from "@/data/tirthData";
import { ALL_PUJAS, PUJA_CATEGORIES } from "@/data/pujaData";
import { CHADHAVA_OFFERINGS } from "@/data/chadhavaData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://vedatirth.com";
  const currentDate = new Date().toISOString();

  const staticPaths = [
    { path: "", priority: 1.0, freq: "daily" as const },
    { path: "/all-pujas", priority: 0.95, freq: "daily" as const },
    { path: "/pujas/category", priority: 0.9, freq: "weekly" as const },
    { path: "/puja-booking", priority: 0.9, freq: "daily" as const },
    { path: "/chadhava", priority: 0.9, freq: "daily" as const },
    { path: "/prasad", priority: 0.95, freq: "daily" as const },
    { path: "/tirthas", priority: 0.85, freq: "weekly" as const },
    { path: "/tirthas/kashi", priority: 0.85, freq: "weekly" as const },
    { path: "/tirthas/ayodhya", priority: 0.85, freq: "weekly" as const },
    { path: "/tirthas/vrindavan", priority: 0.85, freq: "weekly" as const },
    { path: "/tirthas/haridwar", priority: 0.85, freq: "weekly" as const },
    { path: "/about", priority: 0.7, freq: "monthly" as const },
    { path: "/sanctity", priority: 0.75, freq: "monthly" as const },
    { path: "/reviews", priority: 0.7, freq: "weekly" as const },
    { path: "/faq", priority: 0.75, freq: "monthly" as const },
    { path: "/support", priority: 0.7, freq: "monthly" as const },
    { path: "/track-order", priority: 0.7, freq: "daily" as const },
    { path: "/privacy-policy", priority: 0.4, freq: "yearly" as const },
    { path: "/terms-and-conditions", priority: 0.4, freq: "yearly" as const },
    { path: "/refund-policy", priority: 0.4, freq: "yearly" as const },
  ];

  const coreRoutes: MetadataRoute.Sitemap = staticPaths.map((p) => ({
    url: `${baseUrl}${p.path}`,
    lastModified: currentDate,
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  const pujaRoutes: MetadataRoute.Sitemap = ALL_PUJAS.map((puja) => ({
    url: `${baseUrl}/pujas/${puja.slug || puja.id}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const categoryRoutes: MetadataRoute.Sitemap = PUJA_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/pujas/category/${cat.slug}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const chadhavaRoutes: MetadataRoute.Sitemap = CHADHAVA_OFFERINGS.map((item) => ({
    url: `${baseUrl}/chadhava/${item.id}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const prasadRoutes: MetadataRoute.Sitemap = PRASAD_PRODUCTS.map((product) => ({
    url: `${baseUrl}/prasad/${product.slug || product.id}`,
    lastModified: currentDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    ...coreRoutes,
    ...pujaRoutes,
    ...categoryRoutes,
    ...chadhavaRoutes,
    ...prasadRoutes,
  ];
}
