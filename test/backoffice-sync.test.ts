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
