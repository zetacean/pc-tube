import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { ROOT } from './harness.mjs';

const scriptsDir = path.join(ROOT, 'scripts');
const files = fs.readdirSync(scriptsDir).filter((f) => f.endsWith('.js'));

test('every page script is valid JavaScript', () => {
  for (const f of files) {
    assert.doesNotThrow(() => new vm.Script(fs.readFileSync(path.join(scriptsDir, f), 'utf8'), { filename: f }), f);
  }
});

test('every script in scripts/ is included by the app, and every include exists', () => {
  const main = fs.readFileSync(path.join(ROOT, 'src', 'main.rs'), 'utf8');
  const dm = fs.readFileSync(path.join(ROOT, 'src', 'bin', 'pctube_dm', 'main.rs'), 'utf8');
  const included = [...(main + dm).matchAll(/include_str!\("\.\.\/(?:\.\.\/\.\.\/)?scripts\/([\w.-]+\.js)"\)/g)].map((m) => m[1]);
  for (const f of files) assert.ok(included.includes(f), `${f} is not included in the app`);
  for (const f of included) assert.ok(files.includes(f), `${f} is included but missing`);
});

test("the download manager's page script is valid JavaScript", () => {
  const html = fs.readFileSync(path.join(ROOT, 'assets', 'dm', 'index.html'), 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  assert.ok(scripts.length >= 2);
  for (const s of scripts) assert.doesNotThrow(() => new vm.Script(s));
});

test('every setting the scripts read has a default (so the panel and the page agree)', () => {
  const cfg = fs.readFileSync(path.join(ROOT, 'src', 'config.rs'), 'utf8');
  const missing = new Set();
  for (const f of files) {
    const src = fs.readFileSync(path.join(scriptsDir, f), 'utf8');
    for (const m of src.matchAll(/\bC\.get\('([A-Za-z]+)'\)/g)) {
      if (!cfg.includes(`"${m[1]}"`)) missing.add(`${f}: ${m[1]}`);
    }
  }
  assert.deepEqual([...missing], []);
});
