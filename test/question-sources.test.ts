import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { parse } from "yaml";
import { loadSourceMap, loadSources, openCredit } from "../src/catalog/question-sources.js";
import { matchOption } from "../src/assessment/evaluators/option-text.js";
import { questionSource } from "../src/catalog/projection.js";
import { BANK_OPEN } from "../scripts/catalog/pilot/bank-open.js";
import type { Question, Topic } from "../src/catalog/manifest.js";

const dir = resolve("catalog");
const sources = loadSources(dir), map = loadSourceMap(dir);
const load = <T>(sub: string) => readdirSync(join(dir, "manifest", sub)).map((f) => parse(readFileSync(join(dir, "manifest", sub, f), "utf8")) as T);

test("question sources: only CC BY books may be stored, each pinned to a commit with authors and a licence link", () => {
  for (const s of sources.values()) {
    if (s.policy !== "STORE") continue;
    assert.match(s.license ?? "", /^CC BY [34]\.0$/, s.key);
    assert.match(s.licenseUrl ?? "", /^https:\/\/creativecommons\.org\/licenses\/by\/[34]\.0\/$/, s.key);
    assert.match(s.commit ?? "", /^[0-9a-f]{40}$/, s.key);
    assert.ok(s.authors && s.repo?.startsWith("https://github.com/"), s.key);
  }
});

test("question source map: every visible concept is listed once and points only to storable sources", () => {
  const visible = load<Topic>("topics").flatMap((t) => t.concepts.filter((c) => !c.hidden).map((c) => c.code)).sort();
  assert.deepEqual(Object.keys(map.concepts).sort(), visible);
  for (const [code, entry] of Object.entries(map.concepts)) {
    assert.equal(entry.sections.length === 0, entry.fit === "NONE", code);
    for (const ref of entry.sections) {
      const [key, module] = ref.split(":") as [string, string];
      assert.equal(sources.get(key)?.policy, "STORE", `${code} → ${ref}`);
      assert.ok(map.sections[key]?.[module], `${code} → ${ref}: subbab tidak terdaftar`);
    }
  }
});

test("open question bank: each question sits on a mapped section and carries its credit to the learner", () => {
  const refs = BANK_OPEN.map((b) => `${b.q.open!.source}:${b.q.open!.module}#${b.q.open!.exercise}`);
  assert.equal(new Set(refs).size, refs.length, "soal sumber dipakai dua kali");
  for (const b of BANK_OPEN) assert.ok(map.concepts[b.at]?.sections.includes(`${b.q.open!.source}:${b.q.open!.module}`), `${b.at}: ${b.q.open!.source}:${b.q.open!.module} tidak ada di peta`);
  const stored = load<Question>("questions").filter((q) => q.provenance.source === "open:pilot");
  assert.equal(stored.length, BANK_OPEN.length);
  for (const q of stored) {
    const s = questionSource(q.provenance);
    assert.equal(s.kind, "OPEN", q.code);
    assert.ok(s.label.length <= 120 && s.kind === "OPEN" && s.credit.authors && s.credit.licenseUrl && s.credit.url, q.code);
  }
});

test("open question bank: options are hidden from learners, so every key is recognised when typed and no prompt refers to options", () => {
  for (const { at, q } of BANK_OPEN) {
    assert.equal(matchOption(q.o, q.o[q.a]!).index, q.a, `${at}: ${q.o[q.a]}`);
    assert.doesNotMatch(q.p, /berikut ini|di bawah ini|pernyataan (berikut|yang)|manakah/i, at);
  }
});

test("open credit refuses sources that may not be stored", () => {
  for (const source of ["CALC", "TIMSS", "INDOMMLU", "TIDAK_ADA"]) assert.throws(() => openCredit(sources, { source, module: "m1", exercise: "x" }), /tidak boleh disimpan|tidak ada/);
});
