import { Mail, MapPin, Phone } from 'lucide-react';
import type { Content } from '@/lib/content';
import { imageUrl } from '@/lib/images';
import Year from './Year';

/** Navy footer: logo and company line, section links, contact, registration. */
export default function Footer({ c, nav }: { c: Content; nav: { id: string; label: string }[] }) {
  const f = c.s.footer;
  return (
    <footer className="site-footer">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.1fr_0.9fr] lg:gap-10 lg:py-20">
        <div>
          <span className="logo-plate">
            <img src={imageUrl('logo/web', 320)} alt={c.company.wordmark} width={150} height={79} loading="lazy" className="h-auto w-[150px]" />
          </span>
          <p className="mt-6 max-w-[340px] text-[15px] leading-relaxed">
            <strong className="block font-head text-[18px] font-bold text-white">{c.company.name}</strong>
            {f.fb1v}
          </p>
        </div>

        <div>
          <p className="footer-head">{c.ui.mainNav}</p>
          <ul className="mt-3 grid">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="footer-link">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="footer-head">{c.s.nav.nContact}</p>
          <ul className="mt-3 grid text-[15px]">
            <li>
              <a href={c.contact.phoneHref} className="footer-link gap-3 !text-white">
                <Phone className="h-4 w-4 text-accent-l" aria-hidden="true" />
                <span className="ltr-nums">{c.contact.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${c.contact.email}`} className="footer-link gap-3">
                <Mail className="h-4 w-4 text-accent-l" aria-hidden="true" />
                <span>{c.contact.email}</span>
              </a>
            </li>
            <li className="mt-2 flex gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-accent-l" aria-hidden="true" />
              <span>{c.s.contact.addr}</span>
            </li>
          </ul>
        </div>

        <div>
          <p className="footer-head">{c.s.nav.nCompany}</p>
          <dl className="mt-5 grid gap-4 text-[15px]">
            <div>
              <dt className="text-[13px]">{f.fb3}</dt>
              <dd className="font-semibold text-white">
                <span className="ltr-nums">{c.company.unifiedNo}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[13px]">{f.fb2}</dt>
              <dd className="font-semibold text-white">{f.fb2v}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="wrap py-6 text-[14px]">
          © <Year /> {c.company.name}. {f.rights}
        </p>
      </div>
    </footer>
  );
}
