/* ===== EDITOR PROFESIONAL ===== */
(()=>{
const E=$('#pro'),cvE=$('#cv'),cw=$('#cw'),vc=$('#vc'),ovc=$('#ov'),vx=vc.getContext('2d'),ox=ovc.getContext('2d'),cur=$('#cur'),$$=s=>[...document.querySelectorAll(s)],ev=k=>$('#e_'+k).value,g=k=>+ev(k),has=(s,t)=>s.split(' ').includes(t);
const mc=(w,h,r)=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.x=c.getContext('2d',{willReadFrequently:!!r});return c};
const COL='br er rs bs bq',MTL='bs bq bf',PXT='bl sm dg bu cl bf',RING='br er bl sm dg bu cl rs bs bf bq sb';
let LY=[],ai=0,lt,lc=1,LG=localStorage.getItem('as_lg')||'es',L=null,W=0,H=0,tool='rc',hasSel=0,mh=0,popOn=0,smode=0,V={x:0,y:0,k:1,f:1},HS=[],RS=[],dirty=0,run=0,S=null,tm,bm,stk,tc,bk,org=null,cOff=null,orgMode=0,SM=null,fq=0,pn=0,gest=0,spk=0;const Pt=new Map();
const IC={mv:'<path d="M9 11V5.5a1.5 1.5 0 013 0V10m0-3.5a1.5 1.5 0 013 0V11m0-3a1.5 1.5 0 013 0v6a6 6 0 01-6 6h-1.5a6 6 0 01-4.7-2.3L4 14.5a1.5 1.5 0 012.3-1.8L9 15"/>',rc:'<rect x="4" y="5" width="16" height="14" rx="1" stroke-dasharray="3 2.5"/>',el:'<ellipse cx="12" cy="12" rx="8" ry="6" stroke-dasharray="3 2.5"/>',la:'<path d="M6 9c-2-3 2-6 7-5s7 4 5 8-8 3-9 6 2 3 3 2"/><circle cx="9" cy="19" r="1.5"/>',sb:'<circle cx="12" cy="12" r="7" stroke-dasharray="3 2.5"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/>',wa:'<path d="M4 20L14 10M15 3v4M13 5h4M19 9v3M17.5 10.5h3"/>',br:'<path d="M18.5 3.5l2 2-9 9-2.5-2.5zM9 12.5c-3 0-4 2-4 4 0 1.5-1 2.5-2 3 4 1 8 0 8-4"/>',er:'<path d="M7 20h12M4.5 14l8-8.5 6 6-6 6H8.5z"/>',bl:'<path d="M12 3s6 7 6 11a6 6 0 01-12 0c0-4 6-11 6-11z"/>',sm:'<path d="M4 17c4 0 6-3 8-6s5-4 8-3M4 12c3 0 5-2 7-4M7 20c3 0 5-1 8-3"/>',dg:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',bu:'<path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"/>',cl:'<path d="M9 12h6v-1.5a3 3 0 10-6 0zM8 12l-1.5 5h11L16 12M5 20h14"/>',rs:'<path d="M4 12a8 8 0 108-8M4 4v5h5M12 8v4l3 2"/>',ey:'<path d="M14.5 5l4.5 4.5-2.5 1L9 18H6v-3l7.5-7.5zM13 6.5l4.5 4.5"/>',bs:'<path d="M12 3l9 5-9 5-9-5zM3 13l9 5 9-5"/>',bf:'<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>',bq:'<circle cx="12" cy="12" r="8"/><path d="M9 9l6 6M15 9l-6 6"/>',ml:'<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',bk:'<path d="M5 11l6-6 8 8-6 6zM3 20c2 0 3-1 3-3M19 14s2 2.5 2 4a2 2 0 01-4 0c0-1.5 2-4 2-4z"/>',gd:'<rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M7 9v6M11 8v8M15 7v10M19 8v8" opacity=".55"/>',ln:'<path d="M5 19L19 5"/><circle cx="5" cy="19" r="1.6"/><circle cx="19" cy="5" r="1.6"/>',tx:'<path d="M5 7V4h14v3M12 4v16M9 20h6"/>'};
const TL=[['mv','Mano · H'],'-',['rc','Rectángulo · M'],['el','Elipse'],['la','Lazo · L'],['sb','Selección con pincel'],['wa','Varita mágica · W'],'-',['br','Pincel · B'],['er','Borrador · E'],['bl','Suavizar · S'],['sm','Difuminar'],['dg','Aclarar'],['bu','Oscurecer'],['cl','Clonar · C'],['rs','Restaurar original · R'],['ey','Cuentagotas · I'],'-',['ml','Mover capa · V'],['bk','Bote de pintura · G'],['gd','Degradado · D'],['ln','Línea · U'],['tx','Texto · T'],'-',['bs','Pincel de estilo'],['bf','Fundir estilos'],['bq','Quitar estilo']];
$('#tools').innerHTML=TL.map(t=>t==='-'?'<hr>':`<button data-t="${t[0]}" title="${t[1]}" aria-label="${t[1]}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[t[0]]}</svg></button>`).join('');
const sl=(k,l,a,b,d,s=1)=>`<label class="r"><span>${l}</span><output id="o_e_${k}">${d}</output><input type="range" id="e_${k}" min="${a}" max="${b}" step="${s}" value="${d}"></label>`;
$('#pop').innerHTML=`<div class="a"><b>Selección</b><select class="ps"></select><button id="pApply" class="p">Aplicar estilo</button><button id="pX" class="t" aria-label="Cerrar">×</button></div><div class="a w"><button id="pBr">Modo pincel</button><button id="pBl">Fundir bordes</button><button id="pInv">Invertir</button><button id="pDel">Borrar</button><button id="pNo" class="t">Quitar</button></div>${sl('fe','Bordes suaves',0,80,0)}`;
$('#dk').innerHTML=`<div class="tabs" id="dt"><button data-d="t" class="on">Herramienta</button><button data-d="a">Ajustes</button><button class="t" id="dMin" aria-label="Plegar panel" style="margin-left:auto">▾</button></div><div class="dp">
<section data-d="t"><div class="f"><span>Color</span><input type="color" id="e_col" value="#ffffff"></div>
<div data-p="sel"><h3>Selección</h3><div class="seg" id="smode"><button data-s="0" class="on">Nueva</button><button data-s="1">Sumar</button><button data-s="2">Restar</button></div>${sl('tol','Tolerancia de varita',0,100,30)}<label class="chk"><input type="checkbox" id="e_qm" checked> Resaltar selección</label><div class="row"><button id="sAll">Todo</button><button id="sInv">Invertir</button><button id="sNo">Quitar</button><button id="sPop" class="t">Opciones…</button></div></div>
<div data-p="st"><h3>Estilo de la zona</h3><select class="ps"></select>${sl('bo','Mezcla global',0,100,100)}<div class="row"><button id="stA" class="p">Aplicar a selección</button><button id="stB">Fusionar</button></div><p class="hint">«Pincel de estilo» pinta la zona, «Fundir estilos» suaviza el borde entre ambos estilos y «Quitar estilo» la borra.</p></div>
<div data-p="br"><h3>Pincel</h3><canvas id="pv" width="520" height="110"></canvas><div class="row" id="bpr"></div>${sl('sz','Tamaño',1,300,30)}${sl('hd','Dureza',0,100,50)}${sl('op','Opacidad / fuerza',1,100,100)}${sl('fl','Flujo',1,100,100)}${sl('sp','Espaciado %',1,200,12)}${sl('sm','Estabilizador',0,100,0)}${sl('sc','Dispersión',0,100,0)}${sl('ag','Ángulo',0,360,0)}${sl('rn','Redondez',10,100,100)}${sl('jt','Variación de tamaño',0,100,0)}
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
function dd(c,x,y,s,a,col){c.globalAlpha=a;const h=ev('sh');if(h==='c'){const t=ev('ch')||'@';c.fillStyle=col;c.font=`${s}px "IBM Plex Mono",monospace`;c.textAlign='center';c.textBaseline='middle';c.fillText(t[Math.random()*t.length|0],x,y)}else{c.save();c.translate(x,y);c.rotate(g('ag')*Math.PI/180);c.scale(1,g('rn')/100);if(h==='s'){c.fillStyle=col;c.fillRect(-s/2,-s/2,s,s)}else{const d=dab(s,g('hd'),col);c.drawImage(d,-d.width/2,-d.height/2)}c.restore()}c.globalAlpha=1}
function dabPx(t,x,y,sz){const T=t==='bf'?L.M:L.A,r=sz/2,x0=Math.max(0,Math.floor(x-r)),y0=Math.max(0,Math.floor(y-r)),w=Math.min(W,Math.ceil(x+r))-x0,h=Math.min(H,Math.ceil(y+r))-y0;if(w<2||h<2)return;
 const id=T.x.getImageData(x0,y0,w,h),d=id.data,sd=hasSel&&t!=='bf'?L.sel.x.getImageData(x0,y0,w,h).data:0,s=g('op')*g('fl')/1e4,hd=g('hd')/100;let m;
 if(t==='bl'||t==='bf')m=blurID(id,Math.max(1,Math.round(sz/16)),2);else if(t==='sm')m=SM&&SM.length===d.length?SM:new Uint8ClampedArray(d);else if(t==='cl')m=T.x.getImageData(x0+Math.round(cOff.x),y0+Math.round(cOff.y),w,h).data;
 for(let i=0;i<w*h;i++){const q=Math.hypot(i%w+x0+.5-x,(i/w|0)+y0+.5-y)/r;if(q>=1)continue;const f=(q<hd?1:(1-q)/(1-hd+1e-6))*s*(sd?sd[i*4+3]/255:1);if(f<=0)continue;
  for(let c=0;c<4;c++){const j=i*4+c,a=d[j];if(t==='dg'||t==='bu'){if(c<3)d[j]=t==='dg'?a+(255-a)*f*.5:a*(1-f*.5)}else d[j]=a+(m[j]-a)*f}}
 if(t==='sm')SM=new Uint8ClampedArray(d);T.x.putImageData(id,x0,y0)}

/* composición */
const sv=()=>{const r=LY[ai];if(r){r.A=L.A;r.M=L.M;r.B=L.B;r.bn=L.bn;r.mh=mh}return r};
const lp=(x,r)=>{x.drawImage(r.A,0,0);if(r.mh&&r.B){const b=bm.x;b.globalCompositeOperation='source-over';b.clearRect(0,0,W,H);b.drawImage(r.B,0,0);b.globalCompositeOperation='destination-in';b.drawImage(r.M,0,0);b.globalCompositeOperation='source-over';x.globalAlpha=g('bo')/100;x.drawImage(bm,0,0);x.globalAlpha=1}};
const paint=x=>{sv();LY.forEach(r=>{if(!r.v)return;if(r.o>=100&&r.bl==='source-over'&&!(r.mh&&r.B)){x.drawImage(r.A,0,0);return}const t=lt.x;t.globalCompositeOperation='source-over';t.globalAlpha=1;t.clearRect(0,0,W,H);lp(t,r);x.globalAlpha=r.o/100;x.globalCompositeOperation=r.bl;x.drawImage(lt,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'})};
const draw=()=>{vx.clearRect(0,0,W,H);paint(vx)},rd=()=>dirty=1,popD=()=>$('#pop').hidden=!(hasSel&&popOn&&!E.hidden);
function ovD(){ox.clearRect(0,0,W,H);if(!hasSel||!$('#e_qm').checked||tool==='bf')return;const t=tm.x;t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(S&&S.t==='sb'?L.sh:L.sel,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#ff3b81';t.fillRect(0,0,W,H);ox.globalAlpha=.34;ox.drawImage(tm,0,0);ox.globalAlpha=1}
function comp(){const T=has(MTL,tool)?L.M:L.A,t=tc.x,x=T.x;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(S.b,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(stk,0,0);
 if(tool==='rs'){t.globalCompositeOperation='source-in';t.drawImage(L.O,0,0)}if(hasSel){t.globalCompositeOperation='destination-in';t.drawImage(L.sel,0,0)}t.globalCompositeOperation='source-over';
 x.globalAlpha=g('op')/100;x.globalCompositeOperation=tool==='bq'?'destination-out':'source-over';x.drawImage(tc,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
const fr=()=>{if(E.hidden){run=0;return}if(dirty){dirty=0;if(S&&S.t==='p'&&has(COL,tool))comp();if(S&&S.t==='sb')ovD();draw()}requestAnimationFrame(fr)};

/* historial */
const snap=()=>{sv();return{A:cl(L.A),M:mh?cl(L.M):null,B:L.B,bn:L.bn,mh,LY:LY.map(r=>({...r})),ai}},rest=s=>{LY=s.LY.map(r=>({...r}));ai=s.ai;L.A=s.A;L.B=s.B;L.bn=s.bn;mh=s.mh;L.M=s.M||LY[ai].M;if(!s.M)L.M.x.clearRect(0,0,W,H)},btns=()=>{$('#eUn').disabled=!HS.length;$('#eRe').disabled=!RS.length;lrD()};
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
function bake(){if(!mh)return;const f=mc(W,H);lp(f.x,sv());L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(f,0,0);L.M.x.clearRect(0,0,W,H);mh=0}
function ensure(n){const p=MY[n]||PR[n];if(!p)return 0;if(!L.s){toast(LG==='en'?'Style brushes need an image from the ASCII studio':'Los estilos necesitan una imagen del estudio ASCII');return 0}if(L.bn===n&&L.B)return 1;bake();L.B=rstyle(p);L.bn=n;return 1}
function applySel(n){if(!hasSel)return toast('Primero haz una selección');push();if(!ensure(n)){HS.pop();return}L.M.x.drawImage(L.sel,0,0);mh=1;draw();btns();toast('Estilo aplicado · suaviza el borde con «Fundir estilos»')}
function fillSel(c){if(!hasSel)return;push();bake();const t=mc(W,H);t.x.fillStyle=c;t.x.fillRect(0,0,W,H);t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0);L.A.x.drawImage(t,0,0);draw()}
function adj(){const s=g('as'),n=g('an'),b=g('ab')*2.55,c=g('ac')*2.55,sa=1+g('asa')/100;if(!(s||n||b||c||sa!==1))return toast('Mueve algún control primero');push();bake();let t=cl(L.A);if(s)t=blurC(t,s);
 const id=t.x.getImageData(0,0,W,H),d=id.data,bl=n?blurID(id,2,1):0,k=259*(c+255)/(255*(259-c));
 for(let i=0;i<d.length;i+=4){const y=.299*d[i]+.587*d[i+1]+.114*d[i+2];for(let q=0;q<3;q++){let v=d[i+q];if(n)v+=(v-bl[i+q])*n/40;v=y+(v-y)*sa;d[i+q]=k*(v-128)+128+b}}
 t.x.putImageData(id,0,0);if(hasSel){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0)}L.A.x.drawImage(t,0,0);['as','an','ab','ac','asa'].forEach(i=>{$('#e_'+i).value=0;$('#o_e_'+i).textContent=0});draw()}

/* pincel: trazo */
const prs=e=>e.pointerType==='pen'&&$('#e_pr').checked?Math.max(.1,e.pressure||.5):1,pos=e=>{const r=cw.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
function stamp(x,y,pr){const sz=Math.max(1,g('sz')*pr*(1-Math.random()*g('jt')/100)),sc=g('sc');if(sc){const a=Math.random()*6.283,r=Math.random()*sz*sc/100;x+=Math.cos(a)*r;y+=Math.sin(a)*r}
 if(tool==='sb')return dd(L.sh.x,x,y,sz,1,'#000000');if(has(PXT,tool))return dabPx(tool,x,y,sz);dd(stk.x,x,y,sz,g('fl')/100,tool==='er'?$('#bg').value:tool==='br'?ev('col'):'#000000')}
function seg(a,b,pr){const d=Math.hypot(b.x-a.x,b.y-a.y),stp=Math.max(1,g('sz')*pr*g('sp')/100);let t=S.c;while(t<=d){const k=d?t/d:0;stamp(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,pr);t+=stp}S.c=t-d}
function pick(p){const x=Math.min(W-1,Math.max(0,p.x|0)),y=Math.min(H-1,Math.max(0,p.y|0)),d=vx.getImageData(x,y,1,1).data;$('#e_col').value='#'+[d[0],d[1],d[2]].map(n=>n.toString(16).padStart(2,'0')).join('');pv()}
function begin(e){const p=pos(e),m=e.shiftKey?1:e.altKey?2:smode;
 if(tool==='bk'){bucket(p);return}if(tool==='tx'){txt(p);return}if(has('gd ln',tool)){S={t:'g',a:p,b:p};return}if(tool==='ml'){push();bake();S={t:'ml',a:p,o:cl(L.A)};return}if(has('rc el la',tool)){S={t:'sh',a:p,b:p,pts:[p],m};return}
 if(tool==='wa'){wand(p,m);return}
 if(tool==='ey'){S={t:'ey'};pick(p);return}
 if(tool==='cl'&&(e.altKey||orgMode)){org=p;cOff=null;orgMode=0;$('#cOrg').classList.remove('on');toast('Origen fijado: ahora pinta');return}
 if(tool==='cl'&&!org){toast('Fija el origen: Alt+clic o botón «fijar origen»');return}
 if(tool==='sb'){if(!m||!hasSel)L.sh.x.clearRect(0,0,W,H);L.sh.x.globalCompositeOperation=m===2?'destination-out':'source-over';hasSel=1;S={t:'sb'}}
 else{push();if(tool==='bs'&&!ensure($('.ps').value)){HS.pop();return}const mt=has(MTL,tool);if(!mt&&mh)bake();if(tool==='bs')mh=1;
  S={t:'p',b:has(COL,tool)?cl(mt?L.M:L.A):0};if(has(COL,tool))stk.x.clearRect(0,0,W,H);SM=null;if(tool==='cl'&&!cOff)cOff={x:org.x-p.x,y:org.y-p.y}}
 S.c=0;S.last=S.l=p;S.pr=prs(e);seg(p,p,S.pr);rd()}
function fin(){if(S.t==='sh'){const{a,b,m}=S,tiny=tool!=='la'&&Math.hypot(b.x-a.x,b.y-a.y)<3;if(tiny)selNo();else if(tool!=='la'||S.pts.length>2)selMake(c=>{c.fillStyle='#000';path(c);c.fill()},m);ovD()}
 else if(S.t==='sb'){L.sh.x.globalCompositeOperation='source-over';popOn=1;feath();popD()}else if(S.t==='p'){if(has(COL,tool))comp();draw()}else if(S.t==='g')gfin();else if(S.t==='ml')draw()}
function cancel(){if(!S)return;if(S.t==='p'||S.t==='ml')rest(HS.pop());if(S.t==='sb')L.sh.x.globalCompositeOperation='source-over';S=null;ovD();rd()}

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
 if(S.t==='sh'){const p=pos(e);S.b=p;S.pts.push(p);shapeOv()}else if(S.t==='ey')pick(pos(e));else if(S.t==='g'){S.b=pos(e);gOv()}else if(S.t==='ml'){const p=pos(e);L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(S.o,p.x-S.a.x,p.y-S.a.y);rd()}
 else{const l=e.getCoalescedEvents&&e.getCoalescedEvents();(l&&l.length?l:[e]).forEach(r=>{const p=pos(r),k=1-Math.min(.92,g('sm')*.0092);S.l={x:S.l.x+(p.x-S.l.x)*k,y:S.l.y+(p.y-S.l.y)*k};S.pr=prs(r);seg(S.last,S.l,S.pr);S.last=S.l});rd()}};
cvE.onpointerup=cvE.onpointercancel=e=>{if(!Pt.delete(e.pointerId))return;if(!Pt.size){if(S&&!gest)fin();S=null;pn=gest=0}};

/* pinceles y panel */
const BP={'Suave':{sz:40,hd:25,fl:45,sp:10},'Duro':{sz:24,hd:100,sp:8},'Lápiz':{sz:3,hd:100,sp:5,sm:25},'Aerógrafo':{sz:90,hd:0,fl:12,sp:6},'Marcador':{sz:30,hd:100,op:60,sh:'s'},'Carbón':{sz:34,hd:70,op:90,fl:40,sp:30,sc:60},'Spray':{sz:80,hd:60,fl:25,sp:40,sc:100},'ASCII':{sz:18,hd:100,sp:100,sh:'c'},'Tinta':{sz:14,hd:90,fl:70,sp:6,sm:40},'Brocha seca':{sz:60,hd:30,fl:30,sp:25,sc:40},'Puntillismo':{sz:10,hd:100,sp:60,sc:100},'Bloques':{sz:36,hd:100,op:80,sp:100,sh:'s'},'Letras dispersas':{sz:22,hd:100,sp:70,sc:80,sh:'c'},'Caligráfico':{sz:26,hd:100,sp:4,ag:45,rn:25},'Plumón plano':{sz:40,hd:100,sp:6,sh:'s',rn:35}};
let MB={};try{MB=JSON.parse(localStorage.getItem('as_br')||'{}')}catch(e){}
const svb=()=>{try{localStorage.setItem('as_br',JSON.stringify(MB))}catch(e){}},bpD=()=>$('#bpr').innerHTML=Object.keys(BP).map(k=>`<button data-b="${k}">${k}</button>`).join('')+Object.keys(MB).map(k=>`<button data-b="${k}">${k}<i data-x="${k}">×</i></button>`).join('');
function chw(){$('#chw').hidden=ev('sh')!=='c'}
function pv(){const c=$('#pv'),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);x.fillStyle='#0b0b0d';x.fillRect(0,0,w,h);const sz=Math.min(g('sz'),h*.8),st=Math.max(1,sz*g('sp')/100);for(let t=0;t<w-40;t+=st)dd(x,20+t,h/2+Math.sin(t/w*6.28)*h*.22,sz,g('fl')/100*g('op')/100,ev('col'))}
function setBr(o){o=Object.assign({sz:30,hd:50,op:100,fl:100,sp:12,sm:0,sc:0,ag:0,rn:100,jt:0,sh:'r',ch:'@#%*+=-:. '},o);for(const k in o){const el=$('#e_'+k);if(el){el.value=o[k];const p=$('#o_e_'+k);if(p)p.textContent=o[k]}}chw();pv()}
const fill=()=>{const o=a=>a.map(k=>`<option>${k}</option>`).join(''),m=Object.keys(MY);$$('.ps').forEach(s=>{const v=s.value;s.innerHTML=(m.length?`<optgroup label="Mis estilos">${o(m)}</optgroup>`:'')+`<optgroup label="Biblioteca">${o(Object.keys(PR))}</optgroup>`;if(v)s.value=v})};
function setTool(t){tool=t;$$('#tools button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const p=t==='sb'?'sel br':has('rc el la wa',t)?'sel':has('bs bf bq',t)?'st br':has('br er bl sm dg bu cl rs gd ln tx',t)?'br':t==='bk'?'sel':'';$$('#dk [data-p]').forEach(s=>s.hidden=!p.split(' ').includes(s.dataset.p));cur.style.display='none';if(L)ovD()}
const shut=()=>{E.hidden=true;popD();loopCheck()};
function init(k,d){const z=d?Math.min(1,2400/Math.max(d.w,d.h)):Math.min(3,1280/Math.max(out.width,out.height)),iw=d?d.w:out.width,ih=d?d.h:out.height;W=Math.round(iw*z);H=Math.round(ih*z);
 L={s:d?null:src,k,A:mc(W,H,1),M:mc(W,H,1),sel:mc(W,H,1),sh:mc(W,H,1),B:null,bn:''};const a=L.A.x;a.imageSmoothingQuality='high';if(d){if(d.bg){a.fillStyle=d.bg;a.fillRect(0,0,W,H)}if(d.im)a.drawImage(d.im,0,0,W,H)}else a.drawImage(out,0,0,W,H);L.O=cl(L.A);
 vc.width=ovc.width=W;vc.height=ovc.height=H;cw.style.width=W+'px';cw.style.height=H+'px';tm=mc(W,H);bm=mc(W,H);stk=mc(W,H);tc=mc(W,H);bk=mc(W,H);lt=mc(W,H);lc=1;
 LY=[{n:d?(d.nm||'Fondo'):'Fondo ASCII',A:L.A,M:L.M,B:null,bn:'',mh:0,v:1,o:100,bl:'source-over'}];ai=0;HS=[];RS=[];hasSel=mh=0;org=cOff=null;S=null}
function open(){if(!src||out.hidden||cam)return cam?toast('Toma una foto primero'):home(1);const k=JSON.stringify(state())+tf.r+tf.f;
 if(!L||L.s!==src||L.k!==k){if(!(L&&HS.length&&!confirm('Hay ediciones sin guardar. ¿Empezar de nuevo con el estilo actual?')))init(k)}
 show()}
function show(){$('#home').hidden=true;E.hidden=false;cancelAnimationFrame(raf);raf=0;fill();setTool(tool);fitE();draw();ovD();popD();btns();if(!run){run=1;fr()}}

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
$('#bSv').onclick=()=>{const n=(ev('bn')||'').replace(/[<>"&]/g,'').trim()||'Pincel '+(Object.keys(MB).length+1);MB[n]={sz:g('sz'),hd:g('hd'),op:g('op'),fl:g('fl'),sp:g('sp'),sm:g('sm'),sc:g('sc'),ag:g('ag'),rn:g('rn'),jt:g('jt'),sh:ev('sh'),ch:ev('ch')};svb();$('#e_bn').value='';bpD();toast('Pincel guardado')};
$('#bpr').onclick=e=>{const x=e.target.closest('[data-x]');if(x){delete MB[x.dataset.x];svb();bpD();return}const b=e.target.closest('[data-b]');if(b){setBr(MB[b.dataset.b]||BP[b.dataset.b]);if(!has(RING,tool))setTool('br')}};
document.addEventListener('input',e=>{const i=e.target.id;if(i==='e_fe'){if(!fq){fq=1;requestAnimationFrame(()=>{fq=0;if(L&&hasSel)feath()})}}else if(i==='e_bo')rd();else if(i==='e_sh')chw();if(e.target.closest('#dk [data-p="br"]')||i==='e_col')pv()});
document.addEventListener('change',e=>{const t=e.target;if(t.classList.contains('ps'))$$('.ps').forEach(s=>s.value=t.value);else if(t.id==='e_qm'&&L)ovD()});
const KM={m:'rc',l:'la',w:'wa',b:'br',e:'er',h:'mv',i:'ey',r:'rs',c:'cl',s:'bl',v:'ml',g:'bk',d:'gd',u:'ln',t:'tx'};
addEventListener('keydown',e=>{if(E.hidden||!L||!$('#home').hidden||e.target.closest('input,select,textarea'))return;e.stopImmediatePropagation();const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;
 if(c&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(c&&k==='y'){e.preventDefault();redo()}else if(c&&k==='d'){e.preventDefault();selNo()}else if(c&&k==='i'){e.preventDefault();selInv()}else if(c&&k==='a'){e.preventDefault();selAll()}
 else if(c)return;else if(e.code==='Space'){e.preventDefault();spk=1}else if(k==='['||k===']'){const s=$('#e_sz');s.value=Math.max(1,Math.min(300,(+s.value*(k===']'?1.15:.87))|0||1));$('#o_e_sz').textContent=s.value;pv()}
 else if(k==='delete'||k==='backspace')fillSel($('#bg').value);else if(k==='escape')shut();else if(KM[k])setTool(KM[k])},true);
addEventListener('keyup',e=>{if(!E.hidden&&e.code==='Space'){spk=0;e.stopImmediatePropagation()}},true);
/* ===== capas ===== */
const BL=[['source-over','Normal'],['multiply','Multiplicar'],['screen','Trama'],['overlay','Superponer'],['darken','Oscurecer'],['lighten','Aclarar'],['color-dodge','Sobreexponer color'],['color-burn','Subexponer color'],['hard-light','Luz fuerte'],['soft-light','Luz suave'],['difference','Diferencia'],['exclusion','Exclusión'],['hue','Tono'],['saturation','Saturación'],['color','Color'],['luminosity','Luminosidad']],
lr0=n=>({n,A:mc(W,H,1),M:mc(W,H,1),B:null,bn:'',mh:0,v:1,o:100,bl:'source-over'}),
ld=()=>{const r=LY[ai];L.A=r.A;L.M=r.M;L.B=r.B;L.bn=r.bn;mh=r.mh},
act=i=>{if(i===ai||!LY[i])return;sv();ai=i;const r=LY[i];r.A=cl(r.A);r.M=cl(r.M);ld();draw();btns()};
function lyN(){push();sv();LY.splice(ai+1,0,lr0('Capa '+(++lc)));ai++;ld();draw();btns()}
function lyDup(){push();sv();const o=LY[ai];LY.splice(ai+1,0,{...o,n:o.n+' copia',A:cl(o.A),M:cl(o.M)});ai++;ld();draw();btns()}
function lyDel(){if(LY.length<2)return toast(LG==='en'?'At least one layer must remain':'Debe quedar al menos una capa');push();sv();LY.splice(ai,1);ai=Math.min(ai,LY.length-1);const r=LY[ai];r.A=cl(r.A);r.M=cl(r.M);ld();draw();btns()}
function lyMrg(){if(ai<1)return;push();sv();const a=LY[ai],b=LY[ai-1],n=mc(W,H,1),t=mc(W,H);lp(n.x,b);if(a.v){lp(t.x,a);n.x.globalAlpha=a.o/100;n.x.globalCompositeOperation=a.bl;n.x.drawImage(t,0,0)}LY.splice(ai,1);ai--;LY[ai]={...b,A:n,M:mc(W,H,1),B:null,bn:'',mh:0};ld();draw();btns()}
function lyFlat(){if(LY.length<2)return;push();sv();const n=mc(W,H,1);paint(n.x);LY=[{...lr0('Fondo'),A:n}];ai=0;ld();draw();btns()}
function lyMv(d){const j=ai+d;if(j<0||j>=LY.length)return;push();sv();[LY[ai],LY[j]]=[LY[j],LY[ai]];ai=j;draw();btns()}
$('#ly').innerHTML=`<div class="ph"><b>Capas</b><span class="wc"></span></div><div class="dp"><div class="f"><span>Mezcla</span><select id="lbl">${BL.map(b=>`<option value="${b[0]}">${b[1]}</option>`).join('')}</select></div>${sl('lo','Opacidad',0,100,100)}<div id="ll"></div><div class="lb"><button id="lN" class="p">Nueva</button><button id="lD">Duplicar</button><button id="lX">Eliminar</button><button id="lM">Combinar</button></div></div>`;
function lrD(){if(!L||!LY.length)return;sv();const o=LY[ai];$('#e_lo').value=o.o;$('#o_e_lo').textContent=o.o;$('#lbl').value=o.bl;
 $('#ll').innerHTML=LY.map((r,i)=>[i,r]).reverse().map(([i,r])=>`<div class="lr${i===ai?' on':''}" data-i="${i}"><button data-a="v" class="${r.v?'':'off'}" aria-label="Visible"><svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button><canvas width="38" height="30" data-i="${i}"></canvas><span>${r.n.replace(/[<>&]/g,'')}</span></div>`).join('');
 $$('#ll canvas').forEach(c=>{const r=LY[c.dataset.i],k=Math.min(38/W,30/H);c.getContext('2d').drawImage(r.A,0,0,W*k,H*k)})}
$('#ly').addEventListener('click',e=>{const t=e.target,r=t.closest('.lr');if(r){const i=+r.dataset.i;if(t.closest('[data-a=v]')){sv();LY[i].v=!LY[i].v;draw();lrD()}else act(i)}else if(t.closest('#lN'))lyN();else if(t.closest('#lD'))lyDup();else if(t.closest('#lX'))lyDel();else if(t.closest('#lM'))lyMrg()});
$('#ly').addEventListener('dblclick',e=>{const r=e.target.closest('.lr');if(r&&!e.target.closest('button')){const i=+r.dataset.i,n=prompt(LG==='en'?'Layer name':'Nombre de la capa',LY[i].n);if(n){LY[i].n=n.slice(0,30);lrD()}}});
$('#ly').addEventListener('input',e=>{if(e.target.id==='e_lo'){sv();LY[ai].o=+e.target.value;$('#o_e_lo').textContent=e.target.value;rd()}else if(e.target.id==='lbl'){sv();LY[ai].bl=e.target.value;rd()}});

/* ===== herramientas nuevas ===== */
function bucket(p){const x0=p.x|0,y0=p.y|0;if(x0<0||y0<0||x0>=W||y0>=H)return;push();bake();const d=L.A.x.getImageData(0,0,W,H).data,s=(y0*W+x0)*4,tol=g('tol')*2.55,seen=new Uint8Array(W*H),o=new Uint8ClampedArray(W*H*4),col=ev('col'),R=parseInt(col.slice(1,3),16),G=parseInt(col.slice(3,5),16),B=parseInt(col.slice(5,7),16),q=[x0+y0*W];seen[q[0]]=1;
 while(q.length){const i=q.pop(),x=i%W,y=i/W|0,j=i*4;if(Math.max(Math.abs(d[j]-d[s]),Math.abs(d[j+1]-d[s+1]),Math.abs(d[j+2]-d[s+2]),Math.abs(d[j+3]-d[s+3]))>tol)continue;o[j]=R;o[j+1]=G;o[j+2]=B;o[j+3]=255;
  if(x>0&&!seen[i-1]){seen[i-1]=1;q.push(i-1)}if(x<W-1&&!seen[i+1]){seen[i+1]=1;q.push(i+1)}if(y>0&&!seen[i-W]){seen[i-W]=1;q.push(i-W)}if(y<H-1&&!seen[i+W]){seen[i+W]=1;q.push(i+W)}}
 const t=mc(W,H);t.x.putImageData(new ImageData(o,W,H),0,0);if(hasSel){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0)}L.A.x.globalAlpha=g('op')/100;L.A.x.drawImage(t,0,0);L.A.x.globalAlpha=1;draw()}
function txt(p){const s=prompt(LG==='en'?'Text':'Texto');if(!s)return;push();bake();const c=L.A.x;c.save();c.globalAlpha=g('op')/100;c.fillStyle=ev('col');c.font=`600 ${Math.max(8,g('sz'))}px Inter,system-ui,sans-serif`;c.textBaseline='middle';c.fillText(s,p.x,p.y);c.restore();draw()}
function gOv(){ovD();ox.save();ox.strokeStyle='#fff';ox.lineWidth=1.6/V.k;ox.setLineDash([6/V.k,5/V.k]);ox.beginPath();ox.moveTo(S.a.x,S.a.y);ox.lineTo(S.b.x,S.b.y);ox.stroke();ox.restore()}
function gfin(){const{a,b}=S;if(Math.hypot(b.x-a.x,b.y-a.y)<2){ovD();return}push();bake();const t=mc(W,H),c=t.x,col=ev('col');
 if(tool==='gd'){const q=c.createLinearGradient(a.x,a.y,b.x,b.y);q.addColorStop(0,col);q.addColorStop(1,col+'00');c.fillStyle=q;c.fillRect(0,0,W,H)}
 else{c.strokeStyle=col;c.lineWidth=Math.max(1,g('sz'));c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
 if(hasSel){c.globalCompositeOperation='destination-in';c.drawImage(L.sel,0,0)}L.A.x.globalAlpha=g('op')/100;L.A.x.drawImage(t,0,0);L.A.x.globalAlpha=1;ovD();draw()}

/* ===== idioma ES / EN ===== */
const EN={};('Archivo=File|Edición=Edit|Capa=Layer|Selección=Selection|Vista=View|Ventana=Window|Preferencias=Preferences|Modo=Mode|Nuevo…=New…|Nuevo documento…=New document…|Abrir imagen…=Open image…|Guardar PNG=Save PNG|Guardar JPG=Save JPG|Estudio ASCII=ASCII studio|En vivo (cámara)=Live (camera)|Salir del editor=Exit editor|Deshacer=Undo|Rehacer=Redo|Aplicar ajustes=Apply adjustments|Nueva capa=New layer|Duplicar capa=Duplicate layer|Eliminar capa=Delete layer|Combinar hacia abajo=Merge down|Aplanar imagen=Flatten image|Subir capa=Move layer up|Bajar capa=Move layer down|Todo=All|Deseleccionar=Deselect|Invertir=Invert|Acercar=Zoom in|Alejar=Zoom out|Ajustar a pantalla=Fit to screen|Ajustar a la pantalla=Fit to screen|Propiedades=Properties|Capas=Layers|Herramientas anchas=Wide toolbar|Restablecer espacio de trabajo=Reset workspace|← Salir=← Exit|Imagen=Image|En vivo=Live|Abrir=Open|Ajustes=Adjustments|Estilos=Styles|Efecto=Effect|Exportar=Export|Biblioteca=Library|Mis estilos=My styles|Guardar=Save|Sorpréndeme=Surprise me|Restablecer=Reset|Estilo base=Base style|Letras=Letters|Frase=Phrase|Densidad=Density|Acabado=Finish|Animación=Animation|Reproducir en vivo=Play live|Paletas=Palettes|Tinta=Ink|Fondo=Background|Invertir luces y sombras=Invert lights and shadows|Descargar=Download|GIF animado=Animated GIF|Texto .txt=Text .txt|Copiar texto=Copy text|Girar cámara=Flip camera|Cerrar=Close|Suelta una imagen aquí=Drop an image here|PNG, JPG, WebP o GIF. También puedes pegarla con Ctrl+V.=PNG, JPG, WebP or GIF. You can also paste it with Ctrl+V.|Elegir imagen=Choose image|Usar cámara=Use camera|Ejemplo=Example|Antes=Before|Después=After|Antes / después=Before / after|Animar=Animate|ASCII clásico=Classic ASCII|Lluvia Matrix=Matrix rain|Medios tonos=Halftone|Puntos=Dots|Bloques pixelados=Pixel blocks|Hexágonos=Hexagons|Rombos=Diamonds|Punto de cruz=Cross stitch|Póster=Poster|Líneas de grosor=Thickness lines|Líneas de onda=Wave lines|Rayado cruzado=Cross-hatch|Contorno de bordes=Edge outline|Umbral=Threshold|Original=Original|Un color=Single color|Duotono=Duotone|Ámbar retro=Retro amber|Neón=Neon|Térmico=Thermal|Arcoíris=Rainbow|Océano=Ocean|Fuego=Fire|Mano · H=Hand · H|Rectángulo · M=Rectangle · M|Elipse=Ellipse|Lazo · L=Lasso · L|Selección con pincel=Brush selection|Varita mágica · W=Magic wand · W|Pincel · B=Brush · B|Borrador · E=Eraser · E|Suavizar · S=Smooth · S|Difuminar=Blur|Aclarar=Lighten|Oscurecer=Darken|Clonar · C=Clone · C|Restaurar original · R=Restore original · R|Cuentagotas · I=Eyedropper · I|Pincel de estilo=Style brush|Fundir estilos=Blend styles|Quitar estilo=Remove style|Mover capa · V=Move layer · V|Bote de pintura · G=Paint bucket · G|Degradado · D=Gradient · D|Línea · U=Line · U|Texto · T=Text · T|Herramienta=Tool|Nueva=New|Sumar=Add|Restar=Subtract|Tolerancia de varita=Wand tolerance|Resaltar selección=Highlight selection|Opciones…=Options…|Estilo de la zona=Area style|Mezcla global=Global blend|Aplicar a selección=Apply to selection|Fusionar=Merge|Tamaño=Size|Dureza=Hardness|Opacidad / fuerza=Opacity / strength|Flujo=Flow|Espaciado %=Spacing %|Estabilizador=Stabilizer|Dispersión=Scatter|Ángulo=Angle|Redondez=Roundness|Variación de tamaño=Size jitter|Forma=Shape|Redonda=Round|Cuadrada=Square|Letras ASCII=ASCII letters|Sensible a la presión del lápiz=Pen pressure|Clonar: fijar origen=Clone: set source|Suavizado y retoque=Smoothing & retouch|Suavizar imagen=Smooth image|Nitidez=Sharpness|Brillo=Brightness|Contraste=Contrast|Saturación=Saturation|Aplicar=Apply|Restablecer imagen=Reset image|Aplicar estilo=Apply style|Modo pincel=Brush mode|Fundir bordes=Blend edges|Borrar=Delete|Bordes suaves=Soft edges|Suave=Soft|Duro=Hard|Lápiz=Pencil|Aerógrafo=Airbrush|Marcador=Marker|Carbón=Charcoal|Brocha seca=Dry brush|Puntillismo=Stippling|Bloques=Blocks|Letras dispersas=Scattered letters|Caligráfico=Calligraphy|Plumón plano=Flat marker|Mezcla=Blend|Opacidad=Opacity|Multiplicar=Multiply|Trama=Screen|Superponer=Overlay|Sobreexponer color=Color dodge|Subexponer color=Color burn|Luz fuerte=Hard light|Luz suave=Soft light|Diferencia=Difference|Exclusión=Exclusion|Tono=Hue|Luminosidad=Luminosity|Duplicar=Duplicate|Eliminar=Delete|Combinar=Merge|Inicio=Home|Nuevo documento=New document|Detalles=Details|Nombre=Name|Ancho=Width|Alto=Height|Blanco=White|Negro=Black|Transparente=Transparent|Color…=Color…|Crear=Create|Imagen ASCII actual=Current ASCII image|Pantalla=Screen|Cuadrado=Square|Vertical=Portrait|Cartel=Poster|Icono=Icon|Crea un lienzo nuevo o abre una imagen para editarla por capas.=Create a new canvas or open an image to edit it in layers.|Cambiar de lado=Swap side|Flotante / acoplada=Floating / docked|Plegar=Collapse|Ocultar=Hide|Arrastra para mover=Drag to move|Ancho de la barra=Toolbar width|Nombre de tu estilo=Name your style|Nombre de tu pincel=Name your brush|Primero haz una selección=Make a selection first|Pincel guardado=Brush saved|Estilo aplicado · suaviza el borde con «Fundir estilos»=Style applied · soften the edge with “Blend styles”').split('|').forEach(p=>{const i=p.indexOf('=');EN[p.slice(0,i)]=p.slice(i+1)});
const TA=['title','placeholder','aria-label'];
function t1(n){if(n.nodeType===3){if(n._o===undefined||(n.nodeValue!==n._o&&n.nodeValue!==n._t))n._o=n.nodeValue;const t=n._o.trim(),e=LG==='en'&&EN[t];n._t=e?n._o.replace(t,e):n._o;if(n.nodeValue!==n._t)n.nodeValue=n._t}
 else if(n.getAttribute)TA.forEach(a=>{const v=n.getAttribute(a);if(v==null)return;const k='_'+a;if(!n[k]||(v!==n[k][0]&&v!==n[k][1]))n[k]=[v,v];const e=LG==='en'&&EN[n[k][0].trim()];n[k][1]=e||n[k][0];if(v!==n[k][1])n.setAttribute(a,n[k][1])})}
function tl(r){t1(r);const w=document.createTreeWalker(r,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())t1(n)}
new MutationObserver(ms=>{if(LG!=='en')return;ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1?tl(n):n.nodeType===3&&t1(n)))}).observe(document.body,{childList:true,subtree:true});
function setLg(l){LG=l;try{localStorage.setItem('as_lg',l)}catch(e){}document.documentElement.lang=l;tl(document.body)}

/* ===== espacio de trabajo: ventanas acoplables ===== */
const EM=$('.em'),SL=$('#sl'),SR=$('#sr'),SN=$('#snp'),PN={dk:$('#dk'),ly:$('#ly')},mob=()=>innerWidth<=820,clW=w=>Math.max(220,Math.min(520,innerWidth*.45,w||300)),WS0=()=>({dk:{s:'r'},ly:{s:'r'},lw:300,rw:300,tw:0}),px=['left','top','width','height'];
let WS=WS0(),mb0=mob(),dgp=null,rzd=null;try{const o=JSON.parse(localStorage.getItem('as_ws')||'null');if(o)WS=Object.assign(WS,o)}catch(e){}
const wsS=()=>{try{localStorage.setItem('as_ws',JSON.stringify(WS))}catch(e){}};
function wsA(){EM.style.setProperty('--lw',clW(WS.lw)+'px');EM.style.setProperty('--rw',clW(WS.rw)+'px');EM.classList.toggle('tw',!!WS.tw);
 for(const k in PN){const p=PN[k],o=WS[k],f=o.s==='f'&&!mob();p.hidden=!!o.hid;p.classList.toggle('min',!!o.min);p.classList.toggle('fl',f);
  if(f){E.appendChild(p);Object.assign(p.style,{left:Math.max(0,Math.min(o.x,innerWidth-120))+'px',top:Math.max(0,Math.min(o.y,innerHeight-80))+'px',width:o.w+'px',height:o.h+'px'})}
  else{px.forEach(q=>p.style[q]='');(o.s==='l'&&!mob()?SL:SR).appendChild(p)}}}
const wsR=()=>{WS=WS0();wsA();wsS()},pt=k=>{WS[k].hid=!WS[k].hid;wsA();wsS()};
function wsC(k,hd){hd.classList.add('ph');let w=hd.querySelector('.wc');if(!w){w=document.createElement('span');w.className='wc';hd.appendChild(w)}
 w.innerHTML='<button data-w="s" title="Cambiar de lado">⇄</button><button data-w="f" title="Flotante / acoplada">⧉</button><button data-w="m" title="Plegar">▾</button><button data-w="x" title="Ocultar">✕</button>';
 w.onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const p=PN[k],o=WS[k],r=p.getBoundingClientRect(),a=b.dataset.w;
  if(a==='s')o.s=o.s==='l'?'r':o.s==='r'?'l':'r';
  else if(a==='f'){if(o.s==='f')o.s=o.ls||'r';else{o.ls=o.s;o.s='f';o.x=Math.max(60,r.left-30);o.y=Math.max(70,r.top+20);o.w=Math.max(240,r.width);o.h=Math.min(r.height,innerHeight-120)}}
  else if(a==='m')o.min=!o.min;else o.hid=1;wsA();wsS()};
 hd.addEventListener('pointerdown',e=>{if(e.target.closest('button,select,input')||mob()||e.button)return;const r=PN[k].getBoundingClientRect();dgp={k,dx:e.clientX-r.left,dy:e.clientY-r.top,sx:e.clientX,sy:e.clientY,m:0,sd:null};hd.setPointerCapture(e.pointerId);e.preventDefault()});
 hd.addEventListener('pointermove',e=>{const d=dgp;if(!d||d.k!==k)return;const p=PN[k],o=WS[k];
  if(!d.m){if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<5)return;d.m=1;if(o.s!=='f'){const r=p.getBoundingClientRect();o.ls=o.s;o.s='f';o.w=Math.max(240,r.width);o.h=Math.min(r.height,innerHeight*.7);E.appendChild(p);p.classList.add('fl');Object.assign(p.style,{width:o.w+'px',height:o.h+'px'})}}
  o.x=Math.max(0,Math.min(innerWidth-120,e.clientX-d.dx));o.y=Math.max(0,Math.min(innerHeight-50,e.clientY-d.dy));p.style.left=o.x+'px';p.style.top=o.y+'px';
  const r=EM.getBoundingClientRect(),s=e.clientX<r.left+110?'l':e.clientX>r.right-110?'r':null;d.sd=s;
  if(s){const w=clW(WS[s+'w']);Object.assign(SN.style,{left:(s==='l'?r.left:r.right-w)+'px',top:r.top+'px',width:w+'px',height:r.height+'px',transformOrigin:s==='l'?'left':'right'})}SN.classList.toggle('on',!!s)});
 const up=e=>{const d=dgp;if(!d||d.k!==k)return;dgp=null;SN.classList.remove('on');if(!d.m)return;const p=PN[k],o=WS[k];
  if(d.sd){o.s=d.sd;const c=d.sd==='l'?SL:SR;px.forEach(q=>p.style[q]='');p.classList.remove('fl');const kids=[...c.children].filter(x=>x!==p&&!x.hidden),nx=kids.find(x=>{const r=x.getBoundingClientRect();return r.top+r.height/2>e.clientY});c.insertBefore(p,nx||null);p.classList.add('dockin');setTimeout(()=>p.classList.remove('dockin'),320)}
  wsS()};hd.addEventListener('pointerup',up);hd.addEventListener('pointercancel',up)}
[SL,SR].forEach(c=>{const s=c===SL?'l':'r';
 c.addEventListener('pointerdown',e=>{if(e.target!==c||mob()||e.button)return;rzd={s,x:e.clientX,w:clW(WS[s+'w'])};c.setPointerCapture(e.pointerId);e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!rzd||rzd.s!==s)return;const w=clW(rzd.w+(s==='l'?1:-1)*(e.clientX-rzd.x));WS[s+'w']=w;EM.style.setProperty('--'+s+'w',w+'px')});
 const u=()=>{if(rzd&&rzd.s===s){rzd=null;wsS()}};c.addEventListener('pointerup',u);c.addEventListener('pointercancel',u)});
document.addEventListener('pointerup',()=>{let c=0;for(const k in PN){const o=WS[k];if(o.s==='f'&&!o.min&&!PN[k].hidden){const r=PN[k].getBoundingClientRect();if(Math.abs(r.width-o.w)>1||Math.abs(r.height-o.h)>1){o.w=r.width;o.h=r.height;c=1}}}c&&wsS()});
$('#tools').insertAdjacentHTML('afterbegin','<button data-x="tw" title="Ancho de la barra">⇔</button><hr>');
$('#tools').addEventListener('click',e=>{if(e.target.closest('[data-x=tw]')){WS.tw=!WS.tw;wsA();wsS()}});

/* ===== menú superior ===== */
let DD=null,DB=null;const cDD=()=>{if(DD){DD.remove();DB&&DB.classList.remove('on');DD=DB=null}},goM=m=>{shut();$('#seg [data-m='+m+']').click()},
sj=()=>{const f=mc(W,H);f.x.fillStyle='#fff';f.x.fillRect(0,0,W,H);paint(f.x);f.toBlob(b=>dl(b,'ascii-studio-editado.jpg'),'image/jpeg',.92)},
LGM=['Preferencias',[['Español','',()=>setLg('es')],['English','',()=>setLg('en')]]],
MF=()=>[['Archivo',[['Nuevo…','',()=>home(1)],['Abrir imagen…','',()=>$('#fe').click()],'-',['Guardar PNG','',()=>$('#eSave').click()],['Guardar JPG','',sj],'-',['Estudio ASCII','',()=>goM('img')],['En vivo (cámara)','',()=>goM('cam')],['Salir del editor','Esc',shut]]],
 ['Edición',[['Deshacer','Ctrl+Z',undo],['Rehacer','Ctrl+Y',redo],'-',['Aplicar ajustes','',adj]]],
 ['Capa',[['Nueva capa','',lyN],['Duplicar capa','',lyDup],['Eliminar capa','',lyDel],'-',['Combinar hacia abajo','',lyMrg],['Aplanar imagen','',lyFlat],'-',['Subir capa','',()=>lyMv(1)],['Bajar capa','',()=>lyMv(-1)]]],
 ['Selección',[['Todo','Ctrl+A',selAll],['Deseleccionar','Ctrl+D',selNo],['Invertir','Ctrl+I',selInv]]],
 ['Vista',[['Acercar','',()=>{V.f=0;zoomE(V.k*1.3)}],['Alejar','',()=>{V.f=0;zoomE(V.k/1.3)}],['Ajustar a pantalla','',fitE],['100%','',()=>{V.f=0;zoomE(1)}]]],
 ['Ventana',[['Propiedades','',()=>pt('dk')],['Capas','',()=>pt('ly')],'-',['Herramientas anchas','',()=>{WS.tw=!WS.tw;wsA();wsS()}],['Restablecer espacio de trabajo','',wsR]]],LGM],
MM=()=>[['Archivo',[['Nuevo documento…','',()=>home(1)],['Abrir imagen…','',()=>$('#bUp').click()],['Guardar PNG','',()=>$('#bExp').click()]]],['Modo',[['Editor','',()=>$('#bEd').click()],['Imagen','',()=>$('#seg [data-m=img]').click()],['En vivo','',()=>$('#seg [data-m=cam]').click()]]],LGM];
function mkMenu(h,M){h.innerHTML=M.map((g,i)=>`<button data-g="${i}">${g[0]}</button>`).join('');
 const op=b=>{cDD();const g=M[b.dataset.g],r=b.getBoundingClientRect(),d=document.createElement('div');d.className='dd';d.style.left=Math.max(4,Math.min(r.left,innerWidth-250))+'px';d.style.top=r.bottom+'px';
  d.innerHTML=g[1].map((it,j)=>it==='-'?'<hr>':`<button data-j="${j}"><span>${it[0]}</span><i>${it[1]}</i></button>`).join('');
  d.onclick=e=>{const k=e.target.closest('[data-j]');if(k){cDD();try{g[1][k.dataset.j][2]()}catch(x){console.error(x)}}};document.body.appendChild(d);b.classList.add('on');DD=d;DB=b};
 h.onclick=e=>{const b=e.target.closest('[data-g]');if(b)DB===b?cDD():op(b)};h.onpointerover=e=>{const b=e.target.closest('[data-g]');if(b&&DD&&DB!==b)op(b)}}
document.addEventListener('pointerdown',e=>{if(DD&&!e.target.closest('.dd,.mb'))cDD()});

/* ===== inicio: nuevo lienzo ===== */
const PS=[['Pantalla',1920,1080],['HD',1280,720],['Cuadrado',1080,1080],['Vertical',1080,1350],['Cartel',1200,1800],['Icono',512,512],['Pixel art',256,256]];
$('#home').innerHTML=`<div class="hl"><h2>Inicio</h2><p>Crea un lienzo nuevo o abre una imagen para editarla por capas.</p><h3>Nuevo documento</h3><div class="pg" id="hp">${PS.map((p,i)=>{const k=44/Math.max(p[1],p[2]);return`<button data-i="${i}"${i?'':' class="on"'}><i style="width:${p[1]*k|0}px;height:${p[2]*k|0}px"></i><b>${p[0]}</b><span>${p[1]} × ${p[2]}</span></button>`}).join('')}</div><h3>Abrir</h3><div class="row"><button id="hOp" class="p">Abrir imagen…</button><button id="hAs">Imagen ASCII actual</button><button id="hCl" class="t">Cerrar</button></div></div><div class="hr"><h3>Detalles</h3><div class="f"><span>Nombre</span><input type="text" id="hn" value="Sin título 1" maxlength="30"></div><div class="f"><span>Ancho</span><input type="number" id="hw" value="1920" min="16" max="8000"></div><div class="f"><span>Alto</span><input type="number" id="hh" value="1080" min="16" max="8000"></div><div class="f"><span>Fondo</span><select id="hb"><option value="#ffffff">Blanco</option><option value="#000000">Negro</option><option value="">Transparente</option><option value="c">Color…</option></select></div><div class="f"><span>Color</span><input type="color" id="hc" value="#202428"></div><div class="row"><button id="hMk" class="p">Crear</button></div></div>`;
function home(v){E.hidden=false;$('#home').hidden=!v}
function openDoc(d){if(L&&HS.length&&!confirm(LG==='en'?'Unsaved edits will be lost. Continue?':'Hay ediciones sin guardar. ¿Continuar?'))return;init('d'+Date.now(),d);show()}
$('#hp').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$$('#hp button').forEach(x=>x.classList.toggle('on',x===b));const p=PS[b.dataset.i];$('#hw').value=p[1];$('#hh').value=p[2]};
$('#hMk').onclick=()=>{const w=Math.max(16,Math.min(8000,+$('#hw').value||1920)),h=Math.max(16,Math.min(8000,+$('#hh').value||1080)),b=$('#hb').value;openDoc({w,h,bg:b==='c'?$('#hc').value:b,nm:$('#hn').value.slice(0,30)||'Fondo'})};
$('#hOp').onclick=()=>$('#fe').click();$('#hAs').onclick=()=>{if(src&&!out.hidden&&!cam)open();else toast(LG==='en'?'Open an image in the ASCII studio first':'Abre primero una imagen en el estudio ASCII')};$('#hCl').onclick=()=>{$('#home').hidden=true;if(!L)shut()};
$('#fe').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f||!f.type.startsWith('image/'))return;const im=new Image();im.onload=()=>openDoc({w:im.naturalWidth,h:im.naturalHeight,im,nm:f.name.replace(/\.[^.]+$/,'').slice(0,30)});im.src=URL.createObjectURL(f)};
mkMenu($('#mb'),MF());mkMenu($('#mb2'),MM());wsC('dk',$('#dt'));wsC('ly',$('#ly .ph'));$('#dMin').remove();wsA();
addEventListener('resize',()=>{if(mob()!==mb0){mb0=mob();wsA()}});if(LG==='en')tl(document.body);
setBr(BP['Suave']);bpD();setTool('rc');
})();

document.fonts&&document.fonts.ready.then(()=>render());
