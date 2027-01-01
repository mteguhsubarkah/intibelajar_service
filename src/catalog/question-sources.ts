import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import type { QuestionCredit } from './manifest.js';

/** Registri sumber bank soal (catalog/question-sources.yaml) dan petanya ke inti (catalog/question-source-map.yaml). */
export interface QuestionSourceEntry {
  key: string; policy: 'STORE'|'REFERENCE'|'ASK'; title: string; subjects: string[]; level: string;
  authors?: string; license?: string; licenseUrl?: string; repo?: string; commit?: string; exercises?: number; withSolution?: number; url?: string; note?: string;
}
export interface SourceMap {
  sections: Record<string, Record<string, { title: string; exercises: number }>>;
  concepts: Record<string, { fit: 'FULL'|'PARTIAL'|'NONE'; sections: string[] }>;
}
const read = (dir: string, file: string) => parse(readFileSync(join(dir, file), 'utf8')) as unknown;
export const loadSources = (dir: string) => new Map((read(dir, 'question-sources.yaml') as { sources: QuestionSourceEntry[] }).sources.map(s => [s.key, s]));
export const loadSourceMap = (dir: string) => read(dir, 'question-source-map.yaml') as SourceMap;

/** Atribusi satu soal. Menolak sumber yang tidak boleh disimpan, supaya soal NC/berhak cipta tidak ikut masuk katalog. */
export function openCredit(sources: Map<string, QuestionSourceEntry>, ref: { source: string; module: string; exercise: string }): QuestionCredit {
  const s = sources.get(ref.source);
  if (!s) throw new Error(`sumber soal ${ref.source} tidak ada di question-sources.yaml`);
  if (s.policy !== 'STORE' || !s.authors || !s.license || !s.licenseUrl || !s.repo || !s.commit) throw new Error(`sumber soal ${ref.source} tidak boleh disimpan (policy ${s.policy})`);
  return { title: s.title, authors: s.authors, license: s.license, licenseUrl: s.licenseUrl, url: `${s.repo}/blob/${s.commit}/modules/${ref.module}/index.cnxml` };
}
