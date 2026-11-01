"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  analyticsEnabled,
  initAnalytics,
  setConsent,
  trackLandingOnce,
  type Consent,
} from "@/lib/analytics";
import { RESET_EVENT } from "@/components/CookiePreferences";

/**
 * Fires the "landing viewed" event and, only when a Meta Pixel is configured,
 * shows a small consent banner. Renders nothing otherwise.
 */
export function Analytics() {
  const [decision, setDecision] = useState<Consent | "loading">("loading");

  useEffect(() => {
    setDecision(initAnalytics());
    trackLandingOnce();

    const onReset = () => setDecision("unknown");
    window.addEventListener(RESET_EVENT, onReset);
    return () => window.removeEventListener(RESET_EVENT, onReset);
  }, []);

  if (!analyticsEnabled || decision !== "unknown") return null;

  const choose = (value: "granted" | "denied") => {
    setConsent(value);
    setDecision(value);
  };

  return (
    <>
      {/* Spacer so short screens can scroll the card above the banner. */}
      <div aria-hidden="true" className="h-28 shrink-0" />
      <div
        role="region"
        aria-label="Analytics consent"
        className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-lg rounded-xl border border-gold/30 bg-[#0c1412]/95 p-3 text-xs shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9)]"
      >
        <p className="leading-relaxed text-paper/90">
          We use Meta Pixel (ID configured for this site) to measure ad
          performance. It may set cookies and receive anonymous interaction
          events (such as button choices). No personal details are typed into
          this site.{" "}
          <Link
            href="/privacy"
            className="text-gold underline underline-offset-2"
          >
            Privacy Policy
          </Link>
        </p>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => choose("granted")}
            className="min-h-10 flex-1 rounded-lg bg-jade px-4 text-sm font-semibold text-ink transition hover:bg-[#12dba9]"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => choose("denied")}
            className="min-h-10 flex-1 rounded-lg border border-white/20 px-4 text-sm font-semibold text-paper/90 transition hover:border-gold/70"
          >
            Decline
          </button>
        </div>
      </div>
    </>
  );
}
