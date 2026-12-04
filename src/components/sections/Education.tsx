'use client';

import React, { useEffect, useRef } from 'react';
import { EDUCATION_ENTRIES } from '@/data/education';

export default function Education() {
  const part7Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const part7 = part7Ref.current;
    if (!part7) return;
    if (
      'IntersectionObserver' in window &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const section = part7.querySelector('.education');
      if (section) {
        section.classList.add('edu-enhanced');
        const observer = new IntersectionObserver(
          (entries) =>
            entries.forEach((e) => {
              if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
              }
            }),
          { threshold: 0.08 }
        );
        section.querySelectorAll('.edu-reveal').forEach((el) => observer.observe(el));
      }
    }
  }, []);

  const edu = EDUCATION_ENTRIES[0];

  return (
    <div className="portfolio-part" id="part-7" ref={part7Ref}>
      <section aria-labelledby="edu-title" className="education cursor-cell-host" id="education">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="edu-inner">
          <div className="edu-mono">{/* 07 — ACADEMIC JOURNEY */}</div>
          <div className="edu-heading">
            <h2 id="edu-title">
              Education<span className="edu-accent">.</span>
            </h2>
          </div>
          <p className="edu-lead">
            Building a foundation in engineering, computer science and intelligent systems.
          </p>
          <div className="edu-grid">
            <article className="edu-profile edu-reveal">
              <svg
                aria-hidden="true"
                className="edu-icon"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 64 64"
              >
                <path d="M4 23 32 9l28 14-28 14L4 23Z M15 29v17q17 15 34 0V29 M60 23v22" />
                <path d="M7 54h50M7 59h50" opacity=".35" />
              </svg>
              <div className="edu-mono">EDU_001 / Engineering degree</div>
              <h3>
                Institute of Technology
                <br />
                of Cambodia <span className="edu-accent">(ITC)</span>
              </h3>
              <p>Department of Information and Communication Engineering (GIC)</p>
              <p>
                {edu.degree} · {edu.year}. Currently in the fifth year, with a focus on
                full-stack software development.
              </p>
              <div className="edu-mono">Degree progression / Year 5 of 5</div>
              <div
                aria-label="Currently in year five of a five-year program"
                className="edu-yearline"
              >
                <span>YEAR 01</span>
                <span>YEAR 02</span>
                <span>YEAR 03</span>
                <span>YEAR 04</span>
                <span>YEAR 05</span>
              </div>
              <div className="edu-facts">
                <div className="edu-fact">
                  <span className="edu-mono">Program</span>
                  <strong>Engineering · 5 years</strong>
                </div>
                <div className="edu-fact">
                  <span className="edu-mono">Location</span>
                  <strong>Phnom Penh, Cambodia</strong>
                </div>
                <div className="edu-fact">
                  <span className="edu-mono">Current year</span>
                  <strong>Year 5 · 2026–2027</strong>
                </div>
                <div className="edu-fact">
                  <span className="edu-mono">Status</span>
                  <strong>Degree in progress</strong>
                </div>
              </div>
            </article>
            <article className="edu-reveal" style={{ '--delay': '120ms' } as React.CSSProperties}>
              <div className="edu-mono">Academic trajectory / 2026–2027</div>
              <div className="edu-track">
                <div className="edu-step current" style={{ '--i': 0 } as React.CSSProperties}>
                  <span className="edu-mono">01 / Current</span>
                  <h4>Final academic semester</h4>
                  <span className="edu-date">Through early February 2027</span>
                  <p>Coursework and examinations through early February 2027.</p>
                </div>
                <div className="edu-step" style={{ '--i': 1 } as React.CSSProperties}>
                  <span className="edu-mono">02 / Planned</span>
                  <h4>Final-year internship</h4>
                  <span className="edu-date">15 FEB — 22 MAY 2027</span>
                  <p>Full-time internship · Provisional university schedule.</p>
                </div>
                <div className="edu-step" style={{ '--i': 2 } as React.CSSProperties}>
                  <span className="edu-mono">03 / Upcoming</span>
                  <h4>Engineering project defense</h4>
                  <span className="edu-date">After internship · Date to be confirmed</span>
                  <p>
                    Present and defend the final internship or engineering project after completing the
                    internship.
                  </p>
                </div>
              </div>
            </article>
          </div>
          <p className="edu-note">{'// Academic milestones are planned, subject to university confirmation.'}</p>
        </div>
      </section>
    </div>
  );
}
