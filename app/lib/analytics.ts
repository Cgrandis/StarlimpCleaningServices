// Client-side tracking helpers. Everything goes through the GTM dataLayer;
// Google Ads / GA4 / Meta tags are configured inside the GTM container and
// respect Consent Mode, so nothing here sets cookies by itself.

import { siteConfig } from "@/config/site";

export type ContactMethod = "whatsapp" | "phone";

export const CONSENT_STORAGE_KEY = "starlimp_consent";
export const CONSENT_RESET_EVENT = "starlimp:consent-reset";
const ATTRIBUTION_STORAGE_KEY = "starlimp_attribution";

const ATTRIBUTION_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

type Attribution = Partial<Record<(typeof ATTRIBUTION_PARAMS)[number], string>>;

type DataLayerWindow = Window & { dataLayer?: unknown[] };

function pushToDataLayer(data: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(data);
}

// Same signature as Google's gtag(): it must push the `arguments` object.
export function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
  void args;
}

/** Saves campaign parameters from the landing URL for the rest of the visit. */
export function captureAttribution() {
  if (typeof window === "undefined") return;
  const params = new URLSearchParams(window.location.search);
  const found: Attribution = {};
  for (const key of ATTRIBUTION_PARAMS) {
    const value = params.get(key);
    if (value) found[key] = value.slice(0, 200);
  }
  if (Object.keys(found).length === 0) return;
  try {
    sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(found));
  } catch {
    // Storage unavailable (private mode): attribution is best effort.
  }
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY) || "{}");
  } catch {
    return {};
  }
}

/** Short campaign reference added to the WhatsApp message, e.g. "google/end-of-tenancy". */
export function getCampaignRef(): string {
  const a = getAttribution();
  if (a.utm_source || a.utm_campaign) {
    return [a.utm_source, a.utm_campaign].filter(Boolean).join("/");
  }
  if (a.gclid || a.gbraid || a.wbraid) return "google-ads";
  if (a.fbclid) return "meta-ads";
  return "";
}

export function getWhatsappUrl(): string {
  const base =
    process.env.NEXT_PUBLIC_WHATSAPP_DEFAULT_MSG ||
    "Hello! I would like to get a quote for a cleaning service.";
  const ref = getCampaignRef();
  const msg = ref ? `${base} (Ref: ${ref})` : base;
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/** Fired on every WhatsApp / phone click. Use `contact_click` as the conversion trigger in GTM. */
export function trackContact(method: ContactMethod, location: string) {
  pushToDataLayer({
    event: "contact_click",
    contact_method: method,
    cta_location: location,
    page_path: window.location.pathname,
    ...getAttribution(),
  });
}

/** Micro-conversion: someone opened the quote modal. */
export function trackQuoteModalOpen() {
  pushToDataLayer({
    event: "quote_modal_open",
    page_path: window.location.pathname,
  });
}
