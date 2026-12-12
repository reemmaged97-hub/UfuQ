import { Building2, Check, Factory, GraduationCap, Landmark, Warehouse } from 'lucide-react';
import SectionHead from './SectionHead';
import type { Content } from '@/lib/content';

const industryIcons = [Factory, Building2, Landmark, Warehouse, GraduationCap];

export default function WhyUs({ c }: { c: Content }) {
  const ind = c.s.industries;
  const industries = [ind.i1, ind.i2, ind.i3, ind.i4, ind.i5];
  return (
    <section id="industries" aria-labelledby="ind-title" className="section bg-paper">
      <div className="wrap grid gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <SectionHead kicker={ind.inKicker} title={ind.inTitle} id="ind-title" />
          <ul className="mt-10 border-t border-edge" aria-label={c.ui.industriesList}>
            {industries.map((t, i) => {
              const Icon = industryIcons[i];
              return (
                <li key={t} className="flex items-center gap-4 border-b border-edge py-4" data-row>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-white text-blue shadow-[0_1px_2px_rgba(15,27,51,0.06)]" aria-hidden="true" data-draw>
                    <Icon className="h-[22px] w-[22px]" />
                  </span>
                  <span className="font-head text-[21px] font-semibold text-navy rtl:text-[18px]">{t}</span>
                  <span className="ms-auto font-head text-[14px] font-semibold text-steel ltr-nums" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <SectionHead kicker={c.s.whyUs.whyKicker} title={c.s.whyUs.whyTitle} id="why-title" />
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {c.whyUs.map((t) => (
              <li key={t} className="flex items-center gap-3.5 rounded-[10px] border border-edge bg-white px-4 py-4" data-row>
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-navy text-white" aria-hidden="true" data-draw>
                  <Check className="h-[18px] w-[18px]" strokeWidth={2.5} />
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
