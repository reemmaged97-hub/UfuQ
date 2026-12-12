import raw from '@/content/content.json';
import type { Locale } from './i18n';
import { productPhotos } from './images';

/** A bilingual string as stored in content.json. */
export type Bi = { en: string; ar: string };

type Raw = typeof raw;

const pick = (b: Bi, l: Locale) => b[l];

/** Localise every { en, ar } leaf in a nested object of bilingual strings. */
type Localised<T> = { [K in keyof T]: T[K] extends Bi ? string : Localised<T[K]> };
function localise<T extends Record<string, unknown>>(obj: T, l: Locale): Localised<T> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v && typeof v === 'object' && 'en' in v && 'ar' in v) out[k] = (v as Bi)[l];
    else if (v && typeof v === 'object') out[k] = localise(v as Record<string, unknown>, l);
    else out[k] = v;
  }
  return out as Localised<T>;
}

export type Product = {
  slug: string;
  name: string;
  description: string;
  /** Path of the product photo in assets/products, or null to show the branded placeholder. */
  photo: string | null;
};

export type GalleryItem = { photo: string; caption: string; wide: boolean; tall: boolean };

/** Everything a page needs, resolved for one locale. Single source: content/content.json. */
export function getContent(l: Locale) {
  const r: Raw = raw;
  const s = localise(r.sections, l);
  return {
    locale: l,
    company: {
      name: pick(r.company.legalName, l),
      nameEn: r.company.legalName.en,
      nameAr: r.company.legalName.ar,
      wordmark: r.company.logoWordmark,
      descriptor: pick(r.company.descriptor, l),
      tagline: pick(r.company.tagline, l),
      slogan: pick(r.company.slogan, l),
      entityType: pick(r.company.entityType, l),
      unifiedNo: r.company.unifiedNationalNo,
      registration: r.company.registrationDate,
      crStatus: pick(r.company.crStatus, l),
      taxNo: r.company.taxNo,
      zatcaNo: r.company.zatcaCertificateNo,
      verify: r.company.verifyLinks,
      founded: r.company.foundedOrigin.year,
      foundedText: pick(r.company.foundedOrigin, l),
      reference: pick(r.company.reference, l),
    },
    contact: {
      phoneDisplay: r.contact.phoneDisplay,
      phoneHref: `tel:${r.contact.phoneE164}`,
      whatsapp: r.contact.whatsappLink,
      email: r.contact.email,
      address: pick(r.contact.address, l),
    },
    vision: pick(r.visionMission.vision, l),
    mission: pick(r.visionMission.mission, l),
    vmKicker: pick(r.visionMission.kicker, l),
    values: r.coreValues.map((v) => ({
      title: l === 'ar' ? v.ar : v.en,
      text: l === 'ar' ? v.textAr : v.textEn,
    })),
    products: r.products.map<Product>((p) => ({
      slug: p.slug,
      name: l === 'ar' ? p.ar : p.en,
      description: l === 'ar' ? p.descriptionAr : p.descriptionEn,
      photo: productPhotos.has(p.slug) ? `assets/products/${p.slug}.jpg` : null,
    })),
    whyUs: r.whyUs.map((w) => pick(w, l)),
    ticker: r.tickerItems.map((t) => pick(t, l)),
    gallery: r.gallery.map<GalleryItem>((g) => ({
      photo: g.photo,
      caption: l === 'ar' ? g.captionAr : g.captionEn,
      wide: /\bw2\b/.test(g.layout),
      tall: /\bh2\b/.test(g.layout),
    })),
    heroPhoto: r.heroPhoto,
    aboutPhoto: r.aboutPhoto,
    stats: r.stats.map((x) => ({ value: x.value, suffix: x.suffix, label: l === 'ar' ? x.ar : x.en })),
    seo: localise(r.seo, l),
    ui: localise(r.ui, l),
    s,
  };
}

export type Content = ReturnType<typeof getContent>;
