# UFUQ STEEL — Website Build Brief

You are building the official branding website for **UFUQ STEEL** (شركة أُفُق الستيل), a Saudi-registered steel structures and metal fabrication company in Jeddah. Build it from scratch in this folder. Everything you need is here:

| Path | What it is |
|---|---|
| `content/content.json` | **All copy in English and Arabic**, plus company data, products, gallery, contact. Single source of truth — do not invent facts. |
| `assets/logo/` | `UfuqSteel-logo-full.png` (full-res, transparent), `UfuqSteel-logo-web.png` (800 px, for header/footer), `UfuqSteel-mark.png` (U symbol only), `favicon-192.png` |
| `assets/photos/` | 13 real photos from the company's own workshop |
| `assets/products/` | Photos for 4 of the 15 products (others get a branded placeholder) |
| `reference/index.html` | The current single-file prototype. Use it for structure, copy keys and behaviour — **rebuild, don't copy** its code. |

---

## 1. Hard rules

1. **Bilingual EN / AR with full RTL.** Language switcher in the header. Arabic uses `dir="rtl"` and mirrored layouts (use CSS logical properties: `margin-inline-start`, `inset-inline-end`, etc.). Remember the visitor's language choice.
2. **One contact only:** phone `+966 56 776 0671` (`tel:+966567760671`), WhatsApp `https://wa.me/966567760671`, email `info@ufuqsteel.com`. **Never** show personal names, personal phone numbers or personal email addresses.
3. **Light theme.** White and light-grey backgrounds. Navy is used for text, buttons and one accent band (HSE). No gold, no dark hero.
4. **Talaat Moustafa Group (TMG)** appears as a trusted reference (text only — do not use the TMG logo).
5. The logo artwork reads **"UfuqSteel"**. In text, the company name is **UFUQ STEEL** (Arabic: أُفُق الستيل).
6. Only facts from `content.json`. No invented stats, testimonials, certifications or project names.
7. Every animation must respect `prefers-reduced-motion` (content fully visible, no motion).
8. Fully responsive from 360 px phones to 1920 px desktops; no horizontal scroll at any width.

---

## 2. Tech stack

- **Next.js (App Router) + TypeScript**, static export (`output: 'export'`) so it can be hosted anywhere (Vercel, Netlify, Hostinger, cPanel).
- **Tailwind CSS** with the design tokens below in the theme config.
- **GSAP** with **ScrollTrigger** and **SplitText** (GSAP is free, including these plugins) for all scroll and text animation.
- **Lenis** for smooth scrolling, wired into GSAP's ticker so ScrollTrigger stays in sync.
- **i18n:** locale routes `/en` and `/ar` (root `/` redirects to `/en`, or to `/ar` if the browser prefers Arabic). Content comes from `content/content.json` via a typed loader.
- **Fonts via `next/font/google`:** Barlow Condensed (600, 700, 800) for English headings, Inter (400, 500, 600) for English body text, Cairo (400, 600, 800) for all Arabic.
- **Images:** convert photos to WebP/AVIF at build (sharp script) with width variants; lazy-load everything below the fold; the hero image gets `priority`. With static export, set `images.unoptimized: true` and serve the pre-generated sizes.
- **Contact form:** submit to **Web3Forms** (or Formspree) using an access key in `.env` (`NEXT_PUBLIC_FORM_KEY`), delivering to `info@ufuqsteel.com`. Include a hidden honeypot field. Also offer "Send on WhatsApp" (opens `wa.me` with the form text pre-filled).
- Use current stable versions of all packages. No other UI kits needed.

---

## 3. Design tokens

Colours are taken from the logo (navy U, brushed-steel greys).

