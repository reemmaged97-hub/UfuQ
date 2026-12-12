import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Inter, Cairo } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { dirOf, isLocale, locales, LANG_KEY } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { BASE_PATH, SITE_URL } from '@/lib/site';
import { InlineScript } from '@/components/InlineScript';

const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-barlow',
  display: 'swap',
});
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-inter', display: 'swap' });
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const c = getContent(locale);
  const url = `${SITE_URL}/${locale}/`;
  return {
    metadataBase: new URL(SITE_URL),
    title: c.seo.title,
    description: c.seo.description,
    applicationName: c.company.nameEn,
    alternates: {
      canonical: url,
      languages: {
        en: `${SITE_URL}/en/`,
        ar: `${SITE_URL}/ar/`,
        'x-default': `${SITE_URL}/en/`,
      },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: c.company.name,
      title: c.seo.title,
      description: c.seo.description,
      locale: locale === 'ar' ? 'ar_SA' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_SA'],
      images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: c.company.tagline }],
    },
    twitter: {
      card: 'summary_large_image',
      title: c.seo.title,
      description: c.seo.description,
      images: ['/og-image.jpg'],
    },
    icons: {
      icon: [
        { url: `${BASE_PATH}/favicon-32.png`, sizes: '32x32', type: 'image/png' },
        { url: `${BASE_PATH}/favicon-192.png`, sizes: '192x192', type: 'image/png' },
      ],
      apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: '180x180' }],
    },
    formatDetection: { telephone: false },
  };
}

/**
 * Runs before first paint:
 * - js-motion: hero items start hidden (only when motion is allowed) so the entrance never flashes;
 * - show-pre: preloader on the first visit of the session (skipped on fast cache loads);
 * - lang-switching: content starts hidden after a language switch and fades back in.
 * A failsafe reveals everything if the scripts never start.
 */
const bootScript = `(function(){var d=document.documentElement,s;try{s=window.sessionStorage}catch(e){}
try{localStorage.setItem(${JSON.stringify(LANG_KEY)},d.lang)}catch(e){}
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var sw=s&&s.getItem('ufuq-switch');
if(sw)d.classList.add('lang-switching');
if(!rm&&!sw){d.classList.add('js-motion');
var n=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];
var fast=n&&n.transferSize===0&&n.responseEnd<300;
if(s&&!s.getItem('ufuq-pre')&&!fast){d.classList.add('show-pre');try{s.setItem('ufuq-pre','1')}catch(e){}}}
setTimeout(function(){if(!window.__ufuqMotion){d.classList.remove('js-motion','show-pre','lang-switching')}},6000);})();`;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html
      lang={locale}
      dir={dirOf(locale)}
      className={`${barlow.variable} ${inter.variable} ${cairo.variable}`}
      suppressHydrationWarning
    >
      <head>
        <InlineScript html={bootScript} />
      </head>
      <body>{children}</body>
    </html>
  );
}
