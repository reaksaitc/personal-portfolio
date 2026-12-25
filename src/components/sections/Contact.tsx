'use client';

import React, { useEffect, useRef } from 'react';
import { CONTACT_CHANNELS } from '@/data/social';

export default function Contact() {
  const part8Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const part8 = part8Ref.current;
    if (!part8) return;
    const section = part8.querySelector<HTMLElement>('.contact');
    if (!section) return;

    const onPointerMove = (e: PointerEvent) => {
      const r = section.getBoundingClientRect();
      section.style.setProperty('--mx', `${e.clientX - r.left}px`);
      section.style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    section.addEventListener('pointermove', onPointerMove);
    return () => section.removeEventListener('pointermove', onPointerMove);
  }, []);

  return (
    <div className="portfolio-part" id="part-8" ref={part8Ref}>
      <section aria-labelledby="contact-title" className="contact cursor-cell-host" id="contact">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="contact-inner">
          <div className="contact-mono">{/* 08 — CONNECT */}</div>
          <div className="contact-heading">
            <h2 id="contact-title">
              Get in <span className="contact-accent">Touch.</span>
            </h2>
          </div>
          <div className="contact-single-column">
            <div className="contact-copy contact-reveal" style={{ maxWidth: '720px', margin: '0 auto' }}>
              <div className="contact-mono">[ OPEN TO OPPORTUNITIES ]</div>
              <h3>
                Let&apos;s build something <span className="contact-accent">meaningful.</span>
              </h3>
              <p>
                I welcome conversations about data science, analytics, artificial intelligence,
                interdisciplinary research, and engineering opportunities.
              </p>
              <div className="contact-channels">
                {CONTACT_CHANNELS.map((ch) => {
                  if (ch.type === 'location') {
                    return (
                      <div className="contact-channel" key={ch.type}>
                        <span aria-hidden="true" className="channel-icon">
                          <svg
                            fill="none"
                            style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.7 }}
                            viewBox="0 0 24 24"
                          >
                            <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                            <circle cx="12" cy="10" r="2.5" />
                          </svg>
                        </span>
                        <span>
                          <strong>{ch.label}</strong>
                          <small>{ch.value}</small>
                        </span>
                      </div>
                    );
                  }
                  if (ch.type === 'email') {
                    return (
                      <a className="contact-channel" href={ch.href} key={ch.type}>
                        <span aria-hidden="true" className="channel-icon">
                          @
                        </span>
                        <span>
                          <strong>{ch.label}</strong>
                          <small>{ch.value}</small>
                        </span>
                        <span aria-hidden="true" className="channel-arrow">
                          ↗
                        </span>
                      </a>
                    );
                  }
                  if (ch.type === 'github') {
                    return (
                      <a
                        className="contact-channel"
                        href={ch.href}
                        key={ch.type}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span aria-hidden="true" className="channel-icon">
                          <svg viewBox="0 0 24 24">
                            <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.54 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.61 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.63 5.25-5.14 5.53.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
                          </svg>
                        </span>
                        <span>
                          <strong>{ch.label}</strong>
                          <small>{ch.value}</small>
                        </span>
                        <span aria-hidden="true" className="channel-arrow">
                          ↗
                        </span>
                      </a>
                    );
                  }
                  if (ch.type === 'phone') {
                    return (
                      <a className="contact-channel" href={ch.href} key={ch.type}>
                        <span aria-hidden="true" className="channel-icon">
                          <svg
                            fill="none"
                            style={{ fill: 'none', stroke: 'currentColor', strokeWidth: 1.7 }}
                            viewBox="0 0 24 24"
                          >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                          </svg>
                        </span>
                        <span>
                          <strong>{ch.label}</strong>
                          <small>{ch.value}</small>
                        </span>
                        <span aria-hidden="true" className="channel-arrow">
                          ↗
                        </span>
                      </a>
                    );
                  }
                  return (
                    <a
                      className="contact-channel"
                      href={ch.href}
                      key={ch.type}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span aria-hidden="true" className="channel-icon">
                        <svg viewBox="0 0 24 24">
                          <path d="M4.8 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3 9h3.6v12H3zm6 0h3.5v1.6h.1A3.8 3.8 0 0 1 16 8.7c3.8 0 4.5 2.5 4.5 5.7V21h-3.6v-5.9c0-1.4 0-3.2-2-3.2s-2.3 1.5-2.3 3.1v6H9Z" />
                        </svg>
                      </span>
                      <span>
                        <strong>{ch.label}</strong>
                        <small>{ch.value}</small>
                      </span>
                      <span aria-hidden="true" className="channel-arrow">
                        ↗
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
