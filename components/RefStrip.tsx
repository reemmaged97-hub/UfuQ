import { BadgeCheck, Handshake } from 'lucide-react';
import type { Content } from '@/lib/content';

export default function RefStrip({ c }: { c: Content }) {
  const r = c.s.references;
  return (
    <section id="references" aria-labelledby="ref-title" className="border-y border-edge bg-sky">
      <div className="wrap flex flex-col gap-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:py-9">
        <h2 id="ref-title" className="flex items-start gap-4 font-head text-[22px] font-bold leading-tight text-navy md:text-[26px] rtl:text-[20px] rtl:md:text-[22px]" data-fade>
          <span className="icon-tile !h-12 !w-12 shrink-0 !bg-white" aria-hidden="true">
            <Handshake />
          </span>
          <span className="pt-2.5 lg:max-w-[560px]">{r.refTitle}</span>
        </h2>
        <ul className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8" data-stagger>
          {[r.ref1, r.ref2, r.ref3].map((t) => (
            <li key={t} className="flex items-center gap-2.5 text-[15px] font-semibold text-steel-d">
              <BadgeCheck className="h-5 w-5 shrink-0 text-blue" aria-hidden="true" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
