import {
  ALL_PUJAS,
  PujaCategorySlug,
  PujaOffering,
  PujaOfferingPackage,
  PujaRitualType,
  TirthDestination,
  getPujaById,
} from "@/data/pujaData";
import { getApiBaseUrl } from "./prasadApi";

interface PujaEnquiryRequest {
  pujaSlug: string;
  pujaDate?: string;
  devoteeName: string;
  devoteePhone: string;
  message?: string;
}

interface PujaOption {
  slug: string;
  title: string;
  temple: string;
}

const attemptStorageKey = "vedatirth_puja_enquiry_attempt_v1";
const apiPath = () => `${getApiBaseUrl()}/veda-tirth/pujas`;
let currentAttempt: { fingerprint: string; key: string } | undefined;

// Persist the retry key across reloads without storing another copy of the form.
async function getRequestKey(body: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(body));
  const fingerprint = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  if (currentAttempt?.fingerprint === fingerprint) return currentAttempt.key;

  try {
    const saved = JSON.parse(sessionStorage.getItem(attemptStorageKey) || "null");
    if (saved?.fingerprint === fingerprint && typeof saved.key === "string") {
      currentAttempt = { fingerprint, key: saved.key };
      return saved.key;
    }
  } catch {
    // Retries in the current page can still reuse the in-memory key.
  }

  currentAttempt = { fingerprint, key: crypto.randomUUID() };
  try {
    sessionStorage.setItem(attemptStorageKey, JSON.stringify(currentAttempt));
  } catch {
    // Storage may be unavailable.
  }
  return currentAttempt.key;
}

function clearEnquiryAttempt() {
  currentAttempt = undefined;
  try {
    sessionStorage.removeItem(attemptStorageKey);
  } catch {
    // Storage may be unavailable.
  }
}

export async function fetchPujaEnquiryOptions(signal: AbortSignal): Promise<PujaOption[]> {
  const response = await fetch(`${apiPath()}?limit=100`, { signal });
  if (!response.ok) throw new Error("Puja catalogue is unavailable.");
  const result = await response.json();
  const items: unknown = result?.data?.items;
  if (result?.success !== true || !Array.isArray(items) || !items.every(isPujaOption)) {
    throw new Error("Puja catalogue is unavailable.");
  }
  return items;
}

function isPujaOption(item: unknown): item is PujaOption {
  if (item === null || typeof item !== "object") return false;
  const puja = item as Partial<PujaOption>;
  return typeof puja.slug === "string" && typeof puja.title === "string" && typeof puja.temple === "string";
}

const VALID_DESTINATIONS = new Set<TirthDestination>(["kashi", "ayodhya", "vrindavan", "haridwar"]);
const VALID_CATEGORIES = new Set<PujaCategorySlug>([
  "daily-puja-temple-seva",
  "abhishek-special-puja",
  "aarti-havan",
  "personalized-sankalp-puja",
  "dosh-nivaran-tirth-puja",
  "pind-daan-shraddha",
  "festive-auspicious-occasion",
]);
const VALID_PUJA_TYPES = new Set<PujaRitualType>(["standard", "pitru", "dosh", "festival"]);

const normalizeDestination = (value: unknown): TirthDestination => {
  const slug = String(value || "").trim().toLowerCase() as TirthDestination;
  return VALID_DESTINATIONS.has(slug) ? slug : "kashi";
};

const normalizeCategory = (value: unknown): PujaCategorySlug => {
  const slug = String(value || "").trim().toLowerCase() as PujaCategorySlug;
  return VALID_CATEGORIES.has(slug) ? slug : "personalized-sankalp-puja";
};

const normalizePackage = (raw: Record<string, unknown>, fallbackPrice: number): PujaOfferingPackage => ({
  id: String(raw.id || "pkg-std"),
  name: String(raw.name || "Standard Seva"),
  hindiName: typeof raw.hindiName === "string" && raw.hindiName ? raw.hindiName : undefined,
  price: Number(raw.price || fallbackPrice || 1100),
  inPersonPrice: typeof raw.inPersonPrice === "number" ? raw.inPersonPrice : undefined,
  description: String(raw.description || ""),
  features: Array.isArray(raw.features) ? raw.features.map((item) => String(item)) : [],
  recommended: Boolean(raw.recommended),
});

