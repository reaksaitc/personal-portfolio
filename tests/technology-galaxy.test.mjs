import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Exercise the actual TypeScript modules without adding a runner dependency.
function loadSource(relative, globals = {}, cache = new Map()) {
  const filename = path.resolve(__dirname, '..', relative);
  if (cache.has(filename)) return cache.get(filename);
  const loadedModule = { exports: {} };
  cache.set(filename, loadedModule.exports);
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  const requireSource = specifier => {
    const target = specifier.startsWith('@/')
      ? `src/${specifier.slice(2)}.ts`
      : path.relative(path.resolve(__dirname, '..'), path.resolve(path.dirname(filename), `${specifier}.ts`));
    return loadSource(target, globals, cache);
  };
  vm.runInNewContext(code, { module: loadedModule, exports: loadedModule.exports, require: requireSource, ...globals }, { filename });
  return loadedModule.exports;
}

test('inventory has the approved 20 names, aligned icons, and balanced category group structure', () => {
  const { SKILL_DATA, GALAXY_TECHNOLOGIES } = loadSource('src/data/technologies.ts');
  assert.deepEqual(Array.from(SKILL_DATA, group => group.technologies.length), [4, 4, 4, 3, 3, 2]);
  assert.deepEqual(Array.from(GALAXY_TECHNOLOGIES, skill => skill.name), [
    'Python', 'R', 'NumPy', 'pandas', 'TensorFlow', 'Keras', 'OpenCV', 'scikit-learn',
    'Power BI', 'Microsoft Excel', 'MySQL', 'PostgreSQL', 'PySpark', 'NestJS', 'Streamlit',
    'Docker', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook',
  ]);
  for (const skill of GALAXY_TECHNOLOGIES) {
    assert.equal(skill.group, SKILL_DATA[skill.category].group);
    if (skill.icon.startsWith('/')) assert.ok(fs.existsSync(path.resolve(__dirname, '../public', skill.icon.slice(1))));
  }
});

function harness(reduced = false) {
  let now = 0, id = 0, drawCount = 0;
  const pending = new Map(), observers = [], operations = [];
  const eventTarget = () => {
    const listeners = new Map();
    return {
      listeners,
      addEventListener: (type, callback) => listeners.set(type, callback),
      removeEventListener: (type, callback) => { if (listeners.get(type) === callback) listeners.delete(type); },
    };
  };
  const document = { ...eventTarget(), hidden: false, activeElement: null, documentElement: { dataset: { theme: 'light' } } };
  const window = {
    ...eventTarget(), devicePixelRatio: 3,
    matchMedia: () => ({ matches: reduced }),
    requestAnimationFrame: callback => { pending.set(++id, callback); return id; },
    cancelAnimationFrame: frame => pending.delete(frame),
  };
  const observer = kind => class {
    constructor(callback) { this.callback = callback; this.kind = kind; this.disconnected = false; observers.push(this); }
    observe() {}
    disconnect() { this.disconnected = true; }
  };
  const ctx = new Proxy({}, {
    get: (_, property) => (...args) => {
      if (property === 'clearRect') { drawCount++; operations.length = 0; }
      operations.push([property, ...args]);
    },
    set: (target, property, value) => { operations.push([property, value]); target[property] = value; return true; },
  });
  const canvas = { getContext: () => ctx, width: 0, height: 0 };
  const planets = Array.from({ length: 20 }, () => ({ style: {} }));
  const captures = new Set();
  const stage = {
    ...eventTarget(), clientWidth: 640, clientHeight: 540,
    classList: { add() {}, remove() {} },
    setPointerCapture: pointer => captures.add(pointer),
    hasPointerCapture: pointer => captures.has(pointer),
    releasePointerCapture: pointer => captures.delete(pointer),
  };
  const { createGalaxy } = loadSource('src/lib/galaxy/createGalaxy.ts', {
    window, document, performance: { now: () => now },
    ResizeObserver: observer('resize'), IntersectionObserver: observer('intersection'), MutationObserver: observer('theme'),
  });
  const engine = createGalaxy(stage, canvas, planets);
  const frame = (milliseconds = 16.67) => {
    now += milliseconds;
    const callbacks = [...pending.values()]; pending.clear();
    for (const callback of callbacks) callback(now);
  };
  const visible = value => observers.find(o => o.kind === 'intersection').callback([{ isIntersecting: value }]);
  return { engine, pending, frame, visible, canvas, stage, window, document, planets, observers,
    get drawCount() { return drawCount; }, get picture() { return JSON.stringify(operations); } };
}

