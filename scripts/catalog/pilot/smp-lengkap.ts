import type { PilotCore, PilotQuestion, PilotSlide } from './types.js';
// Pelengkap SMP (1 Desember 2026), dari analisis kurikulum Matematika SMP di repo FE
// (docs/kurikulum/analisis-inti-matematika-smp-2026-11-24.md, usulan P1) dan bab buku IPA yang belum punya inti
// (IPA VIII edisi revisi 2024 Bab VII; IPA IX edisi revisi 2025 Bab 6). Kunci = "KODE_TOPIK:ID_INTI" di planned.ts.
// Soal disusun ulang bergaya asesmen Kurikulum Merdeka, bukan salinan soal resmi; kunci dan bahasa diperiksa guru.

const S = (h: string, t: string[], m?: [string, string][], tip?: string): PilotSlide => ({ h, t, ...(m ? { m } : {}), ...(tip ? { tip } : {}) });
const Q = (p: string, o: string[], a: number, why: string, d: 1 | 2 | 3 = 2): PilotQuestion => ({ p, o, a, why, d, src: 'KM' });
type Content = Pick<PilotCore, 'slides' | 'q' | 'min'>;
const K = (slides: [PilotSlide, PilotSlide], q: PilotQuestion[], min = 5): Content => ({ slides, q, min });

