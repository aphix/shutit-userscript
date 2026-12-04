import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

const MP_DIR = new URL('./node_modules/@mediapipe/tasks-vision/', import.meta.url);
const MP_VERSION: string = JSON.parse(readFileSync(new URL('package.json', MP_DIR), 'utf8')).version;
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

/**
 * MediaPipe normally injects its Emscripten loader (`vision_wasm_internal.js`) with a <script> tag.
 * That breaks inside a userscript sandbox (the tag runs in the page world, and YouTube's Trusted Types
 * CSP refuses it anyway), so we bundle the loader and hand its factory to MediaPipe ourselves.
 */
function mediapipeLoader(): Plugin {
  const id = 'virtual:mp-loader';
  return {
    name: 'mp-loader',
    resolveId: (s) => (s === id ? '\0' + id : undefined),
    load(s) {
      if (s !== '\0' + id) return;
      let code = readFileSync(new URL('wasm/vision_wasm_internal.js', MP_DIR), 'utf8');
      // Node-only branches `require("node:fs")` etc.; hide them from the bundler (never reached in a browser).
      code = code.replaceAll('require("node:', '(0, globalThis.require)("node:');
      // The loader is sloppy-mode script; bundled as a module it is strict, where the block-scoped
      // `function custom_dbg` declaration is invisible at its call site. Route wasm debug output to a global hook.
      const dbgCall = 'custom_dbg(UTF8ToString(str, len));';
      if (!code.includes(dbgCall)) throw new Error('mp-loader: custom_dbg call site not found; re-check the patch');
      code = code.replace(dbgCall, '(self.custom_dbg ?? console.warn)(UTF8ToString(str, len));');
      // Shadow the UMD export probes so a page-level AMD `define` can't grab the factory.
      return `export default (function (exports, module, define) {\n${code}\nreturn ModuleFactory;\n})();`;
    },
  };
}

const header = `// ==UserScript==
// @name         ShutIt - duct tape for yappers
// @namespace    https://github.com/aphix/shutit-userscript
// @version      ${pkg.version}
// @description  ${pkg.description}
// @match        https://www.youtube.com/*
// @match        https://m.youtube.com/*
// @match        https://www.youtube.com/*/*
// @match        https://m.youtube.com/*/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_setClipboard
// @connect      i.ytimg.com
// @connect      cdn.jsdelivr.net
// @connect      storage.googleapis.com
// @connect      *
// @run-at       document-idle
// @noframes
// ==/UserScript==
`;

export default defineConfig({
  plugins: [mediapipeLoader()],
  // polling, so edits are also picked up on mounts that deliver no file-change events
  server: { watch: { usePolling: true, interval: 300 } },
  define: { __MP_VERSION__: JSON.stringify(MP_VERSION) },
  build: {
    target: 'es2022',
    minify: false,
    emptyOutDir: true,
    lib: {
      entry: 'src/main.ts',
      formats: ['iife'],
      name: 'shutit',
      fileName: () => 'shutit.user.js',
    },
    rollupOptions: { output: { banner: header } },
  },
});
