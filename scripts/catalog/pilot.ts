import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parse, stringify } from 'yaml';
import type { Lesson, LessonBlock, PracticeSet, Question, Review, Topic } from '../../src/catalog/manifest.js';
import type { PilotExisting, PilotQuestion, PilotSlide, PilotTopic } from './pilot/types.js';
import { MAT_TOPICS, MAT_RELATIONS } from './pilot/mat.js';
import { MAT_EXISTING } from './pilot/mat-existing.js';
import { TRI_EXISTING } from './pilot/tri-existing.js';
import { MULTI } from './pilot/multi.js';
import { BANK_PDF } from './pilot/bank-pdf.js';
import { BANK_OPEN } from './pilot/bank-open.js';
import { loadSources, openCredit } from '../../src/catalog/question-sources.js';
import { FIS_TOPICS, FIS_RELATIONS } from './pilot/fis.js';
import { KIM_TOPICS, KIM_RELATIONS } from './pilot/kim.js';
import { BIO_TOPICS, BIO_RELATIONS } from './pilot/bio.js';
import { PLANNED_TOPICS, PLANNED_RELATIONS } from './pilot/planned.js';
import { gradeOf, staleOverrides } from './pilot/grades.js';
import { AUDIT } from './pilot/fis-audit.js';
import { LESSON_ANIM_KEYS, lessonAnim, withLessonAnim } from './pilot/anim/index.js';

// Usage: npm run catalog:pilot [-- --manifest catalog/manifest]
// Menulis konten pilot (topik, inti, soal pilihan ganda, materi dua slide) ke manifest katalog.
// Idempoten: file yang dibuat sebelumnya (review D7) dihapus dulu, lalu ditulis ulang dari scripts/catalog/pilot/.
// Semua entri baru membawa tag review PROPOSED D7: guru memeriksa kunci dan bahasa sebelum sign-off.

export const PILOT_DECISION = 'D7';
/** Topik dan inti dari audit kesenjangan materi kelas 7–12 (10 November 2026): struktur dulu, materi menyusul. */
export const AUDIT_DECISION = 'D9';
const OURS = new Set([PILOT_DECISION, AUDIT_DECISION]);
const TOPICS: PilotTopic[] = [...MAT_TOPICS, ...FIS_TOPICS, ...KIM_TOPICS, ...BIO_TOPICS, ...PLANNED_TOPICS];
const EXISTING: PilotExisting[] = [...MAT_EXISTING, ...TRI_EXISTING];
const RELATIONS = [...MAT_RELATIONS, ...FIS_RELATIONS, ...KIM_RELATIONS, ...BIO_RELATIONS, ...PLANNED_RELATIONS];

/**
 * Inti dengan kelasnya (7–12, scripts/catalog/pilot/grades.ts), disisipkan tepat sesudah estimatedMinutes supaya file
 * YAML mudah dibaca. Inti tersembunyi (prasyarat jenjang sebelumnya) tidak diberi kelas.
 */
export function withGrades(topic: Topic, missing: string[] = []): Topic {
  return { ...topic, concepts: topic.concepts.map(c => {
    const { grade: _old, ...rest } = c, grade = c.hidden ? undefined : gradeOf(topic, c.code);
    if (!c.hidden && grade === undefined) missing.push(c.code);
    if (grade === undefined) return rest;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(rest)) { out[k] = v; if (k === 'estimatedMinutes') out.grade = grade; }
    return out as unknown as typeof c;
  }) };
}

/** Alias MAP inti pilot; FE (src/data/intiverse.ts) memakai rumus yang sama untuk menautkan peta ke katalog. */
export const aliasOf = (topic: string, core: string) =>
  `${topic.replace(/\.(C26|CP25)\./, '.').toLowerCase().replace(/\./g, '-')}-${core.toLowerCase().replace(/_/g, '-')}`;
