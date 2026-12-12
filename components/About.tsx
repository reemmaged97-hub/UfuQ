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
      <div className="wrap grid items-start gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-[460px] lg:sticky lg:top-[calc(var(--header-h)+32px)]">
          <div className="corner-marks relative">
            <div className="overflow-hidden rounded-[12px] bg-steel-l shadow-[0_18px_36px_rgba(15,27,51,0.10)]" data-reveal-photo>
              <Picture
                src={c.aboutPhoto}
                alt={c.s.imageAlt.altPoles}
                sizes="(min-width: 1024px) 460px, calc(100vw - 40px)"
                imgClassName="block aspect-[828/1000] w-full object-cover"
              />
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-3 gap-3" data-stats>
            {c.stats.map((s) => (
              <li key={s.label} className="rounded-[10px] border border-edge bg-white px-3 py-4 text-center">
                <strong className="block font-head text-[38px] font-extrabold leading-none text-navy ltr-nums">
                  <span data-count={s.value} data-count-from={0}>
                    {s.value}
                  </span>
                  {s.suffix}
                </strong>
                <span className="mt-2 block text-[13px] font-medium leading-snug text-muted">{s.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHead kicker={a.aboutKicker} title={a.aboutTitle} lead={a.aboutLead} id="about-title" />
          <div className="timeline mt-12" data-timeline>
            <span className="timeline-rail" aria-hidden="true" />
            <span className="timeline-fill" aria-hidden="true" data-timeline-fill />
            <ol>
            {steps.map((s, i) => (
              <li key={i} className="relative pb-10 last:pb-0" data-tl-item>
                <span className="tl-dot" aria-hidden="true" data-tl-dot />
                <div data-tl-text>
                  <p className="font-head text-[30px] font-extrabold leading-none text-navy ltr-nums rtl:text-[26px]">{s.year}</p>
                  {s.title && <p className="mt-2 text-[14px] font-semibold text-blue ltr-nums">{s.title}</p>}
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
