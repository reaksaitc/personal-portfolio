'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ROLES, PROFILE_LINES } from '@/data/profile';

export default function Home() {
  const [typedRole, setTypedRole] = useState<string>(ROLES[0]);
  const reducedMotion = useReducedMotion();
  const terminalWrapRef = useRef<HTMLDivElement | null>(null);
  const terminalBoxRef = useRef<HTMLDivElement | null>(null);
  const codeBlockRef = useRef<HTMLPreElement | null>(null);
  const replayFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let ri = 0;
    let ci = ROLES[0].length;
    let deleting = true;
    let timer = 0;

    const animateRole = () => {
      const text = ROLES[ri];
      ci += deleting ? -1 : 1;
      setTypedRole(text.slice(0, ci));
      if (ci === 0) {
        deleting = false;
        ri = (ri + 1) % ROLES.length;
      } else if (ci === text.length && !deleting) {
        deleting = true;
        timer = window.setTimeout(animateRole, 1500);
        return;
      }
      timer = window.setTimeout(animateRole, deleting ? 35 : 65);
    };

    timer = window.setTimeout(animateRole, 1500);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  useEffect(() => {
    const block = codeBlockRef.current;
    const wrap = terminalWrapRef.current;
    const box = terminalBoxRef.current;
    if (!block || !wrap || !box) return;

    block.innerHTML = '';
    const cursor = document.createElement('span');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');

    const tokens: { el: HTMLSpanElement; value: string; row: HTMLSpanElement }[] = [];
    PROFILE_LINES.forEach((line, i) => {
      const row = document.createElement('span');
      row.className = 'code-row';
      const num = document.createElement('span');
      num.className = 'line-no';
      num.textContent = String(i + 1);
      num.setAttribute('aria-hidden', 'true');
      row.append(num);
      const content = document.createElement('span');
      content.className = 'line-content';
      row.append(content);
      block.append(row);
      line.forEach(([cls, value]) => {
        const el = document.createElement('span');
        if (cls) el.className = cls;
        content.append(el);
        tokens.push({ el, value, row });
      });
    });

    let targetX = 0;
    let targetY = 0;
    let targetLift = 0;
    let x = 0;
    let y = 0;
    let lift = 0;
    let tiltFrame = 0;

    const animateTilt = () => {
      x += (targetX - x) * 0.13;
      y += (targetY - y) * 0.13;
      lift += (targetLift - lift) * 0.13;
      box.style.setProperty('--rx', `${x}deg`);
      box.style.setProperty('--ry', `${y}deg`);
      box.style.setProperty('--lift', `${lift}px`);
      if (Math.abs(targetX - x) + Math.abs(targetY - y) + Math.abs(targetLift - lift) > 0.025) {
        tiltFrame = window.requestAnimationFrame(animateTilt);
      } else {
        tiltFrame = 0;
      }
    };

    const wake = () => {
      if (!tiltFrame) tiltFrame = window.requestAnimationFrame(animateTilt);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = wrap.getBoundingClientRect();
      const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
      const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      targetX = (0.5 - py) * 12;
      targetY = (px - 0.5) * 14;
      targetLift = -7;
      box.style.setProperty('--mx', `${px * 100}%`);
      box.style.setProperty('--my', `${py * 100}%`);
      wake();
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      targetLift = 0;
      wake();
    };

    wrap.addEventListener('pointermove', onPointerMove);
    wrap.addEventListener('pointerleave', onPointerLeave);

    let t = 0;
    let c = 0;
    let activeRow: HTMLSpanElement | null = null;
    let typeTimer = 0;

    const type = () => {
      if (t >= tokens.length) {
        if (activeRow) activeRow.classList.remove('active');
        return;
      }
      const { el, value, row } = tokens[t];
      if (row !== activeRow) {
        activeRow?.classList.remove('active');
        activeRow = row;
        row.classList.add('active');
      }
      el.textContent = value.slice(0, ++c);
      el.after(cursor);
      let delay = 12 + Math.random() * 16;
      if (c >= value.length) {
        t++;
        c = 0;
        if (t < tokens.length && tokens[t].row !== row) delay = 100;
      }
      typeTimer = window.setTimeout(type, delay);
    };

    const replay = () => {
      window.clearTimeout(typeTimer);
      cursor.remove();
      activeRow?.classList.remove('active');
      activeRow = null;
      t = 0;
      c = 0;
      tokens.forEach((item) => {
        item.el.textContent = '';
      });
      type();
    };

    replayFnRef.current = replay;
    typeTimer = window.setTimeout(type, 350);

    return () => {
      window.clearTimeout(typeTimer);
      if (tiltFrame) window.cancelAnimationFrame(tiltFrame);
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      replayFnRef.current = null;
    };
  }, [reducedMotion]);

  return (
    <div className="portfolio-part" id="part-2">
      <section className="home-section cursor-cell-host" id="home">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="home-grid">
          <div className="copy reveal">
            <p className="hello">Hello, I&apos;m</p>
            <h1 className="title">
              DIN <span className="accent">RASY</span>
            </h1>
            <div className="role">
              Full-Stack Developer | Information and Communication Engineering Student{' '}
              <span className="typed-line" id="typedRole">
                {typedRole}
              </span>
            </div>
            <p className="intro">
              I build secure, reliable and well-documented web applications, with hands-on
              experience in full-stack development, content management platforms and DevOps
              practices.
            </p>
            <div className="actions">
              <a className="btn btn-primary" download="DIN_Rasy_CV.pdf" href="/DIN_Rasy_CV.pdf">
                Download CV
              </a>
              <a className="btn btn-secondary" href="#projects">
                View Projects
              </a>
              <a className="btn btn-secondary" href="#contact">
                Contact Me
              </a>
            </div>
            <div className="meta">
              <div className="meta-item">Available: Feb 15, 2027</div>
              <div className="meta-item">Phnom Penh, Cambodia</div>
              <div className="meta-item">ITC — GIC (Year 5)</div>
            </div>
          </div>
          <div
            className="terminal-wrap reveal"
            ref={terminalWrapRef}
            onDoubleClick={() => replayFnRef.current?.()}
          >
            <div className="terminal-box" ref={terminalBoxRef}>
              <div className="terminal-topbar">
                <div className="terminal-leftbar">
                  <span className="term-dot red" />
                  <span className="term-dot yellow" />
                  <span className="term-dot green" />
                  <span className="term-file">profile.js</span>
                  <button
                    aria-label="Replay typing"
                    className="replay-code"
                    hidden={reducedMotion}
                    id="replayCode"
                    title="Replay typing"
                    type="button"
                    onClick={() => replayFnRef.current?.()}
                  >
                    ↻
                  </button>
                </div>
              </div>
              <div className="terminal-body">
                <pre aria-label="Developer profile" className="code-block" id="codeBlock" ref={codeBlockRef} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
