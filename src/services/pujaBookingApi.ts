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