```
--navy:      #012555   primary brand, headings, primary buttons
--navy-2:    #0A3473   hover/gradient partner
--blue:      #1D4E9E   links, icons, kicker labels
--blue-l:    #3B6FC4   focus ring, hover
--sky:       #E9EFF8   reference strip background
--steel-d:   #4E4F52   strong grey text
--steel:     #6B6C6F   secondary labels
--steel-m:   #929396   bullets, dividers
--steel-l:   #C9CBCE   borders, lines
--bg:        #FFFFFF
--paper:     #F4F6F9   alternate band
--steelbg:   #ECEEF1   gallery / footer band
--ink:       #0F1B33   body text
--muted:     #545D6B   secondary body text (passes 4.5:1 on white)
--edge:      #DCE0E6   card borders
--brushed:   linear-gradient(100deg,#55575B 0%,#A9ABAF 38%,#E1E3E6 50%,#9A9CA0 62%,#5E6064 100%)
```

- Radius: 6 px buttons, 8–12 px cards, 14 px modal.
- Shadows: soft navy-tinted, e.g. `0 18px 36px rgba(15,27,51,.10)`.
- Type scale: H1 clamp(40px, 5.5vw, 68px); H2 clamp(32px, 4vw, 46px); H3 24px; body 16–17px; labels 14px. Headings `line-height: 1.05` (1.3 for Arabic).
- Decorative motif: a faint blueprint grid (32 px squares, navy at ~6% opacity) and thin steel "dimension lines" with labels framing photos, like a shop drawing.
- Small labels above headings: a short brushed-steel line followed by the label in blue (not all-caps).
- Icons: inline SVG stroke icons (lucide-react is fine). No emoji.
- Contrast: all text ≥ 4.5:1. Focus rings visible (3 px `--blue-l`).

---

## 4. Page structure (single long page, anchor navigation)

Copy for each block is in `content.json → sections.<name>`, plus the top-level `company`, `contact`, `visionMission`, `coreValues`, `products`, `whyUs`, `tickerItems` and `gallery`.

