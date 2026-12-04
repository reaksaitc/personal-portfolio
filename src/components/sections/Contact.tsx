'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CONTACT_CHANNELS } from '@/data/social';

export default function Contact() {
  const part8Ref = useRef<HTMLDivElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const [msgLength, setMsgLength] = useState(0);
  const [statusText, setStatusText] = useState('// Preview mode — email delivery is not connected.');
  const [statusState, setStatusState] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftHidden, setDraftHidden] = useState(true);

  useEffect(() => {
    const part8 = part8Ref.current;
    if (!part8) return;
    const editor = part8.querySelector<HTMLElement>('.contact-editor');
    if (!editor) return;

    const onPointerMove = (e: PointerEvent) => {
      const r = editor.getBoundingClientRect();
      (editor as HTMLElement).style.setProperty('--mx', `${e.clientX - r.left}px`);
      (editor as HTMLElement).style.setProperty('--my', `${e.clientY - r.top}px`);
    };

    editor.addEventListener('pointermove', onPointerMove);
    return () => editor.removeEventListener('pointermove', onPointerMove);
  }, []);

  const getDraft = () => {
    if (!formRef.current) return '';
    const f = new FormData(formRef.current);
    return `From: ${f.get('name')} <${f.get('email')}>\nSubject: ${f.get('subject')}\n\n${f.get('message')}`;
  };

  const report = (text: string, state = '') => {
    setStatusText('// ' + text);
    setStatusState(state);
  };

  const prepare = () => {
    if (!formRef.current?.reportValidity()) return false;
    setDraftContent(getDraft());
    setDraftHidden(false);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prepare()) {
      report('Draft prepared. Review or copy it. Nothing has been sent.', 'ready');
    }
  };

  const handleCopy = async () => {
    if (!prepare()) return;
    try {
      await navigator.clipboard.writeText(getDraft());
      report('Draft copied to clipboard. Nothing has been sent.', 'ready');
    } catch {
      report('Clipboard unavailable. Draft selected; press Ctrl+C or Cmd+C.', 'error');
    }
  };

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
          <div className="contact-grid">
            <div className="contact-copy contact-reveal">
              <div className="contact-mono">[ OPEN TO OPPORTUNITIES ]</div>
              <h3>
                Let&apos;s build something <span className="contact-accent">meaningful.</span>
              </h3>
              <p>
                I am interested in full-stack software engineering and DevOps opportunities. Let’s
                connect and discuss real-world products, collaborations and technical projects.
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
                  if (ch.type === 'telegram') {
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
                            <path d="M21.8 3.1 2.9 10.4c-1.3.5-1.3 1.3-.2 1.6l4.8 1.5 1.9 5.8c.2.6.1.8.8.8.5 0 .8-.2 1-.5l2.3-2.3 4.9 3.6c.9.5 1.5.2 1.7-.9l3.2-15.2c.3-1.3-.5-1.9-1.5-1.7ZM8.4 13.2l10.9-6.9c.6-.4 1.2-.2.7.2l-9 8.2-.4 4.2-2.2-5.7Z" />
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
            <div className="contact-editor contact-reveal">
              <div className="contact-bar">
                <span className="contact-dot" style={{ background: '#ff5f57' }} />
                <span className="contact-dot" style={{ background: '#febc2e' }} />
                <span className="contact-dot" style={{ background: '#28c840' }} />
                <span className="contact-file">contact.js</span>
                <span className="contact-bar-status">DRAFT MODE</span>
              </div>
              <form
                className="contact-form"
                id="contact-form"
                ref={formRef}
                onSubmit={handleSubmit}
                onInput={(e) => {
                  const target = e.target;
                  if (target instanceof HTMLTextAreaElement && target.id === 'contact-message') {
                    setMsgLength(target.value.length);
                  }
                  setDraftHidden(true);
                  report('Draft updated. Ready to prepare.');
                }}
              >
                <div className="contact-mono">
                  {'// Initialize a conversation '}
                  <span className="contact-cursor" />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-name">name</label>
                  <input
                    autoComplete="name"
                    id="contact-name"
                    maxLength={100}
                    name="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-email">email</label>
                  <input
                    autoComplete="email"
                    id="contact-email"
                    maxLength={254}
                    name="email"
                    placeholder="you@example.com"
                    required
                    type="email"
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-subject">subject</label>
                  <input
                    id="contact-subject"
                    maxLength={150}
                    name="subject"
                    placeholder="What would you like to discuss?"
                    required
                  />
                </div>
                <div className="contact-field">
                  <label htmlFor="contact-message">message</label>
                  <textarea
                    id="contact-message"
                    maxLength={3000}
                    name="message"
                    placeholder="Tell me about your idea..."
                    required
                  />
                  <div className="message-meta">
                    <span>Message</span>
                    <span id="contact-count">{msgLength} / 3000</span>
                  </div>
                </div>
                <div className="contact-actions">
                  <button type="submit">Prepare message ↗</button>
                  <button className="secondary" id="contact-copy" type="button" onClick={handleCopy}>
                    Copy draft
                  </button>
                </div>
                <pre
                  className="contact-draft"
                  hidden={draftHidden}
                  id="contact-draft"
                  tabIndex={0}
                >
                  {draftContent}
                </pre>
                <p
                  aria-live="polite"
                  className="contact-status"
                  data-state={statusState}
                  id="contact-status"
                  role="status"
                >
                  {statusText}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
