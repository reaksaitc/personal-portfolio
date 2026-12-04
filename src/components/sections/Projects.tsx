'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  DIAGRAM_ICONS,
  DIAGRAM_LABELS,
} from '@/data/projects';

function ProjectMetric({ text }: { text: string }) {
  const match = text.match(/^([\d,.]+%?)\s+(.+)$/);
  if (match) {
    return (
      <span>
        <strong>{match[1]}</strong>
        <small>{match[2]}</small>
      </span>
    );
  }
  return <span>{text}</span>;
}

export default function Projects() {
  const projectSectionRef = useRef<HTMLElement | null>(null);
  const projectGridRef = useRef<HTMLDivElement | null>(null);
  const [projectFilter, setProjectFilter] = useState<string>('All');
  const [openProjects, setOpenProjects] = useState<Record<string, boolean>>({});
  const [manualProjectsMotionPaused, setManualProjectsMotionPaused] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const projectsMotionPaused = manualProjectsMotionPaused ?? reducedMotion;

  useEffect(() => {
    const grid = projectGridRef.current;
    if (!grid) return;
    grid.querySelectorAll('svg').forEach((svg) => {
      if (projectsMotionPaused) {
        svg.pauseAnimations?.();
      } else {
        svg.unpauseAnimations?.();
      }
    });
  }, [projectsMotionPaused]);

  const handleProjectFilter = (category: string) => {
    setProjectFilter(category);
    if (!reducedMotion && projectGridRef.current) {
      projectGridRef.current.querySelectorAll<HTMLElement>('.project').forEach((el) => {
        const match = category === 'All' || el.dataset.category === category;
        if (match) {
          el.animate(
            [
              { opacity: 0, transform: 'translateY(10px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 350, easing: 'ease-out' }
          );
        }
      });
    }
  };

  const visibleProjectCount = PROJECTS_DATA.filter(
    (p) => projectFilter === 'All' || p.category === projectFilter
  ).length;

  return (
    <div className="portfolio-part" id="part-6">
      <section
        className={`projects cursor-cell-host${projectsMotionPaused ? ' paused' : ''}`}
        id="projects"
        ref={projectSectionRef}
      >
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="inner">
          <div className="mono">{/* 06 — SELECTED WORK */}</div>
          <div className="heading">
            <h2>
              Featured <span className="accent">Projects</span>
            </h2>
          </div>
          <p className="lead">
            Engineering experiments, intelligent systems and practical software solutions.
          </p>
          <div className="filterbar">
            <div aria-label="Filter projects" className="filters" role="group">
              {PROJECT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className="filter"
                  aria-pressed={projectFilter === category}
                  onClick={() => handleProjectFilter(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="toolbar">
              <span aria-live="polite" className="count">
                {String(visibleProjectCount).padStart(2, '0')} / PROJECTS
              </span>
              <button
                aria-pressed={projectsMotionPaused}
                className="motion-toggle"
                type="button"
                onClick={() => setManualProjectsMotionPaused(!projectsMotionPaused)}
              >
                {projectsMotionPaused ? '▶ PLAY MOTION' : 'II PAUSE MOTION'}
              </button>
            </div>
          </div>
          <div
            className={`grid${projectFilter !== 'All' ? ' filtered' : ''}`}
            id="project-grid"
            ref={projectGridRef}
          >
            {PROJECTS_DATA.map((p) => {
              const isHidden = projectFilter !== 'All' && p.category !== projectFilter;
              const isOpen = !!openProjects[p.id];
              const nodes = DIAGRAM_LABELS[p.diagram];
              const iconPaths = DIAGRAM_ICONS[p.diagram];
              const xs = [60, 180, 300, 420];
              return (
                <article
                  key={p.id}
                  className={`project${p.id === '01' ? ' featured' : ''}`}
                  data-category={p.category}
                  hidden={isHidden}
                >
                  <div className="project-head mono">
                    <span>
                      PRJ_{p.id}
                      {p.id === '01' && <span className="feature-label">/ FEATURED</span>}
                    </span>
                    <span>{p.category}</span>
                  </div>
                  <div
                    className="diagram"
                    onPointerMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      e.currentTarget.style.setProperty(
                        '--mx',
                        `${(100 * (e.clientX - r.left)) / r.width}%`
                      );
                      e.currentTarget.style.setProperty(
                        '--my',
                        `${(100 * (e.clientY - r.top)) / r.height}%`
                      );
                    }}
                  >
                    <svg viewBox="0 0 480 170" role="img" aria-label={p.pipeline}>
                      <g stroke="var(--line)" opacity=".38">
                        {Array.from({ length: 19 }, (_, i) => (
                          <path key={`v-${i}`} d={`M${i * 26} 0V170`} />
                        ))}
                        {Array.from({ length: 7 }, (_, i) => (
                          <path key={`h-${i}`} d={`M0 ${i * 28}H480`} />
                        ))}
                      </g>
                      <text x="16" y="19" fill="var(--muted)" fontSize="9" fontFamily="monospace">
                        FIG. {p.id} / SYSTEM FLOW
                      </text>
                      <text
                        x="464"
                        y="19"
                        textAnchor="end"
                        fill="var(--highlight)"
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        {p.diagram.toUpperCase()} / 0{p.id}
                      </text>
                      <g fill="none" stroke="var(--accent)">
                        {xs.slice(0, 3).map((x, i) => (
                          <React.Fragment key={`edge-${x}`}>
                            <path d={`M${x + 26} 80H${x + 94}`} opacity=".35" />
                            <path className="flow" d={`M${x + 26} 80H${x + 94}`} />
                            <path d={`M${x + 86} 76l7 4 -7 4`} />
                            <circle className="signal" r="2.5">
                              <animateMotion
                                dur={`${2 + i * 0.35}s`}
                                repeatCount="indefinite"
                                path={`M${x + 28} 80H${x + 88}`}
                              />
                            </circle>
                          </React.Fragment>
                        ))}
                        {xs.map((x, i) => (
                          <React.Fragment key={`node-${x}`}>
                            <rect
                              x={x - 26}
                              y="54"
                              width="52"
                              height="52"
                              fill="var(--bg)"
                              stroke="var(--line)"
                            />
                            <path
                              d={`M${x - 26} 65V54h11 M${x + 15} 106h11V95`}
                              stroke="var(--highlight)"
                            />
                            <g className="node" transform={`translate(${x} 80)`}>
                              <title>{nodes[i]}</title>
                              <path className="node-icon" d={iconPaths[i]} />
                            </g>
                          </React.Fragment>
                        ))}
                      </g>
                      <g
                        fontFamily="Consolas,monospace"
                        fontSize="10"
                        textAnchor="middle"
                        fill="var(--muted)"
                      >
                        {nodes.map((label, i) => (
                          <React.Fragment key={`lbl-${label}`}>
                            <text x={xs[i]} y="126">
                              {label}
                            </text>
                            <text x={xs[i]} y="142" opacity=".6">
                              0{i + 1}
                            </text>
                          </React.Fragment>
                        ))}
                      </g>
                    </svg>
                  </div>
                  <h3>{p.title}</h3>
                  <p className="desc">{p.description}</p>
                  <div className="metrics">
                    {p.metrics.map((m) => (
                      <ProjectMetric key={m} text={m} />
                    ))}
                  </div>
                  <p className="stack">
                    {p.stack.split(' · ').map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                  <button
                    type="button"
                    className="toggle"
                    aria-expanded={isOpen}
                    aria-controls={`detail-${p.id}`}
                    onClick={() =>
                      setOpenProjects((prev) => ({ ...prev, [p.id]: !prev[p.id] }))
                    }
                  >
                    VIEW TECHNICAL DETAILS <span aria-hidden="true">+</span>
                  </button>
                  <div
                    className={`details${isOpen ? ' open' : ''}`}
                    id={`detail-${p.id}`}
                    inert={!isOpen}
                  >
                    <div>
                      <h4>ARCHITECTURE</h4>
                      <p className="pipeline">{p.pipeline}</p>
                      <h4>MY CONTRIBUTIONS / PROJECT WORK</h4>
                      <p>{p.details}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
