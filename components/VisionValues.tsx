import { Award, Compass, Handshake, HeartHandshake, Lightbulb, ShieldCheck, Target } from 'lucide-react';
import type { Content } from '@/lib/content';

const valueIcons = [Award, Handshake, ShieldCheck, Lightbulb, HeartHandshake];

export default function VisionValues({ c }: { c: Content }) {
  const cards = [
    { title: c.ui.vision, text: c.vision, Icon: Compass },
    { title: c.ui.mission, text: c.mission, Icon: Target },
  ];
  return (
    <section id="vision" aria-labelledby="vm-title" className="section bg-paper">
      <div className="wrap">
        <div data-head>
          <h2 id="vm-title" className="kicker">
            <span className="kicker-line" data-kicker-line aria-hidden="true" />
            <span data-kicker-text>{c.vmKicker}</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden border border-edge bg-edge lg:grid-cols-2">
          {cards.map(({ title, text, Icon }, i) => (
            <article key={title} data-vm-card={i} className="relative bg-white p-8 md:p-12">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] bg-accent" />
              <div className="flex items-center gap-3">
                <Icon className="h-6 w-6 text-accent" aria-hidden="true" data-draw />
                <h3 className="kicker !text-navy">{title}</h3>
              </div>
              <p className="mt-6 font-head text-[26px] font-bold leading-[1.25] tracking-[-0.015em] text-navy md:text-[32px] rtl:text-[21px] rtl:leading-[1.7] rtl:tracking-normal rtl:md:text-[25px]">
                {text}
              </p>
            </article>
          ))}
        </div>

        <h3 className="h3 mt-20" data-fade>
          {c.ui.valuesTitle}
        </h3>
        <ul className="mt-8 grid grid-cols-1 border-t border-steel-l xs:grid-cols-2 lg:grid-cols-5" data-values>
          {c.values.map((v, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <li key={v.title} className="border-b border-edge py-7 pe-6 lg:border-b-0" data-value>
                <span className="flex items-center justify-between">
                  <Icon className="h-7 w-7 text-accent" aria-hidden="true" data-draw />
                  <span className="font-head text-[13px] font-bold text-steel-m ltr-nums" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </span>
                <h4 className="mt-5 font-head text-[20px] font-bold leading-tight text-navy rtl:text-[18px]">{v.title}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
