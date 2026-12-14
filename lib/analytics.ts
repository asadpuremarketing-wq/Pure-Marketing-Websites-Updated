/**
 * GA4 conversion events. gtag is loaded in app/layout.tsx; calls are no-ops
 * when it isn't available (ad blockers, local dev before the script loads).
 *
 * Mark `generate_lead` and `book_call` as key events (conversions) in
 * GA4 > Admin > Events so they can be imported into Google Ads.
 */
type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: GtagParams) => void;
  }
}

export function trackEvent(name: string, params: GtagParams = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, { page_path: window.location.pathname, ...params });
}

/** A contact or proposal form was submitted successfully. */
export function trackLead(form: string, service?: string) {
  trackEvent("generate_lead", { form_name: form, service: service || "not specified" });
}
