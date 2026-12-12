import type Lenis from 'lenis';

/** Shared, client-only handles set up by <Motion />. */
export const motionStore: { lenis: Lenis | null; reduced: boolean } = { lenis: null, reduced: false };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const headerOffset = () => {
  const v = getComputedStyle(document.documentElement).getPropertyValue('--header-h');
  return (parseFloat(v) || 76) + 12;
};

/** Smooth-scroll (Lenis) to an element with the sticky-header offset; instant under reduced motion. */
export function scrollToTarget(target: string | Element | null, opts: { focus?: boolean } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!(el instanceof HTMLElement)) return;
  const done = () => {
    if (opts.focus) {
      if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    }
  };
  if (motionStore.lenis) {
    // Lenis already subtracts the root's scroll-padding-top (= header height + 12px, see globals.css).
    motionStore.lenis.scrollTo(el, { duration: 1.1, onComplete: done });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    done();
  }
}

/** Stop / restart page scrolling while an overlay is open. */
export function lockScroll(lock: boolean) {
  if (motionStore.lenis) {
    if (lock) motionStore.lenis.stop();
    else motionStore.lenis.start();
  }
  document.documentElement.style.overflow = lock ? 'hidden' : '';
}
