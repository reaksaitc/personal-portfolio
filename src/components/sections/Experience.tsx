'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { EXPERIENCE_ENTRIES } from '@/data/experience';

export default function Experience() {
  const part5Ref = useRef<HTMLDivElement | null>(null);
  const [openExp, setOpenExp] = useState<Record<string, boolean>>({});
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const part5 = part5Ref.current;
    if (!part5) return;
    if (!('IntersectionObserver' in window) || reducedMotion) {
      part5.classList.remove('enhanced');
      part5.querySelectorAll('.experience .entry').forEach((el) => el.classList.remove('pending'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove('pending');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    part5.querySelectorAll('.experience .entry').forEach((el) => {
      el.classList.add('pending');
      observer.observe(el);
    });
    part5.classList.add('enhanced');
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <div className="portfolio-part" id="part-5" ref={part5Ref}>
      <section
        aria-labelledby="experience-title"
        className="experience cursor-cell-host"
        id="experience"
      >
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="inner">
          <div className="mono">{/* 05 — Professional journey */}</div>
          <div className="heading">
            <h2 id="experience-title">
              Work <span className="accent">Experience</span>
            </h2>
          </div>
          <p className="lead">
            Hands-on full-stack engineering experience, creative work and customer service.
          </p>
          {EXPERIENCE_ENTRIES.map((exp) => {
            const isOpen = !!openExp[exp.id];
            return (
              <article className="entry" key={exp.id}>
                <div className="date">
                  <span className="mono">{exp.monthLabel}</span>
                  <strong className="year">{exp.year}</strong>
                  <span className="period">{exp.period}</span>
                </div>
                <div className="record">
                  <div className="record-head">
                    <span className="identifier">{exp.code}</span>
                    <span className="complete">{exp.status}</span>
                  </div>
                  <h3>{exp.role}</h3>
                  <p className="company">{exp.company}</p>
                  <p className="project-label">{exp.projectLabel}</p>
                  <p className="project-name">{exp.projectName}</p>
                  <p className="summary">{exp.summary}</p>
                  {exp.metrics.length > 0 && (
                    <div className="metrics">
                      {exp.metrics.map((m) => (
                        <div className="metric" key={m.label}>
                          <strong>{m.value}</strong>
                          <span>{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="stack">
                    {exp.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <button
                    aria-controls={exp.id}
                    aria-expanded={isOpen}
                    className="toggle"
                    type="button"
                    onClick={() =>
                      setOpenExp((prev) => ({ ...prev, [exp.id]: !prev[exp.id] }))
                    }
                  >
                    {isOpen ? 'HIDE CONTRIBUTIONS ' : 'VIEW CONTRIBUTIONS '}
                    <span aria-hidden="true" className="symbol">
                      +
                    </span>
                  </button>
                  <div className={`detail${isOpen ? ' open' : ''}`} id={exp.id} inert={!isOpen}>
                    <div>
                      <ul>
                        {exp.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
