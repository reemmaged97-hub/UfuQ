import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHead from './SectionHead';
import ContactForm from './ContactForm';
import { WhatsAppIcon } from './icons';
import type { Content } from '@/lib/content';

export default function Contact({ c }: { c: Content }) {
  const k = c.s.contact;
  const fm = c.s.formMessages;
  return (
    <section id="contact" data-anchor aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <div className="grid overflow-hidden rounded-[var(--radius-card-lg)] shadow-[var(--shadow-soft)] lg:grid-cols-[0.9fr_1.1fr]">
        <div className="on-dark relative overflow-hidden p-7 sm:p-10 lg:p-14">
          <div aria-hidden="true" className="bp-grid-white pointer-events-none absolute inset-0" />
          <div className="relative">
          <SectionHead kicker={k.ctKicker} title={k.ctTitle} lead={k.ctLead} id="contact-title" />
          <a
            href={c.contact.phoneHref}
            className="-mb-2.5 mt-8 inline-block whitespace-nowrap py-2.5 font-head text-[clamp(24px,7.2vw,48px)] font-extrabold leading-none tracking-[-0.02em] text-white hover:text-accent-l"
            data-phone
          >
            <span className="ltr-nums inline-block" data-phone-split>
              {c.contact.phoneDisplay}
            </span>
          </a>
          <div className="mt-8 flex flex-wrap gap-3" data-stagger>
            <a href={c.contact.phoneHref} className="btn btn-primary" data-magnetic>
              <Phone aria-hidden="true" />
              {k.ctCall}
            </a>
            <a href={c.contact.whatsapp} className="btn btn-light" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {k.ctWa}
              <span className="sr-only">{c.ui.opensNewTab}</span>
            </a>
          </div>
          <dl className="mt-10 grid gap-5 border-t border-white/12 pt-8" data-stagger>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center bg-white/[0.08] text-accent-l">
                <Mail className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{c.ui.email}</span>
              </dt>
              <dd className="self-center">
                <a href={`mailto:${c.contact.email}`} className="font-semibold text-white underline-offset-4 hover:underline">
                  {c.contact.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center bg-white/[0.08] text-accent-l">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{c.ui.address}</span>
              </dt>
              <dd className="self-center font-semibold text-white">{k.addr}</dd>
            </div>
          </dl>
          </div>
        </div>
        <div className="bg-white p-6 sm:p-10 lg:p-14" data-form-card>
          <ContactForm
            whatsapp={c.contact.whatsapp}
            siteName={c.company.nameEn}
            t={{
              lName: k.lName,
              lPhone: k.lPhone,
              lCo: k.lCo,
              lType: k.lType,
              lMsg: k.lMsg,
              phMsg: k.phMsg,
              options: [k.o1, k.o2, k.o3, k.o4, k.o5, k.o6],
              sendEmail: k.sendEmail,
              sendWa: k.sendWa,
              needName: fm.needName,
              badPhone: c.ui.badPhone,
              waOpen: fm.waOpen,
              sending: c.ui.sending,
              sent: c.ui.sent,
              sendError: c.ui.sendError,
              notConfigured: c.ui.notConfigured,
              dismiss: c.ui.dismiss,
              required: c.ui.required,
              choose: c.ui.choose,
              subject: c.ui.subject,
              msgName: c.ui.msgName,
              msgPhone: c.ui.msgPhone,
              msgCompany: c.ui.msgCompany,
              msgType: c.ui.msgType,
              waGreeting: c.ui.waGreeting,
            }}
          />
        </div>
        </div>
      </div>
    </section>
  );
}
