# RPCDEN

A fast, mobile-first, poker-themed qualification page for visitors arriving from Instagram and Facebook ads.

**The flow:** visitor lands on `rpcden.divdev.in` → "Do you know how to play Poker?"

- **YES** → confirms they are 18+ and legally allowed to take part → redirected straight to your WhatsApp chat (`window.location.replace`, no loading screen).
- **NO** → polite rejection screen with a subtle Back button.
- Eligibility not confirmed → no redirect, ever.

No login, no database, no paid services. Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4, Lucide icons and Motion.

---

## Project structure

```
rpcden/
├── .env.example                 # copy to .env.local
├── next.config.ts               # security headers
├── postcss.config.mjs           # Tailwind v4
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── app/
    │   ├── layout.tsx           # fonts, SEO metadata, shell, consent banner
    │   ├── page.tsx             # hero + qualification card
    │   ├── globals.css          # design tokens, felt texture, motion rules
    │   ├── icon.svg             # favicon
    │   ├── opengraph-image.tsx  # social share image (generated)
    │   ├── robots.ts
    │   ├── sitemap.ts
    │   ├── fonts/               # self-hosted Bodoni Moda + Manrope (woff2)
    │   ├── privacy/page.tsx
    │   ├── terms/page.tsx
    │   └── responsible-play/page.tsx
    ├── components/
    │   ├── Qualifier.tsx        # the YES / NO / eligibility / redirect flow
    │   ├── Hand.tsx             # A♠ K♠ dealt-in hero moment
    │   ├── PlayingCard.tsx
    │   ├── PokerChip.tsx
    │   ├── Background.tsx       # felt, table rail, drifting chips (pure CSS)
    │   ├── Header.tsx
    │   ├── Footer.tsx
    │   ├── LegalPage.tsx
    │   ├── Analytics.tsx        # landing-view event + consent banner
    │   └── MotionProvider.tsx   # lazy Motion + reduced-motion support
    └── lib/
        ├── config.ts            # site name, URL, year
        ├── whatsapp.ts          # builds the wa.me URL from env vars
        └── analytics.ts         # consent-aware event tracker (Meta Pixel)
```

---

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local     # then edit .env.local
npm run dev                    # http://localhost:3000
```

Other commands:

```bash
npm run typecheck   # TypeScript check
npm run build       # production build
npm start           # serve the production build
```

> **TypeScript version:** this project pins TypeScript 5.x. Next.js 15 does not yet work with TypeScript 7, so don't upgrade it until Next.js officially supports it.

---

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Yes | International format, digits only, no `+` or spaces. India: `91XXXXXXXXXX`. |
| `NEXT_PUBLIC_WHATSAPP_MESSAGE` | No | Pre-filled first message in the chat. |
| `NEXT_PUBLIC_META_PIXEL_ID` | No | Digits only. Empty = analytics fully off. |
| `NEXT_PUBLIC_SITE_URL` | No | Defaults to `https://rpcden.divdev.in`. Used for SEO and the sitemap. |

**Important**

- `NEXT_PUBLIC_*` values are baked into the build. **After changing any of them, redeploy.**
- `919876543210` is a placeholder. In production builds it is **refused on purpose**: the visitor sees "WhatsApp isn't available right now" instead of being sent to a number you don't own. Set your real number before going live.
- These values are public by design (they end up in the browser). Never put secrets in `NEXT_PUBLIC_*` variables. This project has no secrets.

---

## Analytics and consent (optional)

Events tracked: landing viewed, YES selected, NO selected, eligibility confirmed, WhatsApp redirect clicked.

- Set `NEXT_PUBLIC_META_PIXEL_ID` to enable. Leave it empty and nothing loads, no banner shows.
- When enabled, a small consent banner appears. **The Meta Pixel loads only after the visitor taps Accept.** Events fired before the choice are held in memory, then sent on Accept or discarded on Decline.
- Only event names are sent. No personal data is collected on the site.
- In Meta Events Manager you will see custom events (`LandingViewed`, `YesSelected`, `NoSelected`, `EligibilityConfirmed`, `WhatsAppRedirectClicked`). Standard conversion events (e.g. `Contact`) are not fired automatically — map custom events in Ads Manager if needed.
- To add another provider (GA4, PostHog…), implement the small `Provider` type in `src/lib/analytics.ts`.

Consent banners and cookie rules vary by country. Check what applies to your audience.

---

## Customising

