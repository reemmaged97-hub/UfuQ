'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ArrowRight,
  Blinds,
  Box,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  Columns2,
  Construction,
  DoorClosedLocked,
  Fence,
  House,
  Signpost,
  SprayCan,
  StairsArrowUpRight,
  Store,
  Tent,
  UtilityPole,
  X,
  type LucideIcon,
} from 'lucide-react';
import { IBeamIcon } from './icons';
import type { ImageSet } from '@/lib/images';
import { lockScroll, prefersReducedMotion, scrollToTarget } from '@/lib/motion-store';

/** Icon per product slug (content/content.json → products); unknown slugs fall back to the I-beam. */
const PRODUCT_ICONS: Record<string, LucideIcon | typeof IBeamIcon> = {
  stairs: StairsArrowUpRight,
  canopies: Tent,
  sandblasting: SprayCan,
  'armored-doors': DoorClosedLocked,
  'manhole-covers': CircleDot,
  roofing: House,
  signs: Signpost,
  aluminium: Columns2,
  enclosures: Box,
  poles: UtilityPole,
  handrails: Fence,
  frames: IBeamIcon,
  scaffolding: Construction,
  'garage-doors': Blinds,
  retail: Store,
};

function TileIcon({ slug }: { slug: string }) {
  const Icon = PRODUCT_ICONS[slug] ?? IBeamIcon;
  return <Icon strokeWidth={1.75} />;
}

export type ProductView = { slug: string; name: string; description: string; img: ImageSet | null };

type Props = {
  products: ProductView[];
  head: React.ReactNode;
  ui: {
    close: string;
    prev: string;
    next: string;
    of: string;
    openProduct: string;
    photoComing: string;
    quote: string;
    productPrefix: string;
  };
};

/** Placeholder for products without a photo yet: navy blueprint panel + I-beam + name. */
function Placeholder({ name, note }: { name: string; note: string }) {
  return (
    <div className="ph-steel" role="img" aria-label={`${name} — ${note}`}>
      <div className="ph-inner">
        <IBeamIcon className="ph-icon" />
        <span className="ph-name">{name}</span>
        <span className="border border-white/25 px-2.5 py-1 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-ondark rtl:normal-case rtl:tracking-normal">{note}</span>
      </div>
    </div>
  );
}

