import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from './harness.mjs';

const keys = (cfg = {}) => load(['keys.js'], cfg);

test('key events become "Ctrl+Alt+Shift+Win+Key" names', () => {
  const env = keys();
  const f = (e) => env.js(`pctube.keys.fromEvent(${JSON.stringify(e)})`);
  assert.equal(f({ key: 'a', code: 'KeyA', altKey: true }), 'Alt+A');
  assert.equal(f({ key: 'ArrowUp', code: 'ArrowUp', altKey: true }), 'Alt+Up');
  assert.equal(f({ key: ' ', code: 'Space', ctrlKey: true, altKey: true }), 'Ctrl+Alt+Space');
  assert.equal(f({ key: ',', code: 'Comma', ctrlKey: true }), 'Ctrl+,');
  assert.equal(f({ key: 'F5', code: 'F5' }), 'F5');
  assert.equal(f({ key: 'Alt', code: 'AltLeft', altKey: true }), null, 'a lone modifier is not a shortcut');
});

test('a registered action can be changed, turned off, and conflicts are found', () => {
  const env = keys();
  env.js(`pctube.keys.register('a', 'Acción A', 'Alt+A', function () {}); pctube.keys.register('b', 'Acción B', 'Alt+B', function () {});`);
  assert.equal(env.js(`pctube.keys.combo('a')`), 'Alt+A');
  assert.equal(env.js(`pctube.keys.owner('Alt+B', 'a').id`), 'b');
  assert.equal(env.js(`pctube.keys.owner('Alt+Z', 'a')`), null);
  env.js(`pctube.keys.set('a', 'Alt+X')`);
  assert.equal(env.js(`pctube.keys.combo('a')`), 'Alt+X');
  assert.deepEqual(env.data(`pctube.config.get('shortcuts')`), { a: 'Alt+X' });
  env.js(`pctube.keys.set('a', 'Alt+A')`);                       // back to the default: nothing stored
  assert.deepEqual(env.data(`pctube.config.get('shortcuts')`), {});
  env.js(`pctube.keys.set('b', '')`);                            // turned off
  assert.equal(env.js(`pctube.keys.combo('b')`), '');
  env.js(`pctube.keys.resetAll()`);
  assert.equal(env.js(`pctube.keys.combo('b')`), 'Alt+B');
});
