// Mesin animasi materi (blok "Animasi kode"): panggung SVG 320×180, keterangan per langkah, tombol ‹ Ulangi ›.
// Dijalankan aplikasi di iframe sandbox tanpa jaringan (FE src/services/codeAnimation.ts), jadi semuanya ada di sini.
// Tiap langkah digambar ulang dari awal (langkah 0..k-1 seketika, langkah k bergerak), sehingga tombol ‹ selalu benar.
// prefers-reduced-motion: tidak ada gerak dan tidak maju otomatis; siswa memakai tombol.
// Adegan memanggil SCENE([{ say: 'keterangan', go(S, v) { … }, ms? }, …]); v = wadah elemen antarlangkah.
// S.t(x, y, teks, { halo: 1 }) memberi tepi warna panggung di belakang huruf supaya tetap terbaca di atas garis.

export const ANIM_CSS = `
.st{display:flex;justify-content:center;background:#f8fafc;border-radius:12px}
.st svg{width:100%;max-width:520px;height:auto;max-height:210px;display:block;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
.cap{min-height:44px;margin:8px 4px 6px;font-size:14px;line-height:1.45;color:#0f172a}
.ct{display:flex;align-items:center;gap:6px}
.ct button{min-width:44px;min-height:36px;border:1px solid #cbd5e1;border-radius:10px;background:#fff;color:#0f172a;font:600 14px system-ui,sans-serif;cursor:pointer}
.ct button:focus-visible{outline:3px solid #2563eb;outline-offset:2px}
.ct .re{margin-left:auto}
.dots{display:flex;gap:4px;margin-left:6px}
.dots i{width:7px;height:7px;border-radius:50%;background:#cbd5e1}
.dots i.on{background:#2563eb}`.trim();

