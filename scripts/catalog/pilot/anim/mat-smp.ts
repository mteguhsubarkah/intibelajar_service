// Adegan animasi materi Matematika SMP (kelas 7–9), satu per inti. Angka dan contoh mengikuti slide materinya
// (scripts/catalog/pilot/smp-mat.ts dan smp-lengkap.ts) supaya animasi menjelaskan hal yang sama dengan teksnya.
// Tiap adegan: daftar langkah { say, go(S, v) } untuk SCENE() di runtime.ts. Panggung 320×180.
export interface SceneDef { slide: 0 | 1; label: string; js: string; height?: number }
const sc = (slide: 0 | 1, label: string, js: string, height?: number): SceneDef => ({ slide, label, js, ...(height ? { height } : {}) });

export const MAT_SMP_SCENES: Record<string, SceneDef> = {
  // ================= Bilangan dan operasi =================
  'MAT.C26.D.BILANGAN:GARIS': sc(1, 'Animasi: membandingkan bilangan bulat di garis bilangan', String.raw`[
{say:'Garis bilangan: nol di tengah, negatif di kiri, positif di kanan.',go:function(S,v){var C=S.C;v.X=S.nline(-6,6,105,30,290);S.arrow(150,52,50,52,{stroke:C.red});S.t(100,44,'makin kecil',{fill:C.red,'font-size':11});S.arrow(170,52,270,52,{stroke:C.green});S.t(220,44,'makin besar',{fill:C.green,'font-size':11})}},
{say:'Letakkan −5 dan −2 di garis bilangan.',go:function(S,v){var C=S.C;S.circ(v.X(-5),105,6,{fill:C.orange});S.t(v.X(-5),88,'−5',{fill:C.orange,'font-weight':700});S.circ(v.X(-2),105,6,{fill:C.blue});S.t(v.X(-2),88,'−2',{fill:C.blue,'font-weight':700})}},
{say:'−2 ada di kanan −5, jadi −2 lebih besar: −5 < −2.',go:function(S,v){var C=S.C;S.hop(v.X(-5),v.X(-2),98,26,{stroke:C.green});S.t(160,150,'−5 < −2',{'font-size':18,'font-weight':700})}},
{say:'Urutan dari kecil ke besar: −5 < −2 < 0 < 3.',go:function(S,v){var C=S.C;S.circ(v.X(3),105,6,{fill:C.green});S.t(v.X(3),88,'3',{fill:C.green,'font-weight':700});S.t(160,172,'−5 < −2 < 0 < 3',{'font-size':13,fill:C.mut})}}
]`),
  'MAT.C26.D.BILANGAN:BULAT': sc(1, 'Animasi: selisih suhu dari −3 °C ke 4 °C', String.raw`[
{say:'Suhu awal −3 °C.',go:function(S,v){var C=S.C;v.X=S.nline(-5,5,120,30,290);S.circ(v.X(-3),120,6,{fill:C.blue});S.t(v.X(-3),103,'−3 °C',{fill:C.blue,'font-weight':700})}},
{say:'Suhu naik sampai 4 °C. Berapa derajat kenaikannya?',go:function(S,v){var C=S.C;S.circ(v.X(4),120,6,{fill:C.red});S.t(v.X(4),103,'4 °C',{fill:C.red,'font-weight':700});S.hop(v.X(-3),v.X(4),112,62,{stroke:C.orange})}},
{say:'Dari −3 ke 0 ada 3 langkah, dari 0 ke 4 ada 4 langkah.',go:function(S,v){var C=S.C;S.hop(v.X(-3),v.X(0),142,-18,{stroke:C.purple});S.t((v.X(-3)+v.X(0))/2,166,'3',{fill:C.purple,'font-weight':700});S.hop(v.X(0),v.X(4),142,-18,{stroke:C.green});S.t((v.X(0)+v.X(4))/2,166,'4',{fill:C.green,'font-weight':700})}},
{say:'4 − (−3) = 4 + 3 = 7 °C. Mengurangi bilangan negatif sama dengan menambah.',go:function(S,v){S.t(160,34,'4 − (−3) = 4 + 3 = 7',{'font-size':17,'font-weight':700})}}
]`),
  'MAT.C26.D.BILANGAN:KALIBAGI': sc(0, 'Animasi: perkalian bilangan bulat sebagai lompatan', String.raw`[
{say:'3 × 4: empat lompatan +3 ke kanan, sampai 12.',go:function(S,v){var C=S.C;v.X=S.nline(-12,12,90,22,298,3);for(var i=0;i<4;i++)S.hop(v.X(3*i),v.X(3*i+3),82,20,{stroke:C.green});S.t(v.X(12),62,'12',{fill:C.green,'font-weight':700})}},
{say:'4 × (−3): empat lompatan −3 ke kiri, sampai −12.',go:function(S,v){var C=S.C;for(var i=0;i<4;i++)S.hop(v.X(-3*i),v.X(-3*i-3),82,20,{stroke:C.red});S.t(v.X(-12),62,'−12',{fill:C.red,'font-weight':700})}},
{say:'Tanda sama menghasilkan positif, tanda berbeda menghasilkan negatif.',go:function(S,v){var C=S.C;S.t(60,140,'(+)(+) = +',{fill:C.green,'font-size':13,'font-weight':700});S.t(160,140,'(−)(−) = +',{fill:C.green,'font-size':13,'font-weight':700});S.t(260,140,'(+)(−) = −',{fill:C.red,'font-size':13,'font-weight':700})}},
{say:'Pembagian memakai aturan yang sama: (−48) : (−6) = 8.',go:function(S,v){S.t(160,168,'(−48) : (−6) = 8    (−20) : 4 = −5',{'font-size':12})}}
]`),
  'MAT.C26.D.BILANGAN:C1': sc(0, 'Animasi: membandingkan pecahan dan desimal di garis bilangan', String.raw`[
{say:'Pecahan dan desimal sama-sama bilangan rasional. Garis bilangannya kita perbesar supaya selisih kecil terlihat.',go:function(S,v){var C=S.C;v.ln=function(lo,y){var X=function(x){return 30+(x-lo)*260};S.line(24,y,296,y,{stroke:C.mut,'stroke-width':1.5,still:1});for(var i=0;i<=20;i++){var x=lo+i*0.05,big=i%10===0,mid=i%5===0,h=big?6:mid?5:3;S.line(X(x),y-h,X(x),y+h,{stroke:C.mut,'stroke-width':big?1.5:1,still:1});if(mid)S.t(X(x),y+18,String(Math.round(x*100)/100).replace('-','−').replace('.',','),{'font-size':10,fill:C.mut,still:1})}return X};v.A=v.ln(-1,58);v.B=v.ln(0,124)}},
{say:'Letakkan −3/4 = −0,75 dan −0,7.',go:function(S,v){var C=S.C;S.circ(v.A(-0.75),58,5,{fill:C.orange});S.t(v.A(-0.75)-4,46,'−3/4',{fill:C.orange,'font-weight':700,'text-anchor':'end'});S.circ(v.A(-0.7),58,5,{fill:C.blue});S.t(v.A(-0.7)+4,46,'−0,7',{fill:C.blue,'font-weight':700,'text-anchor':'start'})}},
{say:'−0,75 lebih ke kiri, jadi −3/4 < −0,7.',go:function(S,v){S.t(160,22,'−3/4 < −0,7',{'font-size':15,'font-weight':700})}},
{say:'Begitu juga 0,45 lebih kiri dari 1/2 = 0,5, jadi 0,45 < 1/2.',go:function(S,v){var C=S.C;S.circ(v.B(0.45),124,5,{fill:C.purple});S.t(v.B(0.45)-4,112,'0,45',{fill:C.purple,'font-weight':700,'text-anchor':'end'});S.circ(v.B(0.5),124,5,{fill:C.green});S.t(v.B(0.5)+4,112,'1/2',{fill:C.green,'font-weight':700,'text-anchor':'start'});S.t(160,170,'0,45 < 1/2',{'font-size':15,'font-weight':700})}}
]`),
  'MAT.C26.D.BILANGAN:C2': sc(0, 'Animasi: 2 pangkat 4 sebagai perkalian berulang', String.raw`[
{say:'2⁴ artinya 2 dikalikan dengan dirinya sebanyak 4 kali.',go:function(S,v){S.t(160,30,'2⁴ = 2 × 2 × 2 × 2',{'font-size':17,'font-weight':700})}},
{say:'2 × 2 = 4.',go:function(S,v){var C=S.C;v.grid=function(n,cols,col){v.g&&v.g.remove();v.g=S.g();for(var i=0;i<n;i++)S.el('circle',{cx:160+((i%cols)-(cols-1)/2)*16,cy:110+(Math.floor(i/cols)-(n/cols-1)/2)*16,r:6,fill:col},v.g)};v.grid(4,2,C.blue);v.lab=S.t(160,170,'2 × 2 = 4',{'font-size':13,fill:C.blue})}},
{say:'4 × 2 = 8.',go:function(S,v){var C=S.C;v.grid(8,4,C.purple);v.lab.textContent='4 × 2 = 8';S.color(v.lab,C.purple)}},
{say:'8 × 2 = 16, jadi 2⁴ = 16.',go:function(S,v){var C=S.C;v.grid(16,4,C.orange);v.lab.textContent='8 × 2 = 16, jadi 2⁴ = 16';S.color(v.lab,C.orange);v.lab.setAttribute('font-weight',700)}},
{say:'Basis sama dikali: pangkatnya dijumlah. 2³ × 2⁴ = 2⁷.',go:function(S,v){var C=S.C;S.rect(196,40,116,26,{fill:C.soft3,stroke:C.green});S.t(254,58,'2³ × 2⁴ = 2⁷',{'font-weight':700,fill:C.green})}}
]`),
  'MAT.C26.D.BILANGAN:PECAHAN': sc(0, 'Animasi: 2/3 + 1/4 dengan pita pecahan', String.raw`[
{say:'2/3: pita dibagi 3, diarsir 2.',go:function(S,v){var C=S.C;for(var i=0;i<3;i++)S.rect(40+i*80,24,80,26,{fill:i<2?C.soft2:'#fff',stroke:C.orange});S.t(20,42,'2/3',{'font-weight':700,fill:C.orange})}},
{say:'1/4: pita dibagi 4, diarsir 1.',go:function(S,v){var C=S.C;for(var i=0;i<4;i++)S.rect(40+i*60,64,60,26,{fill:i<1?C.soft:'#fff',stroke:C.blue});S.t(20,82,'1/4',{'font-weight':700,fill:C.blue})}},
{say:'Samakan penyebut: potong keduanya menjadi 12 bagian. 2/3 = 8/12 dan 1/4 = 3/12.',go:function(S,v){var C=S.C;for(var i=1;i<12;i++){S.line(40+i*20,24,40+i*20,50,{stroke:C.orange,'stroke-width':1,'stroke-dasharray':'2 2'});S.line(40+i*20,64,40+i*20,90,{stroke:C.blue,'stroke-width':1,'stroke-dasharray':'2 2'})}S.t(300,42,'8/12',{fill:C.orange,'font-size':11});S.t(300,82,'3/12',{fill:C.blue,'font-size':11})}},
{say:'Jumlahkan bagian yang diarsir: 8/12 + 3/12 = 11/12.',go:function(S,v){var C=S.C;for(var i=0;i<12;i++)S.rect(40+i*20,112,20,26,{fill:i<8?C.soft2:i<11?C.soft:'#fff',stroke:C.ink,'stroke-width':1});S.t(160,162,'8/12 + 3/12 = 11/12',{'font-size':15,'font-weight':700})}}
]`),
  'MAT.C26.D.BILANGAN:ILMIAH': sc(0, 'Animasi: menulis 3.000.000 dalam notasi ilmiah', String.raw`[
{say:'Tulis 3.000.000. Komanya ada di paling kanan.',go:function(S,v){var C=S.C;v.x=function(i){return 70+i*28};'3000000'.split('').forEach(function(d,i){S.t(v.x(i),80,d,{'font-size':22,'font-weight':700})});S.circ(v.x(6)+14,84,3,{fill:C.orange})}},
{say:'Geser koma ke kiri sampai tinggal satu angka di depannya: 6 langkah.',go:function(S,v){var C=S.C;for(var i=6;i>0;i--){S.hop(v.x(i)+14,v.x(i-1)+14,92,-14,{stroke:C.orange});S.t(v.x(i)-0,112,String(7-i),{fill:C.orange,'font-size':11})}S.circ(v.x(0)+14,84,3,{fill:C.orange})}},
{say:'Koma bergeser 6 kali ke kiri, jadi 3.000.000 = 3 × 10⁶.',go:function(S,v){S.t(160,150,'3.000.000 = 3 × 10⁶',{'font-size':18,'font-weight':700})}},
{say:'Bilangan yang sangat kecil: koma digeser ke kanan, pangkatnya negatif. 0,00045 = 4,5 × 10⁻⁴.',go:function(S,v){var C=S.C;S.t(160,30,'0,00045 = 4,5 × 10⁻⁴',{'font-size':14,fill:C.purple,'font-weight':700})}}
]`),

  // ================= Rasio, skala, dan laju =================
  'MAT.C26.D.RASIO:C1': sc(0, 'Animasi: harga beras naik bersama beratnya', String.raw`[
{say:'1 kg beras harganya Rp13.000.',go:function(S,v){var C=S.C;v.b=function(k,col){var h=k*13*1.6,x=50+(k-1)*48;S.rect(x,150-h,30,h,{fill:col,stroke:'none'});S.t(x+15,150-h-6,'Rp'+(13*k)+' rb',{'font-size':10,fill:C.ink,halo:1});S.t(x+15,166,k+' kg',{'font-size':10,fill:C.mut})};S.line(12,150,300,150,{stroke:C.mut,'stroke-width':1.5,still:1});S.t(17,166,'0',{'font-size':10,fill:C.mut,still:1});v.b(1,C.soft)}},
{say:'2 kg: beratnya dua kali, harganya juga dua kali, Rp26.000.',go:function(S,v){v.b(2,S.C.soft)}},
{say:'5 kg: Rp65.000. Perbandingannya tetap: Rp13.000 per kg.',go:function(S,v){v.b(5,S.C.soft2)}},
{say:'Ujung-ujung batangnya segaris lurus dari nol: tanda perbandingan senilai.',go:function(S,v){var C=S.C;S.draw(S.line(17,150,257,46,{stroke:C.orange,'stroke-dasharray':'5 4','stroke-width':2}));S.t(130,28,'2 : 5 = 26.000 : 65.000',{'font-size':12,'font-weight':700})}}
]`),
  'MAT.C26.D.RASIO:WAKTU': sc(0, 'Animasi: tangga satuan waktu jam, menit, detik', String.raw`[
{say:'Tangga satuan waktu: jam di atas, lalu menit, lalu detik.',go:function(S,v){var C=S.C;[['jam',40,30],['menit',120,80],['detik',200,130]].forEach(function(b){S.rect(b[1],b[2],70,30,{fill:C.soft,stroke:C.blue});S.t(b[1]+35,b[2]+20,b[0],{'font-weight':700})})}},
{say:'Turun satu anak tangga: kali 60. 1 jam = 60 menit.',go:function(S,v){var C=S.C;S.draw(S.arrow(110,46,140,76,{stroke:C.green}));S.t(150,52,'× 60',{fill:C.green,'font-weight':700})}},
{say:'Turun lagi: 60 menit × 60 = 3.600 detik.',go:function(S,v){var C=S.C;S.draw(S.arrow(190,96,220,126,{stroke:C.green}));S.t(232,102,'× 60',{fill:C.green,'font-weight':700});S.t(250,30,'1 jam = 3.600 detik',{'font-size':12,'font-weight':700})}},
{say:'Naik anak tangga: dibagi 60. 90 menit = 90 : 60 = 1,5 jam.',go:function(S,v){var C=S.C;S.draw(S.arrow(120,98,76,64,{stroke:C.red}));S.t(86,96,': 60',{fill:C.red,'font-weight':700});S.t(110,172,'90 menit = 1,5 jam',{'font-size':12})}}
]`),
  'MAT.C26.D.RASIO:PANJANG': sc(0, 'Animasi: tangga satuan panjang dari km sampai mm', String.raw`[
{say:'Tangga satuan panjang: km paling atas, mm paling bawah.',go:function(S,v){var C=S.C;v.u=['km','hm','dam','m','dm','cm','mm'];v.p=function(i){return[22+i*42,26+i*20]};v.u.forEach(function(u,i){var p=v.p(i);S.rect(p[0],p[1],40,18,{fill:C.soft,stroke:C.blue,still:1});S.t(p[0]+20,p[1]+13,u,{'font-size':11,'font-weight':700,still:1})});v.m=S.circ(v.p(0)[0]+20,v.p(0)[1]-6,5,{fill:C.orange})}},
{say:'Turun satu anak tangga = dikali 10.',go:function(S,v){var C=S.C;S.move(v.m,42,20);S.t(v.p(1)[0]+48,v.p(1)[1]-6,'× 10',{fill:C.green,'font-size':11,'font-weight':700})}},
{say:'Dari km ke m turun 3 anak tangga: × 10 × 10 × 10 = × 1.000.',go:function(S,v){var C=S.C;S.move(v.m,84,40);S.t(250,40,'1 km = 1.000 m',{'font-weight':700})}},
{say:'Naik tangga = dibagi 10. Dari cm ke km naik 5 anak tangga: dibagi 100.000.',go:function(S,v){var C=S.C;S.t(160,172,'250.000 cm : 100.000 = 2,5 km',{'font-size':13,'font-weight':700,fill:C.purple})}}
]`),
  'MAT.C26.D.RASIO:C2': sc(1, 'Animasi: dari jarak di peta ke jarak sebenarnya', String.raw`[
{say:'Di peta, jarak dua kota 4 cm.',go:function(S,v){var C=S.C;S.rect(16,30,128,110,{fill:'#f0fdf4',stroke:C.green});S.circ(36,110,5,{fill:C.red});S.circ(124,110,5,{fill:C.red});S.t(36,128,'A',{'font-size':10});S.t(124,128,'B',{'font-size':10});S.draw(S.line(36,96,124,96,{stroke:C.ink}));S.t(80,88,'4 cm',{'font-weight':700})}},
{say:'Skala 1 : 500.000 artinya 1 cm di peta = 500.000 cm sebenarnya.',go:function(S,v){var C=S.C;S.t(80,22,'skala 1 : 500.000',{fill:C.blue,'font-weight':700})}},
{say:'Jarak sebenarnya = 4 × 500.000 = 2.000.000 cm.',go:function(S,v){var C=S.C;S.draw(S.arrow(150,96,300,96,{stroke:C.orange,'stroke-width':3}),900);S.t(225,86,'2.000.000 cm',{'font-weight':700,fill:C.orange})}},
{say:'Ubah ke km: 2.000.000 : 100.000 = 20 km.',go:function(S,v){var C=S.C;S.t(225,124,'= 20 km',{'font-size':18,'font-weight':700})}}
]`),
  'MAT.C26.D.RASIO:LAJU': sc(1, 'Animasi: bus menempuh 90 km dalam 2 jam', String.raw`[
{say:'Bus berangkat. Jarak yang akan ditempuh 90 km.',go:function(S,v){var C=S.C;S.line(30,120,290,120,{stroke:C.mut,'stroke-width':3,still:1});[0,45,90].forEach(function(k,i){S.line(30+i*130,114,30+i*130,126,{stroke:C.mut,still:1});S.t(30+i*130,142,k+' km',{'font-size':10,fill:C.mut,still:1})});v.bus=S.g();S.el('rect',{x:16,y:96,width:30,height:18,rx:4,fill:C.blue},v.bus);S.el('circle',{cx:23,cy:116,r:3,fill:C.ink},v.bus);S.el('circle',{cx:39,cy:116,r:3,fill:C.ink},v.bus)}},
{say:'Setelah 1 jam, bus sudah menempuh 45 km.',go:function(S,v){S.move(v.bus,130,0,900);S.t(160,80,'1 jam',{'font-weight':700,fill:S.C.orange})}},
{say:'Setelah 2 jam, bus sampai di 90 km.',go:function(S,v){S.move(v.bus,130,0,900);S.t(290,80,'2 jam',{'font-weight':700,fill:S.C.orange})}},
{say:'v = s : t = 90 : 2 = 45 km/jam. Setiap jam bus menempuh 45 km.',go:function(S,v){S.t(160,36,'v = 90 km : 2 jam = 45 km/jam',{'font-size':15,'font-weight':700})}}
]`),
  'MAT.C26.D.RASIO:SOSIAL': sc(0, 'Animasi: untung dan persentase untung', String.raw`[
{say:'Harga beli Rp200.000.',go:function(S,v){var C=S.C;S.to(S.rect(40,34,0,26,{fill:C.soft,stroke:C.blue}),{width:180});S.t(20,52,'beli',{'font-size':11,fill:C.blue});S.t(130,52,'Rp200.000',{'font-size':11})}},
{say:'Harga jual Rp240.000.',go:function(S,v){var C=S.C;S.to(S.rect(40,78,0,26,{fill:C.soft2,stroke:C.orange}),{width:216});S.t(20,96,'jual',{'font-size':11,fill:C.orange});S.t(130,96,'Rp240.000',{'font-size':11})}},
{say:'Selisihnya adalah untung: Rp40.000.',go:function(S,v){var C=S.C;S.rect(220,78,36,26,{fill:C.soft3,stroke:C.green,'stroke-width':2});S.t(238,122,'untung',{fill:C.green,'font-size':11,'font-weight':700});S.t(238,136,'Rp40.000',{fill:C.green,'font-size':11})}},
{say:'Persen untung dibandingkan harga beli: 40.000 : 200.000 × 100% = 20%.',go:function(S,v){S.t(160,166,'40.000 : 200.000 × 100% = 20%',{'font-size':14,'font-weight':700})}}
]`),
  'MAT.C26.D.RASIO:BERBALIK': sc(0, 'Animasi: pekerja dan lama pekerjaan, hasil kalinya tetap', String.raw`[
{say:'6 pekerja selesai dalam 10 hari: 6 × 10 = 60 hari-kerja.',go:function(S,v){var C=S.C;S.rect(30,34,60,120,{fill:C.soft,stroke:C.blue});S.t(60,170,'6 pekerja',{'font-size':10});S.t(18,96,'10 hari',{'font-size':10,transform:'rotate(-90 18 96)'});S.t(60,98,'60',{'font-size':16,'font-weight':700,fill:C.blue})}},
{say:'Pekerjanya dua kali lipat: 12 pekerja.',go:function(S,v){var C=S.C;v.r=S.rect(130,94,120,0,{fill:C.soft2,stroke:C.orange});S.to(v.r,{height:60});S.t(190,170,'12 pekerja',{'font-size':10})}},
{say:'Pekerjaannya sama, 60 hari-kerja, jadi waktunya 60 : 12 = 5 hari.',go:function(S,v){var C=S.C;S.t(268,128,'5 hari',{'font-size':10});S.t(190,130,'60',{'font-size':16,'font-weight':700,fill:C.orange})}},
{say:'Satu naik, satu turun, hasil kalinya tetap: berbalik nilai.',go:function(S,v){S.t(200,40,'6 × 10 = 12 × 5',{'font-size':15,'font-weight':700})}}
]`),

  // ================= Pola, bentuk aljabar & persamaan =================
  'MAT.C26.D.ALJABAR:C1': sc(0, 'Animasi: pola 3, 7, 11, 15 dan rumus 4n − 1', String.raw`[
{say:'Pola 3, 7, 11, 15, …',go:function(S,v){var C=S.C;[3,7,11,15].forEach(function(x,i){S.t(50+i*70,70,String(x),{'font-size':20,'font-weight':700})})}},
{say:'Setiap suku bertambah 4.',go:function(S,v){var C=S.C;for(var i=0;i<3;i++){S.hop(56+i*70,114+i*70,48,18,{stroke:C.orange});S.t(85+i*70,26,'+4',{fill:C.orange,'font-weight':700})}}},
{say:'Suku ke-n: 4 dikali n, lalu dikurangi 1.',go:function(S,v){var C=S.C;[1,2,3,4].forEach(function(n,i){S.t(50+i*70,104,'n = '+n,{'font-size':10,fill:C.mut});S.t(50+i*70,122,'4×'+n+'−1',{'font-size':11,fill:C.blue})})}},
{say:'Rumusnya 4n − 1. Suku ke-10 = 4 × 10 − 1 = 39.',go:function(S,v){S.t(160,160,'Uₙ = 4n − 1   →   U₁₀ = 39',{'font-size':15,'font-weight':700})}}
]`),
  'MAT.C26.D.ALJABAR:C2': sc(0, 'Animasi: persamaan dan pertidaksamaan', String.raw`[
{say:'Persamaan x + 4 = 9: kedua ruas seimbang.',go:function(S,v){var C=S.C;S.line(160,40,160,70,{stroke:C.mut,still:1});v.beam=S.line(80,40,240,40,{stroke:C.ink,'stroke-width':3,still:1});S.t(100,32,'x + 4',{'font-size':15,'font-weight':700,fill:C.blue});S.t(220,32,'9',{'font-size':15,'font-weight':700,fill:C.orange})}},
{say:'Kurangi kedua ruas dengan 4: x = 5. Satu nilai saja.',go:function(S,v){var C=S.C;S.t(160,92,'x = 9 − 4 = 5',{'font-size':15,'font-weight':700})}},
{say:'Pertidaksamaan x + 4 > 9: penyelesaiannya x > 5.',go:function(S,v){var C=S.C;v.X=S.nline(0,10,140,40,280);S.circ(v.X(5),140,6,{fill:'#fff',stroke:C.blue,'stroke-width':2.5});S.draw(S.arrow(v.X(5)+8,140,288,140,{stroke:C.blue,'stroke-width':4}))}},
{say:'Lingkaran kosong: 5 tidak termasuk. Semua bilangan di kanan 5 termasuk.',go:function(S,v){var C=S.C;S.t(v.X(5),122,'x > 5',{fill:C.blue,'font-weight':700})}}
]`),
  'MAT.C26.D.ALJABAR:LINEAR': sc(0, 'Animasi: menyelesaikan 2x + 7 = 19 langkah demi langkah', String.raw`[
{say:'Persamaan 2x + 7 = 19.',go:function(S,v){S.t(160,40,'2x + 7 = 19',{'font-size':20,'font-weight':700})}},
{say:'Kurangi kedua ruas dengan 7: 2x = 12.',go:function(S,v){var C=S.C;S.t(60,72,'− 7',{fill:C.red,'font-size':12});S.t(262,72,'− 7',{fill:C.red,'font-size':12});S.t(160,80,'2x = 12',{'font-size':20,'font-weight':700})}},
{say:'Bagi kedua ruas dengan 2: x = 6.',go:function(S,v){var C=S.C;S.t(60,112,': 2',{fill:C.purple,'font-size':12});S.t(262,112,': 2',{fill:C.purple,'font-size':12});S.t(160,120,'x = 6',{'font-size':20,'font-weight':700,fill:C.blue})}},
{say:'Cek: 2 × 6 + 7 = 19. Benar!',go:function(S,v){var C=S.C;S.t(160,162,'2 × 6 + 7 = 19 ✓',{'font-size':15,fill:C.green,'font-weight':700})}}
]`),

  // ================= Relasi, fungsi linear, dan SPLDV =================
  'MAT.C26.D.FUNGSI:HIMPUNAN': sc(1, 'Animasi: diagram Venn 40 siswa', String.raw`[
{say:'Semesta: 40 siswa dalam satu kelas.',go:function(S,v){var C=S.C;S.rect(14,14,292,152,{fill:'#fff',stroke:C.mut});S.t(26,30,'S',{fill:C.mut,'font-weight':700});S.t(292,30,'40',{fill:C.mut})}},
{say:'A: 25 siswa suka matematika. B: 20 siswa suka IPA.',go:function(S,v){var C=S.C;S.circ(125,92,58,{fill:C.blue,'fill-opacity':0.15,stroke:C.blue,'stroke-width':2});S.circ(195,92,58,{fill:C.orange,'fill-opacity':0.15,stroke:C.orange,'stroke-width':2});S.t(56,48,'A (25)',{fill:C.blue,'font-weight':700});S.t(264,48,'B (20)',{fill:C.orange,'font-weight':700})}},
{say:'Irisan: 10 siswa suka keduanya. Isi irisan lebih dulu.',go:function(S,v){S.t(160,98,'10',{'font-size':18,'font-weight':700,fill:S.C.purple})}},
{say:'Hanya A: 25 − 10 = 15. Hanya B: 20 − 10 = 10.',go:function(S,v){var C=S.C;S.t(102,98,'15',{'font-size':18,'font-weight':700,fill:C.blue});S.t(218,98,'10',{'font-size':18,'font-weight':700,fill:C.orange})}},
{say:'Yang tidak suka keduanya: 40 − (15 + 10 + 10) = 5.',go:function(S,v){var C=S.C;S.t(282,156,'5',{'font-size':18,'font-weight':700,fill:C.green})}}
]`),
  'MAT.C26.D.FUNGSI:C1': sc(0, 'Animasi: fungsi f(x) = 2x + 1 memasangkan domain ke kodomain', String.raw`[
{say:'f(x) = 2x + 1. Domainnya 1, 2, 3.',go:function(S,v){var C=S.C;S.el('ellipse',{cx:70,cy:100,rx:36,ry:60,fill:C.soft,stroke:C.blue});S.el('ellipse',{cx:250,cy:100,rx:36,ry:68,fill:C.soft2,stroke:C.orange});[1,2,3].forEach(function(x,i){S.t(70,70+i*30,String(x),{'font-size':14,'font-weight':700})});[3,5,7,8].forEach(function(y,i){S.t(250,62+i*28,String(y),{'font-size':14,'font-weight':700})});S.t(160,26,'f(x) = 2x + 1',{'font-size':15,'font-weight':700})}},
{say:'f(1) = 2 × 1 + 1 = 3.',go:function(S,v){S.draw(S.arrow(82,66,236,58,{stroke:S.C.purple}))}},
{say:'f(2) = 5 dan f(3) = 7.',go:function(S,v){var C=S.C;S.draw(S.arrow(82,96,236,86,{stroke:C.purple}));S.draw(S.arrow(82,126,236,114,{stroke:C.purple}))}},
{say:'Setiap anggota domain punya tepat satu pasangan: itulah fungsi. Range-nya {3, 5, 7}; angka 8 tidak terpakai.',go:function(S,v){S.t(160,172,'range = {3, 5, 7}',{'font-size':13,fill:S.C.mut})}}
]`),
  'MAT.C26.D.FUNGSI:KARTESIUS': sc(0, 'Animasi: menempatkan titik di bidang koordinat Kartesius', String.raw`[
{say:'Mulai dari titik asal (0, 0).',go:function(S,v){var C=S.C;v.A=S.axes(-4,4,160,95,18);S.circ(160,95,4,{fill:C.ink})}},
{say:'Titik (3, 2): geser 3 ke kanan, lalu naik 2.',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.draw(S.arrow(X(0),Y(0),X(3),Y(0),{stroke:C.orange,'stroke-width':2.5}));S.draw(S.arrow(X(3),Y(0),X(3),Y(2),{stroke:C.blue,'stroke-width':2.5}));S.circ(X(3),Y(2),5,{fill:C.green});S.t(X(3)+16,Y(2)-6,'(3, 2)',{'font-size':11,'font-weight':700})}},
{say:'Titik (−2, −3): geser 2 ke kiri, lalu turun 3.',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.draw(S.arrow(X(0),Y(0),X(-2),Y(0),{stroke:C.orange,'stroke-width':2.5}));S.draw(S.arrow(X(-2),Y(0),X(-2),Y(-3),{stroke:C.blue,'stroke-width':2.5}));S.circ(X(-2),Y(-3),5,{fill:C.red});S.t(X(-2)-26,Y(-3)+4,'(−2, −3)',{'font-size':11,'font-weight':700})}},
{say:'Empat kuadran: I (+, +), II (−, +), III (−, −), IV (+, −).',go:function(S,v){var C=S.C;[['I',282,40],['II',38,40],['III',38,160],['IV',282,160]].forEach(function(q){S.t(q[1],q[2],q[0],{fill:C.purple,'font-size':14,'font-weight':700})})}}
]`),
  'MAT.C26.D.FUNGSI:GRADIEN': sc(0, 'Animasi: gradien sebagai perubahan y dibagi perubahan x', String.raw`[
{say:'Garis melalui titik (1, 1) dan (3, 5).',go:function(S,v){var C=S.C;v.A=S.axes(0,6,60,160,22);var X=v.A.X,Y=v.A.Y;S.draw(S.line(X(0),Y(-1),X(3.5),Y(6),{stroke:C.ink}));S.circ(X(1),Y(1),4,{fill:C.ink});S.circ(X(3),Y(5),4,{fill:C.ink});S.t(X(1)-6,Y(1)-6,'(1, 1)',{'font-size':10,'text-anchor':'end',halo:1});S.t(X(3)-22,Y(5)+2,'(3, 5)',{'font-size':10})}},
{say:'Ke kanan 2: perubahan x = 3 − 1 = 2.',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.draw(S.arrow(X(1),Y(1),X(3),Y(1),{stroke:C.orange,'stroke-width':2.5}));S.t(X(2),Y(1)+15,'Δx = 2',{fill:C.orange,'font-weight':700,'font-size':10})}},
{say:'Naik 4: perubahan y = 5 − 1 = 4.',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.draw(S.arrow(X(3),Y(1),X(3),Y(5),{stroke:C.blue,'stroke-width':2.5}));S.t(X(3)+28,Y(3),'Δy = 4',{fill:C.blue,'font-weight':700,'font-size':11})}},
{say:'Gradien m = Δy : Δx = 4 : 2 = 2. Garis naik ke kanan, gradiennya positif.',go:function(S,v){S.t(250,60,'m = 4 : 2 = 2',{'font-size':16,'font-weight':700})}}
]`),
  'MAT.C26.D.FUNGSI:PGL': sc(1, 'Animasi: tarif taksi sebagai garis lurus', String.raw`[
{say:'Buka pintu Rp7.000: itulah ongkos saat 0 km, titik potong sumbu y.',go:function(S,v){var C=S.C;v.X=function(k){return 40+k*30};v.Y=function(r){return 160-r*2.6};S.arrow(40,160,300,160,{stroke:C.mut,still:1});S.arrow(40,160,40,20,{stroke:C.mut,still:1});S.t(292,174,'km',{'font-size':10,fill:C.mut,still:1});S.t(52,24,'ribu Rp',{'font-size':10,fill:C.mut,still:1,'text-anchor':'start'});S.circ(v.X(0),v.Y(7),5,{fill:C.orange});S.t(v.X(0)-8,v.Y(7)+4,'7.000',{'font-size':11,fill:C.orange,'font-weight':700,'text-anchor':'end'})}},
{say:'Setiap 1 km bertambah Rp5.000.',go:function(S,v){var C=S.C;S.draw(S.path('M'+v.X(0)+' '+v.Y(7)+' H'+v.X(1)+' V'+v.Y(12),{stroke:C.blue,'stroke-width':2.5}));S.t(v.X(1)+6,v.Y(8),'+5.000',{'font-size':10,fill:C.blue,'font-weight':700,'text-anchor':'start'})}},
{say:'Garisnya: y = 5.000x + 7.000.',go:function(S,v){var C=S.C;S.draw(S.line(v.X(0),v.Y(7),v.X(8),v.Y(47),{stroke:C.ink,'stroke-width':2.5}),900);S.t(140,40,'y = 5.000x + 7.000',{'font-size':14,'font-weight':700})}},
{say:'Untuk 8 km: 5.000 × 8 + 7.000 = Rp47.000.',go:function(S,v){var C=S.C;S.line(v.X(8),160,v.X(8),v.Y(47),{stroke:C.purple,'stroke-dasharray':'4 3','stroke-width':1.5});S.circ(v.X(8),v.Y(47),5,{fill:C.purple});S.t(v.X(8)-6,v.Y(47)-10,'Rp47.000',{'font-size':11,fill:C.purple,'font-weight':700})}}
]`),
  'MAT.C26.D.FUNGSI:C2': sc(1, 'Animasi: penyelesaian SPLDV sebagai titik potong dua garis', String.raw`[
{say:'Garis pertama: x + y = 10.',go:function(S,v){var C=S.C;v.A=S.axes(0,10,40,165,13);var X=v.A.X,Y=v.A.Y;S.draw(S.line(X(0),Y(10),X(10),Y(0),{stroke:C.blue,'stroke-width':2.5}));S.t(X(1)+30,Y(10)+8,'x + y = 10',{fill:C.blue,'font-size':11,'font-weight':700})}},
{say:'Garis kedua: x − y = 2.',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.draw(S.line(X(2),Y(0),X(10),Y(8),{stroke:C.orange,'stroke-width':2.5}));S.t(X(10)-4,Y(8)-8,'x − y = 2',{fill:C.orange,'font-size':11,'font-weight':700})}},
{say:'Titik potongnya (6, 4) ada di kedua garis.',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.circ(X(6),Y(4),6,{fill:C.green});S.t(X(6)+26,Y(4)+14,'(6, 4)',{'font-weight':700,fill:C.green})}},
{say:'Cek: 6 + 4 = 10 dan 6 − 4 = 2. Jadi x = 6 dan y = 4.',go:function(S,v){S.t(250,70,'6 + 4 = 10 ✓',{'font-size':12,'font-weight':700});S.t(250,90,'6 − 4 = 2 ✓',{'font-size':12,'font-weight':700})}}
]`),
  'MAT.C26.D.FUNGSI:ELIMINASI': sc(0, 'Animasi: metode eliminasi pada x + y = 10 dan x − y = 2', String.raw`[
{say:'Dua persamaan: x + y = 10 dan x − y = 2.',go:function(S,v){S.t(160,40,'x + y = 10',{'font-size':18,'font-weight':700});S.t(160,70,'x − y = 2',{'font-size':18,'font-weight':700});S.line(100,82,220,82,{stroke:S.C.ink,still:1});S.t(84,72,'+',{'font-size':18,'font-weight':700})}},
{say:'Jumlahkan: +y dan −y saling menghilangkan.',go:function(S,v){var C=S.C;S.draw(S.line(150,36,178,24,{stroke:C.red,'stroke-width':2.5}));S.draw(S.line(150,66,178,54,{stroke:C.red,'stroke-width':2.5}))}},
{say:'Tinggal 2x = 12, jadi x = 6.',go:function(S,v){var C=S.C;S.t(160,106,'2x = 12  →  x = 6',{'font-size':18,'font-weight':700,fill:C.blue})}},
{say:'Masukkan x = 6 ke x + y = 10: y = 4.',go:function(S,v){var C=S.C;S.t(160,146,'6 + y = 10  →  y = 4',{'font-size':16,'font-weight':700,fill:C.orange})}}
]`),

  // ================= Sudut, kesebangunan & Pythagoras =================
  'MAT.C26.D.GEOMETRI:ANTARSUDUT': sc(1, 'Animasi: sudut sehadap, berseberangan, dan sepihak', String.raw`[
{say:'Dua garis sejajar dipotong satu garis.',go:function(S,v){var C=S.C;S.line(20,60,300,60,{stroke:C.ink,still:1});S.line(20,130,300,130,{stroke:C.ink,still:1});S.line(110,20,210,170,{stroke:C.mut,still:1});v.P1=[136.7,60];v.P2=[183.3,130];v.sec=function(P,a0,a1,col,lab){var r=20,f=function(a){return[P[0]+r*Math.cos(a*Math.PI/180),P[1]-r*Math.sin(a*Math.PI/180)]},p=f(a0),q=f(a1),m=f((a0+a1)/2);S.el('path',{d:'M'+P[0]+' '+P[1]+' L'+p[0]+' '+p[1]+' A'+r+' '+r+' 0 0 0 '+q[0]+' '+q[1]+' Z',fill:col,'fill-opacity':0.35,stroke:col},v.sg);var t=S.el('text',{x:P[0]+(m[0]-P[0])*2.1,y:P[1]+(m[1]-P[1])*2.1+4,'text-anchor':'middle','font-size':11,'font-weight':700,fill:col},v.sg);t.textContent=lab};v.clear=function(){v.sg&&v.sg.remove();v.sg=S.g()}}},
{say:'Sudut sehadap sama besar: letaknya sama di tiap perpotongan.',go:function(S,v){var C=S.C;v.clear();v.sec(v.P1,123.7,180,C.orange,'56°');v.sec(v.P2,123.7,180,C.orange,'56°')}},
{say:'Sudut dalam berseberangan juga sama besar: di antara garis sejajar, di sisi yang berlawanan.',go:function(S,v){var C=S.C;v.clear();v.sec(v.P1,303.7,360,C.blue,'56°');v.sec(v.P2,123.7,180,C.blue,'56°')}},
{say:'Sudut dalam sepihak: di sisi yang sama, jumlahnya 124° + 56° = 180°.',go:function(S,v){var C=S.C;v.clear();v.sec(v.P1,180,303.7,C.green,'124°');v.sec(v.P2,123.7,180,C.green,'56°');S.t(262,100,'124° + 56° = 180°',{'font-size':11,'font-weight':700,fill:C.green})}}
]`),
  'MAT.C26.D.GEOMETRI:C1': sc(1, 'Animasi: foto 4 × 6 diperbesar menjadi 8 × 12', String.raw`[
{say:'Foto berukuran 4 cm × 6 cm.',go:function(S,v){var C=S.C;S.rect(40,90,40,60,{fill:C.soft,stroke:C.blue});S.t(60,166,'4',{'font-size':11});S.t(30,124,'6',{'font-size':11})}},
{say:'Diperbesar dua kali: 8 cm × 12 cm.',go:function(S,v){var C=S.C;var r=S.rect(150,150,0,0,{fill:C.soft2,stroke:C.orange});S.to(r,{y:30,width:80,height:120},900);S.t(190,166,'8',{'font-size':11});S.t(140,94,'12',{'font-size':11})}},
{say:'Sudutnya tetap siku-siku, dan sisi-sisinya sebanding: 8/4 = 12/6 = 2.',go:function(S,v){S.t(270,80,'8/4 = 2',{'font-size':13,'font-weight':700});S.t(270,100,'12/6 = 2',{'font-size':13,'font-weight':700})}},
{say:'Faktor skalanya 2: kedua foto sebangun.',go:function(S,v){S.t(270,130,'sebangun',{'font-size':14,'font-weight':700,fill:S.C.green})}}
]`),
  'MAT.C26.D.GEOMETRI:C2': sc(0, 'Animasi: teorema Pythagoras dengan persegi pada sisi segitiga', String.raw`[
{say:'Segitiga siku-siku dengan sisi tegak 3 dan 4.',go:function(S,v){var C=S.C;S.path('M130 79 L130 118 L182 118 Z',{fill:'#fff',stroke:C.ink});S.path('M130 110 h8 v8',{stroke:C.ink,'stroke-width':1});S.t(137,102,'3',{'font-weight':700,'font-size':11});S.t(158,114,'4',{'font-weight':700,'font-size':11})}},
{say:'Persegi di sisi 3 luasnya 9; di sisi 4 luasnya 16.',go:function(S,v){var C=S.C;S.rect(91,79,39,39,{fill:C.soft,stroke:C.blue,rx:0});S.t(110.5,103,'9',{fill:C.blue,'font-weight':700,'font-size':14});S.rect(130,118,52,52,{fill:C.soft2,stroke:C.orange,rx:0});S.t(156,149,'16',{fill:C.orange,'font-weight':700,'font-size':14})}},
{say:'Persegi di sisi miring luasnya 25 = 9 + 16.',go:function(S,v){var C=S.C;S.path('M130 79 L182 118 L221 66 L169 27 Z',{fill:C.soft3,stroke:C.green});S.t(175.5,77,'25',{fill:C.green,'font-weight':700,'font-size':16})}},
{say:'a² + b² = c²: 3² + 4² = 5², jadi sisi miringnya 5.',go:function(S,v){S.t(270,100,'3² + 4² = 5²',{'font-size':15,'font-weight':700});S.t(270,122,'9 + 16 = 25',{'font-size':12,fill:S.C.mut})}}
]`),
  'MAT.C26.D.GEOMETRI:KONGRUEN': sc(0, 'Animasi: kongruen dan sebangun', String.raw`[
{say:'Dua segitiga ini sama bentuk dan sama ukurannya.',go:function(S,v){var C=S.C;S.path('M40 140 L110 140 L60 80 Z',{fill:C.soft,stroke:C.blue});v.t2=S.g();S.el('path',{d:'M150 140 L220 140 L170 80 Z',fill:C.soft2,stroke:C.orange,'fill-opacity':0.8,'stroke-width':2},v.t2)}},
{say:'Geser segitiga kedua: tepat menutupi yang pertama. Keduanya kongruen.',go:function(S,v){S.move(v.t2,-110,0,1000);S.t(75,165,'kongruen',{'font-weight':700,fill:S.C.green})}},
{say:'Segitiga ketiga bentuknya sama tetapi lebih besar: sebangun, tidak kongruen.',go:function(S,v){var C=S.C;S.path('M170 150 L282 150 L202 54 Z',{fill:C.soft3,stroke:C.green});S.t(226,170,'sebangun (× 1,6)',{'font-weight':700,fill:C.purple,'font-size':11})}},
{say:'Yang kongruen pasti sebangun, tetapi yang sebangun belum tentu kongruen.',go:function(S,v){S.t(160,26,'kongruen ⊂ sebangun',{'font-size':14,'font-weight':700})}}
]`),

  // ================= Lingkaran, bangun ruang & transformasi =================
  'MAT.C26.D.PENGUKURAN:LINGKARAN': sc(0, 'Animasi: keliling lingkaran digelindingkan satu putaran', String.raw`[
{say:'Lingkaran dengan diameter d.',go:function(S,v){var C=S.C;S.line(10,140,310,140,{stroke:C.mut,still:1});v.w=S.g();S.el('circle',{cx:40,cy:120,r:20,fill:C.soft,stroke:C.blue,'stroke-width':2},v.w);S.el('line',{x1:20,y1:120,x2:60,y2:120,stroke:C.orange,'stroke-width':2},v.w);S.el('circle',{cx:40,cy:140,r:3.5,fill:C.red},v.w);v.dl=S.t(40,92,'d',{fill:C.orange,'font-weight':700})}},
{say:'Gelindingkan satu putaran penuh di atas garis. Titik merah kembali menyentuh garis.',go:function(S,v){var C=S.C;v.dl.remove();S.tw(1800,function(p){v.w.setAttribute('transform','translate('+(125.66*p)+' 0) rotate('+(360*p)+' 40 120)')});S.draw(S.line(40,140,165.66,140,{stroke:C.blue,'stroke-width':4}),1800)},ms:3400},
{say:'Panjang lintasannya lebih dari 3 kali diameter: sekitar 3,14 × d.',go:function(S,v){var C=S.C;[0,1,2].forEach(function(i){S.line(40+i*40,154,80+i*40,154,{stroke:i%2?C.orange:C.purple,'stroke-width':4});S.t(60+i*40,170,'d',{'font-size':11,'font-weight':700,fill:i%2?C.orange:C.purple})});S.line(160,154,165.66,154,{stroke:C.green,'stroke-width':4});S.t(170,170,'+ sedikit',{'font-size':10,fill:C.green,'text-anchor':'start'})}},
{say:'Itulah π: keliling = π × d = 2 × π × r.',go:function(S,v){S.t(250,60,'K = π × d = 2πr',{'font-size':15,'font-weight':700});S.t(250,80,'π ≈ 3,14 ≈ 22/7',{'font-size':12,fill:S.C.mut})}}
]`),
  'MAT.C26.D.PENGUKURAN:C1': sc(1, 'Animasi: pengaruh skala pada luas dan volume', String.raw`[
{say:'Persegi bersisi 1: luasnya 1.',go:function(S,v){var C=S.C;S.rect(20,120,30,30,{fill:C.soft,stroke:C.blue,rx:0});S.t(35,166,'sisi 1',{'font-size':10})}},
{say:'Sisinya dikali 2: luasnya menjadi 4 kali.',go:function(S,v){var C=S.C;for(var i=0;i<2;i++)for(var j=0;j<2;j++)S.rect(70+i*30,90+j*30,30,30,{fill:C.soft2,stroke:C.orange,rx:0});S.t(100,166,'sisi 2 → luas 4',{'font-size':10})}},
{say:'Sisinya dikali 3: luasnya menjadi 9 kali, yaitu 3².',go:function(S,v){var C=S.C;for(var i=0;i<3;i++)for(var j=0;j<3;j++)S.rect(150+i*30,60+j*30,30,30,{fill:C.soft3,stroke:C.green,rx:0});S.t(195,166,'sisi 3 → luas 9',{'font-size':10})}},
{say:'Untuk volume, faktornya dipangkat tiga: kubus 2 cm bervolume 8 cm³, kubus 4 cm bervolume 64 cm³.',go:function(S,v){S.t(160,30,'luas × k²    volume × k³',{'font-size':15,'font-weight':700})}}
]`),
  'MAT.C26.D.PENGUKURAN:C2': sc(0, 'Animasi: translasi dan refleksi segitiga', String.raw`[
{say:'Segitiga di kuadran I, titiknya (1, 1), (3, 1), (1, 2).',go:function(S,v){var C=S.C;v.A=S.axes(-4,4,160,95,18);var X=v.A.X,Y=v.A.Y;v.d='M'+X(1)+' '+Y(1)+' L'+X(3)+' '+Y(1)+' L'+X(1)+' '+Y(2)+' Z';S.path(v.d,{fill:C.soft,stroke:C.blue})}},
{say:'Translasi (−4, 1): setiap titik bergeser 4 ke kiri dan 1 ke atas.',go:function(S,v){var C=S.C;var g=S.g();S.el('path',{d:v.d,fill:C.soft2,stroke:C.orange,'stroke-width':2},g);S.move(g,-72,-18,1000);S.t(v.A.X(-2),v.A.Y(3)-6,'translasi',{'font-size':10,fill:C.orange,'font-weight':700})}},
{say:'Refleksi terhadap sumbu x: (x, y) menjadi (x, −y).',go:function(S,v){var C=S.C,X=v.A.X,Y=v.A.Y;S.path('M'+X(1)+' '+Y(-1)+' L'+X(3)+' '+Y(-1)+' L'+X(1)+' '+Y(-2)+' Z',{fill:C.soft3,stroke:C.green});S.line(X(3),Y(1),X(3),Y(-1),{stroke:C.green,'stroke-dasharray':'3 3','stroke-width':1});S.t(X(3)+30,Y(-2),'refleksi',{'font-size':10,fill:C.green,'font-weight':700})}},
{say:'Bentuk dan ukuran segitiga tidak berubah; hanya letaknya yang pindah.',go:function(S,v){}}
]`),
  'MAT.C26.D.PENGUKURAN:JARING': sc(0, 'Animasi: jaring-jaring kubus dari 6 persegi', String.raw`[
{say:'Kubus punya 6 sisi berbentuk persegi.',go:function(S,v){var C=S.C;S.path('M30 70 L70 70 L70 110 L30 110 Z M30 70 L48 52 L88 52 L70 70 M88 52 L88 92 L70 110',{fill:C.soft,stroke:C.blue})}},
{say:'Gunting dan buka sisi-sisinya…',go:function(S,v){var C=S.C;v.sq=function(x,y,n){S.rect(x,y,30,30,{fill:C.soft2,stroke:C.orange,rx:0});S.t(x+15,y+20,String(n),{'font-size':12,'font-weight':700})};v.sq(170,30,1);v.sq(170,60,2);v.sq(170,90,3);v.sq(170,120,4)}},
{say:'…hingga menjadi jaring-jaring: 6 persegi yang kongruen.',go:function(S,v){v.sq(140,60,5);v.sq(200,60,6)}},
{say:'Luas permukaan kubus = 6 × s². Sisi 3 cm: 6 × 9 = 54 cm².',go:function(S,v){S.t(270,110,'L = 6s²',{'font-size':15,'font-weight':700})}}
]`),
  'MAT.C26.D.PENGUKURAN:JURING': sc(0, 'Animasi: busur dan juring sebanding dengan sudut pusat', String.raw`[
{say:'Satu putaran penuh = 360°.',go:function(S,v){var C=S.C;S.circ(100,95,60,{fill:'#fff',stroke:C.ink,'stroke-width':2});S.circ(100,95,3,{fill:C.ink})}},
{say:'Sudut pusat 90° = 90/360 = 1/4 putaran.',go:function(S,v){var C=S.C;S.path('M100 95 L160 95 A60 60 0 0 0 100 35 Z',{fill:C.soft2,stroke:C.orange});S.t(116,84,'90°',{'font-weight':700,fill:C.orange})}},
{say:'Panjang busur = 1/4 keliling lingkaran.',go:function(S,v){var C=S.C;S.draw(S.path('M160 95 A60 60 0 0 0 100 35',{stroke:C.blue,'stroke-width':5}));S.t(150,40,'busur',{fill:C.blue,'font-weight':700,'font-size':11})}},
{say:'Luas juring = 1/4 luas lingkaran. Untuk r = 14 cm: busur 22 cm, juring 154 cm².',go:function(S,v){S.t(245,80,'busur = ¼ × 2πr',{'font-size':12,'font-weight':700});S.t(245,100,'juring = ¼ × πr²',{'font-size':12,'font-weight':700})}}
]`),

  // ================= Data dan peluang =================
  'MAT.C26.D.DATA:PENYAJIAN': sc(1, 'Animasi: membuat diagram lingkaran dari data 36 siswa', String.raw`[
{say:'Data 36 siswa: futsal 9, voli 6, basket 12, pramuka 9.',go:function(S,v){var C=S.C;v.cols=[C.orange,C.blue,C.green,C.purple];[['futsal',9],['voli',6],['basket',12],['pramuka',9]].forEach(function(d,i){S.rect(196,30+i*24,12,12,{fill:v.cols[i],stroke:'none'});S.t(214,40+i*24,d[0]+': '+d[1],{'text-anchor':'start','font-size':12})});S.circ(95,95,62,{fill:'#fff',stroke:C.line});v.sec=function(a0,a1,col){var f=function(a){return[95+62*Math.cos((a-90)*Math.PI/180),95+62*Math.sin((a-90)*Math.PI/180)]},p=f(a0),q=f(a1);S.path('M95 95 L'+p[0]+' '+p[1]+' A62 62 0 '+(a1-a0>180?1:0)+' 1 '+q[0]+' '+q[1]+' Z',{fill:col,stroke:'#fff','fill-opacity':0.85})}}},
{say:'Futsal: 9 : 36 × 360° = 90°.',go:function(S,v){v.sec(0,90,v.cols[0]);S.t(260,150,'9/36 × 360° = 90°',{'font-size':11,'font-weight':700})}},
{say:'Voli 60°, basket 120°, pramuka 90°.',go:function(S,v){v.sec(90,150,v.cols[1]);v.sec(150,270,v.cols[2]);v.sec(270,360,v.cols[3])}},
{say:'Jumlah semua sudut 90° + 60° + 120° + 90° = 360°.',go:function(S,v){S.t(250,172,'jumlah = 360°',{'font-size':12,fill:S.C.green,'font-weight':700})}}
]`),
  'MAT.C26.D.DATA:C1': sc(1, 'Animasi: mean dan median saat ada pencilan', String.raw`[
{say:'Gaji lima orang: 3, 3, 4, 4, dan 30 juta.',go:function(S,v){var C=S.C;v.X=function(x){return 24+x*9};S.line(18,120,300,120,{stroke:C.mut,'stroke-width':1.5,still:1});[0,5,10,15,20,25,30].forEach(function(x){S.line(v.X(x),116,v.X(x),124,{stroke:C.mut,still:1});S.t(v.X(x),138,String(x),{'font-size':10,fill:C.mut,still:1})});[[3,0],[3,1],[4,0],[4,1],[30,0]].forEach(function(d){S.circ(v.X(d[0]),110-d[1]*12,5,{fill:d[0]===30?C.red:C.blue})})}},
{say:'Median = nilai tengah setelah diurutkan = 4 juta.',go:function(S,v){var C=S.C;S.draw(S.line(v.X(4),70,v.X(4),150,{stroke:C.green,'stroke-width':2.5}));S.t(v.X(4),62,'median 4',{fill:C.green,'font-weight':700,'font-size':11})}},
{say:'Mean = (3 + 3 + 4 + 4 + 30) : 5 = 8,8 juta. Nilai 30 menarik mean ke kanan.',go:function(S,v){var C=S.C;S.draw(S.line(v.X(8.8),70,v.X(8.8),150,{stroke:C.orange,'stroke-width':2.5}));S.t(v.X(8.8)+20,52,'mean 8,8',{fill:C.orange,'font-weight':700,'font-size':11})}},
{say:'Ada pencilan, jadi median lebih mewakili sebagian besar orang.',go:function(S,v){S.t(210,30,'pakai median',{'font-size':15,'font-weight':700,fill:S.C.green})}}
]`),
  'MAT.C26.D.DATA:SEBARAN': sc(1, 'Animasi: dua kelompok dengan rata-rata sama, sebaran berbeda', String.raw`[
{say:'Kelompok A: 70, 72, 75, 78, 80.',go:function(S,v){var C=S.C;v.X=function(x){return 30+(x-50)*5.2};[60,130].forEach(function(y){S.line(24,y,296,y,{stroke:C.mut,'stroke-width':1.5,still:1});[50,60,70,80,90,100].forEach(function(x){S.line(v.X(x),y-4,v.X(x),y+4,{stroke:C.mut,still:1});S.t(v.X(x),y+18,String(x),{'font-size':10,fill:C.mut,still:1})})});S.t(14,64,'A',{'font-weight':700,fill:C.blue});[70,72,75,78,80].forEach(function(x){S.circ(v.X(x),52,5,{fill:C.blue})})}},
{say:'Kelompok B: 50, 60, 75, 90, 100.',go:function(S,v){var C=S.C;S.t(14,134,'B',{'font-weight':700,fill:C.orange});[50,60,75,90,100].forEach(function(x){S.circ(v.X(x),122,5,{fill:C.orange})})}},
{say:'Rata-rata keduanya sama: 75.',go:function(S,v){var C=S.C;S.draw(S.line(v.X(75),30,v.X(75),150,{stroke:C.green,'stroke-dasharray':'5 4','stroke-width':2}));S.t(v.X(75),24,'rata-rata 75',{'font-size':11,fill:C.green,'font-weight':700})}},
{say:'Jangkauan A = 80 − 70 = 10. Jangkauan B = 100 − 50 = 50. Kelompok B lebih menyebar.',go:function(S,v){var C=S.C;S.draw(S.path('M'+v.X(70)+' 40 V36 H'+v.X(80)+' V40',{stroke:C.blue,'stroke-width':2}));S.draw(S.path('M'+v.X(50)+' 110 V106 H'+v.X(100)+' V110',{stroke:C.orange,'stroke-width':2}));S.t(v.X(75)+46,44,'10',{fill:C.blue,'font-weight':700,'font-size':11});S.t(v.X(75)+46,104,'50',{fill:C.orange,'font-weight':700,'font-size':11})}}
]`),
  'MAT.C26.D.DATA:C2': sc(0, 'Animasi: peluang muncul bilangan genap pada dadu', String.raw`[
{say:'Dadu punya 6 hasil yang sama mungkin.',go:function(S,v){var C=S.C;v.f=[];for(var i=0;i<6;i++){v.f.push(S.rect(28+i*46,12,32,32,{fill:'#fff',stroke:C.ink,rx:6}));S.t(44+i*46,34,String(i+1),{'font-size':16,'font-weight':700})}}},
{say:'Kejadian bilangan genap: 2, 4, dan 6.',go:function(S,v){var C=S.C;[1,3,5].forEach(function(i){S.color(v.f[i],C.soft3);S.color(v.f[i],C.green,'stroke')})}},
{say:'P(genap) = 3/6 = 1/2.',go:function(S,v){S.t(160,72,'P(genap) = 3 : 6 = 1/2',{'font-size':15,'font-weight':700})}},
{say:'Makin sering dadu dilempar, frekuensi relatifnya makin dekat ke 1/2.',go:function(S,v){var C=S.C;var y=function(p){return 128-(p-0.5)*170};S.line(40,y(0.5),290,y(0.5),{stroke:C.green,'stroke-dasharray':'4 3','stroke-width':1.5});S.t(302,y(0.5)+4,'1/2',{'font-size':10,fill:C.green,'font-weight':700});S.t(8,168,'lempar:',{'font-size':9,fill:C.mut,'text-anchor':'start'});var pts=[[10,0.7],[20,0.4],[50,0.56],[100,0.47],[500,0.51]],d='';pts.forEach(function(p,i){var x=60+i*52;d+=(i?' L':'M')+x+' '+y(p[1]);S.circ(x,y(p[1]),3.5,{fill:C.blue});S.t(x,168,String(p[0]),{'font-size':9,fill:C.mut})});S.draw(S.path(d,{stroke:C.blue,'stroke-width':2}))}}
]`),
  'MAT.C26.D.DATA:SAMPEL': sc(0, 'Animasi: sampel representatif dan sampel bias', String.raw`[
{say:'Populasi: semua siswa sekolah, dari 4 kelas.',go:function(S,v){var C=S.C;v.cols=[C.blue,C.orange,C.green,C.purple];v.p=function(k,i){return[40+k*70+(i%3)*16,40+Math.floor(i/3)*20]};for(var k=0;k<4;k++){for(var i=0;i<15;i++){var p=v.p(k,i);S.circ(p[0],p[1],5,{fill:v.cols[k]})}S.t(56+k*70,152,'kelas '+(k+1),{'font-size':10,fill:C.mut})}}},
{say:'Sampel acak: diambil dari semua kelas. Inilah sampel representatif.',go:function(S,v){var C=S.C;[[0,2],[0,10],[1,4],[1,12],[2,1],[2,8],[3,5],[3,13]].forEach(function(d){var p=v.p(d[0],d[1]);S.circ(p[0],p[1],8,{fill:'none',stroke:C.ink,'stroke-width':2})})}},
{say:'Sampel bias: hanya dari satu kelas, jadi tidak mewakili seluruh sekolah.',go:function(S,v){var C=S.C;S.rect(32,30,48,108,{fill:'none',stroke:C.red,'stroke-width':2.5,'stroke-dasharray':'5 4'});S.t(56,170,'bias!',{fill:C.red,'font-weight':700})}},
{say:'Sampel representatif mewakili ciri seluruh populasi: semua anggota berpeluang sama terpilih.',go:function(S,v){}}
]`),
};
