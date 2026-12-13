import Picture from './Picture';
import SectionHead from './SectionHead';
import type { Content } from '@/lib/content';

export default function About({ c }: { c: Content }) {
  const a = c.s.about;
  const steps = [
    { year: String(c.company.founded), title: c.company.foundedText, text: a.s1 },
    { year: c.company.registration.gregorian.split('/').pop() ?? '', title: c.company.registration.gregorian, text: a.s2 },
    { year: a.s3a, title: '', text: a.s3 },
  ];
  return (
    <section id="about" data-anchor aria-labelledby="about-title" className="section relative">
      <div className="wrap grid items-start gap-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-24">
        <div className="relative mx-auto w-full max-w-[520px] lg:sticky lg:top-[calc(var(--header-h)+40px)]">
          {/* Orange offset block behind the photo */}
          <div aria-hidden="true" className="absolute -bottom-4 -end-4 top-10 start-10 bg-accent sm:-bottom-6 sm:-end-6" />
          <div className="relative overflow-hidden rounded-[var(--radius-card)] bg-steel-l" data-reveal-photo>
            <Picture
              src={c.aboutPhoto}
              alt={c.s.imageAlt.altPoles}
              sizes="(min-width: 1024px) 520px, calc(100vw - 40px)"
              imgClassName="block aspect-[4/5] w-full object-cover"
            />
          </div>
          <ul className="relative -mt-14 ms-4 me-0 grid grid-cols-3 bg-navy text-white shadow-[var(--shadow-soft)] sm:ms-10" data-stats>
            {c.stats.map((s) => (
              <li key={s.label} className="border-white/10 px-3 py-5 text-center not-first:border-s sm:px-4">
                <strong className="block font-head text-[34px] font-extrabold leading-none tracking-[-0.02em] ltr-nums sm:text-[40px]">
                  <span data-count={s.value} data-count-from={0}>
                    {s.value}
                  </span>
                  <span className="text-accent-l">{s.suffix}</span>
                </strong>
                <span className="mt-2 block text-[13px] font-medium leading-snug text-ondark">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHead kicker={a.aboutKicker} title={a.aboutTitle} lead={a.aboutLead} id="about-title" />
          <div className="timeline mt-14" data-timeline>
            <span className="timeline-rail" aria-hidden="true" />
            <span className="timeline-fill" aria-hidden="true" data-timeline-fill />
            <ol>
              {steps.map((s, i) => (
                <li key={i} className="relative pb-11 last:pb-0" data-tl-item>
                  <span className="tl-dot" aria-hidden="true" data-tl-dot />
                  <div data-tl-text>
                    <p className="font-head text-[32px] font-extrabold leading-none tracking-[-0.02em] text-navy ltr-nums rtl:text-[27px]">{s.year}</p>
                    {s.title && <p className="mt-2 text-[14px] font-semibold text-accent ltr-nums">{s.title}</p>}
                    <p className="mt-3 max-w-[560px] text-muted">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
