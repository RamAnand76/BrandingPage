// Thin wrappers around the ad and analytics tags loaded by <Analytics />.
// Each call is a no-op when a tag is not loaded (no consent, or no ID configured).

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

export const LEAD_SOURCE_KEY = "rhevez-lead-source";
export const LEAD_SENT_KEY = "rhevez-lead-sent";

export const track = (event: string, params: Record<string, unknown> = {}) => {
  window.gtag?.("event", event, params);
  window.fbq?.("trackCustom", event, params);
};

/** UTM tags, click IDs and landing page saved on the first page of the visit. */
export const getLeadSource = (): Record<string, string> => {
  try {
    return JSON.parse(sessionStorage.getItem(LEAD_SOURCE_KEY) || "{}");
  } catch {
    return {};
  }
};
