export const SITE = {
  name: "RPCDEN",
  tagline: "Where Strategy Meets the Table.",
  description:
    "RPCDEN is for people who already know how to play Poker. Answer one quick question to continue. Adults 18+ only.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rpcden.divdev.in").replace(
    /\/+$/,
    "",
  ),
  year: 2026,
  legalUpdated: "31 October 2026",
} as const;
