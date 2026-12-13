import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { getContent } from '@/lib/content';
import { getImage, imageUrl } from '@/lib/images';
import { BASE_PATH, SITE_URL } from '@/lib/site';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import RefStrip from '@/components/RefStrip';
import Ticker from '@/components/Ticker';
import About from '@/components/About';
import VisionValues from '@/components/VisionValues';
import Services from '@/components/Services';
import Products from '@/components/Products';
import Gallery from '@/components/Gallery';
import WhyUs from '@/components/WhyUs';
import Hse from '@/components/Hse';
import Company from '@/components/Company';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';
import Preloader from '@/components/Preloader';
import SectionHead from '@/components/SectionHead';
import Motion from '@/components/Motion';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = getContent(locale);
  const n = c.s.nav;

  const nav = [
    { id: 'about', label: n.nAbout },
    { id: 'services', label: n.nServices },
    { id: 'products', label: n.nProducts },
    { id: 'projects', label: n.nProjects },
    { id: 'company', label: n.nCompany },
    { id: 'contact', label: n.nContact },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: c.company.nameEn,
    alternateName: c.company.nameAr,
    description: c.seo.description,
    url: `${SITE_URL}/${locale}/`,
    logo: `${SITE_URL}${imageUrl('logo/full', 800).slice(BASE_PATH.length)}`, // SITE_URL already includes the base path
    image: `${SITE_URL}/og-image.jpg`,
    telephone: c.contact.phoneHref.replace('tel:', ''),
    email: c.contact.email,
    foundingDate: String(c.company.founded),
    slogan: c.company.tagline,
    address: {
      '@type': 'PostalAddress',
      streetAddress: locale === 'ar' ? 'المنطقة الصناعية' : 'Industrial Zone',
      addressLocality: locale === 'ar' ? 'جدة' : 'Jeddah',
      addressCountry: 'SA',
    },
    areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
    taxID: c.company.taxNo,
  };

  const products = c.products.map((p) => ({
    slug: p.slug,
    name: p.name,
    description: p.description,
    img: p.photo ? getImage(p.photo) : null,
  }));

  const gallery = c.gallery.map((g) => ({ img: getImage(g.photo), caption: g.caption, wide: g.wide, tall: g.tall }));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Preloader label={c.ui.loading} />
      <div className="progress-bar" data-progress aria-hidden="true" />
      <div id="page">
        <a href="#main" className="skip-link">
          {c.ui.skip}
        </a>
        <Header
          locale={locale}
          nav={nav}
          callNow={n.callNow}
          phoneHref={c.contact.phoneHref}
          phoneDisplay={c.contact.phoneDisplay}
          logo={getImage('logo/web')}
          logoAlt={c.company.name}
          email={c.contact.email}
          address={c.s.contact.addr}
          ui={{
            langLabel: c.ui.langLabel,
            langSwitch: c.ui.langSwitch,
            openMenu: c.ui.openMenu,
            closeMenu: c.ui.closeMenu,
            mainNav: c.ui.mainNav,
            home: c.ui.home,
          }}
        />
        <div id="page-main">
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero c={c} />
            <RefStrip c={c} />
            <Ticker items={c.ticker} label={n.nServices} />
            <About c={c} />
            <VisionValues c={c} />
            <Services c={c} />
            <Products
              products={products}
              head={<SectionHead kicker={c.s.products.prKicker} title={c.s.products.prTitle} id="products-title" />}
              ui={{
                close: c.ui.close,
                prev: c.ui.prev,
                next: c.ui.next,
                of: c.ui.of,
                openProduct: c.ui.openProduct,
                photoComing: c.ui.photoComing,
                quote: c.s.products.pdQuote,
                productPrefix: c.ui.productPrefix,
              }}
            />
            <Gallery
              items={gallery}
              label={c.ui.galleryLabel}
              head={
                <SectionHead
                  kicker={c.s.projects.pjKicker}
                  title={c.s.projects.pjTitle}
                  lead={c.s.projects.pjLead}
                  id="projects-title"
                />
              }
              ui={{ close: c.ui.close, prev: c.ui.prev, next: c.ui.next, openPhoto: c.ui.openPhoto }}
            />
            <WhyUs c={c} />
            <Hse c={c} />
            <Company c={c} />
            <Contact c={c} />
          </main>
            <Footer c={c} nav={nav} />
        </div>
      </div>
      <FloatingActions whatsapp={c.contact.whatsapp} label={c.ui.whatsappChat} topLabel={c.ui.backToTop} />
      <Motion />
    </>
  );
}
