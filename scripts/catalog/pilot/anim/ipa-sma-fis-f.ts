// Adegan animasi Fisika SMA Fase F (kelas 11–12). Kunci = kode materi. Contoh slide yang sama dengan soal latihannya
// diganti angka lain (balok 1 kg + 4 kg ditarik 15 N, bola 0,2 kg memantul, jungkat-jungkit 20 kg, dongkrak 4/120 cm²,
// pipa 12 → 4 cm², air 90 °C + 15 °C, lensa s = 15 cm, seri 3 Ω + 6 Ω, dst.).
import type { SceneDef } from './mat-smp.js';

const sc = (slide: 0 | 1, label: string, js: string, height = 330): SceneDef => ({ slide, label, js, height });

export const IPA_SMA_FIS_F_SCENES: Record<string, SceneDef> = {
  'FIS.C26.F.MEKANIKA.L.HUKUM_NEWTON_DAN_MOMENTUM': sc(1, 'Animasi: dua balok terhubung tali ditarik 15 N', String.raw`[
{say:'Balok 1 kg dan 4 kg dihubungkan tali di lantai licin. Balok 4 kg ditarik dengan gaya 15 N.',go:function(S,v){var C=S.C;S.line(10,130,310,130,{stroke:C.mut,'stroke-width':2,still:1});v.g=S.g();
 S.el('rect',{x:30,y:100,width:40,height:30,rx:3,fill:C.soft,stroke:C.blue,'stroke-width':1.5,still:1},v.g);S.el('text',{x:50,y:120,'text-anchor':'middle','font-size':11,'font-weight':700,fill:C.ink,still:1},v.g).textContent='1 kg';
 S.el('line',{x1:70,y1:114,x2:120,y2:114,stroke:C.ink,'stroke-width':1.5,still:1},v.g);
 S.el('rect',{x:120,y:86,width:70,height:44,rx:3,fill:C.soft2,stroke:C.orange,'stroke-width':1.5,still:1},v.g);S.el('text',{x:155,y:113,'text-anchor':'middle','font-size':11,'font-weight':700,fill:C.ink,still:1},v.g).textContent='4 kg';
 v.g.appendChild(S.vec(190,108,46,0,'',C.red));v.g.appendChild(S.lab(236,98,'15 N',C.red))}},
{say:'Keduanya bergerak bersama dengan percepatan a = F / (m₁ + m₂) = 15 / 5 = 3 m/s².',go:function(S,v){S.move(v.g,60,0,1300);S.lab(160,40,'a = 15 / (1 + 4) = 3 m/s²',S.C.ink,{'font-size':12})}},
{say:'Tinjau balok 1 kg saja: satu-satunya gaya mendatar padanya adalah tegangan tali T.',go:function(S,v){var C=S.C;S.rect(84,94,52,40,{fill:'none',stroke:C.green,'stroke-width':2,'stroke-dasharray':'4 3'});S.vec(130,114,30,0,'T',C.green,0,-8)}},
{say:'T = m₁ · a = 1 × 3 = 3 N. Sisa gaya, 15 − 3 = 12 N, mempercepat balok 4 kg.',go:function(S,v){S.box(70,148,180,24,'T = 1 × 3 = 3 N',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'FIS.C26.F.MEKANIKA.L.IMPULS': sc(0, 'Animasi: bola 0,2 kg memantul dari dinding', String.raw`[
{say:'Bola 0,2 kg bergerak 15 m/s ke kanan menuju dinding. Arah kanan kita sebut positif.',go:function(S,v){var C=S.C;S.rect(290,20,16,110,{fill:'#cbd5e1',stroke:C.mut,rx:1,still:1});S.line(10,130,290,130,{stroke:C.mut,'stroke-width':1.5,still:1});v.b=S.circ(40,116,12,{fill:C.orange});S.move(v.b,226,0,1100);S.vec(40,90,60,0,'v₁ = +15 m/s',C.blue,0,-6)}},
{say:'Bola memantul ke kiri dengan 10 m/s, jadi v₂ = −10 m/s.',go:function(S,v){S.move(v.b,-150,0,1200);S.vec(260,64,-40,0,'v₂ = −10 m/s',S.C.red,0,-6)}},
{say:'Perubahan kecepatan v₂ − v₁ = −10 − 15 = −25 m/s, lebih besar dari tiap kecepatannya.',go:function(S,v){var C=S.C,X=function(u){return 160+u*5};S.line(X(-14),160,X(18),160,{stroke:C.mut,'stroke-width':1.2});[-10,0,15].forEach(function(u){S.line(X(u),156,X(u),164,{stroke:C.mut});S.t(X(u),176,(u>0?'+':u<0?'−':'')+Math.abs(u),{'font-size':9,fill:C.mut})});S.draw(S.arrow(X(15),152,X(-10),152,{stroke:C.purple,'stroke-width':2.5}),900);S.lab(X(2.5),146,'Δv = −25 m/s',C.purple,{'font-size':10})}},
{say:'Impuls I = m(v₂ − v₁) = 0,2 × (−25) = −5 N·s: besarnya 5 N·s, ke kiri, searah gaya dari dinding.',go:function(S,v){S.box(18,20,120,26,'I = −5 N·s',{fill:'#fff',stroke:S.C.purple,fs:12})}}
]`),

  'FIS.C26.F.MEKANIKA.L.TORSI_DAN_KESEIMBANGAN': sc(1, 'Animasi: jungkat-jungkit 20 kg dan 30 kg seimbang', String.raw`[
{say:'Anak 20 kg duduk 3 m dari poros. Beratnya 200 N (g = 10 m/s²) membuat papan berputar.',go:function(S,v){var C=S.C;S.path('M160 116 L146 150 H174 Z',{fill:'#cbd5e1',stroke:C.ink,'stroke-width':1.5,still:1});S.line(10,150,310,150,{stroke:C.mut,'stroke-width':1.5,still:1});
 v.pl=S.g();S.el('rect',{x:20,y:110,width:280,height:6,rx:2,fill:'#d6a46c',stroke:C.ink,'stroke-width':1,still:1},v.pl);S.el('circle',{cx:40,cy:98,r:11,fill:C.soft,stroke:C.blue,'stroke-width':1.5,still:1},v.pl);S.el('text',{x:40,y:102,'text-anchor':'middle','font-size':9,'font-weight':700,fill:C.ink,still:1},v.pl).textContent='20';
 v.ang=0;v.set=function(a,ms){var a0=v.ang;v.ang=a;S.tw(ms,function(p){v.pl.setAttribute('transform','rotate('+(a0+(a-a0)*p)+' 160 113)')})};v.set(-9,900)}},
{say:'Torsi kiri = 200 N × 3 m = 600 N·m.',go:function(S,v){var C=S.C;S.line(40,40,160,40,{stroke:C.blue,'stroke-width':1.2});S.line(40,36,40,44,{stroke:C.blue});S.line(160,36,160,44,{stroke:C.blue});S.lab(100,34,'3 m · τ = 600 N·m',C.blue,{'font-size':10})}},
{say:'Anak 30 kg di sisi kanan. Seimbang bila Στ = 0: 300 N × r = 600 N·m.',go:function(S,v){var C=S.C;S.el('circle',{cx:240,cy:96,r:13,fill:C.soft2,stroke:C.orange,'stroke-width':1.5,still:1},v.pl);S.el('text',{x:240,y:100,'text-anchor':'middle','font-size':9,'font-weight':700,fill:C.ink,still:1},v.pl).textContent='30';v.set(-9,10)}},
{say:'r = 600 / 300 = 2 m. Papan mendatar: anak yang lebih berat duduk lebih dekat ke poros.',go:function(S,v){var C=S.C;v.set(0,1100);S.line(160,64,240,64,{stroke:C.orange,'stroke-width':1.2});S.line(240,60,240,68,{stroke:C.orange});S.lab(200,58,'2 m',C.orange,{'font-size':11})}}
]`),

  'FIS.C26.F.MEKANIKA.L.ROTASI': sc(1, 'Animasi: penari merapatkan lengan, momen inersia mengecil', String.raw`[
{say:'Tanpa torsi luar, momentum sudut L = I · ω tetap. Penari dilihat dari atas.',go:function(S,v){var C=S.C;S.circ(110,92,62,{fill:'none',stroke:C.line,'stroke-width':1,'stroke-dasharray':'3 4',still:1});v.g=S.g();
 v.arm=S.el('line',{x1:50,y1:92,x2:170,y2:92,stroke:C.orange,'stroke-width':6,'stroke-linecap':'round',still:1},v.g);S.el('circle',{cx:110,cy:92,r:16,fill:C.soft,stroke:C.blue,'stroke-width':2,still:1},v.g);S.el('circle',{cx:110,cy:80,r:4,fill:C.blue,still:1},v.g);
 v.spin=function(n,ms){S.tw(ms,function(p){v.g.setAttribute('transform','rotate('+(p*360*n)+' 110 92)')})};S.lab(250,40,'L = I · ω tetap',C.ink,{'font-size':13})}},
{say:'Lengan terentang: momen inersianya besar, penari berputar 1 putaran/s.',go:function(S,v){v.spin(1,2600);S.lab(250,80,'I besar',S.C.blue);S.lab(250,98,'ω = 1 putaran/s',S.C.blue)}},
{say:'Penari merapatkan lengan, sehingga momen inersianya tinggal sepertiga.',go:function(S,v){S.to(v.arm,{x1:92,x2:128},1000);S.lab(250,126,'I menjadi ⅓',S.C.orange)}},
{say:'Supaya I · ω tetap, kecepatan sudutnya menjadi 3 kali: 3 putaran/s.',go:function(S,v){v.spin(3,2600);S.lab(250,146,'ω = 3 putaran/s',S.C.orange,{'font-size':12})}}
]`),

  'FIS.C26.F.FLUIDA.L.TEKANAN_DAN_GAYA_APUNG': sc(1, 'Animasi: kayu terapung dengan 2/5 volumenya tercelup', String.raw`[
{say:'Sepotong kayu dimasukkan ke dalam air.',go:function(S,v){var C=S.C;v.w=S.rect(62,100,196,68,{fill:'#bae6fd',stroke:'none',rx:0});S.path('M60 50 V170 H260 V50',{stroke:C.ink,'stroke-width':2,still:1});v.k=S.g();S.el('rect',{x:130,y:20,width:60,height:50,rx:2,fill:'#d6a46c',stroke:C.ink,'stroke-width':1.5,still:1},v.k);S.move(v.k,0,46,1200);S.to(v.w,{y:96,height:72},1200)}},
{say:'Kayu menyingkirkan air. Air mendorongnya ke atas dengan gaya apung Fₐ = ρ_air · g · V_tercelup.',go:function(S,v){var C=S.C;S.line(130,96,190,96,{stroke:C.blue,'stroke-width':1.5,'stroke-dasharray':'3 3'});S.vec(150,91,0,-46,'Fₐ',C.blue,-14,16)}},
{say:'Terapung diam: gaya apung sama dengan berat kayu.',go:function(S,v){var C=S.C;S.vec(170,91,0,46,'w',C.red,12,-4);S.lab(286,90,'Fₐ = w',C.ink,{'font-size':12})}},
{say:'Yang tercelup 2/5 bagian, jadi ρ_kayu = 2/5 × 1.000 = 400 kg/m³.',go:function(S,v){var C=S.C;S.rect(130,96,60,20,{fill:C.blue,stroke:'none','fill-opacity':0.3,rx:0});S.lab(196,112,'2/5 tercelup',C.blue,{'font-size':10,'text-anchor':'start'});S.box(180,8,132,24,'ρ = 400 kg/m³',{fill:'#fff',stroke:C.ink,fs:12})}}
]`),

  'FIS.C26.F.FLUIDA.L.PASCAL': sc(1, 'Animasi: dongkrak hidrolik 4 cm² dan 120 cm²', String.raw`[
{say:'Dongkrak hidrolik: pengisap kecil 4 cm² dan pengisap besar 120 cm², diisi zat cair tertutup.',go:function(S,v){var C=S.C;S.path('M40 70 V160 H290 V80 H180 V130 H80 V70',{fill:'#bae6fd',stroke:C.ink,'stroke-width':2,still:1});
 v.cov=S.rect(41,70,38,0,{fill:'#f8fafc',stroke:'none',rx:0,still:1});v.p1=S.rect(42,70,36,8,{fill:C.ink,stroke:'none',rx:1});v.p2=S.g();S.el('rect',{x:182,y:80,width:106,height:10,rx:1,fill:C.ink,still:1},v.p2);S.el('rect',{x:206,y:44,width:60,height:36,rx:4,fill:C.soft2,stroke:C.orange,'stroke-width':1.5,still:1},v.p2);S.el('text',{x:236,y:66,'text-anchor':'middle','font-size':10,'font-weight':700,fill:C.ink,still:1},v.p2).textContent='beban';
 S.t(60,176,'4 cm²',{'font-size':10,fill:C.mut});S.t(235,176,'120 cm²',{'font-size':10,fill:C.mut})}},
{say:'Gaya 100 N menekan pengisap kecil. Tekanannya 100 / 4 = 25 N/cm².',go:function(S,v){var C=S.C;S.vec(60,22,0,40,'100 N',C.red,28,-16);S.to(v.p1,{y:82},1000);S.to(v.cov,{height:12},1000);S.lab(134,30,'P = 25 N/cm²',C.ink,{'font-size':11})}},
{say:'Tekanan itu diteruskan sama besar ke seluruh zat cair, sampai ke pengisap besar.',go:function(S,v){var C=S.C;[[130,145,-16,0],[130,145,16,0],[60,112,0,18],[210,124,0,-20],[235,124,0,-20],[260,124,0,-20]].forEach(function(a){S.arrow(a[0],a[1],a[0]+a[2],a[1]+a[3],{stroke:C.blue,'stroke-width':1.5})})}},
{say:'F₂ = 25 N/cm² × 120 cm² = 3.000 N: 30 kali gaya tekan, cukup untuk mengangkat beban.',go:function(S,v){S.move(v.p2,0,-6,1000);S.lab(236,30,'F₂ = 3.000 N',S.C.green,{'font-size':12})}}
]`),

  'FIS.C26.F.FLUIDA.L.KONTINUITAS_DAN_BERNOULLI': sc(0, 'Animasi: aliran makin cepat di pipa yang menyempit', String.raw`[
{say:'Air mengalir dari bagian pipa 12 cm² ke bagian yang menyempit menjadi 4 cm².',go:function(S,v){var C=S.C;S.path('M14 60 H150 L190 80 H306 V100 H190 L150 120 H14 Z',{fill:'#e0f2fe',stroke:C.ink,'stroke-width':2,still:1});S.t(80,140,'A₁ = 12 cm²',{'font-size':10,fill:C.mut,still:1});S.t(248,122,'A₂ = 4 cm²',{'font-size':10,fill:C.mut,still:1})}},
{say:'Volume air yang lewat tiap detik sama di setiap bagian pipa, jadi di bagian sempit air harus bergerak lebih cepat.',go:function(S,v){var C=S.C,T=156+38,ds=[],P=function(t,y){var x,k;if(t<136){x=18+t;k=1}else if(t<156){x=154+(t-136)*2;k=1-(t-136)/20*2/3}else{x=194+(t-156)*3;k=1/3}return [x,90+(y-90)*k]};
 for(var i=0;i<12;i++)for(var j=0;j<3;j++)ds.push({c:S.circ(0,0,2.6,{fill:C.blue}),o:i*T/12+j*5,y:72+j*18});
 S.tw(3000,function(p){ds.forEach(function(d){var q=P((d.o+p*T*1.3)%T,d.y);d.c.setAttribute('cx',q[0].toFixed(1));d.c.setAttribute('cy',q[1].toFixed(1))})})}},
{say:'Persamaan kontinuitas: A₁v₁ = A₂v₂, yaitu 12 × 3 = 4 × v₂.',go:function(S,v){var C=S.C;S.vec(60,48,30,0,'v₁ = 3 m/s',C.blue,-15,-8);S.lab(160,170,'12 × 3 = 4 × v₂',C.ink,{'font-size':12})}},
{say:'v₂ = 9 m/s: penampang 3 kali lebih kecil, aliran 3 kali lebih cepat.',go:function(S,v){S.vec(214,66,70,0,'v₂ = 9 m/s',S.C.orange,-34,-6)}}
]`),

  'FIS.C26.F.TERMAL.L.KALOR_DAN_PERUBAHAN_WUJUD': sc(1, 'Animasi: asas Black, 100 g air 90 °C dicampur 400 g air 15 °C', String.raw`[
{say:'Air panas 100 g bersuhu 90 °C akan dicampur dengan air dingin 400 g bersuhu 15 °C.',go:function(S,v){var C=S.C;v.hb=S.beaker(30,60,60,70,26,'#fecaca');S.lab(60,146,'100 g · 90 °C',C.red,{'font-size':10});S.beaker(190,40,100,100,62,'#bfdbfe');S.lab(240,156,'400 g · 15 °C',C.blue,{'font-size':10})}},
{say:'Air panas melepas kalor, air dingin menerimanya, sampai suhu keduanya sama.',go:function(S,v){var C=S.C;S.draw(S.path('M96 80 Q140 50 180 76',{stroke:C.orange,'stroke-width':3}),800);S.arrow(174,72,184,80,{stroke:C.orange,'stroke-width':3});S.lab(140,52,'kalor',C.orange,{'font-size':10})}},
{say:'Kalor dilepas = kalor diterima: 100 × (90 − T) = 400 × (T − 15).',go:function(S,v){S.box(20,6,280,24,'100 × (90 − T) = 400 × (T − 15)',{fill:'#fff',stroke:S.C.ink,fs:12})}},
{say:'T = (100 × 90 + 400 × 15) / 500 = 30 °C. Suhu campuran selalu di antara kedua suhu awal.',go:function(S,v){var C=S.C,r=S.rect(192,138,96,0,{fill:'#ddd6fe',stroke:'none',rx:0}),h=v.hb.firstChild;S.to(r,{y:80,height:58},1000);S.tw(1000,function(p){h.style.opacity=1-p});S.lab(240,112,'T = 30 °C',C.purple,{'font-size':12})}}
]`),

  'FIS.C26.F.TERMAL.L.HUKUM_I_TERMODINAMIKA': sc(0, 'Animasi: gas menerima kalor 900 J dan melakukan usaha 350 J', String.raw`[
{say:'Gas dalam silinder berpengisap menerima kalor Q = 900 J dari pemanas.',go:function(S,v){var C=S.C;S.path('M50 30 V150 H150 V30',{stroke:C.ink,'stroke-width':2.5,still:1});v.pis=S.g();S.el('rect',{x:52,y:70,width:96,height:10,fill:C.mut,still:1},v.pis);S.el('line',{x1:100,y1:70,x2:100,y2:30,stroke:C.mut,'stroke-width':4,still:1},v.pis);
 v.gas=S.parts(54,82,92,66,14,3.5,C.blue,2);S.path('M80 172 Q86 160 92 172 Q98 160 104 172 Q110 160 116 172',{fill:'#fdba74',stroke:C.orange,'stroke-width':1.5});S.lab(186,164,'Q = 900 J',C.red,{'font-size':11})}},
{say:'Gas memuai dan mendorong pengisap ke atas: gas melakukan usaha W = 350 J.',go:function(S,v){S.move(v.pis,0,-26,1200);S.lab(200,60,'W = 350 J',S.C.green,{'font-size':11});S.vec(162,70,0,-24,'',S.C.green)}},
{say:'Sisanya menambah energi dalam gas: partikelnya bergerak lebih cepat dan suhunya naik.',go:function(S,v){S.tw(2400,function(p){v.gas.setAttribute('transform','translate('+(3*Math.sin(p*60)).toFixed(1)+' '+(-8+3*Math.cos(p*47)).toFixed(1)+')')})}},
{say:'Hukum I: Q = ΔU + W, jadi ΔU = 900 − 350 = 550 J.',go:function(S,v){var C=S.C;S.rect(176,100,128,14,{fill:C.soft,stroke:C.blue,rx:2});var a=S.rect(176,100,0,14,{fill:'#86efac',stroke:'none',rx:2});S.to(a,{width:50},800);S.t(201,130,'W 350',{'font-size':9,fill:C.green});S.t(266,130,'ΔU 550 J',{'font-size':9,fill:C.blue,'font-weight':700})}}
]`),

  'FIS.C26.F.TERMAL.L.MESIN': sc(0, 'Animasi: aliran energi mesin kalor, Q₁ = 2.000 J', String.raw`[
{say:'Mesin kalor bekerja di antara reservoir panas dan reservoir dingin.',go:function(S,v){var C=S.C;S.box(90,6,140,30,'reservoir panas T₁',{fill:'#fee2e2',stroke:C.red});S.box(90,144,140,30,'reservoir dingin T₂',{fill:C.soft,stroke:C.blue});S.circ(160,90,22,{fill:'#fff',stroke:C.ink,'stroke-width':2});S.t(160,94,'mesin',{'font-size':10,'font-weight':700})}},
{say:'Tiap siklus, mesin menyerap kalor Q₁ = 2.000 J dari reservoir panas.',go:function(S,v){S.draw(S.arrow(160,38,160,66,{stroke:S.C.red,'stroke-width':3.5}),700);S.lab(206,56,'Q₁ = 2.000 J',S.C.red,{'font-size':11})}},
{say:'Sebagian dibuang ke reservoir dingin, Q₂ = 1.500 J. Sisanya menjadi usaha W = Q₁ − Q₂ = 500 J.',go:function(S,v){var C=S.C;S.draw(S.arrow(160,114,160,140,{stroke:C.blue,'stroke-width':3}),700);S.lab(206,132,'Q₂ = 1.500 J',C.blue,{'font-size':11});S.draw(S.arrow(184,90,262,90,{stroke:C.green,'stroke-width':3}),700);S.lab(266,80,'W = 500 J',C.green,{'font-size':11,'text-anchor':'middle'})}},
{say:'Efisiensi η = W / Q₁ = 500 / 2.000 = 25%. Kalor buangan Q₂ tidak pernah bisa nol.',go:function(S,v){S.box(10,74,96,30,'η = 25%',{fill:'#fff',stroke:S.C.ink,fs:13})}}
]`),

  'FIS.C26.F.GELOMBANG.L.SUPERPOSISI_DAN_INTERFERENSI': sc(0, 'Animasi: superposisi saling menguatkan dan saling melemahkan', String.raw`[
{say:'Dua gelombang bertemu di tempat yang sama. Simpangannya dijumlahkan titik demi titik.',go:function(S,v){var C=S.C;v.d=function(y,A,ph){var d='';for(var i=0;i<=120;i++){var x=40+i*2.3;d+=(i?'L':'M')+x.toFixed(1)+' '+(y-A*Math.sin(i/120*4*Math.PI+ph)).toFixed(1)}return d};
 [32,82,140].forEach(function(y){S.line(36,y,318,y,{stroke:C.line,'stroke-width':1,still:1})});S.t(18,36,'A',{'font-size':11,'font-weight':700,fill:C.blue,still:1});S.t(18,86,'B',{'font-size':11,'font-weight':700,fill:C.orange,still:1});S.t(18,144,'A+B',{'font-size':10,'font-weight':700,fill:C.green,still:1});
 S.draw(S.path(v.d(32,12,0),{stroke:C.blue,'stroke-width':2}),800);v.b=S.path(v.d(82,12,0),{stroke:C.orange,'stroke-width':2});S.draw(v.b,800);v.ph=0}},
{say:'Sefase, puncak bertemu puncak: simpangan totalnya dua kali lipat. Saling menguatkan.',go:function(S,v){v.r=S.path(v.d(140,24,0),{stroke:S.C.green,'stroke-width':2.5});S.draw(v.r,900)}},
{say:'Gelombang B digeser setengah panjang gelombang, sehingga puncak A bertemu lembah B.',go:function(S,v){S.tw(1400,function(p){var ph=p*Math.PI;v.b.setAttribute('d',v.d(82,12,ph));v.r.setAttribute('d',v.d(140,24*Math.cos(ph/2),ph/2))})}},
{say:'Hasilnya saling melemahkan. Dengan amplitudo sama, simpangan totalnya nol di semua titik.',go:function(S,v){S.lab(180,128,'saling melemahkan',S.C.green,{'font-size':10})}}
]`),

  'FIS.C26.F.GELOMBANG.L.RESONANSI': sc(1, 'Animasi: resonansi kolom udara dengan garpu tala 500 Hz', String.raw`[
{say:'Garpu tala 500 Hz digetarkan di atas tabung berisi air. Permukaan air diturunkan perlahan.',go:function(S,v){var C=S.C;v.Y=function(L){return 26+L*2.35};v.w=S.rect(142,40,36,138,{fill:'#bae6fd',stroke:'none',rx:0});S.path('M140 26 V178 M180 26 V178',{stroke:C.ink,'stroke-width':2,still:1});
 S.path('M152 2 V16 Q160 24 168 16 V2',{stroke:C.mut,'stroke-width':3,still:1});v.env=S.path('M0 0',{stroke:C.purple,'stroke-width':1.5});
 v.lv=function(L,ms){S.to(v.w,{y:v.Y(L),height:178-v.Y(L)},ms)};v.shape=function(L,lam){var d='',e='';for(var i=0;i<=30;i++){var y=26+L*2.35*i/30,a=14*Math.cos(2*Math.PI*(L*i/30)/lam);d+=(i?'L':'M')+(160+a).toFixed(1)+' '+y.toFixed(1);e+=(i?'L':'M')+(160-a).toFixed(1)+' '+y.toFixed(1)}v.env.setAttribute('d',d+' '+e)};v.lv(8,1000)}},
{say:'Bunyi terdengar paling keras pertama kali saat kolom udara 17 cm. Itulah resonansi pertama: L = λ/4.',go:function(S,v){var C=S.C;v.lv(17,1000);v.shape(17,68);S.line(186,26,186,v.Y(17),{stroke:C.orange,'stroke-width':1.2});S.lab(194,66,'17 cm',C.orange,{'font-size':10,'text-anchor':'start'})}},
{say:'Jadi λ = 4 × 17 = 68 cm, dan cepat rambat bunyi v = λ · f = 0,68 × 500 = 340 m/s.',go:function(S,v){S.box(214,96,100,40,'λ = 68 cm\nv = 340 m/s',{fill:'#fff',stroke:S.C.ink,fs:11})}},
{say:'Air diturunkan lagi. Resonansi berikutnya terjadi pada 3λ/4 = 51 cm.',go:function(S,v){v.lv(51,1300);v.shape(51,68);S.lab(132,v.Y(51)-4,'51 cm',S.C.purple,{'font-size':10,'text-anchor':'end'})}}
]`),

  'FIS.C26.F.GELOMBANG.L.OPTIK': sc(0, 'Animasi: diagram sinar lensa cembung, benda 15 cm, fokus 10 cm', String.raw`[
{say:'Benda 15 cm di depan lensa cembung berfokus 10 cm.',go:function(S,v){var C=S.C;S.line(8,100,312,100,{stroke:C.mut,'stroke-width':1,still:1});S.el('ellipse',{cx:130,cy:100,rx:7,ry:62,fill:'#dbeafe',stroke:C.blue,'stroke-width':1.5});
 [90,170].forEach(function(x){S.circ(x,100,2.5,{fill:C.ink})});S.t(90,114,'F',{'font-size':10});S.t(170,114,'F',{'font-size':10});S.arrow(70,100,70,80,{stroke:C.orange,'stroke-width':3});S.t(70,118,'benda',{'font-size':9,fill:C.orange})}},
{say:'Sinar yang sejajar sumbu utama dibiaskan melalui titik fokus di belakang lensa.',go:function(S,v){var C=S.C;S.draw(S.path('M70 80 H130 L280 155',{stroke:'#eab308','stroke-width':2}),1000)}},
{say:'Sinar melalui pusat lensa diteruskan lurus. Kedua sinar berpotongan di tempat bayangan terbentuk.',go:function(S,v){var C=S.C;S.draw(S.path('M70 80 L280 150',{stroke:'#f97316','stroke-width':2}),1000);S.arrow(250,100,250,140,{stroke:C.purple,'stroke-width':3});S.t(250,92,'bayangan',{'font-size':9,fill:C.purple})}},
{say:'1/s′ = 1/10 − 1/15 = 1/30, jadi s′ = 30 cm. Bayangannya nyata, terbalik, diperbesar 30/15 = 2 kali.',go:function(S,v){S.box(184,12,128,40,"s′ = 30 cm\nM = 2 kali",{fill:'#fff',stroke:S.C.ink,fs:11})}}
]`),

  'FIS.C26.F.GELOMBANG.L.DOPPLER': sc(0, 'Animasi: muka gelombang merapat di depan sumber yang bergerak', String.raw`[
{say:'Sumber bunyi diam: muka gelombangnya lingkaran yang berjarak sama ke segala arah.',go:function(S,v){var C=S.C;v.cs=[];for(var i=0;i<5;i++)v.cs.push(S.circ(160,92,14+i*16,{fill:'none',stroke:C.blue,'stroke-width':1.5}));v.src=S.circ(160,92,6,{fill:C.red})}},
{say:'Sumber bergerak ke kanan: tiap muka gelombang dipancarkan dari posisi yang makin ke kanan.',go:function(S,v){S.tw(1400,function(p){v.cs.forEach(function(c,i){c.setAttribute('cx',160+p*(4-i)*14);c.setAttribute('r',14+i*16)});v.src.setAttribute('cx',160+p*62)});S.vec(222,150,30,0,'',S.C.red)}},
{say:'Di depan sumber muka gelombang merapat: panjang gelombangnya lebih pendek, frekuensi yang terdengar lebih tinggi.',go:function(S,v){var C=S.C;S.circ(298,92,6,{fill:C.green});S.lab(298,120,'lebih tinggi',C.green,{'font-size':10,'text-anchor':'end'})}},
{say:'Di belakang sumber muka gelombang merenggang: frekuensi yang terdengar lebih rendah.',go:function(S,v){var C=S.C;S.circ(20,92,6,{fill:C.purple});S.lab(24,120,'lebih rendah',C.purple,{'font-size':10,'text-anchor':'start'})}}
]`),

  'FIS.C26.F.ELEKTRO.L.HUKUM_RANGKAIAN': sc(1, 'Animasi: resistor 3 Ω dan 6 Ω seri pada 18 V', String.raw`[
{say:'Resistor 3 Ω dan 6 Ω disusun seri dengan baterai 18 V.',go:function(S,v){var C=S.C;S.path('M40 40 H100 L104 32 L110 48 L116 32 L122 48 L128 32 L132 40 H190 L194 32 L200 48 L206 32 L212 48 L218 32 L224 48 L230 32 L234 40 H280 V140 H40 V100 M40 80 V40',{stroke:C.ink,'stroke-width':2,still:1});
 S.line(28,80,52,80,{stroke:C.ink,'stroke-width':3,still:1});S.line(34,100,46,100,{stroke:C.ink,'stroke-width':3,still:1});S.lab(58,94,'18 V',C.ink,{'font-size':10,'text-anchor':'start'});S.lab(118,24,'3 Ω',C.blue);S.lab(212,24,'6 Ω',C.orange)}},
{say:'Arusnya sama di seluruh rangkaian: I = 18 / (3 + 6) = 2 A.',go:function(S,v){var C=S.C,P=S.path('M40 80 V40 H280 V140 H40 V100',{stroke:'none'}),L=P.getTotalLength(),ds=[];for(var i=0;i<8;i++)ds.push(S.circ(0,0,3,{fill:C.orange}));S.tw(2600,function(p){ds.forEach(function(d,i){var q=P.getPointAtLength(((i/8+p*0.5)%1)*L);d.setAttribute('cx',q.x);d.setAttribute('cy',q.y)})});S.lab(150,160,'I = 2 A',C.orange,{'font-size':12})}},
{say:'Tegangan terbagi sebanding hambatan: V₁ = 2 × 3 = 6 V dan V₂ = 2 × 6 = 12 V.',go:function(S,v){var C=S.C;S.bars(80,64,180,56,[6,12],['V₁','V₂'],[C.blue,C.orange],12);S.lab(125,86,'6 V',C.blue,{'font-size':10});S.lab(215,58,'12 V',C.orange,{'font-size':10})}},
{say:'Jumlahnya 6 + 12 = 18 V, sama dengan tegangan baterai. Daya pada resistor 6 Ω: P = I²R = 4 × 6 = 24 W.',go:function(S,v){S.box(200,148,110,26,'P₆ = 24 W',{fill:'#fff',stroke:S.C.ink,fs:12})}}
]`),

  'FIS.C26.F.ELEKTRO.L.KIRCHHOFF': sc(0, 'Animasi: hukum I Kirchhoff di titik cabang, 7 A masuk', String.raw`[
{say:'Arus 7 A masuk ke sebuah titik cabang.',go:function(S,v){var C=S.C;[[20,90],[290,30],[300,90],[290,150]].forEach(function(p){S.line(160,90,p[0],p[1],{stroke:C.ink,'stroke-width':2,still:1})});S.circ(160,90,6,{fill:C.ink,still:1});S.vec(40,90,70,0,'7 A',C.red,-30,-8)}},
{say:'Dari titik itu, satu cabang membawa 3 A dan cabang lain 1,5 A keluar.',go:function(S,v){var C=S.C;S.vec(186,77,60,-28,'3 A',C.blue,6,-4);S.vec(190,90,70,0,'1,5 A',C.blue,-20,-8)}},
{say:'Muatan tidak menumpuk di titik cabang: jumlah arus masuk sama dengan jumlah arus keluar.',go:function(S,v){var C=S.C,P=S.path('M20 90 H160',{stroke:'none'}),ds=[];for(var i=0;i<4;i++)ds.push(S.circ(0,0,3,{fill:C.orange}));S.tw(2400,function(p){ds.forEach(function(d,i){var q=P.getPointAtLength(((i/4+p)%1)*140);d.setAttribute('cx',q.x);d.setAttribute('cy',q.y)})});S.lab(160,20,'ΣI masuk = ΣI keluar',C.ink,{'font-size':11})}},
{say:'7 = 3 + 1,5 + I₃, jadi cabang ketiga membawa I₃ = 2,5 A keluar.',go:function(S,v){S.vec(186,103,60,28,'I₃ = 2,5 A',S.C.green,10,14)}}
]`),

  'FIS.C26.F.ELEKTRO.L.INDUKSI_ELEKTROMAGNETIK': sc(0, 'Animasi: magnet digerakkan di dalam kumparan menimbulkan GGL induksi', String.raw`[
{say:'Kumparan dihubungkan ke galvanometer. Sebuah magnet batang berada di dekatnya.',go:function(S,v){var C=S.C;for(var i=0;i<6;i++)S.el('ellipse',{cx:150+i*14,cy:80,rx:7,ry:26,fill:'none',stroke:C.orange,'stroke-width':2,still:1});S.path('M150 106 V150 H200 M234 106 V150 H220',{stroke:C.ink,'stroke-width':1.5,still:1});
 S.circ(210,150,14,{fill:'#fff',stroke:C.ink,'stroke-width':1.5,still:1});v.nd=S.el('line',{x1:210,y1:152,x2:210,y2:140,stroke:C.red,'stroke-width':2,still:1});v.set=function(a,ms){var a0=v.a||0;v.a=a;S.tw(ms,function(p){v.nd.setAttribute('transform','rotate('+(a0+(a-a0)*p)+' 210 152)')})};
 v.m=S.g();S.el('rect',{x:20,y:70,width:40,height:20,fill:C.red,still:1},v.m);S.el('rect',{x:60,y:70,width:40,height:20,fill:C.blue,still:1},v.m);S.el('text',{x:40,y:84,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#fff',still:1},v.m).textContent='U';S.el('text',{x:80,y:84,'text-anchor':'middle','font-size':11,'font-weight':700,fill:'#fff',still:1},v.m).textContent='S'}},
{say:'Magnet bergerak masuk: fluks magnet di kumparan berubah, jarum galvanometer menyimpang. Timbul GGL induksi.',go:function(S,v){S.move(v.m,70,0,1200);v.set(35,600)}},
{say:'Magnet diam di dalam kumparan: fluksnya tidak berubah, jadi jarum kembali ke nol.',go:function(S,v){v.set(0,800)}},
{say:'Magnet ditarik keluar lebih cepat: jarum menyimpang ke arah sebaliknya dan lebih jauh. ε = N · ΔΦ / Δt.',go:function(S,v){S.move(v.m,-70,0,500);v.set(-55,400);S.lab(76,150,'ε = N · ΔΦ / Δt',S.C.ink,{'font-size':11})}}
]`),

  'FIS.C26.F.ELEKTRO.L.AC': sc(0, 'Animasi: tegangan bolak-balik dan nilai efektifnya, Vₘ = 100 V', String.raw`[
{say:'Generator menghasilkan tegangan bolak-balik V = Vₘ sin ωt.',go:function(S,v){v.F=S.frame({x0:0,x1:40,y0:-120,y1:120,L:40,R:282,T:18,B:162,dx:10,dy:40,ly:100,xl:'t (ms)',yl:'V'});[10,20,30,40].forEach(function(t){S.t(v.F.X(t),176,String(t),{'font-size':9,fill:S.C.mut,still:1})})}},
{say:'Tegangan naik ke puncak Vₘ = 100 V, turun, lalu berbalik arah. Pada 50 Hz satu gelombang lamanya 20 ms.',go:function(S,v){S.fn(v.F,function(t){return 100*Math.sin(2*Math.PI*t/20)},0,40,{stroke:S.C.blue,'stroke-width':2.5},1800)}},
{say:'Alat ukur tidak menunjukkan puncaknya, melainkan nilai efektif V_ef = Vₘ / √2.',go:function(S,v){var F=v.F;S.seg(F,0,70.7,40,70.7,{stroke:S.C.orange,'stroke-width':1.5,'stroke-dasharray':'5 3'});S.lab(F.X(30),F.Y(70.7)-5,'V_ef',S.C.orange,{'font-size':10})}},
{say:'V_ef = 100 / √2 ≈ 71 V. Tegangan searah 71 V memberi efek panas yang sama pada sebuah resistor.',go:function(S,v){S.box(214,2,96,22,'V_ef ≈ 71 V',{fill:'#fff',stroke:S.C.orange,fs:11})}}
]`),

  'FIS.C26.F.ELEKTRO.L.EM': sc(0, 'Animasi: medan listrik dan medan magnet merambat bersama', String.raw`[
{say:'Medan listrik yang berubah menimbulkan medan magnet yang berubah, dan sebaliknya.',go:function(S,v){var C=S.C;S.arrow(20,100,306,100,{stroke:C.mut,'stroke-width':1.5,still:1});S.t(306,174,'arah rambat →',{'font-size':9,fill:C.mut,'text-anchor':'end',still:1});
 v.E=function(ph){var d='';for(var i=0;i<=100;i++){var x=24+i*2.7;d+=(i?'L':'M')+x.toFixed(1)+' '+(100-40*Math.sin(i/100*4*Math.PI-ph)).toFixed(1)}return d};v.B=function(ph){var d='';for(var i=0;i<=100;i++){var x=24+i*2.7,s=Math.sin(i/100*4*Math.PI-ph);d+=(i?'L':'M')+(x-18*s).toFixed(1)+' '+(100+18*s).toFixed(1)}return d}}},
{say:'Medan listrik E bergetar naik-turun.',go:function(S,v){v.e=S.path(v.E(0),{stroke:S.C.blue,'stroke-width':2});S.draw(v.e,900);S.lab(40,44,'E',S.C.blue,{'font-size':13})}},
{say:'Medan magnet B bergetar tegak lurus E (digambar miring, keluar-masuk bidang). Keduanya tegak lurus arah rambat.',go:function(S,v){v.b=S.path(v.B(0),{stroke:S.C.orange,'stroke-width':2});S.draw(v.b,900);S.lab(14,138,'B',S.C.orange,{'font-size':13})}},
{say:'Gelombang ini merambat tanpa medium. Di ruang hampa cepat rambatnya 3 × 10⁸ m/s.',go:function(S,v){S.tw(2600,function(p){v.e.setAttribute('d',v.E(p*4*Math.PI));v.b.setAttribute('d',v.B(p*4*Math.PI))});S.lab(220,30,'c = 3 × 10⁸ m/s',S.C.ink,{'font-size':12})}}
]`),

  'FIS.C26.F.MODERN.L.SEMI': sc(0, 'Animasi: doping silikon menjadi tipe-n dan tipe-p', String.raw`[
{say:'Kristal silikon: tiap atom Si (valensi 4) berbagi elektron dengan empat atom tetangganya.',go:function(S,v){var C=S.C;v.P=function(i,j){return [70+i*60,36+j*54]};for(var i=0;i<3;i++)for(var j=0;j<3;j++){var p=v.P(i,j);if(i<2)S.line(p[0]+14,p[1],p[0]+46,p[1],{stroke:C.line,'stroke-width':4,still:1});if(j<2)S.line(p[0],p[1]+14,p[0],p[1]+40,{stroke:C.line,'stroke-width':4,still:1})}
 v.at=[];for(var i2=0;i2<3;i2++)for(var j2=0;j2<3;j2++){var q=v.P(i2,j2);v.at.push(S.atom(q[0],q[1],14,'#e2e8f0','Si'))}}},
{say:'Satu atom Si diganti fosfor (valensi 5). Elektron kelimanya tidak ikut berikatan dan bebas bergerak.',go:function(S,v){var C=S.C;S.atom(130,90,14,'#bbf7d0','P');var e=S.circ(150,74,4,{fill:C.blue});S.tw(2200,function(p){e.setAttribute('cx',150+40*Math.sin(p*6.28));e.setAttribute('cy',74-6*Math.cos(p*6.28))})}},
{say:'Inilah semikonduktor tipe-n: pembawa muatan mayoritasnya elektron.',go:function(S,v){S.box(236,40,78,30,'tipe-n',{fill:S.C.soft3,stroke:S.C.green,fs:12})}},
{say:'Jika didoping boron (valensi 3), satu ikatan kekurangan elektron sehingga ada hole. Inilah tipe-p.',go:function(S,v){var C=S.C;S.atom(190,144,14,'#fed7aa','B');S.circ(160,144,5,{fill:'#fff',stroke:C.orange,'stroke-width':2});S.lab(160,170,'hole',C.orange,{'font-size':10});S.box(236,110,78,30,'tipe-p',{fill:C.soft2,stroke:C.orange,fs:12})}}
]`),

  'FIS.C26.F.MODERN.L.REPRESENTASI_BINER_DAN_LOGIKA': sc(0, 'Animasi: mengubah bilangan biner 1101 ke desimal', String.raw`[
{say:'Bilangan biner hanya memakai 0 dan 1. Nilai posisinya dari kanan: 1, 2, 4, 8.',go:function(S,v){var C=S.C;v.x=[60,120,180,240];[8,4,2,1].forEach(function(n,i){S.t(v.x[i]+20,40,String(n),{'font-size':14,'font-weight':700,fill:C.mut})})}},
{say:'Tulis 1101₂: satu digit di setiap posisi.',go:function(S,v){var C=S.C;v.bits=[1,1,0,1];v.rs=[];v.bits.forEach(function(b,i){v.rs.push(S.rect(v.x[i],54,40,44,{fill:'#fff',stroke:C.ink}));S.t(v.x[i]+20,86,String(b),{'font-size':22,'font-weight':700})})}},
{say:'Digit 1 berarti nilai posisinya dihitung; digit 0 berarti tidak.',go:function(S,v){var C=S.C;v.bits.forEach(function(b,i){var n=[8,4,2,1][i];S.color(v.rs[i],b?C.soft3:'#f1f5f9');S.color(v.rs[i],b?C.green:C.line,'stroke');S.t(v.x[i]+20,122,b?String(n):'0',{'font-size':14,'font-weight':700,fill:b?C.green:C.mut});if(i)S.t(v.x[i]-10,122,'+',{'font-size':14,fill:C.mut})})}},
{say:'1101₂ = 8 + 4 + 0 + 1 = 13.',go:function(S,v){S.box(110,140,100,30,'= 13',{fill:'#fff',stroke:S.C.ink,fs:15})}}
]`),

  'FIS.C26.F.MODERN.L.RELATIVITAS': sc(1, 'Animasi: kontraksi panjang roket 0,6c', String.raw`[
{say:'Roket membawa batang. Diukur awak roket, yang diam terhadap batang, panjangnya L₀ = 10 m.',go:function(S,v){var C=S.C;v.r=S.g();S.el('path',{d:'M30 70 H120 L140 80 L120 90 H30 Z',fill:'#e2e8f0',stroke:C.ink,'stroke-width':1.5,still:1},v.r);S.el('rect',{x:40,y:100,width:100,height:8,fill:C.orange,still:1},v.r);v.l=S.lab(90,128,'L₀ = 10 m',C.orange,{'font-size':11})}},
{say:'Roket melaju 0,6c terhadap Bumi. Faktornya γ = 1 / √(1 − 0,6²) = 1 / 0,8 = 1,25.',go:function(S,v){S.move(v.r,120,0,1400);S.move(v.l,120,0,1400);S.lab(160,30,'γ = 1,25',S.C.ink,{'font-size':13})}},
{say:'Menurut pengamat di Bumi, roket dan batang memendek searah gerak: L = L₀ / γ = 10 / 1,25 = 8 m.',go:function(S,v){var C=S.C;S.path('M150 70 H240 L260 80 L240 90 H150 Z',{stroke:C.purple,'stroke-width':1,'stroke-dasharray':'3 3'});S.tw(1000,function(p){v.r.setAttribute('transform','translate(150 0) scale('+(1-0.2*p)+' 1) translate(-30 0)')});S.lab(220,150,'L = 8 m (dilihat dari Bumi)',C.purple,{'font-size':10})}},
{say:'Jam di roket juga tampak lambat: 4 s menurut awak tercatat 4 × 1,25 = 5 s oleh pengamat di Bumi.',go:function(S,v){S.box(16,150,110,24,'4 s → 5 s',{fill:'#fff',stroke:S.C.ink,fs:12})}}
]`),

  'FIS.C26.F.MODERN.L.KUANTUM_DAN_INTI_ATOM': sc(1, 'Animasi: efek fotolistrik pada logam W₀ = 2,5 eV', String.raw`[
{say:'Cahaya diarahkan ke logam yang fungsi kerjanya W₀ = 2,5 eV.',go:function(S,v){var C=S.C;S.rect(150,130,160,30,{fill:'#cbd5e1',stroke:C.mut,rx:2,still:1});S.t(230,150,'logam · W₀ = 2,5 eV',{'font-size':10,'font-weight':700,still:1});v.ph=function(x0,y0,c){var d='';for(var i=0;i<=20;i++){var t=i/20,x=x0+(196-x0)*t,y=y0+(128-y0)*t;d+=(i?'L':'M')+(x+3*Math.sin(t*30)).toFixed(1)+' '+(y-3*Math.sin(t*30)).toFixed(1)}S.draw(S.path(d,{stroke:c,'stroke-width':2}),700)}}},
{say:'Foton 4 eV mengenai logam. Energinya lebih besar dari W₀, jadi sebuah elektron lepas.',go:function(S,v){var C=S.C;v.ph(60,20,C.purple);S.lab(70,14,'foton 4 eV',C.purple,{'font-size':10});var e=S.circ(206,126,4,{fill:C.blue});S.move(e,40,-80,1300)}},
{say:'Energi kinetik maksimum elektron: Ekₘₐₖₛ = hf − W₀ = 4 − 2,5 = 1,5 eV.',go:function(S,v){S.lab(272,30,'Ek = 1,5 eV',S.C.blue,{'font-size':12})}},
{say:'Foton 2 eV tidak melepaskan elektron, seterang apa pun cahayanya. Intensitas hanya menambah jumlah foton.',go:function(S,v){var C=S.C;[20,40].forEach(function(x){v.ph(x,70,C.red)});S.lab(26,94,'2 eV',C.red,{'font-size':10});S.lab(90,172,'tidak ada elektron',C.red,{'font-size':9})}}
]`),

  'FIS.C26.F.MODERN.L.INTI_ATOM': sc(0, 'Animasi: proton dan neutron pada inti oksigen-16 dan oksigen-18', String.raw`[
{say:'Inti atom berisi proton dan neutron. Pada ¹⁶₈O, nomor massa A = 16 dan nomor atom Z = 8.',go:function(S,v){var C=S.C;S.m(80,40,'^{16}_{8}O',{'font-size':22,'font-weight':700});v.pos=[];for(var i=0;i<18;i++){var a=i*2.4,r=4+3.2*Math.sqrt(i);v.pos.push([80+r*Math.cos(a)*1.9,104+r*Math.sin(a)*1.9])}}},
{say:'Z = 8 berarti intinya punya 8 proton.',go:function(S,v){var C=S.C;for(var i=0;i<16;i+=2){var p=v.pos[i];S.atom(p[0],p[1],7,'#fca5a5','+')}S.lab(80,170,'8 proton',C.red,{'font-size':10})}},
{say:'Neutronnya N = A − Z = 16 − 8 = 8.',go:function(S,v){var C=S.C;for(var i=1;i<16;i+=2){var p=v.pos[i];S.atom(p[0],p[1],7,'#cbd5e1','')}S.lab(150,104,'8 neutron',C.mut,{'font-size':10,'text-anchor':'start'})}},
{say:'Oksigen-18 juga punya 8 proton, tetapi 10 neutron. Atom bernomor atom sama dengan nomor massa berbeda disebut isotop.',go:function(S,v){var C=S.C;S.m(250,40,'^{18}_{8}O',{'font-size':22,'font-weight':700});for(var i=0;i<18;i++){var p=v.pos[i];S.atom(p[0]+170,p[1],7,i%2===0&&i<16?'#fca5a5':'#cbd5e1',i%2===0&&i<16?'+':'')}S.lab(250,170,'8 proton · 10 neutron',C.ink,{'font-size':10})}}
]`),

  'FIS.C26.F.MODERN.L.INTI': sc(0, 'Animasi: sampel 80 g meluruh dengan waktu paruh 3 hari', String.raw`[
{say:'Sampel radioaktif 80 g dengan waktu paruh 3 hari.',go:function(S,v){var C=S.C;v.F=S.frame({x0:0,x1:10,y0:0,y1:90,L:40,R:288,T:20,B:150,dx:3,dy:20,lx:3,ly:20,xl:'hari',yl:'g',nogrid:1});S.dot(v.F,0,80,C.blue,'80 g',8,4,'start')}},
{say:'Setelah 3 hari, separuh inti meluruh: tersisa 40 g.',go:function(S,v){var F=v.F;S.seg(F,3,0,3,40,{stroke:S.C.line,'stroke-width':1,'stroke-dasharray':'3 3'});S.dot(F,3,40,S.C.orange,'40 g',6,-8,'start')}},
{say:'Setelah 6 hari, yaitu 2 kali waktu paruh, tersisa separuhnya lagi: 20 g.',go:function(S,v){var F=v.F;S.seg(F,6,0,6,20,{stroke:S.C.line,'stroke-width':1,'stroke-dasharray':'3 3'});S.dot(F,6,20,S.C.green,'20 g',6,-8,'start')}},
{say:'Pola ini berlanjut: tiap waktu paruh sisanya dikali ½, jadi N = N₀ (½)^(t/T).',go:function(S,v){var F=v.F;S.fn(F,function(t){return 80*Math.pow(0.5,t/3)},0,10,{stroke:S.C.purple,'stroke-width':2,'stroke-dasharray':'5 3'},1400);S.dot(F,9,10,S.C.purple,'10 g',0,-10)}}
]`),

  'FIS.C26.F.MEDAN.L.MUATAN_DAN_HUKUM_COULOMB': sc(1, 'Animasi: gaya Coulomb mengecil menjadi ¼ saat jarak 2 kali', String.raw`[
{say:'Dua muatan sejenis saling tolak. Gaya pada keduanya sama besar dan berlawanan arah.',go:function(S,v){var C=S.C;v.a=S.atom(120,80,14,'#fca5a5','+');v.b=S.atom(200,80,14,'#fca5a5','+');v.fa=S.arrow(106,80,46,80,{stroke:C.red,'stroke-width':3});v.fb=S.arrow(214,80,274,80,{stroke:C.red,'stroke-width':3});v.la=S.lab(76,68,'F',C.red);v.lb=S.lab(244,68,'F',C.red)}},
{say:'F = k q₁q₂ / r²: gaya berbanding terbalik dengan kuadrat jarak.',go:function(S,v){var C=S.C;S.line(120,110,200,110,{stroke:C.mut,'stroke-width':1.2});S.lab(160,124,'r',C.mut);S.lab(160,30,'F = k q₁q₂ / r²',C.ink,{'font-size':13})}},
{say:'Jarak dijadikan 2 kali: gaya menjadi 1/2² = ¼ kali semula.',go:function(S,v){var C=S.C;S.move(v.a,-40,0,1000);S.move(v.b,40,0,1000);S.to(v.fa,{x1:66,x2:51},1000);S.to(v.fb,{x1:254,x2:269},1000);S.move(v.la,-18,0,1000);S.move(v.lb,18,0,1000);S.line(80,140,240,140,{stroke:C.orange,'stroke-width':1.2});S.lab(160,154,'2r → F/4',C.orange)}},
{say:'Muatan berlawanan jenis saling tarik, dan besar gayanya dihitung dengan rumus yang sama.',go:function(S,v){var C=S.C;S.atom(40,170,8,'#fca5a5','+');S.atom(90,170,8,'#bfdbfe','−');S.arrow(50,170,62,170,{stroke:C.green,'stroke-width':2});S.arrow(80,170,68,170,{stroke:C.green,'stroke-width':2})}}
]`),

  'FIS.C26.F.MEDAN.L.MEDANLISTRIK': sc(1, 'Animasi: garis medan muatan positif, negatif, dan pasangannya', String.raw`[
{say:'Garis medan keluar dari muatan positif ke segala arah.',go:function(S,v){var C=S.C;for(var i=0;i<8;i++){var a=i*Math.PI/4;S.draw(S.arrow(60+16*Math.cos(a),92+16*Math.sin(a),60+44*Math.cos(a),92+44*Math.sin(a),{stroke:C.red,'stroke-width':1.5}),600)}S.atom(60,92,12,'#fca5a5','+')}},
{say:'Garis medan masuk ke muatan negatif.',go:function(S,v){var C=S.C;for(var i=0;i<8;i++){var a=i*Math.PI/4;S.draw(S.arrow(260+44*Math.cos(a),92+44*Math.sin(a),260+16*Math.cos(a),92+16*Math.sin(a),{stroke:C.blue,'stroke-width':1.5}),600)}S.atom(260,92,12,'#bfdbfe','−')}},
{say:'Pada pasangan + dan −, garis medan melengkung dari + ke −. Makin rapat garisnya, makin kuat medannya.',go:function(S,v){var C=S.C;[-60,-34,0,34,60].forEach(function(h){S.draw(S.path('M104 92 Q160 '+(92+h*1.6)+' 216 92',{stroke:C.purple,'stroke-width':1.5}),900)})}},
{say:'Muatan uji positif yang dilepas bergerak searah garis medan, dari + menuju −.',go:function(S,v){var C=S.C,P=S.path('M104 92 Q160 38 216 92',{stroke:'none'}),q=S.atom(104,92,6,'#fde68a','+'),L=P.getTotalLength();S.tw(1800,function(p){var t=P.getPointAtLength(p*L);q.setAttribute('transform','translate('+(t.x-104)+' '+(t.y-92)+')')})}}
]`),

  'FIS.C26.F.MEDAN.L.POTENSIAL': sc(1, 'Animasi: usaha memindahkan muatan 3 µC dari 10 V ke 60 V', String.raw`[
{say:'Di sekitar muatan positif, potensial makin besar makin dekat ke muatan: V = kQ / r.',go:function(S,v){var C=S.C;[[40,'60 V'],[80,'30 V'],[240,'10 V']].forEach(function(a){var r=a[0],h=Math.min(80,r)/r,d=Math.asin(Math.min(1,h))*180/Math.PI;S.arc(300,92,r,180-d,180+d,{stroke:C.line,'stroke-width':1.5});S.t(300-r,20,a[1],{'font-size':10,fill:C.mut,'font-weight':700})});S.atom(300,92,12,'#fca5a5','+')}},
{say:'Muatan uji q = 3 µC berada di titik A yang berpotensial 10 V.',go:function(S,v){v.q=S.atom(60,92,7,'#fde68a','q');S.lab(60,118,'A',S.C.ink)}},
{say:'Muatan dipindahkan ke titik B yang berpotensial 60 V, mendekati muatan sumber. Perlu usaha dari luar.',go:function(S,v){S.move(v.q,200,0,1400);S.lab(260,118,'B',S.C.ink);S.arrow(90,140,230,140,{stroke:S.C.orange,'stroke-width':2})}},
{say:'W = q(V_B − V_A) = 3 × 10⁻⁶ × (60 − 10) = 1,5 × 10⁻⁴ J.',go:function(S,v){S.box(20,150,240,26,'W = 3 × 10⁻⁶ × 50 = 1,5 × 10⁻⁴ J',{fill:'#fff',stroke:S.C.orange,fs:11})}}
]`),

  'FIS.C26.F.MEDAN.L.KAPASITOR': sc(0, 'Animasi: muatan pada kapasitor keping sejajar', String.raw`[
{say:'Kapasitor keping sejajar dihubungkan ke baterai: satu keping bermuatan +, keping lainnya −.',go:function(S,v){var C=S.C;v.k1=S.rect(110,40,8,100,{fill:C.red,stroke:'none',rx:1});v.k2=S.rect(170,40,8,100,{fill:C.blue,stroke:'none',rx:1});S.path('M114 140 V164 H134 M154 164 H174 V140',{stroke:C.ink,'stroke-width':1.5,still:1});S.line(134,156,134,172,{stroke:C.ink,'stroke-width':3,still:1});S.line(144,160,144,168,{stroke:C.ink,'stroke-width':3,still:1});S.line(144,164,154,164,{stroke:C.ink,'stroke-width':1.5,still:1})}},
{say:'C = Q / V: muatan yang tersimpan untuk tiap volt tegangan.',go:function(S,v){var C=S.C;for(var i=0;i<5;i++){S.t(100,56+i*18,'+',{'font-size':13,'font-weight':700,fill:C.red});S.t(190,56+i*18,'−',{'font-size':13,'font-weight':700,fill:C.blue})}S.lab(256,40,'C = Q / V',C.ink,{'font-size':13})}},
{say:'Luas keping diperbesar dua kali: pada tegangan yang sama muatannya dua kali, karena C = ε₀A / d.',go:function(S,v){var C=S.C;S.to(v.k1,{y:20,height:140},900);S.to(v.k2,{y:20,height:140},900);[24,40,144,160].forEach(function(y){S.t(100,y,'+',{'font-size':13,'font-weight':700,fill:C.red});S.t(190,y,'−',{'font-size':13,'font-weight':700,fill:C.blue})});S.lab(256,70,'A × 2 → C × 2',C.orange,{'font-size':11})}},
{say:'Bahan dielektrik di antara keping juga memperbesar kapasitasnya.',go:function(S,v){var r=S.rect(124,20,40,140,{fill:'#fde68a',stroke:'#eab308','fill-opacity':0.7});S.lab(256,110,'dielektrik',S.C.orange,{'font-size':11})}}
]`),

  'FIS.C26.F.MEDAN.L.LORENTZ': sc(0, 'Animasi: medan magnet melingkar di sekitar kawat berarus', String.raw`[
{say:'Sebuah kawat lurus panjang dialiri arus listrik ke atas.',go:function(S,v){var C=S.C;S.line(150,172,150,10,{stroke:C.ink,'stroke-width':4,still:1});S.vec(164,70,0,-46,'I',C.red,12,22)}},
{say:'Arus menimbulkan medan magnet berupa lingkaran-lingkaran di sekitar kawat.',go:function(S,v){var C=S.C;v.R=[[30,8],[56,14],[82,20]];v.e=v.R.map(function(r,i){return S.el('ellipse',{cx:150,cy:96,rx:r[0],ry:r[1],fill:'none',stroke:C.blue,'stroke-width':2-i*0.4})})}},
{say:'Kaidah tangan kanan: ibu jari searah arus, lipatan jari menunjukkan arah medan (berlawanan jarum jam dilihat dari atas).',go:function(S,v){var C=S.C,R=Math.PI/180;v.R.forEach(function(r){[70,250].forEach(function(t){var px=150+r[0]*Math.cos(t*R),py=96+r[1]*Math.sin(t*R),dx=r[0]*Math.sin(t*R),dy=-r[1]*Math.cos(t*R),n=Math.hypot(dx,dy);S.arrow(px-dx/n*5,py-dy/n*5,px+dx/n*5,py+dy/n*5,{stroke:C.blue,'stroke-width':2})})});S.lab(262,124,'B',C.blue,{'font-size':13})}},
{say:'Makin jauh dari kawat medannya makin lemah: B = μ₀I / (2πa).',go:function(S,v){S.color(v.e[2],'#bfdbfe','stroke');S.color(v.e[1],'#93c5fd','stroke');S.lab(250,30,'B = μ₀I / 2πa',S.C.ink,{'font-size':12})}}
]`),
};