const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()
  .replace(/&/g, ' DAN ').replace(/[^A-Z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 40).replace(/_+$/, '');

const review = (fields: string[], evidence: string[], decision = PILOT_DECISION): Review => ({ status: 'PROPOSED', decision, fields, evidence });
const OPTION_IDS = ['a', 'b', 'c', 'd', 'e'];
const SOURCE: Record<NonNullable<PilotQuestion['src']>, string> = {
  UN: 'Gaya soal Ujian Nasional SMA (kisi-kisi UN 2015–2019)',
  SNBT: 'Gaya soal UTBK-SNBT (Tes Skolastik dan Literasi)',
  KM: 'Gaya asesmen Kurikulum Merdeka (Capaian Pembelajaran 2022/2024)',
};
// Catatan asal soal (internal, tidak tampil ke siswa). Soal ujian asli membawa `exam` sehingga siswa melihat label
// ujiannya; soal yang disusun ulang dari butir sumber tampil sebagai "Soal IntiBelajar".
// Soal dari sumber terbuka membawa `credit` (judul, penulis, lisensi, tautan) karena CC BY mewajibkan atribusi ke siswa.
const SOURCES = loadSources(resolve('catalog'));
const provenance = (q: PilotQuestion): Question['provenance'] =>
  q.open ? { source: 'open:pilot', note: `Diterjemahkan dan diadaptasi dari ${openCredit(SOURCES, q.open).title}, modul ${q.open.module}, soal ${q.open.exercise}. Kunci dihitung ulang.`, credit: openCredit(SOURCES, q.open) }
  : q.exam ? { source: 'exam:pilot', note: `Soal asli dari ${q.from ?? q.exam.name}; teks dan opsi apa adanya, hanya salah ketik dirapikan.`, exam: q.exam }
  : q.from ? { source: 'authored:pilot', note: `Disusun ulang untuk IntiBelajar dari ${q.from}; bukan salinan soal sumber.` }
  : { source: 'authored:pilot', note: `${SOURCE[q.src ?? 'UN']}; disusun ulang untuk IntiBelajar, bukan salinan soal resmi.` };

function question(topic: string, concept: string, key: string, n: number, q: PilotQuestion, resolve: (ref: string) => string = c => c): Question {
  if (q.o.length < 2 || q.o.length > 5 || q.a < 0 || q.a >= q.o.length) throw new Error(`${topic} ${key} soal ${n}: opsi/kunci tidak valid`);
  if (new Set(q.o).size !== q.o.length) throw new Error(`${topic} ${key} soal ${n}: opsi kembar`);
  const code = `${topic}.Q.${key}_${n}`;
  const all = [...new Set([concept, ...(q.also ?? []).map(resolve)])];
  return {
    schemaVersion: 1, code, familyCode: `${topic}.F.${key}_${n}`, visibility: 'PUBLIC_PRACTICE', origin: 'AUTHORED',
    itemType: 'MULTIPLE_CHOICE', contextTag: 'PILOT', difficulty: q.d ?? 2, estimatedMinutes: q.min ?? 2,
    provenance: provenance(q),
    aliases: [],
    concepts: all.map(c => ({ concept: c, role: 'PRIMARY' as const, assessable: true })),
    body: { schemaVersion: 1, prompt: q.p, options: q.o.map((label, i) => ({ id: OPTION_IDS[i]!, label })), hints: [], answerFormat: 'OPTION' },
    rubric: {
      schemaVersion: 1, evaluator: 'option-v1', answer: { optionId: OPTION_IDS[q.a]! }, acceptedForms: [q.o[q.a]!],
      solutionPaths: [], misconceptionMap: [], finalAnswerEvidence: all,
      feedback: { correct: q.why, incorrect: `Jawabannya ${q.o[q.a]}. ${q.why}` },
    },
    review: review(['body', 'rubric', 'concepts'], ['soal pilot ditulis penulis konten; kunci dan pembahasan perlu dicek guru mata pelajaran']),
  };
}

function blocks(slides: PilotSlide[]): LessonBlock[] {
  return slides.flatMap((s, slide) => [
    { type: 'heading' as const, slide, text: s.h },
    ...s.t.map(text => ({ type: 'text' as const, slide, text })),
    ...(s.anim ? [{ type: 'code' as const, slide, label: s.anim.label, height: s.anim.height, ...(s.anim.html ? { html: s.anim.html } : {}), ...(s.anim.css ? { css: s.anim.css } : {}), js: s.anim.js }] : []),
    ...(s.m ?? []).map(([name, expression], i) => ({ type: 'math' as const, slide, name, expression, ...(i === 0 ? { highlight: true } : {}) })),
    ...(s.tip ? [{ type: 'tip' as const, slide, text: s.tip }] : []),
  ]);
}

function lesson(topic: string, concept: string, key: string, title: string, minutes: number, slides: PilotSlide[], questions: Question[]): [Lesson, PracticeSet] {
  const set: PracticeSet = { code: `${topic}.S.${key}`, title: `Latihan ${title}`, origin: 'CONCEPT_LESSON', items: questions.map(q => q.code),
    review: review(['items'], ['semua soal inti ini'])};
  return [{
    schemaVersion: 1, code: `${topic}.L.${key}`, title, estimatedMinutes: minutes, aliases: [], concepts: [concept],
    blocks: blocks(withLessonAnim(`${topic}.L.${key}`, slides)),
    checks: questions.length ? [{ question: questions[0]!.code, ordinal: 0, slideIndex: 1, required: true }] : [],
    practiceSet: set.code,
    review: review(['blocks', 'concepts'], ['materi dua slide pilot; isi perlu dicek guru mata pelajaran']),
  }, set];
}

export function buildPilot() {
  const topics: Topic[] = [], questions: Question[] = [], lessons: Lesson[] = [], sets: PracticeSet[] = [];
  // Kode konsep semua inti pilot dulu, supaya soal multi-inti bisa merujuk inti di topik lain.
  const codes = new Map<string, Map<string, string>>();
  for (const t of TOPICS) {
    const own = new Map<string, string>();
    for (const c of t.cores) {
      const code = `${t.code}.${slug(c.codeFrom ?? c.title)}`;
      if ([...own.values()].includes(code)) throw new Error(`${t.code}: dua inti bernama ${c.title}`);
      own.set(c.id, code);
    }
    codes.set(t.code, own);
    // Inti tersembunyi: hanya penanda di manifest (publisher menyembunyikannya), jadi tanpa isi, penutup, atau prasyarat.
    const hidden = new Set(t.cores.filter(c => c.hidden).map(c => c.id));
    for (const c of t.cores) if (c.hidden && (c.slides || c.q?.length || c.capstone)) throw new Error(`${t.code} ${c.id}: inti tersembunyi tidak boleh punya materi, soal, atau penutup`);
    if (t.cores.findIndex(c => c.hidden) >= 0 && t.cores.slice(t.cores.findIndex(c => c.hidden)).some(c => !c.hidden)) throw new Error(`${t.code}: inti tersembunyi ditulis di akhir daftar`);
    for (const [from, to] of t.edges) if (hidden.has(from) || hidden.has(to)) throw new Error(`${t.code}: prasyarat ${from} → ${to} memakai inti tersembunyi`);
  }
  const resolver = (topic: string | null) => (ref: string) => {
    const [t, id] = ref.includes(':') ? ref.split(':') as [string, string] : ref.includes('.') ? [null, ref] : [topic, ref];
    if (t === null) return id;
    const code = codes.get(t)?.get(id);
    if (!code) throw new Error(`inti ${ref} tidak ada (dirujuk dari ${topic ?? 'konsep lama'})`);
    return code;
  };
  // Soal multi-inti ditempel di belakang soal inti utamanya (nomor soal lama tidak bergeser).
  // Soal adaptasi bank soal PDF guru dan bank soal terbuka (kode konsep lengkap) ditempel paling belakang, sesudah soal
  // multi-inti.
  const extra = (at: string, concept: string) => [...MULTI.filter(m => m.at === at), ...BANK_PDF.filter(b => b.at === concept), ...BANK_OPEN.filter(b => b.at === concept)].map(m => m.q);
  for (const m of MULTI) {
    const [t, id] = m.at.split(':');
    const known = id ? TOPICS.some(x => x.code === t && x.cores.some(c => c.id === id && c.slides)) : EXISTING.some(e => e.concept === m.at);
    if (!known) throw new Error(`soal multi-inti: inti utama ${m.at} tidak ada`);
  }
  for (const t of TOPICS) {
    const ref = resolver(t.code);
    topics.push({
      // topik yang belum punya satu pun inti bermateri ditandai PLANNED (posisi di kurikulum ada, isinya belum)
      schemaVersion: 1, code: t.code, subject: t.subject, title: t.title, subtitle: t.subtitle, phase: t.phase, availability: t.cores.some(c => c.slides) ? 'MAPPED' : 'PLANNED',
      bekal: t.bekal, aliases: t.alias ? [{ ns: 'TOPIC', value: t.alias }] : [], units: [],
      concepts: t.cores.map((c, i) => ({
        code: ref(c.id), title: c.title, ...(c.sub ? { subtitle: c.sub } : {}), objectives: [], misconceptions: [],
        ordinal: i + 1, estimatedMinutes: c.min ?? 5, hidden: !!c.hidden, capstone: !!c.capstone, availability: c.slides ? 'READY' as const : 'PLANNED' as const,
        aliases: [{ ns: 'MAP' as const, value: aliasOf(t.code, c.id) }],
      })),
      prerequisites: t.edges.map(([from, to, kind]) => ({ concept: ref(to), requires: ref(from), kind: kind === 'H' ? 'HARD' as const : 'SOFT' as const })),
      review: review([...new Set(['concepts', 'prerequisites', ...(AUDIT[t.code]?.fields ?? [])])],
        [...(t.evidence ?? ['inti dan urutan mengikuti peta referensi IntiVerse (Kurikulum Merdeka)']), ...(AUDIT[t.code]?.notes ?? [])], t.decision),
      ...(AUDIT[t.code]?.bookRefs ? { bookRefs: AUDIT[t.code]!.bookRefs } : {}),
    });
    topics[topics.length - 1] = withGrades(topics[topics.length - 1]!);
    for (const c of t.cores) {
      // inti PLANNED: belum ada materi, jadi belum boleh ada soal
      if (!c.slides) { if (c.q?.length) throw new Error(`${t.code} ${c.id}: soal tanpa materi`); continue; }
      const key = slug(c.id === 'C1' || c.id === 'C2' ? c.codeFrom ?? c.title : c.id), concept = ref(c.id);
      const qs = [...(c.q ?? []), ...extra(`${t.code}:${c.id}`, concept)].map((q, i) => question(t.code, concept, key, i + 1, q, ref));
      const [l, s] = lesson(t.code, concept, key, c.title, c.min ?? 5, c.slides, qs);
      questions.push(...qs); lessons.push(l); sets.push(s);
    }
  }
  for (const e of EXISTING) {
    const qs = [...e.q, ...extra(e.concept, e.concept)].map((q, i) => question(e.topic, e.concept, e.key, i + 1, q, resolver(null)));
    const [l, s] = lesson(e.topic, e.concept, e.key, e.title, e.min ?? 5, e.slides, qs);
    questions.push(...qs); lessons.push(l); sets.push(s);
  }
  const taught = new Set(questions.map(q => q.concepts[0]!.concept));
  for (const b of BANK_PDF) if (!taught.has(b.at)) throw new Error(`soal bank PDF: inti ${b.at} tidak ada atau belum punya materi`);
  for (const b of BANK_OPEN) if (!taught.has(b.at)) throw new Error(`soal bank terbuka: inti ${b.at} tidak ada atau belum punya materi`);
  return { topics, questions, lessons, sets };
}

const dump = (value: unknown) => stringify(value, { lineWidth: 0, aliasDuplicateObjects: false });
const isPilot = (file: string) => OURS.has((parse(readFileSync(file, 'utf8')) as { review?: Review })?.review?.decision ?? '');

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const dir = resolve(args.includes('--manifest') ? args[args.indexOf('--manifest') + 1] ?? '' : 'catalog/manifest');
  const { topics, questions, lessons, sets } = buildPilot();
  for (const sub of ['questions', 'lessons', 'topics']) for (const name of readdirSync(join(dir, sub))) {
    const file = join(dir, sub, name);
    if (isPilot(file)) rmSync(file);
  }
  const write = (sub: string, code: string, value: unknown) => writeFileSync(join(dir, sub, `${code}.yaml`), dump(value));
  for (const t of topics) {
    const file = join(dir, 'topics', `${t.code}.yaml`);
    // Topik MAT lama yang masih PLANNED tanpa inti boleh diisi; topik yang sudah punya inti tidak pernah ditimpa.
    if (existsSync(file) && (parse(readFileSync(file, 'utf8')) as Topic).concepts.length) throw new Error(`${t.code} sudah punya inti; isi lewat PilotExisting`);
    const old = existsSync(file) ? parse(readFileSync(file, 'utf8')) as Topic : null;
    write('topics', t.code, { ...t, title: old?.title ?? t.title, aliases: old?.aliases.length ? old.aliases : t.aliases });
  }
  // Konsep lama yang kini punya materi dan soal menjadi READY (READY = diajarkan atau dinilai, D6).
  for (const code of new Set(EXISTING.map(e => e.topic))) {
    const file = join(dir, 'topics', `${code}.yaml`), topic = parse(readFileSync(file, 'utf8')) as Topic;
    for (const c of topic.concepts) if (EXISTING.some(e => e.concept === c.code)) c.availability = 'READY';
    writeFileSync(file, dump(topic));
  }
  // Kelas per inti untuk SEMUA bab, termasuk bab lama di luar konten pilot (MAT.TRI, MAT.EKS, ...).
  const missing: string[] = [], all: Topic[] = [];
  for (const name of readdirSync(join(dir, 'topics'))) {
    const file = join(dir, 'topics', name), before = readFileSync(file, 'utf8'), topic = withGrades(parse(before) as Topic, missing);
    all.push(topic);
    if (dump(topic) !== before) writeFileSync(file, dump(topic));
  }
  const stale = staleOverrides(all);
  if (missing.length || stale.length) throw new Error([
    ...(missing.length ? [`Inti tanpa kelas (tambahkan di scripts/catalog/pilot/grades.ts): ${missing.join(', ')}`] : []),
    ...(stale.length ? [`Pengecualian kelas untuk inti yang tidak ada: ${stale.join(', ')}`] : [])].join('\n'));
  for (const q of questions) write('questions', q.code, q);
  for (const l of lessons) write('lessons', l.code, l);
  // Animasi SMA untuk materi lama di luar konten pilot (mis. MAT.TRI D6): blok "Animasi kode" disisipkan ke file-nya
  // sesudah paragraf slide itu, sama dengan urutan blok materi pilot. Blok kode lama di file itu diganti.
  for (const code of LESSON_ANIM_KEYS.filter(k => !lessons.some(l => l.code === k))) {
    const file = join(dir, 'lessons', `${code}.yaml`);
    if (!existsSync(file) || isPilot(file)) throw new Error(`animasi ${code}: materinya tidak ada`);
    const before = readFileSync(file, 'utf8'), l = parse(before) as Lesson, a = lessonAnim(code)!;
    const rest = l.blocks.filter(b => b.type !== 'code');
    if (!rest.some(b => b.slide === a.slide)) throw new Error(`animasi ${code}: slide ${a.slide} tidak ada`);
    const at = rest.reduce((n, b, i) => b.slide === a.slide && (b.type === 'heading' || b.type === 'text') ? i + 1 : n, rest.findIndex(b => b.slide === a.slide));
    const { label, height, css, js } = a.anim;
    l.blocks = [...rest.slice(0, at), { type: 'code', slide: a.slide, label, height, ...(css ? { css } : {}), js }, ...rest.slice(at)];
    if (dump(l) !== before) writeFileSync(file, dump(l));
  }

  const setsFile = join(dir, 'sets.yaml'), setsDoc = parse(readFileSync(setsFile, 'utf8')) as { schemaVersion: 1; sets: PracticeSet[] };
  setsDoc.sets = [...setsDoc.sets.filter(s => s.review?.decision !== PILOT_DECISION), ...sets];
  writeFileSync(setsFile, dump(setsDoc));

  const subjectsFile = join(dir, 'subjects.yaml'), subjects = parse(readFileSync(subjectsFile, 'utf8')) as { subjects: { code: string; availability: string }[] };
  for (const s of subjects.subjects) if (topics.some(t => t.subject === s.code)) s.availability = 'AVAILABLE';
  writeFileSync(subjectsFile, dump(subjects));

  const relFile = join(dir, 'topic-relations.yaml'), rel = parse(readFileSync(relFile, 'utf8')) as { relations: { from: string; to: string; review?: Review }[] };
  const kept = rel.relations.filter(r => !OURS.has(r.review?.decision ?? ''));
  rel.relations = [...kept, ...RELATIONS.filter(r => !kept.some(k => k.from === r.from && k.to === r.to)).map(({ decision, evidence, notes, fields, ...r }) => ({
    ...r, source: 'CURRICULUM', review: review([...new Set(['kind', 'label', ...(fields ?? [])])],
      [...(evidence ?? ['hubungan antartopik dari peta referensi IntiVerse']), ...(notes ?? [])], decision) }))];
  writeFileSync(relFile, dump(rel));

  const releaseFile = join(dir, 'release.yaml'), release = parse(readFileSync(releaseFile, 'utf8')) as { version: number; decisions: { id: string; status: string; summary: string }[] };
  release.version = Math.max(release.version, 2);
  if (!release.decisions.some(d => d.id === PILOT_DECISION)) release.decisions.push({ id: PILOT_DECISION, status: 'PROPOSED',
    summary: 'Konten pilot MaFiKiBio (scripts/catalog/pilot): topik dan inti dari peta IntiVerse, soal pilihan ganda bergaya UN/UTBK-SNBT yang disusun ulang (bukan salinan soal resmi), dan materi dua slide per inti. Guru mata pelajaran memeriksa kunci, pembahasan, dan bahasa; daftar periksa di catalog/pilot-review.md.' });
  if (!release.decisions.some(d => d.id === AUDIT_DECISION)) release.decisions.push({ id: AUDIT_DECISION, status: 'PROPOSED',
    summary: 'Audit kesenjangan materi kelas 7–12 (10 November 2026): topik dan inti yang belum ada ditambahkan sebagai PLANNED (posisi di kurikulum, materi dan soal menyusul) lewat scripts/catalog/pilot/planned.ts. Acuan Kepka BSKAP 046/H/KR/2025 dan panduan mapel BSKAP 2025. Guru mata pelajaran memeriksa nama inti, urutan, dan penempatan fase.' });
  writeFileSync(releaseFile, dump(release));

  writeFileSync(resolve(dir, '../pilot-review.md'), reviewSheet(topics, questions, lessons));
  const planned = topics.flatMap(t => t.concepts).filter(c => c.availability === 'PLANNED').length;
  console.log(`Konten pilot ditulis: ${topics.length} topik, ${topics.reduce((n, t) => n + t.concepts.length, 0)} inti baru (${planned} PLANNED), ${questions.length} soal, ${lessons.length} materi`);
}

