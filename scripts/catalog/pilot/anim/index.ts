// Menempelkan animasi materi ke slide inti katalog pilot. Adegan ditulis per mapel (mat-smp.ts, mat-sma-*.ts, ipa-smp-*.ts,
// ipa-sma-*.ts);
// mesin dan gayanya (runtime.ts) ikut di setiap blok karena iframe sandbox tidak bisa memuat berkas dari luar.
import type { PilotSlide } from '../types.js';
import { ANIM_CSS, ANIM_EXT, ANIM_RUNTIME } from './runtime.js';
import { ANIM_IPA } from './ipa-ext.js';
import { MAT_SMP_SCENES, type SceneDef } from './mat-smp.js';
import { MAT_SMA_SCENES } from './mat-sma.js';
import { IPA_SMP_FIS_SCENES } from './ipa-smp-fis.js';
import { IPA_SMP_KIM_SCENES } from './ipa-smp-kim.js';
import { IPA_SMP_BIO_SCENES } from './ipa-smp-bio.js';
import { IPA_SMA_FIS_E_SCENES } from './ipa-sma-fis-e.js';
import { IPA_SMA_FIS_F_SCENES } from './ipa-sma-fis-f.js';
import { IPA_SMA_KIM_E_SCENES } from './ipa-sma-kim-e.js';
import { IPA_SMA_KIM_F1_SCENES } from './ipa-sma-kim-f1.js';
import { IPA_SMA_KIM_F2_SCENES } from './ipa-sma-kim-f2.js';
import { IPA_SMA_BIO_E_SCENES } from './ipa-sma-bio-e.js';
import { IPA_SMA_BIO_F1_SCENES } from './ipa-sma-bio-f1.js';
import { IPA_SMA_BIO_F2_SCENES } from './ipa-sma-bio-f2.js';

/** Adegan per "KODE_TOPIK:ID_INTI" (inti di planned.ts): Matematika SMP dan IPA SMP (Fisika, Kimia, Biologi kelas 7–9). */
const SCENES: Record<string, SceneDef> = { ...MAT_SMP_SCENES, ...IPA_SMP_FIS_SCENES, ...IPA_SMP_KIM_SCENES, ...IPA_SMP_BIO_SCENES };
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

/** Adegan IPA SMA (Fisika, Kimia, Biologi kelas 10–12) per kode materi; alat gambarnya EXT (runtime.ts) + IPA (ipa-ext.ts). */
const IPA_SMA_SCENES: Record<string, SceneDef> = { ...IPA_SMA_FIS_E_SCENES, ...IPA_SMA_FIS_F_SCENES, ...IPA_SMA_KIM_E_SCENES,
  ...IPA_SMA_KIM_F1_SCENES, ...IPA_SMA_KIM_F2_SCENES, ...IPA_SMA_BIO_E_SCENES, ...IPA_SMA_BIO_F1_SCENES, ...IPA_SMA_BIO_F2_SCENES };

/** Blok animasi adegan SMA (kunci = kode materi, mis. "MAT.TRI.L.RADIAN"); alat grafiknya dibungkus EXT (runtime.ts). */
export function lessonAnim(code: string): { slide: 0 | 1; anim: NonNullable<PilotSlide['anim']> } | undefined {
  const s = MAT_SMA_SCENES[code];
  if (s) return { slide: s.slide, anim: { label: s.label, height: s.height ?? HEIGHT, css: ANIM_CSS, js: `${ANIM_RUNTIME}\n${ANIM_EXT}\nSCENE(EXT(${s.js.trim()}));` } };
  const i = IPA_SMA_SCENES[code];
  return i && { slide: i.slide, anim: { label: i.label, height: i.height ?? HEIGHT, css: ANIM_CSS, js: `${ANIM_RUNTIME}\n${ANIM_EXT}\n${ANIM_IPA}\nSCENE(EXT(IPA(${i.js.trim()})));` } };
}

/** Slide materi dengan animasi SMA-nya (kalau ada). */
export function withLessonAnim(code: string, slides: PilotSlide[]): PilotSlide[] {
  const a = lessonAnim(code);
  if (!a) return slides;
  if (!slides[a.slide]) throw new Error(`animasi ${code}: slide ${a.slide} tidak ada`);
  return slides.map((sl, i) => i !== a.slide ? sl : { ...sl, anim: a.anim });
}

export const LESSON_ANIM_KEYS = [...Object.keys(MAT_SMA_SCENES), ...Object.keys(IPA_SMA_SCENES)];
