'use client';

import React, { useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Home from '@/components/sections/Home';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Projects from '@/components/sections/Projects';
import Education from '@/components/sections/Education';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function PortfolioPage() {
  // Shared cursor-reveal background cells
  useEffect(() => {
    const allowed = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    let activeLayer: HTMLElement | null = null;
    let frame = 0;
    let point: { host: HTMLElement; x: number; y: number } | null = null;

    const clear = () => {
      if (activeLayer) activeLayer.classList.remove('is-active');
      activeLayer = null;
      point = null;
    };

    const paint = () => {
      frame = 0;
      if (!point || !allowed.matches) {
        clear();
        return;
      }
      const layer = point.host.querySelector<HTMLElement>(':scope > .cursor-cell-layer');
      if (!layer) {
        clear();
        return;
      }
      const r = point.host.getBoundingClientRect();
      const x = point.x - r.left;
      const y = point.y - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        clear();
        return;
      }
      if (activeLayer !== layer) {
        if (activeLayer) activeLayer.classList.remove('is-active');
        activeLayer = layer;
      }
      layer.style.setProperty('--cell-x', `${x}px`);
      layer.style.setProperty('--cell-y', `${y}px`);
      layer.classList.add('is-active');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!allowed.matches || e.pointerType === 'touch') {
        clear();
        return;
      }
      const host =
        e.target instanceof Element ? e.target.closest<HTMLElement>('.cursor-cell-host') : null;
      if (!host) {
        clear();
        return;
      }
      point = { host, x: e.clientX, y: e.clientY };
      if (!frame) frame = window.requestAnimationFrame(paint);
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', clear);
    window.addEventListener('blur', clear);
    window.addEventListener('scroll', clear, { passive: true });
    allowed.addEventListener('change', clear);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', clear);
      window.removeEventListener('blur', clear);
      window.removeEventListener('scroll', clear);
      allowed.removeEventListener('change', clear);
    };
  }, []);

  return (
    <>
      <Navbar />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <main id="main-content" tabIndex={-1}>
      <Home />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
      </main>
      <Footer />
    </>
  );
}
