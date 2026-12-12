import { Mail, MapPin, Phone } from 'lucide-react';
import SectionHead from './SectionHead';
import ContactForm from './ContactForm';
import { WhatsAppIcon } from './icons';
import type { Content } from '@/lib/content';

export default function Contact({ c }: { c: Content }) {
  const k = c.s.contact;
  const fm = c.s.formMessages;
  return (
    <section id="contact" data-anchor aria-labelledby="contact-title" className="section relative overflow-hidden bg-paper">
      <div aria-hidden="true" className="bp-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,#000,transparent_70%)]" />
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHead kicker={k.ctKicker} title={k.ctTitle} lead={k.ctLead} id="contact-title" />
          <a
            href={c.contact.phoneHref}
            className="-mb-1 mt-8 inline-block py-1 font-head text-[40px] font-extrabold leading-none text-navy hover:text-blue sm:text-[52px]"
            data-phone
          >
            <span className="ltr-nums inline-block" data-phone-split>
              {c.contact.phoneDisplay}
            </span>
          </a>
          <div className="mt-7 flex flex-wrap gap-3" data-stagger>
            <a href={c.contact.phoneHref} className="btn btn-primary" data-magnetic>
              <Phone aria-hidden="true" />
              {k.ctCall}
            </a>
            <a href={c.contact.whatsapp} className="btn btn-wa" target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon />
              {k.ctWa}
              <span className="sr-only">{c.ui.opensNewTab}</span>
            </a>
          </div>
          <dl className="mt-10 grid gap-5 border-t border-edge pt-8" data-stagger>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-white text-blue shadow-[0_1px_2px_rgba(15,27,51,0.06)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{c.ui.email}</span>
              </dt>
              <dd className="self-center">
                <a href={`mailto:${c.contact.email}`} className="font-semibold text-navy underline-offset-4 hover:text-blue hover:underline">
                  {c.contact.email}
                </a>
              </dd>
            </div>
            <div className="flex gap-4">
              <dt className="grid h-11 w-11 shrink-0 place-items-center rounded-[8px] bg-white text-blue shadow-[0_1px_2px_rgba(15,27,51,0.06)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
                <span className="sr-only">{c.ui.address}</span>
              </dt>
              <dd className="self-center font-semibold text-ink">{k.addr}</dd>
            </div>
          </dl>
        </div>
        <div className="card p-6 sm:p-8 lg:p-10" data-form-card>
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
    </section>
  );
}
