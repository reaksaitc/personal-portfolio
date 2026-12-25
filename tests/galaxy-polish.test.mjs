import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

function load(file) {
  const loaded = { exports: {} };
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText, { module: loaded, exports: loaded.exports });
  return loaded.exports;
}
const { spacePlanets } = load('src/lib/galaxy/layout.ts');
const { ORBITS, ORBIT_SPEEDS, orbitPoint, project } = load('src/lib/galaxy/projection.ts');

test('adaptive spacing reduces projected icon overlap without changing identity, depth or scale', () => {
  let originalOverlap = 0, adjustedOverlap = 0;
  for (const [width, height] of [[340, 350], [700, 546], [640, 620]]) {
    const icon = width < 420 ? 24 : 36;
    const overlap = items => {
      let value = 0;
      for(let a = 0; a < items.length; a++) for(let b = a + 1; b < items.length; b++) {
        value += Math.max(0, icon * (items[a].scale + items[b].scale) / 2 + 6 - Math.hypot(items[a].x - items[b].x, items[a].y - items[b].y));
      }
      return value;
    };
    for(let tick = 0; tick < 120; tick++) {
      const clock = tick * 0.5;
      const items = Array.from({ length: 20 }, (_, index) => {
        const ring = index % 3, total = Math.ceil((20 - ring) / 3);
        const p = project(orbitPoint(ORBITS[ring], Math.floor(index / 3) / total * Math.PI * 2 + ring * 0.95 + clock * ORBIT_SPEEDS[ring]), width, height, 0.34 + clock * 0.072, 0.26);
        return { index, x: p.x, y: p.y, depth: p.z, scale: Math.max(0.68, Math.min(1.18, p.s)), active: false, name: `Technology ${index}` };
      });
      const original = JSON.stringify(items), placed = spacePlanets(items, width, height);
      assert.equal(JSON.stringify(items), original, 'projection inputs are not mutated');
      assert.equal(placed.length, 20);
      placed.forEach((item, index) => {
        assert.equal(item.index, items[index].index); assert.equal(item.depth, items[index].depth); assert.equal(item.scale, items[index].scale);
        assert.ok(Number.isFinite(item.x) && Number.isFinite(item.y));
        assert.ok(item.x > 0 && item.x < width && item.y > 0 && item.y < height);
        const margin = icon * item.scale / 2 + 8;
        if(items[index].x >= margin && items[index].x <= width - margin && items[index].y >= margin && items[index].y <= height - margin - 22) {
          assert.ok(Math.hypot(item.x - items[index].x, item.y - items[index].y) <= Math.min(48, width * 0.1) + 1e-8);
        }
      });
      originalOverlap += overlap(items); adjustedOverlap += overlap(placed);
    }
  }
  assert.ok(adjustedOverlap < originalOverlap * 0.5, `${adjustedOverlap} / ${originalOverlap}`);
});

test('coincident points separate deterministically without a reserved centerpiece region', () => {
  const cy = 310;
  const items = [0, 1, 2].map(index => ({ index, x: 320, y: cy, scale: 1, depth: index - 1, active: index === 1, name: 'Python' }));
  const first = spacePlanets(items, 640, 620), second = spacePlanets(items, 640, 620);
  assert.deepEqual(first, second);
  assert.ok(first.every(item => Number.isFinite(item.x) && Number.isFinite(item.y)));
  assert.ok(Math.hypot(first[0].x - first[1].x, first[0].y - first[1].y) > 25);
  const lone = spacePlanets([items[0]], 640, 620);
  assert.equal(lone[0].x, 320); assert.equal(lone[0].y, cy);
});

test('all 20 technologies have image assets and theme-sensitive marks use local transparent SVGs', () => {
  const { GALAXY_TECHNOLOGIES } = load('src/data/technologies.ts');
  assert.equal(GALAXY_TECHNOLOGIES.length, 20);
  assert.ok(GALAXY_TECHNOLOGIES.every(item => item.icon));
  for(const name of ['pandas', 'GitHub']) {
    const item = GALAXY_TECHNOLOGIES.find(item => item.name === name);
    assert.ok(item.darkIcon);
    for(const url of [item.icon, item.darkIcon]) {
      const svg = fs.readFileSync(`public${url}`, 'utf8'); assert.match(svg, /<svg/);
      assert.doesNotMatch(svg, /<image\b|data:image|<script\b/);
    }
  }
  const excel = GALAXY_TECHNOLOGIES.find(item => item.name === 'Microsoft Excel');
  assert.equal(excel.icon, '/icons/technologies/excel.svg');
  assert.match(fs.readFileSync('public/icons/technologies/excel-LICENSE.txt', 'utf8'), /Attribution 4.0 International/);
});
