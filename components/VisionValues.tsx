import { Award, Compass, Handshake, HeartHandshake, Lightbulb, ShieldCheck, Target } from 'lucide-react';
import type { Content } from '@/lib/content';

const valueIcons = [Award, Handshake, ShieldCheck, Lightbulb, HeartHandshake];

export default function VisionValues({ c }: { c: Content }) {
  const cards = [
    { title: c.ui.vision, text: c.vision, Icon: Compass },
    { title: c.ui.mission, text: c.mission, Icon: Target },
  ];
  return (
    <section id="vision" aria-labelledby="vm-title" className="section relative overflow-hidden bg-paper">
      <div aria-hidden="true" className="bp-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]" />
      <div className="wrap relative">
        <div data-head>
          <h2 id="vm-title" className="kicker">
            <span className="kicker-line" data-kicker-line aria-hidden="true" />
            <span data-kicker-text>{c.vmKicker}</span>
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {cards.map(({ title, text, Icon }, i) => (
            <article
              key={title}
              data-vm-card={i}
              className={`card relative overflow-hidden p-7 md:p-10 ${i === 1 ? 'bg-navy !border-navy text-white' : ''}`}
            >
              <div
                aria-hidden="true"
                className={`absolute -end-10 -top-10 h-40 w-40 rounded-full ${i === 1 ? 'bg-white/[0.06]' : 'bg-sky'}`}
              />
              <div className="relative">
                <div className="flex items-center gap-4">
                  <span className={`icon-tile ${i === 1 ? '!bg-white/10 !text-white' : ''}`} aria-hidden="true" data-draw>
                    <Icon />
                  </span>
                  <h3 className={`h3 ${i === 1 ? '!text-white' : ''}`}>{title}</h3>
                </div>
                <p
                  className={`mt-6 font-head text-[26px] font-semibold leading-[1.25] md:text-[30px] rtl:text-[21px] rtl:leading-[1.7] rtl:md:text-[24px] ${
                    i === 1 ? 'text-white' : 'text-navy'
                  }`}
                >
                  {text}
                </p>
              </div>
            </article>
          ))}
        </div>

        <h3 className="h3 mt-16" data-fade>
          {c.ui.valuesTitle}
        </h3>
        <ul className="mt-6 grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-5" data-values>
          {c.values.map((v, i) => {
            const Icon = valueIcons[i % valueIcons.length];
            return (
              <li key={v.title} className="card p-6 transition-[box-shadow,border-color] duration-300 hover:border-[#c5d3ea] hover:shadow-[0_18px_36px_rgba(15,27,51,0.10)]" data-value>
                <span className="icon-tile !h-12 !w-12" aria-hidden="true" data-draw>
                  <Icon className="!h-6 !w-6" />
                </span>
                <h4 className="mt-5 font-head text-[21px] font-bold leading-tight text-navy rtl:text-[18px]">{v.title}</h4>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{v.text}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
