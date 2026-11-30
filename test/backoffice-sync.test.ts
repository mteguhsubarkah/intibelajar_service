import test from 'node:test'; import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs'; import { tmpdir } from 'node:os'; import { join } from 'node:path';
import { Store } from '../scripts/backoffice/store.js';

const NEW = ['MAT.C26.D.BILANGAN.BILANGAN_BULAT_DAN_GARIS_BILANGAN', 'MAT.C26.D.BILANGAN.OPERASI_BILANGAN_BULAT', 'MAT.C26.D.BILANGAN.PERKALIAN_DAN_PEMBAGIAN_BILANGAN_BULAT'];
test('Ambil inti baru dari repo: yang hilang dari draf ditambahkan, suntingan di draf tidak diubah', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bo-sync-'));
  try {
    const store = new Store(dir); store.init();
    // draf lama: 3 inti bilangan bulat (dan materi/soal/prasyaratnya) belum ada, plus satu suntingan judul inti lain
    store.change(undefined, 'simulasi:draf-lama', s => {
      const gone = new Set(NEW);
      for (const t of s.manifest.topics) { t.concepts = t.concepts.filter(c => !gone.has(c.code)); t.prerequisites = t.prerequisites.filter(p => !gone.has(p.concept) && !gone.has(p.requires)); }
      const qs = new Set(s.manifest.questions.filter(q => q.concepts.some(c => gone.has(c.concept))).map(q => q.code));
      s.manifest.questions = s.manifest.questions.filter(q => !qs.has(q.code));
      s.manifest.sets.sets = s.manifest.sets.sets.filter(x => !x.items.some(i => qs.has(i)));
      s.manifest.lessons = s.manifest.lessons.filter(l => !l.concepts.some(c => gone.has(c)) && !l.checks.some(k => qs.has(k.question)));
      const keep = new Set(s.manifest.sets.sets.map(x => x.code));
      s.manifest.lessons = s.manifest.lessons.filter(l => !l.practiceSet || keep.has(l.practiceSet));
      s.manifest.topics[0]!.concepts[0]!.title = 'Judul hasil suntingan backoffice';
    });
    const before = store.read();
    const preview = store.previewSync();
    assert.deepEqual([...preview.cores].sort(), [...NEW].sort());
    assert.equal(preview.errors.length, 0, JSON.stringify(preview.errors.slice(0, 3)));
    assert.equal(store.read().revision, before.revision, 'pratinjau tidak menyimpan');
    const r = store.applySync(before.revision);
    const after = store.read();
    const codes = new Set(after.manifest.topics.flatMap(t => t.concepts.map(c => c.code)));
    for (const c of NEW) assert.ok(codes.has(c), c);
    assert.ok(r.lessons.length >= 1 && r.questions.length >= 1, 'materi dan soal inti baru ikut');
    assert.equal(after.manifest.topics[0]!.concepts[0]!.title, 'Judul hasil suntingan backoffice', 'suntingan tetap');
    assert.equal(after.audit.at(-1)!.action, 'sync:repo');
    // diulang: tidak ada yang baru
    const again = store.previewSync();
    assert.equal(again.cores.length + again.lessons.length + again.questions.length + again.topics.length, 0);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test('Ambil inti baru dari repo (draf server 30 Nov): relasi yang membentuk lingkaran dilewati, kesalahan umum yang dirujuk soal baru ikut disalin', () => {
  const dir = mkdtempSync(join(tmpdir(), 'bo-sync2-'));
  try {
    const store = new Store(dir); store.init();
    const MUT = 'BIO.C26.F.MUTASI', GEN = 'BIO.C26.F.GENETIKA', EVO = 'BIO.C26.F.EVOLUSI', EKS = 'MAT.EKS.DEFINISI_EKSPONEN', NASI = 'BIO.C26.E.MIKROBA.Q.SOAL_NASI';
    store.change(undefined, 'simulasi:draf-server', s => {
      const m = s.manifest, gone = new Set(m.topics.find(t => t.code === MUT)!.concepts.map(c => c.code));
      m.topics = m.topics.filter(t => t.code !== MUT);
      for (const t of m.topics) t.prerequisites = t.prerequisites.filter(p => !gone.has(p.concept) && !gone.has(p.requires));
      const qs = new Set(m.questions.filter(q => q.code === NASI || q.concepts.some(c => gone.has(c.concept))).map(q => q.code));
      m.questions = m.questions.filter(q => !qs.has(q.code));
      m.sets.sets = m.sets.sets.filter(x => !x.items.some(i => qs.has(i)));
      const sets = new Set(m.sets.sets.map(x => x.code));
      m.lessons = m.lessons.filter(l => !l.concepts.some(c => gone.has(c)) && !l.checks.some(k => qs.has(k.question)) && (!l.practiceSet || sets.has(l.practiceSet)));
      // relasi lama di draf: arah Evolusi → Genetika (repo kini Genetika → Mutasi → Evolusi)
      m.topicRelations.relations = m.topicRelations.relations.filter(r => r.from !== MUT && r.to !== MUT && !(r.from === GEN && r.to === EVO));
      m.topicRelations.relations.push({ from: EVO, to: GEN, kind: 'REQUIRES', label: 'relasi lama di draf', source: 'CURRICULUM' });
      const eks = m.topics.flatMap(t => t.concepts).find(c => c.code === EKS)!;
      eks.misconceptions = eks.misconceptions.filter(mc => !['PANGKAT_DIANGGAP_PERKALIAN', 'BERHENTI_DI_PANGKAT'].includes(mc.code));
    });
    const p = store.previewSync();
    assert.deepEqual(p.errors, [], 'pratinjau valid');
    assert.ok(p.topics.includes(MUT) && p.questions.includes(NASI));
    assert.ok(p.skipped.some(x => x.startsWith('relasi')), 'relasi pembentuk lingkaran dilewati');
    const r = store.applySync(store.read().revision);
    assert.equal(r.misconceptions, 2);
    const after = store.read().manifest;
    assert.ok(after.topicRelations.relations.some(x => x.from === EVO && x.to === GEN), 'relasi lama di draf tetap');
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
