'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUp } from 'lucide-react';
import { WhatsAppIcon } from './icons';
import { prefersReducedMotion, scrollToTarget } from '@/lib/motion-store';

export default function FloatingActions({ whatsapp, label, topLabel }: { whatsapp: string; label: string; topLabel: string }) {
  const ringRef = useRef<HTMLSpanElement>(null);
  const [showTop, setShowTop] = useState(false);

  // Back-to-top visibility.
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // WhatsApp pulse: a ring every ~3 s, 3 pulses, then rest until 20 s without interaction.
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring || prefersReducedMotion()) return;
    let idleTimer: number | undefined;
    let tl: gsap.core.Timeline | null = null;
    const pulse = () => {
      tl?.kill();
      tl = gsap.timeline({ delay: 1.5 });
      for (let i = 0; i < 3; i++) {
        tl.fromTo(ring, { scale: 1, opacity: 0.7 }, { scale: 1.75, opacity: 0, duration: 1.4, ease: 'power2.out' }, i * 3);
      }
      tl.eventCallback('onComplete', armIdle);
    };
    const armIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(pulse, 20000);
    };
    const onActivity = () => {
      if (tl?.isActive()) return;
      armIdle();
    };
    pulse();
    const events = ['scroll', 'pointermove', 'keydown', 'touchstart'] as const;
    events.forEach((e) => window.addEventListener(e, onActivity, { passive: true }));
    return () => {
      tl?.kill();
      window.clearTimeout(idleTimer);
      events.forEach((e) => window.removeEventListener(e, onActivity));
    };
  }, []);

  return (
    <div data-inert-with-menu>
      <button
        type="button"
        className="fab fab-top"
        data-visible={showTop}
        aria-label={topLabel}
        tabIndex={showTop ? 0 : -1}
        onClick={() => scrollToTarget('#top', { focus: false })}
      >
        <ArrowUp aria-hidden="true" />
      </button>
      <a href={whatsapp} className="fab fab-wa" target="_blank" rel="noopener noreferrer" aria-label={label}>
        <span className="ring" ref={ringRef} aria-hidden="true" />
        <WhatsAppIcon />
      </a>
    </div>
  );
}
