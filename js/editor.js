/* ===== EDITOR PROFESIONAL ===== */
(()=>{
const E=$('#pro'),cvE=$('#cv'),cw=$('#cw'),vc=$('#vc'),ovc=$('#ov'),vx=vc.getContext('2d'),ox=ovc.getContext('2d'),cur=$('#cur'),$$=s=>[...document.querySelectorAll(s)],ev=k=>$('#e_'+k).value,g=k=>+ev(k),has=(s,t)=>s.split(' ').includes(t);
const mc=(w,h,r)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.x=c.getContext('2d',{willReadFrequently:!!r});return c};
const COL='br er rs bs bq',MTL='bs bq bf',PXT='bl sm dg bu cl bf',RING='br er bl sm dg bu cl rs bs bf bq sb';
let L=null,W=0,H=0,tool='rc',hasSel=0,mh=0,popOn=0,smode=0,V={x:0,y:0,k:1,f:1},HS=[],RS=[],dirty=0,run=0,S=null,tm,bm,stk,tc,bk,org=null,cOff=null,orgMode=0,SM=null,fq=0,pn=0,gest=0,spk=0;const Pt=new Map();
const IC={mv:'<path d="M9 11V5.5a1.5 1.5 0 013 0V10m0-3.5a1.5 1.5 0 013 0V11m0-3a1.5 1.5 0 013 0v6a6 6 0 01-6 6h-1.5a6 6 0 01-4.7-2.3L4 14.5a1.5 1.5 0 012.3-1.8L9 15"/>',rc:'<rect x="4" y="5" width="16" height="14" rx="1" stroke-dasharray="3 2.5"/>',el:'<ellipse cx="12" cy="12" rx="8" ry="6" stroke-dasharray="3 2.5"/>',la:'<path d="M6 9c-2-3 2-6 7-5s7 4 5 8-8 3-9 6 2 3 3 2"/><circle cx="9" cy="19" r="1.5"/>',sb:'<circle cx="12" cy="12" r="7" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/>',wa:'<path d="M4 20L14 10M15 3v4M13 5h4M19 9v3M17.5 10.5h3"/>',br:'<path d="M18.5 3.5l2 2-9 9-2.5-2.5zM9 12.5c-3 0-4 2-4 4 0 1.5-1 2.5-2 3 4 1 8 0 8-4"/>',er:'<path d="M7 20h12M4.5 14l8-8.5 6 6-6 6H8.5z"/>',bl:'<path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/>',sm:'<path d="M4 17c4 0 6-3 8-6s5-4 8-3M4 12c3 0 5-2 7-4M7 20c3 0 5-1 8-3"/>',dg:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',bu:'<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',cl:'<path d="M9 12h6v-1.5a3 3 0 10-6 0zM8 12l-1.5 5h11L16 12M5 20h14"/>',rs:'<path d="M4 12a8 8 0 108-8M4 4v5h5M12 8v4l3 2"/>',ey:'<path d="M14.5 5l4.5 4.5-2.5 1L9 18H6v-3l7.5-7.5zM13 6.5l4.5 4.5"/>',bs:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',bf:'<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',bq:'<circle cx="12" cy="12" r="8"/><path d="M9 9l6 6M15 9l-6 6"/>'};
const TL=[['mv','Mano · H'],'-',['rc','Rectángulo · M'],['el','Elipse'],['la','Lazo · L'],['sb','Selección con pincel'],['wa','Varita mágica · W'],'-',['br','Pincel · B'],['er','Borrador · E'],['bl','Suavizar · S'],['sm','Difuminar'],['dg','Aclarar'],['bu','Oscurecer'],['cl','Clonar · C'],['rs','Restaurar original · R'],['ey','Cuentagotas · I'],'-',['bs','Pincel de estilo'],['bf','Fundir estilos'],['bq','Quitar estilo']];
$('#tools').innerHTML=TL.map(t=>t==='-'?'<hr>':`<button data-t="${t[0]}" title="${t[1]}" aria-label="${t[1]}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[t[0]]}</svg></button>`).join('');
const sl=(k,l,a,b,d,s=1)=>`<label class="r"><span>${l}</span><output id="o_e_${k}">${d}</output><input type="range" id="e_${k}" min="${a}" max="${b}" step="${s}" value="${d}"></label>`;
$('#pop').innerHTML=`<div class="a"><b>Selección</b><select class="ps"></select><button id="pApply" class="p">Aplicar estilo</button><button id="pX" class="t" aria-label="Cerrar">×</button></div><div class="a w"><button id="pBr">Modo pincel</button><button id="pBl">Fundir bordes</button><button id="pInv">Invertir</button><button id="pDel">Borrar</button><button id="pNo" class="t">Quitar</button></div>${sl('fe','Bordes suaves',0,80,0)}`;
$('#dk').innerHTML=`<div class="tabs" id="dt"><button data-d="t" class="on">Herramienta</button><button data-d="a">Ajustes</button><button class="t" id="dMin" aria-label="Plegar panel" style="margin-left:auto">▾</button></div><div class="dp">
<section data-d="t"><div class="f"><span>Color</span><input type="color" id="e_col" value="#ffffff"></div>
<div data-p="sel"><h3>Selección</h3><div class="seg" id="smode"><button data-s="0" class="on">Nueva</button><button data-s="1">Sumar</button><button data-s="2">Restar</button></div>${sl('tol','Tolerancia de varita',0,100,30)}<label class="chk"><input type="checkbox" id="e_qm" checked> Resaltar selección</label><div class="row"><button id="sAll">Todo</button><button id="sInv">Invertir</button><button id="sNo">Quitar</button><button id="sPop" class="t">Opciones…</button></div></div>
<div data-p="st"><h3>Estilo de la zona</h3><select class="ps"></select>${sl('bo','Mezcla global',0,100,100)}<div class="row"><button id="stA" class="p">Aplicar a selección</button><button id="stB">Fusionar</button></div><p class="hint">«Pincel de estilo» pinta la zona, «Fundir estilos» suaviza el borde entre ambos estilos y «Quitar estilo» la borra.</p></div>
<div data-p="br"><h3>Pincel</h3><canvas id="pv" width="520" height="110"></canvas><div class="row" id="bpr"></div>${sl('sz','Tamaño',1,300,30)}${sl('hd','Dureza',0,100,50)}${sl('op','Opacidad / fuerza',1,100,100)}${sl('fl','Flujo',1,100,100)}${sl('sp','Espaciado %',1,200,12)}${sl('sm','Estabilizador',0,100,0)}${sl('sc','Dispersión',0,100,0)}
<div class="f"><span>Forma</span><select id="e_sh"><option value="r">Redonda</option><option value="s">Cuadrada</option><option value="c">Letras ASCII</option></select></div><div class="f" id="chw" hidden><span>Letras</span><input type="text" id="e_ch" value="@#%*+=-:. " maxlength="24"></div>
<label class="chk"><input type="checkbox" id="e_pr" checked> Sensible a la presión del lápiz</label><div class="row"><button id="cOrg">Clonar: fijar origen</button></div>
<div class="f" style="grid-template-columns:1fr auto"><input type="text" id="e_bn" placeholder="Nombre de tu pincel" maxlength="20"><button id="bSv" class="p">Guardar</button></div></div></section>
<section data-d="a" hidden><h3>Suavizado y retoque</h3>${sl('as','Suavizar imagen',0,30,0)}${sl('an','Nitidez',0,100,0)}${sl('ab','Brillo',-100,100,0)}${sl('ac','Contraste',-100,100,0)}${sl('asa','Saturación',-100,100,0)}<p class="hint">Se aplica a la selección o, sin selección, a toda la imagen.</p><div class="row"><button id="aGo" class="p">Aplicar</button><button id="aRs" class="t">Restablecer imagen</button></div></section></div>`;

/* utilidades de píxeles */
function box(s,t,w,h,r,Hz){const n=Hz?w:h,m=Hz?h:w,st=Hz?4:4*w,ns=Hz?4*w:4,k=1/(2*r+1);for(let j=0;j<m;j++){const o=j*ns;for(let c=0;c<4;c++){let u=0;for(let i=-r;i<=r;i++)u+=s[o+c+Math.min(n-1,Math.max(0,i))*st];for(let i=0;i<n;i++){t[o+c+i*st]=u*k;u+=s[o+c+Math.min(n-1,i+r+1)*st]-s[o+c+Math.max(0,i-r)*st]}}}}
function blurID(id,r,np){const w=id.width,h=id.height,n=w*h*4,d=id.data,a=new Float32Array(n),b=new Float32Array(n);for(let i=0;i<n;i+=4){const q=d[i+3]/255;a[i]=d[i]*q;a[i+1]=d[i+1]*q;a[i+2]=d[i+2]*q;a[i+3]=d[i+3]}
 for(let p=0;p<np;p++){box(a,b,w,h,r,1);box(b,a,w,h,r,0)}const o=new Uint8ClampedArray(n);for(let i=0;i<n;i+=4){const q=a[i+3]/255;o[i+3]=a[i+3];if(q>0){o[i]=a[i]/q;o[i+1]=a[i+1]/q;o[i+2]=a[i+2]/q}}return o}
const cl=c=>{const n=mc(W,H,1);n.x.drawImage(c,0,0);return n};
function blurC(s,r){const f=Math.max(1,r/4|0),w=Math.ceil(W/f),h=Math.ceil(H/f),t=mc(w,h,1);t.x.imageSmoothingQuality='high';t.x.drawImage(s,0,0,w,h);const id=t.x.getImageData(0,0,w,h);id.data.set(blurID(id,Math.max(1,Math.round(r/f)),2));t.x.putImageData(id,0,0);if(f===1)return t;const o=mc(W,H,1);o.x.imageSmoothingQuality='high';o.x.drawImage(t,0,0,W,H);return o}
function dab(s,h,col){const k=s+'|'+h+'|'+col;if(dab.k===k)return dab.c;const d=Math.max(2,Math.ceil(s)),c=mc(d,d),r=d/2,q=c.x.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,col);q.addColorStop(Math.min(.99,h/100),col);q.addColorStop(1,col+'00');c.x.fillStyle=q;c.x.fillRect(0,0,d,d);dab.k=k;dab.c=c;return c}
function dd(c,x,y,s,a,col){c.globalAlpha=a;const h=ev('sh');if(h==='c'){const t=ev('ch')||'@';c.fillStyle=col;c.font=`${s}px "IBM Plex Mono",monospace`;c.textAlign='center';c.textBaseline='middle';c.fillText(t[Math.random()*t.length|0],x,y)}else if(h==='s'){c.fillStyle=col;c.fillRect(x-s/2,y-s/2,s,s)}else{const d=dab(s,g('hd'),col);c.drawImage(d,x-d.width/2,y-d.height/2)}c.globalAlpha=1}
function dabPx(t,x,y,sz){const T=t==='bf'?L.M:L.A,r=sz/2,x0=Math.max(0,Math.floor(x-r)),y0=Math.max(0,Math.floor(y-r)),w=Math.min(W,Math.ceil(x+r))-x0,h=Math.min(H,Math.ceil(y+r))-y0;if(w<2||h<2)return;
 const id=T.x.getImageData(x0,y0,w,h),d=id.data,sd=hasSel&&t!=='bf'?L.sel.x.getImageData(x0,y0,w,h).data:0,s=g('op')*g('fl')/1e4,hd=g('hd')/100;let m;
 if(t==='bl'||t==='bf')m=blurID(id,Math.max(1,Math.round(sz/16)),2);else if(t==='sm')m=SM&&SM.length===d.length?SM:new Uint8ClampedArray(d);else if(t==='cl')m=T.x.getImageData(x0+Math.round(cOff.x),y0+Math.round(cOff.y),w,h).data;
 for(let i=0;i<w*h;i++){const q=Math.hypot(i%w+x0+.5-x,(i/w|0)+y0+.5-y)/r;if(q>=1)continue;const f=(q<hd?1:(1-q)/(1-hd+1e-6))*s*(sd?sd[i*4+3]/255:1);if(f<=0)continue;
  for(let c=0;c<4;c++){const j=i*4+c,a=d[j];if(t==='dg'||t==='bu'){if(c<3)d[j]=t==='dg'?a+(255-a)*f*.5:a*(1-f*.5)}else d[j]=a+(m[j]-a)*f}}
 if(t==='sm')SM=new Uint8ClampedArray(d);T.x.putImageData(id,x0,y0)}

