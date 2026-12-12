import type { Metadata } from 'next';
import { BASE_PATH, SITE_URL } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'UFUQ STEEL',
  alternates: {
    canonical: `${SITE_URL}/en/`,
    languages: { en: `${SITE_URL}/en/`, ar: `${SITE_URL}/ar/`, 'x-default': `${SITE_URL}/en/` },
  },
  robots: { index: false, follow: true },
  icons: { icon: `${BASE_PATH}/favicon-32.png`, apple: `${BASE_PATH}/apple-touch-icon.png` },
};

export default function RootRedirectLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif', background: '#fff', color: '#012555' }}>
        {children}
      </body>
    </html>
  );
}
