// Adegan animasi Fisika SMA Fase E (kelas 10, dan inti kelas 11 yang masih Fase E). Kunci = kode materi.
// Banyak contoh slide sama persis dengan soal latihannya, jadi animasi memakai angka lain (jangka sorong 3,14 cm,
// v–t 0 → 8 m/s, perahu 4 m/s di sungai 48 m, vektor 15 m/s 37°, peluru 20 m/s 53°, motor 200 W, dst.).
import type { SceneDef } from './mat-smp.js';

const sc = (slide: 0 | 1, label: string, js: string, height = 330): SceneDef => ({ slide, label, js, height });

export const IPA_SMA_FIS_E_SCENES: Record<string, SceneDef> = {
  'FIS.C26.E.UKUR.L.KETIDAKPASTIAN_PENGUKURAN': sc(0, 'Animasi: membaca jangka sorong 3,14 cm', String.raw`[
{say:'Jangka sorong: skala utama (mm) di atas, skala nonius di bawah ikut bergeser bersama rahang.',go:function(S,v){var C=S.C,X=function(m){return 30+(m-29)*9};
 S.t(160,16,'skala diperbesar',{'font-size':10,fill:C.mut,still:1});S.line(20,70,296,70,{stroke:C.ink,'stroke-width':1.5,still:1});
 for(var m=29;m<=58;m++){var L=m%10===0?16:m%5===0?12:8;S.line(X(m),70,X(m),70+L,{stroke:C.ink,'stroke-width':1,still:1});if(m%10===0)S.t(X(m),62,String(m/10),{'font-size':11,'font-weight':700,still:1})}
 S.t(314,62,'cm',{'font-size':10,fill:C.mut,'text-anchor':'end',still:1});
 v.nv=S.g();var x0=X(31.4)-40;S.el('line',{x1:x0-6,y1:92,x2:x0+87,y2:92,stroke:C.blue,'stroke-width':1.5,still:1},v.nv);
 for(var j=0;j<=10;j++){var L2=j%5===0?14:10;S.el('line',{x1:x0+j*8.1,y1:92-L2,x2:x0+j*8.1,y2:92,stroke:C.blue,'stroke-width':1.2,still:1},v.nv);if(j%5===0)S.el('text',{x:x0+j*8.1,y:106,'text-anchor':'middle','font-size':10,fill:C.blue,still:1},v.nv).textContent=String(j)}
 S.t(200,124,'nonius: 10 garis = 9 mm',{'font-size':10,fill:C.blue});S.move(v.nv,40,0,1000)}},
{say:'Baca skala utama tepat sebelum angka 0 nonius: 3,1 cm.',go:function(S,v){var C=S.C,x=30+2*9;S.rect(x-3,64,6,24,{fill:'none',stroke:C.orange,'stroke-width':2});S.arrow(x,34,x,60,{stroke:C.orange,'stroke-width':1.5});S.lab(x+4,28,'skala utama 3,1 cm',C.orange,{'text-anchor':'start'})}},
{say:'Cari garis nonius yang berimpit dengan garis skala utama: garis ke-4.',go:function(S,v){var C=S.C,x=30+6*9;S.line(x,62,x,98,{stroke:C.green,'stroke-width':3});S.lab(x,144,'garis nonius ke-4 berimpit',C.green);S.arrow(x,134,x,112,{stroke:C.green,'stroke-width':1.5})}},
{say:'Hasil = 3,1 cm + 4 × 0,01 cm = 3,14 cm. Ketidakpastiannya ditulis bersama hasil itu.',go:function(S,v){S.box(70,152,180,24,'3,1 + 4 × 0,01 = 3,14 cm',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'FIS.C26.E.UKUR.L.GRAFIK_DAN_MODEL': sc(1, 'Animasi: gradien dan luas grafik v–t, 0 sampai 8 m/s dalam 4 s', String.raw`[
{say:'Grafik v–t: kecepatan naik beraturan dari 0 menjadi 8 m/s dalam 4 s.',go:function(S,v){var C=S.C;v.F=S.frame({x0:0,x1:5,y0:0,y1:10,L:40,R:288,T:18,B:150,dx:1,dy:2,lx:1,ly:2,xl:'t (s)',yl:'v (m/s)'});S.draw(S.seg(v.F,0,0,4,8,{stroke:C.blue,'stroke-width':3}),900);S.dot(v.F,4,8,C.blue,'(4 s, 8 m/s)')}},
{say:'Gradiennya Δv/Δt = 8 / 4 = 2 m/s². Gradien grafik v–t adalah percepatan.',go:function(S,v){var C=S.C,F=v.F;S.seg(F,4,0,4,8,{stroke:C.orange,'stroke-width':2,'stroke-dasharray':'4 3'});S.lab(F.X(4)+30,F.Y(4),'Δv = 8',C.orange);S.lab(F.X(2),F.Y(0)-6,'Δt = 4',C.orange);S.lab(F.X(1.4),F.Y(8.6),'a = 2 m/s²',C.orange,{'font-size':12})}},
{say:'Luas daerah di bawah grafik v–t sama dengan perpindahan benda.',go:function(S,v){S.area(v.F,function(t){return 2*t},function(){return 0},0,4,{fill:'#bbf7d0','fill-opacity':0.75})}},
{say:'Luas segitiga = ½ × 4 × 8 = 16 m. Selama 4 s itu benda berpindah 16 m.',go:function(S,v){var F=v.F;S.lab(F.X(2.9),F.Y(1.9),'16 m',S.C.green,{'font-size':15})}}
]`),

  'FIS.C26.E.UKUR.L.SIGNIFIKAN': sc(0, 'Animasi: menghitung angka penting pada 0,00810', String.raw`[
{say:'Berapa angka penting pada 0,00810? Tulis tiap angkanya dulu.',go:function(S,v){var C=S.C,ch=['0',',','0','0','8','1','0'],x=63;v.x=[];ch.forEach(function(c){var w=c===','?14:30;v.x.push(x);if(c!==',')S.rect(x,58,26,40,{fill:'#fff',stroke:C.line});S.t(x+(c===','?5:13),87,c,{'font-size':22,'font-weight':700});x+=w})}},
{say:'Nol di depan hanya menunjukkan letak koma, jadi tidak penting.',go:function(S,v){var C=S.C;[0,2,3].forEach(function(i){S.rect(v.x[i],58,26,40,{fill:'#e2e8f0',stroke:C.mut,'fill-opacity':0.8});S.t(v.x[i]+13,87,'0',{'font-size':22,'font-weight':700,fill:C.mut})});S.path('M63 106 V112 H163 V106',{stroke:C.mut,'stroke-width':1.5});S.t(113,126,'tidak penting',{'font-size':11,fill:C.mut,'font-weight':700})}},
{say:'Angka bukan nol selalu penting: 8 dan 1.',go:function(S,v){var C=S.C;[4,5].forEach(function(i){S.rect(v.x[i],58,26,40,{fill:C.soft,stroke:C.blue,'fill-opacity':0.85});S.t(v.x[i]+13,87,i===4?'8':'1',{'font-size':22,'font-weight':700,fill:C.blue})});S.path('M167 106 V112 H223 V106',{stroke:C.blue,'stroke-width':1.5});S.t(195,126,'penting',{'font-size':11,fill:C.blue,'font-weight':700})}},
{say:'Nol di belakang, sesudah koma, penting karena menunjukkan ketelitian. Jadi 0,00810 punya 3 angka penting.',go:function(S,v){var C=S.C,x=v.x[6];S.rect(x,58,26,40,{fill:C.soft3,stroke:C.green,'fill-opacity':0.85});S.t(x+13,87,'0',{'font-size':22,'font-weight':700,fill:C.green});S.path('M227 106 V112 H253 V106',{stroke:C.green,'stroke-width':1.5});S.t(240,144,'penting',{'font-size':11,fill:C.green,'font-weight':700});S.lab(160,34,'3 angka penting',C.ink,{'font-size':15})}}
]`),

  'FIS.C26.E.GERAK2D.L.GLBB': sc(1, 'Animasi: gerak bertahap, dipercepat lalu kecepatan tetap', String.raw`[
{say:'Tahap 1: dari diam dipercepat 4 m/s² selama 3 s. Kecepatannya naik menjadi 4 × 3 = 12 m/s.',go:function(S,v){var C=S.C;v.F=S.frame({x0:0,x1:8,y0:0,y1:14,L:40,R:288,T:18,B:150,dx:1,dy:2,lx:1,ly:4,xl:'t (s)',yl:'v (m/s)'});S.draw(S.seg(v.F,0,0,3,12,{stroke:C.orange,'stroke-width':3}),900);S.dot(v.F,3,12,C.orange,'12 m/s',0,-9)}},
{say:'Jarak tahap 1 = luas segitiga = ½ × 3 × 12 = 18 m.',go:function(S,v){var F=v.F;S.area(F,function(t){return 4*t},function(){return 0},0,3,{fill:'#fed7aa','fill-opacity':0.8});S.lab(F.X(2.1),F.Y(3),'18 m',S.C.orange,{'font-size':13})}},
{say:'Tahap 2: kecepatan akhir tahap 1, 12 m/s, dipakai tetap selama 5 s: jarak 12 × 5 = 60 m.',go:function(S,v){var C=S.C,F=v.F;S.draw(S.seg(F,3,12,8,12,{stroke:C.green,'stroke-width':3}),800);S.area(F,function(){return 12},function(){return 0},3,8,{fill:'#bbf7d0','fill-opacity':0.8});S.lab(F.X(5.5),F.Y(6),'60 m',C.green,{'font-size':13})}},
{say:'Jarak total = jarak tahap 1 + tahap 2 = 18 + 60 = 78 m.',go:function(S,v){S.box(172,58,108,22,'total 78 m',{fill:'#fff',stroke:S.C.ink,fs:12})}}
]`),

  'FIS.C26.E.GERAK2D.L.KOMPONEN_GERAK': sc(1, 'Animasi: perahu menyeberang sungai 48 m dan hanyut oleh arus', String.raw`[
{say:'Sungai selebar 48 m, arus 3 m/s ke kanan. Perahu diarahkan tegak lurus arus dengan 4 m/s.',go:function(S,v){var C=S.C;S.rect(0,0,320,40,{fill:'#dcfce7',stroke:'none',rx:0,still:1});S.rect(0,150,320,30,{fill:'#dcfce7',stroke:'none',rx:0,still:1});S.rect(0,40,320,110,{fill:'#e0f2fe',stroke:'none',rx:0,still:1});
 [62,96,130].forEach(function(y){S.arrow(170,y,204,y,{stroke:'#38bdf8','stroke-width':2})});S.lab(188,52,'arus 3 m/s',C.blue);
 S.arrow(22,95,22,43,{stroke:C.mut,'stroke-width':1.2});S.arrow(22,95,22,147,{stroke:C.mut,'stroke-width':1.2});S.lab(26,99,'48 m',C.ink,{'text-anchor':'start'});
 v.bt=S.g();S.el('rect',{x:52,y:142,width:16,height:12,rx:4,fill:C.orange,still:1},v.bt);S.vec(60,140,0,-50,'4 m/s',C.orange,24,22)}},
{say:'Waktu menyeberang hanya ditentukan gerak tegak lurus arus: t = 48 / 4 = 12 s.',go:function(S,v){S.line(60,150,60,40,{stroke:S.C.mut,'stroke-width':1.5,'stroke-dasharray':'4 4'});S.lab(160,170,'t = 48 / 4 = 12 s',S.C.ink,{'font-size':12})}},
{say:'Selama 12 s itu arus menghanyutkan perahu 3 × 12 = 36 m ke hilir.',go:function(S,v){var C=S.C;S.draw(S.line(60,150,142.5,40,{stroke:C.green,'stroke-width':2,'stroke-dasharray':'5 4'}),1400);S.move(v.bt,82.5,-110,1400);S.line(60,30,142.5,30,{stroke:C.green,'stroke-width':1.5});S.lab(101,26,'hanyut 36 m',C.green)}},
{say:'Kecepatan resultannya √(4² + 3²) = 5 m/s, miring ke arah hilir.',go:function(S,v){var C=S.C;S.vec(240,128,0,-60,'4',C.orange,-10,30);S.vec(240,128,45,0,'3',C.blue,-22,16);S.vec(240,128,45,-60,'5 m/s',C.green,8,4)}}
]`),

  'FIS.C26.E.GERAK2D.L.VEKTOR': sc(0, 'Animasi: menguraikan kecepatan 15 m/s bersudut 37°', String.raw`[
{say:'Sebuah benda bergerak 15 m/s dengan sudut 37° terhadap horizontal.',go:function(S,v){var C=S.C;S.line(40,150,210,150,{stroke:C.mut,'stroke-width':1.2,still:1});S.draw(S.arrow(70,150,190,60,{stroke:C.blue,'stroke-width':3}),800);S.arc(70,150,32,0,37,{stroke:C.orange});S.lab(112,142,'37°',C.orange);S.lab(112,92,'15 m/s',C.blue);S.t(256,30,'sin 37° ≈ 0,6',{'font-size':10,fill:C.mut});S.t(256,44,'cos 37° ≈ 0,8',{'font-size':10,fill:C.mut})}},
{say:'Komponen mendatar: vₓ = v cos θ = 15 × 0,8 = 12 m/s.',go:function(S,v){var C=S.C;S.line(190,60,190,150,{stroke:C.mut,'stroke-dasharray':'4 3','stroke-width':1.2});S.draw(S.arrow(70,150,190,150,{stroke:C.orange,'stroke-width':3}),700);S.lab(130,168,'vₓ = 12 m/s',C.orange);S.t(256,94,'vₓ = 15 × 0,8 = 12',{'font-size':10,fill:C.orange,'font-weight':700})}},
{say:'Komponen tegak: vᵧ = v sin θ = 15 × 0,6 = 9 m/s.',go:function(S,v){var C=S.C;S.line(70,60,190,60,{stroke:C.mut,'stroke-dasharray':'4 3','stroke-width':1.2});S.draw(S.arrow(70,150,70,60,{stroke:C.green,'stroke-width':3}),700);S.lab(64,104,'vᵧ = 9 m/s',C.green,{'text-anchor':'end'});S.t(256,112,'vᵧ = 15 × 0,6 = 9',{'font-size':10,fill:C.green,'font-weight':700})}},
{say:'Gabungkan lagi: √(12² + 9²) = √225 = 15 m/s. Kedua komponen membentuk kembali vektor semula.',go:function(S,v){S.t(256,134,'√(12² + 9²) = 15',{'font-size':11,fill:S.C.blue,'font-weight':700});S.rect(186,146,8,8,{fill:'none',stroke:S.C.mut,'stroke-width':1})}}
]`),

  'FIS.C26.E.GERAK2D.L.GERAK_PELURU_IDEAL': sc(0, 'Animasi: peluru 20 m/s bersudut 53°, gerak mendatar tetap dan gerak tegak berubah', String.raw`[
{say:'Peluru ditembakkan 20 m/s dengan sudut 53°: vₓ = 20 cos 53° = 12 m/s, vᵧ = 20 sin 53° = 16 m/s.',go:function(S,v){var C=S.C;v.X=function(x){return 30+x*6.5};v.Y=function(y){return 150-y*7.5};S.line(16,150,306,150,{stroke:C.mut,'stroke-width':1.5,still:1});
 S.arrow(30,150,66,102,{stroke:C.blue,'stroke-width':2.5});S.arrow(30,150,66,150,{stroke:C.orange,'stroke-width':2});S.arrow(30,150,30,102,{stroke:C.green,'stroke-width':2});S.lab(30,96,'16',C.green);S.lab(72,164,'12',C.orange);S.lab(58,94,'20 m/s',C.blue,{'text-anchor':'start'});S.t(272,22,'sin 53° ≈ 0,8',{'font-size':9,fill:C.mut});S.t(272,34,'cos 53° ≈ 0,6',{'font-size':9,fill:C.mut})}},
{say:'Mendatar tidak ada percepatan: vₓ tetap 12 m/s sepanjang lintasan (GLB).',go:function(S,v){var C=S.C,d='';for(var i=0;i<=40;i++){var t=3.2*i/40;d+=(i?'L':'M')+v.X(12*t).toFixed(1)+' '+v.Y(16*t-5*t*t).toFixed(1)}S.draw(S.path(d,{stroke:C.blue,'stroke-width':2,'stroke-dasharray':'2 3'}),1300);
 [0.8,1.6,2.4].forEach(function(t){var x=v.X(12*t),y=v.Y(16*t-5*t*t);S.circ(x,y,3.5,{fill:C.ink});S.arrow(x,y,x+24,y,{stroke:C.orange,'stroke-width':2})})}},
{say:'Tegak ada percepatan −10 m/s²: vᵧ berkurang sampai 0 di puncak, yaitu setelah 16 / 10 = 1,6 s.',go:function(S,v){var C=S.C,x1=v.X(9.6),y1=v.Y(9.6),x2=v.X(19.2),y2=v.Y(12.8);S.arrow(x1,y1,x1,y1-16,{stroke:C.green,'stroke-width':2});S.lab(x2,y2-12,'puncak: vᵧ = 0 (t = 1,6 s)',C.green)}},
{say:'Sesudah puncak vᵧ mengarah ke bawah dan makin besar. Waktu turun sama dengan waktu naik.',go:function(S,v){var C=S.C,x=v.X(28.8),y=v.Y(9.6);S.arrow(x,y,x,y+16,{stroke:C.green,'stroke-width':2});S.lab(v.X(32),132,'turun 1,6 s',C.mut,{'font-size':10})}}
]`),

  'FIS.C26.E.ENERGI.L.DAYA_DAN_EFISIENSI': sc(1, 'Animasi: diagram aliran energi motor 200 W', String.raw`[
{say:'Sebuah motor listrik menerima energi listrik 200 J setiap detik, yaitu 200 W.',go:function(S,v){var C=S.C;S.path('M16 50 H120 V110 H16 Z',{fill:C.soft,stroke:C.blue,'stroke-width':1.5});S.lab(68,84,'200 W listrik',C.blue);S.lab(120,40,'motor',C.ink)}},
{say:'Sebagian besar, 150 W, menjadi kerja berguna: mengangkat beban.',go:function(S,v){var C=S.C;S.draw(S.path('M120 50 H262 L284 72.5 L262 95 H120',{fill:'#dcfce7',stroke:C.green,'stroke-width':1.5}),900);S.lab(195,77,'150 W berguna',C.green)}},
{say:'Sisanya, 50 W, terbuang sebagai panas dan bunyi.',go:function(S,v){var C=S.C;S.draw(S.path('M120 95 C150 95 158 108 158 138 L150 138 L165.5 160 L181 138 L173 138 C173 104 152 110 120 110',{fill:'#fee2e2',stroke:C.red,'stroke-width':1.5}),900);S.lab(190,152,'50 W panas',C.red,{'text-anchor':'start'})}},
{say:'Efisiensi η = 150 / 200 × 100% = 75%. Energi masukan selalu = energi berguna + energi terbuang.',go:function(S,v){S.box(212,108,96,26,'η = 75%',{fill:'#fff',stroke:S.C.ink,fs:13})}}
]`),

  'FIS.C26.E.ENERGI.L.NERACA': sc(1, 'Animasi: biaya listrik penanak nasi 300 W', String.raw`[
{say:'Sebuah penanak nasi 300 W dipakai 2 jam setiap hari selama 30 hari.',go:function(S,v){var C=S.C;S.box(14,30,112,46,'penanak nasi\n300 W',{fill:C.soft2,stroke:C.orange,fs:12});S.t(70,96,'2 jam/hari · 30 hari',{'font-size':10,fill:C.mut})}},
{say:'Ubah watt ke kilowatt dulu: 300 W = 0,3 kW.',go:function(S,v){var C=S.C;S.arrow(130,53,166,53,{stroke:C.mut,'stroke-width':1.5});S.box(170,34,70,38,'0,3 kW',{fill:'#fff',stroke:C.blue,fs:13})}},
{say:'Energi sebulan: 0,3 kW × 2 jam × 30 hari = 18 kWh.',go:function(S,v){var C=S.C;S.rect(246,30,66,46,{fill:C.ink,stroke:'none',rx:6});var t=S.t(279,59,'0 kWh',{'font-size':13,'font-weight':700,fill:'#fde68a'});S.tw(1400,function(p){t.textContent=Math.round(18*p)+' kWh'});S.t(160,118,'0,3 × 2 × 30 = 18 kWh',{'font-size':13,'font-weight':700,fill:C.blue})}},
{say:'Biaya = energi × tarif = 18 kWh × Rp1.500 = Rp27.000.',go:function(S,v){S.box(60,136,200,30,'18 × Rp1.500 = Rp27.000',{fill:S.C.soft3,stroke:S.C.green,fs:13})}}
]`),

  'FIS.C26.E.ENERGI.L.EVALUASI_PILIHAN_ENERGI': sc(1, 'Animasi: memilih pembangkit sesuai sumber daya di lokasi', String.raw`[
{say:'Setiap pembangkit butuh syarat lokasi. Lihat dulu sumber apa yang benar-benar ada di tiap daerah.',go:function(S,v){var C=S.C;v.x=[10,115,220];['pantai\nangin stabil','dekat\ngunung api','peternakan\nsapi'].forEach(function(s,i){S.box(v.x[i],24,90,44,s,{fill:'#fff',stroke:C.line,fs:11})})}},
{say:'Angin yang kencang dan stabil sepanjang tahun cocok untuk PLTB (tenaga bayu).',go:function(S,v){var C=S.C,x=v.x[0];S.arrow(x+45,72,x+45,104,{stroke:C.mut,'stroke-width':1.5});S.box(x,108,90,40,'PLTB\n(bayu)',{fill:C.soft3,stroke:C.green})}},
{say:'Uap panas dari dalam Bumi di sekitar gunung api cocok untuk PLTP (panas bumi).',go:function(S,v){var C=S.C,x=v.x[1];S.arrow(x+45,72,x+45,104,{stroke:C.mut,'stroke-width':1.5});S.box(x,108,90,40,'PLTP\n(panas bumi)',{fill:C.soft3,stroke:C.green})}},
{say:'Kotoran ternak dapat diolah menjadi biogas. Pilihan terbaik selalu mengikuti sumber yang ada di lokasi.',go:function(S,v){var C=S.C,x=v.x[2];S.arrow(x+45,72,x+45,104,{stroke:C.mut,'stroke-width':1.5});S.box(x,108,90,40,'biogas',{fill:C.soft3,stroke:C.green});S.t(160,170,'semuanya tanpa bahan bakar fosil',{'font-size':10,fill:C.mut})}}
]`),

  'FIS.C26.E.IKLIM.L.EFEK_RUMAH_KACA': sc(0, 'Animasi: cahaya masuk, inframerah tertahan gas rumah kaca', String.raw`[
{say:'Cahaya Matahari, sebagian besar cahaya tampak, menembus atmosfer dan memanaskan permukaan Bumi.',go:function(S,v){var C=S.C;S.rect(0,150,320,30,{fill:'#bbf7d0',stroke:'none',rx:0,still:1});S.rect(0,46,320,40,{fill:'#e0e7ff',stroke:'none',rx:0,'fill-opacity':0.7,still:1});S.t(314,82,'atmosfer',{'font-size':9,fill:C.mut,'text-anchor':'end',still:1});S.circ(28,24,14,{fill:'#facc15'});
 [[44,34,96,146],[50,28,128,146]].forEach(function(a){S.draw(S.arrow(a[0],a[1],a[2],a[3],{stroke:'#eab308','stroke-width':2.5}),800)})}},
{say:'Permukaan yang hangat memancarkan kembali energi sebagai radiasi inframerah ke atas.',go:function(S,v){var C=S.C;v.ir=function(x,y0,y1,c){var d='';for(var i=0;i<=24;i++){var y=y0+(y1-y0)*i/24;d+=(i?'L':'M')+(x+3*Math.sin(i/24*Math.PI*6)).toFixed(1)+' '+y.toFixed(1)}S.draw(S.path(d,{stroke:c||C.red,'stroke-width':2}),700);S.arrow(x,y1+(y1<y0?4:-4),x,y1,{stroke:c||C.red,'stroke-width':2})};[176,220,264].forEach(function(x){v.ir(x,146,94)});S.lab(220,112,'inframerah',C.red,{'font-size':10})}},
{say:'Gas rumah kaca (CO₂, CH₄, N₂O, uap air) menyerap sebagian inframerah lalu memancarkannya ke segala arah, termasuk ke Bumi.',go:function(S,v){var C=S.C;[[176,66],[222,58],[262,72],[150,62],[290,56]].forEach(function(p){S.circ(p[0],p[1],5,{fill:C.purple})});v.ir(194,70,140,C.orange);v.ir(244,70,140,C.orange);v.ir(276,52,8)}},
{say:'Makin banyak gas rumah kaca, makin banyak energi tertahan, sehingga suhu rata-rata Bumi naik.',go:function(S,v){var C=S.C;[[110,58],[128,74],[92,70],[200,78],[236,74]].forEach(function(p){S.circ(p[0],p[1],5,{fill:C.purple})});S.rect(26,100,10,44,{fill:'#fff',stroke:C.ink,rx:5});S.circ(31,148,8,{fill:C.red});var r=S.rect(28,128,6,16,{fill:C.red,stroke:'none',rx:2});S.to(r,{y:108,height:36},1200);S.lab(56,124,'naik',C.red,{'font-size':10})}}
]`),

  'FIS.C26.E.IKLIM.L.BUKTI_DAN_PENYEBAB_PEMANASAN_GLOBAL': sc(0, 'Animasi: grafik suhu global yang naik, es menyusut, laut naik', String.raw`[
{say:'Suhu rata-rata permukaan Bumi dibanding masa praindustri (grafik disederhanakan).',go:function(S,v){v.F=S.frame({x0:1880,x1:2020,y0:-0.4,y1:1.4,L:34,R:176,T:28,B:146,dx:20,dy:0.4,lx:40,ly:0.4,xl:' ',yl:'°C',fx:function(x){return x===1880?'':String(x)}});S.t(105,170,'tahun',{'font-size':9,fill:S.C.mut})}},
{say:'Sejak sekitar 1970 suhunya naik makin cepat; kini lebih dari 1 °C di atas masa praindustri.',go:function(S,v){var C=S.C,F=v.F,P=[[1880,0],[1900,-0.05],[1920,0.02],[1940,0.25],[1960,0.2],[1980,0.4],[2000,0.75],[2020,1.25]];
 S.fn(F,function(x){for(var i=1;i<P.length;i++)if(x<=P[i][0]){var a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return 1.25},1880,2020,{stroke:C.red,'stroke-width':2.5},1400);S.seg(F,1880,1,2020,1,{stroke:C.orange,'stroke-width':1.2,'stroke-dasharray':'4 3'});S.lab(F.X(1910),F.Y(1)-5,'+1 °C',C.orange,{'font-size':10})}},
{say:'Bukti lain: es laut Arktik menyusut dari tahun ke tahun.',go:function(S,v){var C=S.C;S.rect(196,28,118,64,{fill:'#dbeafe',stroke:'none',rx:8});var e=S.el('ellipse',{cx:255,cy:58,rx:46,ry:20,fill:'#fff',stroke:'#93c5fd','stroke-width':1.5});S.to(e,{rx:24,ry:11},1400);S.lab(255,86,'es Arktik',C.blue,{'font-size':10})}},
{say:'Permukaan laut juga naik karena es daratan mencair dan air laut memuai saat menghangat.',go:function(S,v){var C=S.C;S.rect(206,104,8,62,{fill:C.mut,stroke:'none',rx:1});for(var i=0;i<4;i++)S.line(210,112+i*14,218,112+i*14,{stroke:C.ink,'stroke-width':1});var w=S.rect(196,150,118,22,{fill:'#7dd3fc',stroke:'none',rx:0,'fill-opacity':0.8});S.to(w,{y:136,height:36},1400);S.lab(266,128,'muka laut naik',C.blue,{'font-size':10})}}
]`),

  'FIS.C26.E.IKLIM.L.DAMPAK': sc(0, 'Animasi: kemarau panjang, hujan ekstrem, dan muka laut naik', String.raw`[
{say:'Suhu rata-rata yang lebih tinggi mengubah pola cuaca di banyak tempat.',go:function(S,v){var C=S.C;S.line(160,14,160,124,{stroke:C.line,'stroke-width':1,still:1});S.rect(155,20,10,40,{fill:'#fff',stroke:C.ink,rx:5});S.circ(160,64,8,{fill:C.red});var r=S.rect(157,46,6,16,{fill:C.red,stroke:'none',rx:2});S.to(r,{y:28,height:34},1000)}},
{say:'Di satu tempat, kemarau menjadi lebih panjang: tanah mengering dan retak.',go:function(S,v){var C=S.C;S.circ(60,34,13,{fill:'#facc15'});S.rect(14,92,132,22,{fill:'#d6a46c',stroke:'none',rx:2});S.path('M30 92 L38 102 L34 114 M70 92 L64 104 L72 114 M110 92 L118 103 L112 114',{stroke:'#7c4a1d','stroke-width':1.5});S.lab(80,132,'kemarau panjang',C.orange,{'font-size':10})}},
{say:'Di tempat lain, hujan ekstrem turun dalam waktu singkat dan memicu banjir.',go:function(S,v){var C=S.C;S.el('ellipse',{cx:240,cy:30,rx:40,ry:14,fill:'#cbd5e1'});for(var i=0;i<7;i++)S.line(210+i*10,48,204+i*10,68,{stroke:'#38bdf8','stroke-width':1.5});S.rect(174,92,132,22,{fill:'#d6a46c',stroke:'none',rx:2});var w=S.rect(174,114,132,0,{fill:'#38bdf8',stroke:'none',rx:2,'fill-opacity':0.85});S.to(w,{y:80,height:34},1300);S.lab(240,132,'hujan ekstrem, banjir',C.blue,{'font-size':10})}},
{say:'Es daratan mencair dan air laut memuai, sehingga muka laut naik dan mendekati rumah di pesisir.',go:function(S,v){var C=S.C;S.rect(0,160,200,20,{fill:'#fde68a',stroke:'none',rx:0});[150,176].forEach(function(x){S.path('M'+x+' 160 V150 L'+(x+8)+' 143 L'+(x+16)+' 150 V160 Z',{fill:'#fff',stroke:C.ink,'stroke-width':1.2})});var s=S.rect(140,172,180,8,{fill:'#0ea5e9',stroke:'none',rx:0,'fill-opacity':0.8});S.to(s,{x:120,y:160,width:200,height:20},1400);S.lab(60,154,'pesisir',C.mut,{'font-size':10})}}
]`),

  'FIS.C26.E.IKLIM.L.MITIGASI': sc(1, 'Animasi: memilah tindakan mitigasi dan adaptasi', String.raw`[
{say:'Dua cara menghadapi perubahan iklim: mitigasi menekan emisi, adaptasi mengurangi kerugian akibat dampaknya.',go:function(S,v){var C=S.C;S.box(8,130,148,42,'Mitigasi\nkurangi emisi',{fill:C.soft3,stroke:C.green});S.box(164,130,148,42,'Adaptasi\nkurangi kerugian',{fill:C.soft,stroke:C.blue});v.card=function(s,dx,dy){var g=S.g();S.el('rect',{x:94,y:10,width:132,height:26,rx:6,fill:'#fff',stroke:C.ink,'stroke-width':1.2,still:1},g);S.el('text',{x:160,y:27,'text-anchor':'middle','font-size':11,'font-weight':700,fill:C.ink,still:1},g).textContent=s;S.move(g,dx,dy,1000)}}},
{say:'Naik transportasi umum: emisi kendaraan berkurang, jadi termasuk mitigasi.',go:function(S,v){v.card('naik transportasi umum',-86,84)}},
{say:'Membangun tanggul laut: emisi tidak berubah, tetapi pesisir terlindung. Ini adaptasi.',go:function(S,v){v.card('bangun tanggul laut',72,84)}},
{say:'Panel surya di atap mengurangi emisi (mitigasi). Menampung air hujan untuk kemarau mengurangi kerugian (adaptasi).',go:function(S,v){v.card('pasang panel surya',-86,52);v.card('tampung air hujan',72,52)}}
]`),

  'FIS.C26.E.TERBARUKAN.L.ENERGI_SURYA_DAN_SEL_SURYA': sc(1, 'Animasi: panel surya 3 m² dengan efisiensi 15%', String.raw`[
{say:'Panel surya seluas 3 m² menerima cahaya 1.000 W tiap m², jadi total cahaya yang datang 3.000 W.',go:function(S,v){var C=S.C;S.circ(30,26,14,{fill:'#facc15'});S.path('M96 132 L210 132 L236 96 L122 96 Z',{fill:'#1e3a8a',stroke:C.ink,'stroke-width':1.5});[150,180].forEach(function(x){S.line(x-26,132,x,96,{stroke:'#93c5fd','stroke-width':1})});S.line(109,114,223,114,{stroke:'#93c5fd','stroke-width':1});S.line(166,132,166,160,{stroke:C.ink,'stroke-width':2});
 [[46,34,136,104],[50,28,176,100],[44,40,118,120]].forEach(function(a){S.draw(S.arrow(a[0],a[1],a[2],a[3],{stroke:'#eab308','stroke-width':2}),700)});S.lab(166,150,'3 m²',C.blue,{'font-size':10});S.t(80,170,'1.000 W/m² × 3 m² = 3.000 W',{'font-size':10,fill:C.mut})}},
{say:'Sel surya mengubah sebagian cahaya langsung menjadi listrik arus searah.',go:function(S,v){var C=S.C;S.path('M236 114 H276 V140',{stroke:C.ink,'stroke-width':1.5});S.box(256,140,40,26,'aki',{fill:C.soft3,stroke:C.green,fs:10});var d=S.circ(236,114,3,{fill:C.orange});S.tw(1400,function(p){var L=40+26*1,s=p*L;d.setAttribute('cx',s<40?236+s:276);d.setAttribute('cy',s<40?114:114+(s-40))})}},
{say:'Dengan efisiensi 15%: P = 0,15 × 1.000 × 3 = 450 W listrik.',go:function(S,v){S.box(212,30,100,40,'listrik\n450 W',{fill:S.C.soft3,stroke:S.C.green,fs:12})}},
{say:'Sisanya, 3.000 − 450 = 2.550 W, berubah menjadi panas di panel.',go:function(S,v){var C=S.C;[130,166,202].forEach(function(x){var d='';for(var i=0;i<=16;i++){var y=94-i*2.2;d+=(i?'L':'M')+(x+2.5*Math.sin(i/16*Math.PI*4)).toFixed(1)+' '+y.toFixed(1)}S.draw(S.path(d,{stroke:C.red,'stroke-width':1.5}),600)});S.lab(166,52,'panas 2.550 W',C.red,{'font-size':10})}}
]`),

  'FIS.C26.E.TERBARUKAN.L.PEMBANGKIT_TENAGA_AIR_DAN_ANGIN': sc(1, 'Animasi: turbin angin dan daya yang sebanding v³', String.raw`[
{say:'Angin memutar baling-baling; generator di rumah turbin mengubah putaran menjadi listrik.',go:function(S,v){var C=S.C;S.path('M77 92 L83 92 L88 172 L72 172 Z',{fill:'#cbd5e1',stroke:C.mut,'stroke-width':1,still:1});S.rect(78,80,22,12,{fill:'#e2e8f0',stroke:C.ink,'stroke-width':1.2,rx:3,still:1});
 [56,86,116].forEach(function(y){S.draw(S.path('M8 '+y+' q10 -6 20 0 t20 0',{stroke:'#7dd3fc','stroke-width':2}),600)});
 v.bl=S.g();for(var i=0;i<3;i++){var a=i*120*Math.PI/180;S.el('path',{d:'M80 86 L'+(80+48*Math.sin(a)-5*Math.cos(a)).toFixed(1)+' '+(86-48*Math.cos(a)-5*Math.sin(a)).toFixed(1)+' L'+(80+48*Math.sin(a)+5*Math.cos(a)).toFixed(1)+' '+(86-48*Math.cos(a)+5*Math.sin(a)).toFixed(1)+' Z',fill:'#fff',stroke:C.ink,'stroke-width':1.2,still:1},v.bl)}S.circ(80,86,5,{fill:C.ink,still:1});
 v.spin=function(){S.tw(2600,function(p){v.bl.setAttribute('transform','rotate('+(p*720)+' 80 86)')})};v.spin()}},
{say:'Daya angin sebanding dengan pangkat tiga kecepatannya: P ∝ v³.',go:function(S,v){S.lab(236,52,'P ∝ v³',S.C.ink,{'font-size':18});v.spin()}},
{say:'Angin 3 kali lebih kencang memberi daya 3 × 3 × 3 = 27 kali semula.',go:function(S,v){var C=S.C;S.bars(170,70,136,84,[1,27],['v','3v'],[C.blue,C.orange],27);S.lab(201,148,'1×',C.blue,{'font-size':10});S.lab(269,62,'27×',C.orange);v.spin()}},
{say:'Karena itu PLTB dibangun di tempat yang anginnya kencang dan stabil, misalnya perbukitan dekat pantai.',go:function(S,v){S.t(236,30,'pilih lokasi berangin kencang',{'font-size':10,fill:S.C.mut});v.spin()}}
]`),

  'FIS.C26.E.TERBARUKAN.L.PANASBUMI': sc(0, 'Animasi: cara kerja pembangkit listrik tenaga panas bumi', String.raw`[
{say:'Di bawah daerah gunung api, magma memanaskan air di dalam batuan menjadi uap bertekanan.',go:function(S,v){var C=S.C;S.rect(0,60,320,120,{fill:'#e7e5e4',stroke:'none',rx:0,still:1});S.path('M228 60 L270 22 L312 60',{fill:'#d6d3d1',stroke:C.mut,'stroke-width':1.5,still:1});S.line(0,60,320,60,{stroke:C.mut,'stroke-width':1.5,still:1});
 S.rect(0,164,320,16,{fill:'#fca5a5',stroke:'none',rx:0});S.lab(40,176,'magma',C.red,{'font-size':10});S.el('ellipse',{cx:150,cy:132,rx:80,ry:16,fill:'#bae6fd',stroke:'#38bdf8','stroke-width':1.5});S.lab(150,136,'air panas & uap',C.blue,{'font-size':10});
 [110,150,190].forEach(function(x){S.draw(S.arrow(x,166,x,152,{stroke:C.red,'stroke-width':1.5}),500)})}},
{say:'Uap dialirkan lewat sumur produksi ke permukaan.',go:function(S,v){var C=S.C;S.line(120,118,120,60,{stroke:C.orange,'stroke-width':4});S.lab(100,96,'sumur produksi',C.orange,{'font-size':9,'text-anchor':'end'});for(var i=0;i<3;i++){(function(i){var c=S.circ(120,118,3,{fill:'#fff',stroke:C.orange});S.tw(1300,function(p){var q=(p+i/3)%1;c.setAttribute('cy',118-q*58)})})(i)}}},
{say:'Uap memutar turbin dan generator di pembangkit, sehingga listrik dihasilkan.',go:function(S,v){var C=S.C;S.box(94,16,70,40,'turbin &\ngenerator',{fill:'#fff',stroke:C.ink,fs:10});S.path('M174 22 L166 36 H174 L166 50',{stroke:'#eab308','stroke-width':2.5});S.lab(196,40,'listrik',C.orange,{'font-size':10})}},
{say:'Uap yang sudah dipakai mendingin menjadi air dan disuntikkan kembali ke dalam Bumi.',go:function(S,v){var C=S.C;S.path('M164 46 H190 V118',{stroke:C.blue,'stroke-width':4});[[190,72,190,96]].forEach(function(a){S.draw(S.arrow(a[0],a[1],a[2],a[3],{stroke:'#fff','stroke-width':1.5}),500)});S.lab(198,96,'sumur injeksi',C.blue,{'font-size':9,'text-anchor':'start'})}}
]`),
};
