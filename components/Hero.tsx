import { ArrowRight, Phone } from 'lucide-react';
import Picture from './Picture';
import type { Content } from '@/lib/content';
import { getImage, imageUrl } from '@/lib/images';

/** Wrap "2004" in a counter span so it can count up from 1990. */
function withYearCounter(text: string, year: number) {
  const i = text.indexOf(String(year));
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <span className="ltr-nums" data-count={year} data-count-from={1990}>
        {year}
      </span>
      {text.slice(i + String(year).length)}
    </>
  );
}

export default function Hero({ c }: { c: Content }) {
  const h = c.s.hero;
  const logo = getImage('logo/full');
  const facts = [
    { a: withYearCounter(h.f1a, c.company.founded), b: h.f1b },
    { a: h.f2a, b: h.f2b },
    { a: h.f3a, b: h.f3b },
  ];
  return (
    <section id="top" data-hero className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+24px)] lg:pb-24 lg:pt-[calc(var(--header-h)+28px)]">
      <div
        aria-hidden="true"
        data-hero-grid
        className="bp-grid pointer-events-none absolute inset-x-0 top-0 h-[130%] [mask-image:linear-gradient(to_bottom,#000_55%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 end-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(29,78,158,0.09),transparent_65%)]"
      />

      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.08fr_1fr] lg:gap-14 xl:gap-20">
        <div className="min-w-0">
          <div
            className="logo-shine"
            data-hero-logo
            style={{ ['--logo-mask' as string]: `url(${imageUrl('logo/full', 800)})` }}
          >
            <picture>
              <source type="image/webp" srcSet={logo.webp} sizes="(min-width: 1024px) 250px, 200px" />
              <img
                src={imageUrl('logo/full', 480)}
                alt={c.company.wordmark}
                width={logo.width}
                height={logo.height}
                className="h-auto w-[200px] lg:w-[250px]"
                fetchPriority="high"
                decoding="async"
              />
            </picture>
            <span className="shine" data-shine aria-hidden="true" />
          </div>
          <p className="mt-3 font-head text-[19px] font-semibold text-steel-d lg:text-[21px]" data-hero-tagline>
            {c.company.tagline}
          </p>

          <p className="kicker mt-7" data-hero-kicker>
            <span className="kicker-line" aria-hidden="true" />
            <span>{h.heroKicker}</span>
          </p>
          <h1 className="h1 mt-4 max-w-[17ch] rtl:max-w-[20ch]" data-hero-title>
            {h.heroTitle}
          </h1>
          <p className="lead mt-6 max-w-[600px]" data-hero-lead>
            {h.heroLead}
          </p>
          <div className="mt-8 flex flex-wrap gap-3" data-hero-ctas>
            <a href="#contact" className="btn btn-primary" data-magnetic>
              <span>{h.ctaQuote}</span>
              <ArrowRight aria-hidden="true" className="flip-rtl" />
            </a>
            <a href={c.contact.phoneHref} className="btn btn-ghost">
              <Phone aria-hidden="true" />
              <span className="ltr-nums">{c.contact.phoneDisplay}</span>
            </a>
          </div>

          <ul className="mt-9 grid grid-cols-1 gap-3 xs:grid-cols-3" data-hero-facts>
            {facts.map((f, i) => (
              <li
                key={i}
                style={{ ['--i' as string]: i }}
                className="rounded-[10px] border border-edge bg-white/85 px-4 py-3.5 shadow-[0_1px_2px_rgba(15,27,51,0.04)] backdrop-blur-[2px]"
              >
                <strong className="block font-head text-[22px] font-bold leading-tight text-navy rtl:text-[17px]">{f.a}</strong>
                <span className="mt-1 block text-[14px] leading-snug text-muted">{f.b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0" data-hero-visual>
          <div className="dim-frame">
            <div className="dim dim-top" aria-hidden="true" data-dim>
              <span className="dim-line" data-dim-line="x" />
              <span className="dim-label" data-dim-label>
                {h.dimTop}
              </span>
            </div>
            <div className="dim dim-side" aria-hidden="true" data-dim>
              <span className="dim-line" data-dim-line="y" />
              <span className="dim-label" data-dim-label style={{ ['--i' as string]: 1 }}>
                {h.dimSide}
              </span>
            </div>
            <figure className="m-0">
              <div className="corner-marks relative">
                <div className="overflow-hidden rounded-[12px] bg-steel-l shadow-[0_18px_36px_rgba(15,27,51,0.10)]" data-hero-photo>
                  <Picture
                    src={c.heroPhoto}
                    alt={c.s.imageAlt.altHero}
                    sizes="(min-width: 1240px) 540px, (min-width: 1024px) 44vw, calc(100vw - 84px)"
                    priority
                    imgClassName="block aspect-[756/788] w-full object-cover"
                    imgProps={{ 'data-hero-img': true }}
                  />
                </div>
              </div>
              <figcaption className="mt-4 text-[14px] leading-snug text-muted" data-hero-cap>
                {h.heroCap}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
