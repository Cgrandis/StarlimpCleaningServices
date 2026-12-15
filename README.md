# 🧹 Starlimp Cleaning Services (Web App)

A modern, fast, and SEO-optimized website for **Starlimp Cleaning Services**, a family-run professional domestic and commercial cleaning business based in Peterborough, Cambridgeshire.

Built with Next.js 15 (App Router), TypeScript, and Tailwind CSS.

---

## ⚡ Tech Stack

* **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Fonts:** `next/font` (Geist Sans & Geist Mono)
* **SEO:** JSON-LD Structured Data (`Schema.org` LocalBusiness) & Next.js Metadata API

---

## ✨ Features

* **Instant Quote / Contact Modal:** Accessible conversion modal triggering WhatsApp direct messaging or phone calls from both the Navbar and site CTAs.
* **Local SEO Engine:** Integrated Schema.org `LocalBusiness` structured data in the root layout to maximize ranking in Peterborough & East England local search results.
* **Modular Services Grid:** Configurable service showcase with toggleable/commented service modules (e.g., End of Tenancy, Deep Clean, Office Cleaning).
* **Fully Responsive:** Mobile-first design tailored for all device viewports.
* **Performance Optimized:** Static & Server-Side Rendering (SSR) via Next.js App Router with automatic image optimization.

---
📄 License
Private repository for Starlimp Cleaning Services. All rights reserved.

---

## 📈 Tracking & Google Ads setup

Tracking is off until a Google Tag Manager container ID is set. Once `NEXT_PUBLIC_GTM_ID` is set (see `.env.example`), the site:

* Loads GTM with **Google Consent Mode v2**: ads and analytics storage are denied by default and only granted when the visitor clicks **Accept** in the cookie banner (UK GDPR / PECR). Visitors can change their choice via **Cookie Settings** in the footer.
* Pushes these events to the `dataLayer`:

| Event | When | Parameters |
|---|---|---|
| `contact_click` | Any WhatsApp or phone click, anywhere on the site | `contact_method` (`whatsapp` / `phone`), `cta_location` (`quote_modal`, `navbar`, `mobile_bar`, `footer`, `final_cta`), `page_path`, plus any `utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid` from the landing URL |
| `quote_modal_open` | The quote modal is opened | `page_path` |

* Keeps the landing page's campaign parameters for the visit and adds a short reference to the WhatsApp message, e.g. `(Ref: google/end-of-tenancy)`, so WhatsApp leads can be matched to campaigns.

### Steps in GTM

1. Create a GTM container and set its ID in `NEXT_PUBLIC_GTM_ID` on Vercel, then redeploy.
2. Add the **Google tag** (GA4 + Google Ads) firing on *Initialization – All Pages*.
3. Create Data Layer Variables for `contact_method`, `cta_location` and `page_path`.
4. Create a **Custom Event trigger** on `contact_click`, and optionally split it with `contact_method equals whatsapp` / `phone`.
5. Add a **Google Ads Conversion Tracking** tag (one conversion action per method is recommended: *WhatsApp click*, *Phone click*) on those triggers, and a GA4 event `generate_lead` with the same parameters.
6. Optional: **Meta Pixel** with a `Contact` event on the same trigger (use a template that supports Consent Mode).
7. For phone calls, add the **Google Ads "Calls from website"** conversion (Google forwarding number). It swaps the number shown on the site; the number appears as `07344 979040` everywhere.
8. Check everything in GTM **Preview** mode before publishing, then use **Tag Assistant** to confirm consent behaves correctly.

### Recommended UTMs

Use `utm_source=google&utm_medium=cpc&utm_campaign=<service>` in the ads' final URL suffix (e.g. `end-of-tenancy`, `after-builders`). Keep auto-tagging (`gclid`) on in Google Ads.

### Privacy policy

Once tracking is live, the Privacy Policy should mention Google Analytics, Google Ads and (if used) the Meta Pixel, and the cookie consent choice.
