import test from 'node:test';
import assert from 'node:assert/strict';
import { loadManifest } from '../src/catalog/manifest.js';
import { answerFormat, matchOption } from '../src/assessment/evaluators/option-text.js';
import { evaluate } from '../src/assessment/evaluators/index.js';

// [pilihan, { jawaban ketikan: indeks pilihan yang benar, −1 = tidak boleh cocok }]
const TYPED: [string[], Record<string, number>][] = [
  [['15 m/s', '20 m/s', '25 m/s', '30 m/s'], { 'v = s/t = 100/5 = 20 m/s': 1, 'kecepatannya 20 meter per sekon': 1, '20 m/s^2': -1, '20m/detik': 1 }],
  [['x = 2 atau x = 3', 'x = −2 atau x = −3', 'x = 1 atau x = 6', 'x = −1 atau x = −6'], { '3 dan 2': 0, 'x1 = 2, x2 = 3': 0, 'x = 2': -1, '(x-2)(x-3)=0 jadi x=2 atau x=3': 0 }],
  [['(3, −2)', '(−3, 2)', '(2, −3)', '(−2, 3)'], { 'x = 3, y = -2': 0, 'x=3 dan y=-2': 0, 'y = -2 dan x = 3': 0, '3 , -2': 0, '(3;-2)': 0 }],
  [['3x² + 2x', '6x + 2', '3x + 2', 'x³ + x²'], { "f'(x) = 6x+2": 1, '2 + 6x': 1, '6x - 2': -1, '6x': -1 }],
  [['½√3', '½√2', '½', '√3'], { '1/2 akar 3': 0, 'akar3/2': 0, '√3 / 2': 0, '0,5': 2, 'setengah akar tiga': -1 }],
  [['3 × 10⁸ m/s', '3 × 10⁶ m/s', '3 × 10⁻⁸ m/s', '3 × 10⁵ m/s'], { '3x10^8': 0, '300.000.000 m/s': 0, '3.10^8 m/s': 0, '3 x 10^7 m/s': -1, '3 x 10-8': 2 }],
  [['Rp1.500.000', 'Rp1.050.000', 'Rp15.000.000', 'Rp150.000'], { '1,5 juta': 0, 'Rp 1.500.000,-': 0, 'Rp. 1.500.000,00': 0, '1500000 rupiah': 0, 'Rp1,500,000': 0, '1.500': -1, 'Rp1.500.001': -1 }],
  [['fotosintesis', 'respirasi', 'fermentasi', 'transpirasi'], { 'proses fotosintesis': 0, 'fotosintesa': -1, 'bukan respirasi': -1, 'Fotosintesis karena tumbuhan butuh cahaya': 0 }],
  [['mitokondria', 'ribosom', 'lisosom', 'nukleus'], { 'mitokondira': 0, 'organel mitokondria, 2 membran': 0 }],
  [['makin besar', 'makin kecil', 'tetap', 'tidak tentu'], { 'semakin besar': 0, 'tidak tetap': -1, 'besar': 0 }],
  [['CO₂', 'CO', 'H₂O', 'O₂'], { 'co2': 0, 'gas CO2': 0, 'CO3': -1 }],
  [['N₂ + 3H₂ → 2NH₃', 'N₂ + H₂ → NH₃', '2N₂ + 3H₂ → 2NH₃', 'N₂ + 3H₂ → NH₃'], { 'N2 + 3H2 -> 2NH3': 0, '3H2 + N2 → 2NH3': 0, '2NH3 → N2 + 3H2': -1 }],
  [['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1'], { '3:1': 0, '3 banding 1': 0, '1:3': -1, 'perbandingannya 9:3:3:1': 2 }],
  [['30°', '45°', '60°', '90°'], { '60 derajat': 2, 'sudutnya 60': 2, 'π/3': -1 }],
  [['π/6', 'π/3', 'π/4', 'π/2'], { 'pi/3': 1, '1/3 pi': 1, '1/3π rad': -1 }],
  [['x ≥ 3', 'x > 3', 'x ≤ 3', 'x < 3'], { 'x >= 3': 0, 'x<3': 3, '3': -1, 'x = 3': -1 }],
  [['0,25', '0,5', '0,75', '1'], { '1/4': 0, '25%': -1 }],
  [['1/3', '1/2', '2/3', '1/6'], { '0,33': 0, '0,3': -1 }],
  [['25%', '20%', '50%', '75%'], { '25 persen': 0, '25': 0, '0,25': -1 }],
  [['log 6', 'log 5', '2 log 3', 'log 8'], { 'log6': 0, 'log 7': -1 }],
  [['²log 8', '³log 9', '2', '3'], { '2log 8': 0 }],
  [['2ⁿ', '2n', 'n²', 'n + 2'], { '2^n': 0, '2n': 1, 'n^2': 2 }],
  [['2ⁿ', 'n³', 'n²', 'n + 2'], { '2n': -1 }],
  [['parenkim', 'kolenkim', 'sklerenkim', 'epidermis'], { 'kolenkim': 1, 'jaringan sklerenkim': 2 }],
  [['DNA → RNA → protein', 'RNA → DNA → protein', 'protein → RNA → DNA', 'DNA → protein → RNA'], { 'dna ke rna ke protein': 0, 'DNA->RNA->protein': 0 }],
  [['produsen', 'konsumen I', 'konsumen II', 'dekomposer'], { 'konsumen 1': -1, 'konsumen i': 1 }],
  [['−5', '5', '−1', '1'], { '-5': 0, 'min 5': 0, 'negatif 5': 0, 'hasilnya minus 5': 0 }],
  [['asam', 'basa', 'netral', 'garam'], { 'bersifat asam': 0, 'asam dan basa': -1 }],
  [['2 jam 30 menit', '2 jam', '3 jam', '1 jam 30 menit'], { '2 jam 30 menit': 0, '2 jam 40 menit': -1 }],
  [['24 cm²', '48 cm²', '12 cm²', '96 cm²'], { 'L = 1/2 × 6 × 8\n= 24 cm2': 0, 'L = 6 x 8 = 48 : 2 = 24': 0, '24 cm': -1, '24 cm persegi': -1 }],
  [['10', '5', '20', '2,5'], { 'setengah 10': -1, 'dua kali 5': -1, 'hasilnya 5': 1, '5,0': 1, '5 atau 10': -1, '10/2': 1 }],
  [['30 menit', '90 menit', '1 jam', '45 menit'], { '1 jam 30 menit': -1, 'selama 90 menit': 1, '90': 1, '90 detik': -1 }],
  [['hipertonik', 'hipotonik', 'isotonik', 'netral'], { 'hipotonis': 1 }],
  [['hipertonik', 'isotonik', 'netral'], { 'hipotonik': -1 }],
  [['endoterm', 'eksoterm', 'adiabatik', 'isoterm'], { 'reaksi eksoterm': 1 }],
  [['eksoterm', 'adiabatik'], { 'endoterm': -1 }],
  [['turun 2 kali', 'naik 2 kali', 'naik 4 kali', 'tetap'], { 'naik 2 kali': 1, 'menjadi naik 4 kali lipat': 2, 'naik 3 kali': -1, 'naik': -1 }],
  [['batang basal di timur', 'batang basal di barat'], { 'di barat': 1 }],
  [['ke kiri', 'ke kanan', 'diam'], { 'bergerak ke kanan': 1 }],
  [['5 m/s ke kiri', '5 m/s ke kanan', '1 m/s ke kiri', '1 m/s ke kanan'], { '5 m/s': -1, '5 m/s ke arah kiri': 0, 'ke kiri 5 m/s': 0, '-5 m/s': -1 }],
  [['tembaga (Cu)', 'karbon (C)', 'belerang (S)', 'oksigen (O)'], { 'tembaga': 0, 'Cu': 0, 'logam tembaga': 0, 'Cu (tembaga)': 0 }],
  [['5x + 3', '5x − 3', '3x + 5', '8x'], { '3+5x': 0, '-3+5x': 1, '5 x + 3': 0, '5x + 3y': -1, '5x + 3 + x': -1, '8': -1, '5x+3=0': -1 }],
  [['(x − 2)(x + 3)', '(x + 2)(x − 3)', '(x − 1)(x + 6)'], { '(x-2)(x+3)': 0, '(x - 2) (x + 3)': 0, '(x+3)(x-2)': 0 }],
  [['x² + y² = 25', 'x² + y² = 5', 'x² − y² = 25'], { 'x^2+y^2=25': 0, 'y^2 + x^2 = 25': 0, '25': -1, 'x2 + y2 = 25': 0, 'x² + y² = 52': -1 }],
  [['(1) dan (3)', '(2) dan (4)', '(1) dan (2)', '(3) dan (4)'], { '1 & 3': 0, 'nomor 3 dan 1': 0, '(1), (3)': 0, '1': -1, '1, 2, 3': -1, '1 atau 3': -1 }],
  [['6', '9', '18', '81'], { '9 karena 3 x 3': 1, '9 kak': 1, 'kayaknya 9 deh': 1, 'bukan 9 karena salah': -1, 'karena 9': 1, 'lebih dari 9 karena besar': -1, '8 karena bukan 9': -1 }],
  [['(7, −5)', '(−7, 5)', '(7, 5)'], { '(7 -5)': 0 }],
  [['HCl, NaOH, KNO₃', 'HCl, alkohol, NaCl'], { 'HCl NaOH KNO3': 0 }],
  [['naik', 'turun', 'tetap'], { 'turun sebab gayanya tidak naik': 1 }],
  [['kelas – ordo – famili – genus', 'ordo – kelas – genus – famili', 'genus – famili – ordo – kelas'], { 'kelas, ordo, famili, genus': 0, 'kelas famili ordo genus': -1, 'genus-famili-ordo-kelas': 2 }],
  [['radio, inframerah, sinar-X', 'sinar-X, inframerah, radio'], { 'radio - inframerah - sinar x': 0, 'sinar x, inframerah, radio': 1 }],
  [['CaCl₂', 'NaCl', 'glukosa', 'urea'], { 'CaCl2 0,1 m': 0 }], [['g', 'f', 'h', 'k'], { 'g(x)': 0, 'fungsi g': 0 }],
];