test('all 20 technologies keep orbiting around an open center', () => {
  const h = harness(); h.visible(true); h.frame();
  const before = h.planets.map(planet => planet.style.transform);
  for (let i = 0; i < 30; i++) h.frame();
  assert.equal(h.planets.length, 20);
  h.planets.forEach((planet, index) => {
    assert.notEqual(planet.style.transform, before[index]);
    assert.ok(!/NaN|Infinity/.test(planet.style.transform));
  });
  assert.equal(h.pending.size, 1);
  h.engine.destroy();
});

test('orbit rendering preserves 360 depth-split segments with only six batched strokes', () => {
  const h = harness(true); h.visible(true); h.frame();
  const operations = JSON.parse(h.picture);
  assert.equal(operations.filter(([name]) => name === 'lineTo').length, 360);
  assert.equal(operations.filter(([name]) => name === 'stroke').length, 6);
  assert.equal(operations.filter(([name]) => name === 'arc').length, 9);
  h.engine.destroy();
});

test('high-refresh displays cap drawing near 60 FPS and retain one orbital loop', () => {
  const h = harness(); h.visible(true); h.frame();
  for(let i = 0; i < 240; i++) h.frame(1000 / 240);
  assert.ok(h.drawCount >= 59 && h.drawCount <= 62, `${h.drawCount} redraws`);
  assert.equal(h.pending.size, 1, 'only the existing outer RAF loop remains');
  h.engine.destroy();
});

test('pausing freezes adaptive logo offsets as well as clocks and resume restores movement', () => {
  const h = harness(); h.visible(true);
  for (let i = 0; i < 12; i++) h.frame();
  const before = h.planets.map(planet => planet.style.transform);
  h.engine.update({ filter: -1, selected: null, playing: false }); h.frame();
  assert.deepEqual(h.planets.map(planet => planet.style.transform), before);
  h.frame(1000); assert.equal(h.pending.size, 0);
  h.engine.update({ filter: -1, selected: null, playing: true }); h.frame(); h.frame();
  assert.notDeepEqual(h.planets.map(planet => planet.style.transform), before);
  h.engine.destroy();
});

test('reduced motion starts static; explicit playback works; pause freezes both layers and goes idle', () => {
  const h = harness(true);
  assert.equal(h.pending.size, 0);
  h.visible(true); h.frame();
  assert.equal(h.pending.size, 0);
  const staticPicture = h.picture;
  h.frame(); assert.equal(h.picture, staticPicture);
  h.engine.update({ filter: -1, selected: null, playing: true });
  h.frame(); h.frame();
  assert.equal(h.pending.size, 1);
  assert.notEqual(h.picture, staticPicture);
  const movingPicture = h.picture;
  h.engine.update({ filter: -1, selected: null, playing: false });
  h.frame(); assert.equal(h.pending.size, 0);
  assert.equal(h.picture, movingPicture);
  h.frame(); assert.equal(h.picture, movingPicture);
  assert.equal(h.canvas.width, 1280, 'DPR capped at 2');
  h.engine.destroy();
});

