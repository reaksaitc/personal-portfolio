'use client';

import React, { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { NAV_ITEMS } from '@/data/navigation';
import { PROFILE } from '@/data/profile';

type ThemeMode = 'dark' | 'light';

const subscribeToTheme = (onChange: () => void) => {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== 'portfolio-theme') return;
    document.documentElement.dataset.theme = event.newValue === 'dark' ? 'dark' : 'light';
    onChange();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener('portfolio-theme-change', onChange);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('portfolio-theme-change', onChange);
  };
};

const getThemeSnapshot = (): ThemeMode =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
const getServerThemeSnapshot = (): ThemeMode => 'light';

export default function Navbar() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [activeHash, setActiveHash] = useState<string>('#home');
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLElement | null>(null);
  const menuRef = useRef<HTMLUListElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const applyTheme = useCallback((mode: ThemeMode) => {
    document.documentElement.dataset.theme = mode;
    try {
      localStorage.setItem('portfolio-theme', mode);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event('portfolio-theme-change'));
  }, []);

  const moveIndicator = useCallback((hash: string) => {
    const menu = menuRef.current;
    const link = linkRefs.current[hash] || linkRefs.current['#home'];
    if (!menu || !link || !link.parentElement) return;
    menu.style.setProperty('--indicator-x', `${link.parentElement.offsetLeft}px`);
    menu.style.setProperty('--indicator-width', `${link.parentElement.offsetWidth}px`);
  }, []);

  useEffect(() => {
    moveIndicator(activeHash);
  }, [activeHash, moveIndicator]);

  useEffect(() => {
    const validHashes = new Set<string>(NAV_ITEMS.map((item) => item.href));

    const onHashChange = () => {
      if (validHashes.has(window.location.hash)) {
        setActiveHash(window.location.hash);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    const onDocClick = (e: MouseEvent) => {
      if (e.target instanceof Element && !e.target.closest('.navbar')) {
        setMenuOpen(false);
      }
    };

    const mqDesktop = window.matchMedia('(min-width:1101px)');
    const onMqChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    let pending = false;
    const updateSection = () => {
      pending = false;
      const navEl = navbarRef.current;
      if (!navEl) return;
      const cutoff =
        navEl.getBoundingClientRect().bottom + Math.min(window.innerHeight * 0.25, 150);
      let current: string = NAV_ITEMS[0].href;
      for (const item of NAV_ITEMS) {
        const sec = document.getElementById(item.href.slice(1));
        if (sec && sec.getBoundingClientRect().top <= cutoff) {
          current = item.href;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].href;
      }
      if (window.scrollY < 10 && validHashes.has(window.location.hash)) {
        current = window.location.hash;
      }
      setActiveHash(current);
    };

    const onScroll = () => {
      if (!pending) {
        pending = true;
        window.requestAnimationFrame(updateSection);
      }
    };

    const onResize = () => {
      onScroll();
      moveIndicator(activeHash);
    };

    let ro: ResizeObserver | null = null;
    if ('ResizeObserver' in window && menuRef.current) {
      ro = new ResizeObserver(() => moveIndicator(activeHash));
      ro.observe(menuRef.current);
    }

    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onDocClick);
    mqDesktop.addEventListener('change', onMqChange);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    onScroll();

    return () => {
      ro?.disconnect();
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocClick);
      mqDesktop.removeEventListener('change', onMqChange);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [activeHash, menuOpen, moveIndicator]);

  return (
    <div className="portfolio-part" id="part-1">
      <header className="navbar" ref={navbarRef}>
        <nav aria-label="Main navigation" className="nav-inner">
          <a
            aria-label={`${PROFILE.name} home`}
            className="brand"
            href="#home"
            onClick={() => {
              setActiveHash('#home');
              setMenuOpen(false);
            }}
          >
            <span aria-hidden="true" className="brand-mark">
              <svg
                aria-hidden="true"
                className="brand-lamp-icon"
                fill="none"
                height="22"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                width="22"
              >
                <g className="lamp-rays">
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="5.5" y1="3.5" x2="7" y2="5" />
                  <line x1="18.5" y1="3.5" x2="17" y2="5" />
                  <line x1="3" y1="9.5" x2="5" y2="9.5" />
                  <line x1="21" y1="9.5" x2="19" y2="9.5" />
                </g>
                <path
                  className="lamp-bulb"
                  d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.7.7 1.3 1.5 1.5 2.5Z"
                />
                <path
                  className="lamp-outline"
                  d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1.3.5 2.6 1.5 3.5.7.7 1.3 1.5 1.5 2.5"
                />
                <path d="M9 18h6" />
                <path d="M10 22h4" />
              </svg>
            </span>
            <span>
              {PROFILE.familyName} <strong>{PROFILE.givenName}<span className="cursor">_</span></strong>
            </span>
          </a>

          <ul
            className={`nav-links indicator-ready${menuOpen ? ' open' : ''}`}
            id="nav-links"
            ref={menuRef}
            onPointerLeave={() => moveIndicator(activeHash)}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  ref={(el) => {
                    linkRefs.current[item.href] = el;
                  }}
                  aria-current={activeHash === item.href ? 'page' : undefined}
                  className="nav-link"
                  href={item.href}
                  onClick={() => {
                    setActiveHash(item.href);
                    setMenuOpen(false);
                  }}
                  onPointerEnter={() => moveIndicator(item.href)}
                  onFocus={() => moveIndicator(item.href)}
                  onBlur={() => moveIndicator(activeHash)}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li aria-hidden="true" className="nav-indicator" />
          </ul>

          <div className="controls">
            <div aria-label="Color theme" className="theme-switch" role="group">
              <button
                aria-label="Light mode"
                aria-pressed={theme === 'light'}
                className="theme-button"
                data-mode="light"
                type="button"
                onClick={() => applyTheme('light')}
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
                </svg>
              </button>
              <button
                aria-label="Dark mode"
                aria-pressed={theme === 'dark'}
                className="theme-button"
                data-mode="dark"
                type="button"
                onClick={() => applyTheme('dark')}
              >
                <svg
                  aria-hidden="true"
                  fill="none"
                  stroke="currentColor"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.5 14.2A9 9 0 0 1 9.8 3.5 9 9 0 1 0 20.5 14.2Z" />
                </svg>
              </button>
            </div>
            <button
              ref={toggleBtnRef}
              aria-controls="nav-links"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <svg
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
}
