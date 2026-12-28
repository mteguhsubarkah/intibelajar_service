// Alat gambar tambahan untuk adegan IPA SMA (Fisika, Kimia, Biologi kelas 10–12). Dibungkus IPA() di sekitar daftar
// langkah, sama seperti EXT() di runtime.ts, jadi mesin, adegan SMP, dan adegan Matematika SMA tidak berubah.
// S.box(x, y, w, h, 'teks\nbaris 2', {fill, stroke, fs, ink, bold}) kotak berlabel di tengah;
// S.chain(['A', 'B', 'C'], y, {x0, x1, h, gap, fs, fills, strokes}) rantai proses kotak berpanah, dikembalikan kotaknya;
// S.lab(x, y, teks, warna, attr) label tebal bertepi; S.vec(x, y, dx, dy, label, warna) vektor berlabel;
// S.wave(x0, x1, y, A, λ, fase, attr) gelombang sinus; S.parts(x, y, w, h, n, r, warna, seed) partikel tersebar tetap;
// S.beaker(x, y, w, h, tinggi_cairan, warna) gelas kimia; S.atom(x, y, r, warna, teks) bola atom berlabel;
// S.bars(x, y, w, h, nilai[], label[], warna[], maks) grafik batang dari dasar y + h.
export const ANIM_IPA = String.raw`
function IPA(list){
function ext(S){if(S.box)return;var C=S.C;
S.lab=function(x,y,s,col,a){return S.t(x,y,s,Object.assign({fill:col||C.ink,'font-size':11,'font-weight':700,halo:1},a||{}))};
S.box=function(x,y,w,h,s,a){a=a||{};var r=S.rect(x,y,w,h,{fill:a.fill||C.soft,stroke:a.stroke||C.blue,rx:a.rx==null?6:a.rx}),L=String(s).split('\n'),fs=a.fs||11;
 L.forEach(function(t,i){S.t(x+w/2,y+h/2+fs*0.36+(i-(L.length-1)/2)*(fs+2),t,{'font-size':fs,'font-weight':a.bold===0?400:700,fill:a.ink||C.ink})});return r};
S.chain=function(items,y,a){a=a||{};var x0=a.x0==null?8:a.x0,x1=a.x1==null?312:a.x1,g=a.gap==null?14:a.gap,n=items.length,w=(x1-x0-g*(n-1))/n,h=a.h||34,out=[];
 items.forEach(function(s,i){var x=x0+i*(w+g);if(i)S.arrow(x-g+1,y+h/2,x-1,y+h/2,{stroke:C.mut,'stroke-width':1.5});out.push(S.box(x,y,w,h,s,{fill:(a.fills||[])[i],stroke:(a.strokes||[])[i],fs:a.fs}))});return out};
S.vec=function(x,y,dx,dy,lab,col,lx,ly){var c=col||C.blue,e=S.arrow(x,y,x+dx,y+dy,{stroke:c,'stroke-width':2.5});if(lab)S.lab(x+dx+(lx==null?0:lx),y+dy+(ly==null?-6:ly),lab,c);return e};
S.wave=function(x0,x1,y,A,L,ph,a){var d='',n=Math.max(8,Math.ceil((x1-x0)/2));for(var i=0;i<=n;i++){var x=x0+(x1-x0)*i/n;d+=(i?'L':'M')+x.toFixed(1)+' '+(y-A*Math.sin(2*Math.PI*(x-x0)/L+(ph||0))).toFixed(1)}return S.path(d,Object.assign({stroke:C.blue,'stroke-width':2},a||{}))};
S.parts=function(x,y,w,h,n,r,col,seed){var g=S.g(),s=seed||1;for(var i=0;i<n;i++){var u=((i+s)*0.6180339+0.05)%1,v=((i+s)*0.7548777+0.3)%1;S.el('circle',{cx:x+r+u*(w-2*r),cy:y+r+v*(h-2*r),r:r,fill:col||C.blue,still:1},g)}return g};
S.beaker=function(x,y,w,h,lv,col){var g=S.g();if(lv>0)S.el('rect',{x:x+2,y:y+h-lv,width:w-4,height:lv-2,fill:col||C.soft,still:1},g);S.el('path',{d:'M'+x+' '+y+' V'+(y+h-4)+' Q'+x+' '+(y+h)+' '+(x+4)+' '+(y+h)+' H'+(x+w-4)+' Q'+(x+w)+' '+(y+h)+' '+(x+w)+' '+(y+h-4)+' V'+y,fill:'none',stroke:C.ink,'stroke-width':2,still:1},g);return g};
S.atom=function(x,y,r,col,s,ink){var g=S.g();S.el('circle',{cx:x,cy:y,r:r,fill:col||C.soft,stroke:C.ink,'stroke-width':1.2,still:1},g);if(s){var t=S.el('text',{x:x,y:y+Math.min(r,11)*0.38,'text-anchor':'middle','font-size':Math.min(11,r*0.95),'font-weight':700,fill:ink||C.ink,still:1},g);t.textContent=s}return g};
S.bars=function(x,y,w,h,vals,labs,cols,max){var n=vals.length,m=max||Math.max.apply(null,vals),bw=w/n*0.62,out=[];S.line(x,y+h,x+w,y+h,{stroke:C.mut,'stroke-width':1.5,still:1});
 vals.forEach(function(v,i){var bx=x+(i+0.19)*w/n,bh=h*v/m,r=S.rect(bx,y+h,bw,0,{fill:(cols||[])[i]||C.blue,stroke:'none',rx:2});S.to(r,{y:y+h-bh,height:bh},700);out.push(r);if(labs&&labs[i]!=null)S.t(bx+bw/2,y+h+12,labs[i],{'font-size':9,fill:C.mut})});return out};
}
return list.map(function(st){return {say:st.say,ms:st.ms,go:function(S,v){ext(S);st.go(S,v)}}});
}`.trim();