test('off-screen and hidden documents suspend work and resume without a time jump', () => {
  const h = harness(); h.visible(true); h.frame(); h.frame();
  const before = h.picture;
  h.visible(false); assert.equal(h.pending.size, 0);
  const drawCount = h.drawCount;
  h.frame(); h.frame(); assert.equal(h.picture, before);
  assert.equal(h.drawCount, drawCount);
  h.engine.update({ filter: -1, selected: 3, playing: true });
  assert.equal(h.pending.size, 0);
  h.visible(true); h.frame(); assert.equal(h.pending.size, 1);
  h.document.hidden = true; h.document.listeners.get('visibilitychange')();
  assert.equal(h.pending.size, 0);
  h.document.hidden = false; h.document.listeners.get('visibilitychange')();
  assert.equal(h.pending.size, 1); h.engine.destroy();
});

test('selection, hover, theme, resize, and reset each redraw once while paused', () => {
  const h = harness(true); h.visible(true); h.frame();
  const redrawOnce = action => {
    const before = h.drawCount; action(); assert.equal(h.pending.size, 1);
    h.frame(); assert.equal(h.drawCount, before + 1); assert.equal(h.pending.size, 0);
  };
  redrawOnce(() => h.engine.update({ filter: 4, selected: 13, playing: false }));
  assert.ok(h.planets[13].style.transform && h.planets[14].style.transform);
  redrawOnce(() => { h.engine.hover(14); h.engine.hover(13); });
  redrawOnce(() => { h.document.documentElement.dataset.theme = 'dark'; h.observers.find(o => o.kind === 'theme').callback(); });
  assert.match(h.picture, /179,167,255/);
  redrawOnce(() => { h.stage.clientWidth = 360; h.observers.find(o => o.kind === 'resize').callback(); });
  assert.equal(h.canvas.width, 720);
  redrawOnce(() => h.engine.reset()); h.engine.destroy();
});

test('paused dragging and keyboard rotation work without starting an automatic loop; cleanup removes all work', () => {
  const h = harness(true); h.visible(true); h.frame();
  const before = h.planets[0].style.transform;
  const initialPicture = h.picture;
  h.stage.listeners.get('pointerdown')({ pointerType: 'mouse', button: 0, pointerId: 1, clientX: 10, clientY: 10 });
  h.window.listeners.get('pointermove')({ pointerId: 1, clientX: 70, clientY: 20 });
  h.frame();
  assert.notEqual(h.planets[0].style.transform, before);
  h.window.listeners.get('pointerup')();
  assert.equal(h.engine.canSelect(), false, 'a drag must not accidentally select a technology');
  h.frame(); assert.equal(h.pending.size, 0);
  let prevented = false;
  h.stage.listeners.get('keydown')({ target: h.stage, key: 'ArrowRight', preventDefault() { prevented = true; } });
  h.frame(); assert.ok(prevented); assert.equal(h.pending.size, 0);
  h.engine.reset(); h.frame();
  assert.equal(h.picture, initialPicture, 'reset restores the original orbital view');
  assert.equal(h.planets[0].style.transform, before);
  h.engine.destroy();
  assert.equal(h.pending.size, 0);
  assert.equal(h.stage.listeners.size, 0); assert.equal(h.window.listeners.size, 0); assert.equal(h.document.listeners.size, 0);
  assert.ok(h.observers.every(observer => observer.disconnected));
});

test('touch distinguishes vertical scrolling from horizontal rotation and cleans up cancellation', () => {
  const h = harness(true); h.visible(true); h.frame();
  const before = h.planets[0].style.transform;
  const start = h.stage.listeners.get('touchstart'), move = h.stage.listeners.get('touchmove');
  let prevented = false;
  start({ touches: [{ clientX: 20, clientY: 20 }] });
  move({ touches: [{ clientX: 22, clientY: 60 }], cancelable: true, preventDefault() { prevented = true; } });
  assert.equal(prevented, false, 'vertical gestures remain page scrolling');
  assert.equal(h.pending.size, 0);
  h.stage.listeners.get('touchend')(); h.frame();
  start({ touches: [{ clientX: 20, clientY: 20 }] });
  move({ touches: [{ clientX: 60, clientY: 22 }], cancelable: true, preventDefault() { prevented = true; } });
  h.frame();
  assert.ok(prevented); assert.notEqual(h.planets[0].style.transform, before);
  h.stage.listeners.get('touchcancel')(); h.frame();
  assert.equal(h.pending.size, 0); h.engine.destroy();
});

