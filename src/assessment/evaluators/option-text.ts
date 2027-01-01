// Jawaban ketikan untuk soal pilihan ganda (semua latihan berbentuk isian). Pure, tanpa impor: berkas yang sama
// disalin ke FE (src/services/optionText.ts) untuk soal lokal, supaya perangkat dan server membaca jawaban sama.
//
// Hasil "benar" dari sini langsung dipakai tanpa diperiksa AI, jadi yang dilonggarkan hanya CARA MENULIS. Angka, tanda,
// pangkat, dan urutan harus sama dengan pilihannya; kalau ragu, jawaban tidak dicocokkan (diputuskan AI atau dinilai salah).
//
// Urutan: (1) tulisan sama setelah dinormalkan (spasi, ×/·, ^2 = ², urutan suku penjumlahan, daftar dengan atau tanpa spasi),
// (2) nilai angka sama (0,5 = 0.5 = 1/2; Rp20.000 = 20000; satuan boleh tidak ditulis), (3) pilihan tertulis utuh di dalam
// jawaban, (4) untuk pilihan berupa kalimat: kata-kata pembedanya ada semua ("bakteri Rhizobium"), (5) salah ketik kecil.
// Cocok dengan lebih dari satu pilihan, atau memakai "tidak/bukan" yang tidak ada di pilihan = tidak dicocokkan.

export type OptionMatch = { index: number; how: 'exact' | 'numeric' | 'words' | 'typo' } | { index: -1; how: 'empty' | 'none' | 'ambiguous' };

