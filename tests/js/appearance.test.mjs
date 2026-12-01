import test from 'node:test';
import assert from 'node:assert/strict';
import { load, appearanceCss } from './harness.mjs';

const boot = (cfg) => load(['keys.js', 'appearance.js'], cfg);

test("with YouTube's own look nothing is injected", () => {
  assert.equal(appearanceCss(boot({})), '');
});

test('a colour theme sets the background variables of its own mode only', () => {
  const css = appearanceCss(boot({ uiTheme: 'oled', uiThemeLight: 'paper' }));
  assert.match(css, /html\[dark\]\{[^}]*--yt-sys-color-baseline--base-background:#000000 !important/);
  assert.match(css, /html:not\(\[dark\]\)\{[^}]*--yt-sys-color-baseline--base-background:#faf6ee !important/);
});

test('a custom theme only accepts #rrggbb colours', () => {
  const css = appearanceCss(boot({ uiTheme: 'custom', uiBg: 'red; } body { display:none', uiSurface: '#102030' }));
  assert.ok(!css.includes('display:none'));
  assert.ok(css.includes('#102030'));
});

test('an accent colour is applied, an invalid one is ignored', () => {
  assert.ok(appearanceCss(boot({ uiAccent: '#ff5d8f' })).includes('--pctube-accent:#ff5d8f'));
  assert.equal(appearanceCss(boot({ uiAccent: 'url(javascript:1)' })), '');
});

test('glass themes add a wallpaper, translucent panels and a blur', () => {
  const css = appearanceCss(boot({ uiTheme: 'glass-aurora', uiGlassBlur: 24, uiGlassOpacity: 50, uiGlassBorder: true }));
  assert.match(css, /radial-gradient/);
  assert.match(css, /backdrop-filter:blur\(24px\)/);
  assert.match(css, /box-shadow:inset 0 0 0 1px/);
  assert.match(css, /--pctube-blur:24px/);
  // panels are translucent: the surface colour carries an alpha byte (50 % -> 0x80)
  assert.match(css, /--yt-sys-color-baseline--raised-background:#141b34[0-9a-f]{2} !important/);
});

test('blur 0 and no border take those effects away', () => {
  const css = appearanceCss(boot({ uiTheme: 'glass-ocean', uiGlassBlur: 0, uiGlassBorder: false }));
  assert.ok(!css.includes('backdrop-filter'));
  assert.ok(!css.includes('inset 0 0 0 1px'));
});

test('glass values are kept in range', () => {
  const css = appearanceCss(boot({ uiTheme: 'glass-neon', uiGlassBlur: 9999, uiGlassOpacity: -50 }));
  assert.match(css, /blur\(40px\)/);
  assert.doesNotMatch(css, /NaN|undefined/);
});

test("the user's own glass theme uses their two colours; a picture needs an https address", () => {
  const env = boot({ uiTheme: 'glass-custom', uiGlassA: '#ff0000', uiGlassB: '#00ff00' });
  const css = appearanceCss(env);
  assert.match(css, /#ff0000aa/);
  assert.match(css, /#00ff00aa/);
  env.ctx.pctube.config.set('uiGlassImage', 'https://example.com/fondo.jpg');
  assert.ok(appearanceCss(env).includes('url("https://example.com/fondo.jpg")'));
  for (const bad of ['http://example.com/a.jpg', 'https://example.com/a.jpg") ;} body{display:none', 'javascript:alert(1)', 'file:///C:/x.jpg']) {
    env.ctx.pctube.config.set('uiGlassImage', bad);
    const c = appearanceCss(env);
    assert.ok(!c.includes('url("' + bad), bad);
    assert.ok(!c.includes('display:none'), bad);
  }
});

test('the focus mode hides what distracts, and turns off again', () => {
  const env = boot({ focusMode: true });
  const css = appearanceCss(env);
  for (const piece of ['ytd-comments#comments', 'ytd-watch-flexy #secondary', 'ytd-reel-shelf-renderer', '.ytp-endscreen-content', 'page-subtype="home"']) assert.ok(css.includes(piece), piece);
  env.ctx.pctube.config.set('focusMode', false);
  assert.ok(!appearanceCss(env).includes('ytd-comments#comments'));
});

test('Alt+F is registered for the focus mode', () => {
  const env = boot({});
  const k = env.data('pctube.keys.list().filter(function (a) { return a.id === "focus"; })');
  assert.deepEqual(k.map((a) => a.combo), ['Alt+F']);
});
