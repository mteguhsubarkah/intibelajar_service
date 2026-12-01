// Menempelkan animasi materi ke slide inti katalog pilot. Adegan ditulis per mapel (mat-smp.ts, …);
// mesin dan gayanya (runtime.ts) ikut di setiap blok karena iframe sandbox tidak bisa memuat berkas dari luar.
import type { PilotSlide } from '../types.js';
import { ANIM_CSS, ANIM_RUNTIME } from './runtime.js';
import { MAT_SMP_SCENES, type SceneDef } from './mat-smp.js';

const SCENES: Record<string, SceneDef> = { ...MAT_SMP_SCENES };
/** Tinggi iframe: panggung (≤ 210 px) + keterangan (sampai empat baris di layar 320 px) + tombol. */
const HEIGHT = 310;

/** Slide inti dengan animasinya (kalau ada adegan untuk "KODE_TOPIK:ID_INTI"). */
export function withAnim<T extends PilotSlide[]>(key: string, slides: T | undefined): T | undefined {
  const s = SCENES[key];
  if (!s || !slides) return slides;
  if (!slides[s.slide]) throw new Error(`animasi ${key}: slide ${s.slide} tidak ada`);
  return slides.map((sl, i) => i !== s.slide ? sl
    : { ...sl, anim: { label: s.label, height: s.height ?? HEIGHT, css: ANIM_CSS, js: `${ANIM_RUNTIME}\nSCENE(${s.js.trim()});` } }) as T;
}

export const ANIM_KEYS = Object.keys(SCENES);
