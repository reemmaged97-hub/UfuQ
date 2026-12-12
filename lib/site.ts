export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ufuqsteel.com').replace(/\/+$/, '');
/** Optional sub-folder the site is served from, e.g. "/preview" (empty for a domain root). */
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/+$/, '');
/** Set NEXT_PUBLIC_IMG_AVIF=off to serve WebP only (for hosts that cannot serve AVIF). */
export const USE_AVIF = process.env.NEXT_PUBLIC_IMG_AVIF !== 'off';
export const FORM_KEY = process.env.NEXT_PUBLIC_FORM_KEY || '';
export const FORM_ENDPOINT = 'https://api.web3forms.com/submit';
