import type { Content } from '@/lib/content';
import { imageUrl } from '@/lib/images';
import Year from './Year';

/** Footer styled as an engineering-drawing title block. */
export default function Footer({ c, nav }: { c: Content; nav: { id: string; label: string }[] }) {
  const f = c.s.footer;
  return (
    <footer className="bg-steelbg py-12 lg:py-16">
      <div className="wrap">
        <div className="title-block grid-cols-1 md:grid-cols-[1.1fr_1fr_1fr] lg:grid-cols-[1.2fr_1.3fr_1fr_1fr_1fr]">
          <div className="flex items-center justify-center border-b p-6 md:row-span-2 md:border-e lg:row-span-1 lg:border-b-0">
            <img src={imageUrl('logo/web', 320)} alt={c.company.wordmark} width={170} height={90} loading="lazy" className="h-auto w-[170px]" />
          </div>
          <div className="border-b p-5 lg:border-b-0 lg:border-e">
            <span className="tb-label">{f.fb1}</span>
            <p className="font-head text-[20px] font-bold leading-tight text-navy">{c.company.name}</p>
            <p className="mt-1 text-[14px] leading-snug text-muted">{f.fb1v}</p>
          </div>
          <div className="border-b p-5 md:border-s lg:border-s-0 lg:border-b-0 lg:border-e">
            <span className="tb-label">{f.fb2}</span>
            <p className="font-semibold text-ink">{f.fb2v}</p>
          </div>
          <div className="border-b p-5 md:border-b-0 lg:border-e">
            <span className="tb-label">{f.fb3}</span>
            <p className="font-semibold text-ink ltr-nums">{c.company.unifiedNo}</p>
          </div>
          <div className="p-5 md:border-s lg:border-s-0">
            <span className="tb-label">{f.fb4}</span>
            <a href={c.contact.phoneHref} className="font-semibold text-navy underline-offset-4 hover:underline">
              <span className="ltr-nums">{c.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-5 border-t border-steel-l/70 pt-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="footer-link">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={`mailto:${c.contact.email}`} className="footer-link font-semibold !text-blue">
            {c.contact.email}
          </a>
        </div>
        <p className="mt-4 text-[14px] text-muted">
          © <Year /> {c.company.name}. {f.rights}
        </p>
      </div>
    </footer>
  );
}
