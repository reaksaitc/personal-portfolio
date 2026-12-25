'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';

export default function About() {
  const [photoSrc, setPhotoSrc] = useState<string>(PROFILE.portraitSrc);
  const [tilePhotoSrc, setTilePhotoSrc] = useState<string>(PROFILE.portraitSrc);
  const [isSwitching, setIsSwitching] = useState<boolean>(false);
  const part3Ref = useRef<HTMLDivElement | null>(null);
  const portraitFrameRef = useRef<HTMLElement | null>(null);
  const portraitPhotoRef = useRef<HTMLDivElement | null>(null);

  const handleSwitchPhoto = () => {
    if (isSwitching) return;
    const nextSrc = photoSrc === PROFILE.portraitSrc ? '/profile-alt.png' : PROFILE.portraitSrc;
    setTilePhotoSrc(photoSrc);
    setIsSwitching(true);
    setPhotoSrc(nextSrc);
    setTimeout(() => {
      setIsSwitching(false);
    }, 750);
  };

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
      if (e.pointerType !== 'mouse' || !frame || !photo || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
              <div
                className={`photo ${isSwitching ? 'is-switching' : ''}`}
                ref={portraitPhotoRef}
                onClick={handleSwitchPhoto}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSwitchPhoto();
                  }
                }}
                aria-label="Switch profile photo"
                title="Click to switch profile"
              >
                <div aria-hidden="true" className="cyber-scan-overlay" />
                <div aria-hidden="true" className="mosaic-grid">
                  {Array.from({ length: 36 }).map((_, i) => {
                    const row = Math.floor(i / 6);
                    const col = i % 6;
                    return (
                      <div
                        key={i}
                        className="mosaic-tile"
                        style={
                          {
                            '--tile-row': row,
                            '--tile-col': col,
                            backgroundImage: `url(${tilePhotoSrc})`,
                            backgroundSize: '600% 600%',
                            backgroundPosition: `${(col / 5) * 100}% ${(row / 5) * 100}%`,
                            animationDelay: `${(5 - col) * 0.03 + row * 0.01}s`,
                          } as React.CSSProperties
                        }
                      />
                    );
                  })}
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  alt={`${PROFILE.name} portrait`}
                  id="portrait"
                  src={photoSrc}
                />
              </div>
              <figcaption className="photo-caption">
                <span className="mono">[ {PROFILE.name} / PROFILE ]</span>
                <span className="mono photo-tooltip">[ Click to switch profile ]</span>
              </figcaption>
            </figure>
            <div className="details reveal">
              <h3 className="intro">
                Exploring data. <span className="accent">Understanding the world.</span>
              </h3>
              <p className="bio">
                {PROFILE.about}
              </p>
              <p className="bio">
                {PROFILE.approach}
              </p>
              <dl className="facts">
                <div className="fact">
                  <dt>01 / Education</dt>
                  <dd>ITC · AMS · Final year</dd>
                </div>
                <div className="fact">
                  <dt>02 / Location</dt>
                  <dd>Phnom Penh, Cambodia</dd>
                </div>
                <div className="fact">
                  <dt>03 / Focus</dt>
                  <dd>Data Science &amp; Statistics</dd>
                </div>
                <div className="fact">
                  <dt>04 / Interests</dt>
                  <dd>Artificial Intelligence &amp; Analytics</dd>
                </div>
              </dl>
              <p className="research-label">Areas of interest</p>
              <div aria-label="Research interests" className="interests">
                <span className="tag">Statistical Thinking</span>
                <span className="tag">Computer Vision</span>
                <span className="tag">Data Engineering</span>
                <span className="tag">Data Visualization</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
