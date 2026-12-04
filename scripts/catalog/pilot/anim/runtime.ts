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

// Alat tambahan untuk adegan SMA (grafik fungsi, sudut, busur). Dibungkus EXT() di sekitar daftar langkah, jadi
// mesin dan adegan SMP di atas tidak berubah. EXT menambahkan fungsi ke S sekali, sebelum langkah pertama digambar:
// S.frame({x0,x1,y0,y1,L,R,T,B,dx,dy,lx,ly}) bidang koordinat dengan skala x dan y sendiri → {X,Y,o,clip};
// S.fn(F, f, a, b, attr) grafik y = f(x); S.dot(F, x, y, warna, label); S.seg(F, x1, y1, x2, y2); S.area(F, f, g, a, b);
// S.arc(cx, cy, r, a0, a1, {stroke, head}) busur bersudut derajat (berlawanan jarum jam positif);
// S.vang(P, Q, R, r, warna, label) tanda sudut di Q; S.sq(Q, P, R) tanda siku-siku; S.tri(P, Q, R) segitiga;
// S.num(n, d) angka gaya Indonesia (koma desimal, tanda minus asli); S.m(x, y, '2^{x+1} = N_{0}', attr) teks dengan
// pangkat ^{…} dan indeks _{…} sebagai superskrip/subskrip sungguhan.
export const ANIM_EXT = String.raw`
function EXT(list){
function ext(S){if(S.frame)return;var C=S.C,R=Math.PI/180,NS='http://www.w3.org/2000/svg';
S.num=function(n,d){var p=Math.pow(10,d==null?2:d),s=String(Math.round(Math.abs(n)*p)/p).replace('.',',');return (n<0&&s!=='0'?'−':'')+s};
S.pt=function(cx,cy,r,a){return [cx+r*Math.cos(a*R),cy-r*Math.sin(a*R)]};
S.arc=function(cx,cy,r,a0,a1,a){a=a||{};var col=a.stroke||C.orange,w=a['stroke-width']||2,r2=a.r2==null?r:a.r2,n=Math.max(2,Math.ceil(Math.abs(a1-a0)/4)),d='',end=a.head?a1-(a1>a0?8:-8):a1,rad=function(t){return r+(r2-r)*t};for(var i=0;i<=n;i++){var t=i/n,p=S.pt(cx,cy,rad(t*(end-a0)/(a1-a0||1)),a0+(end-a0)*t);d+=(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)}var e=S.path(d,{stroke:col,'stroke-width':w});if(a.head){var q=S.pt(cx,cy,rad((end-a0)/(a1-a0||1)),end),z=S.pt(cx,cy,r2,a1);S.arrow(q[0],q[1],z[0],z[1],{stroke:col,'stroke-width':w})}return e};
S.vang=function(P,Q,P2,r,col,lab,lr){var a=Math.atan2(Q[1]-P[1],P[0]-Q[0])/R,b=Math.atan2(Q[1]-P2[1],P2[0]-Q[0])/R;if(b-a>180)b-=360;if(a-b>180)b+=360;S.arc(Q[0],Q[1],r,a,b,{stroke:col||C.orange});if(lab){var m=S.pt(Q[0],Q[1],lr||r+11,(a+b)/2);S.t(m[0],m[1]+4,lab,{'font-size':11,'font-weight':700,fill:col||C.orange,halo:1})}};
S.sq=function(Q,P,P2,s){s=s||9;var u=[P[0]-Q[0],P[1]-Q[1]],w=[P2[0]-Q[0],P2[1]-Q[1]],lu=Math.hypot(u[0],u[1]),lw=Math.hypot(w[0],w[1]);u=[u[0]/lu*s,u[1]/lu*s];w=[w[0]/lw*s,w[1]/lw*s];return S.path('M'+(Q[0]+u[0])+' '+(Q[1]+u[1])+'L'+(Q[0]+u[0]+w[0])+' '+(Q[1]+u[1]+w[1])+'L'+(Q[0]+w[0])+' '+(Q[1]+w[1]),{stroke:C.mut,'stroke-width':1.5})};
S.tri=function(P,Q,P2,a){return S.path('M'+P[0]+' '+P[1]+'L'+Q[0]+' '+Q[1]+'L'+P2[0]+' '+P2[1]+'Z',Object.assign({fill:C.soft,stroke:C.ink,'stroke-width':2},a||{}))};
S.frame=function(o){var X=function(x){return o.L+(x-o.x0)*(o.R-o.L)/(o.x1-o.x0)},Y=function(y){return o.B-(y-o.y0)*(o.B-o.T)/(o.y1-o.y0)},i,g={stroke:'#e2e8f0','stroke-width':1,still:1},dx=o.dx||1,dy=o.dy||1;
 if(!o.nogrid){for(i=Math.ceil(o.x0/dx-1e-9)*dx;i<=o.x1+1e-9;i+=dx)S.line(X(i),o.T,X(i),o.B,g);for(i=Math.ceil(o.y0/dy-1e-9)*dy;i<=o.y1+1e-9;i+=dy)S.line(o.L,Y(i),o.R,Y(i),g)}
 var ax=o.y0<=0&&o.y1>=0?Y(0):o.B,ay=o.x0<=0&&o.x1>=0?X(0):o.L,m={stroke:C.mut,'stroke-width':1.5,still:1};
 S.arrow(o.L,ax,o.R+7,ax,m);S.arrow(ay,o.B,ay,o.T-7,m);S.t(o.R+9,ax-6,o.xl||'x',{fill:C.mut,'font-size':10,still:1});S.t(ay+9,o.T-2,o.yl||'y',{fill:C.mut,'font-size':10,still:1});
 if(o.lx)for(i=Math.ceil(o.x0/o.lx-1e-9)*o.lx;i<=o.x1+1e-9;i+=o.lx)if(Math.abs(i)>1e-9)S.t(X(i),ax+12,(o.fx||S.num)(i),{fill:C.mut,'font-size':9,still:1});
 if(o.ly)for(i=Math.ceil(o.y0/o.ly-1e-9)*o.ly;i<=o.y1+1e-9;i+=o.ly)if(Math.abs(i)>1e-9)S.t(ay-4,Y(i)+3,(o.fy||S.num)(i),{fill:C.mut,'font-size':9,'text-anchor':'end',still:1});
 var id='k'+[o.L,o.T,o.R,o.B].join('_').replace(/[.-]/g,'d');if(!document.getElementById(id)){var cp=document.createElementNS(NS,'clipPath'),r=document.createElementNS(NS,'rect');cp.setAttribute('id',id);r.setAttribute('x',o.L-2);r.setAttribute('y',o.T-2);r.setAttribute('width',o.R-o.L+4);r.setAttribute('height',o.B-o.T+4);cp.appendChild(r);document.querySelector('defs').appendChild(cp)}
 return {X:X,Y:Y,o:o,clip:'url(#'+id+')'}};
S.fn=function(F,f,a,b,attr,ms){var o=F.o,span=o.y1-o.y0,d='',pen=false,prev=null,n=160;for(var i=0;i<=n;i++){var x=a+(b-a)*i/n,y=f(x);if(!isFinite(y)||y<o.y0-span*2||y>o.y1+span*2||(prev!==null&&Math.abs(y-prev)>span)){pen=false;prev=isFinite(y)?y:null;continue}d+=(pen?'L':'M')+F.X(x).toFixed(1)+' '+F.Y(y).toFixed(1);pen=true;prev=y}
 var g=S.el('g',{'clip-path':F.clip,still:1});return S.draw(S.el('path',Object.assign({d:d,fill:'none',stroke:C.blue,'stroke-width':2.5,'stroke-linecap':'round','stroke-linejoin':'round'},attr||{}),g),ms||900)};
S.dot=function(F,x,y,col,lab,dx,dy,anchor){var c=S.circ(F.X(x),F.Y(y),4,{fill:col||C.ink});if(lab)S.t(F.X(x)+(dx==null?0:dx),F.Y(y)+(dy==null?-9:dy),lab,{'font-size':10,'font-weight':700,fill:col||C.ink,halo:1,'text-anchor':anchor||'middle'});return c};
S.seg=function(F,x1,y1,x2,y2,a){return S.line(F.X(x1),F.Y(y1),F.X(x2),F.Y(y2),a)};
S.m=function(x,y,s,a){a=a||{};var fs=parseFloat(a['font-size']||12),e=S.t(x,y,'',a),re=/\^\{([^}]*)\}|_\{([^}]*)\}|[^^_]+|[\^_]/g,m,cur=0;while((m=re.exec(s))){var sp=document.createElementNS(NS,'tspan'),tg=m[1]!=null?-0.4*fs:m[2]!=null?0.25*fs:0;sp.textContent=m[1]!=null?m[1]:m[2]!=null?m[2]:m[0];if(tg)sp.setAttribute('font-size',(0.72*fs).toFixed(1));if(tg!==cur)sp.setAttribute('dy',(tg-cur).toFixed(1));cur=tg;e.appendChild(sp)}return e};
S.area=function(F,f,g2,a,b,attr){var n=80,d='',i,x;for(i=0;i<=n;i++){x=a+(b-a)*i/n;d+=(i?'L':'M')+F.X(x).toFixed(1)+' '+F.Y(f(x)).toFixed(1)}for(i=n;i>=0;i--){x=a+(b-a)*i/n;d+='L'+F.X(x).toFixed(1)+' '+F.Y(g2(x)).toFixed(1)}return S.el('path',Object.assign({d:d+'Z',fill:C.soft,stroke:'none','clip-path':F.clip},attr||{}))};
}
return list.map(function(st){return {say:st.say,ms:st.ms,go:function(S,v){ext(S);st.go(S,v)}}});
}`.trim();
