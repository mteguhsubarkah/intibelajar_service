// Adegan animasi Kimia SMA Fase F (kelas 11–12), bagian 1: struktur atom & ikatan, termokimia, kesetimbangan,
// senyawa karbon, elektrolit, sifat koligatif. Contoh yang sama dengan soal latihannya diganti (P = 2, 8, 5 lewat
// subkulit, MgO dan Cl₂, CO₂/SO₂, kalorimeter 50 g, Hess untuk SO₃, PCl₅ dalam 2 L, HNO₃/KOH, buffer HCOOH, dst.).
import type { SceneDef } from './mat-smp.js';

const sc = (slide: 0 | 1, label: string, js: string, height = 330): SceneDef => ({ slide, label, js, height });

export const IPA_SMA_KIM_F1_SCENES: Record<string, SceneDef> = {
  'KIM.C26.F.STRUKTUR.L.STRUKTUR_ELEKTRON_DAN_PERIODIK': sc(0, 'Animasi: mengisi subkulit elektron fosfor (Z = 15)', String.raw`[
{say:'Elektron mengisi subkulit dari energi terendah: 1s, 2s, 2p, 3s, 3p, 4s, 3d, dan seterusnya.',go:function(S,v){var C=S.C;v.rows={};[['1s',1,162],['2s',1,140],['2p',3,118],['3s',1,96],['3p',3,74],['4s',1,52],['3d',5,30]].forEach(function(r){S.t(30,r[2]+4,r[0],{'font-size':11,'font-weight':700,fill:C.mut});for(var i=0;i<r[1];i++)S.rect(46+i*18,r[2]-8,16,16,{fill:'#fff',stroke:C.ink,'stroke-width':1,rx:2});v.rows[r[0]]=r});S.arrow(152,166,152,24,{stroke:C.mut,'stroke-width':1.5});S.t(160,98,'energi',{'font-size':9,fill:C.mut,'text-anchor':'start'});
 v.cfg=S.t(250,64,'',{'font-size':12,'font-weight':700,fill:C.blue});v.e=function(k,n,col){var r=v.rows[k],m=r[1];for(var j=0;j<n;j++){var o=j%m,up=j<m;S.t(46+o*18+(up?5:11),r[2]+4,up?'↑':'↓',{'font-size':11,'font-weight':700,fill:col})}}}},
{say:'Fosfor punya 15 elektron. Isi 1s dan 2s lebih dulu, masing-masing 2 elektron.',go:function(S,v){v.e('1s',2,S.C.blue);v.e('2s',2,S.C.blue);v.cfg.textContent='1s² 2s²'}},
{say:'Lalu 2p (maksimum 6) dan 3s (2). Sudah 12 elektron terpasang.',go:function(S,v){v.e('2p',6,S.C.green);v.e('3s',2,S.C.green);v.cfg.textContent='1s² 2s² 2p⁶ 3s²'}},
{say:'Sisa 3 elektron masuk 3p: 1s² 2s² 2p⁶ 3s² 3p³. Kulit terbesar 3 → periode 3; valensi 2 + 3 = 5 → golongan VA.',go:function(S,v){v.e('3p',3,S.C.orange);v.cfg.textContent='1s² 2s² 2p⁶ 3s² 3p³';S.box(196,96,116,40,'periode 3\ngolongan VA',{fill:S.C.soft2,stroke:S.C.orange,fs:11})}}
]`),

  'KIM.C26.F.STRUKTUR.L.PERIODIK': sc(0, 'Animasi: jari-jari atom dalam periode 3 dan golongan IA', String.raw`[
{say:'Unsur periode 3 dari Na sampai Cl punya 3 kulit, tetapi muatan intinya makin besar ke kanan.',go:function(S,v){var C=S.C;v.p=[['Na',16.7],['Mg',14.5],['Al',13],['Si',11],['P',10],['S',9.5],['Cl',9]];v.c=v.p.map(function(a,i){var x=22+i*30,c=S.circ(x,56,13,{fill:'#dbeafe',stroke:C.blue,'stroke-width':1.2});S.t(x,60,a[0],{'font-size':9,'font-weight':700});return c});S.t(110,22,'periode 3',{'font-size':10,'font-weight':700,fill:C.mut})}},
{say:'Tarikan inti makin kuat, jadi elektron tertarik lebih dekat: jari-jari mengecil dari kiri ke kanan.',go:function(S,v){var C=S.C;v.c.forEach(function(c,i){S.to(c,{r:v.p[i][1]},900)});S.arrow(22,90,202,90,{stroke:C.orange,'stroke-width':2});S.t(112,106,'jari-jari mengecil',{'font-size':10,'font-weight':700,fill:C.orange})}},
{say:'Dalam golongan IA dari Li ke K, jumlah kulit bertambah, jadi jari-jari membesar dari atas ke bawah.',go:function(S,v){var C=S.C;[['Li',30,13.7],['Na',66,16.7],['K',112,20.4]].forEach(function(a){S.circ(262,a[1],a[2],{fill:'#fef3c7',stroke:'#ca8a04','stroke-width':1.2});S.t(262,a[1]+4,a[0],{'font-size':10,'font-weight':700})});S.arrow(300,20,300,140,{stroke:C.purple,'stroke-width':2});S.t(262,160,'golongan IA',{'font-size':10,'font-weight':700,fill:C.mut});S.t(306,150,'membesar',{'font-size':9,'font-weight':700,fill:C.purple,'text-anchor':'end'})}},
{say:'Atom yang kecil memegang elektronnya lebih kuat, jadi energi ionisasinya lebih besar.',go:function(S,v){S.box(16,128,190,32,'kecil → elektron dipegang kuat',{fill:'#fff',stroke:S.C.ink,fs:11})}}
]`),

  'KIM.C26.F.STRUKTUR.L.IKATAN_DAN_GAYA_ANTARMOLEKUL': sc(0, 'Animasi: ikatan ion MgO dan ikatan kovalen Cl₂', String.raw`[
{say:'Mg (logam) punya 2 elektron valensi, sedangkan O (nonlogam) punya 6.',go:function(S,v){var C=S.C;S.t(40,86,'Mg',{'font-size':20,'font-weight':700});S.t(124,86,'O',{'font-size':20,'font-weight':700});v.mg=[S.circ(62,74,3,{fill:C.orange}),S.circ(62,84,3,{fill:C.orange})];
 [[120,58],[128,58],[120,98],[128,98],[142,74],[142,84]].forEach(function(p){S.circ(p[0],p[1],3,{fill:C.blue})});S.line(160,24,160,166,{stroke:C.line,'stroke-width':1,'stroke-dasharray':'4 4',still:1})}},
{say:'Mg menyerahkan 2 elektron ke O: terbentuk Mg²⁺ dan O²⁻ yang saling tarik. Inilah ikatan ion.',go:function(S,v){var C=S.C;S.move(v.mg[0],44,0,1100);S.move(v.mg[1],44,0,1100);S.t(56,64,'2+',{'font-size':11,'font-weight':700,fill:C.orange});S.t(146,56,'2−',{'font-size':11,'font-weight':700,fill:C.blue});S.lab(82,136,'ikatan ion',C.orange,{'font-size':11});S.t(82,150,'(serah-terima elektron)',{'font-size':9,fill:C.mut})}},
{say:'Dua atom Cl (nonlogam) masing-masing punya 7 elektron valensi.',go:function(S,v){var C=S.C;S.t(214,86,'Cl',{'font-size':20,'font-weight':700});S.t(276,86,'Cl',{'font-size':20,'font-weight':700});[[210,58],[218,58],[210,98],[218,98],[194,74],[194,84]].forEach(function(p){S.circ(p[0],p[1],3,{fill:C.green})});[[272,58],[280,58],[272,98],[280,98],[298,74],[298,84]].forEach(function(p){S.circ(p[0],p[1],3,{fill:C.purple})});v.a=S.circ(233,79,3,{fill:C.green});v.b=S.circ(259,79,3,{fill:C.purple})}},
{say:'Keduanya memakai bersama sepasang elektron sehingga masing-masing stabil: ikatan kovalen Cl–Cl.',go:function(S,v){var C=S.C;S.move(v.a,10,-4,900);S.move(v.b,-10,4,900);S.el('ellipse',{cx:246,cy:79,rx:12,ry:14,fill:'none',stroke:C.ink,'stroke-width':1.5,'stroke-dasharray':'3 2'});S.lab(246,136,'ikatan kovalen',C.green,{'font-size':11});S.t(246,150,'(pakai bersama elektron)',{'font-size':9,fill:C.mut})}}
]`),

  'KIM.C26.F.STRUKTUR.L.BENTUK': sc(1, 'Animasi: momen dipol CO₂ saling meniadakan, SO₂ tidak', String.raw`[
{say:'CO₂ berbentuk linear: O=C=O, atom pusat C tanpa pasangan elektron bebas.',go:function(S,v){var C=S.C;S.atom(36,80,13,'#fca5a5','O');S.atom(84,80,13,'#cbd5e1','C');S.atom(132,80,13,'#fca5a5','O');[[49,71],[97,71]].forEach(function(p){S.line(p[0],77,p[0]+22,77,{stroke:C.ink,'stroke-width':1.5});S.line(p[0],83,p[0]+22,83,{stroke:C.ink,'stroke-width':1.5})});S.t(84,30,'CO₂',{'font-size':13,'font-weight':700})}},
{say:'O lebih elektronegatif, jadi tiap ikatan polar ke arah O. Kedua dipol sama besar dan berlawanan: saling meniadakan, CO₂ nonpolar.',go:function(S,v){var C=S.C;S.arrow(84,108,44,108,{stroke:C.purple,'stroke-width':2.5});S.arrow(84,108,124,108,{stroke:C.purple,'stroke-width':2.5});S.lab(84,140,'total = 0 → nonpolar',C.purple,{'font-size':10})}},
{say:'SO₂ berbentuk V karena atom pusat S punya pasangan elektron bebas yang menolak ikatannya.',go:function(S,v){var C=S.C;S.line(240,70,206,110,{stroke:C.ink,'stroke-width':2});S.line(240,70,274,110,{stroke:C.ink,'stroke-width':2});S.atom(240,70,13,'#fde68a','S');S.atom(206,110,13,'#fca5a5','O');S.atom(274,110,13,'#fca5a5','O');S.circ(235,46,2.5,{fill:C.ink});S.circ(245,46,2.5,{fill:C.ink});S.t(240,30,'SO₂',{'font-size':13,'font-weight':700})}},
{say:'Dipolnya tidak saling meniadakan; resultannya mengarah ke bawah. SO₂ polar.',go:function(S,v){var C=S.C;S.arrow(232,82,214,104,{stroke:C.purple,'stroke-width':2});S.arrow(248,82,266,104,{stroke:C.purple,'stroke-width':2});S.draw(S.arrow(240,120,240,160,{stroke:C.red,'stroke-width':3}),700);S.lab(284,154,'polar',C.red,{'font-size':11})}}
]`),

  'KIM.C26.F.TERMOKIMIA.L.ENTALPI_REAKSI': sc(1, 'Animasi: kalorimeter 50 g larutan naik 6 °C', String.raw`[
{say:'Reaksi 0,02 mol zat berlangsung dalam 50 g larutan di kalorimeter. Suhu awalnya 25 °C.',go:function(S,v){var C=S.C;S.path('M30 70 L42 164 H118 L130 70 Z',{fill:'#f1f5f9',stroke:C.ink,'stroke-width':2,still:1});S.rect(36,100,88,0,{fill:'none',stroke:'none'});S.path('M36 98 L42 160 H118 L124 98 Z',{fill:'#bfdbfe',stroke:'none'});S.rect(24,64,112,8,{fill:C.mut,stroke:'none',rx:2,still:1});
 S.rect(86,20,10,130,{fill:'#fff',stroke:C.ink,'stroke-width':1.2,rx:5,still:1});S.circ(91,150,8,{fill:C.red,still:1});v.hg=S.rect(89,110,6,40,{fill:C.red,stroke:'none',rx:0});v.T=S.t(116,40,'25 °C',{'font-size':12,'font-weight':700,fill:C.red,'text-anchor':'start'})}},
{say:'Suhu naik menjadi 31 °C, jadi ΔT = 6 °C. Kalor dilepas reaksi dan diserap larutan.',go:function(S,v){S.to(v.hg,{y:80,height:70},1200);S.tw(1200,function(p){v.T.textContent=Math.round(25+6*p)+' °C'})}},
{say:'Kalor yang diserap larutan: q = m · c · ΔT = 50 × 4,2 × 6 = 1.260 J.',go:function(S,v){S.box(152,40,160,26,'q = 50 × 4,2 × 6 = 1.260 J',{fill:'#fff',stroke:S.C.ink,fs:11})}},
{say:'Reaksi melepas kalor (eksoterm), jadi ΔH = −q / n = −1,26 kJ ÷ 0,02 mol = −63 kJ/mol.',go:function(S,v){S.box(152,90,160,40,'ΔH = −1,26 ÷ 0,02\n= −63 kJ/mol',{fill:S.C.soft2,stroke:S.C.orange,fs:11})}}
]`),

  'KIM.C26.F.TERMOKIMIA.L.HESS': sc(0, 'Animasi: diagram Hess pembentukan SO₃ lewat SO₂', String.raw`[
{say:'Belerang dapat menjadi SO₃ langsung, atau lewat SO₂ dulu. Kita bandingkan kedua jalan.',go:function(S,v){var C=S.C;S.line(20,26,300,26,{stroke:C.ink,'stroke-width':2});S.t(24,18,'S + 1½O₂',{'font-size':11,'font-weight':700,'text-anchor':'start'});S.line(170,122,300,122,{stroke:C.ink,'stroke-width':2});S.t(300,114,'SO₂ + ½O₂',{'font-size':11,'font-weight':700,'text-anchor':'end'});S.line(20,160,300,160,{stroke:C.ink,'stroke-width':2});S.t(24,174,'SO₃',{'font-size':11,'font-weight':700,'text-anchor':'start'})}},
{say:'Jalan 2, tahap 1: S + O₂ → SO₂, ΔH = −297 kJ.',go:function(S,v){S.draw(S.arrow(206,28,206,120,{stroke:S.C.blue,'stroke-width':2.5}),800);S.lab(244,76,'−297 kJ',S.C.blue,{'font-size':11})}},
{say:'Tahap 2: SO₂ + ½O₂ → SO₃, ΔH = −99 kJ.',go:function(S,v){S.draw(S.arrow(250,124,250,158,{stroke:S.C.green,'stroke-width':2.5}),700);S.lab(282,142,'−99 kJ',S.C.green,{'font-size':11})}},
{say:'ΔH hanya bergantung pada keadaan awal dan akhir: jalan langsung ΔH = −297 + (−99) = −396 kJ.',go:function(S,v){var C=S.C;S.draw(S.arrow(80,28,80,158,{stroke:C.orange,'stroke-width':3}),900);S.lab(120,96,'ΔH = −396 kJ',C.orange,{'font-size':12,'text-anchor':'start'})}}
]`),

  'KIM.C26.F.TERMOKIMIA.L.LAJU_DAN_ENERGI_AKTIVASI': sc(1, 'Animasi: katalis menurunkan bukit energi aktivasi', String.raw`[
{say:'Diagram energi: pereaksi harus melewati bukit energi sebelum menjadi produk.',go:function(S,v){var C=S.C;v.F=S.frame({x0:0,x1:10,y0:0,y1:170,L:36,R:296,T:16,B:160,nogrid:1,xl:' ',yl:'E'});v.E=function(H){return function(x){var s=1/(1+Math.exp(-(x-5)*1.6));return 70-40*s+H*Math.exp(-Math.pow((x-5)/1.3,2))}};S.fn(v.F,v.E(105),0,10,{stroke:C.ink,'stroke-width':2.5},1200);S.t(60,v.F.Y(70)+16,'pereaksi',{'font-size':9,fill:C.mut});S.t(236,v.F.Y(30)+14,'produk',{'font-size':9,fill:C.mut})}},
{say:'Energi aktivasi (Ea) adalah tinggi bukit dari tingkat pereaksi: energi minimum agar tumbukan menghasilkan reaksi.',go:function(S,v){var F=v.F,C=S.C;S.seg(F,1.5,70,5,70,{stroke:C.line,'stroke-dasharray':'3 3','stroke-width':1});S.draw(S.arrow(F.X(4.2),F.Y(70),F.X(4.2),F.Y(152),{stroke:C.red,'stroke-width':2}),700);S.lab(F.X(3.4),F.Y(118),'Ea',C.red,{'font-size':12})}},
{say:'Katalis menyediakan jalan lain yang bukitnya lebih rendah: Ea turun, reaksi lebih cepat.',go:function(S,v){var F=v.F,C=S.C;S.fn(F,v.E(50),0,10,{stroke:C.green,'stroke-width':2,'stroke-dasharray':'6 4'},1200);S.draw(S.arrow(F.X(5.8),F.Y(70),F.X(5.8),F.Y(98),{stroke:C.green,'stroke-width':2}),700);S.lab(F.X(6.9),F.Y(88),'Ea katalis',C.green,{'font-size':10})}},
{say:'Tingkat energi pereaksi dan produk tetap sama, jadi ΔH reaksi tidak berubah oleh katalis.',go:function(S,v){var F=v.F,C=S.C;S.seg(F,7,30,9.6,30,{stroke:C.line,'stroke-dasharray':'3 3','stroke-width':1});S.seg(F,9,70,9.6,70,{stroke:C.line,'stroke-dasharray':'3 3','stroke-width':1});S.arrow(F.X(9.4),F.Y(70),F.X(9.4),F.Y(31),{stroke:C.purple,'stroke-width':2});S.lab(F.X(8.6),F.Y(52),'ΔH',C.purple,{'font-size':11})}}
]`),

  'KIM.C26.F.TERMOKIMIA.L.LAJU': sc(1, 'Animasi: menentukan orde reaksi dari tabel data', String.raw`[
{say:'Tiga percobaan untuk v = k[A]ᵐ[B]ⁿ. Kita cari m dan n dari data.',go:function(S,v){var C=S.C,X=[40,110,180,260];['No.','[A] (M)','[B] (M)','v (M/s)'].forEach(function(t,i){S.t(X[i],30,t,{'font-size':10,'font-weight':700,fill:C.mut})});v.R=[['1','0,1','0,1','3'],['2','0,3','0,1','9'],['3','0,1','0,2','3']];v.R.forEach(function(r,j){r.forEach(function(t,i){S.t(X[i],60+j*30,t,{'font-size':13,'font-weight':700})})});v.X=X;
 v.hl=function(j,col){return S.rect(16,42+j*30,288,26,{fill:col,stroke:'none','fill-opacity':0.18,rx:4})}}},
{say:'Percobaan 1 dan 2: [B] sama, [A] naik 3 kali, laju naik 3 kali. 3ᵐ = 3, jadi m = 1.',go:function(S,v){var C=S.C;v.hl(0,C.blue);v.hl(1,C.blue);S.lab(110,148,'[A] × 3 → v × 3 ⇒ m = 1',C.blue,{'font-size':11})}},
{say:'Percobaan 1 dan 3: [A] sama, [B] naik 2 kali, laju tetap. 2ⁿ = 1, jadi n = 0.',go:function(S,v){var C=S.C;v.hl(2,C.orange);S.lab(110,168,'[B] × 2 → v tetap ⇒ n = 0',C.orange,{'font-size':11})}},
{say:'Persamaan lajunya v = k[A]. Orde ditentukan dari data percobaan, bukan dari koefisien reaksi.',go:function(S,v){S.box(222,140,90,32,'v = k[A]',{fill:S.C.soft3,stroke:S.C.green,fs:13})}}
]`),

  'KIM.C26.F.SETIMBANG.L.KESETIMBANGAN_DINAMIS': sc(0, 'Animasi: kesetimbangan dinamis N₂O₄ ⇌ 2NO₂', String.raw`[
{say:'Wadah tertutup mula-mula hanya berisi N₂O₄ yang tak berwarna.',go:function(S,v){var C=S.C;S.rect(12,28,132,140,{fill:'#fff',stroke:C.ink,'stroke-width':1.5,rx:6,still:1});S.t(78,20,'N₂O₄ ⇌ 2NO₂',{'font-size':11,'font-weight':700});v.m=[];[[34,62],[66,62],[98,62],[124,62],[34,128],[66,128],[98,128],[124,128]].forEach(function(p){v.m.push({a:S.circ(p[0]-6,p[1],6,{fill:'#e2e8f0',stroke:C.mut,'stroke-width':1}),b:S.circ(p[0]+6,p[1],6,{fill:'#e2e8f0',stroke:C.mut,'stroke-width':1}),x:p[0],y:p[1]})});
 v.F=S.frame({x0:0,x1:10,y0:0,y1:1,L:176,R:300,T:30,B:150,nogrid:1,xl:'t',yl:'[ ]'});v.n=function(t){return 1-0.4*(1-Math.exp(-t/1.6))};v.d=function(t){return 0.8*(1-Math.exp(-t/1.6))};
 v.split=function(k,ms,back){var m=v.m[k],c=back?'#e2e8f0':'#b45309',s=back?-1:1;S.tw(ms,function(p){var q=back?1-p:p;m.a.setAttribute('cx',m.x-6-12*q);m.a.setAttribute('cy',m.y-14*q);m.b.setAttribute('cx',m.x+6+12*q);m.b.setAttribute('cy',m.y+14*q)});S.color(m.a,c);S.color(m.b,c)}}},
{say:'N₂O₄ terurai menjadi NO₂ yang cokelat. Mula-mula laju maju besar dan laju balik kecil.',go:function(S,v){var C=S.C;[0,3,5].forEach(function(k){v.split(k,1000)});S.fn(v.F,v.n,0,4,{stroke:C.mut,'stroke-width':2},1000);S.fn(v.F,v.d,0,4,{stroke:'#b45309','stroke-width':2},1000)}},
{say:'Lama-kelamaan laju maju sama dengan laju balik, sehingga konsentrasi keduanya tidak berubah lagi.',go:function(S,v){var C=S.C;S.fn(v.F,v.n,4,10,{stroke:C.mut,'stroke-width':2},1000);S.fn(v.F,v.d,4,10,{stroke:'#b45309','stroke-width':2},1000);S.lab(272,v.F.Y(0.6)+14,'N₂O₄',C.mut,{'font-size':9});S.lab(272,v.F.Y(0.79)-6,'NO₂',C.ink,{'font-size':9})}},
{say:'Reaksi tetap berjalan dua arah: ada NO₂ yang bergabung kembali, ada N₂O₄ lain yang terurai. Inilah kesetimbangan dinamis.',go:function(S,v){v.split(3,1400,1);v.split(6,1400);S.lab(78,178,'jumlahnya tetap',S.C.green,{'font-size':10})}}
]`),

  'KIM.C26.F.SETIMBANG.L.KONSTANTA': sc(1, 'Animasi: menghitung Kc PCl₅ ⇌ PCl₃ + Cl₂ dalam wadah 2 L', String.raw`[
{say:'PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), sehingga Kc = [PCl₃][Cl₂] / [PCl₅].',go:function(S,v){S.t(160,24,'Kc = [PCl₃][Cl₂] / [PCl₅]',{'font-size':14,'font-weight':700});v.X=[50,125,200];['PCl₅','PCl₃','Cl₂'].forEach(function(t,i){S.t(v.X[i],56,t,{'font-size':12,'font-weight':700,fill:S.C.mut})})}},
{say:'Saat setimbang, wadah 2 L berisi 0,4 mol PCl₅, 0,2 mol PCl₃, dan 0,2 mol Cl₂.',go:function(S,v){var C=S.C;[0.4,0.2,0.2].forEach(function(n,i){var r=S.rect(v.X[i]-16,130,32,0,{fill:'#bfdbfe',stroke:'none',rx:2});S.to(r,{y:130-n*150,height:n*150},800);S.t(v.X[i],146,S.num(n,1)+' mol',{'font-size':11,'font-weight':700,fill:C.blue})})}},
{say:'Ubah ke konsentrasi dengan membagi volume 2 L: 0,2 M, 0,1 M, dan 0,1 M.',go:function(S,v){var C=S.C;[0.2,0.1,0.1].forEach(function(n,i){S.t(v.X[i],166,'= '+S.num(n,1)+' M',{'font-size':11,'font-weight':700,fill:C.green})})}},
{say:'Kc = (0,1 × 0,1) / 0,2 = 0,05. Yang dipakai konsentrasi saat setimbang, bukan mol.',go:function(S,v){S.box(234,96,80,30,'Kc = 0,05',{fill:S.C.soft3,stroke:S.C.green,fs:13})}}
]`),

  'KIM.C26.F.SETIMBANG.L.ASAM_BASA_DAN_PH': sc(0, 'Animasi: pH HNO₃ 0,001 M dan KOH 0,01 M pada skala pH', String.raw`[
{say:'Skala pH: di bawah 7 asam, 7 netral, di atas 7 basa. pH = −log [H⁺].',go:function(S,v){var C=S.C,cols=['#dc2626','#ea580c','#f97316','#f59e0b','#eab308','#a3e635','#4ade80','#22c55e','#14b8a6','#06b6d4','#3b82f6','#6366f1','#7c3aed','#6d28d9'];v.X=function(p){return 20+p*20};cols.forEach(function(c,i){S.rect(v.X(i),70,20,20,{fill:c,stroke:'none',rx:0})});for(var i=0;i<=14;i+=7)S.t(v.X(i),106,String(i),{'font-size':10,fill:C.mut});S.t(v.X(3.5),62,'asam',{'font-size':10,'font-weight':700,fill:C.red});S.t(v.X(10.5),62,'basa',{'font-size':10,'font-weight':700,fill:C.purple})}},
{say:'HNO₃ 0,001 M adalah asam kuat bervalensi 1: [H⁺] = 10⁻³ M, jadi pH = 3.',go:function(S,v){var C=S.C;S.path('M'+v.X(3)+' 92 l-6 10 h12 z',{fill:C.ink,stroke:'none'});S.lab(v.X(3),124,'HNO₃: pH 3',C.red,{'font-size':11});S.t(v.X(3),24,'[H⁺] = 10⁻³ → pH 3',{'font-size':11,'font-weight':700,fill:C.red})}},
{say:'KOH 0,01 M adalah basa kuat: [OH⁻] = 10⁻² M, jadi pOH = 2.',go:function(S,v){S.t(v.X(11),24,'[OH⁻] = 10⁻² → pOH 2',{'font-size':11,'font-weight':700,fill:S.C.purple})}},
{say:'Pada 25 °C, pH = 14 − pOH = 14 − 2 = 12.',go:function(S,v){var C=S.C;S.path('M'+v.X(12)+' 92 l-6 10 h12 z',{fill:C.ink,stroke:'none'});S.lab(v.X(12),124,'KOH: pH 12',C.purple,{'font-size':11});S.box(100,142,120,28,'pH = 14 − 2 = 12',{fill:'#fff',stroke:C.purple,fs:12})}}
]`),

  'KIM.C26.F.SETIMBANG.L.HIDROLISIS': sc(0, 'Animasi: penyangga HCOOH + HCOONa menahan pH saat ditetesi asam', String.raw`[
{say:'Gelas kiri berisi air (pH 7). Gelas kanan berisi penyangga HCOOH + HCOONa sama banyak (Ka = 10⁻⁴, pH 4).',go:function(S,v){var C=S.C;S.beaker(30,70,90,90,60,'#e0f2fe');S.beaker(200,70,90,90,60,'#dcfce7');S.t(75,176,'air',{'font-size':10,'font-weight':700});S.t(245,176,'HCOOH + HCOONa',{'font-size':10,'font-weight':700});
 v.a=S.t(75,50,'pH 7,0',{'font-size':14,'font-weight':700,fill:C.blue});v.b=S.t(245,50,'pH 4,0',{'font-size':14,'font-weight':700,fill:C.green})}},
{say:'Kedua gelas ditetesi sedikit HCl dalam jumlah yang sama.',go:function(S,v){var C=S.C;[75,245].forEach(function(x){for(var i=0;i<3;i++){var d=S.circ(x,4,3,{fill:C.red});S.move(d,(i-1)*8,96+i*6,900+i*200)}});S.t(160,20,'+ HCl',{'font-size':11,'font-weight':700,fill:C.red})}},
{say:'pH air turun jauh menjadi sekitar 2, sedangkan pH penyangga hampir tidak berubah.',go:function(S,v){S.tw(1000,function(p){v.a.textContent='pH '+S.num(7-5*p,1);v.b.textContent='pH '+S.num(4-0.1*p,1)});S.color(v.a,S.C.red)}},
{say:'Ion HCOO⁻ menangkap H⁺ tambahan menjadi HCOOH. pH penyangga: [H⁺] = Ka × (mol asam / mol garam).',go:function(S,v){S.box(164,96,152,30,'HCOO⁻ + H⁺ → HCOOH',{fill:'#fff',stroke:S.C.green,fs:11})}}
]`),

  'KIM.C26.F.KARBON.L.STRUKTUR_DAN_GUGUS_FUNGSI': sc(1, 'Animasi: menamai alkana bercabang 2-metilpentana', String.raw`[
{say:'Senyawa ini: CH₃–CH(CH₃)–CH₂–CH₂–CH₃.',go:function(S,v){var C=S.C;v.x=[40,96,152,208,264];['CH₃','CH','CH₂','CH₂','CH₃'].forEach(function(t,i){S.t(v.x[i],104,t,{'font-size':14,'font-weight':700});if(i)S.line(v.x[i-1]+16,99,v.x[i]-16,99,{stroke:C.ink,'stroke-width':1.5})});S.line(96,88,96,64,{stroke:C.ink,'stroke-width':1.5});S.t(96,56,'CH₃',{'font-size':14,'font-weight':700,fill:C.orange})}},
{say:'Rantai karbon terpanjang berisi 5 atom C, jadi rantai induknya pentana.',go:function(S,v){S.rect(20,84,266,28,{fill:S.C.blue,stroke:'none','fill-opacity':0.12,rx:8});S.lab(152,140,'rantai induk: 5 C → pentana',S.C.blue,{'font-size':11})}},
{say:'Beri nomor dari ujung yang paling dekat dengan cabang. Cabang metil terletak di C-2.',go:function(S,v){var C=S.C;v.x.forEach(function(x,i){S.t(x,126,String(i+1),{'font-size':10,'font-weight':700,fill:i===1?C.orange:C.mut})})}},
{say:'Sebut nomor dan nama cabang, lalu nama induk: 2-metilpentana.',go:function(S,v){S.box(96,150,128,26,'2-metilpentana',{fill:S.C.soft2,stroke:S.C.orange,fs:13})}}
]`),

  'KIM.C26.F.KARBON.L.BIOMOLEKUL': sc(0, 'Animasi: glukosa membentuk amilum, gliserol dan asam lemak membentuk lemak', String.raw`[
{say:'Karbohidrat paling sederhana adalah monosakarida, misalnya glukosa (digambar sebagai cincin).',go:function(S,v){var C=S.C;v.hex=function(x,y,col){var d='';for(var i=0;i<6;i++){var a=(60*i-30)*Math.PI/180;d+=(i?'L':'M')+(x+11*Math.cos(a)).toFixed(1)+' '+(y+11*Math.sin(a)).toFixed(1)}return S.path(d+'Z',{fill:col,stroke:C.ink,'stroke-width':1.2})};v.hex(30,44,'#fde68a');S.t(30,72,'glukosa',{'font-size':9,fill:C.mut})}},
{say:'Banyak glukosa bergabung menjadi polisakarida, misalnya amilum.',go:function(S,v){var C=S.C;for(var i=0;i<9;i++){if(i)S.line(78+(i-1)*26+11,44,78+i*26-11,44,{stroke:C.ink,'stroke-width':1.5});v.hex(78+i*26,44,'#fde68a')}S.t(182,72,'amilum (polisakarida)',{'font-size':9,fill:C.mut})}},
{say:'Lemak tersusun atas satu molekul gliserol yang berikatan dengan tiga asam lemak.',go:function(S,v){var C=S.C;S.rect(30,94,16,70,{fill:'#bfdbfe',stroke:C.blue,rx:3});S.t(38,176,'gliserol',{'font-size':9,fill:C.mut});v.t=[104,128,152].map(function(y){var d='M150 '+y;for(var i=0;i<9;i++)d+=' L'+(150+i*14+7)+' '+(y+(i%2?6:-6));var g=S.g();S.el('path',{d:d,fill:'none',stroke:C.orange,'stroke-width':2,still:1},g);return g});S.t(214,176,'3 asam lemak',{'font-size':9,fill:C.mut})}},
{say:'Ketiganya terikat lewat ikatan ester, jadi lemak adalah ester dari gliserol dan asam lemak.',go:function(S,v){var C=S.C;v.t.forEach(function(g){S.move(g,-96,0,1000)});[104,128,152].forEach(function(y){S.circ(50,y,3.5,{fill:C.red})});S.lab(150,94,'ikatan ester',C.red,{'font-size':10})}}
]`),

  'KIM.C26.F.KARBON.L.ISOMER': sc(0, 'Animasi: isomer posisi butena dan isomer fungsi C₄H₁₀O', String.raw`[
{say:'Isomer: rumus molekul sama, struktur berbeda. 1-butena: CH₂=CH–CH₂–CH₃ (C₄H₈).',go:function(S,v){var C=S.C;S.t(80,40,'CH₂=CH–CH₂–CH₃',{'font-size':13,'font-weight':700});S.t(80,60,'1-butena · C₄H₈',{'font-size':9,fill:C.mut});S.rect(48,26,22,20,{fill:C.orange,stroke:'none','fill-opacity':0.2,rx:4})}},
{say:'2-butena juga C₄H₈, tetapi ikatan rangkapnya di tengah rantai: isomer posisi.',go:function(S,v){var C=S.C;S.t(240,40,'CH₃–CH=CH–CH₃',{'font-size':13,'font-weight':700});S.t(240,60,'2-butena · C₄H₈',{'font-size':9,fill:C.mut});S.rect(229,26,22,20,{fill:C.orange,stroke:'none','fill-opacity':0.2,rx:4});S.lab(160,84,'isomer posisi',C.orange,{'font-size':11})}},
{say:'1-butanol adalah alkohol dengan gugus –OH. Rumus molekulnya C₄H₁₀O.',go:function(S,v){var C=S.C;S.t(80,126,'CH₃–CH₂–CH₂–CH₂–OH',{'font-size':12,'font-weight':700});S.t(80,146,'1-butanol · C₄H₁₀O',{'font-size':9,fill:C.mut});S.rect(124,112,26,20,{fill:C.blue,stroke:'none','fill-opacity':0.2,rx:4})}},
{say:'Dietil eter juga C₄H₁₀O, tetapi gugusnya –O– (eter): isomer fungsi.',go:function(S,v){var C=S.C;S.t(240,126,'C₂H₅–O–C₂H₅',{'font-size':12,'font-weight':700});S.t(240,146,'dietil eter · C₄H₁₀O',{'font-size':9,fill:C.mut});S.rect(230,112,20,20,{fill:C.purple,stroke:'none','fill-opacity':0.2,rx:4});S.lab(160,170,'isomer fungsi',C.purple,{'font-size':11})}}
]`),

  'KIM.C26.F.KARBON.L.POLIMER': sc(0, 'Animasi: polimerisasi adisi propena menjadi polipropilena', String.raw`[
{say:'Monomer propena punya ikatan rangkap dua C=C dan satu gugus CH₃.',go:function(S,v){var C=S.C;v.g=[];for(var i=0;i<3;i++){var g=S.g(),x=40+i*100;S.el('line',{x1:x,y1:47,x2:x+22,y2:47,stroke:C.ink,'stroke-width':2,still:1},g);var d=S.el('line',{x1:x,y1:53,x2:x+22,y2:53,stroke:C.ink,'stroke-width':2,still:1},g);S.el('line',{x1:x+22,y1:50,x2:x+22,y2:72,stroke:C.ink,'stroke-width':1.5,still:1},g);
 var l=S.el('line',{x1:x-8,y1:50,x2:x-19,y2:50,stroke:C.red,'stroke-width':2.5,still:1},g),r=S.el('line',{x1:x+30,y1:50,x2:x+41,y2:50,stroke:C.red,'stroke-width':2.5,still:1},g);l.style.opacity=0;r.style.opacity=0;
 S.el('circle',{cx:x,cy:50,r:8,fill:'#334155',still:1},g);S.el('circle',{cx:x+22,cy:50,r:8,fill:'#334155',still:1},g);S.el('circle',{cx:x+22,cy:76,r:6,fill:'#fdba74',stroke:C.ink,'stroke-width':1,still:1},g);v.g.push({g:g,d:d,l:l,r:r})}S.t(160,104,'3 × CH₂=CH–CH₃',{'font-size':11,'font-weight':700,fill:C.mut})}},
{say:'Ikatan rangkap terbuka menjadi ikatan tunggal, sehingga tiap ujung punya tangan ikatan bebas.',go:function(S,v){v.g.forEach(function(m){S.tw(800,function(p){m.d.style.opacity=1-p;m.l.style.opacity=p;m.r.style.opacity=p})})}},
{say:'Monomer-monomer bersambung membentuk rantai panjang, tanpa melepas zat lain.',go:function(S,v){var C=S.C;v.g.forEach(function(m,i){S.move(m.g,30-40*i,76,1100)});S.t(44,130,'…',{'font-size':14,fill:C.mut});S.t(236,130,'…',{'font-size':14,fill:C.mut})}},
{say:'Hasilnya polipropilena, (–CH₂–CH(CH₃)–)ₙ, bahan wadah plastik dan tali rafia.',go:function(S,v){S.box(196,14,118,26,'polipropilena',{fill:S.C.soft3,stroke:S.C.green,fs:12})}}
]`),

  'KIM.C26.F.ELEKTROLIT.L.IONISASI_DAN_DISOSIASI': sc(1, 'Animasi: K₃PO₄ terdisosiasi menjadi 4 ion', String.raw`[
{say:'Kalium fosfat, K₃PO₄, adalah senyawa ion: tersusun atas ion K⁺ dan ion PO₄³⁻.',go:function(S,v){var C=S.C;S.rect(12,30,180,140,{fill:'#e0f2fe',stroke:C.blue,'stroke-width':1,rx:8,still:1});S.t(100,24,'air',{'font-size':9,fill:C.mut});v.p=S.atom(100,100,15,'#c4b5fd','PO₄³⁻');v.k=[[76,82],[124,82],[100,126]].map(function(p){return S.atom(p[0],p[1],10,'#fed7aa','K⁺')})}},
{say:'Di dalam air, ion-ionnya saling terlepas dan menyebar. Peristiwa ini disebut disosiasi.',go:function(S,v){S.move(v.k[0],-40,-34,1100);S.move(v.k[1],46,-30,1100);S.move(v.k[2],40,34,1100);S.move(v.p,-30,26,1100)}},
{say:'K₃PO₄ → 3K⁺ + PO₄³⁻: satu satuan rumus menghasilkan 3 + 1 = 4 ion.',go:function(S,v){S.t(258,60,'K₃PO₄ →',{'font-size':12,'font-weight':700});S.t(258,80,'3K⁺ + PO₄³⁻',{'font-size':12,'font-weight':700});S.box(212,96,92,26,'4 ion',{fill:S.C.soft2,stroke:S.C.orange,fs:12})}},
{say:'Jumlah muatannya seimbang: 3 × (+1) + (−3) = 0.',go:function(S,v){S.lab(258,150,'3(+1) + (−3) = 0',S.C.green,{'font-size':11})}}
]`),

  'KIM.C26.F.ELEKTROLIT.L.ELEKTROLIT_KUAT_LEMAH_DAN_NONELEKTROLIT': sc(0, 'Animasi: derajat ionisasi elektrolit kuat, lemah, dan nonelektrolit', String.raw`[
{say:'Derajat ionisasi α = zat yang terionisasi ÷ zat mula-mula. Tiap wadah berisi 10 satuan zat.',go:function(S,v){var C=S.C;v.B=[];[10,113,216].forEach(function(x0,b){S.rect(x0,30,94,104,{fill:'#fff',stroke:C.ink,'stroke-width':1.2,rx:6});var ms=[];for(var i=0;i<10;i++){var x=x0+16+(i%5)*16,y=58+Math.floor(i/5)*44;ms.push({a:S.circ(x-4,y,5,{fill:'#fca5a5',stroke:C.ink,'stroke-width':0.8}),b:S.circ(x+4,y,5,{fill:'#93c5fd',stroke:C.ink,'stroke-width':0.8}),x:x,y:y})}v.B.push(ms)});
 v.ion=function(b,n){for(var i=0;i<n;i++){(function(m){S.tw(900,function(p){m.a.setAttribute('cy',m.y-11*p);m.b.setAttribute('cy',m.y+11*p)})})(v.B[b][i])}}}},
{say:'Elektrolit kuat terionisasi sempurna: 10 dari 10, α = 1.',go:function(S,v){v.ion(0,10);S.lab(57,152,'kuat · α = 1',S.C.green,{'font-size':10})}},
{say:'Elektrolit lemah hanya terionisasi sebagian: 2 dari 10, α = 0,2.',go:function(S,v){v.ion(1,2);S.lab(160,152,'lemah · α = 0,2',S.C.orange,{'font-size':10})}},
{say:'Nonelektrolit tidak terionisasi sama sekali: α = 0. Zatnya larut sebagai molekul utuh.',go:function(S,v){S.lab(263,152,'non · α = 0',S.C.mut,{'font-size':10})}}
]`),

  'KIM.C26.F.ELEKTROLIT.L.DAYAHANTAR': sc(0, 'Animasi: uji daya hantar KOH, NH₄OH, dan urea', String.raw`[
{say:'Alat uji: dua elektrode dicelupkan ke larutan dan dihubungkan dengan lampu dan baterai.',go:function(S,v){var C=S.C;v.L=[];[55,160,265].forEach(function(x){S.beaker(x-36,96,72,64,46,'#e0f2fe');S.line(x-14,74,x-14,150,{stroke:'#475569','stroke-width':4});S.line(x+14,74,x+14,150,{stroke:'#475569','stroke-width':4});S.path('M'+(x-14)+' 74 V40 H'+(x-11)+' M'+(x+11)+' 40 H'+(x+14)+' V74',{stroke:C.ink,'stroke-width':1.2});v.L.push(S.circ(x,38,10,{fill:'#f1f5f9',stroke:C.ink,'stroke-width':1.2}))});
 v.bub=function(x,n){for(var i=0;i<n;i++){[x-14,x+14].forEach(function(ex,j){var b=S.circ(ex+(j?-5:5),150,2,{fill:'#fff',stroke:'#0284c7','stroke-width':0.8});S.move(b,0,-30-i*8,1400+i*120)})}}}},
{say:'Larutan KOH (elektrolit kuat): lampu menyala terang dan banyak gelembung gas.',go:function(S,v){S.color(v.L[0],'#fde047');S.circ(55,38,16,{fill:'#fde047','fill-opacity':0.35,stroke:'none'});v.bub(55,5);S.t(55,176,'KOH',{'font-size':10,'font-weight':700})}},
{say:'Larutan NH₄OH (elektrolit lemah): lampu redup, tetapi masih ada gelembung.',go:function(S,v){S.color(v.L[1],'#fef9c3');v.bub(160,2);S.t(160,176,'NH₄OH',{'font-size':10,'font-weight':700})}},
{say:'Larutan urea (nonelektrolit): lampu mati dan tidak ada gelembung, karena tidak ada ion.',go:function(S,v){S.t(265,176,'urea',{'font-size':10,'font-weight':700});S.t(265,22,'mati',{'font-size':9,fill:S.C.mut})}}
]`),

  'KIM.C26.F.KOLIGATIF.L.MOLALITAS_DAN_FRAKSI_MOL': sc(0, 'Animasi: molalitas 9 g glukosa dalam 250 g air', String.raw`[
{say:'Molalitas m = mol zat terlarut per kilogram pelarut.',go:function(S,v){S.box(70,10,180,28,'m = mol terlarut ÷ kg pelarut',{fill:'#fff',stroke:S.C.ink,fs:12})}},
{say:'Zat terlarut: 9 g glukosa dengan Mr 180, jadi n = 9 ÷ 180 = 0,05 mol.',go:function(S,v){var C=S.C;S.parts(30,70,70,40,12,4,'#fde68a',3);S.t(65,128,'9 g glukosa',{'font-size':10,'font-weight':700});S.lab(65,150,'0,05 mol',C.orange,{'font-size':12})}},
{say:'Pelarut: 250 g air = 0,25 kg.',go:function(S,v){var C=S.C;S.beaker(200,60,80,70,50,'#bfdbfe');S.t(240,146,'250 g air',{'font-size':10,'font-weight':700});S.lab(240,166,'0,25 kg',C.blue,{'font-size':12})}},
{say:'m = 0,05 ÷ 0,25 = 0,2 molal. Molalitas memakai massa pelarut, jadi tidak berubah oleh suhu.',go:function(S,v){S.box(112,142,96,30,'m = 0,2 m',{fill:S.C.soft3,stroke:S.C.green,fs:13})}}
]`),

  'KIM.C26.F.KOLIGATIF.L.UAP': sc(0, 'Animasi: zat terlarut menurunkan tekanan uap pelarut', String.raw`[
{say:'Molekul pelarut di permukaan dapat menguap. Uap di atas air murni menghasilkan tekanan uap P° = 25 mmHg.',go:function(S,v){var C=S.C;v.vap=function(x0,n,ms){var ds=[];for(var i=0;i<n;i++)ds.push({c:S.circ(0,0,3.5,{fill:C.blue}),x:x0+10+i*(80/n),o:i/n});S.tw(ms,function(p){ds.forEach(function(d){var t=(d.o+p*2)%1;d.c.setAttribute('cx',d.x+6*Math.sin(t*9));d.c.setAttribute('cy',(96-t*72).toFixed(1))})})};
 S.beaker(30,90,100,70,60,'#bfdbfe');S.parts(34,102,92,52,16,3.5,C.blue,1);v.vap(30,6,3000);S.t(80,176,'air murni',{'font-size':10,'font-weight':700})}},
{say:'Dalam larutan, sebagian permukaan ditempati zat terlarut yang tidak menguap, jadi lebih sedikit pelarut yang menguap.',go:function(S,v){var C=S.C;S.beaker(190,90,100,70,60,'#bfdbfe');S.parts(194,102,92,52,10,3.5,C.blue,4);S.parts(194,100,92,54,7,4.5,C.orange,9);v.vap(190,3,3000);S.t(240,176,'larutan',{'font-size':10,'font-weight':700})}},
{say:'Hukum Raoult: P = X_p · P° = 0,8 × 25 = 20 mmHg (fraksi mol zat terlarut 0,2).',go:function(S,v){S.box(110,8,100,40,'P = 0,8 × 25\n= 20 mmHg',{fill:'#fff',stroke:S.C.ink,fs:11})}},
{say:'Penurunannya ΔP = X_t · P° = 0,2 × 25 = 5 mmHg. Yang menentukan adalah banyaknya partikel terlarut.',go:function(S,v){S.lab(160,66,'ΔP = 5 mmHg',S.C.orange,{'font-size':12})}}
]`),

  'KIM.C26.F.KOLIGATIF.L.DIDIHBEKU': sc(1, 'Animasi: titik didih dan titik beku larutan urea 0,25 m', String.raw`[
{say:'Air murni membeku pada 0 °C dan mendidih pada 100 °C. Kita perbesar daerah sekitar kedua titik itu.',go:function(S,v){var C=S.C;v.sc=function(x,lo,hi,step,lab){S.line(x,24,x,160,{stroke:C.mut,'stroke-width':2});var Y=function(t){return 160-(t-lo)/(hi-lo)*136};for(var t=lo;t<=hi+1e-9;t+=step){S.line(x-4,Y(t),x+4,Y(t),{stroke:C.mut});S.t(x-8,Y(t)+3,S.num(t,1),{'font-size':8,fill:C.mut,'text-anchor':'end'})}S.t(x,176,lab,{'font-size':10,'font-weight':700});return Y};
 v.Yb=v.sc(70,-0.6,0.2,0.2,'titik beku');v.Yd=v.sc(200,99.9,100.3,0.1,'titik didih');S.circ(70,v.Yb(0),5,{fill:C.blue});S.lab(108,v.Yb(0)+4,'air 0 °C',C.blue,{'font-size':9});S.circ(200,v.Yd(100),5,{fill:C.blue});S.lab(212,v.Yd(100)+4,'air 100 °C',C.blue,{'font-size':9,'text-anchor':'start'})}},
{say:'Larutan urea 0,25 m: ΔTb = Kb · m = 0,52 × 0,25 = 0,13 °C, jadi mendidih pada 100,13 °C.',go:function(S,v){var C=S.C,c=S.circ(200,v.Yd(100),5,{fill:C.red});S.to(c,{cy:v.Yd(100.13)},1000);S.lab(212,v.Yd(100.13)+4,'larutan 100,13 °C',C.red,{'font-size':9,'text-anchor':'start'})}},
{say:'ΔTf = Kf · m = 1,86 × 0,25 = 0,465 °C, jadi larutan membeku pada −0,465 °C.',go:function(S,v){var C=S.C,c=S.circ(70,v.Yb(0),5,{fill:C.red});S.to(c,{cy:v.Yb(-0.465)},1000);S.lab(118,v.Yb(-0.465)+4,'larutan −0,465 °C',C.red,{'font-size':9})}},
{say:'Zat terlarut memperlebar rentang cair: titik didih naik dan titik beku turun.',go:function(S,v){var C=S.C;S.arrow(84,v.Yb(0),84,v.Yb(-0.44),{stroke:C.orange,'stroke-width':2});S.arrow(214,v.Yd(100),214,v.Yd(100.12),{stroke:C.orange,'stroke-width':2})}}
]`),

  'KIM.C26.F.KOLIGATIF.L.OSMOSIS': sc(0, 'Animasi: osmosis pada tabung U berpembatas membran', String.raw`[
{say:'Tabung U dipisahkan membran semipermeabel: kiri air murni, kanan larutan glukosa.',go:function(S,v){var C=S.C;v.l=S.rect(62,70,36,60,{fill:'#bfdbfe',stroke:'none',rx:0});v.r=S.rect(182,70,36,60,{fill:'#bfdbfe',stroke:'none',rx:0});S.rect(62,128,156,30,{fill:'#bfdbfe',stroke:'none',rx:0});
 S.path('M60 24 V160 H220 V24 M100 24 V128 H180 V24',{stroke:C.ink,'stroke-width':2,still:1});S.line(140,128,140,160,{stroke:C.purple,'stroke-width':2,'stroke-dasharray':'3 3',still:1});S.parts(184,80,32,70,8,3.5,C.orange,5);S.parts(144,132,70,24,4,3.5,C.orange,2);S.t(80,176,'air murni',{'font-size':10,'font-weight':700});S.t(200,176,'larutan',{'font-size':10,'font-weight':700});S.t(140,120,'membran',{'font-size':8,fill:C.purple})}},
{say:'Air berpindah melalui membran dari larutan encer ke larutan pekat, sehingga permukaan kanan naik.',go:function(S,v){var C=S.C;S.to(v.l,{y:92,height:38},1400);S.to(v.r,{y:48,height:82},1400);for(var i=0;i<3;i++){var d=S.circ(118,136+i*8,2.5,{fill:C.blue});S.move(d,44,0,1400)}S.arrow(116,152,164,152,{stroke:C.blue,'stroke-width':1.5})}},
{say:'Tekanan osmosis π adalah tekanan yang diperlukan pada larutan untuk menghentikan perpindahan air ini.',go:function(S,v){var C=S.C;S.rect(184,40,32,8,{fill:C.mut,stroke:'none',rx:1});S.draw(S.arrow(200,6,200,38,{stroke:C.red,'stroke-width':3}),700);S.lab(236,22,'π',C.red,{'font-size':14})}},
{say:'Glukosa 0,2 M pada 27 °C (300 K): π = M · R · T = 0,2 × 0,082 × 300 = 4,92 atm.',go:function(S,v){S.box(228,70,88,40,'π = 4,92\natm',{fill:'#fff',stroke:S.C.red,fs:12})}}
]`),

  'KIM.C26.F.KOLIGATIF.L.VANTHOFF': sc(0, 'Animasi: banyak partikel urea, KCl, dan K₂SO₄ 0,1 m', String.raw`[
{say:'Urea adalah nonelektrolit: satu satuan tetap menjadi satu partikel, i = 1.',go:function(S,v){var C=S.C;v.X=[60,160,260];S.atom(60,52,15,'#e2e8f0','urea');S.t(60,90,'i = 1',{'font-size':12,'font-weight':700})}},
{say:'KCl terurai menjadi K⁺ dan Cl⁻: dua partikel per satuan, i = 2.',go:function(S,v){var a=S.atom(160,52,10,'#fed7aa','K⁺'),b=S.atom(160,52,10,'#bbf7d0','Cl⁻');S.move(a,-16,0,800);S.move(b,16,0,800);S.t(160,90,'i = 2',{'font-size':12,'font-weight':700})}},
{say:'K₂SO₄ terurai menjadi 2K⁺ dan SO₄²⁻: tiga partikel per satuan, i = 3.',go:function(S,v){var a=S.atom(260,52,10,'#fed7aa','K⁺'),b=S.atom(260,52,10,'#fed7aa','K⁺'),c=S.atom(260,52,16,'#c4b5fd','SO₄²⁻');S.move(a,-30,-10,800);S.move(b,30,-10,800);S.move(c,0,10,800);S.t(260,90,'i = 3',{'font-size':12,'font-weight':700})}},
{say:'Pada 0,1 m, efek koligatif sebanding dengan m × i: 0,1 : 0,2 : 0,3. K₂SO₄ menurunkan titik beku paling besar.',go:function(S,v){var C=S.C;S.line(20,166,300,166,{stroke:C.mut,'stroke-width':1.5});[0.1,0.2,0.3].forEach(function(h,i){var r=S.rect(v.X[i]-18,166,36,0,{fill:[C.mut,C.orange,C.purple][i],stroke:'none',rx:2});S.to(r,{y:166-h*200,height:h*200},800);S.lab(v.X[i]+30,160-h*200+12,S.num(h,1),C.ink,{'font-size':10})})}}
]`),
};
