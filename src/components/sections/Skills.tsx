'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SKILL_DATA } from '@/data/technologies';

type SkillGroup = (typeof SKILL_DATA)[number];

export default function Skills() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const planetRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [skillFilter, setSkillFilter] = useState<number>(-1);
  const [selectedSkillIdx, setSelectedSkillIdx] = useState<number | null>(null);
  const [skillDetail, setSkillDetail] = useState('Explore the technology galaxy.');
  const [galaxyPaused, setGalaxyPaused] = useState(false);
  const stateRef = useRef({
    clock: 0,
    filter: -1,
    selectedIdx: null as number | null,
    paused: false,
    yaw: 0.34,
    pitch: 0.26,
    vx: 0,
    vy: 0,
    drag: false,
    moved: false,
    hoverIdx: null as number | null,
    scales: [] as number[],
    alphas: [] as number[],
  });

  const flatSkills = useMemo(() => {
    const list: { name: string; icon: string; group: string; g: number }[] = [];
    SKILL_DATA.forEach((grp, g) => {
      grp.names.forEach((name, i) => {
        list.push({ name, icon: grp.icons[i] || '', group: grp.group, g });
      });
    });
    return list;
  }, []);

  useEffect(() => {
    stateRef.current.filter = skillFilter;
    stateRef.current.selectedIdx = selectedSkillIdx;
  }, [skillFilter, selectedSkillIdx]);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const totalSkills = flatSkills.length;
    if (stateRef.current.scales.length !== totalSkills) {
      stateRef.current.scales = Array(totalSkills).fill(1);
      stateRef.current.alphas = Array(totalSkills).fill(1);
    }

    let W = 0;
    let H = 0;
    let dpr = 1;
    let last = 0;
    let rafId = 0;

    const resize = () => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    ro?.observe(stage);
    resize();

    const rings = [
      { a: 1.14, b: 0.87, tilt: 0.54, rot: 0.12 },
      { a: 1.39, b: 1.02, tilt: 0.92, rot: 1.03 },
      { a: 1.62, b: 1.12, tilt: 1.02, rot: -0.78 },
    ];

    const phi = (1 + Math.sqrt(5)) / 2;
    const verts: [number, number, number][] = [];
    for (const a of [-1, 1]) {
      for (const b of [-1, 1]) {
        verts.push([0, a, b * phi], [a, b * phi, 0], [b * phi, 0, a]);
      }
    }
    const norm = Math.sqrt(1 + phi * phi);
    verts.forEach((v) => {
      v[0] = (v[0] * 0.64) / norm;
      v[1] = (v[1] * 0.64) / norm;
      v[2] = (v[2] * 0.64) / norm;
    });
    const edges: [number, number][] = [];
    for (let i = 0; i < verts.length; i++) {
      for (let j = i + 1; j < verts.length; j++) {
        if (Math.hypot(verts[i][0] - verts[j][0], verts[i][1] - verts[j][1], verts[i][2] - verts[j][2]) < 0.69) {
          edges.push([i, j]);
        }
      }
    }

    const project = (x: number, y: number, z: number) => {
      const st = stateRef.current;
      const X = x * Math.cos(st.yaw) + z * Math.sin(st.yaw);
      let Z = -x * Math.sin(st.yaw) + z * Math.cos(st.yaw);
      const Y = y * Math.cos(st.pitch) - Z * Math.sin(st.pitch);
      Z = y * Math.sin(st.pitch) + Z * Math.cos(st.pitch);
      const s = 3.8 / (3.8 - Z);
      const r = Math.min(W * 0.265, H * 0.32);
      return { x: W / 2 + X * r * s, y: H / 2 - Y * r * s, z: Z, s };
    };

    const drawPath = (points: { x: number; y: number }[], stroke: string, width = 1) => {
      ctx.beginPath();
      points.forEach((p, idx) => (idx ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    };

    const orbit = (r: { a: number; b: number; tilt: number; rot: number }, t: number) => {
      const x = r.a * Math.cos(t);
      const y = r.b * Math.sin(t) * Math.cos(r.tilt);
      const z = r.b * Math.sin(t) * Math.sin(r.tilt);
      return project(
        x * Math.cos(r.rot) - y * Math.sin(r.rot),
        x * Math.sin(r.rot) + y * Math.cos(r.rot),
        z
      );
    };

    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const drawFrame = (ms: number) => {
      const st = stateRef.current;
      const dt = Math.min(Math.max((ms - last) / 16.67, 0) || 1, 2);
      last = ms;
      if (!st.paused && !st.drag) {
        st.clock += dt / 60;
        st.yaw += (0.0012 + st.vx) * dt;
        st.pitch = Math.max(-1.1, Math.min(1.1, st.pitch + st.vy * dt));
        st.vx *= Math.pow(0.91, dt);
        st.vy *= Math.pow(0.91, dt);
      }

      ctx.clearRect(0, 0, W, H);
      const light = document.documentElement.dataset.theme === 'light';
      const rgb = light ? '174,73,15' : '255,156,65';

      const center = ctx.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.min(W, H) * 0.26);
      center.addColorStop(0, `rgba(${rgb},.09)`);
      center.addColorStop(1, `rgba(${rgb},0)`);
      ctx.fillStyle = center;
      ctx.fillRect(0, 0, W, H);

      rings.forEach((r, j) => {
        for (let i = 0; i < 120; i++) {
          const a = orbit(r, (i * Math.PI) / 60);
          const b = orbit(r, ((i + 1) * Math.PI) / 60);
          drawPath([a, b], `rgba(${rgb},${a.z > 0 ? 0.38 : 0.12})`, a.z > 0 ? 1.1 : 0.7);
        }
        for (let k = 0; k < 3; k++) {
          const p = orbit(r, st.clock * 0.35 * (j + 1) + k * 2.094 + j);
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(1.2, 2 * p.s), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb},${p.z > 0 ? 0.95 : 0.35})`;
          ctx.shadowColor = '#ea580c';
          ctx.shadowBlur = light ? 0 : 8;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      const pv = verts.map((v) => project(v[0], v[1], v[2]));
      edges.forEach(([a, b]) =>
        drawPath(
          [pv[a], pv[b]],
          `rgba(${rgb},${Math.max(0.12, Math.min(0.82, 0.48 + (pv[a].z + pv[b].z) * 0.28))})`,
          1.1
        )
      );
      pv.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},.75)`;
        ctx.fill();
      });

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `bold ${Math.min(W, H) * 0.105}px Consolas,monospace`;
      ctx.fillStyle = light ? '#a83e09' : '#ffb454';
      ctx.shadowColor = '#ea580c';
      ctx.shadowBlur = light ? 0 : 12;
      ctx.fillText('</>', W / 2, H / 2);
      ctx.shadowBlur = 0;

      const visibleIndices: number[] = [];
      flatSkills.forEach((sk, idx) => {
        if (st.filter === -1 || sk.g === st.filter) {
          visibleIndices.push(idx);
        }
      });

      const count = visibleIndices.length;
      const ringSpeeds = [0.08, -0.065, 0.045];
      visibleIndices.forEach((skillIdx, i) => {
        const el = planetRefs.current[skillIdx];
        if (!el) return;
        const ri = st.filter === -1 ? i % 3 : 1;
        const idxOnRing = st.filter === -1 ? Math.floor(i / 3) : i;
        const totalOnRing = st.filter === -1 ? Math.ceil((count - ri) / 3) : count;
        const p = orbit(
          rings[ri],
          (idxOnRing / totalOnRing) * Math.PI * 2 + ri * 0.95 + st.clock * ringSpeeds[ri]
        );
        const active =
          st.hoverIdx === skillIdx ||
          st.selectedIdx === skillIdx ||
          document.activeElement === el;
        const target = Math.max(0.68, Math.min(1.18, p.s)) * (active ? 1.24 : 1);
        const alpha = active ? 1 : p.z < -0.35 ? 0.42 : 0.96;
        const ease = motionMq.matches ? 1 : 1 - Math.pow(0.8, dt);
        st.scales[skillIdx] += (target - st.scales[skillIdx]) * ease;
        st.alphas[skillIdx] += (alpha - st.alphas[skillIdx]) * ease;
        el.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%) scale(${st.scales[skillIdx]})`;
        el.style.opacity = String(st.alphas[skillIdx]);
        el.style.zIndex = String(active ? 999 : Math.round((p.z + 3) * 100));
      });

      rafId = window.requestAnimationFrame(drawFrame);
    };

    let down: { x: number; y: number; id: number } | null = null;
    let touch: { x: number; y: number } | null = null;
    let moveClearTimer = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      down = { x: e.clientX, y: e.clientY, id: e.pointerId };
      stateRef.current.drag = false;
      stateRef.current.moved = false;
      stateRef.current.vx = 0;
      stateRef.current.vy = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== down.id) return;
      const dx = e.clientX - down.x;
      const dy = e.clientY - down.y;
      const st = stateRef.current;
      if (!st.drag && Math.hypot(dx, dy) < 4) return;
      if (!st.drag) {
        st.drag = true;
        st.moved = true;
        stage.classList.add('dragging');
        try {
          stage.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
      }
      st.yaw += dx * 0.009;
      st.pitch = Math.max(-1.1, Math.min(1.1, st.pitch + dy * 0.009));
      st.vx = Math.max(-0.045, Math.min(0.045, dx * 0.0018));
      st.vy = Math.max(-0.035, Math.min(0.035, dy * 0.0018));
      down.x = e.clientX;
      down.y = e.clientY;
    };

    const endDrag = () => {
      down = null;
      stateRef.current.drag = false;
      stage.classList.remove('dragging');
      moveClearTimer = window.setTimeout(() => {
        stateRef.current.moved = false;
      }, 0);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!touch || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - touch.x;
      const dy = t.clientY - touch.y;
      const st = stateRef.current;
      if (!st.drag && Math.abs(dx) < Math.abs(dy)) return;
      st.drag = true;
      if (e.cancelable) e.preventDefault();
      st.yaw += dx * 0.009;
      st.pitch = Math.max(-1.1, Math.min(1.1, st.pitch + dy * 0.009));
      touch = { x: t.clientX, y: t.clientY };
    };

    const onTouchEnd = () => {
      touch = null;
      endDrag();
    };

    stage.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    stage.addEventListener('touchstart', onTouchStart, { passive: true });
    stage.addEventListener('touchmove', onTouchMove, { passive: false });
    stage.addEventListener('touchend', onTouchEnd);

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      ro?.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(moveClearTimer);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      stage.removeEventListener('touchstart', onTouchStart);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('touchend', onTouchEnd);
    };
  }, [flatSkills]);

  const handleSelectSkillGroup = (g: number) => {
    const next = skillFilter === g ? -1 : g;
    setSkillFilter(next);
    setSelectedSkillIdx(null);
    stateRef.current.scales.fill(1);
    setSkillDetail(
      next === -1
        ? 'Explore the technology galaxy.'
        : `${SKILL_DATA[next].group} / ${SKILL_DATA[next].names.length} technologies`
    );
  };

  const resetGalaxy = () => {
    const st = stateRef.current;
    st.yaw = 0.34;
    st.pitch = 0.26;
    st.vx = 0;
    st.vy = 0;
    st.clock = 0;
  };

  const toggleGalaxyPause = () => {
    setGalaxyPaused((prev) => {
      const next = !prev;
      stateRef.current.paused = next;
      return next;
    });
  };

  return (
    <div className="portfolio-part" id="part-4">
      <section className="skills cursor-cell-host" id="skills">
        <div aria-hidden="true" className="cursor-cell-layer" />
        <div className="inner">
          <div className="mono">{/* 04 — TECHNOLOGY STACK */}</div>
          <div className="heading">
            <h2>
              Technical <span className="accent">Skills</span>
            </h2>
          </div>
          <p className="lead">
            Explore my full-stack engineering toolkit, databases, storage and DevOps tools. Select
            a category or drag the galaxy to change your perspective.
          </p>
          <div className="layout">
            <div className="visual">
              <div
                aria-label="Interactive three-dimensional projected technology galaxy"
                className="stage"
                id="galaxy"
                ref={stageRef}
                onDoubleClick={resetGalaxy}
              >
                <canvas aria-hidden="true" ref={canvasRef} />
                {flatSkills.map((sk, idx) => (
                  <button
                    key={`${sk.group}-${sk.name}-${idx}`}
                    ref={(el) => {
                      planetRefs.current[idx] = el;
                    }}
                    type="button"
                    className="planet"
                    aria-label={sk.name}
                    aria-pressed={selectedSkillIdx === idx}
                    hidden={skillFilter !== -1 && sk.g !== skillFilter}
                    onPointerEnter={() => {
                      stateRef.current.hoverIdx = idx;
                      setSkillDetail(`${sk.name} / ${sk.group}`);
                    }}
                    onPointerLeave={() => {
                      stateRef.current.hoverIdx = null;
                      if (selectedSkillIdx !== null) {
                        const sel = flatSkills[selectedSkillIdx];
                        setSkillDetail(`${sel.name} / ${sel.group}`);
                      } else if (skillFilter !== -1) {
                        setSkillDetail(
                          `${SKILL_DATA[skillFilter].group} / ${SKILL_DATA[skillFilter].names.length} technologies`
                        );
                      } else {
                        setSkillDetail('Explore the technology galaxy.');
                      }
                    }}
                    onClick={() => {
                      if (!stateRef.current.moved) {
                        setSelectedSkillIdx(idx);
                        setSkillDetail(`${sk.name} / ${sk.group}`);
                      }
                    }}
                  >
                    {sk.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        alt=""
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@2.17.0/icons/${sk.icon}.svg`}
                        onError={(e) => {
                          e.currentTarget.hidden = true;
                        }}
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img alt="" hidden />
                    )}
                    <span className="fallback">
                      {sk.name.replace(/[^A-Za-z]/g, '').slice(0, 2).toUpperCase()}
                    </span>
                    <span>{sk.name}</span>
                  </button>
                ))}
              </div>
              <div className="controls">
                <span>DRAG TO ROTATE · SELECT A LOGO</span>
                <div>
                  <button
                    aria-pressed={galaxyPaused}
                    className="control"
                    id="pause"
                    type="button"
                    onClick={toggleGalaxyPause}
                  >
                    {galaxyPaused ? 'Play' : 'Pause'}
                  </button>{' '}
                  <button className="control" id="reset" type="button" onClick={resetGalaxy}>
                    Reset view
                  </button>
                </div>
              </div>
              <div aria-live="polite" className="detail" id="detail">
                {skillDetail}
              </div>
            </div>
            <div>
              <div className="groups" id="groups">
                {SKILL_DATA.map((grp: SkillGroup, g) => (
                  <div className="category" key={grp.group}>
                    <button
                      type="button"
                      aria-pressed={skillFilter === g}
                      onClick={() => handleSelectSkillGroup(g)}
                    >
                      <span className="num">0{g + 1}</span>
                      <span>{grp.group}</span>
                      <span className="count">{String(grp.names.length).padStart(2, '0')}</span>
                    </button>
                    <div className="tags">
                      {grp.names.map((name) => (
                        <span key={name}>{name}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <button
                aria-pressed={skillFilter === -1}
                className="control all"
                id="all"
                type="button"
                onClick={() => handleSelectSkillGroup(-1)}
              >
                Show all technologies
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
