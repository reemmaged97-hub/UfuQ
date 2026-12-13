import { ExternalLink } from 'lucide-react';
import SectionHead from './SectionHead';
import type { Content } from '@/lib/content';

export default function Company({ c }: { c: Content }) {
  const r = c.s.registration;
  const reg = c.company.registration;
  const rows: { k: string; v: React.ReactNode }[] = [
    { k: r.t1, v: c.company.name },
    { k: r.t2, v: r.t2v },
    { k: r.t3, v: <span className="ltr-nums">{c.company.unifiedNo}</span> },
    {
      k: r.t4,
      v: (
        <>
          <span className="ltr-nums">{reg.gregorian}</span>
          <span className="mx-2 text-steel-m" aria-hidden="true">
            ·
          </span>
          <span className="ltr-nums">{reg.hijri}</span>
        </>
      ),
    },
    {
      k: r.t5,
      v: (
        <span className="inline-flex items-center gap-2.5 rounded-full bg-[#e8f5ee] px-3 py-1 text-[14px] font-semibold text-[#0d6b3b]">
          <span className="pulse-dot" aria-hidden="true" />
          {r.t5v}
        </span>
      ),
    },
    { k: r.t6, v: <span className="ltr-nums">{c.company.taxNo}</span> },
    { k: r.t7, v: <span className="ltr-nums">{c.company.zatcaNo}</span> },
  ];
  const verify = [
    { label: r.v1, href: c.company.verify.ministryOfCommerce },
    { label: r.v2, href: c.company.verify.zatca },
  ];
  return (
    <section id="company" data-anchor aria-labelledby="company-title" className="section bg-paper">
      <div className="wrap grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHead kicker={r.coKicker} title={r.coTitle} lead={r.coLead} id="company-title" />
          <ul className="mt-8 flex flex-wrap gap-3" data-stagger>
            {verify.map((v) => (
              <li key={v.href}>
                <a className="btn btn-ghost" href={v.href} target="_blank" rel="noopener noreferrer">
                  <span>
                    {c.ui.verify}: {v.label}
                  </span>
                  <ExternalLink aria-hidden="true" className="!h-[18px] !w-[18px]" />
                  <span className="sr-only">{c.ui.opensNewTab}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden border-t-2 border-navy bg-white">
          <table className="w-full border-collapse text-start" data-table>
            <caption className="sr-only">{r.coTitle}</caption>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-edge" data-row-fade>
                  <th scope="row" className="w-[42%] px-5 py-[18px] text-start align-top text-[14px] font-medium text-steel md:px-7">
                    {row.k}
                  </th>
                  <td className="px-5 py-[18px] align-top font-semibold text-navy md:px-7">{row.v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
