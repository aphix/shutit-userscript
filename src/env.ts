// Thin wrappers over the Tampermonkey GM_* API, with plain-browser fallbacks so the
// same code runs in the vite dev harness (dev/index.html).

declare const GM_xmlhttpRequest: (d: {
  method: string;
  url: string;
  responseType: 'arraybuffer';
  timeout?: number;
  onload: (r: { status: number; response: ArrayBuffer }) => void;
  onerror: (r: unknown) => void;
  ontimeout: () => void;
}) => void;
declare const GM_getValue: <T>(key: string, def: T) => T;
declare const GM_setValue: (key: string, value: unknown) => void;
declare const GM_registerMenuCommand: (name: string, fn: () => void) => void;
declare const GM_setClipboard: (text: string, type?: string) => void;

export const log = {
  verbose: false,
  debug(...a: unknown[]) {
    if (this.verbose) console.debug('[shutit]', ...a);
  },
  info(...a: unknown[]) {
    if (this.verbose) console.info('[shutit]', ...a);
  },
  // warnings/errors are always printed
  warn: (...a: unknown[]) => console.warn('[shutit]', ...a),
  error: (...a: unknown[]) => console.error('[shutit]', ...a),
};

export function fetchBytes(url: string): Promise<Uint8Array> {
  if (typeof GM_xmlhttpRequest !== 'function') {
    return fetch(url).then(async (r) => {
      if (!r.ok) throw new Error(`HTTP ${r.status} ${url}`);
      return new Uint8Array(await r.arrayBuffer());
    });
  }
  const { promise, resolve, reject } = Promise.withResolvers<Uint8Array>();
  GM_xmlhttpRequest({
    method: 'GET',
    url,
    responseType: 'arraybuffer',
    timeout: 120_000,
    onload: (r) =>
      r.status >= 200 && r.status < 300
        ? resolve(new Uint8Array(r.response))
        : reject(new Error(`HTTP ${r.status} ${url}`)),
    onerror: () => reject(new Error(`network error ${url}`)),
    ontimeout: () => reject(new Error(`timeout ${url}`)),
  });
  return promise;
}

// --- tiny IndexedDB cache for the ~19 MB of wasm + model, keyed by (versioned) URL ---

function idbReq<T>(r: IDBRequest<T>): Promise<T> {
  const { promise, resolve, reject } = Promise.withResolvers<T>();
  r.onsuccess = () => resolve(r.result);
  r.onerror = () => reject(r.error);
  return promise;
}

const idb = (() => {
  const req = indexedDB.open('shutit-cache', 1);
  req.onupgradeneeded = () => req.result.createObjectStore('blobs');
  return idbReq(req);
})();

export async function cachedBytes(url: string): Promise<Uint8Array> {
  try {
    const hit = await idbReq<ArrayBuffer | undefined>((await idb).transaction('blobs').objectStore('blobs').get(url));
    if (hit) {
      log.debug('cache hit', url);
      return new Uint8Array(hit);
    }
  } catch (e) {
    log.warn('idb read failed (continuing without cache)', e);
  }
  const t0 = performance.now();
  const bytes = await fetchBytes(url);
  log.info(`downloaded ${(bytes.byteLength / 1e6).toFixed(1)} MB in ${Math.round(performance.now() - t0)} ms`, url);
  try {
    const db = await idb;
    await idbReq(db.transaction('blobs', 'readwrite').objectStore('blobs').put(bytes.slice().buffer, url));
  } catch (e) {
    log.warn('idb write failed', e);
  }
  return bytes;
}

// --- settings storage / menu / clipboard ---

export function loadValue<T>(key: string, def: T): T {
  if (typeof GM_getValue === 'function') return GM_getValue(key, def);
  const raw = localStorage.getItem('shutit:' + key);
  return raw == null ? def : (JSON.parse(raw) as T);
}

export function saveValue(key: string, value: unknown): void {
  if (typeof GM_setValue === 'function') GM_setValue(key, value);
  else localStorage.setItem('shutit:' + key, JSON.stringify(value));
}

export function menuCommand(name: string, fn: () => void): void {
  if (typeof GM_registerMenuCommand === 'function') GM_registerMenuCommand(name, fn);
}

export async function copyText(text: string): Promise<void> {
  if (typeof GM_setClipboard === 'function') GM_setClipboard(text, 'text');
  else await navigator.clipboard.writeText(text);
}