1. **Header** — sticky, white with blur. Logo (`UfuqSteel-logo-web.png`), nav links (About, Services, Products, Our work, Company data, Contact), a language toggle (`عربي` / `English`) and a navy "Call now" button. On mobile the nav becomes a full-screen menu (animated, see §5).
2. **Hero** — light blueprint-grid background. Left: the large logo with brushed-steel shine and the tagline "Precision in steel. Strength you can trust." under it; then the kicker, H1 ("We build with confidence. We craft quality from steel."), lead paragraph, CTAs (Request a quote → #contact; phone button), and 3 fact tiles (Since 2004 · Design → Delivery · European specs). Right: `hero.jpg` framed by dimension lines ("Fabrication floor" / "Ready for delivery") with a caption.
3. **Reference strip** — "Trusted by major developers, including Talaat Moustafa Group (TMG)" plus 3 short points.
4. **Ticker** — navy band with the service names scrolling.
5. **About + journey** — `poles.jpg` with text and a 3-step timeline (2004 Egypt → 2025 Jeddah → Today).
6. **Vision, mission & core values** *(new)* — two large statement cards (vision, mission) and a row of 5 value cards (Quality, Commitment, Safety first, Innovation, Client satisfaction).
7. **Services** — 4 cards (Steel Structures, Fabrication Works, Coating & Protection, Erection & Installation), each with an icon and 4 items.
8. **Products & capabilities** — 15 clickable tiles. Clicking one opens a **modal**: the photo (or a branded placeholder of a steel gradient with an I-beam icon and the product name), name, description, a "Request a quote for this" button (closes the modal, scrolls to the form and pre-fills "Product: …" in the message), previous/next buttons, a counter (e.g. 3 / 15), Esc to close and arrow keys (reversed in RTL). Photo path convention: `assets/products/<slug>.jpg` — if the file is missing, show the placeholder automatically.
9. **Our work (gallery)** — the 11 photos from `gallery`. Desktop: a horizontally pinned scroll strip (see §5). Mobile: a 2-column grid. Clicking a photo opens a lightbox with captions, swipe, and arrow keys.
10. **Industries + Why us** — a list of 5 industries plus a grid of 8 "why us" points with check icons.
11. **HSE** — navy band with a subtle white grid; heading, lead text and 4 items with icons (hard hat, training board, shield-check, magnifier-check).
12. **Company data** — table of registration data, plus "Verify" buttons linking to the Ministry of Commerce and ZATCA sites (open in a new tab).
13. **Contact** — large phone number, Call and WhatsApp buttons, email and address; the form has full name*, phone, company, project type (select), project details, and Send by email / Send on WhatsApp buttons. Show inline validation, a loading state and a success or error toast — never claim the message was sent unless the API confirmed it.
14. **Footer** — styled as an engineering drawing title block: logo, company and descriptor, location, unified number, phone, plus © year.
15. **Floating WhatsApp button** (bottom-inline-end) and a **back-to-top** button.

---

## 5. Animation specification (professional, restrained)

Global rules: animate only `transform` and `opacity` (plus `clip-path` for reveals); default ease `power3.out` / `cubic-bezier(.2,.7,.2,1)`; durations 0.5–1.0 s; stagger 0.06–0.1 s; every scroll animation plays once (except scrubbed ones); everything disabled with `prefers-reduced-motion`; on screens under 768 px disable pinning and parallax and keep simple fade-ups.

| # | Element | Animation |
|---|---|---|
| 1 | **Preloader** (first visit per session only, ≤ 1.4 s) | Light background; the U mark fades and scales from 0.9 → 1, a brushed-steel shine sweeps across it, then the panel wipes up (clip-path) to reveal the page. Skip it if the page loads from cache in under 300 ms. |
| 2 | **Smooth scroll** | Lenis (lerp ~0.1); anchor links scroll smoothly with a header offset. |
| 3 | **Header** | Transparent over the hero → white with shadow after 12 px of scroll; the logo shrinks (64 → 52 px); the header hides on scroll down and reappears on scroll up. Nav links get an underline that grows from the inline-start side on hover. |
| 4 | **Scroll progress bar** | 3 px bar at the very top, navy-to-steel gradient, `scaleX` tied to page progress. |
| 5 | **Hero entrance** | Logo fades up, then the shine sweeps every 6 s; the H1 is split into lines/words with SplitText and words rise from under a mask (y 100% → 0, stagger 0.05); the lead and CTAs fade up; the fact tiles stagger in; the photo reveals with `clip-path: inset(0 0 100% 0)` → `inset(0)` while scaling 1.15 → 1; the dimension lines draw (scaleX/scaleY from 0) and then their labels fade in. |
| 6 | **Hero scroll** | Gentle parallax: the photo moves at 0.85× scroll speed and the blueprint grid at 0.5× (scrubbed). |
| 7 | **Fact counters** | "2004" counts up from 1990 when in view (1.2 s); also add "20+ years", "15 product lines" and "4 core services" as count-up stats in the About section. |
| 8 | **Ticker** | Infinite marquee; speed increases briefly with scroll velocity and reverses direction when the user scrolls up; pauses on hover. |
| 9 | **Section headings** | The kicker line draws (scaleX 0 → 1), then the heading lines rise from a mask (SplitText lines). |
| 10 | **About timeline** | The vertical line fills from top to bottom as you scroll (scrubbed); each dot pops (scale 0 → 1) and its text fades in when the line reaches it. |
| 11 | **Vision & mission** | The two cards slide in from opposite sides; the value cards stagger up; the value icons draw their strokes (`stroke-dashoffset`). |
| 12 | **Service cards** | Stagger up (y 40, opacity 0); on hover lift 6 px with a subtle 3D tilt (max 4°, desktop only) and the icon tile rotates -6°; the icon stroke draws on first reveal. |
| 13 | **Product tiles** | Stagger fade-up in a grid wave (from the top-inline-start corner). Hover: border turns blue, lift 2 px, photo icon scales. |
| 14 | **Product modal** | Backdrop fades with blur; the modal scales 0.96 → 1 and fades; the photo has a slow Ken Burns zoom (1 → 1.06 over 8 s); prev/next crossfades the content. Focus is trapped and returns to the tile on close. |
| 15 | **Gallery** | Desktop: the section pins and the photo strip scrolls horizontally with vertical scroll (scrubbed); each image scales 1.1 → 1 inside its frame as it enters; captions slide up. Mobile: staggered grid fade-up. Lightbox opens from the clicked photo with a FLIP transition. |
| 16 | **Why-us / industries** | List rows slide in from the inline-start side with stagger; check icons draw. |
| 17 | **HSE band** | Background grid drifts slowly (parallax); item cards stagger; icons draw their strokes; hover lift. |
| 18 | **Company data table** | Rows fade in one by one; the "Active" status gets a soft green pulse dot. |
| 19 | **Contact** | The phone number reveals character by character (SplitText chars); form fields fade up; on focus, labels shift and colour to blue with an animated underline; the submit button shows a spinner, then a check-mark morph on success; a toast slides in. |
| 20 | **Buttons** | Primary buttons get a shine sweep on hover and a subtle magnetic pull (desktop, max 6 px). |
| 21 | **Floating WhatsApp** | Pulse ring every ~3 s (stops after 3 pulses, resumes after 20 s idle). |
| 22 | **Language switch** | Crossfade the page content (opacity 1 → 0 → 1, 250 ms) while the direction flips; there must be no layout jump. |
| 23 | **Mobile menu** | Full-screen white panel wipes in from the inline-end side; links stagger in; the hamburger morphs into an ×. |

Performance budget: keep 60 fps; use `will-change` only during the animation; kill ScrollTriggers on unmount; call `ScrollTrigger.refresh()` after fonts and images load and after a language switch (the direction changes the layout).

---

## 6. SEO and metadata

- A `<title>` and meta description per locale; `hreflang` alternates for en/ar plus `x-default`; canonical URLs.
- Open Graph and Twitter image (1200×630) built from the logo on a light background plus the hero photo.
- JSON-LD `LocalBusiness` (or `Organization`): name, alternateName (Arabic), telephone, email, address (Industrial Zone, Jeddah, SA), url, logo.
- `sitemap.xml` and `robots.txt`; favicon plus apple-touch-icon from `favicon-192.png`.
- Arabic page copy should naturally include search terms such as هياكل معدنية جدة, هناجر حديد, مظلات حديد and تصنيع حديد.

---

## 7. Accessibility

- Real `<button>` and `<a>` elements; the modal and lightbox use `<dialog>` or an accessible equivalent with a focus trap.
- `aria-label` on icon-only buttons; descriptive `alt` text on every photo (translated).
- Keyboard: Tab through everything; Esc closes overlays; arrow keys work in the modal and lightbox.
- Touch targets ≥ 44 px; inputs at 16 px font size (prevents iOS zoom).

---

## 8. Open items for the owner

- Product photos still needed (add as `assets/products/<slug>.jpg`): `stairs`, `canopies`, `armored-doors`, `manhole-covers`, `roofing`, `signs`, `aluminium`, `enclosures`, `scaffolding`, `garage-doors`, `retail`.
- Create the `info@ufuqsteel.com` mailbox and the Web3Forms/Formspree key before launch.
- An exact Google Maps location for the Industrial Zone, Jeddah workshop (embed a map in Contact when available).

---

## 9. Definition of done

- [ ] `npm run build` produces a static site with no errors or warnings; `npm run lint` is clean.
- [ ] Both `/en` and `/ar` are complete; RTL mirrors correctly (timeline, arrows, modal navigation, dimension lines).
- [ ] No horizontal scroll at 360, 390, 768, 1024, 1440 and 1920 px.
- [ ] Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
- [ ] With reduced motion on, all content is visible and there is no animation.
- [ ] The form sends a real email to info@ufuqsteel.com (tested), and the WhatsApp links open with pre-filled text.
- [ ] No personal names, personal numbers or personal emails appear anywhere in the code or the output.
- [ ] A README explains how to run, build, add product photos, change content and deploy.
