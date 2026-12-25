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
        return () => observer.disconnect();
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
            Building a foundation in statistics, computing, and artificial intelligence.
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
              <p>{edu.department}</p>
              <p>
                {edu.degree} · {edu.year}. {edu.summary}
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
                  <strong>Data Science Engineering</strong>
                </div>
                <div className="edu-fact">
                  <span className="edu-mono">Location</span>
                  <strong>Phnom Penh, Cambodia</strong>
                </div>
                <div className="edu-fact">
                  <span className="edu-mono">GPA</span>
                  <strong>{edu.gpa}</strong>
                </div>
                <div className="edu-fact">
                  <span className="edu-mono">Status</span>
                  <strong>Final-year engineering student</strong>
                </div>
              </div>
            </article>
            <article className="edu-reveal" style={{ '--delay': '120ms' } as React.CSSProperties}>
              <div className="edu-mono">Academic journey / 2022–2027</div>
              <div className="edu-track">
                {edu.highlights.map((item, index) => (
                  <div className={`edu-step${index === 0 ? ' current' : ''}`} key={item.label} style={{ '--i': index } as React.CSSProperties}>
                    <span className="edu-mono">{item.label}</span>
                    <h4>{item.title}</h4>
                    <span className="edu-date">{item.context}</span>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
              {edu.courses && (
                <div className="edu-courses">
                  <div className="edu-mono">Top-tier academic coursework highlights</div>
                  <h3>Core Coursework & Grades</h3>
                  <div className="edu-subjects">
                    {edu.courses.map((course) => (
                      <div className="edu-subject" key={course.name}>
                        <div className="course-text">
                          <span className="edu-mono" style={{ fontSize: '11px', color: 'var(--highlight)' }}>{course.grade}</span>
                          <span style={{ fontSize: '14px', fontWeight: 500 }}>{course.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </article>
          </div>
          <p className="edu-note">{'// Expected program completion: July 2027.'}</p>
        </div>
      </section>
    </div>
  );
}
