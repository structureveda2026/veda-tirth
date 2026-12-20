import { getApiBaseUrl } from "@/services/prasadApi";

export interface CashfreeOrderSession {
  paymentSessionId: string;
  orderId?: string;
  mode: "sandbox" | "production";
}

declare global {
  interface Window {
    Cashfree?: (options: { mode: "sandbox" | "production" }) => {
      checkout: (options: {
        paymentSessionId: string;
        redirectTarget?: "_self" | "_modal" | "_blank";
      }) => Promise<{ error?: { message?: string }; paymentDetails?: unknown }>;
    };
  }
}

export async function loadCashfreeSdk(): Promise<boolean> {
  if (typeof window === "undefined") return false;
  if (window.Cashfree) return true;

  return new Promise((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://sdk.cashfree.com/js/v3/cashfree.js"]',
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Cashfree)));
      existing.addEventListener("error", () => resolve(false));
      return;
    }
    const script = document.createElement("script");
    script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Cashfree));
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export async function createCashfreeOrderSession(
  bookingReference: string,
): Promise<CashfreeOrderSession | null> {
  try {
    const response = await fetch(`${getApiBaseUrl()}/payments/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingReference }),
    });
    if (!response.ok) return null;
    const payload = (await response.json()) as {
      success?: boolean;
      data?: { paymentSessionId?: string; orderId?: string };
    };
    if (!payload?.success || !payload.data?.paymentSessionId) return null;
    return {
      paymentSessionId: payload.data.paymentSessionId,
      orderId: payload.data.orderId,
      mode: "sandbox",
    };
  } catch {
    return null;
  }
}

export async function verifyCashfreePayment(bookingReference: string): Promise<boolean> {
  try {
    const response = await fetch(`${getApiBaseUrl()}/payments/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingReference }),
    });
    if (!response.ok) return false;
    const payload = (await response.json()) as { success?: boolean };
    return Boolean(payload?.success);
  } catch {
    return false;
  }
}
