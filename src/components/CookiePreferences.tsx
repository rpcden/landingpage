"use client";

import { analyticsEnabled, resetConsentChoice } from "@/lib/analytics";

const RESET_EVENT = "rpcden:consent-reset";

/** Lets visitors reopen the analytics consent banner after a choice. */
export function CookiePreferences() {
  if (!analyticsEnabled) return null;

  const reopen = () => {
    resetConsentChoice();
    window.dispatchEvent(new Event(RESET_EVENT));
  };

  return (
    <button
      type="button"
      onClick={reopen}
      className="inline-block py-2 transition-colors hover:text-paper"
    >
      Cookie choices
    </button>
  );
}

export { RESET_EVENT };