test('projection stays finite at desktop and mobile dimensions and orders front/back depth', () => {
  const { project, ORBITS, orbitPoint } = loadSource('src/lib/galaxy/projection.ts');
  for (const [width, height] of [[640, 620], [360, 350], [276, 350]]) {
    for (const yaw of [-1, 0.34, 2]) {
      for (const point of [[0, 0, 0], [0.3, 0.4, 0.2], [-0.3, -0.4, -0.2]]) {
        const p = project(point, width, height, yaw, 0.26);
        assert.ok(Object.values(p).every(Number.isFinite));
        assert.ok(p.x > 0 && p.x < width && p.y > 0 && p.y < height);
      }
      for (const ring of ORBITS) for (let i = 0; i < 120; i++) {
        assert.ok(Object.values(project(orbitPoint(ring, i * Math.PI / 60), width, height, yaw, 0.26)).every(Number.isFinite));
      }
    }
    assert.ok(project([0, 0, 0.5], width, height, 0, 0).s > project([0, 0, -0.5], width, height, 0, 0).s);
  }
});

test('depth layers preserve rear and foreground ordering, including selected logos', () => {
  const { planetLayer } = loadSource('src/lib/galaxy/layout.ts');
  for (const z of [-2, -0.5, -0.00001]) assert.ok(planetLayer(z) < 350);
  for (const z of [0, 0.5, 2]) assert.ok(planetLayer(z) > 350);
  const h = harness(true); h.visible(true); h.frame();
  const before = h.planets.map(p => p.style.zIndex);
  h.engine.update({ filter: -1, selected: 2, playing: false }); h.frame();
  assert.deepEqual(h.planets.map(p => p.style.zIndex), before);
  h.engine.destroy();
});

test('outer orbital timing and projection remain unchanged at different frame rates', () => {
  const { INITIAL_VIEW, ORBITS, orbitPoint, project } = loadSource('src/lib/galaxy/projection.ts');
  for (const fps of [15, 30, 60]) {
    const h = harness(); h.visible(true); h.frame();
    for (let i = 0; i < fps * 30; i++) h.frame(1000 / fps);
    const clock = fps * 30 * Math.min(1 / fps, 0.04);
    const expected = project(orbitPoint(ORBITS[0], clock * 0.35), 640, 540, INITIAL_VIEW.yaw + clock * 0.072, INITIAL_VIEW.pitch);
    const bead = JSON.parse(h.picture).find(([name]) => name === 'arc');
    assert.ok(Math.abs(bead[1] - expected.x) < 1e-7);
    assert.ok(Math.abs(bead[2] - expected.y) < 1e-7);
    h.engine.destroy();
  }
});

test('label collisions prioritize active labels without allowing two active labels to overlap', () => {
  const { visibleLabels } = loadSource('src/lib/galaxy/layout.ts');
  const items = [
    { index: 0, x: 160, y: 100, scale: 1, depth: -1, active: true, name: 'TensorFlow' },
    { index: 1, x: 160, y: 100, scale: 1, depth: 1, active: true, name: 'Microsoft Excel' },
  ];
  const shown = visibleLabels(items, 320, 350);
  assert.ok(shown.has(1)); assert.equal(shown.has(0), false);
  assert.equal(visibleLabels([{ ...items[0], x: 2 }], 320, 350).size, 0);
  assert.equal(visibleLabels([{ ...items[0], y: 345 }], 320, 350).size, 0);
});