/* composición */
const paint=x=>{x.drawImage(L.A,0,0);if(mh&&L.B){const b=bm.x;b.globalCompositeOperation='source-over';b.clearRect(0,0,W,H);b.drawImage(L.B,0,0);b.globalCompositeOperation='destination-in';b.drawImage(L.M,0,0);b.globalCompositeOperation='source-over';x.globalAlpha=g('bo')/100;x.drawImage(bm,0,0);x.globalAlpha=1}};
const draw=()=>{vx.clearRect(0,0,W,H);paint(vx)},rd=()=>dirty=1,popD=()=>$('#pop').hidden=!(hasSel&&popOn&&!E.hidden);
function ovD(){ox.clearRect(0,0,W,H);if(!hasSel||!$('#e_qm').checked||tool==='bf')return;const t=tm.x;t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(S&&S.t==='sb'?L.sh:L.sel,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#ff3b81';t.fillRect(0,0,W,H);ox.globalAlpha=.34;ox.drawImage(tm,0,0);ox.globalAlpha=1}
function comp(){const T=has(MTL,tool)?L.M:L.A,t=tc.x,x=T.x;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(S.b,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(stk,0,0);
 if(tool==='rs'){t.globalCompositeOperation='source-in';t.drawImage(L.O,0,0)}if(hasSel){t.globalCompositeOperation='destination-in';t.drawImage(L.sel,0,0)}t.globalCompositeOperation='source-over';
 x.globalAlpha=g('op')/100;x.globalCompositeOperation=tool==='bq'?'destination-out':'source-over';x.drawImage(tc,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
const fr=()=>{if(E.hidden){run=0;return}if(dirty){dirty=0;if(S&&S.t==='p'&&has(COL,tool))comp();if(S&&S.t==='sb')ovD();draw()}requestAnimationFrame(fr)};

/* historial */
const snap=()=>({A:cl(L.A),M:mh?cl(L.M):null,B:L.B,bn:L.bn,mh}),rest=s=>{L.A=s.A;L.B=s.B;L.bn=s.bn;mh=s.mh;if(s.M)L.M=s.M;else L.M.x.clearRect(0,0,W,H)},btns=()=>{$('#eUn').disabled=!HS.length;$('#eRe').disabled=!RS.length};
const push=()=>{HS.push(snap());if(HS.length>8)HS.shift();RS=[];btns()};
const undo=()=>{if(!HS.length)return;RS.push(snap());rest(HS.pop());draw();btns()},redo=()=>{if(!RS.length)return;HS.push(snap());rest(RS.pop());draw();btns()};

/* selección */
function feath(){const r=g('fe'),s=L.sel.x;s.clearRect(0,0,W,H);s.drawImage(r>=1?blurC(L.sh,r):L.sh,0,0);ovD()}
function selMake(fn,m){const t=mc(W,H);fn(t.x);const h=L.sh.x;if(!m||!hasSel)h.clearRect(0,0,W,H);h.globalCompositeOperation=m===2?'destination-out':'source-over';h.drawImage(t,0,0);h.globalCompositeOperation='source-over';hasSel=1;popOn=1;feath();popD()}
function selNo(){hasSel=0;L.sh.x.clearRect(0,0,W,H);L.sel.x.clearRect(0,0,W,H);ovD();popD()}
function selAll(){const h=L.sh.x;h.fillStyle='#000';h.fillRect(0,0,W,H);hasSel=1;popOn=1;feath();popD()}
function selInv(){if(!hasSel)return toast('No hay selección');const t=mc(W,H);t.x.fillStyle='#000';t.x.fillRect(0,0,W,H);t.x.globalCompositeOperation='destination-out';t.x.drawImage(L.sh,0,0);L.sh.x.clearRect(0,0,W,H);L.sh.x.drawImage(t,0,0);feath()}
function wand(p,m){const f=mc(W,H,1);paint(f.x);const d=f.x.getImageData(0,0,W,H).data,x0=Math.round(p.x),y0=Math.round(p.y);if(x0<0||y0<0||x0>=W||y0>=H)return;const s=(y0*W+x0)*4,tol=g('tol')*2.55,seen=new Uint8Array(W*H),o=new Uint8ClampedArray(W*H*4),q=[x0+y0*W];seen[q[0]]=1;
 while(q.length){const i=q.pop(),x=i%W,y=i/W|0,j=i*4;if(Math.max(Math.abs(d[j]-d[s]),Math.abs(d[j+1]-d[s+1]),Math.abs(d[j+2]-d[s+2]))>tol)continue;o[j+3]=255;
  if(x>0&&!seen[i-1]){seen[i-1]=1;q.push(i-1)}if(x<W-1&&!seen[i+1]){seen[i+1]=1;q.push(i+1)}if(y>0&&!seen[i-W]){seen[i-W]=1;q.push(i-W)}if(y<H-1&&!seen[i+W]){seen[i+W]=1;q.push(i+W)}}
 selMake(c=>{const t=mc(W,H);t.x.putImageData(new ImageData(o,W,H),0,0);c.drawImage(t,0,0)},m)}
const path=c=>{const{a,b,pts}=S;c.beginPath();if(tool==='rc')c.rect(a.x,a.y,b.x-a.x,b.y-a.y);else if(tool==='el')c.ellipse((a.x+b.x)/2,(a.y+b.y)/2,Math.abs(b.x-a.x)/2,Math.abs(b.y-a.y)/2,0,0,7);else pts.forEach((p,i)=>c[i?'lineTo':'moveTo'](p.x,p.y));c.closePath()};
const shapeOv=()=>{ovD();ox.save();path(ox);ox.fillStyle='rgba(255,59,129,.25)';ox.fill();ox.setLineDash([6/V.k,5/V.k]);ox.lineWidth=1.6/V.k;ox.strokeStyle='#fff';ox.stroke();ox.restore()};

/* estilos por zona */
function rstyle(p){const s=state(),rn=p.fx==='lluvia';apply(Object.assign({},p,{live:false},rn?{bg:'#000000'}:{}));const c=mc(W,H,1);c.x.imageSmoothingQuality='high';c.x.drawImage(out,0,0,W,H);if(rn){const id=c.x.getImageData(0,0,W,H),d=id.data;for(let i=0;i<d.length;i+=4){const a=Math.max(d[i],d[i+1],d[i+2]);if(a){const k=255/a;d[i]*=k;d[i+1]*=k;d[i+2]*=k}d[i+3]=a}c.x.putImageData(id,0,0)}apply(s);cancelAnimationFrame(raf);raf=0;return c}
function bake(){if(!mh)return;const f=mc(W,H);paint(f.x);L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(f,0,0);L.M.x.clearRect(0,0,W,H);mh=0}
function ensure(n){const p=MY[n]||PR[n];if(!p)return 0;if(L.bn===n&&L.B)return 1;bake();L.B=rstyle(p);L.bn=n;return 1}
function applySel(n){if(!hasSel)return toast('Primero haz una selección');push();if(!ensure(n)){HS.pop();return}L.M.x.drawImage(L.sel,0,0);mh=1;draw();btns();toast('Estilo aplicado · suaviza el borde con «Fundir estilos»')}
function fillSel(c){if(!hasSel)return;push();bake();const t=mc(W,H);t.x.fillStyle=c;t.x.fillRect(0,0,W,H);t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0);L.A.x.drawImage(t,0,0);draw()}
function adj(){const s=g('as'),n=g('an'),b=g('ab')*2.55,c=g('ac')*2.55,sa=1+g('asa')/100;if(!(s||n||b||c||sa!==1))return toast('Mueve algún control primero');push();bake();let t=cl(L.A);if(s)t=blurC(t,s);
 const id=t.x.getImageData(0,0,W,H),d=id.data,bl=n?blurID(id,2,1):0,k=259*(c+255)/(255*(259-c));
 for(let i=0;i<d.length;i+=4){const y=.299*d[i]+.587*d[i+1]+.114*d[i+2];for(let q=0;q<3;q++){let v=d[i+q];if(n)v+=(v-bl[i+q])*n/40;v=y+(v-y)*sa;d[i+q]=k*(v-128)+128+b}}
 t.x.putImageData(id,0,0);if(hasSel){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0)}L.A.x.drawImage(t,0,0);['as','an','ab','ac','asa'].forEach(i=>{$('#e_'+i).value=0;$('#o_e_'+i).textContent=0});draw()}

/* pincel: trazo */
const prs=e=>e.pointerType==='pen'&&$('#e_pr').checked?Math.max(.1,e.pressure||.5):1,pos=e=>{const r=cw.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
function stamp(x,y,pr){const sz=Math.max(1,g('sz')*pr),sc=g('sc');if(sc){const a=Math.random()*6.283,r=Math.random()*sz*sc/100;x+=Math.cos(a)*r;y+=Math.sin(a)*r}
 if(tool==='sb')return dd(L.sh.x,x,y,sz,1,'#000000');if(has(PXT,tool))return dabPx(tool,x,y,sz);dd(stk.x,x,y,sz,g('fl')/100,tool==='er'?$('#bg').value:tool==='br'?ev('col'):'#000000')}
function seg(a,b,pr){const d=Math.hypot(b.x-a.x,b.y-a.y),stp=Math.max(1,g('sz')*pr*g('sp')/100);let t=S.c;while(t<=d){const k=d?t/d:0;stamp(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,pr);t+=stp}S.c=t-d}
function pick(p){const x=Math.min(W-1,Math.max(0,p.x|0)),y=Math.min(H-1,Math.max(0,p.y|0)),d=vx.getImageData(x,y,1,1).data;$('#e_col').value='#'+[d[0],d[1],d[2]].map(n=>n.toString(16).padStart(2,'0')).join('');pv()}
function begin(e){const p=pos(e),m=e.shiftKey?1:e.altKey?2:smode;
 if(has('rc el la',tool)){S={t:'sh',a:p,b:p,pts:[p],m};return}
 if(tool==='wa'){wand(p,m);return}
 if(tool==='ey'){S={t:'ey'};pick(p);return}
 if(tool==='cl'&&(e.altKey||orgMode)){org=p;cOff=null;orgMode=0;$('#cOrg').classList.remove('on');toast('Origen fijado: ahora pinta');return}
 if(tool==='cl'&&!org){toast('Fija el origen: Alt+clic o botón «fijar origen»');return}
 if(tool==='sb'){if(!m||!hasSel)L.sh.x.clearRect(0,0,W,H);L.sh.x.globalCompositeOperation=m===2?'destination-out':'source-over';hasSel=1;S={t:'sb'}}
 else{push();if(tool==='bs'&&!ensure($('.ps').value)){HS.pop();return}const mt=has(MTL,tool);if(!mt&&mh)bake();if(tool==='bs')mh=1;
  S={t:'p',b:has(COL,tool)?cl(mt?L.M:L.A):0};if(has(COL,tool))stk.x.clearRect(0,0,W,H);SM=null;if(tool==='cl'&&!cOff)cOff={x:org.x-p.x,y:org.y-p.y}}
 S.c=0;S.last=S.l=p;S.pr=prs(e);seg(p,p,S.pr);rd()}
function fin(){if(S.t==='sh'){const{a,b,m}=S,tiny=tool!=='la'&&Math.hypot(b.x-a.x,b.y-a.y)<3;if(tiny)selNo();else if(tool!=='la'||S.pts.length>2)selMake(c=>{c.fillStyle='#000';path(c);c.fill()},m);ovD()}
 else if(S.t==='sb'){L.sh.x.globalCompositeOperation='source-over';popOn=1;feath();popD()}else if(S.t==='p'){if(has(COL,tool))comp();draw()}}
function cancel(){if(!S)return;if(S.t==='p')rest(HS.pop());if(S.t==='sb')L.sh.x.globalCompositeOperation='source-over';S=null;ovD();rd()}

/* vista */
const vApply=()=>{cw.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.k})`;vc.style.imageRendering=ovc.style.imageRendering=V.k>3?'pixelated':'auto';$('#ezl').textContent=Math.round(V.k*100)+'%'};
function zoomE(k2,cx,cy){const r=cvE.getBoundingClientRect(),px=cx==null?r.width/2:cx-r.left,py=cy==null?r.height/2:cy-r.top,k=Math.min(32,Math.max(.05,k2)),f=k/V.k;V.x=px-(px-V.x)*f;V.y=py-(py-V.y)*f;V.k=k;vApply()}
function fitE(){const r=cvE.getBoundingClientRect(),k=Math.min(r.width/W,r.height/H)*.94;V.k=k;V.x=(r.width-W*k)/2;V.y=(r.height-H*k)/2;V.f=1;vApply()}
new ResizeObserver(()=>{if(!E.hidden&&L&&V.f)fitE()}).observe(cvE);
cvE.addEventListener('wheel',e=>{e.preventDefault();V.f=0;zoomE(V.k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX,e.clientY)},{passive:false});
function ring(e){if(!has(RING,tool)||E.hidden){cur.style.display='none';return}const r=cvE.getBoundingClientRect(),s=Math.max(4,g('sz')*V.k);Object.assign(cur.style,{display:'block',width:s+'px',height:s+'px',left:e.clientX-r.left-s/2+'px',top:e.clientY-r.top-s/2+'px'})}
cvE.onpointerleave=()=>cur.style.display='none';
cvE.onpointerdown=e=>{if(e.target.closest('#pop')||e.button===2)return;cvE.setPointerCapture(e.pointerId);Pt.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(Pt.size>1){gest=1;pn=0;cancel();return}if(gest)return;if(tool==='mv'||spk||e.button===1){pn=1;return}begin(e)};
cvE.onpointermove=e=>{if(e.pointerType==='mouse')ring(e);const q=Pt.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;
 if(Pt.size>1){const[a,b]=[...Pt.values()],d0=Math.hypot(a.x-b.x,a.y-b.y);q.x=e.clientX;q.y=e.clientY;const d1=Math.hypot(a.x-b.x,a.y-b.y);V.x+=dx/2;V.y+=dy/2;V.f=0;zoomE(d0?V.k*d1/d0:V.k,(a.x+b.x)/2,(a.y+b.y)/2);return}
 q.x=e.clientX;q.y=e.clientY;if(pn){V.x+=dx;V.y+=dy;V.f=0;vApply();return}if(!S||gest)return;
 if(S.t==='sh'){const p=pos(e);S.b=p;S.pts.push(p);shapeOv()}else if(S.t==='ey')pick(pos(e));
 else{const l=e.getCoalescedEvents&&e.getCoalescedEvents();(l&&l.length?l:[e]).forEach(r=>{const p=pos(r),k=1-Math.min(.92,g('sm')*.0092);S.l={x:S.l.x+(p.x-S.l.x)*k,y:S.l.y+(p.y-S.l.y)*k};S.pr=prs(r);seg(S.last,S.l,S.pr);S.last=S.l});rd()}};
cvE.onpointerup=cvE.onpointercancel=e=>{if(!Pt.delete(e.pointerId))return;if(!Pt.size){if(S&&!gest)fin();S=null;pn=gest=0}};

/* pinceles y panel */
const BP={'Suave':{sz:40,hd:25,fl:45,sp:10},'Duro':{sz:24,hd:100,sp:8},'Lápiz':{sz:3,hd:100,sp:5,sm:25},'Aerógrafo':{sz:90,hd:0,fl:12,sp:6},'Marcador':{sz:30,hd:100,op:60,sh:'s'},'Carbón':{sz:34,hd:70,op:90,fl:40,sp:30,sc:60},'Spray':{sz:80,hd:60,fl:25,sp:40,sc:100},'ASCII':{sz:18,hd:100,sp:100,sh:'c'},'Tinta':{sz:14,hd:90,fl:70,sp:6,sm:40},'Brocha seca':{sz:60,hd:30,fl:30,sp:25,sc:40},'Puntillismo':{sz:10,hd:100,sp:60,sc:100},'Bloques':{sz:36,hd:100,op:80,sp:100,sh:'s'},'Letras dispersas':{sz:22,hd:100,sp:70,sc:80,sh:'c'}};
let MB={};try{MB=JSON.parse(localStorage.getItem('as_br')||'{}')}catch(e){}
const svb=()=>{try{localStorage.setItem('as_br',JSON.stringify(MB))}catch(e){}},bpD=()=>$('#bpr').innerHTML=Object.keys(BP).map(k=>`<button data-b="${k}">${k}</button>`).join('')+Object.keys(MB).map(k=>`<button data-b="${k}">${k}<i data-x="${k}">×</i></button>`).join('');
function chw(){$('#chw').hidden=ev('sh')!=='c'}
function pv(){const c=$('#pv'),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);x.fillStyle='#0b0b0d';x.fillRect(0,0,w,h);const sz=Math.min(g('sz'),h*.8),st=Math.max(1,sz*g('sp')/100);for(let t=0;t<w-40;t+=st)dd(x,20+t,h/2+Math.sin(t/w*6.28)*h*.22,sz,g('fl')/100*g('op')/100,ev('col'))}
function setBr(o){o=Object.assign({sz:30,hd:50,op:100,fl:100,sp:12,sm:0,sc:0,sh:'r',ch:'@#%*+=-:. '},o);for(const k in o){const el=$('#e_'+k);if(el){el.value=o[k];const p=$('#o_e_'+k);if(p)p.textContent=o[k]}}chw();pv()}
const fill=()=>{const o=a=>a.map(k=>`<option>${k}</option>`).join(''),m=Object.keys(MY);$$('.ps').forEach(s=>{const v=s.value;s.innerHTML=(m.length?`<optgroup label="Mis estilos">${o(m)}</optgroup>`:'')+`<optgroup label="Biblioteca">${o(Object.keys(PR))}</optgroup>`;if(v)s.value=v})};
function setTool(t){tool=t;$$('#tools button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const p=t==='sb'?'sel br':has('rc el la wa',t)?'sel':has('bs bf bq',t)?'st br':has('br er bl sm dg bu cl rs',t)?'br':'';$$('#dk [data-p]').forEach(s=>s.hidden=!p.split(' ').includes(s.dataset.p));cur.style.display='none';if(L)ovD()}
const shut=()=>{E.hidden=true;popD();loopCheck()};
function init(k){const z=Math.min(3,1280/Math.max(out.width,out.height));W=Math.round(out.width*z);H=Math.round(out.height*z);
 L={s:src,k,A:mc(W,H,1),M:mc(W,H,1),sel:mc(W,H,1),sh:mc(W,H,1),B:null,bn:''};L.A.x.imageSmoothingQuality='high';L.A.x.drawImage(out,0,0,W,H);L.O=cl(L.A);
 vc.width=ovc.width=W;vc.height=ovc.height=H;cw.style.width=W+'px';cw.style.height=H+'px';tm=mc(W,H);bm=mc(W,H);stk=mc(W,H);tc=mc(W,H);bk=mc(W,H);HS=[];RS=[];hasSel=mh=0;org=cOff=null;S=null}
function open(){if(!src||out.hidden||cam)return toast(cam?'Toma una foto primero':'Abre una imagen primero');const k=JSON.stringify(state())+tf.r+tf.f;
 if(!L||L.s!==src||L.k!==k){if(!(L&&HS.length&&!confirm('Hay ediciones sin guardar. ¿Empezar de nuevo con el estilo actual?')))init(k)}
 E.hidden=false;cancelAnimationFrame(raf);raf=0;fill();setTool(tool);fitE();draw();ovD();popD();btns();if(!run){run=1;fr()}}

/* eventos de la interfaz */
$('#bEd').onclick=open;$('#eBack').onclick=shut;$('#eUn').onclick=undo;$('#eRe').onclick=redo;$('#ezl').onclick=fitE;
$('#ezi').onclick=()=>{V.f=0;zoomE(V.k*1.3)};$('#ezo').onclick=()=>{V.f=0;zoomE(V.k/1.3)};
$('#eSave').onclick=()=>{const f=mc(W,H);paint(f.x);f.toBlob(b=>dl(b,'ascii-studio-editado.png'))};
$('#tools').onclick=e=>{const b=e.target.closest('[data-t]');if(b)setTool(b.dataset.t)};
$('#dt').onclick=e=>{const b=e.target.closest('[data-d]');if(b){$$('#dt [data-d]').forEach(x=>x.classList.toggle('on',x===b));$$('#dk section[data-d]').forEach(s=>s.hidden=s.dataset.d!==b.dataset.d)}};
$('#dMin').onclick=()=>{$('#dMin').textContent=$('#dk').classList.toggle('min')?'▴':'▾'};
$('#smode').onclick=e=>{const b=e.target.closest('[data-s]');if(b){smode=+b.dataset.s;$$('#smode button').forEach(x=>x.classList.toggle('on',x===b))}};
$('#sAll').onclick=selAll;$('#sInv').onclick=selInv;$('#sNo').onclick=selNo;$('#sPop').onclick=()=>{popOn=1;popD()};
$('#stA').onclick=()=>applySel($('.ps').value);$('#stB').onclick=()=>{push();bake();draw()};
$('#aGo').onclick=adj;$('#aRs').onclick=()=>{push();L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(L.O,0,0);L.M.x.clearRect(0,0,W,H);mh=0;draw()};
$('#pApply').onclick=()=>applySel($('.ps').value);$('#pX').onclick=()=>{popOn=0;popD()};$('#pInv').onclick=selInv;$('#pNo').onclick=selNo;$('#pDel').onclick=()=>fillSel($('#bg').value);
$('#pBr').onclick=()=>{popOn=0;popD();setTool('br');toast('Pintas solo dentro de la selección')};$('#pBl').onclick=()=>{popOn=0;popD();setTool('bf');toast('Pasa el pincel por el borde entre estilos')};
$('#cOrg').onclick=()=>{setTool('cl');orgMode=1;$('#cOrg').classList.add('on');toast('Toca el punto de la imagen que quieres copiar')};
$('#bSv').onclick=()=>{const n=(ev('bn')||'').replace(/[<>"&]/g,'').trim()||'Pincel '+(Object.keys(MB).length+1);MB[n]={sz:g('sz'),hd:g('hd'),op:g('op'),fl:g('fl'),sp:g('sp'),sm:g('sm'),sc:g('sc'),sh:ev('sh'),ch:ev('ch')};svb();$('#e_bn').value='';bpD();toast('Pincel guardado')};
$('#bpr').onclick=e=>{const x=e.target.closest('[data-x]');if(x){delete MB[x.dataset.x];svb();bpD();return}const b=e.target.closest('[data-b]');if(b){setBr(MB[b.dataset.b]||BP[b.dataset.b]);if(!has(RING,tool))setTool('br')}};
document.addEventListener('input',e=>{const i=e.target.id;if(i==='e_fe'){if(!fq){fq=1;requestAnimationFrame(()=>{fq=0;if(L&&hasSel)feath()})}}else if(i==='e_bo')rd();else if(i==='e_sh')chw();if(e.target.closest('#dk [data-p="br"]')||i==='e_col')pv()});
document.addEventListener('change',e=>{const t=e.target;if(t.classList.contains('ps'))$$('.ps').forEach(s=>s.value=t.value);else if(t.id==='e_qm'&&L)ovD()});
const KM={m:'rc',l:'la',w:'wa',b:'br',e:'er',h:'mv',i:'ey',r:'rs',c:'cl',s:'bl'};
addEventListener('keydown',e=>{if(E.hidden||e.target.closest('input,select,textarea'))return;e.stopImmediatePropagation();const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;
 if(c&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(c&&k==='y'){e.preventDefault();redo()}else if(c&&k==='d'){e.preventDefault();selNo()}else if(c&&k==='i'){e.preventDefault();selInv()}else if(c&&k==='a'){e.preventDefault();selAll()}
 else if(c)return;else if(e.code==='Space'){e.preventDefault();spk=1}else if(k==='['||k===']'){const s=$('#e_sz');s.value=Math.max(1,Math.min(300,(+s.value*(k===']'?1.15:.87))|0||1));$('#o_e_sz').textContent=s.value;pv()}
 else if(k==='delete'||k==='backspace')fillSel($('#bg').value);else if(k==='escape')shut();else if(KM[k])setTool(KM[k])},true);
addEventListener('keyup',e=>{if(!E.hidden&&e.code==='Space'){spk=0;e.stopImmediatePropagation()}},true);
/* ventana lateral: flotante, acoplable */
const DK=$('#dk'),EM=DK.parentNode;let DS={fl:0,lf:0,x:0,y:0},dg=null;try{DS=Object.assign(DS,JSON.parse(localStorage.getItem('as_dock')||'{}'))}catch(e){}
$('#dt').insertAdjacentHTML('afterbegin','<i id="dGp" title="Arrastra para mover">⠿</i>');
$('#dMin').insertAdjacentHTML('beforebegin','<button class="t" id="dFl" title="Ventana flotante / acoplada">⧉</button><button class="t" id="dSd" title="Acoplar a la izquierda o derecha">⇄</button>');
const dkA=()=>{const f=DS.fl&&innerWidth>820;DK.classList.toggle('fl',!!f);EM.classList.toggle('fl',!!f);EM.classList.toggle('dl',!!DS.lf&&!f);$('#dFl').classList.toggle('on',!!DS.fl);$('#dSd').hidden=!!f;
 if(f){DK.style.left=Math.max(0,Math.min(DS.x||innerWidth-340,innerWidth-120))+'px';DK.style.top=Math.max(50,Math.min(DS.y||90,innerHeight-60))+'px'}else DK.style.left=DK.style.top='';try{localStorage.setItem('as_dock',JSON.stringify(DS))}catch(e){}};
$('#dFl').onclick=()=>{DS.fl=!DS.fl;dkA()};$('#dSd').onclick=()=>{DS.lf=!DS.lf;dkA()};
$('#dt').addEventListener('pointerdown',e=>{if(!DK.classList.contains('fl')||e.target.closest('button'))return;const r=DK.getBoundingClientRect();dg={x:e.clientX-r.left,y:e.clientY-r.top};e.currentTarget.setPointerCapture(e.pointerId)});
$('#dt').addEventListener('pointermove',e=>{if(!dg)return;DS.x=Math.max(0,Math.min(innerWidth-120,e.clientX-dg.x));DS.y=Math.max(0,Math.min(innerHeight-60,e.clientY-dg.y));DK.style.left=DS.x+'px';DK.style.top=DS.y+'px'});
$('#dt').addEventListener('pointerup',()=>{if(dg){dg=null;dkA()}});addEventListener('resize',dkA);dkA();
setBr(BP['Suave']);bpD();setTool('rc');
})();

document.fonts&&document.fonts.ready.then(()=>render());
