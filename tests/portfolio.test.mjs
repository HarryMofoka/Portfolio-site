import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('projects.ts contains real URLs and no placeholder "#" links', () => {
  const src = fs.readFileSync(path.join(root, 'src/data/projects.ts'), 'utf8');
  assert.ok(!src.includes("projectUrl: '#'"), 'projects.ts must not use placeholder "#" URLs');
  assert.ok(src.includes('https://github.com/HarryMofoka/'), 'projects.ts should link to real repositories');
});

test('legacy single-page section files are removed', () => {
  assert.ok(!fs.existsSync(path.join(root, 'src/components/layout/Hero.tsx')), 'unused Hero.tsx should be removed');
  assert.ok(!fs.existsSync(path.join(root, 'src/components/sections')), 'unused sections/ directory should be removed');
});

test('ThreeBackground, Terminal, SiteWipe, and mobile drawer bugs are fixed', () => {
  const three = fs.readFileSync(path.join(root, 'src/components/three/ThreeBackground.tsx'), 'utf8');
  assert.ok(three.includes('baseY'), 'ThreeBackground should anchor spark Y oscillation around baseY');
  assert.ok(three.includes('prefers-reduced-motion'), 'ThreeBackground should respect prefers-reduced-motion');

  const terminal = fs.readFileSync(path.join(root, 'src/components/ui/Terminal.tsx'), 'utf8');
  assert.ok(!terminal.includes('autoFocus'), 'Terminal must not hijack page scroll with autoFocus');
  assert.ok(terminal.includes('aria-label="Terminal command input"'), 'Terminal input needs aria-label');

  const wipe = fs.readFileSync(path.join(root, 'src/components/ui/SiteWipe.tsx'), 'utf8');
  assert.ok(wipe.includes('Restore System'), 'SiteWipe must provide a restore action');

  const themesCss = fs.readFileSync(path.join(root, 'src/styles/themes.css'), 'utf8');
  assert.ok(themesCss.includes('.mobile-nav-drawer'), 'themes.css must style mobile drawer across dark themes');
});

test('Geist fonts, SEO metadata, SPA rewrite, and strict TS config are present', () => {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  assert.ok(html.includes('family=Geist'), 'index.html should load Geist and Geist Mono');
  assert.ok(html.includes('property="og:title"'), 'index.html should include Open Graph metadata');
  assert.ok(html.includes('rel="canonical"'), 'index.html should include canonical link');
  assert.ok(fs.existsSync(path.join(root, 'vercel.json')), 'vercel.json should exist');
  assert.ok(fs.existsSync(path.join(root, 'public/robots.txt')), 'robots.txt should exist');
  assert.ok(fs.existsSync(path.join(root, 'public/sitemap.xml')), 'sitemap.xml should exist');

  const tsconfig = JSON.parse(fs.readFileSync(path.join(root, 'tsconfig.json'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, ''));
  assert.equal(tsconfig.compilerOptions.noUnusedLocals, true);
  assert.equal(tsconfig.compilerOptions.noUnusedParameters, true);
});