export function normalizePujaOffering(raw: Record<string, unknown>): PujaOffering {
  const slug = String(raw.slug || raw.id || "").trim();
  const onlinePrice = Number(raw.onlinePrice || raw.startingPrice || 1100);
  const inPersonPrice = Number(raw.inPersonPrice || onlinePrice);
  const startingPrice = Number(raw.startingPrice || onlinePrice);
  const categorySlug = normalizeCategory(raw.categorySlug || raw.category);
  const pujaTypeRaw = String(raw.pujaType || "standard").trim().toLowerCase() as PujaRitualType;
  const packages = Array.isArray(raw.packages) && raw.packages.length > 0
    ? raw.packages.map((pkg) => normalizePackage((pkg || {}) as Record<string, unknown>, startingPrice))
    : [
        {
          id: "individual",
          name: "Single Devotee Seva",
          price: startingPrice,
          description: "Individual Sankalp puja booking.",
          features: [],
          recommended: true,
        },
      ];

  const rituals = Array.isArray(raw.rituals)
    ? raw.rituals.map((step) => ({
        title: String((step as { title?: unknown })?.title || ""),
        desc: String((step as { desc?: unknown })?.desc || ""),
      }))
    : [];

  const faqs = Array.isArray(raw.faqs)
    ? raw.faqs.map((item) => ({
        q: String((item as { q?: unknown })?.q || ""),
        a: String((item as { a?: unknown })?.a || ""),
      }))
    : [];

  return {
    id: slug,
    slug,
    title: String(raw.title || ""),
    hindiTitle: String(raw.hindiTitle || ""),
    temple: String(raw.temple || ""),
    destination: normalizeDestination(raw.destination),
    categorySlug,
    category: categorySlug,
    pujaType: VALID_PUJA_TYPES.has(pujaTypeRaw) ? pujaTypeRaw : "standard",
    fixedFestivalDate: typeof raw.fixedFestivalDate === "string" && raw.fixedFestivalDate ? raw.fixedFestivalDate : undefined,
    duration: String(raw.duration || "45-60 Mins"),
    startingPrice,
    onlinePrice,
    inPersonPrice,
    includesPrasad: raw.includesPrasad !== false,
    description: String(raw.description || ""),
    deity: String(raw.deity || ""),
    deityMantra: String(raw.deityMantra || ""),
    deityHindiName: String(raw.deityHindiName || ""),
    benefits: Array.isArray(raw.benefits) ? raw.benefits.map((item) => String(item)) : [],
    samagri: Array.isArray(raw.samagri) ? raw.samagri.map((item) => String(item)) : [],
    rituals,
    packages,
    prasadSummary: String(raw.prasadSummary || ""),
    prasadItems: Array.isArray(raw.prasadItems) ? raw.prasadItems.map((item) => String(item)) : [],
    shastriAuthority: String(raw.shastriAuthority || ""),
    whatsappProofTime: String(raw.whatsappProofTime || "Within 24 hours"),
    mantraCount: String(raw.mantraCount || ""),
    image: typeof raw.image === "string" && raw.image.trim() ? raw.image.trim() : "/hero_kashi_temple.jpg",
    tags: Array.isArray(raw.tags) ? raw.tags.map((item) => String(item)) : [],
    tag: String(raw.tag || ""),
    faqs,
  };
}

export async function fetchPujas(signal?: AbortSignal): Promise<PujaOffering[]> {
  try {
    const response = await fetch(`${apiPath()}?limit=100`, { cache: "no-store", signal });
    if (!response.ok) return [];
    const result = (await response.json()) as {
      success?: boolean;
      data?: { items?: Record<string, unknown>[] };
    };
    if (!result?.success || !Array.isArray(result.data?.items)) return [];
    return result.data.items.map(normalizePujaOffering).filter((item) => Boolean(item.slug && item.title));
  } catch {
    return [];
  }
}

export async function fetchPujaBySlug(slug: string): Promise<PujaOffering | undefined> {
  try {
    const response = await fetch(`${apiPath()}/${encodeURIComponent(slug)}`, { cache: "no-store" });
    if (response.ok) {
      const result = (await response.json()) as {
        success?: boolean;
        data?: Record<string, unknown>;
      };
      if (result?.success && result.data) {
        return normalizePujaOffering(result.data);
      }
    }
  } catch {
    // Fall back to static catalogue if the backend endpoint is unavailable.
  }
  return getPujaById(slug) || ALL_PUJAS.find((item) => item.slug === slug);
}

export async function submitPujaEnquiry(request: PujaEnquiryRequest): Promise<string> {
  const body = JSON.stringify(request);
  const key = await getRequestKey(body);
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${apiPath()}/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body,
      signal: controller.signal,
    });
    const result = await response.json().catch(() => null);
    if (
      !response.ok || result?.success !== true || typeof result.data?.enquiryId !== "string" ||
      !result.data.enquiryId
    ) {
      const message = response.status >= 400 && response.status < 500 && typeof result?.message === "string"
        ? result.message
        : "We couldn’t send your enquiry. Please try again.";
      throw new Error(message);
    }
    clearEnquiryAttempt();
    return result.data.enquiryId;
  } catch (error) {
    if (error instanceof TypeError || (error instanceof Error && error.name === "AbortError")) {
      throw new Error("We couldn’t send your enquiry. Please try again.");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
