import Link from 'next/link';
import type { Metadata } from 'next';
import './globals.css';
import { getContent } from '@/lib/content';
import { imageUrl } from '@/lib/images';

export const metadata: Metadata = {
  title: '404 — UFUQ STEEL',
  robots: { index: false },
};

export default function GlobalNotFound() {
  const en = getContent('en');
  const ar = getContent('ar');
  return (
    <html lang="en">
      <body className="bp-grid" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
        <main className="wrap" style={{ textAlign: 'center', paddingBlock: 64 }}>
          <img src={imageUrl('logo/web', 320)} alt="UfuqSteel" width={240} height={127} style={{ margin: '0 auto 24px' }} />
          <h1 className="h2">{en.ui.notFoundTitle}</h1>
          <p lang="ar" dir="rtl" className="lead" style={{ marginTop: 8 }}>
            {ar.ui.notFoundTitle}
          </p>
          <p style={{ marginTop: 28, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link className="btn btn-primary" href="/en/">
              {en.ui.notFoundBack}
            </Link>
            <Link className="btn btn-ghost" href="/ar/" lang="ar" dir="rtl">
              {ar.ui.notFoundBack}
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
