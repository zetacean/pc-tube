import test from 'node:test';
import assert from 'node:assert/strict';
import { load } from './harness.mjs';

const PLAYER = JSON.stringify({
  playabilityStatus: { status: 'OK' },
  adPlacements: [{ a: 1 }], playerAds: [{ b: 1 }], adSlots: [{ c: 1 }],
  streamingData: { adaptiveFormats: [{ mimeType: 'video/mp4; codecs="avc1.640028"' }, { mimeType: 'video/mp4; codecs="av01.0.08M.08"' }, { mimeType: 'audio/mp4; codecs="mp4a"' }] },
  videoDetails: { title: 'x' },
});
// the text of a JSON document as a JS string literal for the page
const lit = (s) => JSON.stringify(s);

test('JSON.parse drops the ad keys of a player response and keeps the rest', () => {
  const env = load(['adblock.js'], { enableAdBlock: true });
  const o = env.data(`JSON.parse(${lit(PLAYER)})`);
  assert.deepEqual([o.adPlacements.length, o.adSlots.length, o.playerAds], [0, 0, false]);
  assert.equal(o.videoDetails.title, 'x');
  assert.equal(o.playabilityStatus.status, 'OK');
});

test('ads in lists (feeds, search, watch-next) are removed', () => {
  const env = load(['adblock.js'], { enableAdBlock: true });
  const doc = JSON.stringify({
    contents: [{ adSlotRenderer: {} }, { richItemRenderer: { content: { adSlotRenderer: {} } } }, { videoRenderer: { id: 'a' } }, { promotedVideoRenderer: {} }, { richItemRenderer: { content: { videoRenderer: { id: 'b' } } } }],
  });
  const o = env.data(`JSON.parse(${lit(doc)})`);
  assert.equal(o.contents.length, 2);
  assert.equal(o.contents[0].videoRenderer.id, 'a');
});

test('with the blocker off nothing is touched', () => {
  const env = load(['adblock.js'], { enableAdBlock: false });
  assert.equal(env.data(`JSON.parse(${lit(PLAYER)})`).adPlacements.length, 1);
});

test('the codec preference filters video formats but never leaves a video without video', () => {
  const kinds = (cfg, doc) => load(['adblock.js'], cfg).data(`JSON.parse(${lit(doc)}).streamingData.adaptiveFormats`).map((f) => f.mimeType.split(';')[0] + (f.mimeType.includes('av01') ? '+av1' : ''));
  assert.deepEqual(kinds({ preferredCodec: 'noav1' }, PLAYER), ['video/mp4', 'audio/mp4']);
  assert.deepEqual(kinds({ preferredCodec: 'h264' }, PLAYER), ['video/mp4', 'audio/mp4']);
  assert.equal(kinds({ preferredCodec: 'any' }, PLAYER).length, 3);
  const onlyAv1 = JSON.stringify({ streamingData: { adaptiveFormats: [{ mimeType: 'video/mp4; codecs="av01.0"' }] } });
  assert.deepEqual(kinds({ preferredCodec: 'noav1' }, onlyAv1), ['video/mp4+av1']);
});

test('the replaced functions pass as native ones (YouTube compares toString)', () => {
  const env = load(['adblock.js'], {});
  const texts = env.js(`[JSON.parse, fetch, Response.prototype.json, XMLHttpRequest.prototype.open, Function.prototype.toString].map(function (f) { return Function.prototype.toString.call(f); }).join('@@')`).split('@@');
  assert.equal(texts.length, 5);
  for (const t of texts) assert.match(t, /\{\s*\[native code\]\s*\}/, t);
  assert.equal(env.js('JSON.parse.name'), 'parse');
});

test('fetch responses of the ad endpoints are scrubbed; other URLs are left alone', async () => {
  const body = JSON.stringify({ adPlacements: [1], playerAds: [2], adSlots: [3], ok: true });
  const env = load(['adblock.js'], { enableAdBlock: true }, { fetchBody: body });
  const scrubbed = await (await env.js(`fetch('https://www.youtube.com/youtubei/v1/player?key=1')`)).text();
  assert.ok(!/"(adPlacements|adSlots|playerAds)"/.test(scrubbed), scrubbed);
  assert.ok(scrubbed.includes('"ok":true'));
  const other = await (await env.js(`fetch('https://www.youtube.com/youtubei/v1/guide')`)).text();
  assert.ok(other.includes('"adPlacements"'));
});

test('a hidden iframe gets our fetch and JSON.parse, not a clean copy', () => {
  const env = load(['adblock.js'], {});
  const same = env.js(`(function () {
    var f = document.createElement('iframe'); document.body.appendChild(f);
    var g = document.createElement('iframe'); document.body.append(g);
    return [f.contentWindow.fetch === fetch, f.contentWindow.JSON.parse === JSON.parse, g.contentWindow.fetch === fetch].join();
  })()`);
  assert.equal(same, 'true,true,true');
});

test('the built-in self-test passes and the counters move', () => {
  const env = load(['adblock.js'], { enableAdBlock: true });
  const results = env.data('pctube.adblock.selfTest()');
  assert.ok(results.length >= 6);
  assert.deepEqual(results.filter((r) => !r.ok).map((r) => r.name), []);
  const s = env.data('({ p: pctube.adblock.pruned, s: pctube.adblock.scrubbed, f: pctube.adblock.frames, w: pctube.adblock.popups })');
  assert.ok(s.p > 0 && s.s > 0 && s.f > 0 && s.w > 0, JSON.stringify(s));
});
