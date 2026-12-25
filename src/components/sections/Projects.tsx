'use client';

import React, { useState } from 'react';
import { PROFILE } from '@/data/profile';
import {
  PROJECTS_DATA,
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
  const [openProjects, setOpenProjects] = useState<Record<string, boolean>>({});

  return (
    <div className="portfolio-part" id="part-6">
      <section className="projects cursor-cell-host" id="projects">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="inner">
          <div className="mono">{/* 06 — SELECTED WORK */}</div>
          <div className="heading">
            <h2>
              Featured <span className="accent">Projects</span>
            </h2>
          </div>
          <p className="lead">
            Three completed projects in computer vision, business intelligence, and Khmer-language AI.
          </p>
          <div className="grid" id="project-grid">
            {PROJECTS_DATA.map((p) => {
              const isOpen = !!openProjects[p.id];
              return (
                <article
                  key={p.id}
                  id={`project-${p.slug}`}
                  className="project"
                >
                  <div className="project-head mono">
                    <span className="category">{p.category}</span>
                    <span>PRJ_{p.id}</span>
                  </div>
                  <div className="preview-container">
                    {p.slug === 'rag' ? (
                      <img
                        src={`/projects/Khmer-text-to-speech.png`}
                        alt={`Khmer Text to Speech`}
                        className="project-preview"
                        loading="lazy"
                      />
                    ) : p.slug === 'transport' ? (
                      <img
                        src={`/projects/Screenshot 2026-12-23 200224.png`}
                        alt={`Vehicle Classification & License Plate Recognition`}
                        className="project-preview"
                        loading="lazy"
                      />
                    ) : p.slug === 'hr' ? (
                      <img
                        src={`/projects/hr-analytics.png`}
                        alt={`HR Analytics Dashboard`}
                        className="project-preview"
                        loading="lazy"
                      />
                    ) : null}
                  </div>
                  <h3>{p.title}</h3>
                  <p className="project-status">{p.status} <span>· {p.context}</span></p>
                  <p className="desc">{p.description}</p>
                  <p className="project-contribution"><strong>My contribution</strong> {p.contribution}</p>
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
                    {isOpen ? 'HIDE TECHNICAL DETAILS' : 'VIEW TECHNICAL DETAILS'} <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                  </button>
                  <div
                    className={`details${isOpen ? ' open' : ''}`}
                    id={`detail-${p.id}`}
                    inert={!isOpen}
                  >
                    <div>
                      <h4>ARCHITECTURE</h4>
                      <p className="pipeline">{p.pipeline}</p>
                      <h4>IMPLEMENTED WORK</h4>
                      <p>{p.details}</p>
                      {p.experimental && <><h4>EXPERIMENTAL WORK</h4><p>{p.experimental}</p></>}
                      {p.planned && <><h4>PLANNED WORK</h4><p>{p.planned}</p></>}
                      <h4>PROJECT SCOPE</h4>
                      <p>{p.limitations}</p>
                      <a className="repository-link" href={p.repository} target="_blank" rel="noopener noreferrer">
                        View repository
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <a className="repository-link all-repositories" href={PROFILE.repositories} target="_blank" rel="noopener noreferrer">
            Explore my GitHub repositories
          </a>
        </div>
      </section>
    </div>
  );
}
