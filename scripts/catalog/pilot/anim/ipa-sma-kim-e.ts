// Adegan animasi Kimia SMA Fase E (kelas 10). Kunci = kode materi. Contoh yang sama dengan soal latihannya diganti
// (Li⁺/F⁻, Mg₃N₂, isotop boron, 6,4 g O₂, pembakaran CH₄, N₂ + 3H₂ dengan 2 dan 3 mol, N₂O/N₂O₃, H₂ + Cl₂, Al = 2, 8, 3).
import type { SceneDef } from './mat-smp.js';

const sc = (slide: 0 | 1, label: string, js: string, height = 330): SceneDef => ({ slide, label, js, height });

export const IPA_SMA_KIM_E_SCENES: Record<string, SceneDef> = {
  'KIM.C26.E.ATOM.L.ATOM_ION_DAN_MOLEKUL': sc(0, 'Animasi: atom Li melepas elektron, atom F menerimanya', String.raw`[
{say:'Atom litium netral: 3 proton di inti dan 3 elektron, satu di antaranya di kulit terluar.',go:function(S,v){var C=S.C;v.bohr=function(cx,cy,Z,sh){S.circ(cx,cy,10,{fill:'#fca5a5',stroke:C.ink,'stroke-width':1});S.t(cx,cy+4,Z+'+',{'font-size':9,'font-weight':700});var out=[];sh.forEach(function(n,i){var r=22+12*i;S.circ(cx,cy,r,{fill:'none',stroke:C.line,'stroke-width':1});for(var j=0;j<n;j++){var a=(i===0?j*180:(n===1?90:j*45))*Math.PI/180;out.push(S.circ(cx+r*Math.cos(a),cy-r*Math.sin(a),3.5,{fill:C.blue}))}});return out};
 v.li=v.bohr(80,90,3,[2,1]);S.lab(80,146,'Li: 3 p, 3 e',C.ink,{'font-size':10})}},
{say:'Litium melepas elektron terluarnya. Muatannya kini +1: terbentuk ion positif Li⁺, disebut kation.',go:function(S,v){var e=v.li[2];S.move(e,80,-26,1100);S.lab(80,166,'Li⁺ (kation): 3 p, 2 e',S.C.orange,{'font-size':10})}},
{say:'Atom fluorin punya 7 elektron di kulit terluar. Ia menerima elektron itu.',go:function(S,v){v.f=v.bohr(240,90,9,[2,7]);S.lab(240,146,'F: 9 p, 9 e',S.C.ink,{'font-size':10});S.move(v.li[2],104,84,1300)}},
{say:'Fluorin kini punya 10 elektron dan 9 proton: terbentuk ion negatif F⁻, disebut anion.',go:function(S,v){S.color(v.li[2],S.C.purple);S.lab(240,166,'F⁻ (anion): 9 p, 10 e',S.C.purple,{'font-size':10})}}
]`),

  'KIM.C26.E.ATOM.L.RUMUS_KIMIA': sc(0, 'Animasi: menyilangkan muatan Mg²⁺ dan N³⁻', String.raw`[
{say:'Ion magnesium bermuatan 2+ dan ion nitrida bermuatan 3−.',go:function(S,v){var C=S.C;S.t(80,62,'Mg',{'font-size':26,'font-weight':700});S.t(106,44,'2+',{'font-size':15,'font-weight':700,fill:C.orange});S.t(226,62,'N',{'font-size':26,'font-weight':700});S.t(246,44,'3−',{'font-size':15,'font-weight':700,fill:C.blue})}},
{say:'Silangkan angka muatannya: angka 3 dari N menjadi indeks Mg, angka 2 dari Mg menjadi indeks N.',go:function(S,v){var C=S.C,a=S.t(242,44,'3',{'font-size':15,'font-weight':700,fill:C.blue}),b=S.t(102,44,'2',{'font-size':15,'font-weight':700,fill:C.orange});S.move(a,-112,98,1300);S.move(b,62,98,1300);S.t(124,140,'Mg',{'font-size':26,'font-weight':700,'text-anchor':'end'});S.t(148,140,'N',{'font-size':26,'font-weight':700})}},
{say:'Periksa: 3 ion Mg²⁺ memberi +6, dan 2 ion N³⁻ memberi −6.',go:function(S,v){var C=S.C;for(var i=0;i<3;i++)S.atom(214+i*24,96,10,'#fed7aa','+2');for(var j=0;j<2;j++)S.atom(226+j*24,124,10,'#bfdbfe','−3');S.lab(300,100,'+6',C.orange,{'font-size':11,'text-anchor':'start'});S.lab(300,128,'−6',C.blue,{'font-size':11,'text-anchor':'start'})}},
{say:'Jumlah muatannya nol, jadi rumusnya Mg₃N₂ (magnesium nitrida).',go:function(S,v){S.box(196,148,116,26,'+6 + (−6) = 0',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'KIM.C26.E.ATOM.L.ISOTOP': sc(1, 'Animasi: massa atom relatif boron dari dua isotopnya', String.raw`[
{say:'Boron punya dua isotop: boron-10 (5 proton, 5 neutron) dan boron-11 (5 proton, 6 neutron).',go:function(S,v){var C=S.C;v.nuc=function(cx,cy,n){for(var i=0;i<n;i++){var a=i*2.4,r=2.6*Math.sqrt(i)*2;S.atom(cx+r*Math.cos(a),cy+r*Math.sin(a),5,i<5?'#fca5a5':'#cbd5e1','')}};v.nuc(80,62,10);v.nuc(240,62,11);S.m(80,24,'^{10}B',{'font-size':16,'font-weight':700});S.m(240,24,'^{11}B',{'font-size':16,'font-weight':700})}},
{say:'Di alam, dari tiap 10 atom boron, rata-rata 2 adalah boron-10 (20%) dan 8 adalah boron-11 (80%).',go:function(S,v){for(var i=0;i<10;i++)S.atom(43+i*26,108,9,i<2?'#bfdbfe':'#fed7aa',i<2?'10':'11')}},
{say:'Ar adalah rata-rata berbobot kelimpahan: 0,2 × 10 + 0,8 × 11 = 2 + 8,8 = 10,8.',go:function(S,v){S.lab(160,138,'Ar = 0,2 × 10 + 0,8 × 11 = 10,8',S.C.ink,{'font-size':12})}},
{say:'Nilai 10,8 lebih dekat ke 11 karena boron-11 jauh lebih melimpah.',go:function(S,v){var C=S.C,X=function(x){return 40+(x-10)*240};S.line(30,162,290,162,{stroke:C.mut,'stroke-width':1.5});[10,11].forEach(function(x){S.line(X(x),157,X(x),167,{stroke:C.mut});S.t(X(x),178,String(x),{'font-size':10,fill:C.mut})});S.circ(X(10.8),162,5,{fill:C.purple});S.lab(X(10.8),176,'10,8',C.purple,{'font-size':10})}}
]`),

  'KIM.C26.E.STOIK.L.MOL_DAN_MASSA_MOLAR': sc(0, 'Animasi: mol sebagai jembatan massa, volume, dan jumlah partikel', String.raw`[
{say:'Mol menghubungkan massa, volume gas (STP), dan jumlah partikel.',go:function(S,v){var C=S.C;v.node=function(x,y,w,t){S.rect(x,y,w,40,{fill:'#fff',stroke:C.ink,rx:6});S.t(x+w/2,y+14,t,{'font-size':9,fill:C.mut,'font-weight':700})};
 S.circ(160,72,26,{fill:C.soft,stroke:C.blue,'stroke-width':2});v.mol=S.t(160,77,'mol',{'font-size':13,'font-weight':700,fill:C.blue});v.node(6,52,92,'massa (g)');v.node(222,52,92,'volume STP (L)');v.node(96,134,128,'jumlah partikel');
 S.line(98,72,132,72,{stroke:C.mut,'stroke-width':1.5});S.line(188,72,222,72,{stroke:C.mut,'stroke-width':1.5});S.line(160,98,160,134,{stroke:C.mut,'stroke-width':1.5});S.t(115,64,'÷ Mr',{'font-size':9,fill:C.mut});S.t(205,64,'× 22,4',{'font-size':9,fill:C.mut});S.t(212,120,'× 6,02 × 10²³',{'font-size':9,fill:C.mut})}},
{say:'6,4 g O₂ dengan Mr 32: n = 6,4 ÷ 32 = 0,2 mol.',go:function(S,v){var C=S.C;S.t(52,84,'6,4 g O₂',{'font-size':12,'font-weight':700,fill:C.orange});S.draw(S.arrow(100,80,132,80,{stroke:C.orange,'stroke-width':2.5}),600);S.lab(160,22,'n = 0,2 mol',C.blue,{'font-size':13})}},
{say:'Volume pada STP: 0,2 × 22,4 L = 4,48 L.',go:function(S,v){var C=S.C;S.draw(S.arrow(188,80,220,80,{stroke:C.green,'stroke-width':2.5}),600);S.t(268,84,'4,48 L',{'font-size':12,'font-weight':700,fill:C.green})}},
{say:'Jumlah molekul: 0,2 × 6,02 × 10²³ ≈ 1,2 × 10²³ molekul O₂.',go:function(S,v){var C=S.C;S.draw(S.arrow(168,100,168,132,{stroke:C.purple,'stroke-width':2.5}),600);S.t(160,166,'1,2 × 10²³ molekul',{'font-size':12,'font-weight':700,fill:C.purple})}}
]`),

  'KIM.C26.E.STOIK.L.SETARA': sc(1, 'Animasi: menyetarakan pembakaran metana', String.raw`[
{say:'Reaksi pembakaran metana belum setara: hitung atom tiap unsur di kiri dan kanan.',go:function(S,v){var C=S.C;v.k={};[['a',30],['b',112],['c',190],['d',258]].forEach(function(p){S.rect(p[1]-9,28,18,22,{fill:'#fff',stroke:C.line,'stroke-dasharray':'3 2',rx:3});v.k[p[0]]=S.t(p[1],45,'',{'font-size':15,'font-weight':700,fill:C.orange})});
 [['CH₄',62],['+',92],['O₂',134],['→',160],['CO₂',220],['+',242],['H₂O',290]].forEach(function(p){S.t(p[1],45,p[0],{'font-size':15,'font-weight':700})});
 S.t(80,82,'atom',{'font-size':10,fill:C.mut,'font-weight':700});S.t(160,82,'kiri',{'font-size':10,fill:C.mut,'font-weight':700});S.t(230,82,'kanan',{'font-size':10,fill:C.mut,'font-weight':700});v.r={};
 [['C',1,1,104],['H',4,2,128],['O',2,3,152]].forEach(function(r){S.t(80,r[3],r[0],{'font-size':13,'font-weight':700});v.r[r[0]]=[S.t(160,r[3],String(r[1]),{'font-size':13,'font-weight':700,fill:r[1]===r[2]?C.green:C.red}),S.t(230,r[3],String(r[2]),{'font-size':13,'font-weight':700,fill:r[1]===r[2]?C.green:C.red})]});
 v.set=function(a,l,r){var e=v.r[a],c=l===r?C.green:C.red;e[0].textContent=l;e[1].textContent=r;S.color(e[0],c);S.color(e[1],c)}}},
{say:'C sudah sama (1 dan 1). Untuk H, beri koefisien 2 pada H₂O: H menjadi 4 dan 4, tetapi O kanan menjadi 4.',go:function(S,v){v.k.d.textContent='2';v.set('H',4,4);v.set('O',2,4)}},
{say:'Terakhir O: di kanan ada 4 atom O, jadi beri koefisien 2 pada O₂.',go:function(S,v){v.k.b.textContent='2';v.set('O',4,4)}},
{say:'Semua atom sudah sama: CH₄ + 2O₂ → CO₂ + 2H₂O. Yang diubah hanya koefisien, bukan indeks.',go:function(S,v){var C=S.C;[104,128,152].forEach(function(y){S.t(276,y,'✓',{'font-size':14,'font-weight':700,fill:C.green})})}}
]`),

  'KIM.C26.E.STOIK.L.PERHITUNGAN_DARI_PERSAMAAN_REAKSI': sc(1, 'Animasi: dari massa CH₄ ke massa CO₂ lewat mol', String.raw`[
{say:'CH₄ + 2O₂ → CO₂ + 2H₂O. Berapa gram CO₂ yang terbentuk dari 8 g CH₄ (Mr CH₄ = 16, Mr CO₂ = 44)?',go:function(S,v){var C=S.C;S.t(160,24,'CH₄ + 2O₂ → CO₂ + 2H₂O',{'font-size':15,'font-weight':700});v.x=[];['massa CH₄','mol CH₄','mol CO₂','massa CO₂'].forEach(function(t,i){var x=8+i*79.5;v.x.push(x);S.t(x+32.7,62,t,{'font-size':9,fill:C.mut,'font-weight':700});S.rect(x,68,65.5,40,{fill:'#fff',stroke:C.ink,rx:6});if(i)S.arrow(x-13,88,x-1,88,{stroke:C.mut,'stroke-width':1.5})});
 v.val=function(i,s,c){S.t(v.x[i]+32.7,93,s,{'font-size':13,'font-weight':700,fill:c})};v.op=function(i,s){S.t(v.x[i]-7,128,s,{'font-size':9,fill:C.mut,'font-weight':700})};v.val(0,'8 g',C.orange)}},
{say:'Massa ke mol: 8 g ÷ 16 = 0,5 mol CH₄.',go:function(S,v){v.op(1,'÷ 16');v.val(1,'0,5 mol',S.C.blue)}},
{say:'Koefisien CH₄ dan CO₂ sama-sama 1, jadi mol CO₂ = 1/1 × 0,5 = 0,5 mol.',go:function(S,v){v.op(2,'× 1/1');v.val(2,'0,5 mol',S.C.blue)}},
{say:'Mol ke massa: 0,5 mol × 44 = 22 g CO₂. Yang dibandingkan adalah mol, bukan massa.',go:function(S,v){v.op(3,'× 44');v.val(3,'22 g',S.C.green);S.box(70,146,180,26,'8 g CH₄ → 22 g CO₂',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'KIM.C26.E.STOIK.L.BATAS': sc(0, 'Animasi: pereaksi pembatas pada N₂ + 3H₂ → 2NH₃', String.raw`[
{say:'N₂ + 3H₂ → 2NH₃. Tersedia 2 mol N₂ dan 3 mol H₂ (satu gambar = 1 mol).',go:function(S,v){var C=S.C;S.t(160,18,'N₂ + 3H₂ → 2NH₃',{'font-size':14,'font-weight':700});
 v.mol=function(x,y,a,b,r){var g=S.g();S.el('circle',{cx:x-r,cy:y,r:r,fill:a,stroke:C.ink,'stroke-width':1,still:1},g);S.el('circle',{cx:x+r,cy:y,r:r,fill:b,stroke:C.ink,'stroke-width':1,still:1},g);return g};
 v.n=[v.mol(40,60,'#93c5fd','#93c5fd',7),v.mol(40,104,'#93c5fd','#93c5fd',7)];v.h=[v.mol(96,48,'#f1f5f9','#f1f5f9',5),v.mol(96,80,'#f1f5f9','#f1f5f9',5),v.mol(96,112,'#f1f5f9','#f1f5f9',5)];
 [['N₂',214],['H₂',252],['NH₃',292]].forEach(function(c){S.t(c[1],44,c[0],{'font-size':10,'font-weight':700,fill:C.mut})});['M','R','S'].forEach(function(r,i){S.t(184,64+i*22,r,{'font-size':10,'font-weight':700,fill:C.mut})});v.row=function(i,a,c){a.forEach(function(s,j){S.t([214,252,292][j],64+i*22,s,{'font-size':12,'font-weight':700,fill:c})})};v.row(0,['2','3','0'],C.ink)}},
{say:'Bagi mol tiap pereaksi dengan koefisiennya: N₂ 2 ÷ 1 = 2, H₂ 3 ÷ 3 = 1. Hasil terkecil, H₂, adalah pereaksi pembatas.',go:function(S,v){var C=S.C;S.t(20,146,'N₂: 2 ÷ 1 = 2',{'font-size':10,'font-weight':700,'text-anchor':'start'});S.t(20,164,'H₂: 3 ÷ 3 = 1 → pembatas',{'font-size':10,'font-weight':700,fill:C.red,'text-anchor':'start'})}},
{say:'Semua H₂ (3 mol) bereaksi dengan 1 mol N₂ dan menghasilkan 2 mol NH₃.',go:function(S,v){var C=S.C,go=[v.n[1]].concat(v.h);go.forEach(function(g){var b=g.getBBox();S.move(g,140-(b.x+b.width/2),80-(b.y+b.height/2),900);S.tw(900,function(p){g.style.opacity=1-p})});
 [60,104].forEach(function(y){var g=S.g();S.el('circle',{cx:140,cy:y,r:7,fill:'#93c5fd',stroke:C.ink,'stroke-width':1,still:1},g);[[-9,6],[9,6],[0,-10]].forEach(function(d){S.el('circle',{cx:140+d[0],cy:y+d[1],r:4,fill:'#f1f5f9',stroke:C.ink,'stroke-width':1,still:1},g)})});v.row(1,['−1','−3','+2'],C.orange)}},
{say:'Sisanya 1 mol N₂ tidak bereaksi, dan terbentuk 2 mol NH₃. Hasil selalu dihitung dari pereaksi pembatas.',go:function(S,v){var C=S.C;v.row(2,['1','0','2'],C.green);S.rect(200,96,108,20,{fill:'none',stroke:C.green,'stroke-width':1.5,rx:4});S.circ(40,60,16,{fill:'none',stroke:C.mut,'stroke-dasharray':'3 2','stroke-width':1.2})}}
]`),

  'KIM.C26.E.HUKUMDASAR.L.HUKUM_KEKEKALAN_MASSA_LAVOISIER': sc(0, 'Animasi: massa dalam labu tertutup tetap 22 g', String.raw`[
{say:'Labu tertutup berisi 6 g karbon dan 16 g oksigen ditimbang: isinya 22 g.',go:function(S,v){var C=S.C;S.rect(96,150,128,24,{fill:'#e2e8f0',stroke:C.ink,rx:4,still:1});S.rect(130,155,60,14,{fill:'#0f172a',stroke:'none',rx:2,still:1});v.d=S.t(160,166,'22 g',{'font-size':11,'font-weight':700,fill:'#86efac',still:1});
 S.circ(160,112,34,{fill:'#f8fafc',stroke:C.ink,'stroke-width':2,still:1});S.rect(151,58,18,24,{fill:'#f8fafc',stroke:C.ink,'stroke-width':2,rx:0,still:1});S.rect(148,52,24,8,{fill:C.mut,stroke:'none',rx:2,still:1});S.rect(147,140,26,10,{fill:C.mut,stroke:'none',rx:1,still:1});
 v.cs=[[140,100],[178,102],[160,130]].map(function(p){return S.circ(p[0],p[1],5,{fill:C.ink})});v.os=[[160,96],[146,124],[180,124]].map(function(p){var g=S.g();S.el('circle',{cx:p[0]-4,cy:p[1],r:4,fill:C.red,still:1},g);S.el('circle',{cx:p[0]+4,cy:p[1],r:4,fill:C.red,still:1},g);return g});
 S.lab(52,100,'6 g karbon',C.ink,{'font-size':10});S.lab(52,116,'16 g oksigen',C.red,{'font-size':10})}},
{say:'Karbon terbakar: setiap atom C bergabung dengan satu molekul O₂ membentuk CO₂.',go:function(S,v){var C=S.C;v.cs.concat(v.os).forEach(function(e){S.tw(900,function(p){e.style.opacity=1-p})});[[146,102],[176,108],[160,126]].forEach(function(p){var g=S.g();S.el('circle',{cx:p[0]-9,cy:p[1],r:4,fill:C.red,still:1},g);S.el('circle',{cx:p[0]+9,cy:p[1],r:4,fill:C.red,still:1},g);S.el('circle',{cx:p[0],cy:p[1],r:5,fill:C.ink,still:1},g)});S.lab(272,108,'22 g CO₂',C.ink,{'font-size':10})}},
{say:'Timbangan tetap menunjukkan 22 g. Tidak ada zat yang masuk atau keluar dari labu.',go:function(S,v){var C=S.C;S.rect(126,151,68,22,{fill:'none',stroke:C.green,'stroke-width':2,rx:4})}},
{say:'Hukum Lavoisier: massa zat sebelum reaksi = massa zat sesudah reaksi, 6 g + 16 g = 22 g.',go:function(S,v){S.box(10,10,140,26,'6 g + 16 g = 22 g',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'KIM.C26.E.HUKUMDASAR.L.HUKUM_PERBANDINGAN_TETAP_PROUST': sc(1, 'Animasi: 3 g hidrogen dan 30 g oksigen membentuk air', String.raw`[
{say:'Tersedia 3 g hidrogen dan 30 g oksigen. Dalam air, perbandingan massa H : O selalu 1 : 8.',go:function(S,v){var C=S.C,U=7;v.U=U;S.t(30,46,'H',{'font-size':12,'font-weight':700});S.t(30,82,'O',{'font-size':12,'font-weight':700});S.rect(50,34,3*U,16,{fill:'#e2e8f0',stroke:C.ink,rx:2});S.rect(50,70,30*U,16,{fill:'#fecaca',stroke:C.red,rx:2});S.t(80,46,'3 g',{'font-size':10,'text-anchor':'start'});S.t(266,82,'30 g',{'font-size':10,'text-anchor':'start'})}},
{say:'3 g hidrogen hanya memerlukan 3 × 8 = 24 g oksigen.',go:function(S,v){var C=S.C,U=v.U,r=S.rect(50,70,0,16,{fill:C.red,stroke:'none',rx:2,'fill-opacity':0.7});S.to(r,{width:24*U},900);S.line(50+24*U,62,50+24*U,94,{stroke:C.ink,'stroke-width':1.5,'stroke-dasharray':'3 2'});S.lab(50+12*U,104,'24 g bereaksi',C.red,{'font-size':10})}},
{say:'Terbentuk 3 + 24 = 27 g air.',go:function(S,v){var C=S.C,U=v.U;S.t(26,140,'air',{'font-size':12,'font-weight':700});var a=S.rect(50,128,0,16,{fill:'#e2e8f0',stroke:'none',rx:2}),b=S.rect(50+3*U,128,0,16,{fill:'#bfdbfe',stroke:'none',rx:2});S.to(a,{width:3*U},600);S.to(b,{width:24*U},900);S.t(50+27*U+6,140,'27 g',{'font-size':11,'font-weight':700,fill:C.blue,'text-anchor':'start'})}},
{say:'Sisa 30 − 24 = 6 g oksigen tidak bereaksi. Hidrogen yang habis lebih dulu menentukan jumlah air.',go:function(S,v){var C=S.C,U=v.U;S.rect(50+24*U,70,6*U,16,{fill:'#f1f5f9',stroke:C.mut,rx:2,'stroke-dasharray':'3 2'});S.lab(50+27*U,62,'sisa 6 g',C.mut,{'font-size':10})}}
]`),

  'KIM.C26.E.HUKUMDASAR.L.BERGANDA': sc(1, 'Animasi: oksigen pada N₂O dan N₂O₃ untuk 28 g nitrogen', String.raw`[
{say:'Nitrogen dan oksigen dapat membentuk beberapa senyawa, misalnya N₂O dan N₂O₃.',go:function(S,v){var C=S.C;v.m=function(y,no){S.circ(18,y,7,{fill:'#93c5fd',stroke:C.ink,'stroke-width':1});S.circ(32,y,7,{fill:'#93c5fd',stroke:C.ink,'stroke-width':1});for(var i=0;i<no;i++)S.circ(46+i*12,y,6,{fill:'#fca5a5',stroke:C.ink,'stroke-width':1})};v.m(50,1);v.m(116,3);S.t(32,74,'N₂O',{'font-size':11,'font-weight':700});S.t(44,140,'N₂O₃',{'font-size':11,'font-weight':700})}},
{say:'Tetapkan massa nitrogen sama, 28 g, pada kedua senyawa.',go:function(S,v){var C=S.C,U=2.4;v.U=U;[42,108].forEach(function(y){var r=S.rect(100,y,0,18,{fill:'#bfdbfe',stroke:C.blue,rx:2});S.to(r,{width:28*U},800);S.t(100+14*U,y+13,'N 28 g',{'font-size':9,'font-weight':700})})}},
{say:'Pada N₂O ada 16 g oksigen, sedangkan pada N₂O₃ ada 48 g oksigen.',go:function(S,v){var C=S.C,U=v.U,x=100+28*U;[[42,16],[108,48]].forEach(function(a){var r=S.rect(x,a[0],0,18,{fill:'#fecaca',stroke:C.red,rx:2});S.to(r,{width:a[1]*U},900);S.t(x+a[1]*U/2,a[0]+13,'O '+a[1]+' g',{'font-size':9,'font-weight':700})})}},
{say:'Perbandingan oksigennya 16 : 48 = 1 : 3, bilangan bulat sederhana. Inilah hukum perbandingan berganda Dalton.',go:function(S,v){S.box(110,148,150,26,'O = 16 : 48 = 1 : 3',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'KIM.C26.E.HUKUMDASAR.L.VOLUME': sc(0, 'Animasi: perbandingan volume gas H₂ + Cl₂ → 2HCl', String.raw`[
{say:'Hidrogen bereaksi dengan klorin membentuk hidrogen klorida: H₂(g) + Cl₂(g) → 2HCl(g).',go:function(S,v){var C=S.C;S.t(160,24,'H₂ + Cl₂ → 2HCl',{'font-size':15,'font-weight':700});v.box=function(x,a,b){S.rect(x,62,26,26,{fill:'#fff',stroke:C.ink,rx:2});[[7,70],[17,80]].forEach(function(d){S.circ(x+d[0]-3,d[1],3,{fill:a,stroke:C.ink,'stroke-width':0.6});S.circ(x+d[0]+3,d[1],3,{fill:b,stroke:C.ink,'stroke-width':0.6})})}}},
{say:'Pada suhu dan tekanan sama, 2 L hidrogen dicampur dengan 2 L klorin (satu kotak = 1 L).',go:function(S,v){var C=S.C;[14,44].forEach(function(x){v.box(x,'#f1f5f9','#f1f5f9')});S.t(84,82,'+',{'font-size':16,'font-weight':700});[98,128].forEach(function(x){v.box(x,'#86efac','#86efac')});S.t(42,104,'2 L H₂',{'font-size':10,'font-weight':700});S.t(126,104,'2 L Cl₂',{'font-size':10,'font-weight':700})}},
{say:'Hasilnya 4 L gas HCl.',go:function(S,v){var C=S.C;S.arrow(160,75,182,75,{stroke:C.ink,'stroke-width':2});[190,220,250,280].forEach(function(x){v.box(x,'#f1f5f9','#86efac')});S.t(248,104,'4 L HCl',{'font-size':10,'font-weight':700})}},
{say:'Perbandingan volume 2 : 2 : 4 = 1 : 1 : 2, sama dengan perbandingan koefisien reaksinya (hukum Gay-Lussac).',go:function(S,v){S.box(60,128,200,40,'V = 2 : 2 : 4 = 1 : 1 : 2\nkoefisien = 1 : 1 : 2',{fill:S.C.soft3,stroke:S.C.green,fs:11})}}
]`),

  'KIM.C26.E.HIJAU.L.PRINSIP_KIMIA_HIJAU': sc(0, 'Animasi: mencegah limbah lebih baik daripada mengolahnya', String.raw`[
{say:'Proses lama mengubah bahan menjadi produk, tetapi juga menghasilkan limbah.',go:function(S,v){var C=S.C;S.chain(['bahan','proses lama','produk'],12,{h:30,fs:11,fills:['#fff','#fee2e2','#fff'],strokes:[C.ink,C.red,C.ink]});S.arrow(160,44,160,62,{stroke:C.red,'stroke-width':2});S.box(112,64,96,26,'limbah',{fill:'#fecaca',stroke:C.red})}},
{say:'Limbah itu harus diolah lagi: perlu energi, biaya, dan tetap berisiko mencemari.',go:function(S,v){var C=S.C;S.arrow(210,77,228,77,{stroke:C.mut,'stroke-width':1.5});S.box(230,64,82,26,'olah limbah',{fill:'#f1f5f9',stroke:C.mut,fs:10});S.lab(271,102,'energi + biaya',C.mut,{'font-size':9})}},
{say:'Kimia hijau merancang ulang prosesnya sehingga limbah tidak terbentuk sejak awal.',go:function(S,v){var C=S.C;S.chain(['bahan','proses hijau','produk'],112,{h:30,fs:11,fills:['#fff','#dcfce7','#fff'],strokes:[C.ink,C.green,C.ink]});S.lab(160,156,'hampir tanpa limbah',C.green,{'font-size':10})}},
{say:'Prinsip pertama kimia hijau: mencegah limbah lebih baik daripada mengolahnya setelah terbentuk.',go:function(S,v){var C=S.C;S.path('M160 96 V110',{stroke:C.green,'stroke-width':2,'stroke-dasharray':'3 2'});S.t(160,174,'cegah > olah',{'font-size':12,'font-weight':700,fill:C.green})}}
]`),

  'KIM.C26.E.HIJAU.L.EKONOMI_ATOM': sc(1, 'Animasi: ekonomi atom dehidrasi etanol', String.raw`[
{say:'Etena dibuat dari etanol: C₂H₅OH → C₂H₄ + H₂O. Mr etanol 46, etena 28, air 18.',go:function(S,v){var C=S.C;S.t(160,24,'C₂H₅OH → C₂H₄ + H₂O',{'font-size':15,'font-weight':700});S.t(76,42,'46',{'font-size':10,fill:C.mut});S.t(196,42,'28',{'font-size':10,fill:C.mut});S.t(262,42,'18',{'font-size':10,fill:C.mut})}},
{say:'Semua massa pereaksi (46) berakhir di dua produk: 28 di etena yang diinginkan, 18 di air sebagai produk samping.',go:function(S,v){var C=S.C,U=5;v.U=U;S.t(54,68,'pereaksi',{'font-size':9,fill:C.mut,'text-anchor':'end'});var a=S.rect(60,56,0,18,{fill:'#c7d2fe',stroke:'none',rx:2});S.to(a,{width:46*U},800);
 S.t(54,100,'produk',{'font-size':9,fill:C.mut,'text-anchor':'end'});var b=S.rect(60,88,0,18,{fill:'#86efac',stroke:'none',rx:2}),c=S.rect(60+28*U,88,0,18,{fill:'#e2e8f0',stroke:'none',rx:2});S.to(b,{width:28*U},800);S.to(c,{width:18*U},800);S.t(60+14*U,101,'C₂H₄ 28',{'font-size':10,'font-weight':700});S.t(60+37*U,101,'H₂O 18',{'font-size':10,'font-weight':700,fill:C.mut})}},
{say:'Ekonomi atom = 28 ÷ 46 × 100% ≈ 61%. Sekitar 39% atom pereaksi menjadi produk samping.',go:function(S,v){S.box(70,116,180,26,'28 ÷ 46 × 100% ≈ 61%',{fill:'#fff',stroke:S.C.ink,fs:12})}},
{say:'Bandingkan reaksi adisi C₂H₄ + H₂O → C₂H₅OH: semua atom masuk ke produk, ekonomi atomnya 100%.',go:function(S,v){var C=S.C,r=S.rect(60,152,0,16,{fill:'#86efac',stroke:'none',rx:2});S.to(r,{width:46*v.U},800);S.t(54,164,'adisi',{'font-size':9,fill:C.mut,'text-anchor':'end'});S.t(60+23*v.U,164,'100%',{'font-size':10,'font-weight':700})}}
]`),

  'KIM.C26.E.HIJAU.L.PENERAPAN': sc(1, 'Animasi: menilai dua pilihan sedotan dengan empat kriteria', String.raw`[
{say:'Pilihan produk bisa dinilai dari limbahnya, bahayanya, sumber bahan bakunya, dan energi yang diperlukan.',go:function(S,v){var C=S.C;['limbah','bahaya','bahan baku','energi'].forEach(function(t,i){S.t(56,52+i*24,t,{'font-size':11,'font-weight':700})});v.cell=function(x,i,t,good){S.rect(x-44,38+i*24,88,20,{fill:good?'#dcfce7':'#fee2e2',stroke:'none',rx:4});S.t(x,52+i*24,t,{'font-size':10,'font-weight':700,fill:good?C.green:C.red})}}},
{say:'Sedotan plastik sekali pakai: cepat jadi sampah, sulit terurai, dan dibuat dari minyak bumi.',go:function(S,v){S.t(164,16,'plastik',{'font-size':10,'font-weight':700,fill:S.C.mut});S.t(164,29,'sekali pakai',{'font-size':10,'font-weight':700,fill:S.C.mut});v.cell(164,0,'banyak',0);v.cell(164,1,'mikroplastik',0);v.cell(164,2,'minyak bumi',0);v.cell(164,3,'tiap kali beli',0)}},
{say:'Sedotan bambu yang dipakai ulang: limbahnya sedikit, mudah terurai, dan bahan bakunya terbarukan.',go:function(S,v){S.t(262,16,'bambu',{'font-size':10,'font-weight':700,fill:S.C.mut});S.t(262,29,'dipakai ulang',{'font-size':10,'font-weight':700,fill:S.C.mut});v.cell(262,0,'sedikit',1);v.cell(262,1,'mudah terurai',1);v.cell(262,2,'terbarukan',1);v.cell(262,3,'cuci saja',1)}},
{say:'Urutannya: kurangi dulu, lalu pakai ulang, baru daur ulang.',go:function(S,v){var C=S.C;S.chain(['kurangi','pakai ulang','daur ulang'],138,{h:30,fs:11,fills:['#dcfce7','#ecfccb','#fef9c3'],strokes:[C.green,C.green,'#ca8a04']})}}
]`),

  'KIM.C26.E.MODELATOM.L.MODEL_ATOM_DALTON_THOMSON_RUTHERFORD': sc(1, 'Animasi: hamburan sinar alfa pada lempeng emas', String.raw`[
{say:'Rutherford menembakkan sinar alfa (bermuatan positif) ke lempeng emas yang sangat tipis.',go:function(S,v){var C=S.C;S.rect(8,76,30,28,{fill:'#e2e8f0',stroke:C.ink,rx:3});S.t(23,95,'α',{'font-size':14,'font-weight':700});S.line(170,20,170,160,{stroke:'#ca8a04','stroke-width':4});S.t(170,174,'lempeng emas',{'font-size':9,fill:'#a16207','font-weight':700});
 v.all=[];v.run=function(ds,col,ms){var ps=ds.map(function(d){return S.path(d,{stroke:col,'stroke-width':1,'stroke-dasharray':'2 3','stroke-opacity':0.6})}),bs=ps.map(function(){return S.circ(0,0,3,{fill:col})});v.all=v.all.concat(ps,bs);S.tw(ms,function(p){ps.forEach(function(P,i){var q=P.getPointAtLength(P.getTotalLength()*p);bs[i].setAttribute('cx',q.x);bs[i].setAttribute('cy',q.y)})})}}},
{say:'Hampir semua sinar alfa menembus lurus seolah tidak ada penghalang.',go:function(S,v){v.run([74,82,90,98,106].map(function(y){return 'M40 '+y+' H300'}),S.C.blue,1600)}},
{say:'Sedikit sekali yang dibelokkan, dan sangat jarang ada yang dipantulkan kembali.',go:function(S,v){v.run(['M40 86 H170 L280 30','M40 94 H170 L280 150','M40 90 H168 L60 130'],S.C.red,1600)}},
{say:'Kesimpulan: atom sebagian besar ruang kosong, dengan inti kecil bermuatan positif yang dikelilingi elektron.',go:function(S,v){var C=S.C;v.all.forEach(function(e){S.tw(700,function(p){e.style.opacity=1-0.85*p})});S.circ(256,62,40,{fill:'#fff',stroke:C.mut,'stroke-width':1,'stroke-dasharray':'3 3'});S.circ(256,62,3,{fill:C.red});S.t(256,58,'+',{'font-size':8,fill:C.red,'font-weight':700});[[0,30],[120,24],[230,34]].forEach(function(a){var r=a[1],t=a[0]*Math.PI/180;S.circ(256+r*Math.cos(t),62-r*Math.sin(t),2.5,{fill:C.blue})});S.lab(256,114,'inti kecil, sisanya kosong',C.ink,{'font-size':9})}}
]`),

  'KIM.C26.E.MODELATOM.L.MODEL_ATOM_BOHR': sc(1, 'Animasi: elektron meloncat antarkulit dan memancarkan cahaya', String.raw`[
{say:'Model Bohr: elektron berada di kulit K, L, M dengan energi tertentu. Sebuah elektron ada di kulit L.',go:function(S,v){var C=S.C;S.circ(100,90,10,{fill:'#fca5a5',stroke:C.ink,'stroke-width':1});[['K',24],['L',46],['M',68]].forEach(function(s){S.circ(100,90,s[1],{fill:'none',stroke:C.line,'stroke-width':1.2});S.t(100,90-s[1]-3,s[0],{'font-size':9,'font-weight':700,fill:C.mut})});v.e=S.circ(139.8,67,4.5,{fill:C.blue});
 v.wave=function(x0,y0,x1,y1,col){var d='',L=Math.hypot(x1-x0,y1-y0),ux=(x1-x0)/L,uy=(y1-y0)/L;for(var i=0;i<=40;i++){var t=i/40,s=5*Math.sin(t*L/5);d+=(i?'L':'M')+(x0+ux*t*L-uy*s).toFixed(1)+' '+(y0+uy*t*L+ux*s).toFixed(1)}return S.draw(S.path(d,{stroke:col,'stroke-width':2}),800)};
 S.line(226,80,306,80,{stroke:C.ink,'stroke-width':1.5});S.line(226,112,306,112,{stroke:C.ink,'stroke-width':1.5});S.line(226,162,306,162,{stroke:C.ink,'stroke-width':1.5});S.t(316,84,'M',{'font-size':9,fill:C.mut});S.t(316,116,'L',{'font-size':9,fill:C.mut});S.t(316,166,'K',{'font-size':9,fill:C.mut});S.t(266,70,'tingkat energi',{'font-size':9,fill:C.mut,'font-weight':700})}},
{say:'Elektron menyerap energi lalu meloncat ke kulit yang lebih luar, kulit M.',go:function(S,v){var C=S.C;v.wave(20,20,132,62,C.purple);S.move(v.e,19.1,-11,900);S.arrow(250,112,250,82,{stroke:C.purple,'stroke-width':2.5});S.t(240,100,'serap',{'font-size':8,fill:C.purple,'text-anchor':'end'})}},
{say:'Di kulit M elektron tidak stabil. Ia kembali ke kulit L sambil memancarkan energi berupa cahaya.',go:function(S,v){var C=S.C;S.move(v.e,-19.1,11,900);v.wave(146,60,214,10,'#eab308');S.arrow(282,82,282,110,{stroke:'#eab308','stroke-width':2.5});S.t(290,100,'pancar',{'font-size':8,fill:'#a16207','text-anchor':'start'})}},
{say:'Selisih energi antarkulit khas untuk tiap unsur, jadi warna cahayanya juga khas, misalnya nyala natrium kuning.',go:function(S,v){var C=S.C;S.rect(20,148,150,26,{fill:'#fef9c3',stroke:'#eab308',rx:6});S.t(95,165,'warna nyala khas tiap unsur',{'font-size':10,'font-weight':700,fill:'#a16207'})}}
]`),

  'KIM.C26.E.MODELATOM.L.KONFIGURASI': sc(0, 'Animasi: mengisi kulit elektron aluminium (nomor atom 13)', String.raw`[
{say:'Aluminium bernomor atom 13: intinya 13 proton, jadi atom netralnya punya 13 elektron.',go:function(S,v){var C=S.C;S.circ(100,92,12,{fill:'#fca5a5',stroke:C.ink,'stroke-width':1});S.t(100,96,'13+',{'font-size':9,'font-weight':700});v.R=[26,46,66];['K','L','M'].forEach(function(s,i){S.circ(100,92,v.R[i],{fill:'none',stroke:C.line,'stroke-width':1.2});S.t(100+v.R[i]*0.72,92-v.R[i]*0.72-4,s,{'font-size':9,'font-weight':700,fill:C.mut})});
 v.fill=function(i,angs,col){angs.forEach(function(a){var t=a*Math.PI/180;S.circ(100+v.R[i]*Math.cos(t),92-v.R[i]*Math.sin(t),4,{fill:col})})};v.row=function(i,t,col){S.t(212,64+i*26,t,{'font-size':13,'font-weight':700,fill:col,'text-anchor':'start'})}}},
{say:'Kulit K diisi lebih dulu, paling banyak 2 elektron.',go:function(S,v){v.fill(0,[0,180],S.C.blue);v.row(0,'K: 2',S.C.blue)}},
{say:'Lalu kulit L, paling banyak 8 elektron. Sudah 10 elektron yang terpasang.',go:function(S,v){v.fill(1,[0,45,90,135,180,225,270,315],S.C.green);v.row(1,'L: 8',S.C.green)}},
{say:'Sisa 3 elektron masuk kulit M. Konfigurasinya 2, 8, 3, jadi elektron valensinya 3.',go:function(S,v){v.fill(2,[90,210,330],S.C.orange);v.row(2,'M: 3',S.C.orange);S.box(204,148,108,26,'2, 8, 3',{fill:S.C.soft2,stroke:S.C.orange,fs:13})}}
]`),
};
