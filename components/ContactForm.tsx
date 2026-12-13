'use client';

import { useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { Mail, X } from 'lucide-react';
import { WhatsAppIcon } from './icons';
import { FORM_ENDPOINT, FORM_KEY } from '@/lib/site';
import { prefersReducedMotion } from '@/lib/motion-store';

type Labels = {
  lName: string;
  lPhone: string;
  lCo: string;
  lType: string;
  lMsg: string;
  phMsg: string;
  options: string[];
  sendEmail: string;
  sendWa: string;
  needName: string;
  badPhone: string;
  waOpen: string;
  sending: string;
  sent: string;
  sendError: string;
  notConfigured: string;
  dismiss: string;
  required: string;
  choose: string;
  subject: string;
  msgName: string;
  msgPhone: string;
  msgCompany: string;
  msgType: string;
  waGreeting: string;
};

type Status = 'idle' | 'sending' | 'success';
type Toast = { kind: 'success' | 'error' | 'info'; text: string; id: number } | null;

/** Arabic-Indic (٠-٩) and Persian (۰-۹) digits -> 0-9, so numbers typed on Arabic keyboards validate. */
const toLatin = (s: string) => s.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (c) => String((c.charCodeAt(0) & 0xf) % 10));
const digits = (s: string) => toLatin(s).replace(/\D/g, '');
const badPhone = (p: string) => digits(p).length < 7 || digits(p).length > 15 || /[^\d\s+()-]/.test(toLatin(p));
let toastSeq = 0;

