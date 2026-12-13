import { Check } from 'lucide-react';
import type { Content } from '@/lib/content';

/** Trust band right under the hero: the TMG reference and three short proof points. */
export default function RefStrip({ c }: { c: Content }) {
  const r = c.s.references;
  return (
    <section id="references" aria-labelledby="ref-title" className="border-b border-edge bg-white">
      <div className="wrap grid gap-6 py-9 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:py-10">
        <h2
          id="ref-title"
          className="max-w-[620px] font-head text-[21px] font-bold leading-snug tracking-[-0.01em] text-navy md:text-[24px] rtl:text-[19px] rtl:tracking-normal rtl:md:text-[21px]"
          data-fade
        >
          {r.refTitle}
        </h2>
        <ul className="grid gap-3 sm:flex sm:flex-wrap sm:gap-x-8" data-stagger>
          {[r.ref1, r.ref2, r.ref3].map((t) => (
            <li key={t} className="flex items-center gap-3 text-[15px] font-semibold text-steel-d">
              <span className="grid h-6 w-6 shrink-0 place-items-center bg-accent text-white" aria-hidden="true">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
