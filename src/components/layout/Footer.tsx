'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { PROFILE } from '@/data/profile';

export default function Footer() {
  const footerInnerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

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
        <div
          className="footer-inner"
          ref={footerInnerRef}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '30px',
          }}
        >
          <div className="footer-brand-block">
            <div className="footer-label">{/* 09 — END OF TRANSMISSION */}</div>
            <a className="footer-brand" href="#home">
              <span>&lt;/&gt;</span> DIN{' '}
              <span>
                {PROFILE.givenName}<span className="footer-cursor">_</span>
              </span>
            </a>
            <p className="footer-copy">
              Exploring data through statistics, artificial intelligence, analytics, and engineering.
            </p>
          </div>
          <button className="footer-top" id="footer-top" type="button" onClick={scrollToTop}>
            BACK TO TOP <span aria-hidden="true">↑</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
