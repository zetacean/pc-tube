// Ad pruning for the desktop youtube.com UI.
// Adapted from TizenTube (GPL-3.0) mods/features/adblock.js, which in turn is a minimal
// reimplementation of the uBlock Origin "json-prune" rules for YouTube:
// https://github.com/uBlockOrigin/uAssets/blob/3497eebd440f4871830b9b45af0afc406c6eb593/filters/filters.txt#L116
// YouTube checks whether this kind of blocker is at work (it looks at the page's own JSON.parse /
// fetch, makes a clean copy of fetch in a hidden iframe, and shows "Ad blockers violate YouTube's
// Terms of Service"). The parts below the pruning make the blocker harder to notice, following
// what uBlock Origin's "quick fixes" list does for YouTube (filters/quick-fixes.txt).
(function () {
  'use strict';
  if (window.__pctubeAdblock) return;
  window.__pctubeAdblock = true;

  var enabled = function () {
    return !window.pctube || window.pctube.config.get('enableAdBlock') !== false;
  };

  // Our replacements must look native: YouTube compares `fn.toString()` with "[native code]".
  var nativeToString = Function.prototype.toString;
  var disguise = new WeakMap();
  function mask(fake, real) {
    try {
      disguise.set(fake, real);
      Object.defineProperty(fake, 'name', { value: real.name, configurable: true });
      Object.defineProperty(fake, 'length', { value: real.length, configurable: true });
    } catch (e) { /* keep going: a visible hook is better than none */ }
    return fake;
  }
  var fakeToString = function toString() {
    var real = disguise.get(this);
    return nativeToString.call(real || this);
  };
  disguise.set(fakeToString, nativeToString);
  Function.prototype.toString = fakeToString;

  // What the blocker has done since this page was opened (shown in Ajustes -> Diagnostico).
  var stats = { pruned: 0, scrubbed: 0, popups: 0, frames: 0 };

  // Keys removed from player/next/browse payloads.
  var DROP_KEYS = { adPlacements: [], playerAds: false, adSlots: [] };
  // List items that are ads in feeds, watch-next panels and search results.
  var AD_ITEM_KEYS = [
    'adSlotRenderer',
    'promotedSparklesWebRenderer',
    'compactPromotedVideoRenderer',
    'promotedVideoRenderer',
    'bannerPromoRenderer',
    'statementBannerRenderer'
  ];

  function isAdItem(item) {
    if (!item || typeof item !== 'object') return false;
    for (var i = 0; i < AD_ITEM_KEYS.length; i++) {
      if (AD_ITEM_KEYS[i] in item) return true;
    }
    var rich = item.richItemRenderer && item.richItemRenderer.content;
    if (rich && typeof rich === 'object') {
      for (var j = 0; j < AD_ITEM_KEYS.length; j++) {
        if (AD_ITEM_KEYS[j] in rich) return true;
      }
    }
    return false;
  }

  function prune(node, depth) {
    if (!node || typeof node !== 'object' || depth > 60) return;
    if (Array.isArray(node)) {
      for (var i = node.length - 1; i >= 0; i--) {
        if (isAdItem(node[i])) { node.splice(i, 1); stats.pruned++; }
        else prune(node[i], depth + 1);
      }
      return;
    }
    for (var key in DROP_KEYS) {
      if (key in node) {
        var had = node[key];
        if (Array.isArray(had) ? had.length : had) stats.pruned++;
        node[key] = DROP_KEYS[key];
      }
    }
    for (var k in node) {
      var v = node[k];
      if (v && typeof v === 'object') prune(v, depth + 1);
    }
  }

  // Codec preference: drop the video formats we don't want from player responses, so the player
  // picks among the rest. "noav1" avoids AV1 (heavy to decode without hardware support);
  // "h264" keeps only H.264 (best hardware support, but YouTube only offers it up to 1080p).
  function isVideo(f) { return f && typeof f.mimeType === 'string' && f.mimeType.indexOf('video/') === 0; }
  function filterCodecs(obj) {
    var mode = window.pctube && window.pctube.config.get('preferredCodec');
    if (!mode || mode === 'any') return;
    var sd = obj && obj.streamingData;
    if (!sd || !Array.isArray(sd.adaptiveFormats)) return;
    var keep = sd.adaptiveFormats.filter(function (f) {
      if (!isVideo(f)) return true;
      if (mode === 'noav1') return f.mimeType.indexOf('av01') === -1;
      if (mode === 'h264') return f.mimeType.indexOf('avc1') !== -1;
      return true;
    });
    if (keep.some(isVideo)) sd.adaptiveFormats = keep;   // never leave a video without video
  }

  function process(obj) {
    try {
      if (enabled()) prune(obj, 0);
      if (obj && typeof obj === 'object') filterCodecs(obj);
    } catch (e) { /* never break the page */ }
    return obj;
  }

  // 1. JSON.parse (XHR/fetch text responses parsed by the page).
  var origParse = JSON.parse;
  JSON.parse = mask(function () {
    return process(origParse.apply(this, arguments));
  }, origParse);

  // 2. Response.json() uses the native parser, so it needs its own hook.
  var origJson = Response.prototype.json;
  Response.prototype.json = mask(function () {
    return origJson.apply(this, arguments).then(process);
  }, origJson);

  // 3. Data embedded in the initial HTML.
  ['ytInitialPlayerResponse', 'ytInitialData'].forEach(function (name) {
    var value;
    try {
      Object.defineProperty(window, name, {
        configurable: true,
        get: function () { return value; },
        set: function (v) { value = process(v); }
      });
    } catch (e) { /* already defined by the page */ }
  });

  // 4. The raw text of the responses that carry ads (the page may read them in ways the hooks above
  //    do not see: XHR with responseType "json", or text it parses with another realm's JSON.parse).
  //    The ad keys are renamed, as uBlock Origin does, so the player finds none.
  var AD_URL = /\/youtubei\/v1\/(?:player|get_watch|reel\/reel_item_watch|navigation\/resolve_url)|\/playlist\?|\/watch\?/;
  var HAS_AD_KEYS = /"(?:adPlacements|adSlots|playerAds)"/;
  var AD_KEYS = /"(?:adPlacements|adSlots|playerAds)"/g;
  function scrub(text) {
    if (typeof text !== 'string' || !HAS_AD_KEYS.test(text)) return text;
    stats.scrubbed++;
    return text.replace(AD_KEYS, '"no_ads"');
  }

  var origFetch = window.fetch;
  window.fetch = mask(function (input) {
    var p = origFetch.apply(this, arguments);
    var url = '';
    try { url = typeof input === 'string' ? input : (input && input.url) || String(input || ''); } catch (e) { /* ignore */ }
    if (!enabled() || !AD_URL.test(url)) return p;
    return p.then(function (res) {
      try {
        if (!res || !res.ok) return res;
        return res.clone().text().then(function (text) {
          var clean = scrub(text);
          if (clean === text) return res;
          var out = new Response(clean, { status: res.status, statusText: res.statusText, headers: res.headers });
          try { Object.defineProperty(out, 'url', { value: res.url }); } catch (e) { /* read only */ }
          return out;
        }, function () { return res; });
      } catch (e) { return res; }
    });
  }, origFetch);

  var xhrUrl = new WeakMap();
  var xhrText = new WeakMap();
  var origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = mask(function (method, url) {
    try { xhrUrl.set(this, String(url)); xhrText.delete(this); } catch (e) { /* ignore */ }
    return origOpen.apply(this, arguments);
  }, origOpen);
  ['response', 'responseText'].forEach(function (prop) {
    var d = Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, prop);
    if (!d || !d.get) return;
    var getter = d.get;
    Object.defineProperty(XMLHttpRequest.prototype, prop, {
      configurable: true,
      enumerable: d.enumerable,
      get: mask(function () {
        var v = getter.call(this);
        try {
          if (!enabled() || this.readyState !== 4) return v;
          var url = xhrUrl.get(this);
          if (!url || !AD_URL.test(url)) return v;
          if (typeof v === 'string') {
            var key = prop + v.length;
            var cached = xhrText.get(this);
            if (cached && cached.key === key) return cached.text;
            var clean = scrub(v);
            xhrText.set(this, { key: key, text: clean });
            return clean;
          }
          if (v && typeof v === 'object') return process(v);   // responseType "json": prune in place
        } catch (e) { /* never break the page */ }
        return v;
      }, getter)
    });
  });

  // 5. A hidden iframe gives the page a clean `fetch` and `JSON.parse` that our hooks do not touch.
  //    Whenever one is added, give its window our versions (uBlock Origin's "prevent-dom-bypass").
  function protectFrame(node) {
    try {
      if (!node || node.nodeType !== 1 || node.tagName !== 'IFRAME') return;
      var w = node.contentWindow;
      if (!w) return;
      w.fetch = window.fetch;
      w.JSON.parse = JSON.parse;
      w.Response.prototype.json = Response.prototype.json;
      w.XMLHttpRequest.prototype.open = XMLHttpRequest.prototype.open;
      ['response', 'responseText'].forEach(function (prop) {
        Object.defineProperty(w.XMLHttpRequest.prototype, prop, Object.getOwnPropertyDescriptor(XMLHttpRequest.prototype, prop));
      });
      w.Function.prototype.toString = Function.prototype.toString;
      stats.frames++;
    } catch (e) { /* cross-origin or already gone */ }
  }
  ['appendChild', 'insertBefore', 'replaceChild'].forEach(function (name) {
    var orig = Node.prototype[name];
    Node.prototype[name] = mask(function (node) {
      var r = orig.apply(this, arguments);
      protectFrame(node);
      return r;
    }, orig);
  });
  ['append', 'prepend'].forEach(function (name) {
    var orig = Element.prototype[name];
    Element.prototype[name] = mask(function () {
      var r = orig.apply(this, arguments);
      for (var i = 0; i < arguments.length; i++) protectFrame(arguments[i]);
      return r;
    }, orig);
  });

  // 6. If YouTube shows its "ad blockers are not allowed" message anyway, take it away and let the
  //    video go on: the popup of the soft warning, and the error screen over the player of the hard one.
  function dismissEnforcement(quiet) {
    if (!enabled()) return;
    var changed = false;
    var msg = document.querySelector('ytd-enforcement-message-view-model');
    if (msg) {
      var dialog = msg.closest('tp-yt-paper-dialog') || msg.closest('ytd-popup-container > *') || msg;
      dialog.remove();
      stats.popups++;
      Array.prototype.forEach.call(document.querySelectorAll('tp-yt-iron-overlay-backdrop'), function (b) { b.remove(); });
      if (document.body && document.body.style.overflow === 'hidden') document.body.style.overflow = '';
      changed = true;
    }
    var watch = document.querySelector('ytd-watch-flexy[player-unavailable]');
    if (watch && watch.querySelector('#player-error-message-container a[href*="3037019"]')) {
      watch.removeAttribute('player-unavailable');
      var screen = watch.querySelector('yt-playability-error-supported-renderers#error-screen');
      if (screen) screen.style.display = 'none';
      changed = true;
    }
    if (changed && !quiet) {
      var player = document.getElementById('movie_player');
      try { if (player && player.getPlayerState && player.getPlayerState() === 2) player.playVideo(); } catch (e) { /* ignore */ }
    }
  }
  setInterval(dismissEnforcement, 1000);

  // A quick check that every protection is in place (Ajustes -> Diagnostico -> "Probar el bloqueo").
  function selfTest() {
    var out = [];
    function check(name, fn) {
      var ok = false, detail = '';
      try { var r = fn(); ok = r === true; if (!ok && typeof r === 'string') detail = r; } catch (e) { detail = String(e && e.message || e); }
      out.push({ name: name, ok: ok, detail: detail });
    }
    check('El bloqueo está activado', function () { return enabled(); });
    check('Quita los anuncios de las respuestas (JSON.parse)', function () {
      var o = JSON.parse('{"adPlacements":[{"a":1}],"playerAds":true,"adSlots":[1],"keep":1}');
      return o.adPlacements.length === 0 && o.playerAds === false && o.adSlots.length === 0 && o.keep === 1;
    });
    check('Quita los anuncios de las listas', function () {
      var o = JSON.parse('{"contents":[{"adSlotRenderer":{}},{"videoRenderer":{"id":"x"}}]}');
      return o.contents.length === 1 && !!o.contents[0].videoRenderer;
    });
    check('Se hace pasar por las funciones nativas', function () {
      return [JSON.parse, window.fetch, Response.prototype.json].every(function (f) { return /\[native code\]/.test(Function.prototype.toString.call(f)); });
    });
    check('Limpia las respuestas en bruto (fetch / XHR)', function () {
      return scrub('{"adSlots":[1],"playerAds":[2],"adPlacements":[3]}').indexOf('"adSlots"') === -1;
    });
    check('Protege los iframes ocultos', function () {
      var f = document.createElement('iframe');
      f.style.display = 'none';
      document.documentElement.appendChild(f);
      var ok = f.contentWindow && f.contentWindow.fetch === window.fetch && f.contentWindow.JSON.parse === JSON.parse;
      f.remove();
      return ok === true;
    });
    check('Quita el aviso de YouTube si aparece', function () {
      var d = document.createElement('div');
      d.appendChild(document.createElement('ytd-enforcement-message-view-model'));
      document.documentElement.appendChild(d);
      dismissEnforcement(true);
      var gone = !document.querySelector('ytd-enforcement-message-view-model');
      d.remove();
      return gone;
    });
    return out;
  }
  stats.selfTest = selfTest;
  if (window.pctube) window.pctube.adblock = stats;
})();