export default function ContactForm({ t, whatsapp, siteName }: { t: Labels; whatsapp: string; siteName: string }) {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [toast, setToast] = useState<Toast>(null);
  const [message, setMessage] = useState('');
  const timer = useRef<number | undefined>(undefined);

  // "Request a quote for this" from the product modal pre-fills the message.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const line = String((e as CustomEvent<string>).detail || '');
      if (!line) return;
      setMessage((m) => (m.includes(line) ? m : m.trim() ? `${line}\n${m}` : `${line}\n`));
      window.setTimeout(() => {
        const el = msgRef.current;
        if (!el) return;
        el.focus({ preventScroll: true });
        el.setSelectionRange(el.value.length, el.value.length);
      }, 1150);
    };
    window.addEventListener('ufuq:prefill', onPrefill);
    return () => window.removeEventListener('ufuq:prefill', onPrefill);
  }, []);

  // Toast slides in, auto-dismisses.
  useEffect(() => {
    if (!toast) return;
    if (toastRef.current && !prefersReducedMotion()) {
      gsap.fromTo(toastRef.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), toast.kind === 'error' ? 9000 : 6500);
    return () => window.clearTimeout(timer.current);
  }, [toast]);

  const read = () => {
    const f = formRef.current!;
    const v = (n: string) => ((f.elements.namedItem(n) as HTMLInputElement | null)?.value || '').trim();
    return { name: v('name'), phone: toLatin(v('phone')), company: v('company'), type: v('type'), message: message.trim(), bot: (f.elements.namedItem('botcheck') as HTMLInputElement).checked };
  };

  const validate = (d: ReturnType<typeof read>) => {
    const e: { name?: string; phone?: string } = {};
    if (!d.name) e.name = t.needName;
    // Phone is required: an empty or malformed number gets the same "valid phone number" message.
    if (!d.phone || badPhone(d.phone)) e.phone = t.badPhone;
    setErrors(e);
    const first = e.name ? 'name' : e.phone ? 'phone' : null;
    if (first) (formRef.current!.elements.namedItem(first) as HTMLElement).focus();
    return !first;
  };

  const compose = (d: ReturnType<typeof read>) =>
    [
      `${t.msgName}: ${d.name}`,
      `${t.msgPhone}: ${d.phone}`,
      d.company && `${t.msgCompany}: ${d.company}`,
      d.type && `${t.msgType}: ${d.type}`,
      d.message && `\n${d.message}`,
    ]
      .filter(Boolean)
      .join('\n');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const d = read();
    if (!validate(d)) return;
    if (d.bot) return; // honeypot ticked: silently ignore
    if (!FORM_KEY) {
      setToast({ kind: 'error', text: t.notConfigured, id: ++toastSeq });
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: t.subject,
          from_name: siteName,
          name: d.name,
          phone: d.phone,
          company: d.company,
          project_type: d.type,
          message: compose(d),
          botcheck: false,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || json.success !== true) throw new Error('send failed');
      setStatus('success');
      setToast({ kind: 'success', text: t.sent, id: ++toastSeq });
      formRef.current?.reset();
      setMessage('');
      window.setTimeout(() => setStatus('idle'), 2600);
    } catch {
      setStatus('idle');
      setToast({ kind: 'error', text: t.sendError, id: ++toastSeq });
    }
  };

  const onWhatsApp = () => {
    const d = read();
    if (!validate(d)) return;
    const text = `${t.waGreeting}\n\n${compose(d)}`;
    window.open(`${whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setToast({ kind: 'info', text: t.waOpen, id: ++toastSeq });
  };

  // Re-check while typing (not on blur: removing the message on blur would shift the buttons mid-click).
  const onFieldInput = (name: 'name' | 'phone') => {
    if (!errors[name]) return;
    const d = read();
    const ok = name === 'name' ? !!d.name : !!d.phone && !badPhone(d.phone);
    if (ok) setErrors((e) => ({ ...e, [name]: undefined }));
  };

  return (
    <>
      {/* method="post": if someone submits before the script loads, the details never end up in the URL. */}
      <form ref={formRef} method="post" noValidate onSubmit={onSubmit} className="grid gap-5" data-form>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field" data-field>
            <label htmlFor={`${uid}-name`}>
              {t.lName} <span aria-hidden="true" className="text-[#b42318]">*</span>
              <span className="sr-only"> ({t.required})</span>
            </label>
            <div className="control">
              <input id={`${uid}-name`} name="name" type="text" autoComplete="name" required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? `${uid}-name-err` : undefined}
                onInput={() => onFieldInput('name')}
              />
              <span className="field-line" aria-hidden="true" />
            </div>
            {errors.name && (
              <p id={`${uid}-name-err`} className="field-error">
                {errors.name}
              </p>
            )}
          </div>
          <div className="field" data-field>
            <label htmlFor={`${uid}-phone`}>
              {t.lPhone} <span aria-hidden="true" className="text-[#b42318]">*</span>
              <span className="sr-only"> ({t.required})</span>
            </label>
            <div className="control">
              <input id={`${uid}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" dir="ltr" className="rtl:text-right" required
                aria-invalid={errors.phone ? true : undefined}
                aria-describedby={errors.phone ? `${uid}-phone-err` : undefined}
                onInput={() => onFieldInput('phone')}
              />
              <span className="field-line" aria-hidden="true" />
            </div>
            {errors.phone && (
              <p id={`${uid}-phone-err`} className="field-error">
                {errors.phone}
              </p>
            )}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="field" data-field>
            <label htmlFor={`${uid}-co`}>{t.lCo}</label>
            <div className="control">
              <input id={`${uid}-co`} name="company" type="text" autoComplete="organization" />
              <span className="field-line" aria-hidden="true" />
            </div>
          </div>
          <div className="field" data-field>
            <label htmlFor={`${uid}-type`}>{t.lType}</label>
            <div className="control">
              <select id={`${uid}-type`} name="type" defaultValue="">
                <option value="">{t.choose}</option>
                {t.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
              <span className="field-line" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="field" data-field>
          <label htmlFor={`${uid}-msg`}>{t.lMsg}</label>
          <div className="control">
            <textarea
              ref={msgRef}
              id={`${uid}-msg`}
              name="message"
              rows={5}
              placeholder={t.phMsg}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <span className="field-line" aria-hidden="true" />
          </div>
        </div>
        {/* Honeypot: hidden from people, tempting for bots */}
        <div aria-hidden="true" className="absolute -start-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this empty
            <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2" data-field>
          <button type="submit" className="btn btn-primary w-full" disabled={status === 'sending'} aria-busy={status === 'sending'} data-magnetic>
            {status === 'sending' ? (
              <>
                <span className="spinner" aria-hidden="true" />
                <span>{t.sending}</span>
              </>
            ) : status === 'success' ? (
              <>
                <svg viewBox="0 0 24 24" className="check-morph" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span>{t.sendEmail}</span>
              </>
            ) : (
              <>
                <Mail aria-hidden="true" />
                <span>{t.sendEmail}</span>
              </>
            )}
          </button>
          <button type="button" className="btn btn-wa w-full" onClick={onWhatsApp}>
            <WhatsAppIcon />
            <span>{t.sendWa}</span>
          </button>
        </div>
      </form>

      <div aria-live="polite" role="status">
        {toast && (
          <div ref={toastRef} key={toast.id} className={`toast is-${toast.kind}`}>
            <p className="flex-1 pt-0.5">{toast.text}</p>
            <button type="button" className="icon-btn !h-9 !w-9 shrink-0 !border-0" onClick={() => setToast(null)} aria-label={t.dismiss}>
              <X aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