export const SMP_LENGKAP: Record<string, Content> = {
  // ---------- Matematika VII Bab 1 Bilangan Bulat (dua inti yang sebelumnya "Segera") ----------
  'MAT.C26.D.BILANGAN:GARIS': K([
    S('Bilangan bulat', ['Bilangan bulat terdiri dari bilangan **negatif**, **nol**, dan bilangan **positif**: …, −3, −2, −1, 0, 1, 2, 3, …', 'Bilangan negatif dipakai untuk hal di bawah titik nol: suhu −5 °C, kedalaman −20 m dari permukaan laut, atau saldo utang.'], [['bilangan bulat', '…, −2, −1, 0, 1, 2, …']]),
    S('Membandingkan di garis bilangan', ['Di garis bilangan, bilangan di **kanan selalu lebih besar** dari bilangan di kirinya.', 'Jadi −2 > −5, karena −2 lebih dekat ke nol dan letaknya di kanan −5.'], [['urutan', '−5 < −2 < 0 < 3']], 'Untuk bilangan negatif: makin besar angkanya, makin kecil nilainya.'),
  ], [
    Q('Bilangan bulat yang terletak di antara −3 dan 2 adalah …', ['−2, −1, 0, 1', '−3, −2, −1, 0, 1, 2', '−2, −1, 1', '−1, 0, 1'], 0, 'Di antara −3 dan 2 (tanpa −3 dan 2) ada −2, −1, 0, dan 1. Nol juga bilangan bulat.', 1),
    Q('Suhu kota A −6 °C, kota B −2 °C, kota C 3 °C, dan kota D −9 °C. Kota yang paling dingin adalah …', ['kota D', 'kota A', 'kota B', 'kota C'], 0, '−9 letaknya paling kiri di garis bilangan, jadi suhunya paling rendah.', 1),
    Q('Pernyataan yang benar adalah …', ['−5 < −2', '−5 > −2', '−1 < −4', '0 < −3'], 0, '−5 ada di kiri −2, jadi −5 lebih kecil dari −2.'),
    Q('Di garis bilangan, bilangan yang letaknya 4 langkah di kiri angka 1 adalah …', ['−3', '5', '−4', '3'], 0, 'Ke kiri berarti berkurang: 1 − 4 = −3.'),
  ], 4),
  'MAT.C26.D.BILANGAN:KALIBAGI': K([
    S('Aturan tanda perkalian', ['Kalikan angkanya seperti biasa, lalu tentukan tandanya.', 'Tanda **sama** menghasilkan positif; tanda **berbeda** menghasilkan negatif.'], [['(+) × (+)', '(+)'], ['(−) × (−)', '(+)'], ['(+) × (−)', '(−)']]),
    S('Pembagian memakai aturan yang sama', ['Pembagian bilangan bulat memakai aturan tanda yang sama dengan perkalian: (−48) : (−6) = 8 dan (−20) : 4 = −5.', 'Contoh konteks: suhu turun 3 °C setiap jam selama 5 jam, perubahannya 5 × (−3) = −15 °C.'], [['(−a) : (−b)', 'a : b'], ['(−a) : b', '−(a : b)']], 'Hitung banyaknya tanda negatif: genap berarti hasilnya positif, ganjil berarti negatif.'),
  ], [
    Q('Hasil dari (−6) × 4 adalah …', ['−24', '24', '−10', '−2'], 0, 'Tandanya berbeda, jadi hasilnya negatif: 6 × 4 = 24, menjadi −24.', 1),
    Q('Hasil dari (−48) : (−6) adalah …', ['8', '−8', '−42', '54'], 0, 'Tandanya sama, jadi hasilnya positif: 48 : 6 = 8.', 1),
    Q('Suhu di sebuah gudang pendingin turun 3 °C setiap jam selama 5 jam. Perubahan suhu seluruhnya adalah …', ['−15 °C', '15 °C', '−8 °C', '2 °C'], 0, 'Turun ditulis negatif: 5 × (−3) = −15 °C.'),
    Q('Hasil dari (−2) × (−3) × (−4) adalah …', ['−24', '24', '−9', '9'], 0, 'Ada tiga tanda negatif (ganjil), jadi hasilnya negatif: 2 × 3 × 4 = 24, menjadi −24.'),
  ], 4),
  // ---------- Matematika VII Bab 3 Rasio: aritmetika sosial (literasi finansial CP 2025) ----------
  'MAT.C26.D.RASIO:SOSIAL': K([
    S('Untung, rugi, dan diskon', ['**Untung** = harga jual − harga beli. **Rugi** = harga beli − harga jual.', 'Persentase untung atau rugi selalu dibandingkan dengan **harga beli**. Diskon 20% artinya kamu membayar 80% dari harga awal.'], [['% untung', 'untung : harga beli × 100%'], ['harga setelah diskon d%', 'harga × (100% − d%)']]),
    S('Bunga tunggal', ['Bunga tunggal dihitung dari tabungan awal (modal) saja, setiap tahun sama besar.', 'Untuk waktu dalam bulan, kalikan dengan bulan : 12. Contoh: Rp1.000.000 berbunga 6% per tahun selama 6 bulan → 1.000.000 × 6% × 6/12 = Rp30.000.'], [['bunga tunggal', 'modal × p% × t (tahun)']], 'Ubah bulan menjadi tahun dulu: 8 bulan = 8/12 tahun.'),
  ], [
    Q('Pedagang membeli 20 kg jeruk seharga Rp200.000 dan menjual semuanya seharga Rp240.000. Persentase untungnya adalah …', ['20%', '16,7%', '40%', '25%'], 0, 'Untung Rp40.000, lalu 40.000 : 200.000 × 100% = 20%. Persentase dibandingkan dengan harga beli, bukan harga jual.'),
    Q('Harga sepasang sepatu Rp350.000 dan mendapat diskon 20%. Harga yang dibayar adalah …', ['Rp280.000', 'Rp70.000', 'Rp330.000', 'Rp300.000'], 0, 'Diskon 20% × 350.000 = Rp70.000, jadi yang dibayar 350.000 − 70.000 = Rp280.000.', 1),
    Q('Rina menabung Rp2.000.000 dengan bunga tunggal 6% per tahun. Besar bunga setelah 8 bulan adalah …', ['Rp80.000', 'Rp120.000', 'Rp960.000', 'Rp96.000'], 0, '2.000.000 × 6% × 8/12 = 120.000 × 8/12 = Rp80.000.'),
    Q('Sebuah tas dibeli seharga Rp50.000 lalu dijual dengan rugi 10%. Harga jualnya adalah …', ['Rp45.000', 'Rp55.000', 'Rp40.000', 'Rp49.000'], 0, 'Rugi 10% × 50.000 = Rp5.000, jadi harga jual 50.000 − 5.000 = Rp45.000.'),
  ]),
  // ---------- Matematika VII Bab 5: hubungan antarsudut (dipecah dari "Sudut dan kesebangunan") ----------
  'MAT.C26.D.GEOMETRI:ANTARSUDUT': K([
    S('Pasangan sudut', ['**Berpelurus**: jumlahnya 180°. **Berpenyiku**: jumlahnya 90°.', '**Bertolak belakang**: dua sudut yang berhadapan di titik potong dua garis, besarnya **sama**.'], [['berpelurus', 'a + b = 180°'], ['berpenyiku', 'a + b = 90°']]),
    S('Dua garis sejajar dipotong garis lain', ['Sudut **sehadap** sama besar. Sudut **dalam berseberangan** dan **luar berseberangan** juga sama besar.', 'Sudut **dalam sepihak** (di sisi yang sama, di antara dua garis sejajar) jumlahnya 180°.'], [['sehadap', 'sama besar'], ['dalam sepihak', 'jumlah 180°']], 'Gambar huruf F (sehadap), Z (berseberangan), dan C/U (sepihak) untuk mengingatnya.'),
  ], [
    Q('Sudut A dan sudut B saling berpelurus. Jika besar sudut A = 115°, besar sudut B adalah …', ['65°', '25°', '115°', '245°'], 0, 'Berpelurus berarti jumlahnya 180°: 180° − 115° = 65°.', 1),
    Q('Dua sudut yang bertolak belakang besarnya (3x + 10)° dan (5x − 30)°. Nilai x adalah …', ['20', '10', '25', '40'], 0, 'Sudut bertolak belakang sama besar: 3x + 10 = 5x − 30, sehingga 40 = 2x dan x = 20.'),
    Q('Dua garis sejajar dipotong sebuah garis. Salah satu sudut dalam sepihak besarnya 72°. Besar pasangannya adalah …', ['108°', '72°', '18°', '288°'], 0, 'Sudut dalam sepihak jumlahnya 180°: 180° − 72° = 108°.'),
    Q('Penyiku sudut 34° adalah …', ['56°', '146°', '34°', '66°'], 0, 'Berpenyiku berarti jumlahnya 90°: 90° − 34° = 56°. 146° adalah pelurusnya.', 1),
  ], 4),
  // ---------- Himpunan (baru di CP 2025, elemen Aljabar; bekal relasi dan fungsi) ----------
  'MAT.C26.D.FUNGSI:HIMPUNAN': K([
    S('Himpunan dan anggotanya', ['**Himpunan** adalah kumpulan benda yang jelas siapa anggotanya, ditulis dengan kurung kurawal: A = {2, 3, 5, 7}.', 'n(A) adalah banyak anggota A. Untuk A di atas, n(A) = 4.'], [['banyak anggota', 'n(A)']]),
    S('Irisan, gabungan, dan diagram Venn', ['**Irisan** A ∩ B: anggota yang ada di A **dan** B. **Gabungan** A ∪ B: anggota yang ada di A **atau** B.', 'Di diagram Venn, irisan adalah daerah yang bertumpuk. Anggota irisan jangan dihitung dua kali.'], [['banyak anggota gabungan', 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)']], 'Isi daerah irisan di diagram Venn lebih dulu, baru daerah lainnya.'),
  ], [
    Q('A adalah himpunan bilangan prima yang kurang dari 10. Nilai n(A) adalah …', ['4', '5', '3', '9'], 0, 'Bilangan prima kurang dari 10 adalah 2, 3, 5, dan 7. Angka 1 bukan bilangan prima.', 1),
    Q('A = {1, 2, 3, 4, 5} dan B = {2, 4, 6, 8}. A ∩ B adalah …', ['{2, 4}', '{1, 2, 3, 4, 5, 6, 8}', '{1, 3, 5}', '{6, 8}'], 0, 'Irisan berisi anggota yang ada di kedua himpunan: 2 dan 4. {1, 2, 3, 4, 5, 6, 8} adalah gabungannya.', 1),
    Q('Dari 40 siswa, 25 siswa suka matematika, 20 siswa suka IPA, dan 10 siswa suka keduanya. Banyak siswa yang tidak suka keduanya adalah …', ['5', '15', '10', '0'], 0, 'Yang suka minimal satu: 25 + 20 − 10 = 35. Yang tidak suka keduanya: 40 − 35 = 5.'),
  ], 4),
  // ---------- Matematika VIII Bab 5 Persamaan Garis Lurus: koordinat, gradien, persamaan garis ----------
  'MAT.C26.D.FUNGSI:KARTESIUS': K([
    S('Titik di bidang koordinat', ['Titik ditulis (x, y): x adalah jarak mendatar dari sumbu y, y adalah jarak tegak dari sumbu x.', 'Kanan dan atas bernilai positif; kiri dan bawah bernilai negatif.'], [['titik', '(x, y)']]),
    S('Empat kuadran', ['Kuadran I (+, +), kuadran II (−, +), kuadran III (−, −), kuadran IV (+, −).', 'Jarak titik ke sumbu x adalah nilai mutlak y-nya; jarak ke sumbu y adalah nilai mutlak x-nya. Titik (2, −4) berjarak 4 satuan dari sumbu x.'], [['kuadran II', 'x < 0, y > 0']], 'Mulai dari titik (0, 0): geser mendatar dulu sejauh x, baru naik atau turun sejauh y.'),
  ], [
    Q('Titik P(−3, 5) terletak di kuadran …', ['II', 'I', 'III', 'IV'], 0, 'x negatif (kiri) dan y positif (atas): kuadran II.', 1),
    Q('Jarak titik A(2, −4) ke sumbu x adalah …', ['4 satuan', '2 satuan', '6 satuan', '−4 satuan'], 0, 'Jarak ke sumbu x dilihat dari y: |−4| = 4 satuan. Jarak tidak pernah negatif.'),
    Q('Sebuah titik bergerak dari (1, 2) sejauh 3 satuan ke kiri lalu 4 satuan ke atas. Posisi akhirnya adalah …', ['(−2, 6)', '(4, 6)', '(−2, −2)', '(4, −2)'], 0, 'Ke kiri mengurangi x: 1 − 3 = −2. Ke atas menambah y: 2 + 4 = 6.'),
  ], 4),
  'MAT.C26.D.FUNGSI:GRADIEN': K([
    S('Kemiringan garis', ['**Gradien** (m) menyatakan kemiringan garis: perubahan y dibagi perubahan x.', 'Garis naik ke kanan bergradien positif, turun ke kanan negatif, dan garis mendatar bergradien nol.'], [['gradien', 'm = (y₂ − y₁) : (x₂ − x₁)']]),
    S('Gradien dari persamaan', ['Pada garis y = mx + c, gradiennya langsung terbaca: m. Bentuk ax + by = c diubah dulu menjadi y = … .', 'Garis **sejajar** bergradien sama. Garis **tegak lurus**: m₁ × m₂ = −1.'], [['tegak lurus', 'm₁ × m₂ = −1']], 'Untuk ax + by = c, gradiennya −a/b.'),
  ], [
    Q('Gradien garis yang melalui titik (1, 2) dan (4, 11) adalah …', ['3', '1/3', '−3', '9'], 0, 'm = (11 − 2) : (4 − 1) = 9 : 3 = 3.'),
    Q('Gradien garis 2x + 4y = 8 adalah …', ['−1/2', '2', '−2', '1/2'], 0, '4y = −2x + 8, jadi y = −½x + 2. Gradiennya −1/2.'),
    Q('Garis yang tegak lurus garis bergradien 2/3 memiliki gradien …', ['−3/2', '3/2', '2/3', '−2/3'], 0, 'm₁ × m₂ = −1, jadi m₂ = −1 : (2/3) = −3/2.'),
  ], 4),
  'MAT.C26.D.FUNGSI:PGL': K([
    S('Menyusun persamaan garis', ['Jika gradien m dan satu titik (x₁, y₁) diketahui: y − y₁ = m(x − x₁), lalu rapikan menjadi y = mx + c.', 'Jika dua titik diketahui: cari gradiennya dulu, lalu pakai salah satu titik.'], [['garis melalui satu titik', 'y − y₁ = m(x − x₁)']]),
    S('Garis lurus dalam kehidupan', ['Biaya yang terdiri dari biaya tetap dan biaya per satuan membentuk garis lurus: y = (biaya per satuan) × x + (biaya tetap).', 'Contoh: taksi Rp7.000 untuk buka pintu ditambah Rp5.000 per km: y = 5.000x + 7.000.'], [['bentuk umum', 'y = mx + c']], 'c adalah nilai y saat x = 0, yaitu titik potong garis dengan sumbu y.'),
  ], [
    Q('Persamaan garis yang bergradien 2 dan melalui titik (1, 5) adalah …', ['y = 2x + 3', 'y = 2x + 5', 'y = 2x − 3', 'y = x + 4'], 0, 'y − 5 = 2(x − 1), jadi y = 2x − 2 + 5 = 2x + 3.'),
    Q('Persamaan garis yang melalui titik (0, 4) dan (2, 0) adalah …', ['y = −2x + 4', 'y = 2x + 4', 'y = −½x + 4', 'y = 2x − 4'], 0, 'm = (0 − 4) : (2 − 0) = −2, dan garis memotong sumbu y di 4: y = −2x + 4.'),
    Q('Persamaan garis yang sejajar y = 3x − 1 dan melalui titik (2, 1) adalah …', ['y = 3x − 5', 'y = 3x + 1', 'y = −⅓x + 5/3', 'y = 3x − 1'], 0, 'Sejajar berarti m = 3: y − 1 = 3(x − 2), jadi y = 3x − 5.'),
    Q('Tarif taksi Rp7.000 untuk buka pintu ditambah Rp5.000 per km. Ongkos perjalanan 8 km adalah …', ['Rp47.000', 'Rp40.000', 'Rp56.000', 'Rp35.000'], 0, 'y = 5.000 × 8 + 7.000 = 40.000 + 7.000 = Rp47.000.', 1),
  ]),
  // ---------- Keliling dan luas lingkaran (bekal busur–juring, tabung, dan kerucut) ----------
  'MAT.C26.D.PENGUKURAN:LINGKARAN': K([
    S('Keliling lingkaran', ['Keliling lingkaran selalu sekitar 3,14 kali diameternya. Bilangan itu disebut **π** (pi), biasanya dipakai 22/7 atau 3,14.', 'Diameter d = 2 × jari-jari r.'], [['keliling', 'K = 2πr = πd']]),
    S('Luas lingkaran', ['Luas lingkaran adalah π dikali kuadrat jari-jarinya.', 'Pakai π = 22/7 jika jari-jarinya kelipatan 7, dan π = 3,14 untuk bilangan lain.'], [['luas', 'L = πr²']], 'Hati-hati: kalau yang diketahui diameter, bagi dua dulu untuk mendapat jari-jari.'),
  ], [
    Q('Keliling lingkaran yang berjari-jari 7 cm (π = 22/7) adalah …', ['44 cm', '22 cm', '154 cm', '88 cm'], 0, 'K = 2 × 22/7 × 7 = 44 cm. 154 cm² adalah luasnya.', 1),
    Q('Luas lingkaran yang berdiameter 20 cm (π = 3,14) adalah …', ['314 cm²', '1.256 cm²', '62,8 cm²', '628 cm²'], 0, 'Jari-jari = 10 cm, jadi L = 3,14 × 10 × 10 = 314 cm². 1.256 cm² muncul kalau diameter dipakai sebagai jari-jari.'),
    Q('Sebuah roda berjari-jari 35 cm berputar 100 kali. Jarak yang ditempuh roda adalah …', ['220 m', '110 m', '22 m', '2.200 m'], 0, 'Satu putaran = keliling = 2 × 22/7 × 35 = 220 cm. 100 putaran = 22.000 cm = 220 m.'),
  ], 4),
  // ---------- Matematika VII Bab 6 Data dan Diagram; VIII Bab 6 Statistika ----------
  'MAT.C26.D.DATA:PENYAJIAN': K([
    S('Memilih diagram', ['**Diagram batang**: membandingkan banyak data antarkategori. **Diagram garis**: menunjukkan perubahan dari waktu ke waktu.', '**Diagram lingkaran**: menunjukkan bagian dari keseluruhan.'], [['tabel frekuensi', 'kategori → banyaknya']]),
    S('Menghitung diagram lingkaran', ['Satu lingkaran penuh = 360° = 100%.', 'Besar sudut juring sebuah kategori = frekuensinya dibagi jumlah seluruh data, dikali 360°.'], [['sudut juring', 'frekuensi : total × 360°'], ['persentase', 'frekuensi : total × 100%']], 'Cek: jumlah semua sudut juring harus 360°.'),
  ], [
    Q('Diagram yang paling tepat untuk menunjukkan perubahan suhu badan pasien dari jam ke jam adalah …', ['diagram garis', 'diagram lingkaran', 'piktogram', 'tabel turus'], 0, 'Perubahan dari waktu ke waktu paling jelas terlihat pada diagram garis.', 1),
    Q('Dari 36 siswa, 9 siswa memilih futsal sebagai ekstrakurikuler. Pada diagram lingkaran, besar sudut juring futsal adalah …', ['90°', '9°', '36°', '25°'], 0, '9 : 36 × 360° = ¼ × 360° = 90°.'),
    Q('Pada diagram lingkaran kegiatan 40 siswa, kegiatan pramuka sebesar 30%. Banyak siswa yang memilih pramuka adalah …', ['12', '30', '10', '28'], 0, '30% × 40 = 12 siswa.', 1),
  ], 4),
  'MAT.C26.D.DATA:SEBARAN': K([
    S('Jangkauan', ['Rata-rata belum menceritakan seluruh data. Data juga perlu dilihat **seberapa menyebar**.', '**Jangkauan** adalah selisih data terbesar dan data terkecil.'], [['jangkauan', 'data terbesar − data terkecil']]),
    S('Membandingkan sebaran', ['Dua kelompok bisa punya rata-rata sama tetapi sebarannya berbeda. Kelompok dengan jangkauan lebih kecil nilainya lebih seragam.', 'Contoh: 70, 72, 75, 78, 80 dan 50, 60, 75, 90, 100 sama-sama berata-rata 75, tetapi jangkauannya 10 dan 50.'], [['data seragam', 'jangkauan kecil']], 'Urutkan data dulu supaya data terbesar dan terkecil tidak terlewat.'),
  ], [
    Q('Jangkauan dari data 7, 4, 9, 6, 10, 5 adalah …', ['6', '10', '4', '7'], 0, 'Data terbesar 10 dan terkecil 4, jadi jangkauannya 10 − 4 = 6.', 1),
    Q('Nilai kelompok A: 70, 72, 75, 78, 80. Nilai kelompok B: 50, 60, 75, 90, 100. Pernyataan yang benar adalah …', ['Rata-rata keduanya sama, tetapi nilai kelompok B lebih menyebar.', 'Rata-rata kelompok B lebih besar karena ada nilai 100.', 'Nilai kelompok A lebih menyebar karena datanya rapat.', 'Kedua kelompok punya jangkauan yang sama.'], 0, 'Kedua rata-rata = 375 : 5 = 75. Jangkauan A = 10, jangkauan B = 50, jadi B lebih menyebar.'),
    Q('Dalam seminggu, suhu tertinggi di sebuah kota 32 °C dan jangkauan suhunya 9 °C. Suhu terendahnya adalah …', ['23 °C', '41 °C', '9 °C', '27 °C'], 0, 'Jangkauan = tertinggi − terendah, jadi terendah = 32 − 9 = 23 °C.'),
  ], 4),

  // ---------- IPA VIII Bab VII: tanah bagi kehidupan berkelanjutan ----------
  'BIO.C26.D.TANAH:PEMBENTUKAN': K([
    S('Tanah terbentuk dari pelapukan', ['Tanah berasal dari batuan yang lapuk selama ratusan sampai ribuan tahun.', 'Pelapukan **fisika** (panas–dingin, air membeku), **kimia** (air hujan melarutkan batuan), dan **biologi** (akar dan lumut memecah batuan).'], [['pembentuk tanah', 'batuan induk + iklim + organisme + waktu']]),
    S('Lapisan tanah', ['Dari atas ke bawah: **O** (serasah dan sisa makhluk hidup), **A** (tanah atas, kaya humus, paling subur), **B** (tanah bawah), **C** (batuan yang mulai lapuk), dan **R** (batuan induk).', 'Lapisan A tipis dan mudah hilang terbawa air, padahal di sanalah akar tanaman mengambil hara.'], [['urutan lapisan', 'O – A – B – C – R']], 'Warna tanah atas lebih gelap karena banyak humus.'),
  ], [
    Q('Lapisan tanah yang paling subur karena banyak mengandung humus adalah …', ['lapisan tanah atas (horizon A)', 'lapisan tanah bawah (horizon B)', 'lapisan batuan lapuk (horizon C)', 'lapisan batuan induk (horizon R)'], 0, 'Humus dari sisa makhluk hidup menumpuk di lapisan atas, sehingga lapisan A paling subur.', 1),
    Q('Akar pohon yang tumbuh di celah batu lama-kelamaan memecah batu itu. Peristiwa ini adalah contoh pelapukan …', ['biologi', 'kimia', 'fisika karena perubahan suhu', 'buatan manusia'], 0, 'Pelapukan oleh makhluk hidup (akar, lumut, hewan) disebut pelapukan biologi.'),
    Q('Urutan lapisan tanah dari permukaan ke dalam adalah …', ['O – A – B – C – R', 'R – C – B – A – O', 'A – O – B – R – C', 'O – B – A – C – R'], 0, 'Serasah (O) paling atas, lalu tanah atas (A), tanah bawah (B), batuan lapuk (C), dan batuan induk (R).'),
  ], 4),
  'BIO.C26.D.TANAH:KOMPOSISI': K([
    S('Isi tanah', ['Tanah berisi **mineral** (pasir, debu, liat), **bahan organik** (humus), **air**, dan **udara**.', 'Tanah **berpasir** cepat meloloskan air; tanah **liat** menahan air dan mudah becek. Tanah lempung (campuran) paling cocok untuk banyak tanaman.'], [['komponen tanah', 'mineral + humus + air + udara']]),
    S('Makhluk hidup di tanah', ['**Cacing tanah** membuat lubang sehingga tanah gembur dan udara masuk.', '**Bakteri dan jamur** menguraikan sisa makhluk hidup menjadi unsur hara. Bakteri Rhizobium di bintil akar kacang-kacangan mengikat nitrogen dari udara.'], [['dekomposer', 'sisa makhluk hidup → unsur hara']], 'Tanah yang banyak cacingnya biasanya tanah yang sehat.'),
  ], [
    Q('Peran cacing tanah bagi kesuburan tanah adalah …', ['membuat lubang sehingga tanah gembur dan udara dapat masuk', 'menghasilkan oksigen untuk akar tanaman', 'mengikat nitrogen dari udara', 'memakan akar tanaman yang sudah tua'], 0, 'Lubang cacing menggemburkan tanah dan membantu udara serta air masuk. Pengikat nitrogen adalah bakteri Rhizobium.', 1),
    Q('Jenis tanah yang paling cepat meloloskan air hujan adalah …', ['tanah berpasir', 'tanah liat', 'tanah lempung', 'tanah humus yang padat'], 0, 'Butiran pasir besar dan berongga, sehingga air cepat meresap ke bawah.'),
    Q('Makhluk hidup yang menguraikan sisa tumbuhan dan hewan menjadi unsur hara di dalam tanah adalah …', ['bakteri dan jamur', 'cacing dan semut', 'akar tanaman', 'lumut dan paku'], 0, 'Bakteri dan jamur adalah dekomposer: mereka mengubah sisa makhluk hidup menjadi unsur hara.'),
  ], 4),
  'BIO.C26.D.TANAH:KONSERVASI': K([
    S('Kerusakan tanah', ['**Erosi**: tanah atas terkikis air hujan atau angin, paling cepat di lereng yang gundul karena tidak ada akar yang mengikat tanah.', 'Tanah juga rusak oleh **pencemaran**: pupuk kimia dan pestisida berlebihan, serta sampah plastik yang tidak terurai.'], [['penyebab erosi', 'lahan gundul + air hujan deras']]),
    S('Menjaga tanah', ['**Terasering** (sengkedan) di lahan miring, **reboisasi**, menanam searah garis kontur, dan **mulsa** menutup permukaan tanah.', '**Rotasi tanaman** dan **pupuk organik** (kompos) menjaga kesuburan jangka panjang.'], [['terasering', 'lereng → undakan datar']], 'Pilih cara yang membuat air hujan meresap pelan, bukan mengalir deras membawa tanah.'),
  ], [
    Q('Petani di lereng gunung membuat undakan-undakan tanah yang datar untuk menanam padi. Teknik ini disebut …', ['terasering', 'reboisasi', 'rotasi tanaman', 'irigasi'], 0, 'Undakan (sengkedan) memperlambat aliran air sehingga tanah tidak terkikis: terasering.', 1),
    Q('Penyebab utama erosi di lereng yang gundul adalah …', ['tidak ada akar tanaman yang mengikat tanah, sehingga air hujan mudah mengikis tanah', 'tanah di lereng terlalu banyak mengandung humus', 'cacing tanah membuat terlalu banyak lubang', 'air hujan di lereng lebih asam'], 0, 'Akar tanaman mengikat tanah dan daun menahan air hujan; tanpa keduanya, tanah mudah terbawa air.'),
    Q('Tindakan yang paling menjaga kesuburan tanah dalam jangka panjang adalah …', ['menggilir jenis tanaman dan memberi kompos', 'memberi pupuk kimia sebanyak-banyaknya setiap musim', 'membakar sisa panen di lahan', 'menanam satu jenis tanaman terus-menerus'], 0, 'Rotasi tanaman dan kompos mengembalikan hara dan memperbaiki struktur tanah; pupuk kimia berlebihan dan pembakaran merusaknya.'),
  ], 4),

  // ---------- IPA IX Bab 6: isu-isu lingkungan ----------
  'BIO.C26.D.LINGKUNGAN:PENCEMARAN': K([
    S('Pencemaran air', ['Limbah pupuk atau deterjen yang masuk ke danau membuat alga tumbuh sangat cepat (**eutrofikasi**).', 'Saat alga mati dan membusuk, oksigen di air habis dan ikan ikut mati.'], [['eutrofikasi', 'pupuk → alga meledak → oksigen turun']]),
    S('Pencemaran udara', ['Gas **SO₂** dan **NO₂** dari pabrik dan kendaraan bereaksi dengan uap air menjadi **hujan asam** yang merusak tumbuhan dan bangunan.', 'Gas **CO** dari knalpot berbahaya karena mengikat hemoglobin, sehingga darah sulit membawa oksigen.'], [['hujan asam', 'SO₂ dan NO₂ + air']], 'Cari sumbernya dulu: limbah apa, dari mana, dan ke mana perginya.'),
  ], [
    Q('Limbah pupuk dari sawah masuk ke danau. Beberapa minggu kemudian permukaan danau tertutup alga dan banyak ikan mati. Peristiwa ini disebut …', ['eutrofikasi', 'hujan asam', 'efek rumah kaca', 'biomagnifikasi'], 0, 'Pupuk memicu alga tumbuh berlebihan; saat membusuk, oksigen habis dan ikan mati.'),
    Q('Gas pencemar yang dapat menyebabkan hujan asam adalah …', ['SO₂ dan NO₂', 'O₂ dan N₂', 'CO₂ dan uap air', 'CH₄ dan O₃'], 0, 'SO₂ dan NO₂ bereaksi dengan air di udara membentuk asam.', 1),
    Q('Gas dari knalpot kendaraan yang berbahaya karena mengikat hemoglobin darah adalah …', ['karbon monoksida (CO)', 'oksigen (O₂)', 'nitrogen (N₂)', 'uap air (H₂O)'], 0, 'CO terikat pada hemoglobin lebih kuat daripada oksigen, sehingga tubuh kekurangan oksigen.'),
  ], 4),
  'BIO.C26.D.LINGKUNGAN:IKLIM': K([
    S('Efek rumah kaca', ['Sinar Matahari menghangatkan permukaan Bumi. Sebagian panasnya dipantulkan kembali ke angkasa.', 'Gas rumah kaca (**CO₂**, **metana**) menahan sebagian panas itu. Makin banyak gasnya, makin panas Bumi: **pemanasan global**.'], [['sumber CO₂ terbesar', 'pembakaran bahan bakar fosil']]),
    S('Dampaknya', ['Suhu rata-rata naik, es di kutub mencair, dan **permukaan laut naik**.', 'Cuaca ekstrem (banjir, kemarau panjang) makin sering. **Cuaca** adalah keadaan udara harian; **iklim** adalah pola cuaca selama puluhan tahun.'], [['pemanasan global', 'gas rumah kaca ↑ → suhu ↑']], 'Hutan menyerap CO₂, jadi penebangan hutan ikut memperparah pemanasan global.'),
  ], [
    Q('Gas rumah kaca utama yang dihasilkan dari pembakaran bensin, solar, dan batu bara adalah …', ['karbon dioksida (CO₂)', 'oksigen (O₂)', 'nitrogen (N₂)', 'helium (He)'], 0, 'Bahan bakar fosil mengandung karbon; saat dibakar menghasilkan CO₂.', 1),
    Q('Salah satu dampak pemanasan global adalah …', ['naiknya permukaan air laut', 'bertambahnya lapisan es di kutub', 'turunnya suhu rata-rata Bumi', 'hilangnya musim hujan di seluruh dunia'], 0, 'Suhu naik membuat es mencair dan air laut memuai, sehingga permukaan laut naik.'),
    Q('Pernyataan yang benar tentang efek rumah kaca adalah …', ['gas tertentu di atmosfer menahan panas dari permukaan Bumi sehingga suhu Bumi naik', 'gas rumah kaca memantulkan semua sinar Matahari kembali ke angkasa', 'efek rumah kaca hanya terjadi di dalam rumah kaca tanaman', 'efek rumah kaca membuat lapisan ozon makin tebal'], 0, 'Gas rumah kaca menyerap dan menahan panas yang dipancarkan permukaan Bumi.'),
  ], 4),
  'BIO.C26.D.LINGKUNGAN:BERKELANJUTAN': K([
    S('Mengurangi sampah', ['Urutan terbaik: **reduce** (kurangi sejak awal), **reuse** (pakai ulang), lalu **recycle** (daur ulang).', 'Sampah organik seperti sisa makanan diolah menjadi **kompos**, bukan dibuang atau dibakar.'], [['urutan 3R', 'reduce → reuse → recycle']]),
    S('Jejak karbon', ['**Jejak karbon** adalah banyaknya CO₂ yang dihasilkan dari kegiatan kita.', 'Menguranginya: naik transportasi umum atau bersepeda, mematikan lampu yang tidak dipakai, dan tidak membuang-buang makanan.'], [['hidup berkelanjutan', 'memenuhi kebutuhan kini tanpa merusak masa depan']], 'Pilih tindakan yang mencegah sampah atau emisi muncul, bukan hanya membereskannya.'),
  ], [
    Q('Contoh tindakan **reduce** adalah …', ['membawa botol minum sendiri agar tidak membeli air kemasan', 'mengubah botol bekas menjadi pot tanaman', 'menjual kardus bekas ke pengepul untuk didaur ulang', 'membakar sampah plastik di halaman'], 0, 'Reduce berarti mencegah sampah muncul. Pot dari botol adalah reuse, kardus ke pengepul adalah recycle.', 1),
    Q('Cara paling tepat mengolah sampah sisa makanan di rumah adalah …', ['dijadikan kompos', 'dibakar bersama plastik', 'dibuang ke sungai', 'dicampur dengan sampah plastik'], 0, 'Sampah organik terurai menjadi kompos yang menyuburkan tanah.'),
    Q('Kebiasaan yang paling mengurangi jejak karbon harian seorang siswa adalah …', ['naik sepeda atau angkutan umum ke sekolah', 'diantar mobil pribadi setiap hari', 'membiarkan lampu kamar menyala saat pergi', 'membeli makanan baru setiap kali bosan'], 0, 'Bersepeda dan angkutan umum menghasilkan CO₂ jauh lebih sedikit per orang.'),
  ], 4),
};
