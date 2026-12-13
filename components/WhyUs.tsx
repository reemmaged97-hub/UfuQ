import { Building2, Check, Factory, GraduationCap, Landmark, Warehouse } from 'lucide-react';
import SectionHead from './SectionHead';
import type { Content } from '@/lib/content';

const industryIcons = [Factory, Building2, Landmark, Warehouse, GraduationCap];

export default function WhyUs({ c }: { c: Content }) {
  const ind = c.s.industries;
  const industries = [ind.i1, ind.i2, ind.i3, ind.i4, ind.i5];
  return (
    <section id="industries" aria-labelledby="ind-title" className="section">
      <div className="wrap grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
        <div>
          <SectionHead kicker={ind.inKicker} title={ind.inTitle} id="ind-title" />
          <ul className="mt-10 border-t-2 border-navy" aria-label={c.ui.industriesList}>
            {industries.map((t, i) => {
              const Icon = industryIcons[i];
              return (
                <li key={t} className="group flex items-center gap-5 border-b border-edge py-5" data-row>
                  <span className="font-head text-[13px] font-bold text-accent ltr-nums" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-head text-[22px] font-bold tracking-[-0.01em] text-navy rtl:text-[19px] rtl:tracking-normal">{t}</span>
                  <Icon className="ms-auto h-6 w-6 shrink-0 text-steel-m" strokeWidth={1.6} aria-hidden="true" data-draw />
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <SectionHead kicker={c.s.whyUs.whyKicker} title={c.s.whyUs.whyTitle} id="why-title" />
          <ul className="mt-10 grid gap-px border border-edge bg-edge sm:grid-cols-2">
            {c.whyUs.map((t) => (
              <li key={t} className="flex items-center gap-4 bg-white px-5 py-5" data-row>
                <span className="grid h-8 w-8 shrink-0 place-items-center bg-tint text-accent" aria-hidden="true" data-draw>
                  <Check className="h-[18px] w-[18px]" strokeWidth={2.6} />
                </span>
                <span className="font-semibold leading-snug text-ink">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
