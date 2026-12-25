import { GALAXY_TECHNOLOGIES } from '@/data/technologies';
import { INITIAL_VIEW, ORBITS, ORBIT_SPEEDS, orbitPoint, project } from './projection';
import { planetLayer, visibleLabels, spacePlanets, type LabelPlacement } from './layout';

export type GalaxyOptions = { filter: number; selected: number | null; playing: boolean };

/** Imperative drawing controller: React only supplies user choices, never frame state. */
export function createGalaxy(stage: HTMLDivElement, canvas: HTMLCanvasElement, planets: (HTMLButtonElement | null)[], foregroundCanvas?: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const foreground = foregroundCanvas?.getContext('2d');
  let options: GalaxyOptions = { filter: -1, selected: null, playing: !window.matchMedia('(prefers-reduced-motion: reduce)').matches };
  let width = 0, height = 0, raf = 0, last = 0, nextFrame = 0, clock = 0;
  let yaw = INITIAL_VIEW.yaw, pitch = INITIAL_VIEW.pitch, vx = 0, vy = 0;
  let visible = false, disposed = false, dragging = false, hover: number | null = null;
  let suppressClickUntil = 0;
  let pointer: { x: number; y: number; id: number } | null = null;
  let touch: { x: number; y: number; startX: number; startY: number; scrolling: boolean } | null = null;
  let light = document.documentElement.dataset.theme !== 'dark';
  let indices = GALAXY_TECHNOLOGIES.map((_, index) => index);
  const positions = new Map<number, { x: number; y: number }>();
  let layoutDirty = true;
  const orbitSamples = ORBITS.map(ring => Array.from({ length: 120 }, (_, i) => orbitPoint(ring, i * Math.PI / 60)));
  const canRender = () => !disposed && visible && !document.hidden && width > 0 && height > 0;
  const stop = () => { window.cancelAnimationFrame(raf); raf = 0; last = 0; nextFrame = 0; };
  const invalidate = () => { if (canRender() && !raf) raf = window.requestAnimationFrame(draw); };
  const projectView = (point: Parameters<typeof project>[0]) => project(point, width, height, yaw, pitch);
  const orbit = (ring: number, angle: number) => projectView(orbitPoint(ORBITS[ring], angle));

  function draw(ms: number) {
    raf = 0;
    if (!canRender()) { last = 0; return; }
    // High-refresh displays do not need 120-240 canvas/DOM redraws per
    // second for these slow orbits. Keep the single RAF scheduler and clocks.
    const interval = 1000 / 60;
    if (options.playing && !dragging && last && ms < nextFrame - 0.1) { invalidate(); return; }
    nextFrame = ms + interval - (last && nextFrame ? Math.max(0, ms - nextFrame) % interval : 0);
    const gap = last ? Math.max(0, (ms - last) / 1000) : 0;
    const dt = Math.min(gap, 0.04);
    last = ms;
    if (options.playing && !dragging) {
      clock += dt;
      yaw += (0.072 + vx * 60) * dt;
      pitch = Math.max(-1.1, Math.min(1.1, pitch + vy * 60 * dt));
      vx *= Math.pow(0.91, dt * 60); vy *= Math.pow(0.91, dt * 60);
    }
    ctx!.clearRect(0, 0, width, height);
    foreground?.clearRect(0, 0, width, height);
    const primary = light ? '89,69,209' : '179,167,255';
    // The original three orbital paths and their perspective/depth treatment are retained.
    ORBITS.forEach((_, ring) => {
      const points = orbitSamples[ring].map(projectView);
      // Same segments/depth split, six batched strokes instead of 360 strokes.
      for (const front of [false, true]) {
        const layer = front && foreground ? foreground : ctx!;
        layer.beginPath();
        points.forEach((a, i) => {
          if ((a.z > 0) !== front) return;
          const b = points[(i + 1) % points.length];
          layer.moveTo(a.x, a.y); layer.lineTo(b.x, b.y);
        });
        layer.strokeStyle = `rgba(${primary},${front ? 0.32 : 0.10})`;
        layer.lineWidth = front ? 1 : 0.7; layer.stroke();
      }
      for (let k = 0; k < 3; k++) {
        const p = orbit(ring, clock * 0.35 * (ring + 1) + k * 2.094 + ring);
        const layer = p.z > 0 && foreground ? foreground : ctx!;
        layer.beginPath(); layer.arc(p.x, p.y, Math.max(1.2, 2 * p.s), 0, Math.PI * 2);
        layer.fillStyle = `rgba(${primary},${p.z > 0 ? 0.8 : 0.3})`; layer.fill();
      }
    });
    const labels: LabelPlacement[] = [];
    const focused = document.activeElement;
    indices.forEach((skillIndex, i) => {
      const element = planets[skillIndex];
      if (!element) return;
      const ring = options.filter === -1 ? i % ORBITS.length : 1;
      const indexOnRing = options.filter === -1 ? Math.floor(i / ORBITS.length) : i;
      const totalOnRing = options.filter === -1 ? Math.ceil((indices.length - ring) / ORBITS.length) : indices.length;
      const p = orbit(ring, indexOnRing / totalOnRing * Math.PI * 2 + ring * 0.95 + clock * ORBIT_SPEEDS[ring]);
      const active = hover === skillIndex || options.selected === skillIndex || focused === element;
      const scale = Math.max(0.68, Math.min(1.18, p.s)) * (active ? 1.2 : 1);
      labels.push({ index: skillIndex, x: p.x, y: p.y, scale, depth: p.z, active, name: GALAXY_TECHNOLOGIES[skillIndex].name });
    });
    const placed = spacePlanets(labels, width, height);
    const blend = options.playing && !dragging && gap > 0 ? 1 - Math.exp(-gap / 0.08) : !options.playing && !layoutDirty ? 0 : 1;
    placed.forEach((label, i) => {
      const previous = positions.get(label.index);
      const amount = previous ? blend : 1;
      const dx = (previous?.x ?? 0) + (label.x - labels[i].x - (previous?.x ?? 0)) * amount;
      const dy = (previous?.y ?? 0) + (label.y - labels[i].y - (previous?.y ?? 0)) * amount;
      positions.set(label.index, { x: dx, y: dy });
      label.x = labels[i].x + dx; label.y = labels[i].y + dy;
      const element = planets[label.index]!;
      element.style.transform = `translate(${label.x}px,${label.y}px) translate(-50%,-50%) scale(${label.scale})`;
      const opacity = String(label.active ? 1 : label.depth < -0.35 ? 0.5 : 0.96), layer = String(planetLayer(label.depth));
      if (element.style.opacity !== opacity) element.style.opacity = opacity;
      if (element.style.zIndex !== layer) element.style.zIndex = layer;
    });
    const shown = visibleLabels(placed, width, height);
    placed.forEach(label => planets[label.index]?.classList?.toggle('label-occluded', !shown.has(label.index)));
    layoutDirty = false;
    if (options.playing && !dragging) invalidate();
    else last = 0;
  }

  const resize = () => {
    width = stage.clientWidth; height = stage.clientHeight;
    positions.clear(); layoutDirty = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
    if (foregroundCanvas && foreground) {
      foregroundCanvas.width = canvas.width; foregroundCanvas.height = canvas.height;
      foreground.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); invalidate();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(stage); resize();
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) { last = 0; invalidate(); } else stop();
  });
  intersectionObserver.observe(stage);
  const themeObserver = new MutationObserver(() => {
    light = document.documentElement.dataset.theme !== 'dark'; invalidate();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  const onVisibility = () => { if (document.hidden) stop(); else { last = 0; invalidate(); } };
  document.addEventListener('visibilitychange', onVisibility);

  const dragBy = (dx: number, dy: number) => {
    layoutDirty = true;
    yaw += dx * 0.009;
    pitch = Math.max(-1.1, Math.min(1.1, pitch + dy * 0.009));
    vx = Math.max(-0.045, Math.min(0.045, dx * 0.0018));
    vy = Math.max(-0.035, Math.min(0.035, dy * 0.0018));
    invalidate();
  };
  const onPointerDown = (event: PointerEvent) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    pointer = { x: event.clientX, y: event.clientY, id: event.pointerId };
    vx = 0; vy = 0;
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!pointer || pointer.id !== event.pointerId) return;
    const dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
    if (!dragging && Math.hypot(dx, dy) < 4) return;
    if (!dragging) {
      dragging = true; stage.classList.add('dragging');
      stage.setPointerCapture(event.pointerId);
    }
    dragBy(dx, dy); pointer.x = event.clientX; pointer.y = event.clientY;
  };
  const endDrag = () => {
    if (!pointer && !touch && !dragging) return;
    if (dragging) suppressClickUntil = performance.now() + 250;
    if (pointer && stage.hasPointerCapture(pointer.id)) stage.releasePointerCapture(pointer.id);
    pointer = null; touch = null; dragging = false;
    stage.classList.remove('dragging');
    if (!options.playing) { vx = 0; vy = 0; }
    last = 0; invalidate();
  };
  const onTouchStart = (event: TouchEvent) => {
    if (event.touches.length !== 1) { endDrag(); return; }
    const point = event.touches[0];
    touch = { x: point.clientX, y: point.clientY, startX: point.clientX, startY: point.clientY, scrolling: false };
    vx = 0; vy = 0;
  };
  const onTouchMove = (event: TouchEvent) => {
    if (!touch || touch.scrolling || event.touches.length !== 1) return;
    const point = event.touches[0];
    const totalX = point.clientX - touch.startX, totalY = point.clientY - touch.startY;
    if (!dragging) {
      if (Math.hypot(totalX, totalY) < 6) return;
      if (Math.abs(totalY) > Math.abs(totalX)) { touch.scrolling = true; return; }
      dragging = true; stage.classList.add('dragging');
    }
    if (event.cancelable) event.preventDefault();
    dragBy(point.clientX - touch.x, point.clientY - touch.y);
    touch.x = point.clientX; touch.y = point.clientY;
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.target !== stage) return;
    const delta: Record<string, [number, number]> = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] };
    if (!delta[event.key]) return;
    event.preventDefault(); dragBy(...delta[event.key]); vx = 0; vy = 0;
  };
  stage.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('blur', endDrag);
  stage.addEventListener('lostpointercapture', endDrag);
  stage.addEventListener('touchstart', onTouchStart, { passive: true });
  stage.addEventListener('touchmove', onTouchMove, { passive: false });
  stage.addEventListener('touchend', endDrag);
  stage.addEventListener('touchcancel', endDrag);
  stage.addEventListener('keydown', onKeyDown);

  return {
    update(next: GalaxyOptions) {
      if (!next.playing) { vx = 0; vy = 0; }
      if (next.filter !== options.filter || next.selected !== options.selected) layoutDirty = true;
      if (next.filter !== options.filter) {
        indices = GALAXY_TECHNOLOGIES.flatMap((skill, i) => next.filter === -1 || skill.category === next.filter ? [i] : []);
        positions.clear();
      }
      options = next; last = 0; invalidate();
    },
    hover(index: number | null) { hover = index; layoutDirty = true; invalidate(); },
    canSelect() { return performance.now() >= suppressClickUntil; },
    reset() { yaw = INITIAL_VIEW.yaw; pitch = INITIAL_VIEW.pitch; vx = 0; vy = 0; clock = 0; positions.clear(); layoutDirty = true; last = 0; invalidate(); },
    destroy() {
      disposed = true; stop();
      if (pointer && stage.hasPointerCapture(pointer.id)) stage.releasePointerCapture(pointer.id);
      stage.classList.remove('dragging');
      resizeObserver.disconnect(); intersectionObserver.disconnect(); themeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      stage.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      window.removeEventListener('blur', endDrag);
      stage.removeEventListener('lostpointercapture', endDrag);
      stage.removeEventListener('touchstart', onTouchStart);
      stage.removeEventListener('touchmove', onTouchMove);
      stage.removeEventListener('touchend', endDrag);
      stage.removeEventListener('touchcancel', endDrag);
      stage.removeEventListener('keydown', onKeyDown);
    },
  };
}
