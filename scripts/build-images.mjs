// Converts the source photos and logos in ./assets into AVIF + WebP width variants
// under ./public/img, writes lib/image-manifest.json (sizes + which products have photos),
// and builds the favicons and the 1200x630 Open Graph image.
// Runs automatically before `npm run dev`, `npm run build` and `npm run lint`.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('..', import.meta.url));
const ASSETS = path.join(root, 'assets');
const OUT = path.join(root, 'public', 'img');
const PUBLIC = path.join(root, 'public');
const MANIFEST = path.join(root, 'lib', 'image-manifest.json');

const PHOTO_WIDTHS = [320, 480, 640, 960, 1280, 1600];
const LOGO_WIDTHS = [160, 240, 320, 480, 800];

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function newer(src, out) {
  if (!(await exists(out))) return true;
  const [a, b] = await Promise.all([fs.stat(src), fs.stat(out)]);
  return a.mtimeMs > b.mtimeMs;
}

async function variants(src, group, name, widthsWanted, { avif = true } = {}) {
  const meta = await sharp(src).metadata();
  const w0 = meta.width ?? 0;
  const h0 = meta.height ?? 0;
  const widths = [...new Set([...widthsWanted.filter((w) => w < w0), Math.min(w0, Math.max(...widthsWanted))])].sort(
    (a, b) => a - b,
  );
  const dir = path.join(OUT, group);
  await fs.mkdir(dir, { recursive: true });
  for (const w of widths) {
    const webp = path.join(dir, `${name}-${w}.webp`);
    if (await newer(src, webp)) {
      await sharp(src).rotate().resize({ width: w }).webp({ quality: 78, effort: 5 }).toFile(webp);
    }
    if (avif) {
      const av = path.join(dir, `${name}-${w}.avif`);
      if (await newer(src, av)) {
        await sharp(src).rotate().resize({ width: w }).avif({ quality: 52, effort: 4 }).toFile(av);
      }
    }
  }
  return { w: w0, h: h0, widths, avif };
}

async function listImages(dir) {
  if (!(await exists(dir))) return [];
  return (await fs.readdir(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
}

async function main() {
  const t0 = Date.now();
  const manifest = { images: {}, products: [] };

  for (const f of await listImages(path.join(ASSETS, 'photos'))) {
    const name = f.replace(/\.[^.]+$/, '');
    manifest.images[`photos/${name}`] = await variants(path.join(ASSETS, 'photos', f), 'photos', name, PHOTO_WIDTHS);
  }

  // Any file named assets/products/<slug>.jpg is picked up automatically.
  for (const f of await listImages(path.join(ASSETS, 'products'))) {
    const name = f.replace(/\.[^.]+$/, '');
    manifest.images[`products/${name}`] = await variants(path.join(ASSETS, 'products', f), 'products', name, PHOTO_WIDTHS);
    manifest.products.push(name);
  }

  const logoDir = path.join(ASSETS, 'logo');
  manifest.images['logo/full'] = await variants(path.join(logoDir, 'UfuqSteel-logo-full.png'), 'logo', 'full', [
    ...LOGO_WIDTHS,
    1200,
  ], { avif: false });
  manifest.images['logo/web'] = await variants(path.join(logoDir, 'UfuqSteel-logo-web.png'), 'logo', 'web', LOGO_WIDTHS, {
    avif: false,
  });
  manifest.images['logo/mark'] = await variants(path.join(logoDir, 'UfuqSteel-mark.png'), 'logo', 'mark', [128, 256, 512], {
    avif: false,
  });

  // Favicons
  const fav = path.join(logoDir, 'favicon-192.png');
  await fs.copyFile(fav, path.join(PUBLIC, 'favicon-192.png'));
  await sharp(fav).resize(32, 32).png().toFile(path.join(PUBLIC, 'favicon-32.png'));
  await sharp(fav)
    .resize(152, 152, { fit: 'contain', background: { r: 255, g: 255, b: 255, alpha: 1 } })
    .extend({ top: 14, bottom: 14, left: 14, right: 14, background: '#ffffff' })
    .flatten({ background: '#ffffff' })
    .png()
    .toFile(path.join(PUBLIC, 'apple-touch-icon.png'));

  // Open Graph / Twitter image: logo on a light blueprint background + the hero photo.
  const og = path.join(PUBLIC, 'og-image.jpg');
  const W = 1200;
  const H = 630;
  const photoW = 470;
  const grid = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs><pattern id="g" width="32" height="32" patternUnits="userSpaceOnUse">
        <path d="M32 0H0V32" fill="none" stroke="#012555" stroke-opacity="0.07" stroke-width="1"/></pattern></defs>
      <rect width="100%" height="100%" fill="#F4F6F9"/>
      <rect width="100%" height="100%" fill="url(#g)"/>
      <line x1="60" y1="560" x2="${W - photoW - 60}" y2="560" stroke="#929396" stroke-width="2"/>
      <line x1="60" y1="550" x2="60" y2="570" stroke="#929396" stroke-width="2"/>
      <line x1="${W - photoW - 60}" y1="550" x2="${W - photoW - 60}" y2="570" stroke="#929396" stroke-width="2"/>
      <rect x="${W - photoW}" y="0" width="6" height="${H}" fill="#012555"/>
    </svg>`,
  );
  const logo = await sharp(path.join(logoDir, 'UfuqSteel-logo-full.png')).resize({ width: 560 }).toBuffer();
  const logoMeta = await sharp(logo).metadata();
  const photo = await sharp(path.join(ASSETS, 'photos', 'hero.jpg'))
    .resize(photoW - 6, H, { fit: 'cover', position: 'centre' })
    .toBuffer();
  await sharp(grid)
    .composite([
      { input: logo, left: Math.round((W - photoW - 560) / 2), top: Math.round((H - (logoMeta.height ?? 300)) / 2) - 20 },
      { input: photo, left: W - photoW + 6, top: 0 },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(og);

  await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
  const json = JSON.stringify(manifest, null, 2) + '\n';
  const prev = (await exists(MANIFEST)) ? await fs.readFile(MANIFEST, 'utf8') : '';
  if (prev !== json) await fs.writeFile(MANIFEST, json);
  console.log(
    `images: ${Object.keys(manifest.images).length} sources, ${manifest.products.length} product photos (${Date.now() - t0} ms)`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
