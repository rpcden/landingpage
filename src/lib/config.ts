export const SITE = {
  name: "RPCDEN",
  tagline: "A Community for Poker Enthusiasts",
  description:
    "Connect with people who enjoy poker strategy, recreational gameplay and learning together.",
  /** Shown on the landing page — must match how the community actually operates. */
  recreationalDisclosure:
    "RPCDEN is intended for free recreational participation. No deposits, entry fees, wagering, cash prizes or monetary rewards are offered.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://rpcden.divdev.in").replace(
    /\/+$/,
    "",
  ),
  year: 2026,
  legalUpdated: "1 November 2026",
} as const;
