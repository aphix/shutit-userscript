import type { Delegate, FaceData } from './detector';
import { loadValue, log, saveValue } from './env';

export interface Settings {
  enabled: boolean;
  /** Openness score (see `openness`) needed to tape. Lower = more tape. */
  threshold: number;
  /** Inner-lip gap / inner mouth width needed too, so the lips must actually be parted. */
  minGap: number;
  /** Ignore images displayed narrower than this (avatars, icons). */
  minSize: number;
  delegate: Delegate;
  showPanel: boolean;
  panelCollapsed: boolean;
  debugOverlay: boolean;
  debugOutline: boolean;
  hideTape: boolean;
  logging: boolean;
}

const defaults: Settings = {
  enabled: true,
  threshold: 0.2,
  minGap: 0.2,
  minSize: 100,
  delegate: 'GPU',
  showPanel: true,
  panelCollapsed: true,
  debugOverlay: false,
  debugOutline: false,
  hideTape: false,
  logging: false,
};

export const settings: Settings = { ...defaults, ...loadValue<Partial<Settings>>('settings', {}) };
log.verbose = settings.logging;

export function saveSettings(): void {
  log.verbose = settings.logging;
  // store only overrides, so retuned defaults in a new version still reach users who touched some other control
  const changed = Object.fromEntries(
    Object.entries(settings).filter(([k, v]) => defaults[k as keyof Settings] !== v),
  );
  saveValue('settings', changed);
}

export function resetSettings(): void {
  Object.assign(settings, defaults, { showPanel: true, panelCollapsed: false });
  saveSettings();
}

/**
 * How much a face looks like it is yelling at the viewer:
 * - the larger of jawOpen and a scaled lip gap; the gap catches grimaces that bare apart teeth with little jaw drop
 *   (jaw 0.15, gap 0.41);
 * - plus a frown bonus for the crying "waah" mouth, corners pulled down (jaw 0.14, gap 0.27, frown 0.45);
 * - minus a smile penalty that keeps ordinary grins out (jaw ~0.2, gap ~0.3, smile ~0.9). It fades as the lips
 *   part, because a yell stretches the mouth corners and also reads as smile (jaw 0.35, gap 0.48, smile 0.59);
 * - plus a bonus for a grin under raised eyebrows, the "YouTube face" (gap ~0.3, smile ~0.9, brows ~0.5), which
 *   the smile penalty would otherwise let off.
 * Measured on about 270 faces with `npm run scan:list` and /dev/scan.html.
 */
export const openness = (f: FaceData): number =>
  Math.max(f.jaw, 0.6 * f.gap) + 0.2 * f.frown + 0.25 * f.smile * (f.brows - Math.max(0, 1 - f.gap / 0.4));

/** Eyes this far shut with the mouth open reads as crying or wailing rather than yelling at the viewer: no tape. */
const EYES_SHUT = 0.3;

export const isOpen = (f: FaceData): boolean =>
  openness(f) >= settings.threshold && f.gap >= settings.minGap && f.blink < EYES_SHUT;
