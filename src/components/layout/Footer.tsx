'use client';

import React, { useEffect, useRef, useSyncExternalStore } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { NAV_ITEMS } from '@/data/navigation';

const subscribeFooterYear = (cb: () => void) => {
  if (typeof window === 'undefined') return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'portfolio-theme') cb();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener('portfolio-theme-change', cb);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('portfolio-theme-change', cb);
  };
};

const getFooterYearSnapshot = () => (typeof window !== 'undefined' ? new Date().getFullYear() : 2026);
const getFooterYearServerSnapshot = () => 2026;

export default function Footer() {
  const footerInnerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const footerYear = useSyncExternalStore(
    subscribeFooterYear,
    getFooterYearSnapshot,
    getFooterYearServerSnapshot
  );

  useEffect(() => {
    const el = footerInnerRef.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('footer-enter');
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'instant' : 'smooth',
    });
  };

  return (
    <div className="portfolio-part" id="part-9">
      <footer className="portfolio-footer cursor-cell-host" id="footer">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="footer-inner" ref={footerInnerRef}>
          <div className="footer-main">
            <div className="footer-brand-block">
              <div className="footer-label">{/* 09 — END OF TRANSMISSION */}</div>
              <a className="footer-brand" href="#home">
                <span>&lt;/&gt;</span> DIN{' '}
                <span>
                  RASY<span className="footer-cursor">_</span>
                </span>
              </a>
              <p className="footer-copy">
                Engineering practical solutions through software, data and artificial intelligence.
              </p>
            </div>
            <div>
              <p className="footer-label">{/* NAVIGATION */}</p>
              <nav aria-label="Footer navigation" className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <a key={item.href} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
            <div>
              <p className="footer-label">{/* CONNECT */}</p>
              <div className="footer-socials">
                <a
                  aria-label="GitHub"
                  href="https://github.com/Din-Rasy"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.12 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  aria-label="Telegram"
                  href="https://t.me/Din_Rasy"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M21.8 3.3 2.4 10.8c-1.3.5-1.3 1.2-.2 1.5l5 1.6 11.5-7.3c.5-.3 1-.1.6.3l-9 8.4-.4 5c.6 0 .8-.3 1.1-.6l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.9l3.3-15.6c.3-1.3-.5-1.9-1.4-1.3Z" />
                  </svg>
                  <span>Telegram</span>
                </a>
                <a
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/in/din-rasy-2511423b1/"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <svg viewBox="0 0 24 24">
                    <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5c0-1.2-.4-2-1.6-2s-1.9.9-1.9 2V19h-3V9h3v1.4A3.3 3.3 0 0 1 15.4 9c2.5 0 3.6 1.5 3.6 4.4Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>
              © <span id="footer-year">{footerYear}</span> DIN Rasy. All rights reserved.
            </span>
            <span className="footer-status">
              <i aria-hidden="true" className="footer-dot" /> Built with curiosity &amp; code.
            </span>
            <button className="footer-top" id="footer-top" type="button" onClick={scrollToTop}>
              BACK TO TOP <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
