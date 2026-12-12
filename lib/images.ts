import manifest from './image-manifest.json';
import { BASE_PATH, USE_AVIF } from './site';

type Entry = { w: number; h: number; widths: number[]; avif: boolean };
const images = manifest.images as Record<string, Entry>;

export type ImageSet = {
  src: string;
  width: number;
  height: number;
  webp: string;
  avif?: string;
};

const srcset = (key: string, e: Entry, ext: 'webp' | 'avif') =>
  e.widths.map((w) => `${BASE_PATH}/img/${key}-${w}.${ext} ${w}w`).join(', ');

/** Resolve "photos/hero" or "assets/photos/hero.jpg" to the pre-generated variants. */
export function getImage(pathOrKey: string): ImageSet {
  const key = pathOrKey.replace(/^assets\//, '').replace(/\.[^./]+$/, '');
  const e = images[key];
  if (!e) throw new Error(`Image not found in manifest: ${pathOrKey} (run npm run images)`);
  const largest = e.widths[e.widths.length - 1];
  return {
    src: `${BASE_PATH}/img/${key}-${largest}.webp`,
    width: e.w,
    height: e.h,
    webp: srcset(key, e, 'webp'),
    avif: e.avif && USE_AVIF ? srcset(key, e, 'avif') : undefined,
  };
}

/** Best single URL for a given display width (used for CSS masks and preloads). */
export function imageUrl(pathOrKey: string, minWidth: number): string {
  const key = pathOrKey.replace(/^assets\//, '').replace(/\.[^./]+$/, '');
  const e = images[key];
  if (!e) throw new Error(`Image not found in manifest: ${pathOrKey}`);
  const w = e.widths.find((x) => x >= minWidth) ?? e.widths[e.widths.length - 1];
  return `${BASE_PATH}/img/${key}-${w}.webp`;
}

/** Product photos present in assets/products (by slug). Missing ones get a placeholder. */
export const productPhotos = new Set<string>(manifest.products);