test('how an answer is written may differ; its numbers, signs, powers and order may not', () => {
  for (const [options, cases] of TYPED) for (const [typed, want] of Object.entries(cases)) assert.equal(matchOption(options, typed).index, want, `"${typed}" pada [${options.join(' | ')}]`);
});

test('typed answers find the option they mean', () => {
  const mol = ['0,2 mol', '0,5 mol', '2 mol', '162 mol'];
  for (const t of ['0,5 mol', '0.5', '0,5', '1/2 mol', ' 0,5 MOL. ', 'n = 0,5 mol']) assert.equal(matchOption(mol, t).index, 1, t);
  assert.deepEqual(matchOption(mol, '0,3 mol'), { index: -1, how: 'none' });
  const words = ['Rhizobium', 'Azotobacter', 'Nitrosomonas', 'Lactobacillus'];
  assert.equal(matchOption(words, 'bakteri Rhizobium').index, 0);
  assert.equal(matchOption(words, 'Rhizobum').index, 0);
  assert.equal(matchOption(words, 'nitrogen').index, -1);
  const trend = ['makin besar', 'makin kecil', 'tetap', 'naik lalu turun'];
  assert.equal(matchOption(trend, 'kecil').index, 1);
  assert.equal(matchOption(trend, 'tidak makin kecil').index, -1, 'negation never matches a positive option');
  assert.equal(matchOption(trend, 'makin besar makin kecil').how, 'ambiguous');
  // jawaban berlangkah: jawaban akhirnya yang dinilai, bukan angka di langkah tengah; satuan lengkap = singkatannya
  const motor = ['60 m', '75 m', '85 m', '110 m'];
  const steps = 'v = 2 × 5 = 10 m/s\ns1 = ½ × 2 × 25 = 25 m\ns2 = 10 × 6 = 60 m\ns total = 25 + 60 = 85 m\n\nJadi, jarak total yang ditempuh motor adalah 85 meter.';
  assert.equal(matchOption(motor, steps).index, 2);
  assert.equal(matchOption(motor, 's2 = 60 m\ns = 25 + 60 = 85 m').index, 2);
  assert.equal(matchOption(motor, '85 meter').index, 2);
  assert.equal(matchOption(motor, 's2 = 60 m\nJadi jaraknya 60 meter').index, 0, 'a wrong final answer stays wrong');
  const place = ['golongan VA, periode 3', 'golongan VIIA, periode 3', 'golongan VIIA, periode 2', 'golongan IIIA, periode 3'];
  assert.equal(matchOption(place, 'golongan VIIA periode 3').index, 1);
  assert.equal(matchOption(place, 'periode 3, golongan VIIA').index, 1);
  assert.deepEqual(matchOption(place, '   '), { index: -1, how: 'empty' });
  for (const t of ['gatau', 'ga tau', 'nggak tahu', 'bingung', '?']) assert.deepEqual(matchOption(place, t), { index: -1, how: 'empty' }, t);
  const names = ['Oryza sativa', 'oryza sativa', 'Oryza Sativa', 'ORYZA SATIVA'];
  assert.equal(matchOption(names, 'Oryza sativa').index, 0, 'letter case is kept when it is what the question tests');
});