const STOP = new Set(['dan', 'yang', 'adalah', 'ialah', 'yaitu', 'jawaban', 'jawabannya', 'jadi', 'maka', 'nya', 'itu', 'ini', 'di', 'ke', 'dari']);
const negations = (s: string) => s.split(/\s+/).filter((w) => /^(tidak|bukan|tak|belum)$/.test(w)).length;
const NEG = /(^|\s)(tidak|bukan|tak|belum)(\s|$)/;
/* "gatau", "bingung": belum menjawab, bukan jawaban salah (soal tetap bisa dijawab) */
const DONT_KNOW = /^(g+a+k? ?ta+h?u+|gk ?tau|nggak? ?ta+h?u+|ngga ?ta+h?u+|tidak tahu|tdk tahu|belum tahu|blm tau|bingung|entah|lupa|\?+|-+)$/;
/* kata di depan jawaban yang mengubah artinya: "kurang dari 85 m" bukan "85 m" */
const QUALIFIER = /(^|\s)(tidak|bukan|tak|belum|kurang|lebih|antara|minimal|maksimal|selain|kecuali|hampir)(\s|$)/;
/* kata bilangan dan operasi di depan angka: "setengah 10", "dua kali 5" bukan 10 atau 5 */
const OPERATION = /(^|\s)(setengah|sepertiga|seperempat|se\w*puluh|seratus|seribu|satu|dua|tiga|empat|lima|enam|tujuh|delapan|sembilan|kali|dikali|dibagi|ditambah|dikurangi|kuadrat|pangkat|kebalikan|lawan|minus|negatif)(\s|$)/;
const LIMIT = '(?:^|\\s)(?:kurang dari|lebih dari|antara|minimal|maksimal|selain|kecuali|hampir)';
const FUNC = new Set(['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'log', 'ln', 'lim', 'cis', 'akar', 'pi', 'rp', 'dan', 'atau']);

const SUP: Record<string, string> = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁺': '+', '⁻': '-', '⁽': '(', '⁾': ')',
  'ⁿ': 'n', 'ˣ': 'x', 'ʸ': 'y', 'ᵗ': 't', 'ᵏ': 'k', 'ᵐ': 'm', 'ᵃ': 'a', 'ᵇ': 'b', 'ᴬ': 'a', 'ᴮ': 'b',
};
const SUP_RUN = new RegExp(`[${Object.keys(SUP).join('')}]+`, 'g');
/* satuan yang ditulis lengkap disamakan dengan singkatannya: "85 meter" = "85 m" */
const UNIT_ALIAS: Record<string, string> = {
  meter: 'm', metre: 'm', detik: 's', sekon: 's', gram: 'g', kilogram: 'kg', kilometer: 'km', sentimeter: 'cm', milimeter: 'mm', liter: 'l',
  newton: 'n', joule: 'j', kilojoule: 'kj', watt: 'w', volt: 'v', ampere: 'a', ohm: 'ω', pascal: 'pa', hertz: 'hz', kelvin: 'k', derajat: '°', persen: '%', celcius: 'c', celsius: 'c',
};
const UNIT_WORD = new RegExp(`([\\d)π}°]\\s*|/\\s*)(${Object.keys(UNIT_ALIAS).join('|')})(?![\\p{L}])`, 'gu');
const SCALE: Record<string, number> = { ribu: 1e3, juta: 1e6, miliar: 1e9, milyar: 1e9 };

const dropThousands = (s: string, sep: '.' | ',') => s.replace(sep === '.' ? /(^|[^\d.,])([1-9]\d{0,2}(?:\.\d{3})+)(?!\d|\.\d)/g : /(^|[^\d.,])([1-9]\d{0,2}(?:,\d{3})+)(?!\d|,\d)/g,
  (_, a: string, n: string) => a + n.split(sep).join(''));

/** Tulisan yang seragam, spasi antar kata dipertahankan. Pangkat selalu ditulis ^{…}. */
export function normalizeOptionText(raw: string) {
  let s = raw.replace(/[​-‍﻿]/g, '').replace(SUP_RUN, (run) => `^{${[...run].map((c) => SUP[c]).join('')}}`)
    .replace(/(\d)([½⅓⅔¼¾])/g, '$1 $2').replace(/º/g, '°')
    .normalize('NFKC').toLowerCase().replace(/⁄/g, '/')
    .replace(/[−–—]/g, '-').replace(/<?[-=]+>/g, (a) => (a[0] === '<' ? '⇌' : '→')).replace(/>=/g, '≥').replace(/<=/g, '≤').replace(/[×·⋅∙*]/g, '*').replace(/÷/g, '/')
    .replace(/(^|[\s(,=])(?:min|minus|negatif)\s+(?=[\d√π(])/g, '$1-');
  // ^2, ^-1, ^(x+1), ^2+ (muatan ion, hanya bila diikuti akhir kata) → ^{…}
  s = s.replace(/\^\s*(?:\(([^()]*)\)|(\d*[+-])(?=$|[\s)\]→⇌,;.])|([+-]?\d+(?:\.\d+)?|[a-z]))/g, (_, a, b, c) => `^{${String(a ?? b ?? c).replace(/\s+/g, '')}}`).replace(/\^\{\(([^()]*)\)\}/g, '^{$1}');
  s = s.replace(/(\d)\s*x\s*(?=\d)/g, '$1*').replace(/(^|[^a-z])(?:akar|sqrt)\s*(?:dari\s*)?(?=[\d(]|[a-z](?![a-z]))/g, '$1√').replace(/√\(([\da-z]+)\)/g, '√$1')
    .replace(/(^|[^a-z])pi(?![a-z])/g, '$1π').replace(/\s+(?:ber)?banding(?:an)?\s+/g, ':').replace(/(\d)\s+per\s+(?=\d)/g, '$1/');
  s = dropThousands(s.replace(/(^|[^\d])(\d{1,3}(?: \d{3})+)(?!\d)/g, (_, a: string, n: string) => a + n.replace(/ /g, '')), '.');
  s = s.replace(/([a-z])\s+per\s+(?=[a-z])/g, '$1/');
  for (let i = 0; i < 2; i++) s = s.replace(UNIT_WORD, (_, a: string, u: string) => a + UNIT_ALIAS[u]);
  return s.replace(/,(?:-+|00(?!\d))(?=\s|$)/g, '').replace(/(\d),(\d)/g, '$1.$2').replace(/\s+/g, ' ').trim().replace(/[.。!]+$/, '').trim();
}
const tight = (s: string) => s.replace(/\s+/g, '');

/* suku penjumlahan boleh bertukar tempat (2 + 3n = 3n + 2); ruas kiri dan kanan tidak */
function sortTerms(s: string) {
  return s.split(/(→|⇌|[=<>≤≥:,;])/).map((side) => {
    const terms: string[] = []; let depth = 0, cur = '';
    for (const c of side) {
      if ('([{|'.includes(c) && !(c === '|' && depth)) depth++; else if (')]}|'.includes(c)) depth--;
      if ((c === '+' || c === '-') && depth === 0 && cur && !/[*/√+-]$/.test(cur)) { terms.push(cur); cur = c; } else cur += c;
    }
    terms.push(cur);
    return terms.length < 2 ? side : terms.map((t) => (/^[+-]/.test(t) ? t : `+${t}`)).sort().join('');
  }).join('');
}
/* "½√3" = "√3/2" = "1/2 √3" */
const fractionFirst = (s: string) => s.replace(/(^|[^\d.])(\d+)\/(\d+)\*?(√\d+|π)/g, (_, a: string, n: string, d: string, r: string) => `${a}${n === '1' ? '' : n}${r}/${d}`);
const dropTimes = (s: string) => s.replace(/(\d)\*(?=\d)|\*/g, (m) => (m.length > 1 ? m : ''));
/* pangkat angka/muatan tanpa tanda pangkat: "x2", "Fe2+", "x10-4". Tidak untuk 2^3 → 23 atau 2^x → 2x */
const dropCaret = (s: string) => s.replace(/\^\{(\d*[+-])\}/g, '$1').replace(/(^|\*10|[^\d.]|(?:^|[^\d.])10(?=\^\{-))\^\{([+-]?\d+)\}/g, '$1$2').replace(/i\^\{([ab])\}/g, 'i$1');
const asList = (s: string) => s.replace(/[.,;]+/g, ',');
const LIST = /[,;]|\b(?:dan|atau)\b/;
/* "y = −2 dan x = 3" untuk (3, −2): diurutkan menurut nama variabelnya */
const inOrder = (parts: string[]) => (new Set(parts.map((p) => p.match(/^[xyz]=/)?.[0])).size === parts.length && parts.every((p) => /^[xyz]=/.test(p)) ? [...parts].sort() : parts);
/* daftar jawaban: "(1) dan (4)" = "1, 4"; "x = 2 atau x = 3" = "2, 3" */
function items(spaced: string) {
  const parts = asList(tight(spaced.replace(/\s*(?:,\s*)?(?:\b(?:dan|atau)\b|&)\s*/g, ','))).replace(/^[([{](.*)[)\]}]$/, (m, inner: string) => (/[()[\]{}]/.test(inner) ? m : inner))
    .split(',').map((x) => x.replace(/^\((-?\d+)\)$/, '$1')).filter(Boolean);
  const names = new Set(parts.map((p) => p.match(/^([a-z])[\d₁₂]?=/)?.[1] ?? ''));
  return { parts, bare: names.size === 1 && !names.has('') ? parts.map((p) => p.replace(/^[a-z]\d?=/, '')) : parts, plain: inOrder(parts).map((p) => p.replace(/^[a-z]\d?=/, '')) };
}

interface Reading { value: number; place: number; unit: string; spacedUnit: boolean; variable: boolean }
const NUM = /^(?:rp\.?\s*)?([+-]?)\s*(?:rp\.?\s*)?(?:(\d+)\s+(?=\d+\s*\/))?(\d+(?:\.\d+)?)(?:\s*\/\s*(\d+(?:\.\d+)?))?(?:\s*[x*.]\s*10(?:\^\{([+-]?\d+)\}|(-\d+|[1-9]\d?)(?!\d)))?(\s*)(?:(ribu|juta|miliar|milyar)(?![a-z])\s*)?([a-zω°%μ][23]?(?:[a-zω°%μ/*][23]?|\^\{-?\d\})*(?:\s+[a-zω/]+){0,3})?$/;
const unitKey = (u: string) => tight(u).replace(/[\^{}*]/g, '');
/* "5 juta" dibaca 5.000.000 dan juga "5" bersatuan juta (siswa boleh tidak menulis satuannya) */
function numbersOf(s: string): Reading[] {
  const m = s.replace(/^10\^\{/, '1*10^{').match(NUM);
  if (!m || /(^|\s)(dan|atau|karena|krn|sebab|soalnya)(\s|$)/.test(m[9] ?? '')) return [];
  const [, sign, whole, a, b, exp, loose, gap, scale, unit = ''] = m;
  const dec = (a!.split('.')[1] ?? '').length, e = Number(exp ?? loose ?? 0), neg = sign === '-' ? -1 : 1;
  const base = neg * ((whole ? Number(whole) : 0) + (b ? Number(a) / Number(b) : Number(a))) * 10 ** e;
  if (!Number.isFinite(base)) return [];
  const u = unitKey(/^rp|^[+-]?\s*rp/.test(s) ? 'rupiah' : unit), place = b ? 0 : 10 ** (e - dec);
  const r = { value: base, place, unit: u, variable: /^[xyzbpqrei](?![a-zμω])/.test(unit), spacedUnit: !!gap || !!scale || /^(rupiah|[°%])/.test(u) || !u };
  return scale ? [{ ...r, value: base * SCALE[scale]!, place: place * SCALE[scale]! }, { ...r, unit: scale }] : [r];
}
/* sama persis, atau salah satunya pembulatan dari yang lain (9,8 dan 9,81; 0,33 dan 1/3). 120,3 dan 120,4 berbeda. */
function sameValue(t: Reading, o: Reading) {
  const d = Math.abs(t.value - o.value), big = Math.max(Math.abs(t.value), Math.abs(o.value));
  if (d <= big * 1e-9) return 'same';
  const coarse = Math.max(t.place, o.place);
  return t.place !== o.place && o.unit !== 'rupiah' && d <= coarse / 2 * (1 + 1e-9) && d <= big * (coarse >= 1 ? 0.005 : 0.0101) ? 'rounded' : null;
}
const unitOk = (t: Reading, o: Reading) => !t.unit || t.unit === o.unit || (!o.unit && !t.variable);

/*
 * Jawaban dengan langkah ("s1 = 25 m ... s total = 25 + 60 = 85 m. Jadi, jaraknya adalah 85 meter."): yang dinilai
 * jawaban akhirnya — baris terakhir, setelah "adalah/ialah/yaitu" atau setelah "=" terakhir. null bila bukan jawaban
 * berlangkah (satu baris pendek tanpa "=").
 */
function finalAnswerOf(raw: string): { answer: string; line: string } | null {
  const lines = raw.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 2 && !raw.includes('=')) return null;
  const last = lines.at(-1) ?? '';
  const afterWord = last.split(/\b(?:adalah|ialah|yaitu|jadi|maka)\b/i).at(-1) ?? last;
  // "x = 2 atau x = 3" adalah satu jawaban utuh
  const several = /(?:[,;]|\b(?:dan|atau)\b)\s*[a-z]\w{0,2}\s*=/i.test(afterWord) || /\batau\b/i.test(afterWord);
  const afterEq = several ? afterWord : afterWord.split('=').at(-1) ?? afterWord;
  const seg = afterEq.replace(/^[\s,:]+/, '').trim();
  return seg && seg !== raw.trim() ? { answer: seg, line: afterWord.trim() } : null;
}
function similarity(a: string, b: string) {
  if (!a.length || !b.length) return 0;
  // jarak sunting; dua huruf bersebelahan yang tertukar ("mitokondira") dihitung satu kesalahan
  let before: number[] = [], last = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      let v = Math.min(last[j]! + 1, row[j - 1]! + 1, last[j - 1]! + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, before[j - 2]! + 1);
      row.push(v);
    }
    before = last; last = row;
  }
  return 1 - last[b.length]! / Math.max(a.length, b.length);
}

/* kata dan simbol dalam kalimat; kata yang memuat angka atau pangkat ("-3", "b3", "co3^{2-}") tidak boleh berbeda */
const tokens = (s: string) => s.replace(/(\p{L})-(?=\p{L})/gu, '$1 ').split(/[^\p{L}\p{N}√π.+\-*/^{}°%]+/u).map((w) => w.replace(/^\.+|\.+$/g, '')).filter((w) => w && w !== '-' && !STOP.has(w));
const hard = (ts: string[]) => ts.filter((w) => /\d/.test(w));
const isSubsequence = (a: string[], b: string[]) => { let i = 0; for (const x of b) if (x === a[i]) i++; return i === a.length; };
/* pilihan berupa kalimat (ada kata biasa), bukan rumus, angka, atau daftar simbol */
const isProse = (label: string) => (label.match(/\p{L}+/gu) ?? []).some((w) => w.length >= 3 && !FUNC.has(w.toLowerCase()) && !/\p{Lu}.*\p{Lu}/u.test(w))
  && !/[=<>≤≥]/.test(label);
/* "tembaga (Cu)": boleh ditulis salah satunya saja */
function gloss(label: string): string[] {
  const m = label.match(/^([^()]*\p{L}{3}[^()]*?)\s*\(([^()]*\p{L}[^()]*)\)$/u);
  return m ? [m[1]!, m[2]!] : [];
}

const digitRuns = (s: string) => (s.match(/\d[\d.,]*/g) ?? []).map((x) => x.replace(/\D/g, ''));

export function matchOption(options: readonly string[], raw: string): OptionMatch {
  const first = readOnce(options, raw ?? '');
  if (first.index >= 0 || first.how === 'empty') return first;
  // titik desimal dengan tiga angka ("2.306" = 2,306) dan koma ribuan yang pasti ("2,025,000", "Rp20,000")
  const commaThousands = /\d,\d{3},\d{3}|rp/i.test(raw) || options.every((o) => /^\s*rp/i.test(o));
  for (const alt of [raw.replace(/(\d)\.(\d{3})(?!\d)/g, '$1,$2'), commaThousands ? dropThousands(raw, ',') : raw]) {
    // angkanya harus persis sama: "1.000" (seribu) tidak menjadi 1
    if (alt !== raw) { const hit = readOnce(options, alt); if (hit.index >= 0 && digitRuns(options[hit.index]!).every((d) => digitRuns(raw).includes(d))) return hit; }
  }
  return first;
}

/* "y = 3x + 2": ruas kirinya boleh tidak ditulis, tetapi tidak boleh diganti ("x = 5" bukan "y = 5"; y dan f(x) sama) */
const leftOf = (s: string) => s.match(/^(\p{L}[\p{L}\d]{0,2}(?:\([a-z]\))?)\s*=[^=]/u)?.[1]?.replace(/^[fgh]\(x\)$/, 'y');
/* ruas kiri pada jawaban siswa, boleh didahului kata pengantar ("jawabannya x = 4") */
const typedLeft = (s: string) => leftOf(s.slice(0, s.indexOf('=') + 2).replace(/^.*\s(?=\S+\s*=)/, ''));
function withoutLeft(options: readonly string[], typed: string | undefined) {
  return options.map((o) => { const l = leftOf(normalizeOptionText(o)); return !l || o.split('=').length !== 2 ? o : !typed || typed === l ? o.slice(o.indexOf('=') + 1).trim() : '\u0001'; });
}

function readOnce(options: readonly string[], raw: string): OptionMatch {
  const text = normalizeOptionText(raw);
  if (!text || DONT_KNOW.test(text)) return { index: -1, how: 'empty' };
  // huruf besar-kecil bisa jadi yang diuji (mis. penulisan nama ilmiah): cocok persis dulu
  const strict = raw.normalize('NFC').trim().replace(/[.。]+$/, '').trim();
  const sameCase = options.findIndex((o) => o.normalize('NFC').trim() === strict);
  if (sameCase >= 0) return { index: sameCase, how: 'exact' };
  const norm = options.map(normalizeOptionText);
  const whole = sameWriting(options, norm, text);
  if (whole) return whole;
  // jawaban berlangkah: cocokkan jawaban akhirnya dulu, supaya angka di langkah tengah tidak ikut dinilai
  const final = finalAnswerOf(raw);
  if (final) {
    const hit = readOnce(withoutLeft(options, typedLeft(normalizeOptionText(final.line))), final.answer);
    if (hit.index >= 0) return hit;
  } else {
    const right = withoutLeft(options, typedLeft(text));
    const hit = right.some((o, i) => o !== options[i]) ? readOnce(right, raw) : null;
    if (hit && hit.index >= 0) return hit;
  }

  // pilihan tertulis utuh dan berurutan di dalam jawaban ("jawabannya tikus berkurang dan padi meningkat")
  const esc = (x: string) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hedged = (i: number) => /(^|\s)atau(\s|$)/.test(text) && !/(^|\s)atau(\s|$)/.test(norm[i]!);
  const within = (o: string) => o.length >= 3 && new RegExp(`(^|[\\s(=:])${esc(o)}($|[\\s;)]|[.,](?!\\d))`).test(text)
    && !new RegExp(`([+\\-*/^√<>≤≥]|${LIMIT})\\s*${esc(o)}`).test(text) && !new RegExp(`${esc(o)}\\s*[+\\-*/^<>≤≥]`).test(text)
    // "2 jam" di dalam "2 jam 40 menit" bukan jawaban 2 jam
    && !(numbersOf(o).length && new RegExp(`\\d\\s*[a-z]+\\s+${esc(o)}|${esc(o)}\\s*\\d`).test(text));
  const inside = norm.map((o, i) => (within(o) && !hedged(i) ? i : -1)).filter((i) => i >= 0);
  const longest = Math.max(0, ...inside.map((i) => norm[i]!.length));
  let top = inside.filter((i) => norm[i]!.length === longest);
  // jawaban berlangkah yang menulis beberapa pilihan (langkah tengah dan jawaban akhir): yang terakhir ditulis jawabannya
  if (top.length > 1 && final !== null) {
    const lastAt = (i: number) => text.lastIndexOf(norm[i]!);
    const latest = Math.max(...top.map(lastAt));
    top = top.filter((i) => lastAt(i) === latest);
  }
  if (top.length === 1) {
    const rest = text.replace(norm[top[0]!]!, '');
    if (!NEG.test(rest) && (isProse(options[top[0]!]!) || !QUALIFIER.test(rest))) return { index: top[0]!, how: 'exact' };
  }
  // "jaraknya 85 m", "hasilnya 3n+2": kata pengantar dilepas
  const intro = text.match(/^((?:\p{L}{3,}[\s:]+)+)(.+)$/u);
  if (intro && !QUALIFIER.test(intro[1]!) && !OPERATION.test(intro[1]!) && !intro[1]!.trim().split(/[\s:]+/).some((w) => FUNC.has(w) || w in SCALE)) {
    const hit = sameWriting(options, norm, intro[2]!);
    if (hit && hit.index >= 0) return hit;
  }

  // "9 karena …": alasan di belakang jawaban dilepas; sapaan di ujung ("9 kak") juga
  const plain = raw.replace(/^\s*(?:itu|menurut (?:saya|aku)|kayaknya|sepertinya)\s+/i, '').replace(/\s*[,;.]?\s+(?:karena|krn|sebab|soalnya)(?![\p{L}])[\s\S]*$/iu, '').replace(/\s+(?:kak|ka|bu|pak|ya|deh|dong|sih)[.!?]*$/i, '').trim();
  if (plain && plain !== raw.trim()) { const hit = readOnce(options, plain); if (hit.index >= 0) return hit; }

  // dari sini hanya pilihan berupa kalimat: rumus dan angka harus sama tulisannya atau nilainya
  const tt = tokens(text), tw = new Set(tt), th = hard(tt), negText = NEG.test(text);
  const ot = norm.map(tokens), ow = ot.map((t) => new Set(t));
  const prose = options.map((o, i) => isProse(o) && !(numbersOf(norm[i]!)[0] && !/\s/.test(norm[i]!.replace(NUM, '$9')) ));
  const sig = ot.map((t) => [...t].sort().join(' '));
  // pilihan yang hanya berbeda urutan, atau berisi panah/perbandingan: urutannya yang diuji
  const ordered = norm.map((o, i) => /[→⇌:]/.test(o) || sig.some((x, j) => j !== i && x === sig[i]));
  const limited = (i: number) => new RegExp(`${LIMIT}\\s+${esc(ot[i]![0] ?? '')}`).test(text) && !new RegExp(LIMIT).test(norm[i]!);
  const sound = (i: number) => prose[i] && !hedged(i) && !limited(i) && negations(text) === negations(norm[i]!) && (hard(ot[i]!).length === 0 || isSubsequence(th, hard(ot[i]!)))
    && (!ordered[i] || isSubsequence(tt.filter((w) => ow[i]!.has(w)), ot[i]!));
  const disc = ow.map((w, i) => new Set([...w].filter((x) => !ow.some((o, j) => j !== i && o.has(x)))));
  const has = (set: Set<string>) => set.size > 0 && [...set].every((x) => tw.has(x));
  let covered = norm.map((_, i) => ((has(ow[i]!) || has(disc[i]!)) && sound(i) ? i : -1)).filter((i) => i >= 0);
  // pilihan yang katanya bagian dari pilihan lain yang juga cocok: ambil yang paling lengkap
  covered = covered.filter((i) => !covered.some((j) => j !== i && ow[j]!.size > ow[i]!.size && [...ow[i]!].every((x) => ow[j]!.has(x))));
  if (covered.length === 1) return { index: covered[0]!, how: 'words' };
  if (covered.length > 1) return { index: -1, how: 'ambiguous' };

  const tc = tight(text), frame = (s: string) => s.replace(/[\p{L},]/gu, '');
  if (!negText && tc.length >= 4) {
    const scores = norm.map((o) => similarity(tc, tight(o)));
    const best = Math.max(...scores), at = scores.indexOf(best);
    const second = Math.max(...scores.filter((_, i) => i !== at), 0);
    // singkatan dan rumus kimia di dalam kalimat (≥ 2 huruf besar) tidak dianggap salah ketik
    const codes = (options[at]!.match(/\p{L}*\p{Lu}\p{L}*\p{Lu}\p{L}*/gu) ?? []).map((w) => w.toLowerCase());
    if (best >= 0.85 && best - second >= 0.1 && sound(at) && frame(tc) === frame(tight(norm[at]!)) && codes.every((w) => text.includes(w))) return { index: at, how: 'typo' };
  }
  return { index: -1, how: 'none' };
}

/** Tulisan atau nilai yang sama. null = belum ada yang cocok. */
function sameWriting(options: readonly string[], norm: readonly string[], text: string): OptionMatch | null {
  const shapes = norm.map((o, i) => [o, ...gloss(options[i]!).map(normalizeOptionText)]);
  const pick = (test: (o: string, i: number) => boolean) => shapes.map((s, i) => (s.some((o) => test(o, i)) ? i : -1)).filter((i) => i >= 0);
  const level = (f: (s: string) => string) => { const t = f(text); return pick((o) => f(o) === t); };
  const base = (s: string) => fractionFirst(tight(s));
  const unitless = (s: string) => base(s.replace(/([\d)π}])\s+[a-zω°%μ][^\s=+]*$/, '$1'));
  const sum = (s: string) => dropTimes(sortTerms(base(s))).replace(/(?:\([^(),]*\)){2,}/g, (m) => m.match(/\([^()]*\)/g)!.sort().join(''));
  const loose = (s: string) => dropTimes(dropCaret(base(s))).replace(/°/g, '').replace(/^([a-z])\(x\)$/, '$1');
  const levels: ((s: string) => string)[] = [tight, base, sum, (s) => base(s).replace(/\*/g, 'x'), loose];
  for (const f of levels) {
    const hits = level(f);
    if (hits.length === 1) return { index: hits[0]!, how: 'exact' };
    if (hits.length > 1) return { index: -1, how: 'ambiguous' };
  }
  // daftar: koma tanpa spasi ("(5,1)", "3,5,9") tidak dibaca sebagai desimal
  const listed = norm.map((o) => LIST.test(o) && !(/\(\d\)/.test(o) && /\batau\b/.test(text)));
  if (listed.some(Boolean)) {
    const same = (a: string[], b: string[]) => a.length === b.length && a.every((x, i) => x === b[i]);
    const t = items(text), sets = (x: string[]) => [...x].sort();
    const isSet = (o: string) => /\b(dan|atau)\b|^\{/.test(o);
    const it = norm.map(items);
    for (const test of [
      (o: string) => asList(tight(o)) === asList(tight(text)),
      (o: string) => asList(tight(o)) === asList(text.replace(/[\s,;]+/g, ',')),
      (_: string, i: number) => same(it[i]!.parts, t.parts),
      (_: string, i: number) => same(it[i]!.bare, t.bare) || (same(it[i]!.parts, t.plain)),
      (o: string, i: number) => isSet(o) && same(sets(it[i]!.bare), sets(t.bare)),
    ]) {
      const hits = norm.map((o, i) => (listed[i] && test(o, i) ? i : -1)).filter((i) => i >= 0);
      if (hits.length === 1) return { index: hits[0]!, how: 'exact' };
      if (hits.length > 1) return { index: -1, how: 'ambiguous' };
    }
  }
  const tn = numbersOf(text);
  if (tn.length) {
    const on = norm.map((o) => numbersOf(o).filter((r) => r.spacedUnit));
    for (const kind of ['same', 'rounded']) {
      const hits = on.map((rs, i) => (rs.some((o) => tn.some((t) => sameValue(t, o) === kind && unitOk(t, o))) ? i : -1)).filter((i) => i >= 0);
      // soal angka penting: 52,5 dan 52,50 nilainya sama, jadi banyak angka desimalnya yang menentukan
      const written = hits.length > 1 && kind === 'same' ? hits.filter((i) => on[i]!.some((o) => tn.some((t) => t.place === o.place && unitOk(t, o)))) : hits;
      if (written.length === 1) return { index: written[0]!, how: 'numeric' };
      if (hits.length > 1) return { index: -1, how: 'ambiguous' };
    }
  }
  // "5√3" untuk "5√3 N": satuan boleh tidak ditulis
  const bare = pick((o) => unitless(o) !== base(o) && unitless(o) === base(text));
  return bare.length === 1 ? { index: bare[0]!, how: 'exact' } : null;
}

/**
 * Contoh format tanpa membocorkan jawaban: bagian yang sama di semua pilihan dipertahankan, bagian yang berbeda
 * diganti "…" ("golongan …, periode …", "… mol"). null bila pilihannya tidak punya pola bersama.
 */
export function answerFormat(options: readonly string[]): string | null {
  if (options.length < 2) return null;
  const split = (s: string) => s.trim().split(/(\s+|,\s+)/);
  const parts = options.map(split);
  const n = parts[0]!.length;
  if (!parts.every((p) => p.length === n)) return null;
  const out = parts[0]!.map((tok, i) => (/^(\s+|,\s+)$/.test(tok) ? tok : parts.every((p) => p[i] === tok) ? tok : '…'));
  const pattern = out.join('').replace(/…(\s*…)+/g, '…');
  return pattern.replace(/[…\s,]/g, '') ? pattern : null;
}
