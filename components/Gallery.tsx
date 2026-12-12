'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { ImageSet } from '@/lib/images';
import { lockScroll, prefersReducedMotion } from '@/lib/motion-store';

export type GalleryView = { img: ImageSet; caption: string; wide: boolean; tall: boolean };

type Props = {
  items: GalleryView[];
  head: React.ReactNode;
  label: string;
  ui: { close: string; prev: string; next: string; openPhoto: string };
};

export default function Gallery({ items, head, label, ui }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  const flipFrom = useRef<DOMRect | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const total = items.length;
  const item = items[index];

  const open = (i: number) => {
    const btn = thumbs.current[i];
    opener.current = btn;
    flipFrom.current = btn?.querySelector('img')?.getBoundingClientRect() ?? null;
    setIndex(i);
    setIsOpen(true);
    dialogRef.current?.showModal();
    lockScroll(true);
  };

  // FLIP: the large image starts where the thumbnail was and grows into place.
  useLayoutEffect(() => {
    if (!isOpen) return;
    const from = flipFrom.current;
    flipFrom.current = null;
    if (!from || prefersReducedMotion()) return;
    const img = imgRef.current;
    if (!img) return;
    const to = img.getBoundingClientRect();
    if (!to.width || !to.height) return;
    const s = Math.max(from.width / to.width, from.height / to.height);
    gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
    gsap.fromTo(chromeRef.current, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.25 });
    gsap.fromTo(
      img,
      {
        x: from.left + from.width / 2 - (to.left + to.width / 2),
        y: from.top + from.height / 2 - (to.top + to.height / 2),
        scale: s,
        opacity: 0.6,
      },
      { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.6, ease: 'power3.inOut', clearProps: 'transform' },
    );
  }, [isOpen]);

  const close = useCallback(() => {
    const dlg = dialogRef.current;
    if (!dlg?.open) return;
    const done = () => {
      dlg.close();
      setIsOpen(false);
      lockScroll(false);
      opener.current?.focus({ preventScroll: true });
    };
    if (prefersReducedMotion()) return done();
    gsap.to([backdropRef.current, chromeRef.current], { opacity: 0, duration: 0.25 });
    gsap.to(imgRef.current, { opacity: 0, scale: 0.96, duration: 0.25, ease: 'power2.in', onComplete: done });
  }, []);

  const go = useCallback(
    (delta: number) => {
      const next = (index + delta + total) % total;
      const img = imgRef.current;
      if (prefersReducedMotion() || !img) return setIndex(next);
      const rtl = document.documentElement.dir === 'rtl';
      const shift = 40 * delta * (rtl ? -1 : 1);
      gsap.to(img, {
        opacity: 0,
        x: -shift,
        duration: 0.18,
        ease: 'power1.in',
        onComplete: () => {
          setIndex(next);
          gsap.fromTo(img, { opacity: 0, x: shift }, { opacity: 1, x: 0, duration: 0.35, ease: 'power3.out', clearProps: 'transform' });
        },
      });
    },
    [index, total],
  );

  useEffect(() => () => lockScroll(false), []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(rtl ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(rtl ? 1 : -1);
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    pointer.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e: React.PointerEvent) => {
    const start = pointer.current;
    pointer.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      const rtl = document.documentElement.dir === 'rtl';
      // Swipe towards the reading start = next photo.
      go((dx < 0 ? 1 : -1) * (rtl ? -1 : 1));
    }
  };

  return (
    <section id="projects" data-anchor aria-labelledby="projects-title" className="gallery section overflow-x-clip" data-gallery>
      <div className="wrap">{head}</div>
      <div className="wrap mt-12" data-gallery-viewport>
        <ul className="gallery-grid" aria-label={label} data-gallery-track>
          {items.map((g, i) => (
            <li
              key={g.img.src}
              className={`g-item${g.wide ? ' g-wide' : ''}${g.tall ? ' g-tall' : ''}`}
              style={{ ['--ar' as string]: `${g.img.width} / ${g.img.height}` }}
              data-g-item
            >
              <button
                type="button"
                ref={(el) => {
                  thumbs.current[i] = el;
                }}
                onClick={() => open(i)}
                aria-haspopup="dialog"
                aria-label={`${ui.openPhoto}: ${g.caption}`}
              >
                <picture>
                  {g.img.avif && (
                    <source
                      type="image/avif"
                      srcSet={g.img.avif}
                      sizes="(min-width: 768px) 560px, 50vw"
                    />
                  )}
                  <source type="image/webp" srcSet={g.img.webp} sizes="(min-width: 768px) 560px, 50vw" />
                  <img
                    src={g.img.src}
                    alt={g.caption}
                    width={g.img.width}
                    height={g.img.height}
                    loading="lazy"
                    decoding="async"
                    data-g-img
                  />
                </picture>
                <span className="g-cap" aria-hidden="true">
                  <span className="g-cap-inner" data-g-cap>
                    {g.caption}
                  </span>
                </span>
                <span
                  className="absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-navy shadow-sm"
                  aria-hidden="true"
                >
                  <Expand className="h-[18px] w-[18px]" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="ufuq-dialog"
        aria-label={label}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={onKeyDown}
      >
        <div ref={backdropRef} className="dlg-backdrop dlg-backdrop-dark" onClick={close} aria-hidden="true" />
        <div className="lightbox-stage" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          <div ref={chromeRef} className="relative z-[2] flex items-center justify-between p-4 md:p-6">
            <span className="font-head text-[18px] font-semibold text-white ltr-nums" aria-live="polite">
              {index + 1} / {total}
            </span>
            <button type="button" className="lb-btn" onClick={close} aria-label={ui.close}>
              <X aria-hidden="true" />
            </button>
          </div>
          <div className="relative grid place-items-center px-3 md:px-24" onClick={(e) => e.target === e.currentTarget && close()}>
            {isOpen && (
              <img
                ref={imgRef}
                src={item.img.src}
                srcSet={item.img.webp}
                sizes="92vw"
                alt={item.caption}
                width={item.img.width}
                height={item.img.height}
                className="lightbox-img"
                draggable={false}
              />
            )}
            <button
              type="button"
              className="lb-btn absolute start-3 top-1/2 hidden -translate-y-1/2 md:inline-grid"
              onClick={() => go(-1)}
              aria-label={ui.prev}
            >
              <ChevronLeft aria-hidden="true" className="flip-rtl" />
            </button>
            <button
              type="button"
              className="lb-btn absolute end-3 top-1/2 hidden -translate-y-1/2 md:inline-grid"
              onClick={() => go(1)}
              aria-label={ui.next}
            >
              <ChevronRight aria-hidden="true" className="flip-rtl" />
            </button>
          </div>
          <div className="relative z-[2] flex items-center justify-center gap-4 p-4 pb-6 md:p-6">
            <button type="button" className="lb-btn md:hidden" onClick={() => go(-1)} aria-label={ui.prev}>
              <ChevronLeft aria-hidden="true" className="flip-rtl" />
            </button>
            <p className="max-w-[640px] text-center text-[16px] font-semibold text-white">{item.caption}</p>
            <button type="button" className="lb-btn md:hidden" onClick={() => go(1)} aria-label={ui.next}>
              <ChevronRight aria-hidden="true" className="flip-rtl" />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