export default function Products({ products, head, ui }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const swapRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const tilesRef = useRef<(HTMLButtonElement | null)[]>([]);
  const busy = useRef(false);
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const total = products.length;
  const p = products[index];

  const open = (i: number) => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    openerRef.current = tilesRef.current[i];
    setIndex(i);
    setIsOpen(true);
    dlg.showModal();
    lockScroll(true);
    if (!prefersReducedMotion()) {
      gsap.fromTo(backdropRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, scale: 0.96, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'power3.out', clearProps: 'transform' },
      );
    }
  };

  const close = useCallback((opts: { returnFocus?: boolean; then?: () => void } = {}) => {
    const dlg = dialogRef.current;
    if (!dlg || !dlg.open) return;
    const { returnFocus = true, then } = opts;
    const done = () => {
      dlg.close();
      setIsOpen(false);
      lockScroll(false);
      if (returnFocus) openerRef.current?.focus({ preventScroll: true });
      then?.();
    };
    if (prefersReducedMotion()) return done();
    gsap.to(backdropRef.current, { opacity: 0, duration: 0.25, ease: 'power2.in' });
    gsap.to(panelRef.current, { opacity: 0, scale: 0.97, duration: 0.25, ease: 'power2.in', onComplete: done });
  }, []);

  const go = useCallback(
    (delta: number) => {
      if (busy.current) return;
      const next = (index + delta + total) % total;
      if (prefersReducedMotion()) return setIndex(next);
      busy.current = true;
      gsap.to([swapRef.current, mediaRef.current], {
        opacity: 0,
        duration: 0.16,
        ease: 'power1.in',
        onComplete: () => setIndex(next),
      });
    },
    [index, total],
  );

  // Crossfade the new product back in.
  useLayoutEffect(() => {
    if (!isOpen || !busy.current) return;
    gsap.to([swapRef.current, mediaRef.current], {
      opacity: 1,
      duration: 0.28,
      ease: 'power2.out',
      onComplete: () => {
        busy.current = false;
      },
    });
  }, [index, isOpen]);

  useEffect(() => () => lockScroll(false), []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    const rtl = document.documentElement.dir === 'rtl';
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(rtl ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(rtl ? 1 : -1);
    }
  };

  const requestQuote = () => {
    const text = `${ui.productPrefix}: ${p.name}`;
    close({
      returnFocus: false,
      then: () => {
        window.dispatchEvent(new CustomEvent('ufuq:prefill', { detail: text }));
        scrollToTarget('#contact');
      },
    });
  };

  return (
    <section id="products" data-anchor aria-labelledby="products-title" className="section bg-paper">
      <div className="wrap">
        {head}
        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5" data-tiles>
          {products.map((prod, i) => (
            <li key={prod.slug} className="flex" data-tile>
              <button
                type="button"
                className="tile"
                ref={(el) => {
                  tilesRef.current[i] = el;
                }}
                aria-haspopup="dialog"
                onClick={() => open(i)}
              >
                <span className="tile-icon" aria-hidden="true">
                  <TileIcon slug={prod.slug} />
                </span>
                <span className="tile-num ltr-nums" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="tile-name">{prod.name}</span>
                <span className="tile-go">
                  {ui.openProduct}
                  <ArrowRight aria-hidden="true" className="flip-rtl" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="ufuq-dialog"
        aria-labelledby="pd-title"
        aria-describedby="pd-desc"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={onKeyDown}
      >
        <div ref={backdropRef} className="dlg-backdrop" onClick={() => close()} aria-hidden="true" />
        <div ref={panelRef} className="modal-panel" data-lenis-prevent>
          <div ref={mediaRef} className="modal-media">
            {isOpen &&
              (p.img ? (
                <picture key={p.slug}>
                  {p.img.avif && <source type="image/avif" srcSet={p.img.avif} sizes="(min-width: 768px) 470px, 100vw" />}
                  <source type="image/webp" srcSet={p.img.webp} sizes="(min-width: 768px) 470px, 100vw" />
                  <img src={p.img.src} alt={p.name} width={p.img.width} height={p.img.height} className="kenburns" />
                </picture>
              ) : (
                <Placeholder key={p.slug} name={p.name} note={ui.photoComing} />
              ))}
          </div>
          <div className="flex flex-col p-6 md:p-8">
            <div className="flex items-center justify-between gap-4">
              <span className="font-head text-[16px] font-semibold tracking-[0.04em] text-steel" aria-live="polite">
                <span className="ltr-nums">
                  {index + 1} / {total}
                </span>
              </span>
              <button type="button" className="icon-btn" onClick={() => close()} aria-label={ui.close}>
                <X aria-hidden="true" />
              </button>
            </div>
            <div ref={swapRef} className="mt-4">
              <h3 id="pd-title" className="h3 !text-[28px] rtl:!text-[24px]">
                {p.name}
              </h3>
              <span className="mt-4 block h-[3px] w-10 bg-accent" aria-hidden="true" />
              <p id="pd-desc" className="mt-4 text-muted">
                {p.description}
              </p>
            </div>
            <div className="mt-8 grid gap-4 md:mt-auto md:pt-8">
              <button type="button" className="btn btn-primary w-full" onClick={requestQuote}>
                {ui.quote}
              </button>
              <div className="flex items-center justify-between gap-3">
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(-1)}>
                  <ChevronLeft aria-hidden="true" className="flip-rtl" />
                  {ui.prev}
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(1)}>
                  {ui.next}
                  <ChevronRight aria-hidden="true" className="flip-rtl" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  );
}
