# Centscape

A lightweight Expo + React Native app for tracking a personal savings goal and a wishlist of items you want to buy later. It stores wishlist data locally on the device and provides a simple dashboard with progress toward a goal.

## Status

- No backend yet: metadata previews are currently mocked. I’m still researching how to reliably fetch and parse Open Graph (OG) tags, oEmbed, and Twitter/X IDs. Multiple CDN/CORS blockers make client‑side scraping impractical, so a small backend (or third‑party metadata service) is likely needed.

## Features

- Dashboard: shows saved amount, goal, and a progress bar.
- Wishlist: add items by URL; items are stored locally via AsyncStorage.
- Item cards: show title, site name, image placeholder, and price.
- Mocked previews: a temporary fake preview wrapper simulates metadata until a backend exists.

## Tech Stack

- Expo Router + React Native (TypeScript)
- AsyncStorage for on‑device persistence
- Jest + jest-expo for tests

## Getting Started

- Prerequisites: Node 18+, npm or yarn, and the Expo CLI tooling.
- Install: `npm install`
- Run (choose one):
  - `npm run ios` – iOS simulator
  - `npm run android` – Android emulator
  - `npm run web` – Web
  - `npm start` – Expo Dev Tools
- Tests: `npm test`

## Project Structure

- `app/index.tsx`: Dashboard with progress and wishlist list.
- `app/add.tsx`: Add-item screen; uses a temporary `fakePreviewAPI`.
- `app/components/ItemCard.tsx`: Compact item display card.
- `app/storage/wishlistStorage.ts`: Load/save wishlist in AsyncStorage with simple migration.
- `app/utils/normalize.ts`: Normalizes URLs (strips hash and UTM params) to avoid duplicates.
- `components/*`: Theming and shared UI helpers.

## Metadata & Embeds (Research Notes)

- Why a backend: Browsers block cross‑origin HTML fetches; many e‑commerce/CDNs block direct scraping. A server (or serverless function) can fetch pages, parse tags, and return safe JSON to the app.
- Targets:
  - Open Graph: parse `og:title`, `og:image`, `og:site_name`, `product:price*` when available.
  - oEmbed: use when sites expose an endpoint; fallback to OG or basic `<title>`.
  - Twitter/X: link previews typically require their API (now paid/limited) or an approved oEmbed flow; plain client‑side scraping usually fails.
- Implementation sketch:
  - API: `POST /preview { url } -> { title, image, price, siteName, sourceUrl }`.
  - Fetch + Parse: Node runtime, `fetch`/`axios` + `cheerio` to parse HTML; respect `robots.txt` and rate limits.
  - Hardening: user‑agent rotation, timeout/retry, size caps, image validation, and a site‑specific allowlist.
  - Caching: hash of normalized URL; cache hits avoid refetching and reduce load.
  - Fallbacks: if blocked or missing tags, return minimal data (hostname, title tag) and a placeholder image.
- Alternatives: consider a third‑party metadata service (e.g., Microlink, Iframely, LinkPreview). These reduce maintenance but may have costs/limits.

## Roadmap

- Replace `fakePreviewAPI` with a real backend for metadata previews.
- Persist settings and savings goals across sessions.
- Allow editing/removing wishlist items; sort/group by site or price.
- Improve accessibility and add basic E2E checks.
- Optional auth + sync across devices (later phase).

## Notes

- This app intentionally runs offline for wishlist management; network calls are deferred until a backend exists.
- If you want, I can scaffold a minimal serverless function (Node + Cheerio) and wire the app to it behind a feature flag.

