import { Construction, Flame, PaintRoller, Warehouse } from 'lucide-react';
import SectionHead from './SectionHead';
import type { Content } from '@/lib/content';

export default function Services({ c }: { c: Content }) {
  const s = c.s.services;
  const cards = [
    { title: s.c1, items: [s.c1a, s.c1b, s.c1c, s.c1d], Icon: Warehouse },
    { title: s.c2, items: [s.c2a, s.c2b, s.c2c, s.c2d], Icon: Flame },
    { title: s.c3, items: [s.c3a, s.c3b, s.c3c, s.c3d], Icon: PaintRoller },
    { title: s.c4, items: [s.c4a, s.c4b, s.c4c, s.c4d], Icon: Construction },
  ];
  return (
    <section id="services" data-anchor aria-labelledby="services-title" className="section on-dark relative overflow-hidden">
      <div aria-hidden="true" className="bp-grid-white pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="wrap relative">
        <SectionHead kicker={s.svcKicker} title={s.svcTitle} lead={s.svcLead} id="services-title" split />
        <ul className="svc-grid mt-16" data-services>
          {cards.map(({ title, items, Icon }, i) => (
            <li key={title} className="svc-card" data-svc-card>
              <div className="flex items-start justify-between">
                <Icon className="h-9 w-9 text-white" strokeWidth={1.5} aria-hidden="true" data-draw />
                <span className="svc-num ltr-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="h3 mt-10 !text-white">{title}</h3>
              <ul className="mt-6 grid gap-3">
                {items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15.5px] text-ondark">
                    <span className="bullet" aria-hidden="true" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