test('answer format hint keeps what all options share and hides what differs', () => {
  assert.equal(answerFormat(['0,2 mol', '0,5 mol', '2 mol', '162 mol']), '… mol');
  assert.equal(answerFormat(['golongan VA, periode 3', 'golongan VIIA, periode 3', 'golongan VIIA, periode 2', 'golongan IIIA, periode 3']), 'golongan …, periode …');
  assert.equal(answerFormat(['Rhizobium', 'Azotobacter']), null);
});

test('every catalog option question accepts its key and each option typed out', () => {
  const m = loadManifest('catalog/manifest');
  const mc = m.questions.filter(q => q.rubric.evaluator === 'option-v1');
  assert.ok(mc.length > 100);
  for (const q of mc) {
    const labels = q.body.options!.map(o => o.label);
    const caseTested = new Set(labels.map(l => l.toLowerCase())).size < labels.length;
    labels.forEach((l, i) => {
      for (const v of caseTested ? [l] : [l, ` ${l.toUpperCase()}. `, `jawabannya ${l}`]) assert.equal(matchOption(labels, v).index, i, `${q.code}: "${v}"`);
    });
    assert.notEqual(matchOption(labels, 'qwerty').index, labels.findIndex((_, i) => q.body.options![i]!.id === q.rubric.answer.optionId), q.code);
  }
});

