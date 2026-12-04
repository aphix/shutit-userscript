import { resetSettings, saveSettings, settings, type Settings } from './settings';

export interface PanelHooks {
  /** a setting changed; `final` is false while a slider is still being dragged */
  onChange(key: keyof Settings, final: boolean): void;
  rescan(): void;
  copySamples(): void;
  logSamples(): void;
}

const CSS = `
:host { all: initial; position: fixed; right: 12px; bottom: 12px; z-index: 2147483647; font: 12px/1.35 system-ui, sans-serif; color: #eee; }
.box { background: rgba(20,20,24,.92); border: 1px solid #555; border-radius: 8px; padding: 6px 8px; min-width: 230px; box-shadow: 0 4px 16px rgba(0,0,0,.5); }
.head { display: flex; align-items: center; gap: 6px; cursor: pointer; user-select: none; }
.head b { font-size: 13px; }
.stats { flex: 1; color: #aaa; font-size: 11px; white-space: nowrap; }
.head button { background: none; border: 0; color: #ccc; cursor: pointer; font-size: 14px; padding: 0 2px; }
.body { margin-top: 6px; display: grid; gap: 4px; }
.collapsed .body { display: none; }
label { display: flex; align-items: center; gap: 6px; cursor: pointer; }
.slider { display: grid; grid-template-columns: 1fr auto; }
.slider input { grid-column: 1 / 3; width: 100%; }
.slider span { color: #8cf; font-family: monospace; }
.hint { color: #888; font-size: 11px; }
.row { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 2px; }
.row button, select { background: #333; color: #eee; border: 1px solid #555; border-radius: 4px; padding: 2px 6px; cursor: pointer; font: inherit; }
hr { border: 0; border-top: 1px solid #444; margin: 3px 0; width: 100%; }
`;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: object = {}, ...kids: (Node | string)[]) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

export function createPanel(hooks: PanelHooks) {
  const host = el('div', { id: 'shutit-panel' });
  const root = host.attachShadow({ mode: 'open' });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(CSS);
  root.adoptedStyleSheets = [sheet];

  const set = <K extends keyof Settings>(k: K, v: Settings[K], final = true) => {
    settings[k] = v;
    if (final) saveSettings();
    hooks.onChange(k, final);
  };

  const inputs: Array<() => void> = []; // re-sync controls after reset

  const check = (k: 'enabled' | 'debugOverlay' | 'debugOutline' | 'hideTape' | 'logging', text: string) => {
    const i = el('input', { type: 'checkbox' });
    i.onchange = () => set(k, i.checked);
    inputs.push(() => (i.checked = settings[k]));
    return el('label', {}, i, text);
  };

  const slider = (k: 'threshold' | 'minGap', text: string, max: number, hint: string) => {
    const out = el('span');
    const i = el('input', { type: 'range', min: '0', max: String(max), step: '0.01' });
    const show = () => (out.textContent = Number(i.value).toFixed(2));
    i.oninput = () => (show(), set(k, Number(i.value), false));
    i.onchange = () => set(k, Number(i.value));
    inputs.push(() => ((i.value = String(settings[k])), show()));
    return el('label', { className: 'slider', title: hint }, text, out, i);
  };

  const delegate = el('select', {}, el('option', { value: 'GPU' }, 'GPU'), el('option', { value: 'CPU' }, 'CPU'));
  delegate.onchange = () => set('delegate', delegate.value as Settings['delegate']);
  inputs.push(() => (delegate.value = settings.delegate));

  const button = (text: string, fn: () => void, title = '') => {
    const b = el('button', { textContent: text, title });
    b.onclick = fn;
    return b;
  };

  const stats = el('span', { className: 'stats' });
  const toggle = el('button', { title: 'collapse / expand' });
  const close = el('button', { textContent: '×', title: 'hide panel (reopen from the Tampermonkey menu)' });
  const head = el('div', { className: 'head' }, el('b', {}, '🤐 shutit'), stats, toggle, close);
  const box = el(
    'div',
    { className: 'box' },
    head,
    el(
      'div',
      { className: 'body' },
      check('enabled', 'Enabled'),
      slider('threshold', 'Openness threshold', 0.9, 'openness = max(jawOpen, 0.6 x lip gap) + frown bonus - smile penalty (waived for a raised-brow grin); lower = more tape'),
      slider('minGap', 'Min lip gap (inner aspect)', 0.6, 'gap between the middles of the two lips / mouth width; the lips must be parted at least this much'),
      el('div', { className: 'hint' }, 'Lower = more tape. Changes apply instantly.'),
      el('hr'),
      check('debugOverlay', 'Debug: landmarks + scores'),
      check('debugOutline', 'Debug: outline processed images'),
      check('hideTape', 'Hide tape (see what is under it)'),
      check('logging', 'Verbose console logging'),
      el('label', {}, 'Delegate', delegate),
      el(
        'div',
        { className: 'row' },
        button('Rescan', hooks.rescan, 'drop cached results and re-run detection'),
        button('Copy samples', hooks.copySamples, 'copy recent detections as JSON'),
        button('Log samples', hooks.logSamples, 'console.table of recent detections'),
        button('Reset', () => {
          resetSettings();
          sync();
          hooks.onChange('enabled', true);
        }),
      ),
    ),
  );
  root.append(box);

  const sync = () => {
    inputs.forEach((f) => f());
    box.classList.toggle('collapsed', settings.panelCollapsed);
    toggle.textContent = settings.panelCollapsed ? '▸' : '▾';
    host.style.display = settings.showPanel ? '' : 'none';
  };
  head.addEventListener('click', (e) => {
    if (e.target === close) return;
    settings.panelCollapsed = !settings.panelCollapsed;
    saveSettings();
    sync();
  });
  close.onclick = () => {
    settings.showPanel = false;
    saveSettings();
    sync();
  };
  sync();
  document.body.append(host);

  return {
    setStats: (text: string) => (stats.textContent = text),
    show() {
      settings.showPanel = true;
      settings.panelCollapsed = false;
      saveSettings();
      sync();
    },
  };
}
