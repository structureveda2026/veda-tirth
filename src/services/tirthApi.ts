import { DESTINATIONS, DestinationInfo } from "@/data/tirthData";
import { getApiBaseUrl } from "@/services/prasadApi";

export interface TirthGuideItem extends DestinationInfo {
  location: string;
  temple: string;
  state: string;
  river: string;
  jyotirlingaInfo: string;
  archakaTrust: string;
  darshanTimings: string;
  aartiSchedule: Array<{ name: string; time: string }>;
  howToReach: { air: string; rail: string; road?: string };
  prasadHighlights: string[];
  pujaHref: string;
  chadhavaHref: string;
}

const normalizeDestinationId = (value: unknown): DestinationInfo["id"] => {
  const slug = String(value || "")
    .trim()
    .toLowerCase();
  if (slug === "kashi" || slug === "ayodhya" || slug === "vrindavan" || slug === "haridwar") {
    return slug;
  }
  return "kashi";
};

export const normalizeTirthGuide = (raw: Record<string, unknown>): TirthGuideItem => {
  const slug = String(raw.slug || raw.id || "kashi");
  const howToReach = (raw.howToReach || {}) as Record<string, unknown>;
  const aartiSchedule = Array.isArray(raw.aartiSchedule)
    ? raw.aartiSchedule.map((slot) => ({
        name: String((slot as { name?: unknown }).name || ""),
        time: String((slot as { time?: unknown }).time || ""),
      }))
    : [];

  return {
    id: normalizeDestinationId(slug),
    name: String(raw.name || ""),
    hindiName: String(raw.hindiName || ""),
    mantra: String(raw.mantra || ""),
    tagline: String(raw.tagline || ""),
    description: String(raw.description || ""),
    mainDeity: String(raw.mainDeity || ""),
    heroImage:
      typeof raw.heroImage === "string"
        ? raw.heroImage
        : typeof (raw.heroImage as { url?: unknown } | null)?.url === "string"
          ? String((raw.heroImage as { url: string }).url)
          : String(raw.image || "/hero_kashi_temple.jpg"),
    templesCount: Number(raw.templesCount || 0),
    pilgrimCountYearly: String(raw.pilgrimCountYearly || ""),
    colorTheme: String(raw.colorTheme || "from-amber-700 via-orange-600 to-amber-900"),
    iconName: String(raw.iconName || "Flame"),
    location: String(raw.location || raw.state || ""),
    temple: String(raw.templeName || ""),
    state: String(raw.state || raw.location || ""),
    river: String(raw.river || ""),
    jyotirlingaInfo: String(raw.jyotirlingaInfo || ""),
    archakaTrust: String(raw.archakaTrust || ""),
    darshanTimings: String(raw.darshanTimings || ""),
    aartiSchedule,
    howToReach: {
      air: String(howToReach.air || ""),
      rail: String(howToReach.rail || ""),
      road: typeof howToReach.road === "string" ? howToReach.road : undefined,
    },
    prasadHighlights: Array.isArray(raw.prasadHighlights)
      ? raw.prasadHighlights.map((item) => String(item))
      : [],
    pujaHref: String(raw.pujaHref || "/all-pujas"),
    chadhavaHref: String(raw.chadhavaHref || "/chadhava"),
  };
};

export async function fetchTirthDestinations(): Promise<TirthGuideItem[]> {
  try {
    const response = await fetch(`${getApiBaseUrl()}/veda-tirth/tirthas?limit=100`, {
      cache: "no-store",
    });
    if (!response.ok) return [];
    const payload = (await response.json()) as {
      success?: boolean;
      data?: Record<string, unknown>[];
    };
    if (!payload?.success || !Array.isArray(payload.data)) return [];
    return payload.data.map(normalizeTirthGuide);
  } catch {
    return [];
  }
}

export async function fetchTirthBySlug(slug: string): Promise<TirthGuideItem | null> {
  try {
    const response = await fetch(
      `${getApiBaseUrl()}/veda-tirth/tirthas/${encodeURIComponent(slug)}`,
      { cache: "no-store" },
    );
    if (!response.ok) return null;
    const payload = (await response.json()) as {
      success?: boolean;
      data?: Record<string, unknown>;
    };
    if (!payload?.success || !payload.data) return null;
    return normalizeTirthGuide(payload.data);
  } catch {
    return null;
  }
}

export const FALLBACK_DESTINATIONS = DESTINATIONS;
