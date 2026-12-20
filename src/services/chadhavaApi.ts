import {
  CHADHAVA_OFFERINGS,
  ChadhavaCategory,
  ChadhavaOffering,
} from "@/data/chadhavaData";
import { getApiBaseUrl } from "@/services/prasadApi";

const VALID_CATEGORIES: ChadhavaCategory[] = [
  "Pushpa & Patra",
  "Vastra & Shringar",
  "Bhog & Annadaan",
  "Deepdaan & Aarti",
];

const normalizeDestination = (value: unknown): ChadhavaOffering["destination"] => {
  const slug = String(value || "")
    .trim()
    .toLowerCase();
  if (
    slug === "kashi" ||
    slug === "ayodhya" ||
    slug === "vrindavan" ||
    slug === "haridwar" ||
    slug === "shani-shingnapur"
  ) {
    return slug;
  }
  return "kashi";
};

const normalizeCategory = (value: unknown): ChadhavaCategory => {
  const text = String(value || "").trim();
  return (
    VALID_CATEGORIES.find((cat) => cat.toLowerCase() === text.toLowerCase()) ||
    "Pushpa & Patra"
  );
};

export const normalizeChadhavaOffering = (
  raw: Record<string, unknown>,
): ChadhavaOffering => {
  const imageObj = raw.mainImage as { url?: unknown } | string | null | undefined;
  const image =
    typeof raw.image === "string" && raw.image.trim()
      ? raw.image.trim()
      : typeof imageObj === "string" && imageObj.trim()
        ? imageObj.trim()
        : imageObj && typeof imageObj === "object" && typeof imageObj.url === "string"
          ? imageObj.url.trim()
          : "/hero_kashi_temple.jpg";

  return {
    id: String(raw.slug || raw.id || ""),
    name: String(raw.name || ""),
    hindiName: String(raw.hindiName || ""),
    deityName: raw.deityName ? String(raw.deityName) : undefined,
    destination: normalizeDestination(raw.destination),
    templeName: String(raw.templeName || ""),
    templeLocation: raw.templeLocation ? String(raw.templeLocation) : undefined,
    category: normalizeCategory(raw.category),
    price: Number(raw.price || 101),
    image,
    description: String(raw.description || ""),
    maxQuantity: Number(raw.maxQuantity || 11),
    featured: Boolean(raw.featured ?? raw.isFeatured),
  };
};

export async function fetchChadhavaOfferings(options?: {
  destination?: string;
  category?: string;
  limit?: number;
}): Promise<ChadhavaOffering[]> {
  try {
    const params = new URLSearchParams();
    params.set("limit", String(options?.limit || 100));
    if (options?.destination && options.destination !== "all") {
      params.set("destination", options.destination);
    }
    if (options?.category) {
      params.set("category", options.category);
    }
    const response = await fetch(
      `${getApiBaseUrl()}/veda-tirth/chadhava?${params.toString()}`,
      { cache: "no-store" },
    );
    if (!response.ok) return [];
    const payload = (await response.json()) as {
      success?: boolean;
      data?: Record<string, unknown>[];
    };
    if (!payload?.success || !Array.isArray(payload.data)) return [];
    return payload.data.map(normalizeChadhavaOffering);
  } catch {
    return [];
  }
}

export async function fetchChadhavaBySlug(
  slug: string,
): Promise<ChadhavaOffering | undefined> {
  try {
    const response = await fetch(
      `${getApiBaseUrl()}/veda-tirth/chadhava/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );
    if (response.ok) {
      const payload = (await response.json()) as {
        success?: boolean;
        data?: Record<string, unknown>;
      };
      if (payload?.success && payload.data) {
        return normalizeChadhavaOffering(payload.data);
      }
    }
  } catch {
    // Fall back to local static catalog if backend is not yet deployed
  }

  return CHADHAVA_OFFERINGS.find((item) => item.id === slug);
}
