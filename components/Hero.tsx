import { ArrowRight, Phone } from 'lucide-react';
import Picture from './Picture';
import type { Content } from '@/lib/content';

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
  const facts = [
    { a: withYearCounter(h.f1a, c.company.founded), b: h.f1b },
    { a: h.f2a, b: h.f2b },
    { a: h.f3a, b: h.f3b },
  ];
  return (
    <section id="top" data-hero className="hero">
      <div
        aria-hidden="true"
        data-hero-grid
        className="bp-grid-white pointer-events-none absolute inset-x-0 top-0 h-[130%] [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]"
      />
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="hero-tagline" data-hero-tagline>
            {c.company.tagline}
          </p>
          <p className="kicker mt-8" data-hero-kicker>
            <span className="kicker-line" aria-hidden="true" />
            <span>{h.heroKicker}</span>
          </p>
          <h1 className="h1 mt-5 max-w-[15ch] !text-white rtl:max-w-[18ch]" data-hero-title>
            {h.heroTitle}
          </h1>
          <p className="hero-lead mt-7 max-w-[580px]" data-hero-lead>
            {h.heroLead}
          </p>
          <div className="mt-9 flex flex-wrap gap-3" data-hero-ctas>
            <a href="#contact" className="btn btn-primary" data-magnetic>
              <span>{h.ctaQuote}</span>
              <ArrowRight aria-hidden="true" className="flip-rtl" />
            </a>
            <a href={c.contact.phoneHref} className="btn btn-light">
              <Phone aria-hidden="true" />
              <span className="ltr-nums">{c.contact.phoneDisplay}</span>
            </a>
          </div>
          <ul className="hero-facts mt-12" data-hero-facts>
            {facts.map((f, i) => (
              <li key={i} style={{ ['--i' as string]: i }}>
                <strong>{f.a}</strong>
                <span>{f.b}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="hero-media m-0" data-hero-visual>
          <div className="absolute inset-x-0 -inset-y-[10%]" data-hero-photo>
            <Picture
              src={c.heroPhoto}
              alt={c.s.imageAlt.altHero}
              sizes="(min-width: 1024px) 45vw, 100vw"
              priority
              imgProps={{ 'data-hero-img': true }}
            />
          </div>
          <figcaption className="hero-tag" data-hero-cap>
            <strong>{h.dimTop}</strong>
            {h.heroCap}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