| What | Where |
| --- | --- |
| Headline, button text, rejection copy | `src/app/page.tsx`, `src/components/Qualifier.tsx` |
| Colours | `@theme` block in `src/app/globals.css` |
| Eligibility wording | `src/components/Qualifier.tsx` (checkbox label) |
| Legal pages | `src/app/privacy`, `terms`, `responsible-play` |
| Site name, year, "last updated" date | `src/lib/config.ts` |

---

## Deploy to Vercel

### Option A: from GitHub (recommended)

1. Create a GitHub repository and push this folder:
   ```bash
   git init
   git add .
   git commit -m "RPCDEN landing page"
   git branch -M main
   git remote add origin https://github.com/<you>/rpcden.git
   git push -u origin main
   ```
   (`.env.local` and `node_modules` are git-ignored.)
2. On [vercel.com](https://vercel.com) → **Add New… → Project** → import the repo. Vercel detects Next.js automatically; keep the defaults.
3. Open **Environment Variables** and add (for Production, and Preview if you want to test there):
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` = your real number
   - `NEXT_PUBLIC_WHATSAPP_MESSAGE` = optional
   - `NEXT_PUBLIC_META_PIXEL_ID` = optional
   - `NEXT_PUBLIC_SITE_URL` = `https://rpcden.divdev.in`
4. Click **Deploy**.

### Option B: Vercel CLI

```bash
npm i -g vercel
vercel login
vercel                                   # first (preview) deploy, answer the prompts
vercel env add NEXT_PUBLIC_WHATSAPP_NUMBER production
vercel --prod                            # deploy to production
```

---

## Connect `rpcden.divdev.in`

1. In Vercel: **Project → Settings → Domains → Add** → enter `rpcden.divdev.in`.
2. Vercel shows the DNS record to create. At the DNS provider for `divdev.in`, add:

   | Type | Name / Host | Value |
   | --- | --- | --- |
   | `CNAME` | `rpcden` | `cname.vercel-dns.com` (or the exact value Vercel shows you; use that one if it differs) |

   - Some DNS panels want the full name `rpcden.divdev.in`, others just `rpcden`.
   - On Cloudflare, set the record to **DNS only** (grey cloud), at least until Vercel shows the domain as valid.
   - If `divdev.in` already uses Vercel's nameservers, no record is needed. Vercel configures it for you.
3. Wait a few minutes (sometimes up to an hour). Check with:
   ```bash
   dig +short CNAME rpcden.divdev.in
   ```
4. When the Domains page shows **Valid Configuration**, Vercel issues the HTTPS certificate automatically.
5. Make sure `NEXT_PUBLIC_SITE_URL` is `https://rpcden.divdev.in`, then redeploy once.

---

## Test before spending on ads

1. Open the live URL on your phone. Tap YES, tick the box, confirm. WhatsApp should open with your chat.
2. Check the NO path, and "I'm not eligible", neither should ever open WhatsApp.
3. **Test inside Instagram and Facebook.** Send the link to yourself in a DM and open it from there (that uses the same in-app browser your ad visitors will use).
4. If analytics is on, accept the banner and confirm events in Meta Events Manager → Test events.

---

## Before you run ads: checklist

- **Local law.** Whether and how poker can be offered or advertised differs by country and, in India, by state. Get proper legal advice for the places you target. Nothing in this site claims licensing, prizes or legal availability, and you should keep it that way unless you can back it up.
- **Meta advertising policy.** Meta restricts ads related to gambling and real-money gaming and generally requires prior written permission. Check the current rules and your ad account's eligibility before launching.
- **Legal pages are starting points, not legal advice.** Have them reviewed, and add your business name and a contact method.
- **Replace the placeholder WhatsApp number** and redeploy.

---

## Performance and accessibility notes

- Static pages, self-hosted fonts (about 50 KB total), no images to download. Backdrop, felt and chips are CSS/SVG.
- Animations are transform/opacity only. Motion is loaded lazily and trimmed (`LazyMotion`). Background blur is applied only on larger screens.
- `prefers-reduced-motion` is respected: the card deal becomes a simple fade and the drifting background stops.
- Full keyboard use, visible focus rings, a skip link, labelled form controls, and focus moves to the new heading after each step.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| "WhatsApp isn't available right now" | `NEXT_PUBLIC_WHATSAPP_NUMBER` is missing, malformed, or still the placeholder. Fix it and **redeploy**. |
| Changed an env var but nothing changed | `NEXT_PUBLIC_*` values are build-time. Redeploy. |
| Consent banner never shows | Normal when `NEXT_PUBLIC_META_PIXEL_ID` is empty or not digits-only. |
| Build fails with `fileExists` error | TypeScript got upgraded past 5.x. Run `npm i -D typescript@5`. |
"# landingpage" 
