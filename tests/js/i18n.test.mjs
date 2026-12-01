import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from './harness.mjs';

const en = () => load(['i18n.js'], { uiLanguage: 'en' });

test('Spanish is left as it is', () => {
  const env = load(['i18n.js'], { uiLanguage: 'es' });
  assert.equal(env.js(`pctube.i18n.t('Pausar todo')`), 'Pausar todo');
  assert.equal(env.js('pctube.i18n.lang()'), 'es');
});

test('"automatic" follows the language of the system', () => {
  assert.equal(load(['i18n.js'], { uiLanguage: 'auto' }, { language: 'es-MX' }).js('pctube.i18n.lang()'), 'es');
  assert.equal(load(['i18n.js'], { uiLanguage: 'auto' }, { language: 'en-US' }).js('pctube.i18n.lang()'), 'en');
  assert.equal(load(['i18n.js'], { uiLanguage: 'auto' }, { language: 'de-DE' }).js('pctube.i18n.lang()'), 'en');
});

test('known texts, texts with numbers and "a · b" lines are translated; the rest is kept', () => {
  const env = en();
  const t = (s) => env.js(`pctube.i18n.t(${JSON.stringify(s)})`);
  assert.equal(t('Pausar todo'), 'Pause all');
  assert.equal(t('  Cerrar '), '  Close ');                      // spaces around are kept
  assert.equal(t('Descargas (3)'), 'Downloads (3)');
  assert.equal(t('1 descarga'), '1 download');
  assert.equal(t('3 descargas'), '3 downloads');
  assert.equal(t('Descargando vídeo · 45% · 200 KB/s · faltan 1:25'), 'Downloading video · 45% · 200 KB/s · 1:25 left');
  assert.equal(t('2 en curso · 1 en cola · 3 MB/s'), '2 in progress · 1 queued · 3 MB/s');
  assert.equal(t('Un texto que no existe'), 'Un texto que no existe');
  assert.equal(t(''), '');
});

test('translating twice changes nothing more (so a watcher cannot loop)', () => {
  const env = en();
  const keys = env.data('Object.keys(pctube.i18n.EN)');
  assert.ok(keys.length > 300, String(keys.length));
  const bad = keys.filter((k) => {
    const once = env.js(`pctube.i18n.t(${JSON.stringify(k)})`);
    return env.js(`pctube.i18n.t(${JSON.stringify(once)})`) !== once;
  });
  assert.deepEqual(bad, []);
});

test('the dictionary has no empty or untrimmed entries', () => {
  const d = en().data('pctube.i18n.EN');
  for (const [k, v] of Object.entries(d)) {
    assert.equal(k, k.trim(), JSON.stringify(k));
    assert.ok(typeof v === 'string' && v.trim().length > 0, k);
  }
});

test('the section names of the settings panel are all translated', () => {
  const d = en().data('pctube.i18n.EN');
  for (const k of ['Bloqueo de anuncios', 'Descargas', 'Atajos', 'General', 'Apariencia', 'Diagnóstico', 'Acerca de', 'Reproducción']) assert.ok(d[k], k);
});

test('changing the language in the settings reloads the page', () => {
  const env = load(['i18n.js'], { uiLanguage: 'es' });
  env.ctx.pctube.config.set('uiLanguage', 'en');
  assert.equal(env.ctx.__reloaded, true);
});
