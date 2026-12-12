import { HardHat, Presentation, SearchCheck, ShieldCheck } from 'lucide-react';
import type { Content } from '@/lib/content';

export default function Hse({ c }: { c: Content }) {
  const h = c.s.hse;
  const items = [
    { t: h.h1, Icon: HardHat },
    { t: h.h2, Icon: Presentation },
    { t: h.h3, Icon: ShieldCheck },
    { t: h.h4, Icon: SearchCheck },
  ];
  return (
    <section id="hse" aria-labelledby="hse-title" className="on-navy relative overflow-hidden bg-navy py-20 text-white lg:py-28">
      <div aria-hidden="true" className="bp-grid-white pointer-events-none absolute inset-x-0 -top-24 -bottom-24" data-hse-grid />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -start-40 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(59,111,196,0.28),transparent_65%)]" />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end" data-head>
          <div>
            <p className="kicker">
              <span className="kicker-line" data-kicker-line aria-hidden="true" />
              <span data-kicker-text>{h.hseKicker}</span>
            </p>
            <h2 id="hse-title" className="h2 mt-4 !text-white" data-split>
              {h.hseTitle}
            </h2>
          </div>
          <p className="text-[18px] leading-relaxed text-[#d5e0f2] lg:pb-2" data-head-lead>
            {h.hseLead}
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-hse-items>
          {items.map(({ t, Icon }) => (
            <li
              key={t}
              data-hse-item
              className="rounded-[12px] border border-white/15 bg-white/[0.06] p-6 backdrop-blur-[2px] transition-[background-color,border-color,translate] duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.1]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-white text-navy" aria-hidden="true" data-draw>
                <Icon className="h-6 w-6" />
              </span>
              <p className="mt-5 font-semibold leading-snug text-white">{t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
