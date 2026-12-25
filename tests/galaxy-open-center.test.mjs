import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

test('homepage dependency graph cannot load Three.js or either neural renderer', () => {
  const visited = new Set();
  function visit(file) {
    file = path.resolve(file);
    if (visited.has(file)) return;
    visited.add(file);
    const source = ts.createSourceFile(file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
    function walk(node) {
      const specifier = ts.isImportDeclaration(node) || ts.isExportDeclaration(node) ? node.moduleSpecifier
        : ts.isCallExpression(node) && node.expression.kind === ts.SyntaxKind.ImportKeyword ? node.arguments[0] : null;
      if (specifier && ts.isStringLiteral(specifier)) {
        const name = specifier.text;
        assert.ok(!/^three(?:\/|$)/.test(name) && !/neural-core|galaxy\/neuralCore/.test(name), `${file} imports ${name}`);
        if (name.startsWith('@/') || name.startsWith('.')) {
          const base = name.startsWith('@/') ? path.resolve('src', name.slice(2)) : path.resolve(path.dirname(file), name);
          const target = ['', '.ts', '.tsx', '/index.ts', '/index.tsx'].map(ext => base + ext)
            .find(candidate => /\.tsx?$/.test(candidate) && fs.existsSync(candidate));
          if (target) visit(target);
        }
      }
      ts.forEachChild(node, walk);
    }
    walk(source);
  }
  visit('src/app/page.tsx'); visit('src/app/layout.tsx');
  assert.ok(visited.has(path.resolve('src/components/sections/Skills.tsx')));
  assert.ok(visited.has(path.resolve('src/lib/galaxy/createGalaxy.ts')));
});

test('homepage has only the orbit canvases and no fixed centerpiece or loading fallback', () => {
  const skills = fs.readFileSync('src/components/sections/Skills.tsx', 'utf8');
  assert.equal((skills.match(/<canvas\b/g) ?? []).length, 2);
  assert.doesNotMatch(skills, /coreRef|galaxy-core|Loading 3D|human-AI|neural brain/i);
  assert.match(skills, /GALAXY_TECHNOLOGIES\.map/);
  const engine = fs.readFileSync('src/lib/galaxy/createGalaxy.ts', 'utf8');
  assert.doesNotMatch(engine, /coreClock|coreDrag|GalaxyCore|WebGL|getContext\(['"]webgl/);
});
