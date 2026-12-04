'use client';

import React, { useEffect, useRef } from 'react';

export default function About() {
  const part3Ref = useRef<HTMLDivElement | null>(null);
  const portraitFrameRef = useRef<HTMLElement | null>(null);
  const portraitPhotoRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const part3 = part3Ref.current;
    if (!part3) return;

    let observer: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      part3.classList.add('js-ready');
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      part3.querySelectorAll('.reveal').forEach((el) => observer?.observe(el));
    }

    const frame = portraitFrameRef.current;
    const photo = portraitPhotoRef.current;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !frame || !photo) return;
      const r = frame.getBoundingClientRect();
      photo.style.setProperty('--rx', `${(0.5 - (e.clientY - r.top) / r.height) * 6}deg`);
      photo.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
    };
    const onLeave = () => {
      if (!photo) return;
      photo.style.setProperty('--rx', '0deg');
      photo.style.setProperty('--ry', '0deg');
    };

    frame?.addEventListener('pointermove', onMove);
    frame?.addEventListener('pointerleave', onLeave);

    return () => {
      observer?.disconnect();
      frame?.removeEventListener('pointermove', onMove);
      frame?.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="portfolio-part" id="part-3" ref={part3Ref}>
      <section aria-labelledby="about-title" className="about cursor-cell-host" id="about">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="inner">
          <div className="kicker">{/* 03 — Profile */}</div>
          <div className="heading">
            <h2 id="about-title">
              About <span className="accent">Me</span>
            </h2>
          </div>
          <div className="layout">
            <figure className="portrait reveal" ref={portraitFrameRef} style={{ margin: 0 }}>
              <span aria-hidden="true" className="portrait-index">
                FIG. 01 / PROFILE
              </span>
              <div className="photo" ref={portraitPhotoRef}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt="DIN Rasy profile photo"
                  id="portrait"
                  src="/profile.jpg"
                />
              </div>
              <figcaption className="photo-caption">
                <span className="mono">[ DIN RASY / PROFILE ]</span>
              </figcaption>
            </figure>
            <div className="details reveal">
              <h3 className="intro">
                Engineering ideas into <span className="accent">real-world solutions.</span>
              </h3>
              <p className="bio">
                I am a fifth-year Information and Communication Engineering student at the
                Institute of Technology of Cambodia (ITC), with hands-on full-stack experience
                from a 13-week internship at SAAT R&amp;D Center.
              </p>
              <p className="bio">
                I built Admin APIs using NestJS, TypeORM and PostgreSQL, and an Admin Back-Office
                using Next.js and React for a bilingual content management platform. I focus on
                secure, reliable and well-documented software and want to keep growing through
                real-world products.
              </p>
              <dl className="facts">
                <div className="fact">
                  <dt>01 / Education</dt>
                  <dd>ITC · GIC · Year 5</dd>
                </div>
                <div className="fact">
                  <dt>02 / Location</dt>
                  <dd>Phnom Penh, Cambodia</dd>
                </div>
                <div className="fact">
                  <dt>03 / Focus</dt>
                  <dd>Full-Stack Development</dd>
                </div>
                <div className="fact">
                  <dt>04 / Interests</dt>
                  <dd>DevOps &amp; Software Quality</dd>
                </div>
              </dl>
              <p className="research-label">Areas of interest</p>
              <div aria-label="Research interests" className="interests">
                <span className="tag">Full-Stack Development</span>
                <span className="tag">API Engineering</span>
                <span className="tag">DevOps</span>
                <span className="tag">Software Security</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
