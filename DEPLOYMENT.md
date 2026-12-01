# VK GOLD — Setup & Deployment Guide

## 1. Architecture Summary

- **Framework**: Vite + React 19 + React Router 7 with static route prerendering (`scripts/prerender.mjs`) and a Node production server (`server/index.ts` → `dist-server/index.js`)
- **Styling & Theme**: Tailwind CSS v4 configured with VK GOLD's light-theme editorial palette (`#FFFCF5` Ivory White, `#F8F2E7` Warm Cream, `#4A2F04` / `#7F5305` Deep Bronze, `#D5930F` Premium Gold, `#F9E29A` Champagne Gold, `#201C1A` Charcoal)
- **Self-Hosted Fonts**: `@fontsource/plus-jakarta-sans`
- **Routing & SEO**: English static/SSR routes (`/`, `/about`, `/services`, `/services/gold-loan-redemption`, `/services/gold-loan-re-pledging`, `/services/gold-loan-transfer-assistance`, `/how-it-works`, `/calculator`, `/faq`, `/contact`, `/privacy-policy`, `/terms-and-conditions`) plus prerendered `/404.html`, a generated `/sitemap.xml`, and a static `public/robots.txt`

---

## 2. Environment Configuration

Copy `.env.example` to `.env.local` (or configure secrets in your hosting provider's environment settings):

```bash
cp .env.example .env.local
```

### Brand Contact & Policy Flags (Optional until verified)

Unset variables cleanly omit unverified UI actions (for example, the floating WhatsApp action is hidden until `VITE_WHATSAPP_NUMBER` is set):

- `VITE_SITE_URL`: Canonical origin (default `https://vkgold.in`; if you change it, also update the `Sitemap:` line in `public/robots.txt`)
- `VITE_CONTACT_PHONE`: Verified phone number (e.g., `+91 9XXXXXXXXX`)
- `VITE_WHATSAPP_NUMBER`: Verified WhatsApp number with country code (e.g., `919XXXXXXXXX`)
- `VITE_CONTACT_EMAIL`: Verified enquiry email address
- `VITE_OFFICE_ADDRESS_EN`: Verified branch/office address
- `VITE_BUSINESS_HOURS_EN`: Verified operating hours
- `VITE_CONFIRMED_SERVICE_LOCATIONS_EN`: Comma-separated confirmed cities/districts
- `VITE_INSTAGRAM_URL` / `VITE_FACEBOOK_URL` / `VITE_YOUTUBE_URL`: Verified social URLs
- `VITE_CONSULTATION_IS_FREE`: Set to `"true"` **only** if VK GOLD confirms consultations carry no fee; otherwise CTAs render `"Request a Consultation"`.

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

1. Draft **Privacy Policy** (`/privacy-policy`) including legal entity name, retention period, and grievance officer contact details per Indian DPDP Act requirements.
2. Draft **Terms & Conditions** (`/terms-and-conditions`) confirming service role disclosures and advisory boundaries.
3. Verified business contact details, confirmed service locations, and genuine verified client testimonials (if any; `src/config/brand.ts` defaults `verifiedTestimonials` to `[]`).
4. Live `ENQUIRY_WEBHOOK_URL` or `RESEND_API_KEY` tested end-to-end.

---

## 4. Local Development & Verification Commands

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
npm run start
```