test('catalog keys: other ways to write them are accepted, changed numbers and signs are not', () => {
  const SUP: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
  const same: ((l: string) => string)[] = [
    l => /^Rp[\d.]+$/.test(l) ? l.slice(2).replace(/\./g, '') : l, l => l.replace(/, /g, ','), l => l.replace(/^\+(?=\d)/, ''), l => l.replace(/−/g, '-').replace(/→/g, '->'),
    l => l.replace(/[⁰¹²³⁴-⁹⁻⁺]+/g, s => '^' + [...s].map(c => SUP[c]).join('')), l => /^−?\d{1,3}(\.\d{3})+( \S+)?$/.test(l) ? l.replace(/\.(?=\d{3})/g, '') : l,
    l => l.replace(/√/g, ' akar ').replace(/π/g, ' pi').trim(), l => `jawabannya ${l}`, l => `${l} karena sesuai rumus`,
  ];
  let checked = 0;
  for (const q of loadManifest('catalog/manifest').questions) {
    if (q.rubric.evaluator !== 'option-v1') continue;
    const labels = q.body.options!.map(o => o.label), at = q.body.options!.findIndex(o => o.id === q.rubric.answer.optionId), key = labels[at]!;
    if (new Set(labels.map(l => l.toLowerCase())).size < labels.length) continue;
    for (const f of same) assert.equal(matchOption(labels, f(key)).index, at, `${q.code}: "${f(key)}" = "${key}"`);
    const wrong = [...key].flatMap((c, i) => {
      const put = (r: string) => key.slice(0, i) + r + key.slice(i + 1);
      return /\d/.test(c) ? [put(String((Number(c) + 3) % 10))] : c === '²' ? [put('³')] : c === '+' && key[i + 1] === ' ' ? [put('−')] : c === '−' && key[i + 1] === ' ' ? [put('+')] : [];
    });
    for (const w of wrong) if (!labels.includes(w)) { checked++; assert.notEqual(matchOption(labels, w).index, at, `${q.code}: "${w}" bukan "${key}"`); }
  }
  assert.ok(checked > 1500);
});

test('option-v1 grades a typed answer: key = correct, other option or anything else = incorrect, empty = unreadable', () => {
  const m = loadManifest('catalog/manifest');
  const q = m.questions.find(x => x.rubric.evaluator === 'option-v1' && x.body.options!.length >= 3)!;
  const key = q.body.options!.find(o => o.id === q.rubric.answer.optionId)!;
  const other = q.body.options!.find(o => o.id !== key.id)!;
  const run = (text: string) => evaluate({ body: q.body, rubric: q.rubric, concepts: q.concepts.map(c => ({ code: c.concept, assessable: c.assessable })),
    response: { schemaVersion: 1, responseType: 'TEXT', text, inputMode: 'TYPED' } });
  const right = run(key.label);
  assert.equal(right.verdict, 'CORRECT');
  assert.deepEqual(right.revealedAnswer, { optionId: key.id });
  assert.ok(right.evidence.some(e => e.classification === 'UNDERSTANDING_DEMONSTRATED' && e.refs[0]?.kind === 'SPAN'));
  assert.equal(run(other.label).verdict, 'INCORRECT');
  assert.equal(run('qwerty').verdict, 'INCORRECT');
  assert.ok(run('qwerty').evidence.every(e => e.classification !== 'MISCONCEPTION_EVIDENCED'), 'no invented gap');
  assert.equal(run('  ').verdict, 'UNREADABLE');
});
