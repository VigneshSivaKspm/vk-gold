# VK GOLD — Setup & Deployment Guide

## 1. Architecture Summary

- **Framework**: React 19 + Vite 7 with strict TypeScript and React Router
- **Rendering**: `npm run build` prerenders all 24 pages to static HTML (plus `404.html`, `sitemap.xml` and `robots.txt`) into `dist/`; React then takes over for instant in-app navigation
- **Server**: `server/` is a small Node server (built to `dist-server/`) that serves `dist/` with compression and security headers, and handles `POST /api/enquiries`. `npm run dev` serves the same API.
- **Styling & Theme**: Tailwind CSS v4 configured with VK GOLD's light-theme editorial palette (`#FFFCF5` Ivory White, `#F8F2E7` Warm Cream, `#420F1D` Royal Burgundy, `#C49A45` Premium Gold, `#E7D1A2` Champagne Gold, `#201C1A` Charcoal)
- **Motion & Scroll** (kept light so the site stays smooth):
  - Native browser scrolling; no smooth-scroll library
  - CSS animations and transitions, plus `IntersectionObserver` for scroll reveals (`src/components/ui/Reveal.tsx`); effects are reduced to near-zero when `prefers-reduced-motion: reduce`
  - Avoid adding `backdrop-blur`, large `blur-*` filters, or per-frame React state updates
- **Bilingual Support**: Full English (`/`) and Tamil (`/ta`) prerendered routes with localized metadata, `hreflang` tags, `<html lang="en|ta">`, and persistent language selection (`localStorage` + cookie). Each language is downloaded only when needed.
- **Adding a page**: add its key to `RouteKey` (`src/types`), its path to `src/lib/routes.ts`, and its component to `src/routes.tsx`.

---

## 2. Environment Configuration

`VITE_*` values are public and are built into the site, so **rebuild after changing them**. Secrets (`ENQUIRY_*`, `RESEND_API_KEY`) must never use the `VITE_` prefix; the server reads them when it starts.
Copy `.env.example` to `.env.local` (or configure secrets in your hosting provider's environment settings):

```bash
cp .env.example .env.local
```

### Brand Contact & Policy Flags (Optional until verified)

Unset variables cleanly omit unverified UI actions (for example, the floating WhatsApp action is hidden until `VITE_WHATSAPP_NUMBER` is set):

- `VITE_SITE_URL`: Canonical origin (default `https://www.vkgold.com`)
- `VITE_CONTACT_PHONE`: Verified phone number (e.g., `+91 9XXXXXXXXX`)
- `VITE_WHATSAPP_NUMBER`: Verified WhatsApp number with country code (e.g., `919XXXXXXXXX`)
- `VITE_CONTACT_EMAIL`: Verified enquiry email address
- `VITE_OFFICE_ADDRESS_EN` / `VITE_OFFICE_ADDRESS_TA`: Verified branch/office address
- `VITE_BUSINESS_HOURS_EN` / `VITE_BUSINESS_HOURS_TA`: Verified operating hours
- `VITE_CONFIRMED_SERVICE_LOCATIONS_EN` / `VITE_CONFIRMED_SERVICE_LOCATIONS_TA`: Comma-separated confirmed cities/districts
- `VITE_INSTAGRAM_URL` / `VITE_FACEBOOK_URL` / `VITE_YOUTUBE_URL`: Verified social URLs
- `VITE_CONSULTATION_IS_FREE`: Set to `"true"` **only** if VK GOLD confirms consultations carry no fee; otherwise CTAs render `"Request a Consultation"` / `"ஆலோசனை கோரவும்"`.

### Lead / Enquiry Delivery Backend (Required for live form submissions)

The `POST /api/enquiries` route validates inputs with Zod, enforces Indian mobile validation, blocks honeypot spam, prevents duplicate submissions, applies IP rate limiting, and **does not simulate fake success** if no backend delivery credential is configured (`503 BACKEND_NOT_CONFIGURED`).

Configure **either** Option A or Option B in production:

- **Option A — Webhook / CRM Adapter**:
  - `ENQUIRY_WEBHOOK_URL`: HTTPS endpoint receiving signed JSON enquiry payloads
  - `ENQUIRY_WEBHOOK_SECRET`: Optional HMAC-SHA256 secret (sent as `X-VKGold-Signature`)
- **Option B — Resend Email Adapter**:
  - `RESEND_API_KEY`: Your Resend server API key
  - `ENQUIRY_RECIPIENT_EMAIL`: Destination inbox for consultation leads
  - `ENQUIRY_FROM_EMAIL`: Verified sender identity

---

## 3. Pre-Launch Review Checklist (Mandatory)

Before public commercial launch, the business owner and qualified legal counsel must review and finalize:

1. Draft **Privacy Policy** (`/privacy-policy` & `/ta/privacy-policy`) including legal entity name, retention period, and grievance officer contact details per Indian DPDP Act requirements.
2. Draft **Terms & Conditions** (`/terms-and-conditions` & `/ta/terms-and-conditions`) confirming service role disclosures and advisory boundaries.
3. Verified business contact details, confirmed service locations, and genuine verified client testimonials (if any; `src/config/brand.ts` defaults `verifiedTestimonials` to `[]`).
4. Live `ENQUIRY_WEBHOOK_URL` or `RESEND_API_KEY` tested end-to-end.

---

## 4. Local Development & Verification Commands

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev        # development server, usually http://localhost:5173
npm run typecheck
npm run lint
npm test
npm run build
npm run start      # production server on http://localhost:3000 (set PORT to change)
```

`npm run start` loads `.env` and then `.env.local` if they exist.

---

## 5. Hosting

- **Node host (recommended)**: install, run `npm run build`, then `npm run start`. Keep `dist/` and `dist-server/` together.
- **Static-only host**: uploading `dist/` serves every page, but **the enquiry form will not work** because there is no server for `/api/enquiries`. The server's security headers must also be configured on the host.
- **Serverless host**: `handleEnquiry` in `server/enquiry-handler.ts` takes a standard `Request` and returns a `Response`; it needs a platform-specific function wrapper (not included). Rate limiting and duplicate detection are held in memory, so they are per server instance.