/** Lembar periksa untuk guru: setiap soal dengan kuncinya, dikelompokkan per topik. */
function reviewSheet(topics: Topic[], questions: Question[], lessons: Lesson[]) {
  const lines = ['# Lembar periksa konten pilot (D7)', '', 'Dibuat oleh `npm run catalog:pilot`. Centang setelah kunci, pembahasan, dan bahasa diperiksa.', ''];
  const byTopic = new Map<string, Question[]>();
  for (const q of questions) { const t = q.code.split('.Q.')[0]!; byTopic.set(t, [...(byTopic.get(t) ?? []), q]); }
  for (const [topic, qs] of byTopic) {
    lines.push(`## ${topics.find(t => t.code === topic)?.title ?? topic} (${topic})`, '', `Materi: ${lessons.filter(l => l.code.startsWith(topic + '.L.')).length} · Soal: ${qs.length}`, '');
    for (const q of qs) {
      const key = q.body.options!.find(o => o.id === q.rubric.answer.optionId)!;
      lines.push(`- [ ] **${q.code}** — ${q.body.prompt}`, `  ${q.body.options!.map(o => `${o.id.toUpperCase()}. ${o.label}`).join(' · ')}`, `  Kunci: **${key.id.toUpperCase()}** · ${q.rubric.feedback!.correct}`);
    }
    lines.push('');
  }
  return lines.join('\n');
}
