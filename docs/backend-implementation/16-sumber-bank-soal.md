# Sumber bank soal dan petanya ke inti

Diperiksa 1 Januari 2027. Rilis BE dan FE harus bersamaan (FE lebih dulu atau sekaligus): tanpa FE baru, soal adaptasi tampil
sebagai "Soal IntiBelajar", dan itu melanggar syarat atribusi CC BY.

| Berkas | Isi |
|---|---|
| `catalog/question-sources.yaml` | 24 sumber: lisensi, penulis, versi (commit) yang diperiksa, dan `policy` |
| `catalog/question-source-map.yaml` | 425 inti → subbab sumber yang cocok (501 subbab) |
| `scripts/catalog/pilot/bank-open.ts` | Batch 1: 97 soal adaptasi untuk 63 inti |
| `test/question-sources.test.ts` | Menjaga registri, peta, dan bank tetap konsisten |

## Aturan

- **STORE** (CC BY, 16 buku): boleh diterjemahkan, diadaptasi, dan disimpan. Atribusi tampil di layar soal: judul, penulis,
  lisensi, tautan, dan keterangan bahwa soalnya diadaptasi.
- **REFERENCE** (TKA, buku SIBI, OpenStax Calculus, IndoMMLU): hanya rujukan level, format, dan cakupan. Jangan salin soalnya.
- **ASK** (TIMSS, PISA, NAEP, naskah UN): perlu izin tertulis atau kepastian lisensi dulu.
- Banyak buku OpenStax pindah ke CC BY-NC-SA pada Maret–April 2026. Ambil soal **hanya dari commit di registri**, bukan dari
  situsnya atau cabang `main`.
- `openCredit()` menolak sumber yang bukan STORE, jadi soal dari sumber lain tidak bisa masuk katalog lewat generator.

## Peta

`FULL` 354 inti, `PARTIAL` 36, `NONE` 35. Pemetaan dilakukan per subbab dari judul dan pembacaan sebagian soalnya, jadi guru
tetap perlu menilai kecocokan tiap soal. Inti `NONE` perlu soal tulisan tim: kebumian, antariksa, dan kimia hijau; zat aditif dan
adiktif; pengelolaan limbah; serta kalkulus lanjut (sumber terbuka untuk kalkulus berlisensi nonkomersial).

## Menambah soal

1. Cari inti di `question-source-map.yaml`, lalu buka modulnya: `<repo>/blob/<commit>/modules/<modul>/index.cnxml`.
2. Tambahkan `O(...)` di `bank-open.ts` dengan id soal aslinya. Hitung ulang kuncinya; kunci sumber bisa keliru
   (contoh: median di `STA:m79605` tertulis 13,5, seharusnya 12,5).
3. Opsi tidak tampil ke siswa dan jawabannya diketik. Soal harus bisa dijawab dari teksnya saja dan kuncinya pendek.
4. `npm run catalog:pilot && npm run catalog:lint && npx tsx --test test/question-sources.test.ts`.
5. Guru memeriksa (`npm run catalog:scope-sheet`) lalu menandatangani lingkupnya. Isi yang berubah membatalkan tanda tangan lama.
