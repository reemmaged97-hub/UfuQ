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
    <section id="services" data-anchor aria-labelledby="services-title" className="section">
      <div className="wrap">
        <SectionHead kicker={s.svcKicker} title={s.svcTitle} lead={s.svcLead} id="services-title" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4 [perspective:1000px]" data-services>
          {cards.map(({ title, items, Icon }, i) => (
            <li key={title} className="card svc-card relative p-7" data-svc-card>
              <div className="flex items-start justify-between">
                <span className="icon-tile" aria-hidden="true" data-draw>
                  <Icon />
                </span>
                <span className="font-head text-[15px] font-semibold tracking-[0.06em] text-steel ltr-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="h3 mt-6">{title}</h3>
              <span className="mt-4 block h-[2px] w-10 rounded bg-[image:var(--brushed)]" aria-hidden="true" />
              <ul className="mt-5 grid gap-2.5">
                {items.map((it) => (
                  <li key={it} className="flex gap-3 text-[15.5px] text-ink">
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
