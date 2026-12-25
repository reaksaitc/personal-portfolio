'use client';

import { useEffect, useRef, useState } from 'react';
import { GALAXY_TECHNOLOGIES, SKILL_DATA } from '@/data/technologies';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { createGalaxy } from '@/lib/galaxy/createGalaxy';

function TechnologyIcon({ name, src, darkSrc }: { name: string; src: string; darkSrc?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      {src && !failed ? (
        // Orbit buttons need their original brand assets, not image optimization.
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" src={src} className={darkSrc ? 'logo-light' : undefined} width={36} height={36} draggable={false} onError={() => setFailed(true)} />
      ) : null}
      {darkSrc && !failed ? (
        // Official white-accent variants retain brand artwork on the dark theme.
        // eslint-disable-next-line @next/next/no-img-element
        <img alt="" src={darkSrc} className="logo-dark" width={36} height={36} draggable={false} onError={() => setFailed(true)} />
      ) : null}
      <span aria-hidden="true" className={`fallback${!src ? ' named-fallback' : ''}`}>
        {src ? name.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase() : 'Excel'}
      </span>
    </>
  );
}

export default function Skills() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const planetRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const controller = useRef<ReturnType<typeof createGalaxy>>(null);
  const [skillFilter, setSkillFilter] = useState(-1);
  const [selectedSkillIdx, setSelectedSkillIdx] = useState<number | null>(null);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const [motionChoice, setMotionChoice] = useState({ reduced: reducedMotion, playing: !reducedMotion });
  // Record every preference transition. Old Play consent cannot revive when the
  // OS preference is toggled off and back on. This guarded adjustment converges
  // before React commits the new preference to the imperative controller.
  if (motionChoice.reduced !== reducedMotion) {
    setMotionChoice({ reduced: reducedMotion, playing: !reducedMotion });
  }
  const playing = motionChoice.reduced === reducedMotion ? motionChoice.playing : !reducedMotion;

  useEffect(() => {
    if (!stageRef.current || !canvasRef.current || !frontCanvasRef.current) return;
    const engine = createGalaxy(stageRef.current, canvasRef.current, planetRefs.current, frontCanvasRef.current);
    controller.current = engine;
    return () => { engine?.destroy(); controller.current = null; };
  }, []);

  useEffect(() => {
    controller.current?.update({ filter: skillFilter, selected: selectedSkillIdx, playing });
  }, [skillFilter, selectedSkillIdx, playing]);

  const highlight = (index: number | null) => {
    setHoverIdx(index); controller.current?.hover(index);
  };
  const filter = (category: number) => {
    setSkillFilter(current => current === category ? -1 : category);
    setSelectedSkillIdx(null); highlight(null);
  };

  return (
    <div className="portfolio-part" id="part-4">
      <section className="skills cursor-cell-host" id="skills">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="inner">
          <div className="mono">{/* 04 — TECHNOLOGY STACK */}</div>
          <div className="heading"><h2>Technical <span className="accent">Skills</span></h2></div>
          <p className="lead">
            Explore my technical ecosystem across statistics, data science, artificial intelligence, analytics, and engineering. Select a competency area or interact with the galaxy to discover the technologies.
          </p>
          <div className="layout">
            <div className="visual">
              <p className="galaxy-sr-only" id="galaxy-help">
                {GALAXY_TECHNOLOGIES.length} technologies orbit an empty central area.
                Drag to rotate, or focus the galaxy and use the arrow keys. Tab to select
                a technology. Pause stops all galaxy animation. Reset restores the initial view.
              </p>
              <div
                aria-label="Interactive technology galaxy with an open center"
                aria-describedby="galaxy-help"
                role="group"
                tabIndex={0}
                className="stage"
                id="galaxy"
                ref={stageRef}
                onDoubleClick={() => controller.current?.reset()}
              >
                <canvas aria-hidden="true" className="galaxy-orbits-back" ref={canvasRef} />
                <canvas aria-hidden="true" className="galaxy-orbits-front" ref={frontCanvasRef} />
                {GALAXY_TECHNOLOGIES.map((skill, index) => (
                  <button
                    key={skill.name}
                    ref={element => { planetRefs.current[index] = element; }}
                    type="button"
                    className="planet"
                    aria-label={skill.name}
                    aria-pressed={selectedSkillIdx === index}
                    hidden={skillFilter !== -1 && skill.category !== skillFilter}
                    onPointerEnter={() => highlight(index)}
                    onPointerLeave={() => highlight(null)}
                    onFocus={() => highlight(index)}
                    onBlur={() => highlight(null)}
                    onClick={() => {
                      if (controller.current?.canSelect()) setSelectedSkillIdx(index);
                    }}
                  >
                    <TechnologyIcon name={skill.name} src={skill.icon} darkSrc={skill.darkIcon} />
                    <span>{skill.name}</span>
                  </button>
                ))}
              </div>
              {reducedMotion && !playing ? <p className="motion-note">Reduced motion is on. Select Play to animate.</p> : null}
            </div>
            <div>
              <div className="groups" id="groups">
                {SKILL_DATA.map((group, category) => (
                  <div className="category" key={group.group}>
                    <button type="button" aria-pressed={skillFilter === category} onClick={() => filter(category)}>
                      <span className="num">{String(category + 1).padStart(2, '0')}</span>
                      <span>{group.group}</span>
                      <span className="count">{String(group.technologies.length).padStart(2, '0')}</span>
                    </button>
                    <div className="tags">{group.technologies.map(skill => <span key={skill.name}>{skill.name}</span>)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
