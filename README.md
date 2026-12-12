# UFUQ STEEL — website

Bilingual (English / Arabic, full RTL) website for UFUQ STEEL (أُفُق الستيل), Jeddah.
Built with Next.js (App Router, static export), TypeScript, Tailwind CSS, GSAP (ScrollTrigger, SplitText, DrawSVG) and Lenis.

- `/en/` — English · `/ar/` — Arabic · `/` redirects to the visitor's saved or preferred language.
- The output is plain static files (`out/`), so it can be hosted anywhere.

---

## 1. Run it locally

Requirements: **Node.js 20 or newer** (tested with Node 22) and npm.

```bash
npm install
cp .env.example .env        # then fill in the values (see §5)
npm run dev                 # http://localhost:3000/en/
```

The first `dev` or `build` converts all photos to AVIF/WebP (about 2 minutes once; later runs only process changed files).

| Command | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build → static site in `out/` |
| `npm run start` | Serves `out/` locally to preview the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run images` | Regenerate optimised images only |

---

## 2. Change the text

**All copy lives in `content/content.json`** — English and Arabic side by side (`{ "en": "…", "ar": "…" }`).
Edit it and rebuild; no code changes are needed.

| Part of the file | Used for |
|---|---|
| `company`, `contact` | Name, registration data, phone, WhatsApp, email, address |
| `sections.<name>` | Copy for each page section (hero, about, services, hse, contact…) |
| `visionMission`, `coreValues` | Vision / mission cards and the 5 value cards |
| `products` | The 15 product tiles and modal text |
| `gallery` | Our-work photos and captions |
| `whyUs`, `tickerItems` | "Why us" points and the scrolling service band |
| `stats` | The count-up numbers in the About section |
| `seo` | Page title and meta description per language |
| `ui` | Small interface strings (buttons, form messages, labels) |

Keep the rule from the brief: only the company phone, WhatsApp and `info@ufuqsteel.com` — never personal names or numbers.

---

## 3. Add product photos

11 products still show the branded steel placeholder. To add a photo:

1. Save it as **`assets/products/<slug>.jpg`** (landscape, at least 1280 px wide is best).
2. Run `npm run build` (or restart `npm run dev`).

The image script creates the AVIF/WebP sizes and the tile and modal switch from the placeholder to the photo automatically.

Slugs still waiting for a photo:
`stairs`, `canopies`, `armored-doors`, `manhole-covers`, `roofing`, `signs`, `aluminium`, `enclosures`, `scaffolding`, `garage-doors`, `retail`.

Other photos are in `assets/photos/` (referenced from `content.json → gallery`). Logos are in `assets/logo/`; favicons and the Open Graph image (`og-image.jpg`, 1200×630) are generated from them.

---

## 4. Contact form

The form posts to **Web3Forms**, which delivers to the mailbox the access key was created for.

1. Create the `info@ufuqsteel.com` mailbox.
2. Go to <https://web3forms.com>, enter `info@ufuqsteel.com` and copy the access key you receive by email.
3. Put it in `.env` as `NEXT_PUBLIC_FORM_KEY=…` (or in your host's environment variables) and rebuild.
4. Send a test message from the live site and confirm it arrives.

Without a key, the form does not pretend to send: it shows "Online sending is not available yet" and points visitors to phone / WhatsApp.
The "Send on WhatsApp" button always works — it opens `wa.me/966567760671` with the form text pre-filled.
A hidden honeypot field (`botcheck`) filters simple spam bots.

---

## 5. Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_FORM_KEY` | Web3Forms access key (see §4) |
| `NEXT_PUBLIC_SITE_URL` | Public URL, e.g. `https://ufuqsteel.com` — used for canonical links, hreflang, sitemap, Open Graph and JSON-LD |
| `NEXT_PUBLIC_BASE_PATH` | Optional. Only if the site lives in a sub-folder (e.g. `/preview`); leave empty for a domain root |
| `NEXT_PUBLIC_IMG_AVIF` | Optional. Set to `off` to serve WebP images only |

These values are baked in at build time, so rebuild after changing them.

---

## 6. Deploy

`npm run build` produces a complete static site in **`out/`**.

- **Vercel / Netlify:** import the project; build command `npm run build`, output directory `out`. Add the two environment variables in the dashboard.
- **Hostinger / cPanel / any web host:** run `npm run build` locally, then upload the *contents* of `out/` into `public_html/` (or the domain's root folder).

Notes:
- URLs end with a slash (`/en/`, `/ar/`); every page is a folder with an `index.html`, so no server rewrites are needed. `404.html` is the not-found page.
- Make sure the host serves files **compressed (gzip or Brotli)** and caches `/_next/static/` for a long time — most hosts do by default. On Apache/cPanel you can enable `mod_deflate` in `.htaccess`.
- After deploying, submit `https://<your-domain>/sitemap.xml` in Google Search Console.

---

## 7. Project layout

```
app/                Routes: [locale]/ (en, ar), (root)/ redirect, sitemap, robots, 404
components/         One component per section, plus Motion.tsx (all GSAP / Lenis animation)
content/            content.json — all text and company data
lib/                Typed content loader, i18n helpers, image helpers
assets/             Source logos and photos (originals)
scripts/            build-images.mjs (sharp: AVIF/WebP sizes, favicons, OG image)
public/             Generated images (do not edit by hand)
```

Animations follow the brief: all of them are switched off when the visitor's system asks for reduced motion, and pinning/parallax are disabled below 768 px.

---

## 8. Still open (owner)

- Product photos for the 11 slugs listed in §3.
- The `info@ufuqsteel.com` mailbox and the Web3Forms key — then send a real test message.
- An exact Google Maps location for the Industrial Zone, Jeddah workshop (a map can then be embedded in Contact).
