'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import { Mail, MapPin, Phone } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import { LANG_KEY, otherLocale } from '@/lib/i18n';
import { lockScroll, motionStore, prefersReducedMotion, scrollToTarget } from '@/lib/motion-store';
import type { ImageSet } from '@/lib/images';
import { BASE_PATH } from '@/lib/site';

type NavItem = { id: string; label: string };

type Props = {
  locale: Locale;
  nav: NavItem[];
  callNow: string;
  phoneHref: string;
  phoneDisplay: string;
  logo: ImageSet;
  logoAlt: string;
  email: string;
  address: string;
  ui: { langLabel: string; langSwitch: string; openMenu: string; closeMenu: string; mainNav: string; home: string };
};

/** Section the visitor is reading, so a language switch can return to the same place. */
function currentAnchor() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('main > section[id]'));
  const probe = window.innerHeight * 0.35;
  let best: HTMLElement | null = null;
  for (const s of sections) {
    if (s.getBoundingClientRect().top <= probe) best = s;
  }
  if (!best || window.scrollY < 40) return { id: 'top', offset: 0, y: window.scrollY };
  return { id: best.id, offset: best.getBoundingClientRect().top, y: window.scrollY };
}

export default function Header({ locale, nav, callNow, phoneHref, phoneDisplay, logo, logoAlt, email, address, ui }: Props) {
  const router = useRouter();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('');
  const other = otherLocale(locale);

  // Scrolled state, hide-on-scroll-down, progress bar.
  useEffect(() => {
    const header = headerRef.current;
    const bar = document.querySelector<HTMLElement>('[data-progress]');
    if (!header) return;
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      header.classList.toggle('is-scrolled', y > 12);
      const delta = y - lastY;
      if (Math.abs(delta) > 4) {
        header.classList.toggle('is-hidden', delta > 0 && y > 240);
        lastY = y;
      }
      if (bar) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, y / max)) : 0})`;
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // Header comes back when keyboard focus lands in it.
    const onFocus = () => header.classList.remove('is-hidden');
    header.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      header.removeEventListener('focusin', onFocus);
    };
  }, []);

  // Highlight the nav link of the section under the middle of the screen. Sections that have no
  // nav link (hero, references, industries, HSE...) clear it. The observer only says *when* to
  // re-check: after a fast jump it can report several sections at once, so the answer is
  // re-measured instead of trusting the order of its entries.
  useEffect(() => {
    const navIds = new Set(nav.map((n) => n.id));
    const els = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
    const pick = () => {
      const line = window.innerHeight * 0.45;
      let id = '';
      for (const el of els) if (el.getBoundingClientRect().top <= line) id = el.id;
      setActive(navIds.has(id) ? id : '');
    };
    const io = new IntersectionObserver(pick, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [nav]);

  // Mobile menu open / close animation.
  const animateMenu = useCallback((toOpen: boolean, after?: () => void) => {
    const menu = menuRef.current;
    if (!menu) return;
    const rtl = document.documentElement.dir === 'rtl';
    const closed = rtl ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)';
    const links = menu.querySelectorAll('[data-m-item]');
    const page = document.getElementById('page-main');
    const extras = document.querySelectorAll<HTMLElement>('[data-inert-with-menu]');
    if (toOpen) {
      lockScroll(true);
      page?.setAttribute('inert', '');
      extras.forEach((e) => e.setAttribute('inert', ''));
      menu.classList.add('is-open');
      if (!prefersReducedMotion()) {
        gsap.fromTo(menu, { clipPath: closed }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut' });
        gsap.fromTo(
          links,
          { opacity: 0, x: 40 * (rtl ? -1 : 1) },
          { opacity: 1, x: 0, duration: 0.55, stagger: 0.06, delay: 0.22, ease: 'power3.out' },
        );
      }
      (menu.querySelector('a') as HTMLElement | null)?.focus({ preventScroll: true });
    } else {
      const finish = () => {
        menu.classList.remove('is-open');
        gsap.set(menu, { clearProps: 'clipPath' });
        lockScroll(false);
        page?.removeAttribute('inert');
        extras.forEach((e) => e.removeAttribute('inert'));
        after?.();
      };
      if (prefersReducedMotion()) finish();
      else gsap.to(menu, { clipPath: closed, duration: 0.45, ease: 'power3.inOut', onComplete: finish });
    }
  }, []);

  const toggleMenu = () => {
    const next = !open;
    setOpen(next);
    animateMenu(next);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        animateMenu(false, () => burgerRef.current?.focus());
      }
    };
    window.addEventListener('keydown', onKey);
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => {
      if (mq.matches) {
        setOpen(false);
        animateMenu(false);
      }
    };
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open, animateMenu]);

  const onMenuLink = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    animateMenu(false, () => scrollToTarget(`#${id}`, { focus: true }));
  };

  // Language switch: crossfade out, remember position, navigate, <Motion /> fades back in.
  const switchLanguage = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    try {
      localStorage.setItem(LANG_KEY, other);
      sessionStorage.setItem('ufuq-switch', JSON.stringify(currentAnchor()));
    } catch {
      /* storage unavailable: plain navigation still works */
    }
    const go = () => {
      document.documentElement.classList.add('lang-switching');
      router.push(`/${other}/`, { scroll: false });
    };
    if (open) {
      setOpen(false);
      animateMenu(false);
    }
    const page = document.getElementById('page');
    if (prefersReducedMotion() || !page) go();
    else {
      motionStore.lenis?.stop();
      gsap.to(page, { opacity: 0, duration: 0.125, ease: 'power1.out', onComplete: go });
    }
  };

  const linkHref = (id: string) => `#${id}`;

  return (
    <header ref={headerRef} className={`site-header${open ? ' menu-open' : ''}`}>
      <div className="topbar hidden lg:block">
        <div className="wrap flex h-full items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <MapPin aria-hidden="true" />
            <span>{address}</span>
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${email}`} className="flex min-h-[44px] items-center gap-2">
              <Mail aria-hidden="true" />
              <span>{email}</span>
            </a>
            <a href={phoneHref} className="flex min-h-[44px] items-center gap-2">
              <Phone aria-hidden="true" />
              <span className="ltr-nums">{phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
      <div className="mainbar">
      <div className="wrap relative flex h-full items-center justify-between gap-4">
        <a href="#top" className="header-logo flex shrink-0 items-center" aria-label={ui.home} data-anchor-link>
          <img
            src={logo.src}
            srcSet={logo.webp}
            sizes="98px"
            alt={logoAlt}
            width={98}
            height={52}
            fetchPriority="high"
          />
        </a>

        <nav aria-label={ui.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-6 xl:gap-8">
            {nav.map((n) => (
              <li key={n.id}>
                <a href={linkHref(n.id)} className="nav-link" aria-current={active === n.id ? 'true' : undefined}>
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`${BASE_PATH}/${other}/`}
            hrefLang={other}
            lang={other}
            className="lang-btn inline-flex items-center"
            aria-label={ui.langSwitch}
            onClick={switchLanguage}
          >
            {ui.langLabel}
          </a>
          <a href={phoneHref} className="btn btn-primary btn-sm hidden sm:inline-flex" data-magnetic>
            <Phone aria-hidden="true" />
            <span>{callNow}</span>
            <span className="sr-only ltr-nums">{phoneDisplay}</span>
          </a>
          <button
            ref={burgerRef}
            type="button"
            className="burger lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            onClick={toggleMenu}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
      </div>

      {/* data-lenis-prevent: Lenis is stopped while the menu is open and would otherwise block scrolling it (landscape phones, short windows). */}
      <div id="mobile-menu" ref={menuRef} className="mobile-menu lg:hidden" aria-hidden={!open} data-lenis-prevent>
        <nav aria-label={ui.mainNav}>
          <ul>
            {nav.map((n, i) => (
              <li key={n.id} data-m-item>
                <a href={linkHref(n.id)} className="m-link" onClick={(e) => onMenuLink(e, n.id)} tabIndex={open ? 0 : -1}>
                  <span>{n.label}</span>
                  <span className="text-[14px] font-semibold text-accent-l ltr-nums" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto grid gap-3 pt-10" data-m-item>
          <a href={phoneHref} className="btn btn-primary" tabIndex={open ? 0 : -1}>
            <Phone aria-hidden="true" />
            <span>{callNow}</span>
            <span className="ltr-nums">{phoneDisplay}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
