/**
 * Builds the WhatsApp destination from environment variables.
 *
 * NEXT_PUBLIC_* values are inlined at build time, so each variable must be
 * read with its full literal name (no dynamic lookups).
 *
 * Returns null when the number is missing, malformed, or is still the
 * documented placeholder in a production build. The UI then shows a
 * friendly "unavailable" state instead of sending anyone to the wrong chat.
 */
const PLACEHOLDER_NUMBER = "919876543210";

export function getWhatsAppUrl(): string | null {
  const digits = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );

  // E.164 numbers are 8–15 digits including the country code.
  if (digits.length < 8 || digits.length > 15) return null;

  if (process.env.NODE_ENV === "production" && digits === PLACEHOLDER_NUMBER) {
    return null;
  }

  const base = `https://wa.me/${digits}`;
  const message = (process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ?? "").trim();

  // Prefilled text must honestly describe the community — no prize, betting,
  // or "win" language unless that matches the actual WhatsApp conversation.
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
