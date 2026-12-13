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
    <section id="hse" aria-labelledby="hse-title" className="on-dark relative overflow-hidden py-20 lg:py-28">
      <div aria-hidden="true" className="bp-grid-white pointer-events-none absolute inset-x-0 -top-24 -bottom-24" data-hse-grid />
      {/* Hazard-stripe edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-2 bg-[repeating-linear-gradient(135deg,var(--accent-l)_0_14px,transparent_14px_28px)] opacity-90"
      />
      <div className="wrap relative">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16" data-head>
          <div>
            <p className="kicker">
              <span className="kicker-line" data-kicker-line aria-hidden="true" />
              <span data-kicker-text>{h.hseKicker}</span>
            </p>
            <h2 id="hse-title" className="h2 mt-5" data-split>
              {h.hseTitle}
            </h2>
          </div>
          <p className="text-[18px] leading-relaxed text-ondark lg:pb-1.5" data-head-lead>
            {h.hseLead}
          </p>
        </div>
        <ul className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4" data-hse-items>
          {items.map(({ t, Icon }, i) => (
            <li key={t} data-hse-item className="bg-navy p-7 transition-colors duration-300 hover:bg-navy-2">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center bg-accent text-white" aria-hidden="true" data-draw>
                  <Icon className="h-6 w-6" />
                </span>
                <span className="font-head text-[13px] font-bold text-ondark ltr-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-8 font-semibold leading-snug text-white">{t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
