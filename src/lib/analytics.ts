/**
 * Tiny, consent-aware event tracker.
 *
 * - No-ops completely unless NEXT_PUBLIC_META_PIXEL_ID is set.
 * - Nothing is loaded or sent until the visitor accepts the consent banner.
 * - Events fired before the visitor decides are held in memory, then sent on
 *   accept or discarded on decline.
 * - Events carry no personal data: only the event name.
 *
 * To add another provider (GA4, PostHog, ...), implement `Provider` and add
 * it to the `providers` array.
 */

export type AnalyticsEvent =
  | "landing_viewed"
  | "yes_selected"
  | "no_selected"
  | "eligibility_confirmed"
  | "whatsapp_redirect_clicked";

export type Consent = "granted" | "denied" | "unknown";

type Provider = {
  /** Loads the provider's script. Called once, only after consent. */
  load: () => void;
  /** Sends one event. Called only after `load`. */
  send: (event: AnalyticsEvent) => void;
};

const CONSENT_KEY = "rpcden:analytics-consent";
const MAX_BUFFERED = 20;

const rawPixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim();
const PIXEL_ID = /^\d{5,20}$/.test(rawPixelId) ? rawPixelId : "";

type FbqFn = (...args: unknown[]) => void;

const META_EVENT_NAMES: Record<AnalyticsEvent, string> = {
  landing_viewed: "LandingViewed",
  yes_selected: "YesSelected",
  no_selected: "NoSelected",
  eligibility_confirmed: "EligibilityConfirmed",
  whatsapp_redirect_clicked: "WhatsAppRedirectClicked",
};

function createMetaPixelProvider(id: string): Provider {
  return {
    load() {
      if (document.getElementById("meta-pixel")) return;
      const script = document.createElement("script");
      script.id = "meta-pixel";
      // Official Meta Pixel base code. `id` is validated as digits only above.
      script.textContent =
        "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?" +
        "n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;" +
        "n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;" +
        "t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}" +
        "(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');" +
        `fbq('init',${JSON.stringify(id)});fbq('track','PageView');`;
      document.head.appendChild(script);
    },
    send(event) {
      const fbq = (window as unknown as { fbq?: FbqFn }).fbq;
      if (!fbq) return;
      fbq("trackCustom", META_EVENT_NAMES[event]);
      // Custom event only — avoid standard conversion labels that could
      // misrepresent a WhatsApp hand-off as a purchase or signup.
    },
  };
}

const providers: Provider[] = PIXEL_ID ? [createMetaPixelProvider(PIXEL_ID)] : [];

/** True when a Meta Pixel is configured, so the consent banner should show. */
export const analyticsEnabled = providers.length > 0;

let consent: Consent = "unknown";
let landingTracked = false;
const buffer: AnalyticsEvent[] = [];

function dispatch(event: AnalyticsEvent) {
  for (const provider of providers) provider.send(event);
}

export function track(event: AnalyticsEvent) {
  if (process.env.NODE_ENV !== "production") {
    console.debug("[analytics]", event, `(consent: ${consent})`);
  }
  if (!analyticsEnabled || consent === "denied") return;
  if (consent === "unknown") {
    if (buffer.length < MAX_BUFFERED) buffer.push(event);
    return;
  }
  dispatch(event);
}

/** Fires "landing viewed" once per page load (safe under React Strict Mode). */
export function trackLandingOnce() {
  if (landingTracked) return;
  landingTracked = true;
  track("landing_viewed");
}

export function setConsent(next: "granted" | "denied") {
  consent = next;
  try {
    window.localStorage.setItem(CONSENT_KEY, next);
  } catch {
    // Storage can be blocked (private mode, in-app browsers). Ignore.
  }
  if (next === "granted") {
    for (const provider of providers) provider.load();
    buffer.splice(0).forEach(dispatch);
  } else {
    buffer.length = 0;
  }
}

/** Clears the saved choice so the consent banner can be shown again. */
export function resetConsentChoice() {
  consent = "unknown";
  buffer.length = 0;
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    // ignore
  }
}

/** Reads a saved decision (if any) and applies it. Returns the current state. */
export function initAnalytics(): Consent {
  if (!analyticsEnabled) return "denied";
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (stored === "granted" || stored === "denied") {
      setConsent(stored);
      return stored;
    }
  } catch {
    // ignore
  }
  return consent;
}

/**
 * Resolves right away unless analytics is active, in which case it waits a
 * moment (120 ms) so the last event can leave the browser before the page
 * navigates away. Visitors do not notice this.
 */
export function whenFlushed(): Promise<void> {
  if (!analyticsEnabled || consent !== "granted") return Promise.resolve();
  return new Promise((resolve) => setTimeout(resolve, 120));
}
