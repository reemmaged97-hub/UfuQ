'use client';

/**
 * All scroll and text animation (CLAUDE.md §5) in one place.
 * Sections are server-rendered with data-* hooks; this component wires GSAP + ScrollTrigger + SplitText,
 * and Lenis smooth scrolling synced to GSAP's ticker. With prefers-reduced-motion nothing animates.
 */
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import Lenis from 'lenis';
import { motionStore, scrollToTarget } from '@/lib/motion-store';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);

declare global {
  interface Window {
    __ufuqMotion?: boolean;
  }
}

const EASE = 'power3.out';
/** Below this viewport height the pinned gallery strip would not fit (see .gallery.is-strip in globals.css). */
const STRIP_MIN_HEIGHT = 680;
const ONCE = (trigger: Element, start = 'top 86%') => ({ trigger, start, once: true });

function qa<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T[] {
  return Array.from(root.querySelectorAll<T>(sel));
}
function q<T extends Element = HTMLElement>(sel: string, root: ParentNode = document): T | null {
  return root.querySelector<T>(sel);
}

/** Wait for web fonts so SplitText measures final line breaks (bounded so the page never waits long). */
function fontsReady(max = 1200) {
  return Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, max))]);
}

function countUp(el: HTMLElement, duration = 1.2) {
  const to = Number(el.dataset.count);
  const from = Number(el.dataset.countFrom ?? 0);
  const o = { v: from };
  el.textContent = String(from);
  return gsap.to(o, {
    v: to,
    duration,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = String(Math.round(o.v));
    },
  });
}

/** Stroke elements of the icons inside `root`, for the draw-on reveal. */
function strokes(root: Element) {
  return qa<SVGGeometryElement>('path, circle, rect, line, polyline, polygon, ellipse', root);
}

