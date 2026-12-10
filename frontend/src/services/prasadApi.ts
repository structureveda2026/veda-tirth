import { useEffect, useState } from "react";
import { PRASAD_PRODUCTS, PrasadItem } from "@/data/tirthData";

const DEFAULT_API_BASE = "https://api.vedastructure.com/api";

export const getApiBaseUrl = (): string => {
  const configured = process.env.NEXT_PUBLIC_API_URL?.trim();
  const base = configured && configured.length > 0 ? configured : DEFAULT_API_BASE;
  return base.replace(/\/+$/, "");
};

const normalizeDestination = (value: unknown): PrasadItem["destination"] => {
  const normalized = String(value || "")
    .trim()
    .toLowerCase();
  if (
    normalized === "kashi" ||
    normalized === "ayodhya" ||
    normalized === "vrindavan" ||
    normalized === "haridwar" ||
    normalized === "shani-shingnapur"
  ) {
    return normalized;
  }
  return "kashi";
};

const normalizeInclusions = (raw: unknown): PrasadItem["inclusions"] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => {
      if (typeof item === "string") {
        const title = item.trim();
        return title ? { icon: "package", title, desc: "Sacred temple offering" } : null;
      }
      if (item && typeof item === "object") {
        const record = item as Record<string, unknown>;
        const title = String(record.title || record.name || "").trim();
        if (!title) return null;
        return {
          icon: String(record.icon || "package"),
          title,
          desc: String(record.desc || record.description || "Sacred temple offering"),
        };
      }
      return null;
    })
    .filter((item): item is PrasadItem["inclusions"][number] => Boolean(item));
};

const normalizeImages = (raw: Record<string, unknown>): string[] => {
  const list: string[] = [];
  if (Array.isArray(raw.images)) {
    for (const img of raw.images) {
      if (typeof img === "string" && img.trim()) list.push(img.trim());
      else if (img && typeof img === "object" && typeof (img as { url?: unknown }).url === "string") {
        const url = String((img as { url: string }).url).trim();
        if (url) list.push(url);
      }
    }
  }
  if (list.length === 0 && typeof raw.image === "string" && raw.image.trim()) {
    list.push(raw.image.trim());
  }
  if (
    list.length === 0 &&
    raw.mainImage &&
    typeof raw.mainImage === "object" &&
    typeof (raw.mainImage as { url?: unknown }).url === "string"
  ) {
    const url = String((raw.mainImage as { url: string }).url).trim();
    if (url) list.push(url);
  }
  return list.length > 0 ? list : ["/hero_consecrated_prasad_thali.jpg"];
};

export const normalizePrasadItem = (raw: Record<string, unknown>): PrasadItem => {
  const price = Number(raw.price ?? 0);
  const originalRaw = raw.originalPrice ?? raw.compareAtPrice;
  const originalPrice =
    originalRaw !== null && typeof originalRaw !== "undefined" && Number(originalRaw) > 0
      ? Number(originalRaw)
      : price;

  return {
    id: String(raw.id || raw.slug || ""),
    name: String(raw.name || "Sacred Temple Prasad"),
    hindiName: String(raw.hindiName || raw.name || ""),
    slug: String(raw.slug || raw.id || ""),
    destination: normalizeDestination(raw.destination),
    templeName: String(raw.templeName || "Veda Tirth Mandir"),
    hindiTempleName: String(raw.hindiTempleName || raw.templeName || ""),
    shortDesc: String(raw.shortDesc || raw.shortDescription || ""),
    longDesc: String(raw.longDesc || raw.fullDescription || raw.shortDesc || raw.shortDescription || ""),
    price,
    originalPrice,
    rating: typeof raw.rating === "number" ? raw.rating : 4.9,
    reviewCount: typeof raw.reviewCount === "number" ? raw.reviewCount : 0,
    inStock:
      typeof raw.inStock === "boolean"
        ? raw.inStock
        : typeof raw.stock === "number"
          ? raw.stock > 0
          : true,
    shelfLifeDays:
      typeof raw.shelfLifeDays === "number" && raw.shelfLifeDays > 0 ? raw.shelfLifeDays : 15,
    packageWeight: String(raw.packageWeight || "250g"),
    badge: typeof raw.badge === "string" && raw.badge.trim() ? raw.badge.trim() : undefined,
    images: normalizeImages(raw),
    inclusions: normalizeInclusions(raw.inclusions),
    spiritualSignificance: String(raw.spiritualSignificance || ""),
    sourcingDetails: String(raw.sourcingDetails || ""),
    itemType: "prasad",
  };
};

export async function fetchPrasadProducts(options?: {
  destination?: string;
  search?: string;
  limit?: number;
}): Promise<PrasadItem[]> {
  try {
    const params = new URLSearchParams();
    params.set("limit", String(options?.limit ?? 100));
    if (options?.destination && options.destination !== "all") {
      params.set("destination", options.destination);
    }
    if (options?.search?.trim()) {
      params.set("search", options.search.trim());
    }

    const response = await fetch(`${getApiBaseUrl()}/veda-tirth/prasad?${params.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) return PRASAD_PRODUCTS;

    const payload = (await response.json()) as {
      success?: boolean;
      data?: Record<string, unknown>[];
    };
    if (!payload?.success || !Array.isArray(payload.data) || payload.data.length === 0) {
      return PRASAD_PRODUCTS;
    }

    return payload.data.map(normalizePrasadItem);
  } catch {
    return PRASAD_PRODUCTS;
  }
}

export async function fetchPrasadBySlug(slug: string): Promise<PrasadItem | undefined> {
  try {
    const response = await fetch(
      `${getApiBaseUrl()}/veda-tirth/prasad/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );
    if (response.ok) {
      const payload = (await response.json()) as {
        success?: boolean;
        data?: Record<string, unknown>;
      };
      if (payload?.success && payload.data) {
        return normalizePrasadItem(payload.data);
      }
    }
  } catch {
    // Fall back to local catalog if API is unavailable.
  }
  return PRASAD_PRODUCTS.find((item) => item.slug === slug);
}

export function usePrasadProducts(initialProducts: PrasadItem[] = PRASAD_PRODUCTS) {
  const [products, setProducts] = useState<PrasadItem[]>(initialProducts);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    fetchPrasadProducts()
      .then((items) => {
        if (active && items.length > 0) {
          setProducts(items);
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return { products, isLoading };
}