export const ANIM_RUNTIME = String.raw`
(function(){
var NS='http://www.w3.org/2000/svg',RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var C={ink:'#0f172a',mut:'#64748b',blue:'#2563eb',orange:'#ea580c',green:'#16a34a',red:'#dc2626',purple:'#7c3aed',soft:'#dbeafe',soft2:'#ffedd5',soft3:'#dcfce7',line:'#cbd5e1',paper:'#ffffff'};
document.body.innerHTML='<div class="st"><svg viewBox="0 0 320 180" role="img" aria-hidden="true"></svg></div><p class="cap" aria-live="polite"></p><div class="ct"><button class="pv" aria-label="Langkah sebelumnya">‹</button><span class="dots"></span><button class="re">Ulangi</button><button class="nx" aria-label="Langkah berikutnya">›</button></div>';
var svg=document.querySelector('svg'),cap=document.querySelector('.cap'),dots=document.querySelector('.dots');
svg.innerHTML='<defs></defs>';
var defs=svg.firstChild,marks={};
function mk(c){if(!marks[c]){var id='m'+Object.keys(marks).length;defs.insertAdjacentHTML('beforeend','<marker id="'+id+'" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="'+c+'"/></marker>');marks[c]='url(#'+id+')'}return marks[c]}
var steps=[],k=0,timer=0,auto=true,instant=false,anims=[];
function tween(ms,f,done){if(instant||RM){f(1);done&&done();return}var t0=0;function fr(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/ms),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;f(e);if(p<1)anims.push(requestAnimationFrame(fr));else done&&done()}anims.push(requestAnimationFrame(fr))}
var S={C:C,
 el:function(tag,a,par){var e=document.createElementNS(NS,tag);for(var n in a)if(n!=='still')e.setAttribute(n,a[n]);(par||svg).appendChild(e);if(!(a&&a.still)){e.style.opacity=0;tween(380,function(p){e.style.opacity=p})}return e},
 t:function(x,y,s,a){a=Object.assign({},a);if(a.halo){delete a.halo;Object.assign(a,{stroke:'#f8fafc','stroke-width':4,'stroke-linejoin':'round','paint-order':'stroke'})}var e=S.el('text',Object.assign({x:x,y:y,'text-anchor':'middle','font-size':12,fill:C.ink},a));e.textContent=s;return e},
 line:function(x1,y1,x2,y2,a){return S.el('line',Object.assign({x1:x1,y1:y1,x2:x2,y2:y2,stroke:C.ink,'stroke-width':2,'stroke-linecap':'round'},a||{}))},
 rect:function(x,y,w,h,a){return S.el('rect',Object.assign({x:x,y:y,width:w,height:h,rx:3,fill:C.soft,stroke:C.blue,'stroke-width':1.5},a||{}))},
 circ:function(x,y,r,a){return S.el('circle',Object.assign({cx:x,cy:y,r:r,fill:C.blue},a||{}))},
 path:function(d,a){return S.el('path',Object.assign({d:d,fill:'none',stroke:C.ink,'stroke-width':2,'stroke-linecap':'round','stroke-linejoin':'round'},a||{}))},
 arrow:function(x1,y1,x2,y2,a){a=a||{};return S.line(x1,y1,x2,y2,Object.assign({'marker-end':mk(a.stroke||C.ink)},a))},
 draw:function(e,ms){var L=e.getTotalLength?e.getTotalLength():0;if(!L)return e;e.style.strokeDasharray=L;e.style.strokeDashoffset=L;tween(ms||700,function(p){e.style.strokeDashoffset=L*(1-p)});return e},
 hop:function(x1,x2,y,h,a){a=a||{};var m=(x1+x2)/2,c=a.stroke||C.orange,e=S.path('M'+x1+' '+y+' Q'+m+' '+(y-h)+' '+x2+' '+y,Object.assign({stroke:c,'marker-end':mk(c)},a));return S.draw(e,600)},
 move:function(e,dx,dy,ms){var b=e.__m||[0,0];e.__m=[b[0]+dx,b[1]+dy];tween(ms||600,function(p){e.setAttribute('transform','translate('+(b[0]+dx*p)+' '+(b[1]+dy*p)+')')})},
 to:function(e,attrs,ms){var from={};for(var n in attrs)from[n]=parseFloat(e.getAttribute(n))||0;tween(ms||600,function(p){for(var n in attrs)e.setAttribute(n,from[n]+(attrs[n]-from[n])*p)})},
 color:function(e,c,attr){e.setAttribute(attr||'fill',c)},
 tw:function(ms,f){tween(ms,f)},
 g:function(a){return S.el('g',a||{})},
 nline:function(lo,hi,y,x0,x1,every){var X=function(v){return x0+(v-lo)*(x1-x0)/(hi-lo)};S.line(x0-6,y,x1+6,y,{stroke:C.mut,'stroke-width':1.5,still:1});for(var v=lo;v<=hi;v++){S.line(X(v),y-4,X(v),y+4,{stroke:C.mut,'stroke-width':1.5,still:1});if(!every||v%every===0)S.t(X(v),y+17,v<0?'−'+(-v):String(v),{'font-size':10,fill:v===0?C.ink:C.mut,still:1})}return X},
 axes:function(lo,hi,ox,oy,u){var X=function(v){return ox+v*u},Y=function(v){return oy-v*u};for(var v=lo;v<=hi;v++){S.line(X(v),Y(lo),X(v),Y(hi),{stroke:'#e2e8f0','stroke-width':1,still:1});S.line(X(lo),Y(v),X(hi),Y(v),{stroke:'#e2e8f0','stroke-width':1,still:1})}S.arrow(X(lo),oy,X(hi)+8,oy,{stroke:C.mut,'stroke-width':1.5,still:1});S.arrow(ox,Y(lo),ox,Y(hi)-8,{stroke:C.mut,'stroke-width':1.5,still:1});S.t(X(hi)+10,oy+12,'x',{fill:C.mut,'font-size':10,still:1});S.t(ox-9,Y(hi)-4,'y',{fill:C.mut,'font-size':10,still:1});return{X:X,Y:Y}}
};
function render(i,anim){anims.forEach(cancelAnimationFrame);anims=[];while(svg.lastChild!==defs)svg.removeChild(svg.lastChild);var v={};instant=true;for(var j=0;j<i;j++)steps[j].go(S,v);instant=!anim;steps[i].go(S,v);instant=false;cap.textContent=steps[i].say;var d=dots.children;for(var j=0;j<d.length;j++)d[j].className=j===i?'on':''}
function go(i,anim){clearTimeout(timer);k=Math.max(0,Math.min(steps.length-1,i));render(k,anim);if(auto&&!RM&&k<steps.length-1)timer=setTimeout(function(){go(k+1,true)},steps[k].ms||2800)}
document.querySelector('.nx').onclick=function(){auto=false;go(k+1,true)};
document.querySelector('.pv').onclick=function(){auto=false;go(k-1,false)};
document.querySelector('.re').onclick=function(){auto=true;go(0,true)};
window.SCENE=function(list){steps=list;dots.innerHTML=list.map(function(){return '<i></i>'}).join('');go(0,true)};
})();`.trim();