export default function Motion() {
  useEffect(() => {
    window.__ufuqMotion = true;
    const html = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    motionStore.reduced = reduced;
    const rtl = html.dir === 'rtl';
    const dir = rtl ? -1 : 1;
    const disposers: Array<() => void> = [];
    let disposed = false;

    // Anchor links: smooth scroll with header offset, move focus to the target section.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const hash = a.getAttribute('href') || '';
      if (hash.length < 2) return;
      const target = document.getElementById(hash.slice(1));
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target, { focus: hash !== '#top' });
      history.replaceState(null, '', hash === '#top' ? window.location.pathname : hash);
    };
    document.addEventListener('click', onClick);
    disposers.push(() => document.removeEventListener('click', onClick));

    // Language switch: return to the same section, then fade the content back in.
    let switchData: { id: string; offset: number } | null = null;
    try {
      const raw = sessionStorage.getItem('ufuq-switch');
      sessionStorage.removeItem('ufuq-switch');
      if (raw) switchData = JSON.parse(raw);
    } catch {
      switchData = null;
    }
    const switched = !!switchData;
    const instantUntil = switched ? performance.now() + 1500 : 0;
    /** Right after a language switch, reveals jump to their end state instead of replaying. */
    const instant = () => performance.now() < instantUntil;
    const restorePosition = () => {
      if (!switchData) return;
      const el = switchData.id !== 'top' ? document.getElementById(switchData.id) : null;
      const y = el ? Math.max(0, el.getBoundingClientRect().top + window.scrollY - switchData.offset) : 0;
      window.scrollTo(0, y);
      motionStore.lenis?.scrollTo(y, { immediate: true, force: true });
    };
    const revealPage = () => {
      const page = document.getElementById('page');
      if (!page || !(switched || html.classList.contains('lang-switching'))) return;
      restorePosition();
      if (reduced) {
        html.classList.remove('lang-switching');
        gsap.set(page, { clearProps: 'opacity' });
      } else {
        gsap.set(page, { opacity: 0 });
        html.classList.remove('lang-switching');
        gsap.to(page, { opacity: 1, duration: 0.125, ease: 'power1.out', clearProps: 'opacity' });
      }
    };
    restorePosition();

    if (reduced) {
      html.classList.remove('js-motion', 'show-pre');
      fontsReady(600).then(revealPage);
      return () => disposers.forEach((d) => d());
    }

    // ------------------------------------------------------------------
    // Lenis smooth scroll driven by GSAP's ticker
    // ------------------------------------------------------------------
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    motionStore.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    disposers.push(() => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      motionStore.lenis = null;
    });

    restorePosition();

    // ------------------------------------------------------------------
    // Preloader + hero entrance. Their keyframes run in CSS from the first paint
    // (globals.css), so they never wait for JavaScript. GSAP adds the SplitText
    // title, the 2004 counter and the recurring logo shine, in sync with the CSS clock.
    // ------------------------------------------------------------------
    const pre = q('[data-preloader]');
    const showPre = html.classList.contains('show-pre') && !!pre;
    const PRE = showPre ? 0.95 : 0;
    if (showPre) {
      lenis.stop();
      const t = window.setTimeout(() => {
        html.classList.remove('show-pre');
        lenis.start();
      }, 1400);
      disposers.push(() => window.clearTimeout(t));
    }
    const hero = q('[data-hero]');
    /** Seconds since the CSS entrance started. */
    const elapsed = () => {
      const anim = q('[data-hero-logo]')?.getAnimations?.()[0];
      const now = document.timeline?.currentTime;
      if (anim && typeof anim.startTime === 'number' && typeof now === 'number') return (now - anim.startTime) / 1000;
      return performance.now() / 1000;
    };
    /** Delay that makes a GSAP tween start at second `t` of the CSS entrance timeline. */
    const at = (t: number) => Math.max(0, t + PRE - elapsed());

    const ctx = gsap.context(() => {});
    const mm = gsap.matchMedia();
    disposers.push(() => {
      ctx.revert();
      mm.revert();
    });

    const startShine = (delay: number) => {
      const shine = q('[data-shine]');
      if (shine)
        gsap.fromTo(
          shine,
          { '--shine-x': '-120%' },
          { '--shine-x': '260%', duration: 1.2, ease: 'power2.inOut', delay, repeat: -1, repeatDelay: 4.8 },
        );
    };
    const heroIntro = () => {
      if (!hero) return;
      if (switched || !html.classList.contains('js-motion')) {
        html.classList.remove('js-motion');
        startShine(1);
        return;
      }
      // Title: words rise from under a line mask.
      const title = q('[data-hero-title]', hero)!;
      const split = SplitText.create(title, { type: 'words,lines', mask: 'lines', linesClass: 'split-line' });
      gsap.set(title, { opacity: 1 });
      gsap.from(split.words, {
        yPercent: 110,
        duration: 0.9,
        stagger: 0.05,
        ease: 'power4.out',
        delay: at(0.45),
        onComplete: () => split.revert(),
      });
      // "2004" counts up from 1990 as its tile appears.
      const yearEl = q<HTMLElement>('[data-hero-facts] [data-count]', hero);
      if (yearEl) {
        yearEl.textContent = yearEl.dataset.countFrom ?? '1990';
        gsap.delayedCall(at(1.1), () => {
          countUp(yearEl, 1.2);
        });
      }
      startShine(at(0.7));
      // Once every keyframe has finished, drop the entrance class (elements rest in their natural state).
      gsap.delayedCall(at(2.5), () => html.classList.remove('js-motion'));
    };

    // ------------------------------------------------------------------
    // Scroll reveals (all play once)
    // ------------------------------------------------------------------
    const revealSteps: Array<() => void> = [
    () => {
      // Section headings: kicker line draws, heading lines rise from a mask, lead fades up.
      // SplitText runs lazily when a heading enters, keeping start-up work small.
      qa('[data-head]').forEach((head) => {
        if (head.closest('[data-hero]')) return;
        const line = q('[data-kicker-line]', head);
        const text = q('[data-kicker-text]', head);
        const h = q('[data-split]', head);
        const lead = q('[data-head-lead]', head);
        if (line) gsap.set(line, { scaleX: 0 });
        gsap.set([text, h, lead].filter(Boolean), { opacity: 0 });
        ScrollTrigger.create({
          ...ONCE(head),
          onEnter: () => {
            const split = h ? SplitText.create(h, { type: 'lines', mask: 'lines', linesClass: 'split-line' }) : null;
            const tl = gsap.timeline({ defaults: { ease: EASE }, onComplete: () => split?.revert() });
            if (line) tl.to(line, { scaleX: 1, duration: 0.6, ease: 'power3.inOut' }, 0);
            if (text) tl.fromTo(text, { opacity: 0, x: -10 * dir }, { opacity: 1, x: 0, duration: 0.5 }, 0.15);
            if (h) tl.set(h, { opacity: 1 }, 0.2);
            if (split) tl.from(split.lines, { yPercent: 105, duration: 0.9, stagger: 0.09, ease: 'power4.out' }, 0.2);
            if (lead) tl.fromTo(lead, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7 }, 0.45);
            if (instant()) tl.progress(1);
          },
        });
      });

    },
    () => {
      qa('[data-fade]').forEach((el) =>
        gsap.fromTo(el, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: EASE, scrollTrigger: ONCE(el) }),
      );
      qa('[data-stagger]').forEach((el) =>
        gsap.fromTo(
          Array.from(el.children),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: EASE, scrollTrigger: ONCE(el, 'top 90%') },
        ),
      );

    },
    () => {
      // Icons draw their strokes on first reveal. The icons are hidden with a class (no layout work)
      // and DrawSVG only measures path lengths once a batch of icons scrolls into view.
      const icons = qa('[data-draw]');
      icons.forEach((el) => el.classList.add('draw-pending'));
      ScrollTrigger.batch(icons, {
        start: 'top 90%',
        once: true,
        onEnter: (els) =>
          els.forEach((el) => {
            const s = strokes(el);
            if (s.length) gsap.from(s, { drawSVG: '0%', duration: 1.1, ease: 'power2.inOut', stagger: 0.06, delay: 0.25 });
            el.classList.remove('draw-pending');
            if (instant()) gsap.getTweensOf(s).forEach((t) => t.progress(1));
          }),
      });

    },
    () => {
      // Counters (About stats).
      qa<HTMLElement>('[data-stats] [data-count]').forEach((el) => {
        el.textContent = el.dataset.countFrom ?? '0';
        ScrollTrigger.create({ ...ONCE(el, 'top 92%'), onEnter: () => countUp(el) });
      });

    },
    () => {
      // About photo reveal.
      qa('[data-reveal-photo]').forEach((el) => {
        const img = q('img', el);
        const tl = gsap.timeline({ scrollTrigger: ONCE(el, 'top 80%') });
        tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power4.inOut' });
        if (img) tl.fromTo(img, { scale: 1.12 }, { scale: 1, duration: 1.5, ease: EASE, clearProps: 'transform' }, 0);
      });

    },
    () => {
      // About timeline: line fills with scroll, dots pop when reached.
      const timeline = q('[data-timeline]');
      if (timeline) {
        gsap.fromTo(
          q('[data-timeline-fill]', timeline),
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', scrollTrigger: { trigger: timeline, start: 'top 70%', end: 'bottom 70%', scrub: 0.5 } },
        );
        qa('[data-tl-item]', timeline).forEach((item) => {
          gsap
            .timeline({ scrollTrigger: { trigger: item, start: 'top 70%', once: true } })
            .fromTo(q('[data-tl-dot]', item), { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2.4)' })
            .fromTo(q('[data-tl-text]', item), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: EASE }, 0.08);
        });
      }

    },
    () => {
      // Vision & mission: cards from opposite sides; values stagger up.
      qa('[data-vm-card]').forEach((card, i) =>
        gsap.fromTo(
          card,
          { opacity: 0, x: (i === 0 ? -60 : 60) * dir },
          { opacity: 1, x: 0, duration: 1, ease: EASE, scrollTrigger: ONCE(card, 'top 85%') },
        ),
      );
      const values = q('[data-values]');
      if (values)
        gsap.fromTo(
          qa('[data-value]', values),
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: EASE, clearProps: 'transform', scrollTrigger: ONCE(values) },
        );

    },
    () => {
      // Service cards.
      const services = q('[data-services]');
      if (services)
        gsap.fromTo(
          qa('[data-svc-card]', services),
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.85, stagger: 0.1, ease: EASE, clearProps: 'transform', scrollTrigger: ONCE(services) },
        );

    },
    () => {
      // Product tiles: grid wave from the top-inline-start corner.
      const tiles = q('[data-tiles]');
      if (tiles)
        gsap.fromTo(
          qa('[data-tile]', tiles),
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: EASE,
            stagger: { each: 0.05, grid: 'auto', from: 'start' },
            clearProps: 'transform',
            scrollTrigger: ONCE(tiles),
          },
        );

    },
    () => {
      // Industries + why-us rows slide in from the inline-start side.
      const rowLists = new Set(qa('[data-row]').map((r) => r.parentElement!));
      rowLists.forEach((list) =>
        gsap.fromTo(
          qa(':scope > [data-row]', list),
          { opacity: 0, x: -40 * dir },
          { opacity: 1, x: 0, duration: 0.7, stagger: 0.07, ease: EASE, clearProps: 'transform', scrollTrigger: ONCE(list) },
        ),
      );

    },
    () => {
      // HSE items.
      const hse = q('[data-hse-items]');
      if (hse)
        gsap.fromTo(
          qa('[data-hse-item]', hse),
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: EASE, clearProps: 'transform', scrollTrigger: ONCE(hse) },
        );

    },
    () => {
      // Company data rows, one by one.
      const table = q('[data-table]');
      if (table)
        gsap.fromTo(
          qa('[data-row-fade]', table),
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.09, ease: EASE, clearProps: 'transform', scrollTrigger: ONCE(table) },
        );

    },
    () => {
      // Contact: phone number character by character, form fields fade up.
      const phone = q('[data-phone-split]');
      if (phone) {
        gsap.set(phone, { opacity: 0 });
        ScrollTrigger.create({
          ...ONCE(phone, 'top 90%'),
          onEnter: () => {
            const split = SplitText.create(phone, { type: 'chars', aria: 'auto' });
            gsap.set(phone, { opacity: 1 });
            const tw = gsap.from(split.chars, {
              opacity: 0,
              yPercent: 60,
              duration: 0.5,
              stagger: 0.035,
              ease: EASE,
              onComplete: () => split.revert(),
            });
            if (instant()) tw.progress(1);
          },
        });
      }
      const form = q('[data-form]');
      if (form)
        gsap.fromTo(
          qa(':scope > [data-field], :scope > div > [data-field]', form),
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, ease: EASE, clearProps: 'transform', scrollTrigger: ONCE(form, 'top 85%') },
        );

    },
    () => {
      // Ticker: infinite marquee; speeds up with scroll velocity, reverses on scroll up, pauses on hover.
      const ticker = q('[data-ticker]');
      const track = q('[data-ticker-track]');
      if (ticker && track) {
        const groupWidth = track.offsetWidth / 3;
        const loop = gsap.to(track, { xPercent: (-100 / 3) * dir, duration: Math.max(18, groupWidth / 55), ease: 'none', repeat: -1 });
        loop.totalTime(loop.duration() * 500); // room to run backwards
        let base = 1;
        let hovered = false;
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: (self) => {
            if (hovered) return;
            base = self.direction;
            const boost = Math.min(Math.abs(self.getVelocity()) / 450, 5);
            gsap.to(loop, {
              timeScale: base * (1 + boost),
              duration: 0.2,
              overwrite: true,
              onComplete: () => {
                gsap.to(loop, { timeScale: base, duration: 1.2, ease: 'power2.out', overwrite: true });
              },
            });
          },
        });
        const enter = () => {
          hovered = true;
          gsap.to(loop, { timeScale: 0, duration: 0.4, overwrite: true });
        };
        const leave = () => {
          hovered = false;
          gsap.to(loop, { timeScale: base, duration: 0.6, overwrite: true });
        };
        ticker.addEventListener('mouseenter', enter);
        ticker.addEventListener('mouseleave', leave);
        disposers.push(() => {
          ticker.removeEventListener('mouseenter', enter);
          ticker.removeEventListener('mouseleave', leave);
        });
      }
    },
    ];

    // ------------------------------------------------------------------
    // Breakpoint-specific: parallax + pinned gallery on desktop; simple fade-ups on phones
    // ------------------------------------------------------------------
    const responsiveSteps: Array<() => void> = [
    () => {
      mm.add('(min-width: 768px)', () => {
        if (hero) {
          const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true };
          gsap.to('[data-hero-visual]', { y: () => hero.offsetHeight * 0.15, ease: 'none', scrollTrigger: st });
          gsap.to('[data-hero-grid]', { y: () => hero.offsetHeight * 0.5, ease: 'none', scrollTrigger: { ...st } });
        }
        const hseGrid = q('[data-hse-grid]');
        if (hseGrid)
          gsap.fromTo(
            hseGrid,
            { y: -70 },
            { y: 70, ease: 'none', scrollTrigger: { trigger: hseGrid.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
      });
    },
    () => {
      // Gallery: pin the section and move the photo strip horizontally with vertical scroll.
      // Needs about 680px of height (heading + a 260px-tall strip); shorter screens such as
      // phones in landscape keep the photo grid instead of a strip that would be cut off.
      mm.add(`(min-width: 768px) and (min-height: ${STRIP_MIN_HEIGHT}px)`, () => {
        const gal = q('[data-gallery]');
        const track = q('[data-gallery-track]');
        const vp = q('[data-gallery-viewport]');
        if (!gal || !track || !vp) return;
        gal.classList.add('is-strip');
        const gap = () => {
          const r = vp.getBoundingClientRect();
          const cs = getComputedStyle(vp);
          return rtl ? window.innerWidth - (r.right - parseFloat(cs.paddingRight)) : r.left + parseFloat(cs.paddingLeft);
        };
        const distance = () => Math.max(0, track.offsetWidth - (window.innerWidth - 2 * gap()));
        const strip = gsap.to(track, {
          x: () => -distance() * dir,
          ease: 'none',
          scrollTrigger: {
            trigger: gal,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        qa('[data-g-item]', gal).forEach((item) => {
          const img = q('[data-g-img]', item);
          const cap = q('[data-g-cap]', item);
          if (img)
            gsap.fromTo(
              img,
              { scale: 1.1 },
              {
                scale: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: item,
                  containerAnimation: strip,
                  start: rtl ? 'right left' : 'left right',
                  end: 'center center',
                  scrub: true,
                },
              },
            );
          if (cap)
            gsap.fromTo(
              cap,
              { yPercent: 110, opacity: 0 },
              {
                yPercent: 0,
                opacity: 1,
                duration: 0.6,
                ease: EASE,
                scrollTrigger: { trigger: item, containerAnimation: strip, start: rtl ? 'right 20%' : 'left 80%', toggleActions: 'play none none none' },
              },
            );
        });
        return () => gal.classList.remove('is-strip');
      });
    },
    () => {
      mm.add(`(max-width: 767.98px), (max-height: ${STRIP_MIN_HEIGHT - 0.02}px)`, () => {
        const grid = q('[data-gallery-track]');
        if (grid)
          ScrollTrigger.batch(qa('[data-g-item]', grid), {
            start: 'top 90%',
            once: true,
            onEnter: (els) =>
              gsap.fromTo(els, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.08, ease: EASE, clearProps: 'transform' }),
          });
      });
    },
    () => {
      // Pointer-only flourishes: 3D tilt on service cards, magnetic primary buttons.
      mm.add('(min-width: 768px) and (hover: hover) and (pointer: fine)', () => {
        const offs: Array<() => void> = [];
        qa('[data-svc-card]').forEach((card) => {
          gsap.set(card, { transformPerspective: 900 });
          const rx = gsap.quickTo(card, 'rotationX', { duration: 0.5, ease: EASE });
          const ry = gsap.quickTo(card, 'rotationY', { duration: 0.5, ease: EASE });
          const ty = gsap.quickTo(card, 'y', { duration: 0.5, ease: EASE });
          const move = (e: PointerEvent) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5;
            const py = (e.clientY - r.top) / r.height - 0.5;
            ry(px * 8); // max ±4°
            rx(-py * 8);
            ty(-6);
          };
          const leave = () => {
            rx(0);
            ry(0);
            ty(0);
          };
          card.addEventListener('pointermove', move);
          card.addEventListener('pointerleave', leave);
          offs.push(() => {
            card.removeEventListener('pointermove', move);
            card.removeEventListener('pointerleave', leave);
          });
        });
        qa('[data-magnetic]').forEach((btn) => {
          const mx = gsap.quickTo(btn, 'x', { duration: 0.4, ease: EASE });
          const my = gsap.quickTo(btn, 'y', { duration: 0.4, ease: EASE });
          const move = (e: PointerEvent) => {
            const r = btn.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
            const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
            mx(gsap.utils.clamp(-6, 6, dx * 6));
            my(gsap.utils.clamp(-6, 6, dy * 6));
          };
          const leave = () => {
            mx(0);
            my(0);
          };
          btn.addEventListener('pointermove', move);
          btn.addEventListener('pointerleave', leave);
          offs.push(() => {
            btn.removeEventListener('pointermove', move);
            btn.removeEventListener('pointerleave', leave);
          });
        });
        return () => offs.forEach((o) => o());
      });
    },
    ];

    // ------------------------------------------------------------------
    // Boot order: hero first (title split needs the fonts), everything below the fold
    // when the browser is idle. After a language switch, set up at once and show the
    // already-visible content in its final state.
    // ------------------------------------------------------------------
    /** Give the main thread back between setup steps (keeps every task short). */
    const yieldToMain = () =>
      new Promise<void>((resolve) => {
        const sch = (window as unknown as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
        if (sch?.yield) sch.yield().then(resolve);
        else setTimeout(resolve, 0);
      });
    const setupRest = async () => {
      for (const step of [...revealSteps, ...responsiveSteps]) {
        if (disposed) return;
        ctx.add(step);
        await yieldToMain();
      }
      if (disposed) return;
      ScrollTrigger.refresh();
      revealPage();
      if (switched) {
        const limit = window.scrollY + window.innerHeight;
        ScrollTrigger.getAll().forEach((st) => {
          if (!st.vars.scrub && !st.vars.containerAnimation && st.animation && st.start < limit) st.animation.progress(1);
        });
      }
    };
    fontsReady().then(() => {
      if (disposed) return;
      ctx.add(() => heroIntro());
      if (switched) setupRest();
      else if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(() => setupRest(), { timeout: 1500 });
        disposers.push(() => window.cancelIdleCallback(id));
      } else {
        const id = setTimeout(() => setupRest(), 300);
        disposers.push(() => clearTimeout(id));
      }
    });

    // Refresh trigger positions once late content (fonts, images) has settled.
    let refreshTimer: number | undefined;
    const refresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };
    window.addEventListener('load', refresh);
    document.fonts?.addEventListener?.('loadingdone', refresh);
    disposers.push(() => {
      window.removeEventListener('load', refresh);
      document.fonts?.removeEventListener?.('loadingdone', refresh);
      window.clearTimeout(refreshTimer);
    });

    return () => {
      disposed = true;
      disposers.reverse().forEach((d) => d());
      ScrollTrigger.getAll().forEach((st) => st.kill());
      qa('.draw-pending').forEach((el) => el.classList.remove('draw-pending'));
    };
  }, []);

  return null;
}
