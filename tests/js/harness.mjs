// A tiny fake browser to run PC Tube's page scripts (scripts/*.js) under Node, without YouTube.
// `load(files, config)` runs the scripts in order inside a fresh vm context that has just enough of
// the DOM, fetch, XHR and `window.pctube` (the bridge to Rust) for them to start.

import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const scriptPath = (name) => path.join(ROOT, 'scripts', name);

export function load(files, config = {}, extra = {}) {
  const cfg = { ...config };
  const listeners = [];
  const sent = [];
  const styles = [];

  // ---- DOM
  class Node {
    constructor() { this.children = []; this.parent = null; this.nodeType = 1; }
    appendChild(n) { n.parent = this; this.children.push(n); return n; }
    insertBefore(n) { return this.appendChild(n); }
    replaceChild(n) { return this.appendChild(n); }
  }
  class Element extends Node {
    constructor(tag) { super(); this.tagName = String(tag).toUpperCase(); this.style = {}; this.attrs = {}; this.id = ''; this.textContent = ''; }
    append(...ns) { ns.forEach((n) => this.appendChild(n)); }
    prepend(...ns) { ns.forEach((n) => this.appendChild(n)); }
    remove() { if (this.parent) this.parent.children = this.parent.children.filter((c) => c !== this); this.parent = null; }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
    removeAttribute(k) { delete this.attrs[k]; }
    addEventListener() {}
    closest(sel) { for (let n = this; n; n = n.parent) if (n.tagName && n.tagName.toLowerCase() === sel) return n; return null; }
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
    querySelectorAll(sel) {
      if (!/^[a-z][a-z0-9-]*$/.test(sel)) return [];      // only plain tag selectors are understood
      const out = [];
      const walk = (n) => n.children.forEach((c) => { if (c.tagName && c.tagName.toLowerCase() === sel) out.push(c); walk(c); });
      walk(this);
      return out;
    }
    get isConnected() { for (let n = this; n; n = n.parent) if (n === documentElement) return true; return false; }
  }
  const documentElement = new Element('html');
  const body = new Element('body');
  const head = new Element('head');
  documentElement.appendChild(head);
  documentElement.appendChild(body);
  const document = {
    readyState: 'complete', documentElement, body, head,
    createElement(tag) {
      const e = new Element(tag);
      if (tag === 'style') styles.push(e);
      if (tag === 'iframe') {
        // the window an iframe gets: its own, untouched fetch / JSON / XHR
        const fresh = () => function () {};
        Object.defineProperty(e, 'contentWindow', {
          get() {
            if (!this._win) this._win = { fetch: fresh(), JSON: { parse: fresh() }, Response: { prototype: {} }, XMLHttpRequest: { prototype: {} }, Function: { prototype: { toString: fresh() } } };
            return this._win;
          },
        });
      }
      return e;
    },
    getElementById: () => null,
    querySelector: (s) => documentElement.querySelector(s),
    querySelectorAll: (s) => documentElement.querySelectorAll(s),
    addEventListener() {},
    get fullscreenElement() { return null; },
    cookie: '',
  };

  // ---- network (only what the scripts touch)
  const native = (fn) => new Proxy(fn, {});          // looks like "function () { [native code] }"
  class Response {
    constructor(body, init = {}) { this._body = body; this.status = init.status || 200; this.statusText = init.statusText || ''; this.headers = init.headers || {}; this.url = ''; }
    get ok() { return this.status >= 200 && this.status < 300; }
    clone() { const r = new Response(this._body, { status: this.status, statusText: this.statusText, headers: this.headers }); r.url = this.url; return r; }
  }
  Response.prototype.text = native(function () { return Promise.resolve(this._body); });
  Response.prototype.json = native(function () { return this.text().then((t) => JSON.parse.call(JSON, t)); });
  class XMLHttpRequest {
    constructor() { this.readyState = 0; this.responseType = ''; this._text = ''; }
    open() { this.readyState = 1; }
    get response() { return this.responseType === 'json' ? JSON.parse(this._text) : this._text; }
    get responseText() { return this._text; }
  }
  XMLHttpRequest.prototype.open = native(XMLHttpRequest.prototype.open);

  const fetches = [];
  const ctx = {
    console, Promise, URL, Date, Math, Object, Array, Error, WeakMap, Map, Set, RegExp, Proxy, Number, String, Boolean, parseInt, parseFloat, isFinite, encodeURIComponent, decodeURIComponent,
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    navigator: { language: extra.language || 'es-CO' },
    location: { hostname: 'www.youtube.com', href: 'https://www.youtube.com/', pathname: '/', reload() { ctx.__reloaded = true; } },
    sessionStorage: { getItem: () => null, setItem() {} }, localStorage: { getItem: () => null, setItem() {} },
    document, Node, Element, Response, XMLHttpRequest,
    fetch: native(function (url) { fetches.push(String(url)); return Promise.resolve(new (ctx.Response)(extra.fetchBody || '{}')); }),
    MutationObserver: undefined,
  };
  ctx.window = ctx;
  ctx.top = ctx;
  ctx.globalThis = ctx;
  ctx.addEventListener = () => {};
  ctx.removeEventListener = () => {};
  ctx.pctube = {
    config: {
      get: (k) => cfg[k],
      getAll: () => cfg,
      set(k, v) { cfg[k] = v; listeners.forEach((fn) => fn(k, v)); },
      onChange: (fn) => listeners.push(fn),
    },
    call: () => Promise.resolve(null),
    send: (type, data) => sent.push({ type, data }),
    toast: (m) => (ctx.__toasts = ctx.__toasts || []).push(m),
  };
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(scriptPath(f), 'utf8'), ctx, { filename: f });
  // `js(code)` evaluates an expression in the page's realm; objects come back as plain host copies via `data`.
  const js = (code) => vm.runInContext(code, ctx);
  const data = (code) => JSON.parse(vm.runInContext('JSON.stringify(' + code + ')', ctx) ?? 'null');
  return { ctx, cfg, sent, styles, fetches, document, Element, Response, XMLHttpRequest, js, data };
}

// Everything the scripts could produce as CSS (the last <style> written by `appearance.js`).
export function appearanceCss(env) {
  const s = env.styles.filter((e) => e.id === 'pctube-appearance-css' && e.isConnected);
  return s.length ? s[s.length - 1].textContent : '';
}
