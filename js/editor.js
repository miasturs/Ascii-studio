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
<div data-p="tx" hidden><h3>Texto</h3>
<label class="text-label" for="e_txt">Contenido</label><textarea id="e_txt" rows="4" placeholder="Escribe aquí tu texto…">Texto nuevo</textarea>
<div class="f"><span>Tipografía</span><select id="e_font"><option value="Arial">Arial</option><option value="Inter">Inter</option><option value="Roboto">Roboto</option><option value="Georgia">Georgia</option><option value="Times New Roman">Times New Roman</option><option value="Verdana">Verdana</option><option value="Trebuchet MS">Trebuchet MS</option><option value="Impact">Impact</option><option value="IBM Plex Mono">IBM Plex Mono</option><option value="Courier New">Courier New</option></select></div>
<div class="f"><span>Tamaño (px)</span><input type="number" id="e_tsize" min="6" max="1200" value="72"></div>
<div class="text-style-row"><label><input type="checkbox" id="e_tbold" checked> Negrita</label><label><input type="checkbox" id="e_titalic"> Cursiva</label><label><input type="checkbox" id="e_tunderline"> Subrayado</label></div>
<div class="f"><span>Color</span><input type="color" id="e_tcolor" value="#ffffff"></div>
<div class="f"><span>Alineación</span><select id="e_talign"><option value="left">Izquierda</option><option value="center">Centro</option><option value="right">Derecha</option></select></div>
<label class="r"><span>Separación de letras</span><output id="o_e_track">0</output><input type="range" id="e_track" min="-4" max="40" step="0.5" value="0"></label>
<div class="row text-actions"><button id="e_placeText" class="p">Colocar en el lienzo</button><button id="e_updateText">Actualizar</button></div>
<div class="row text-actions"><button id="e_textMesh">Convertir en imagen + malla</button><button id="e_textCancel" class="t">Cancelar texto</button></div>
<p class="hint">Haz clic en el lienzo para insertar el texto. Después podrás moverlo y girarlo con los controles; usa «Convertir en imagen + malla» para deformarlo con la malla.</p></div>
<div data-p="st"><h3>Estilo de la zona</h3><select class="ps"></select>${sl('bo','Mezcla global',0,100,100)}<div class="row"><button id="stA" class="p">Aplicar a selección</button><button id="stB">Fusionar</button></div><p class="hint">«Pincel de estilo» pinta la zona, «Fundir estilos» suaviza el borde entre ambos estilos y «Quitar estilo» la borra.</p></div>
<div data-p="br"><h3>Pincel</h3><canvas id="pv" width="520" height="110"></canvas><div class="row" id="bpr"></div>${sl('sz','Tamaño',1,300,30)}${sl('hd','Dureza',0,100,50)}${sl('op','Opacidad / fuerza',1,100,100)}${sl('fl','Flujo',1,100,100)}${sl('sp','Espaciado %',1,200,12)}${sl('sm','Estabilizador',0,100,0)}${sl('sc','Dispersión',0,100,0)}${sl('ag','Ángulo',0,360,0)}${sl('rn','Redondez',10,100,100)}${sl('jt','Variación de tamaño',0,100,0)}
<div class="f"><span>Forma</span><select id="e_sh"><option value="r">Redonda</option><option value="s">Cuadrada</option><option value="d">Diamante</option><option value="t">Triángulo</option><option value="x">Equis</option><option value="c">Letras ASCII</option></select></div><div class="f" id="chw" hidden><span>Letras</span><input type="text" id="e_ch" value="@#%*+=-:. " maxlength="24"></div>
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
function dd(c,x,y,s,a,col){c.globalAlpha=a;const h=ev('sh');if(h==='c'){const t=ev('ch')||'@';c.fillStyle=col;c.font=`${s}px "IBM Plex Mono",monospace`;c.textAlign='center';c.textBaseline='middle';c.fillText(t[Math.random()*t.length|0],x,y)}else{c.save();c.translate(x,y);c.rotate(g('ag')*Math.PI/180);c.scale(1,g('rn')/100);if(h==='s'){c.fillStyle=col;c.fillRect(-s/2,-s/2,s,s)}
else if(h==='d'||h==='t'){c.fillStyle=col;c.beginPath();if(h==='d'){c.moveTo(0,-s/2);c.lineTo(s/2,0);c.lineTo(0,s/2);c.lineTo(-s/2,0)}else{c.moveTo(0,-s/2);c.lineTo(s/2,s/2);c.lineTo(-s/2,s/2)}c.closePath();c.fill()}
else if(h==='x'){c.strokeStyle=col;c.lineWidth=Math.max(1,s*.16);c.lineCap='round';c.beginPath();c.moveTo(-s/2,-s/2);c.lineTo(s/2,s/2);c.moveTo(s/2,-s/2);c.lineTo(-s/2,s/2);c.stroke()}
else{const d=dab(s,g('hd'),col);c.drawImage(d,-d.width/2,-d.height/2)}c.restore()}c.globalAlpha=1}
function dabPx(t,x,y,sz){const T=t==='bf'?L.M:L.A,r=sz/2,x0=Math.max(0,Math.floor(x-r)),y0=Math.max(0,Math.floor(y-r)),w=Math.min(W,Math.ceil(x+r))-x0,h=Math.min(H,Math.ceil(y+r))-y0;if(w<2||h<2)return;
 const id=T.x.getImageData(x0,y0,w,h),d=id.data,sd=hasSel&&t!=='bf'?L.sel.x.getImageData(x0,y0,w,h).data:0,s=g('op')*g('fl')/1e4,hd=g('hd')/100;let m;
 const al=LY[ai]&&LY[ai].al,A0=al?new Uint8Array(w*h):null;if(A0)for(let i=0;i<w*h;i++)A0[i]=d[i*4+3];
 if(t==='bl'||t==='bf')m=blurID(id,Math.max(1,Math.round(sz/16)),2);else if(t==='sm')m=SM&&SM.length===d.length?SM:new Uint8ClampedArray(d);else if(t==='cl')m=T.x.getImageData(x0+Math.round(cOff.x),y0+Math.round(cOff.y),w,h).data;
 for(let i=0;i<w*h;i++){const q=Math.hypot(i%w+x0+.5-x,(i/w|0)+y0+.5-y)/r;if(q>=1)continue;const f=(q<hd?1:(1-q)/(1-hd+1e-6))*s*(sd?sd[i*4+3]/255:1);if(f<=0)continue;
  for(let c=0;c<4;c++){const j=i*4+c,a=d[j];if(t==='dg'||t==='bu'){if(c<3)d[j]=t==='dg'?a+(255-a)*f*.5:a*(1-f*.5)}else d[j]=a+(m[j]-a)*f}
  if(A0)d[i*4+3]=A0[i]}
 if(t==='sm')SM=new Uint8ClampedArray(d);T.x.putImageData(id,x0,y0)}

/* composición */
const sv=()=>{const r=LY[ai];if(r){r.A=L.A;r.M=L.M;r.B=L.B;r.bn=L.bn;r.mh=mh}return r};
const lp=(x,r,below)=>{x.drawImage(r.A,0,0);if(r.mh&&r.B){const b=bm.x;b.globalCompositeOperation='source-over';b.clearRect(0,0,W,H);b.drawImage(r.B,0,0);b.globalCompositeOperation='destination-in';b.drawImage(r.M,0,0);b.globalCompositeOperation='source-over';x.globalAlpha=g('bo')/100;x.drawImage(bm,0,0);x.globalAlpha=1}
 if(r.cl&&below){x.globalCompositeOperation='destination-in';x.drawImage(below.A,0,0);x.globalCompositeOperation='source-over'}};
const paint=x=>{sv();LY.forEach((r,ri)=>{if(!r.v)return;const fp=FT&&ri===ai,below=ri?LY[ri-1]:null,clip=!!(r.cl&&below);if(!fp&&!clip&&r.o>=100&&r.bl==='source-over'&&!(r.mh&&r.B)){x.drawImage(r.A,0,0);return}const t=lt.x;t.globalCompositeOperation='source-over';t.globalAlpha=1;t.clearRect(0,0,W,H);lp(t,r,below);if(fp)ftDraw(t,FT);x.globalAlpha=r.o/100;x.globalCompositeOperation=r.bl;x.drawImage(lt,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'})};
const draw=()=>{vx.clearRect(0,0,W,H);paint(vx)},rd=()=>{dirty=1;markDocDirty()},popD=()=>$('#pop').hidden=!(hasSel&&popOn&&!E.hidden);
function ovD(){ox.clearRect(0,0,W,H);ftO();if(FT||!hasSel||!$('#e_qm').checked||tool==='bf')return;const t=tm.x;t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(S&&S.t==='sb'?L.sh:L.sel,0,0);t.globalCompositeOperation='source-in';t.fillStyle='#ff3b81';t.fillRect(0,0,W,H);ox.globalAlpha=.34;ox.drawImage(tm,0,0);ox.globalAlpha=1}
function comp(){const T=has(MTL,tool)?L.M:L.A,t=tc.x,x=T.x;x.globalCompositeOperation='source-over';x.clearRect(0,0,W,H);x.drawImage(S.b,0,0);t.globalCompositeOperation='source-over';t.clearRect(0,0,W,H);t.drawImage(stk,0,0);
 if(tool==='rs'){t.globalCompositeOperation='source-in';t.drawImage(L.O,0,0)}if(hasSel){t.globalCompositeOperation='destination-in';t.drawImage(L.sel,0,0)}
 if(LY[ai].al&&S.b){t.globalCompositeOperation='destination-in';t.drawImage(S.b,0,0)}
 t.globalCompositeOperation='source-over';
 x.globalAlpha=g('op')/100;x.globalCompositeOperation=(tool==='bq'||tool==='er')?'destination-out':'source-over';x.drawImage(tc,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over'}
const fr=()=>{if(E.hidden){run=0;return}if(dirty){dirty=0;if(S&&S.t==='p'&&has(COL,tool))comp();if(S&&S.t==='sb')ovD();draw()}requestAnimationFrame(fr)};

/* historial */
const snap=()=>{if(FT)ftEnd(1);sv();return{A:cl(L.A),M:mh?cl(L.M):null,B:L.B,bn:L.bn,mh,LY:LY.map(r=>({...r})),ai}},rest=s=>{LY=s.LY.map(r=>({...r}));ai=s.ai;L.A=s.A;L.B=s.B;L.bn=s.bn;mh=s.mh;L.M=s.M||LY[ai].M;if(!s.M)L.M.x.clearRect(0,0,W,H)},btns=()=>{$('#eUn').disabled=!HS.length;$('#eRe').disabled=!RS.length;lrD()};
const push=()=>{HS.push(snap());if(HS.length>8)HS.shift();RS=[];markDocDirty();btns()};
const undo=()=>{if(FT)return ftEnd(0);if(!HS.length)return;RS.push(snap());rest(HS.pop());draw();btns()},redo=()=>{if(FT)return ftEnd(0);if(!RS.length)return;HS.push(snap());rest(RS.pop());draw();btns()};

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
function bake(){if(!mh)return;const f=mc(W,H);lp(f.x,sv(),LY[ai-1]);L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(f,0,0);L.M.x.clearRect(0,0,W,H);mh=0}
function ensure(n){const p=MY[n]||PR[n];if(!p)return 0;if(!L.s){toast(LG==='en'?'Style brushes need an image from the ASCII studio':'Los estilos necesitan una imagen del estudio ASCII');return 0}if(L.bn===n&&L.B)return 1;bake();L.B=rstyle(p);L.bn=n;return 1}
function applySel(n){if(!hasSel)return toast('Primero haz una selección');push();if(!ensure(n)){HS.pop();return}L.M.x.drawImage(L.sel,0,0);mh=1;draw();btns();toast('Estilo aplicado · suaviza el borde con «Fundir estilos»')}
function fillSel(c){if(!hasSel)return;push();bake();const t=mc(W,H);t.x.fillStyle=c;t.x.fillRect(0,0,W,H);t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0);if(LY[ai].al){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.A,0,0);t.x.globalCompositeOperation='source-over'}L.A.x.drawImage(t,0,0);draw()}
function eraseSelection(){if(!L)return;push();bake();const c=L.A.x;c.save();c.globalCompositeOperation='destination-out';if(hasSel)c.drawImage(L.sel,0,0);else c.clearRect(0,0,W,H);c.restore();draw()}
function adj(){const s=g('as'),n=g('an'),b=g('ab')*2.55,c=g('ac')*2.55,sa=1+g('asa')/100;if(!(s||n||b||c||sa!==1))return toast('Mueve algún control primero');push();bake();let t=cl(L.A);if(s)t=blurC(t,s);
 const id=t.x.getImageData(0,0,W,H),d=id.data,bl=n?blurID(id,2,1):0,k=259*(c+255)/(255*(259-c));
 for(let i=0;i<d.length;i+=4){const y=.299*d[i]+.587*d[i+1]+.114*d[i+2];for(let q=0;q<3;q++){let v=d[i+q];if(n)v+=(v-bl[i+q])*n/40;v=y+(v-y)*sa;d[i+q]=k*(v-128)+128+b}}
 t.x.putImageData(id,0,0);if(hasSel){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0)}L.A.x.drawImage(t,0,0);['as','an','ab','ac','asa'].forEach(i=>{$('#e_'+i).value=0;$('#o_e_'+i).textContent=0});draw()}

/* pincel: trazo */
const prs=e=>e.pointerType==='pen'&&$('#e_pr').checked?Math.max(.1,e.pressure||.5):1,pos=e=>{const r=cw.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*W,y:(e.clientY-r.top)/r.height*H}};
function stamp(x,y,pr){const sz=Math.max(1,g('sz')*pr*(1-Math.random()*g('jt')/100)),sc=g('sc');if(sc){const a=Math.random()*6.283,r=Math.random()*sz*sc/100;x+=Math.cos(a)*r;y+=Math.sin(a)*r}
 if(tool==='sb')return dd(L.sh.x,x,y,sz,1,'#000000');if(has(PXT,tool))return dabPx(tool,x,y,sz);dd(stk.x,x,y,sz,g('fl')/100,tool==='br'?ev('col'):'#000000')}
function seg(a,b,pr){const d=Math.hypot(b.x-a.x,b.y-a.y),stp=Math.max(1,g('sz')*pr*g('sp')/100);let t=S.c;while(t<=d){const k=d?t/d:0;stamp(a.x+(b.x-a.x)*k,a.y+(b.y-a.y)*k,pr);t+=stp}S.c=t-d}
function pick(p){const x=Math.min(W-1,Math.max(0,p.x|0)),y=Math.min(H-1,Math.max(0,p.y|0)),d=vx.getImageData(x,y,1,1).data;$('#e_col').value='#'+[d[0],d[1],d[2]].map(n=>n.toString(16).padStart(2,'0')).join('');pv()}
function begin(e){const p=pos(e),m=e.shiftKey?1:e.altKey?2:smode;
 if(FT){ftDown(e,p);return}if(tool==='bk'){bucket(p);return}if(tool==='tx'){txt(p);return}if(has('gd ln',tool)){S={t:'g',a:p,b:p};return}if(tool==='ml'){push();bake();S={t:'ml',a:p,o:cl(L.A)};return}if(has('rc el la',tool)){S={t:'sh',a:p,b:p,pts:[p],m};return}
 if(tool==='wa'){wand(p,m);return}
 if(tool==='ey'){S={t:'ey'};pick(p);return}
 if(tool==='cl'&&(e.altKey||orgMode)){org=p;cOff=null;orgMode=0;$('#cOrg').classList.remove('on');toast('Origen fijado: ahora pinta');return}
 if(tool==='cl'&&!org){toast('Fija el origen: Alt+clic o botón «fijar origen»');return}
 if(tool==='sb'){if(!m||!hasSel)L.sh.x.clearRect(0,0,W,H);L.sh.x.globalCompositeOperation=m===2?'destination-out':'source-over';hasSel=1;S={t:'sb'}}
 else{push();if(tool==='bs'&&!ensure($('.ps').value)){HS.pop();return}const mt=has(MTL,tool);if(!mt&&mh)bake();if(tool==='bs')mh=1;
  S={t:'p',b:has(COL,tool)?cl(mt?L.M:L.A):0};if(has(COL,tool))stk.x.clearRect(0,0,W,H);SM=null;if(tool==='cl'&&!cOff)cOff={x:org.x-p.x,y:org.y-p.y}}
 S.c=0;S.last=S.l=p;S.pr=prs(e);seg(p,p,S.pr);rd()}
function fin(){if(S.t==='sh'){const{a,b,m}=S,tiny=tool!=='la'&&Math.hypot(b.x-a.x,b.y-a.y)<3;if(tiny)selNo();else if(tool!=='la'||S.pts.length>2)selMake(c=>{c.fillStyle='#000';path(c);c.fill()},m);ovD()}
 else if(S.t==='sb'){L.sh.x.globalCompositeOperation='source-over';popOn=1;feath();popD()}else if(S.t==='p'){if(has(COL,tool))comp();draw()}else if(S.t==='g')gfin();else if(S.t==='ml')draw();else if(S.t==='ft'){ovD();rd()}}
function cancel(){if(!S)return;if(S.t==='p'||S.t==='ml')rest(HS.pop());if(S.t==='sb')L.sh.x.globalCompositeOperation='source-over';S=null;ovD();rd()}

/* vista */
const vApply=()=>{cw.style.transform=`translate(${V.x}px,${V.y}px) scale(${V.k})`;vc.style.imageRendering=ovc.style.imageRendering=V.k>3?'pixelated':'auto';$('#ezl').textContent=Math.round(V.k*100)+'%'};
function zoomE(k2,cx,cy){const r=cvE.getBoundingClientRect(),px=cx==null?r.width/2:cx-r.left,py=cy==null?r.height/2:cy-r.top,k=Math.min(32,Math.max(.05,k2)),f=k/V.k;V.x=px-(px-V.x)*f;V.y=py-(py-V.y)*f;V.k=k;vApply()}
function fitE(){const r=cvE.getBoundingClientRect(),k=Math.min(r.width/W,r.height/H)*.94;V.k=k;V.x=(r.width-W*k)/2;V.y=(r.height-H*k)/2;V.f=1;vApply()}
new ResizeObserver(()=>{if(!E.hidden&&L&&V.f)fitE()}).observe(cvE);
cvE.addEventListener('wheel',e=>{e.preventDefault();V.f=0;zoomE(V.k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX,e.clientY)},{passive:false});
function ring(e){if(!has(RING,tool)||E.hidden||FT){cur.style.display='none';return}const r=cvE.getBoundingClientRect(),s=Math.max(4,g('sz')*V.k);Object.assign(cur.style,{display:'block',width:s+'px',height:s+'px',left:e.clientX-r.left-s/2+'px',top:e.clientY-r.top-s/2+'px'})}
cvE.onpointerleave=()=>cur.style.display='none';
cvE.onpointerdown=e=>{if(e.target.closest('#pop,#ftb')||e.button===2)return;cvE.setPointerCapture(e.pointerId);Pt.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(Pt.size>1){gest=1;pn=0;cancel();return}if(gest)return;if(tool==='mv'||spk||e.button===1){pn=1;return}begin(e)};
cvE.onpointermove=e=>{if(e.pointerType==='mouse')ring(e);const q=Pt.get(e.pointerId);if(!q)return;const dx=e.clientX-q.x,dy=e.clientY-q.y;
 if(Pt.size>1){const[a,b]=[...Pt.values()],d0=Math.hypot(a.x-b.x,a.y-b.y);q.x=e.clientX;q.y=e.clientY;const d1=Math.hypot(a.x-b.x,a.y-b.y);V.x+=dx/2;V.y+=dy/2;V.f=0;zoomE(d0?V.k*d1/d0:V.k,(a.x+b.x)/2,(a.y+b.y)/2);return}
 q.x=e.clientX;q.y=e.clientY;if(pn){V.x+=dx;V.y+=dy;V.f=0;vApply();return}if(!S||gest)return;
 if(S.t==='sh'){const p=pos(e);S.b=p;S.pts.push(p);shapeOv()}else if(S.t==='ey')pick(pos(e));else if(S.t==='ft')ftMove(pos(e),e);else if(S.t==='g'){S.b=pos(e);gOv()}else if(S.t==='ml'){const p=pos(e);L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(S.o,p.x-S.a.x,p.y-S.a.y);rd()}
 else{const l=e.getCoalescedEvents&&e.getCoalescedEvents();(l&&l.length?l:[e]).forEach(r=>{const p=pos(r),k=1-Math.min(.92,g('sm')*.0092);S.l={x:S.l.x+(p.x-S.l.x)*k,y:S.l.y+(p.y-S.l.y)*k};S.pr=prs(r);seg(S.last,S.l,S.pr);S.last=S.l});rd()}};
cvE.onpointerup=cvE.onpointercancel=e=>{if(!Pt.delete(e.pointerId))return;if(!Pt.size){if(S&&!gest)fin();S=null;pn=gest=0}};

/* pinceles y panel */
const BP={'Suave':{sz:40,hd:25,fl:45,sp:10},'Duro':{sz:24,hd:100,sp:8},'Lápiz':{sz:3,hd:100,sp:5,sm:25},'Aerógrafo':{sz:90,hd:0,fl:12,sp:6},'Marcador':{sz:30,hd:100,op:60,sh:'s'},'Carbón':{sz:34,hd:70,op:90,fl:40,sp:30,sc:60},'Spray':{sz:80,hd:60,fl:25,sp:40,sc:100},'ASCII':{sz:18,hd:100,sp:100,sh:'c'},'Tinta':{sz:14,hd:90,fl:70,sp:6,sm:40},'Brocha seca':{sz:60,hd:30,fl:30,sp:25,sc:40},'Puntillismo':{sz:10,hd:100,sp:60,sc:100},'Bloques':{sz:36,hd:100,op:80,sp:100,sh:'s'},'Letras dispersas':{sz:22,hd:100,sp:70,sc:80,sh:'c'},'Caligráfico':{sz:26,hd:100,sp:4,ag:45,rn:25},'Plumón plano':{sz:40,hd:100,sp:6,sh:'s',rn:35}};
let MB={};try{MB=JSON.parse(localStorage.getItem('as_br')||'{}')}catch(e){}
Object.assign(BP,{
 'Rotulador':{sz:26,hd:95,op:90,fl:85,sp:6,rn:80},
 'Pluma fina':{sz:6,hd:100,fl:95,sp:3,sm:30},
 'Plumilla':{sz:12,hd:90,fl:75,sp:4,ag:35,rn:30},
 'Pincel chino':{sz:34,hd:85,fl:70,sp:8,ag:60,rn:22},
 'Óleo':{sz:48,hd:55,op:90,fl:65,sp:14,sc:25},
 'Acuarela':{sz:80,hd:5,op:35,fl:30,sp:8,sc:18},
 'Gouache':{sz:36,hd:80,op:95,fl:80,sp:10,sc:12},
 'Tiza':{sz:26,hd:65,op:90,fl:55,sp:22,sc:45},
 'Pastel':{sz:42,hd:40,op:80,fl:50,sp:18,sc:35},
 'Lápiz de color':{sz:9,hd:80,op:75,sp:6,sc:22},
 'Grafito':{sz:5,hd:70,op:60,sp:5,sm:25},
 'Carboncillo XL':{sz:70,hd:35,fl:35,sp:26,sc:70},
 'Aerógrafo fino':{sz:46,hd:8,fl:16,sp:3},
 'Soplillo':{sz:120,hd:0,fl:20,sp:5,sc:30},
 'Neón':{sz:20,hd:12,fl:95,sp:5},
 'Resplandor':{sz:70,hd:0,fl:22,sp:4},
 'Estrella':{sz:30,hd:100,sp:70,sc:90,sh:'x'},
 'Diamante':{sz:32,hd:100,sp:14,sh:'d'},
 'Triángulo':{sz:30,hd:100,sp:22,sh:'t'},
 'Confeti':{sz:14,hd:100,sp:60,sc:100,sh:'d'},
 'Sello':{sz:46,hd:100,sp:80,sh:'s'},
 'Bloque grueso':{sz:64,hd:100,op:95,sp:100,sh:'s'},
 'Trazo caligráfico':{sz:30,hd:100,sp:4,ag:55,rn:20},
 'Goteo':{sz:22,hd:30,fl:45,sp:90,sc:20},
 'Salpicadura':{sz:16,hd:100,fl:60,sp:120,sc:100},
 'Trama':{sz:12,hd:100,fl:40,sp:35,sc:60,sh:'x'},
 'Puntillismo fino':{sz:6,hd:100,sp:55,sc:100},
 'Letras grandes':{sz:42,hd:100,sp:100,sh:'c',ch:'#@&%$'},
 'Binario':{sz:20,hd:100,sp:100,sh:'c',ch:'01'},
 'Matrix':{sz:16,hd:100,sp:100,sh:'c',ch:'ｱｲｳｴｵｶｷｸｹｺ'},
 'Corazones':{sz:20,hd:100,sp:100,sh:'c',ch:'♥♦♣♠'},
 'Notas':{sz:24,hd:100,sp:100,sh:'c',ch:'♪♫♬♩'},
 'Burbujas':{sz:34,hd:60,op:60,sp:50,sc:80}
});
const svb=()=>{try{localStorage.setItem('as_br',JSON.stringify(MB))}catch(e){}},bpD=()=>$('#bpr').innerHTML=Object.keys(BP).map(k=>`<button data-b="${k}">${k}</button>`).join('')+Object.keys(MB).map(k=>`<button data-b="${k}">${k}<i data-x="${k}">×</i></button>`).join('');
bpD();
function chw(){$('#chw').hidden=ev('sh')!=='c'}
function pv(){const c=$('#pv'),x=c.getContext('2d'),w=c.width,h=c.height;x.clearRect(0,0,w,h);x.fillStyle='#0b0b0d';x.fillRect(0,0,w,h);const sz=Math.min(g('sz'),h*.8),st=Math.max(1,sz*g('sp')/100);for(let t=0;t<w-40;t+=st)dd(x,20+t,h/2+Math.sin(t/w*6.28)*h*.22,sz,g('fl')/100*g('op')/100,ev('col'))}
function setBr(o){o=Object.assign({sz:30,hd:50,op:100,fl:100,sp:12,sm:0,sc:0,ag:0,rn:100,jt:0,sh:'r',ch:'@#%*+=-:. '},o);for(const k in o){const el=$('#e_'+k);if(el){el.value=o[k];const p=$('#o_e_'+k);if(p)p.textContent=o[k]}}chw();pv()}
const fill=()=>{const o=a=>a.map(k=>`<option>${k}</option>`).join(''),m=Object.keys(MY);$$('.ps').forEach(s=>{const v=s.value;s.innerHTML=(m.length?`<optgroup label="Mis estilos">${o(m)}</optgroup>`:'')+`<optgroup label="Biblioteca">${o(Object.keys(PR))}</optgroup>`;if(v)s.value=v})};
function setTool(t){ftC();tool=t;$$('#tools button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));const p=t==='tx'?'tx':t==='sb'?'sel br':has('rc el la wa',t)?'sel':has('bs bf bq',t)?'st br':has('br er bl sm dg bu cl rs gd ln',t)?'br':t==='bk'?'sel':'';$$('#dk [data-p]').forEach(s=>s.hidden=!p.split(' ').includes(s.dataset.p));cur.style.display='none';if(L)ovD()}
const shut=()=>{E.hidden=true;popD();loopCheck()};
function init(k,d){const z=d?Math.min(1,2400/Math.max(d.w,d.h)):Math.min(3,1280/Math.max(out.width,out.height)),iw=d?d.w:out.width,ih=d?d.h:out.height;W=Math.round(iw*z);H=Math.round(ih*z);
 L={s:d?null:src,k,A:mc(W,H,1),M:mc(W,H,1),sel:mc(W,H,1),sh:mc(W,H,1),B:null,bn:''};const a=L.A.x;a.imageSmoothingQuality='high';if(d){if(d.bg){a.fillStyle=d.bg;a.fillRect(0,0,W,H)}if(d.im)a.drawImage(d.im,0,0,W,H)}else a.drawImage(out,0,0,W,H);L.O=cl(L.A);
 vc.width=ovc.width=W;vc.height=ovc.height=H;cw.style.width=W+'px';cw.style.height=H+'px';tm=mc(W,H);bm=mc(W,H);stk=mc(W,H);tc=mc(W,H);bk=mc(W,H);lt=mc(W,H);lc=1;
 LY=[{n:d?(d.nm||'Fondo'):'Fondo ASCII',A:L.A,M:L.M,B:null,bn:'',mh:0,v:1,o:100,bl:'source-over',al:0,cl:0}];ai=0;HS=[];RS=[];hasSel=mh=0;org=cOff=null;S=null}
function goDoc(id){const rec=DOCS.find(x=>x.id===id);if(rec&&rec.id!==activeDocId){if(FT)ftEnd(true);storeActiveDoc();restoreEditorDoc(rec)}else show(true)}
function open(forceNew){const A=window.ASB||(window.ASB={ret:null});
 if(!forceNew){
  // hay un resultado esperando: "Editor" hace lo mismo que "← Volver al editor"
  if(A.ret&&L&&!cam&&!out.hidden&&out.width){asciiReturn();return}
  // la imagen ASCII salió de un proyecto del editor: volver a ese mismo proyecto
  if(A.sent&&A.sent===src&&L&&activeDocId&&!cam){goDoc(A.doc);return}
  if(L&&activeDocId&&(!src||out.hidden||cam)){show();return}
 }
 if(!src||out.hidden||cam)return cam?toast('Toma una foto primero'):home(1);const k=JSON.stringify(state())+tf.r+tf.f;
 if(forceNew||!L||L.s!==src||L.k!==k){createEditorDoc(k,null,'Imagen ASCII '+(docSerial+1));return}
 show()}
function show(keepView=false){$('#home').hidden=true;E.hidden=false;cancelAnimationFrame(raf);raf=0;fill();setTool(tool);if(keepView)vApply();else fitE();draw();ovD();popD();btns();if(!run){run=1;fr()}}

/* eventos de la interfaz */
$('#bEd').onclick=()=>open();$('#eBack').onclick=shut;$('#eUn').onclick=undo;$('#eRe').onclick=redo;$('#ezl').onclick=fitE;
$('#ezi').onclick=()=>{V.f=0;zoomE(V.k*1.3)};$('#ezo').onclick=()=>{V.f=0;zoomE(V.k/1.3)};
$('#eSave').onclick=()=>{const f=mc(W,H);paint(f.x);f.toBlob(b=>{if(b)dl(b,'ascii-studio-editado.png');markDocSaved()})};
$('#tools').onclick=e=>{const b=e.target.closest('[data-t]');if(b)setTool(b.dataset.t)};
$('#e_placeText').onclick=()=>{setTool('tx');toast('Haz clic en el lienzo para colocar el texto')};
$('#e_updateText').onclick=refreshTextTransform;
$('#e_textMesh').onclick=textToMesh;
$('#e_textCancel').onclick=cancelTextTransform;
['e_txt','e_font','e_tsize','e_tbold','e_titalic','e_tunderline','e_tcolor','e_talign','e_track'].forEach(id=>$('#'+id).addEventListener('input',()=>{if(id==='e_track')$('#o_e_track').textContent=$('#e_track').value;refreshTextTransform()}));
$('#e_txt').addEventListener('input',()=>{if(tool==='tx'&&L&&!FT&&$('#home').hidden&&$('#e_txt').value.trim())txt(null,1)});
$('#e_tcolor').addEventListener('input',()=>{$('#e_tcolor').dataset.user=1});
$('#dt').onclick=e=>{const b=e.target.closest('[data-d]');if(b){$$('#dt [data-d]').forEach(x=>x.classList.toggle('on',x===b));$$('#dk section[data-d]').forEach(s=>s.hidden=s.dataset.d!==b.dataset.d)}};
$('#dMin').onclick=()=>{$('#dMin').textContent=$('#dk').classList.toggle('min')?'▴':'▾'};
$('#smode').onclick=e=>{const b=e.target.closest('[data-s]');if(b){smode=+b.dataset.s;$$('#smode button').forEach(x=>x.classList.toggle('on',x===b))}};
$('#sAll').onclick=selAll;$('#sInv').onclick=selInv;$('#sNo').onclick=selNo;$('#sPop').onclick=()=>{popOn=1;popD()};
$('#stA').onclick=()=>applySel($('.ps').value);$('#stB').onclick=()=>{push();bake();draw()};
$('#aGo').onclick=adj;$('#aRs').onclick=()=>{push();L.A.x.clearRect(0,0,W,H);L.A.x.drawImage(L.O,0,0);L.M.x.clearRect(0,0,W,H);mh=0;draw()};
$('#pApply').onclick=()=>applySel($('.ps').value);$('#pX').onclick=()=>{popOn=0;popD()};$('#pInv').onclick=selInv;$('#pNo').onclick=selNo;$('#pDel').onclick=eraseSelection;
$('#pBr').onclick=()=>{popOn=0;popD();setTool('br');toast('Pintas solo dentro de la selección')};$('#pBl').onclick=()=>{popOn=0;popD();setTool('bf');toast('Pasa el pincel por el borde entre estilos')};
$('#cOrg').onclick=()=>{setTool('cl');orgMode=1;$('#cOrg').classList.add('on');toast('Toca el punto de la imagen que quieres copiar')};
$('#bSv').onclick=()=>{const n=(ev('bn')||'').replace(/[<>"&]/g,'').trim()||'Pincel '+(Object.keys(MB).length+1);MB[n]={sz:g('sz'),hd:g('hd'),op:g('op'),fl:g('fl'),sp:g('sp'),sm:g('sm'),sc:g('sc'),ag:g('ag'),rn:g('rn'),jt:g('jt'),sh:ev('sh'),ch:ev('ch')};svb();$('#e_bn').value='';bpD();toast('Pincel guardado')};
$('#bpr').onclick=e=>{const x=e.target.closest('[data-x]');if(x){delete MB[x.dataset.x];svb();bpD();return}const b=e.target.closest('[data-b]');if(b){setBr(MB[b.dataset.b]||BP[b.dataset.b]);if(!has(RING,tool))setTool('br')}};
document.addEventListener('input',e=>{const i=e.target.id;if(i==='e_fe'){if(!fq){fq=1;requestAnimationFrame(()=>{fq=0;if(L&&hasSel)feath()})}}else if(i==='e_bo')rd();else if(i==='e_sh')chw();if(e.target.closest('#dk [data-p="br"]')||i==='e_col')pv()});
document.addEventListener('change',e=>{const t=e.target;if(t.classList.contains('ps'))$$('.ps').forEach(s=>s.value=t.value);else if(t.id==='e_qm'&&L)ovD()});
const KM={m:'rc',l:'la',w:'wa',b:'br',e:'er',h:'mv',i:'ey',r:'rs',c:'cl',s:'bl',v:'ml',g:'bk',d:'gd',u:'ln',t:'tx'};
addEventListener('keydown',e=>{if(E.hidden||!L||!$('#home').hidden||e.target.closest('textarea,select,input:not([type=range])'))return;e.stopImmediatePropagation();if(FT&&(e.key==='Enter'||e.key==='Escape')){e.preventDefault();if(e.key==='Escape'&&FT.textState)cancelTextTransform();else ftEnd(e.key==='Enter');return}const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey;
 if(c&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if(c&&k==='y'){e.preventDefault();redo()}else if(c&&k==='d'){e.preventDefault();selNo()}else if(c&&k==='i'){e.preventDefault();selInv()}else if(c&&k==='a'){e.preventDefault();selAll()}
 else if(c)return;else if(e.code==='Space'){e.preventDefault();spk=1}else if(k==='['||k===']'){const s=$('#e_sz');{const v0=+s.value;let n=Math.round(v0*(k===']'?1.15:.87));if(k===']'&&n<=v0)n=v0+1;if(k==='['&&n>=v0)n=v0-1;s.value=Math.max(1,Math.min(300,n))}$('#o_e_sz').textContent=s.value;pv()}
 else if(k==='delete'||k==='backspace')eraseSelection();else if(k==='escape')shut();else if(KM[k])setTool(KM[k])},true);
addEventListener('keyup',e=>{if(!E.hidden&&e.code==='Space'){spk=0;e.stopImmediatePropagation()}},true);

/* --- tipografías --- */
const FONTS=[
 ['Google Fonts',['Inter','Roboto','IBM Plex Mono','Bebas Neue','Anton','Oswald','Montserrat','Playfair Display','Cinzel','Abril Fatface','Alfa Slab One','Archivo Black','Bungee','Lobster','Pacifico','Caveat','Dancing Script','Permanent Marker','Orbitron','Press Start 2P','VT323','Silkscreen','Monoton','Audiowide','Righteous','Major Mono Display','Space Mono','Rubik Mono One']],
 ['Sistema',['Arial','Helvetica','Verdana','Tahoma','Trebuchet MS','Segoe UI','Calibri','Candara','Corbel','Franklin Gothic Medium','Impact','Arial Black','Georgia','Times New Roman','Garamond','Palatino Linotype','Book Antiqua','Cambria','Constantia','Courier New','Consolas','Lucida Console','Monaco','Menlo','system-ui','serif','sans-serif','monospace','cursive','fantasy']]
];
$('#e_font').innerHTML=FONTS.map(([g2,a])=>`<optgroup label="${g2}">${a.map(f=>`<option value="${f}">${f}</option>`).join('')}</optgroup>`).join('');
$('#e_font').addEventListener('change',async e=>{try{const f=e.target.value;await Promise.all([document.fonts.load(`400 64px "${f}"`),document.fonts.load(`700 64px "${f}"`)]);refreshTextTransform()}catch(_){}});

window.ASV=11;

/* ===== puente con el estudio ASCII ===== */
function asciiLayerCanvas(i){const r=LY[i],c=mc(W,H);if(!r)return c;lp(c.x,r,LY[i-1]);return c}
function sendToAscii(mode){
 if(!L){toast('Abre o crea un documento primero');return}
 if(FT)ftEnd(1);
 sv();
 let c,nm;
 if(mode==='layer'){c=asciiLayerCanvas(ai);nm=(LY[ai].n||'Capa').replace(/^ASCII · /,'');const tr=$('#trn');if(tr)tr.checked=true}
 else{c=mc(W,H);paint(c.x);nm='Lienzo'}
 const id=activeDocId;
 setSrc(c);
 window.ASB=window.ASB||{};
 window.ASB.sent=c;window.ASB.doc=id;
 window.ASB.ret=function(cv){
  const rec=DOCS.find(x=>x.id===id);
  if(rec&&id!==activeDocId){if(FT)ftEnd(true);storeActiveDoc();restoreEditorDoc(rec)}
  if(!L)return;
  push();
  const k=Math.min(W/cv.width,H/cv.height),w=Math.max(1,Math.round(cv.width*k)),h=Math.max(1,Math.round(cv.height*k)),r=lr0('ASCII · '+nm);
  r.A.x.imageSmoothingQuality='high';
  r.A.x.drawImage(cv,Math.round((W-w)/2),Math.round((H-h)/2),w,h);
  LY.splice(ai+1,0,r);ai++;ld();lrD();draw();btns();
  show();toast('Resultado ASCII añadido como capa nueva');
 };
 const bb=$('#bBack');if(bb)bb.hidden=false;
 shut();
 toast(mode==='layer'?'Capa enviada al estudio ASCII':'Lienzo enviado al estudio ASCII');
}
function asciiMenu(a){
 const old=document.getElementById('amenu');if(old){old.remove();return}
 const m=document.createElement('div');m.id='amenu';m.className='amenu';
 m.innerHTML='<button data-m="layer">Capa actual → estudio ASCII</button><button data-m="all">Todo el lienzo → estudio ASCII</button>';
 document.body.appendChild(m);
 const r=a.getBoundingClientRect();m.style.left=Math.max(8,Math.min(innerWidth-270,r.right-240))+'px';m.style.top=(r.bottom+6)+'px';
 m.addEventListener('click',ev=>{const b=ev.target.closest('[data-m]');if(!b)return;m.remove();sendToAscii(b.dataset.m)});
 setTimeout(()=>{const off=ev=>{if(!m.contains(ev.target)){m.remove();document.removeEventListener('pointerdown',off)}};document.addEventListener('pointerdown',off)},0);
}
$('#eAscii').onclick=e=>asciiMenu(e.currentTarget);

/* ===== reordenar pestañas de proyectos arrastrando ===== */
(()=>{
 const dt=document.getElementById('docTabs');if(!dt)return;
 let dr=null,sup=0;
 const tabs=()=>[...dt.querySelectorAll(':scope > .doc-tab')];
 // anima a las demás pestañas cuando cambian de lugar
 const flip=fn=>{const els=tabs().filter(x=>!dr||x!==dr.el),a=new Map(els.map(x=>[x,x.getBoundingClientRect().left]));fn();
  els.forEach(x=>{const d=a.get(x)-x.getBoundingClientRect().left;if(!d)return;x.style.transition='none';x.style.transform=`translateX(${d}px)`;requestAnimationFrame(()=>{x.style.transition='transform .16s ease';x.style.transform=''})})};
 dt.addEventListener('pointerdown',e=>{
  if(e.button||e.target.closest('.doc-tab-close,.doc-tab-new'))return;
  const el=e.target.closest('.doc-tab');if(!el||!dt.contains(el))return;
  dr={el,id:e.pointerId,x:e.clientX,y:e.clientY,g:e.clientX-el.getBoundingClientRect().left,m:0};
 });
 addEventListener('pointermove',e=>{
  if(!dr||e.pointerId!==dr.id)return;
  if(!dr.m){if(Math.hypot(e.clientX-dr.x,e.clientY-dr.y)<6)return;dr.m=1;dr.el.classList.add('dragging');try{dt.setPointerCapture(e.pointerId)}catch(_){}}
  e.preventDefault();
  const q=dt.getBoundingClientRect();if(e.clientX<q.left+28)dt.scrollLeft-=14;else if(e.clientX>q.right-28)dt.scrollLeft+=14;
  const others=tabs().filter(x=>x!==dr.el),add=dt.querySelector('.doc-tab-new');let ref=null;
  for(const x of others){const r=x.getBoundingClientRect();if(e.clientX<r.left+r.width/2){ref=x;break}}
  const before=ref||add;
  if(dr.el.nextElementSibling!==before)flip(()=>dt.insertBefore(dr.el,before));
  // la pestaña sigue al puntero
  dr.el.style.transform='none';const l=dr.el.getBoundingClientRect().left;dr.el.style.transform=`translateX(${e.clientX-dr.g-l}px)`;
 },{passive:false});
 const end=e=>{
  if(!dr||e.pointerId!==dr.id)return;const d=dr;dr=null;
  try{dt.releasePointerCapture(e.pointerId)}catch(_){}
  d.el.classList.remove('dragging');d.el.style.transform='';
  if(!d.m)return;
  sup=1;setTimeout(()=>sup=0,0);
  const by=new Map(DOCS.map(x=>[x.id,x])),nd=tabs().map(x=>by.get(x.dataset.docId)).filter(Boolean);
  if(nd.length===DOCS.length)DOCS.splice(0,DOCS.length,...nd);
  keepTabVisible(dt);
 };
 addEventListener('pointerup',end);addEventListener('pointercancel',end);
 dt.addEventListener('click',e=>{if(sup){e.stopImmediatePropagation();e.preventDefault()}},true);
})();

/* ===== capas ===== */
const BL=[['source-over','Normal'],['multiply','Multiplicar'],['screen','Trama'],['overlay','Superponer'],['darken','Oscurecer'],['lighten','Aclarar'],['color-dodge','Sobreexponer color'],['color-burn','Subexponer color'],['hard-light','Luz fuerte'],['soft-light','Luz suave'],['difference','Diferencia'],['exclusion','Exclusión'],['hue','Tono'],['saturation','Saturación'],['color','Color'],['luminosity','Luminosidad']],
lr0=n=>({n,A:mc(W,H,1),M:mc(W,H,1),B:null,bn:'',mh:0,v:1,o:100,bl:'source-over',al:0,cl:0}),
ld=()=>{const r=LY[ai];L.A=r.A;L.M=r.M;L.B=r.B;L.bn=r.bn;mh=r.mh},
act=i=>{if(i===ai||!LY[i])return;ftC();sv();ai=i;const r=LY[i];r.A=cl(r.A);r.M=cl(r.M);ld();draw();btns()};
function lyN(){push();sv();LY.splice(ai+1,0,lr0('Capa '+(++lc)));ai++;ld();draw();btns()}
function lyDup(){push();sv();const o=LY[ai];LY.splice(ai+1,0,{...o,n:o.n+' copia',A:cl(o.A),M:cl(o.M)});ai++;ld();draw();btns()}
function lyDel(){if(LY.length<2)return toast(LG==='en'?'At least one layer must remain':'Debe quedar al menos una capa');push();sv();LY.splice(ai,1);ai=Math.min(ai,LY.length-1);const r=LY[ai];r.A=cl(r.A);r.M=cl(r.M);ld();draw();btns()}
function lyMrg(){if(ai<1)return;push();sv();const a=LY[ai],b=LY[ai-1],n=mc(W,H,1),t=mc(W,H);lp(n.x,b,LY[ai-2]);if(a.v){lp(t.x,a,b);n.x.globalAlpha=a.o/100;n.x.globalCompositeOperation=a.bl;n.x.drawImage(t,0,0)}LY.splice(ai,1);ai--;LY[ai]={...b,A:n,M:mc(W,H,1),B:null,bn:'',mh:0};ld();draw();btns()}
function lyFlat(){if(LY.length<2)return;push();sv();const n=mc(W,H,1);paint(n.x);LY=[{...lr0('Fondo'),A:n}];ai=0;ld();draw();btns()}
function lyMv(d){const j=ai+d;if(j<0||j>=LY.length)return;push();sv();[LY[ai],LY[j]]=[LY[j],LY[ai]];ai=j;draw();btns()}
$('#ly').innerHTML=`<div class="ph"><b>Capas</b><span class="wc"></span></div><div class="dp"><div class="f"><span>Mezcla</span><select id="lbl">${BL.map(b=>`<option value="${b[0]}">${b[1]}</option>`).join('')}</select></div>${sl('lo','Opacidad',0,100,100)}<div id="ll"></div><div class="lb"><button id="lN" class="p">Nueva</button><button id="lD">Duplicar</button><button id="lX">Eliminar</button><button id="lM">Combinar</button></div></div>`;
const LIC={lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 018 0v3"/>',clip:'<path d="M12 3v11M7.5 9.5L12 14l4.5-4.5"/><path d="M5 20h14"/>'};
function lrD(){if(!L||!LY.length)return;sv();const o=LY[ai];$('#e_lo').value=o.o;$('#o_e_lo').textContent=o.o;$('#lbl').value=o.bl;
 $('#ll').innerHTML=LY.map((r,i)=>[i,r]).reverse().map(([i,r])=>`<div class="lr${i===ai?' on':''}${r.cl?' clip':''}" data-i="${i}"><button data-a="v" class="${r.v?'':'off'}" title="Mostrar u ocultar" aria-label="Visible"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></button><button data-a="al" class="lk${r.al?' on':''}" title="Bloqueo alfa: pintar solo lo que ya existe en esta capa" aria-label="Bloqueo alfa"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${LIC.lock}</svg></button><button data-a="cl" class="lk${r.cl?' on':''}" title="Recortar a la capa inferior" aria-label="Recortar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${LIC.clip}</svg></button><canvas width="38" height="30" data-i="${i}"></canvas><span class="ln" title="Doble clic para renombrar">${r.n.replace(/[<>&]/g,'')}</span></div>`).join('');
 $$('#ll canvas').forEach(c=>{const r=LY[c.dataset.i],k=Math.min(38/W,30/H);c.getContext('2d').drawImage(r.A,0,0,W*k,H*k)})}
$('#ly').addEventListener('click',e=>{if(ldz)return;if(e.target.closest('.lni'))return;const t=e.target,r=t.closest('.lr');if(r){const i=+r.dataset.i;if(t.closest('[data-a=v]')){push();sv();LY[i].v=!LY[i].v;draw();lrD()}else if(t.closest('[data-a=al]')){push();LY[i].al=LY[i].al?0:1;lrD();btns()}else if(t.closest('[data-a=cl]')){push();LY[i].cl=LY[i].cl?0:1;draw();lrD();btns()}else act(i)}else if(t.closest('#lN'))lyN();else if(t.closest('#lD'))lyDup();else if(t.closest('#lX'))lyDel();else if(t.closest('#lM'))lyMrg()});
$('#ly').addEventListener('dblclick',e=>{
 const sp=e.target.closest('.lr .ln');if(!sp||!L)return;
 e.preventDefault();
 const i=+sp.closest('.lr').dataset.i,old=LY[i].n;
 const inp=document.createElement('input');inp.className='lni';inp.maxLength=30;inp.value=old;
 sp.replaceWith(inp);inp.focus();inp.select();
 let done=0;const end=ok=>{if(done)return;done=1;const v=inp.value.trim();if(ok&&v&&v!==old){push();LY[i].n=v}lrD()};
 inp.addEventListener('blur',()=>end(1));
 inp.addEventListener('keydown',ev=>{ev.stopPropagation();if(ev.key==='Enter'){ev.preventDefault();inp.blur()}else if(ev.key==='Escape'){ev.preventDefault();inp.value=old;inp.blur()}});
});
$('#ly').addEventListener('input',e=>{if(e.target.id==='e_lo'){sv();LY[ai].o=+e.target.value;$('#o_e_lo').textContent=e.target.value;rd()}else if(e.target.id==='lbl'){sv();LY[ai].bl=e.target.value;rd()}});

/* ===== herramientas nuevas ===== */
function bucket(p){const x0=p.x|0,y0=p.y|0;if(x0<0||y0<0||x0>=W||y0>=H)return;push();bake();const d=L.A.x.getImageData(0,0,W,H).data,s=(y0*W+x0)*4,tol=g('tol')*2.55,seen=new Uint8Array(W*H),o=new Uint8ClampedArray(W*H*4),col=ev('col'),R=parseInt(col.slice(1,3),16),G=parseInt(col.slice(3,5),16),B=parseInt(col.slice(5,7),16),q=[x0+y0*W];seen[q[0]]=1;
 while(q.length){const i=q.pop(),x=i%W,y=i/W|0,j=i*4;if(Math.max(Math.abs(d[j]-d[s]),Math.abs(d[j+1]-d[s+1]),Math.abs(d[j+2]-d[s+2]),Math.abs(d[j+3]-d[s+3]))>tol)continue;o[j]=R;o[j+1]=G;o[j+2]=B;o[j+3]=255;
  if(x>0&&!seen[i-1]){seen[i-1]=1;q.push(i-1)}if(x<W-1&&!seen[i+1]){seen[i+1]=1;q.push(i+1)}if(y>0&&!seen[i-W]){seen[i-W]=1;q.push(i-W)}if(y<H-1&&!seen[i+W]){seen[i+W]=1;q.push(i+W)}}
 const t=mc(W,H);t.x.putImageData(new ImageData(o,W,H),0,0);
 if(LY[ai].al){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.A,0,0);t.x.globalCompositeOperation='source-over'}
 if(hasSel){t.x.globalCompositeOperation='destination-in';t.x.drawImage(L.sel,0,0)}
 L.A.x.globalAlpha=g('op')/100;L.A.x.drawImage(t,0,0);L.A.x.globalAlpha=1;draw()}
function textSettings(){return{text:$('#e_txt').value||'',font:$('#e_font').value||'Arial',size:Math.max(6,Math.min(1200,+$('#e_tsize').value||72)),bold:$('#e_tbold').checked,italic:$('#e_titalic').checked,underline:$('#e_tunderline').checked,color:$('#e_tcolor').value||'#ffffff',align:$('#e_talign').value||'left',track:+$('#e_track').value||0}}
const GEN=['serif','sans-serif','monospace','cursive','fantasy','system-ui'],ffam=f=>GEN.includes(f)?f:'"'+String(f).replace(/["\\]/g,'')+'"';
function makeTextImage(o){const lines=o.text.replace(/\r/g,'').split('\n'),scale=2,lineH=o.size*1.32,pad=Math.max(4,o.size*.16),font=`${o.italic?'italic ':''}${o.bold?'700':'400'} ${o.size}px ${ffam(o.font)}`;const measure=document.createElement('canvas').getContext('2d');measure.font=font;const widths=lines.map(line=>[...line].reduce((a,ch,i)=>a+measure.measureText(ch).width+(i<line.length-1?o.track:0),0));const w=Math.max(1,Math.ceil(Math.max(...widths,1)+pad*2)),h=Math.max(1,Math.ceil(lines.length*lineH+pad*2)),c=document.createElement('canvas');c.width=Math.max(1,Math.ceil(w*scale));c.height=Math.max(1,Math.ceil(h*scale));const x=c.getContext('2d');x.scale(scale,scale);x.font=font;x.fillStyle=o.color;x.textBaseline='top';x.textAlign='left';lines.forEach((line,j)=>{let px=pad;if(o.align==='center')px+=(Math.max(...widths,1)-widths[j])/2;else if(o.align==='right')px+=Math.max(...widths,1)-widths[j];const y=pad+j*lineH;for(const ch of [...line]){x.fillText(ch,px,y);px+=x.measureText(ch).width+o.track}if(o.underline&&line){x.strokeStyle=o.color;x.lineWidth=Math.max(1,o.size*.045);x.beginPath();x.moveTo(pad+(o.align==='center'?(Math.max(...widths,1)-widths[j])/2:o.align==='right'?Math.max(...widths,1)-widths[j]:0),y+o.size*1.08);x.lineTo(pad+(o.align==='center'?(Math.max(...widths,1)+widths[j])/2:o.align==='right'?Math.max(...widths,1):widths[j]),y+o.size*1.08);x.stroke()}});return{canvas:c,w,h}}
function textAutoColor(p){const c=$('#e_tcolor');if(!c||c.dataset.user)return;let col='#ffffff';
 try{const x=Math.min(W-1,Math.max(0,p.x|0)),y=Math.min(H-1,Math.max(0,p.y|0)),d=vx.getImageData(x,y,1,1).data;if(d[3]>140){const l=.299*d[0]+.587*d[1]+.114*d[2];col=l>150?'#111111':'#ffffff'}}catch(e){}
 c.value=col}
function loadTextFont(){const f=ffam($('#e_font').value);Promise.all([document.fonts.load(`400 64px ${f}`),document.fonts.load(`700 64px ${f}`)]).then(()=>refreshTextTransform()).catch(()=>{})}
function txt(p,center){const o0=textSettings();if(!o0.text.trim()){toast('Escribe el texto en el panel de la derecha');$('#e_txt').focus();return}if(FT)ftEnd(true);textAutoColor(center?{x:W/2,y:H/2}:p);const o=textSettings();lyN();LY[ai].n='Texto';lrD();const r=makeTextImage(o);
 FT={im:r.canvas,cx:center?W/2:p.x+r.w/2,cy:center?H/2:p.y+r.h/2,w:r.w,h:r.h,r:0,fx:1,fy:1,m:null,lay:false,textState:true};$('#ftb').hidden=false;$('#ftb [data-f=m]').classList.remove('on');ovD();draw();
 if(!center)toast('Texto colocado: arrastra para moverlo y ajusta sus controles');loadTextFont()}
function refreshTextTransform(){if(!FT||!FT.textState)return;const o=textSettings();if(!o.text.trim())return;const x=FT.cx-FT.w/2,y=FT.cy-FT.h/2,r=makeTextImage(o);FT.im=r.canvas;FT.w=r.w;FT.h=r.h;FT.cx=x+r.w/2;FT.cy=y+r.h/2;FT.m=null;ovD();rd()}
function cancelTextTransform(){if(!FT||!FT.textState)return;FT=null;$('#ftb').hidden=true;if(HS.length)rest(HS.pop());draw();ovD();btns()}

function gOv(){ovD();ox.save();ox.strokeStyle='#fff';ox.lineWidth=1.6/V.k;ox.setLineDash([6/V.k,5/V.k]);ox.beginPath();ox.moveTo(S.a.x,S.a.y);ox.lineTo(S.b.x,S.b.y);ox.stroke();ox.restore()}
function gfin(){const{a,b}=S;if(Math.hypot(b.x-a.x,b.y-a.y)<2){ovD();return}push();bake();const t=mc(W,H),c=t.x,col=ev('col');
 if(tool==='gd'){const q=c.createLinearGradient(a.x,a.y,b.x,b.y);q.addColorStop(0,col);q.addColorStop(1,col+'00');c.fillStyle=q;c.fillRect(0,0,W,H)}
 else{c.strokeStyle=col;c.lineWidth=Math.max(1,g('sz'));c.lineCap='round';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}
 if(LY[ai].al){c.globalCompositeOperation='destination-in';c.drawImage(L.A,0,0);c.globalCompositeOperation='source-over'}
 if(hasSel){c.globalCompositeOperation='destination-in';c.drawImage(L.sel,0,0)}
 L.A.x.globalAlpha=g('op')/100;L.A.x.drawImage(t,0,0);L.A.x.globalAlpha=1;ovD();draw()}

/* ===================================================================
   ↓↓↓ AQUÍ CONTINÚA TU editor.js ORIGINAL (diccionario EN, home(),
   createEditorDoc(), docTabs, etc.) — NO LO BORRES, solo pega lo
   de arriba y deja esta parte tal cual estaba en tu archivo.
   =================================================================== */
/* ===== idioma ES / EN ===== */
const EN={};('Archivo=File|Edición=Edit|Capa=Layer|Selección=Selection|Vista=View|Ventana=Window|Preferencias=Preferences|Modo=Mode|Nuevo…=New…|Nuevo documento…=New document…|Abrir imagen…=Open image…|Guardar PNG=Save PNG|Guardar JPG=Save JPG|Estudio ASCII=ASCII studio|En vivo (cámara)=Live (camera)|Salir del editor=Exit editor|Deshacer=Undo|Rehacer=Redo|Aplicar ajustes=Apply adjustments|Nueva capa=New layer|Duplicar capa=Duplicate layer|Eliminar capa=Delete layer|Combinar hacia abajo=Merge down|Aplanar imagen=Flatten image|Subir capa=Move layer up|Bajar capa=Move layer down|Todo=All|Deseleccionar=Deselect|Invertir=Invert|Acercar=Zoom in|Alejar=Zoom out|Ajustar a pantalla=Fit to screen|Ajustar a la pantalla=Fit to screen|Propiedades=Properties|Capas=Layers|Herramientas anchas=Wide toolbar|Restablecer espacio de trabajo=Reset workspace|← Salir=← Exit|Imagen=Image|En vivo=Live|Abrir=Open|Ajustes=Adjustments|Estilos=Styles|Efecto=Effect|Exportar=Export|Biblioteca=Library|Mis estilos=My styles|Guardar=Save|Sorpréndeme=Surprise me|Restablecer=Reset|Estilo base=Base style|Letras=Letters|Frase=Phrase|Densidad=Density|Acabado=Finish|Animación=Animation|Reproducir en vivo=Play live|Paletas=Palettes|Tinta=Ink|Fondo=Background|Invertir luces y sombras=Invert lights and shadows|Descargar=Download|GIF animado=Animated GIF|Texto .txt=Text .txt|Copiar texto=Copy text|Girar cámara=Flip camera|Cerrar=Close|Suelta una imagen aquí=Drop an image here|PNG, JPG, WebP o GIF. También puedes pegarla con Ctrl+V.=PNG, JPG, WebP or GIF. You can also paste it with Ctrl+V.|Elegir imagen=Choose image|Usar cámara=Use camera|Ejemplo=Example|Antes=Before|Después=After|Antes / después=Before / after|Animar=Animate|ASCII clásico=Classic ASCII|Lluvia Matrix=Matrix rain|Medios tonos=Halftone|Puntos=Dots|Bloques pixelados=Pixel blocks|Hexágonos=Hexagons|Rombos=Diamonds|Punto de cruz=Cross stitch|Póster=Poster|Líneas de grosor=Thickness lines|Líneas de onda=Wave lines|Rayado cruzado=Cross-hatch|Contorno de bordes=Edge outline|Umbral=Threshold|Original=Original|Un color=Single color|Duotono=Duotone|Ámbar retro=Retro amber|Neón=Neon|Térmico=Thermal|Arcoíris=Rainbow|Océano=Ocean|Fuego=Fire|Mano · H=Hand · H|Rectángulo · M=Rectangle · M|Elipse=Ellipse|Lazo · L=Lasso · L|Selección con pincel=Brush selection|Varita mágica · W=Magic wand · W|Pincel · B=Brush · B|Borrador · E=Eraser · E|Suavizar · S=Smooth · S|Difuminar=Blur|Aclarar=Lighten|Oscurecer=Darken|Clonar · C=Clone · C|Restaurar original · R=Restore original · R|Cuentagotas · I=Eyedropper · I|Pincel de estilo=Style brush|Fundir estilos=Blend styles|Quitar estilo=Remove style|Mover capa · V=Move layer · V|Bote de pintura · G=Paint bucket · G|Degradado · D=Gradient · D|Línea · U=Line · U|Texto · T=Text · T|Herramienta=Tool|Nueva=New|Sumar=Add|Restar=Subtract|Tolerancia de varita=Wand tolerance|Resaltar selección=Highlight selection|Opciones…=Options…|Estilo de la zona=Area style|Mezcla global=Global blend|Aplicar a selección=Apply to selection|Fusionar=Merge|Tamaño=Size|Dureza=Hardness|Opacidad / fuerza=Opacity / strength|Flujo=Flow|Espaciado %=Spacing %|Estabilizador=Stabilizer|Dispersión=Scatter|Ángulo=Angle|Redondez=Roundness|Variación de tamaño=Size jitter|Forma=Shape|Redonda=Round|Cuadrada=Square|Letras ASCII=ASCII letters|Sensible a la presión del lápiz=Pen pressure|Clonar: fijar origen=Clone: set source|Suavizado y retoque=Smoothing & retouch|Suavizar imagen=Smooth image|Nitidez=Sharpness|Brillo=Brightness|Contraste=Contrast|Saturación=Saturation|Aplicar=Apply|Restablecer imagen=Reset image|Aplicar estilo=Apply style|Modo pincel=Brush mode|Fundir bordes=Blend edges|Borrar=Delete|Bordes suaves=Soft edges|Suave=Soft|Duro=Hard|Lápiz=Pencil|Aerógrafo=Airbrush|Marcador=Marker|Carbón=Charcoal|Brocha seca=Dry brush|Puntillismo=Stippling|Bloques=Blocks|Letras dispersas=Scattered letters|Caligráfico=Calligraphy|Plumón plano=Flat marker|Mezcla=Blend|Opacidad=Opacity|Multiplicar=Multiply|Trama=Screen|Superponer=Overlay|Sobreexponer color=Color dodge|Subexponer color=Color burn|Luz fuerte=Hard light|Luz suave=Soft light|Diferencia=Difference|Exclusión=Exclusion|Tono=Hue|Luminosidad=Luminosity|Duplicar=Duplicate|Eliminar=Delete|Combinar=Merge|Inicio=Home|Nuevo documento=New document|Detalles=Details|Nombre=Name|Ancho=Width|Alto=Height|Blanco=White|Negro=Black|Transparente=Transparent|Color…=Color…|Crear=Create|Imagen ASCII actual=Current ASCII image|Pantalla=Screen|Cuadrado=Square|Vertical=Portrait|Cartel=Poster|Icono=Icon|Crea un lienzo nuevo o abre una imagen para editarla por capas.=Create a new canvas or open an image to edit it in layers.|Cambiar de lado=Swap side|Flotante / acoplada=Floating / docked|Plegar=Collapse|Ocultar=Hide|Arrastra para mover=Drag to move|Ancho de la barra=Toolbar width|Nombre de tu estilo=Name your style|Nombre de tu pincel=Name your brush|Primero haz una selección=Make a selection first|Pincel guardado=Brush saved|Estilo aplicado · suaviza el borde con «Fundir estilos»=Style applied · soften the edge with “Blend styles”|Colocar imagen…=Place image…|Transformar capa=Transform layer|Cancelar=Cancel|Malla=Mesh|Voltear horizontal=Flip horizontal|Voltear vertical=Flip vertical|Transformar selección=Transform selection|Texto=Text|Contenido=Content|Tipografía=Typeface|Tamaño (px)=Size (px)|Negrita=Bold|Cursiva=Italic|Subrayado=Underline|Alineación=Alignment|Izquierda=Left|Centro=Center|Derecha=Right|Separación de letras=Letter spacing|Colocar en el lienzo=Place on canvas|Actualizar=Update|Convertir en imagen + malla=Rasterize + mesh|Cancelar texto=Cancel text|Escribe aquí tu texto…=Type your text…').split('|').forEach(p=>{const i=p.indexOf('=');EN[p.slice(0,i)]=p.slice(i+1)});
const TA=['title','placeholder','aria-label'];
function t1(n){if(n.nodeType===3){if(n._o===undefined||(n.nodeValue!==n._o&&n.nodeValue!==n._t))n._o=n.nodeValue;const t=n._o.trim(),e=LG==='en'&&EN[t];n._t=e?n._o.replace(t,e):n._o;if(n.nodeValue!==n._t)n.nodeValue=n._t}
 else if(n.getAttribute)TA.forEach(a=>{const v=n.getAttribute(a);if(v==null)return;const k='_'+a;if(!n[k]||(v!==n[k][0]&&v!==n[k][1]))n[k]=[v,v];const e=LG==='en'&&EN[n[k][0].trim()];n[k][1]=e||n[k][0];if(v!==n[k][1])n.setAttribute(a,n[k][1])})}
function tl(r){t1(r);const w=document.createTreeWalker(r,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())t1(n)}
new MutationObserver(ms=>{if(LG!=='en')return;ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1?tl(n):n.nodeType===3&&t1(n)))}).observe(document.body,{childList:true,subtree:true});
function setLg(l){LG=l;try{localStorage.setItem('as_lg',l)}catch(e){}document.documentElement.lang=l;tl(document.body)}

/* ===== espacio de trabajo: ventanas acoplables ===== */
const EM=$('.em'),SL=$('#dkL'),SR=$('#dkR'),SN=$('#snp'),PN={dk:$('#dk'),ly:$('#ly')},mob=()=>innerWidth<=820,clW=w=>Math.max(220,Math.min(520,innerWidth*.45,w||300)),WS0=()=>({dk:{s:'r'},ly:{s:'r'},lw:300,rw:300,tc:54}),px=['left','top','width','height'];
let WS=WS0(),mb0=mob(),dgp=null,rzd=null;try{const o=JSON.parse(localStorage.getItem('as_ws')||'null');if(o)WS=Object.assign(WS,o)}catch(e){}
const wsS=()=>{try{localStorage.setItem('as_ws',JSON.stringify(WS))}catch(e){}};
function wsA(){EM.style.setProperty('--lw',clW(WS.lw)+'px');EM.style.setProperty('--rw',clW(WS.rw)+'px');EM.style.setProperty('--tc',Math.max(54,Math.min(220,WS.tc||54))+'px');
 for(const k in PN){const p=PN[k],o=WS[k],f=o.s==='f'&&!mob();p.hidden=!!o.hid;p.classList.toggle('min',!!o.min);p.classList.toggle('fl',f);
  if(f){E.appendChild(p);Object.assign(p.style,{left:Math.max(0,Math.min(o.x,innerWidth-120))+'px',top:Math.max(0,Math.min(o.y,innerHeight-80))+'px',width:o.w+'px',height:o.h+'px'})}
  else{px.forEach(q=>p.style[q]='');(o.s==='l'&&!mob()?SL:SR).appendChild(p)}}sdU()}
const wsR=()=>{WS=WS0();wsA();wsS()},pt=k=>{WS[k].hid=!WS[k].hid;wsA();wsS()},sdU=()=>[SL,SR].forEach(c=>c.classList.toggle('em0',![...c.children].some(x=>!x.hidden&&!x.classList.contains('fl'))));
function wsC(k,hd){hd.classList.add('ph');let w=hd.querySelector('.wc');if(!w){w=document.createElement('span');w.className='wc';hd.appendChild(w)}
 w.innerHTML='<button data-w="s" title="Cambiar de lado">⇄</button><button data-w="f" title="Flotante / acoplada">⧉</button><button data-w="m" title="Plegar">▾</button><button data-w="x" title="Ocultar">✕</button>';
 w.onclick=e=>{const b=e.target.closest('[data-w]');if(!b)return;const p=PN[k],o=WS[k],r=p.getBoundingClientRect(),a=b.dataset.w;
  if(a==='s')o.s=o.s==='l'?'r':o.s==='r'?'l':'r';
  else if(a==='f'){if(o.s==='f')o.s=o.ls||'r';else{o.ls=o.s;o.s='f';o.x=Math.max(60,r.left-30);o.y=Math.max(70,r.top+20);o.w=Math.max(240,r.width);o.h=Math.min(r.height,innerHeight-120)}}
  else if(a==='m')o.min=!o.min;else o.hid=1;wsA();wsS()};
 hd.addEventListener('pointerdown',e=>{if(e.target.closest('button,select,input')||mob()||e.button)return;const r=PN[k].getBoundingClientRect();dgp={k,dx:e.clientX-r.left,dy:e.clientY-r.top,sx:e.clientX,sy:e.clientY,m:0,sd:null};e.preventDefault()});
 addEventListener('pointermove',e=>{const d=dgp;if(!d||d.k!==k)return;const p=PN[k],o=WS[k];
  if(!d.m){if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)<5)return;d.m=1;if(o.s!=='f'){const r=p.getBoundingClientRect();o.ls=o.s;o.s='f';o.w=Math.max(240,r.width);o.h=Math.min(r.height,innerHeight*.7);E.appendChild(p);p.classList.add('fl');sdU();Object.assign(p.style,{width:o.w+'px',height:o.h+'px'})}}
  o.x=Math.max(0,Math.min(innerWidth-120,e.clientX-d.dx));o.y=Math.max(0,Math.min(innerHeight-50,e.clientY-d.dy));p.style.left=o.x+'px';p.style.top=o.y+'px';
  const r=EM.getBoundingClientRect(),s=e.clientX<r.left+110?'l':e.clientX>r.right-110?'r':null;d.sd=s;
  if(s){const w=clW(WS[s+'w']);Object.assign(SN.style,{left:(s==='l'?r.left:r.right-w)+'px',top:r.top+'px',width:w+'px',height:r.height+'px',transformOrigin:s==='l'?'left':'right'})}SN.classList.toggle('on',!!s)});
 const up=e=>{const d=dgp;if(!d||d.k!==k)return;dgp=null;SN.classList.remove('on');if(!d.m)return;const p=PN[k],o=WS[k];
  if(d.sd){o.s=d.sd;const c=d.sd==='l'?SL:SR;px.forEach(q=>p.style[q]='');p.classList.remove('fl');const kids=[...c.children].filter(x=>x!==p&&!x.hidden),nx=kids.find(x=>{const r=x.getBoundingClientRect();return r.top+r.height/2>e.clientY});c.insertBefore(p,nx||null);sdU();p.classList.add('dockin');setTimeout(()=>p.classList.remove('dockin'),320)}
  wsS()};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
[SL,SR].forEach(c=>{const s=c===SL?'l':'r';
 c.addEventListener('pointerdown',e=>{if(e.target!==c||mob()||e.button)return;rzd={s,x:e.clientX,w:clW(WS[s+'w'])};c.setPointerCapture(e.pointerId);e.preventDefault()});
 c.addEventListener('pointermove',e=>{if(!rzd||rzd.s!==s)return;const w=clW(rzd.w+(s==='l'?1:-1)*(e.clientX-rzd.x));WS[s+'w']=w;EM.style.setProperty('--'+s+'w',w+'px')});
 const u=()=>{if(rzd&&rzd.s===s){rzd=null;wsS()}};c.addEventListener('pointerup',u);c.addEventListener('pointercancel',u)});
document.addEventListener('pointerup',()=>{let c=0;for(const k in PN){const o=WS[k];if(o.s==='f'&&!o.min&&!PN[k].hidden){const r=PN[k].getBoundingClientRect();if(Math.abs(r.width-o.w)>1||Math.abs(r.height-o.h)>1){o.w=r.width;o.h=r.height;c=1}}}c&&wsS()});
$('#tools').insertAdjacentHTML('afterbegin','<button data-x="tw" title="Ancho de la barra">⇔</button><hr>');
$('#tools').addEventListener('click',e=>{if(e.target.closest('[data-x=tw]')){WS.tc=(WS.tc||54)>80?54:108;wsA();wsS()}});

/* ===== menú superior ===== */
let DD=null,DB=null;const cDD=()=>{if(DD){DD.remove();DB&&DB.classList.remove('on');DD=DB=null}},goM=m=>{shut();$('#seg [data-m='+m+']').click()},
sj=()=>{const f=mc(W,H);f.x.fillStyle='#fff';f.x.fillRect(0,0,W,H);paint(f.x);f.toBlob(b=>dl(b,'ascii-studio-editado.jpg'),'image/jpeg',.92)},
LGM=['Preferencias',[['Español','',()=>setLg('es')],['English','',()=>setLg('en')]]],
MF=()=>[['Archivo',[['Nuevo…','',()=>home(1)],['Abrir imagen…','',()=>$('#fe').click()],['Colocar imagen…','',()=>$('#fp').click()],'-',['Guardar PNG','',()=>$('#eSave').click()],['Guardar JPG','',sj],'-',['Estudio ASCII','',()=>goM('img')],['En vivo (cámara)','',()=>goM('cam')],['Salir del editor','Esc',shut]]],
 ['Edición',[['Deshacer','Ctrl+Z',undo],['Rehacer','Ctrl+Y',redo],'-',['Aplicar ajustes','',adj],'-',['Transformar capa','',()=>ftStart(null,1)],['Transformar selección','',ftSel]]],
 ['Capa',[['Nueva capa','',lyN],['Duplicar capa','',lyDup],['Eliminar capa','',lyDel],'-',['Combinar hacia abajo','',lyMrg],['Aplanar imagen','',lyFlat],'-',['Subir capa','',()=>lyMv(1)],['Bajar capa','',()=>lyMv(-1)]]],
 ['Selección',[['Todo','Ctrl+A',selAll],['Deseleccionar','Ctrl+D',selNo],['Invertir','Ctrl+I',selInv]]],
 ['Vista',[['Acercar','',()=>{V.f=0;zoomE(V.k*1.3)}],['Alejar','',()=>{V.f=0;zoomE(V.k/1.3)}],['Ajustar a pantalla','',fitE],['100%','',()=>{V.f=0;zoomE(1)}]]],
 ['Ventana',[['Propiedades','',()=>pt('dk')],['Capas','',()=>pt('ly')],'-',['Herramientas anchas','',()=>{WS.tc=(WS.tc||54)>80?54:108;wsA();wsS()}],['Restablecer espacio de trabajo','',wsR]]],LGM],
MM=()=>[['Archivo',[['Nuevo documento…','',()=>home(1)],['Abrir imagen…','',()=>$('#bUp').click()],['Guardar PNG','',()=>$('#bExp').click()]]],['Modo',[['Editor','',()=>$('#bEd').click()],['Imagen','',()=>$('#seg [data-m=img]').click()],['En vivo','',()=>$('#seg [data-m=cam]').click()]]],LGM];
function mkMenu(h,M){h.innerHTML=M.map((g,i)=>`<button data-g="${i}">${g[0]}</button>`).join('');
 const op=b=>{cDD();const g=M[b.dataset.g],r=b.getBoundingClientRect(),d=document.createElement('div');d.className='dd';d.style.left=Math.max(4,Math.min(r.left,innerWidth-250))+'px';d.style.top=r.bottom+'px';
  d.innerHTML=g[1].map((it,j)=>it==='-'?'<hr>':`<button data-j="${j}"><span>${it[0]}</span><i>${it[1]}</i></button>`).join('');
  d.onclick=e=>{const k=e.target.closest('[data-j]');if(k){cDD();try{g[1][k.dataset.j][2]()}catch(x){console.error(x)}}};document.body.appendChild(d);b.classList.add('on');DD=d;DB=b};
 h.onclick=e=>{const b=e.target.closest('[data-g]');if(b)DB===b?cDD():op(b)};h.onpointerover=e=>{const b=e.target.closest('[data-g]');if(b&&DD&&DB!==b)op(b)}}
document.addEventListener('pointerdown',e=>{if(DD&&!e.target.closest('.dd,.mb'))cDD()});

/* ===== inicio: nuevo lienzo ===== */
const PS=[['Pantalla',1920,1080],['HD',1280,720],['Cuadrado',1080,1080],['Vertical',1080,1350],['Cartel',1200,1800],['Icono',512,512],['Pixel art',256,256]];
$('#home').innerHTML=`<div class="hl"><h2>Inicio</h2><p>Crea un lienzo nuevo o abre una imagen para editarla por capas.</p><h3>Nuevo documento</h3><div class="pg" id="hp">${PS.map((p,i)=>{const k=44/Math.max(p[1],p[2]);return`<button data-i="${i}"${i?'':' class="on"'}><i style="width:${p[1]*k|0}px;height:${p[2]*k|0}px"></i><b>${p[0]}</b><span>${p[1]} × ${p[2]}</span></button>`}).join('')}</div><h3>Abrir</h3><div class="row"><button id="hOp" class="p">Abrir imagen…</button><button id="hAs">Imagen ASCII actual</button><button id="hCl" class="t">Cerrar</button></div></div><div class="hr"><h3>Detalles</h3><div class="f"><span>Nombre</span><input type="text" id="hn" value="Sin título 1" maxlength="30"></div><div class="f"><span>Ancho</span><input type="number" id="hw" value="1920" min="16" max="8000"></div><div class="f"><span>Alto</span><input type="number" id="hh" value="1080" min="16" max="8000"></div><div class="f"><span>Fondo</span><select id="hb"><option value="" selected>Transparente</option><option value="#ffffff">Blanco</option><option value="#000000">Negro</option><option value="c">Color…</option></select></div><div class="f"><span>Color</span><input type="color" id="hc" value="#202428"></div><div class="row"><button id="hMk" class="p">Crear</button></div></div>`;
function home(v){E.hidden=false;$('#home').hidden=!v}
const DOCS=[];let docSerial=0,activeDocId=null;
const escDoc=s=>String(s||'').replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));
function drawDocTabs(){const h=$('#docTabs');if(!h)return;h.innerHTML=DOCS.map(d=>`<div class=\"doc-tab${d.id===activeDocId?' active':''}\" data-doc-id=\"${d.id}\"><button class=\"doc-tab-open\" data-doc-open=\"${d.id}\" title=\"${escDoc(d.title)}\"><span class=\"doc-dirty\">${d.dirty?'●':''}</span><span class=\"doc-name\">${escDoc(d.title)}</span></button><button class=\"doc-tab-close\" data-doc-close=\"${d.id}\" aria-label=\"Cerrar ${escDoc(d.title)}\">×</button></div>`).join('')+'<button class=\"doc-tab-new\" data-doc-new title=\"Nuevo documento\">+</button>';keepTabVisible(h)}
function keepTabVisible(h){const a=h.querySelector('.doc-tab.active');if(!a)return;const r=a.getBoundingClientRect(),q=h.getBoundingClientRect();if(r.left<q.left)h.scrollLeft-=q.left-r.left;else if(r.right>q.right)h.scrollLeft+=r.right-q.right}
function storeActiveDoc(){if(!activeDocId||!L)return;sv();const d=DOCS.find(x=>x.id===activeDocId);if(!d)return;Object.assign(d,{W,H,L,LY,ai,HS,RS,hasSel,mh,org,cOff,orgMode,V:{...V},tool})}
function markDocSaved(){const d=DOCS.find(x=>x.id===activeDocId);if(d){d.dirty=false;drawDocTabs()}}
function markDocDirty(){const d=DOCS.find(x=>x.id===activeDocId);if(d&&!d.dirty){d.dirty=true;drawDocTabs()}}
function createEditorDoc(k,d,title){if(FT)ftEnd(true);storeActiveDoc();init(k,d);const rec={id:'doc'+(++docSerial),title:(title||d?.nm||'Sin título '+docSerial).slice(0,40),dirty:false};DOCS.push(rec);activeDocId=rec.id;storeActiveDoc();drawDocTabs();show()}
function restoreEditorDoc(rec){if(!rec)return;activeDocId=rec.id;W=rec.W;H=rec.H;L=rec.L;LY=rec.LY;ai=rec.ai;HS=rec.HS;RS=rec.RS;hasSel=rec.hasSel;mh=rec.mh;org=rec.org;cOff=rec.cOff;orgMode=rec.orgMode;V={...rec.V};tool=rec.tool||tool;S=null;FT=null;vc.width=ovc.width=W;vc.height=ovc.height=H;cw.style.width=W+'px';cw.style.height=H+'px';tm=mc(W,H);bm=mc(W,H);stk=mc(W,H);tc=mc(W,H);bk=mc(W,H);lt=mc(W,H);$('#ftb').hidden=true;drawDocTabs();show(true)}
function closeEditorDoc(id){const i=DOCS.findIndex(x=>x.id===id);if(i<0)return;if(id===activeDocId&&FT)ftEnd(true);storeActiveDoc();const d=DOCS[i];if(d.dirty&&!confirm('Este proyecto tiene cambios sin guardar. ¿Cerrar de todos modos?'))return;const wasActive=id===activeDocId;DOCS.splice(i,1);if(wasActive){if(DOCS.length){const next=DOCS[Math.min(i,DOCS.length-1)];restoreEditorDoc(next)}else{activeDocId=null;L=null;W=H=0;S=null;FT=null;drawDocTabs();home(1)}}else drawDocTabs()}
$('#docTabs').onclick=e=>{if(e.target.closest('[data-doc-new]')){home(1);return}const c=e.target.closest('[data-doc-close]');if(c){closeEditorDoc(c.dataset.docClose);return}const b=e.target.closest('[data-doc-open]');if(!b||b.dataset.docOpen===activeDocId)return;if(FT)ftEnd(true);storeActiveDoc();restoreEditorDoc(DOCS.find(x=>x.id===b.dataset.docOpen))};
/* ===== protección ante recargas y cierre de la página ===== */
// Los navegadores solo permiten mostrar su confirmación nativa al recargar desde la barra del navegador.
const hasOpenWork=()=>DOCS.length>0||!!(src&&!out.hidden);
window.addEventListener('beforeunload',e=>{
 if(!hasOpenWork())return;
 e.preventDefault();
 e.returnValue='';
 return '';
});

function openDoc(d){createEditorDoc('d'+Date.now(),d,d.nm||'Sin título '+(docSerial+1))}
$('#hp').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;$$('#hp button').forEach(x=>x.classList.toggle('on',x===b));const p=PS[b.dataset.i];$('#hw').value=p[1];$('#hh').value=p[2]};
$('#hMk').onclick=()=>{const w=Math.max(16,Math.min(8000,+$('#hw').value||1920)),h=Math.max(16,Math.min(8000,+$('#hh').value||1080)),b=$('#hb').value;openDoc({w,h,bg:b==='c'?$('#hc').value:b,nm:$('#hn').value.slice(0,30)||'Fondo'})};
$('#hOp').onclick=()=>$('#fe').click();$('#hAs').onclick=()=>{if(src&&!out.hidden&&!cam)open(true);else toast(LG==='en'?'Open an image in the ASCII studio first':'Abre primero una imagen en el estudio ASCII')};$('#hCl').onclick=()=>{$('#home').hidden=true;if(!L)shut()};
$('#fe').onchange=e=>{const f=e.target.files[0];e.target.value='';if(!f||!f.type.startsWith('image/'))return;const im=new Image();im.onload=()=>openDoc({w:im.naturalWidth,h:im.naturalHeight,im,nm:f.name.replace(/\.[^.]+$/,'').slice(0,30)});im.src=URL.createObjectURL(f)};
/* ===== imagen colocada: transformar y malla ===== */
let FT=null,ldr=null,ldz=0;
const FTH=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]],ftC=()=>{if(FT)ftEnd(1)},
ftP=(f,x,y)=>{const c=Math.cos(f.r),s=Math.sin(f.r);return{x:f.cx+x*c-y*s,y:f.cy+x*s+y*c}},
ftL=(f,p)=>{const c=Math.cos(f.r),s=Math.sin(f.r),dx=p.x-f.cx,dy=p.y-f.cy;return{x:dx*c+dy*s,y:-dx*s+dy*c}},
B3=t=>{const s=1-t;return[s*s*s,3*s*s*t,3*s*t*t,t*t*t]};
function bz(M,u,v){const a=B3(u),b=B3(v);let x=0,y=0;for(let j=0;j<4;j++)for(let i=0;i<4;i++){const w=a[i]*b[j];x+=w*M[j][i].x;y+=w*M[j][i].y}return{x,y}}
function tri(x,im,s0,s1,s2,d0,d1,d2){const a1=s1[0]-s0[0],b1=s1[1]-s0[1],a2=s2[0]-s0[0],b2=s2[1]-s0[1],det=a1*b2-a2*b1;if(!det)return;
 const X1=d1.x-d0.x,Y1=d1.y-d0.y,X2=d2.x-d0.x,Y2=d2.y-d0.y,a=(X1*b2-X2*b1)/det,c=(X2*a1-X1*a2)/det,b=(Y1*b2-Y2*b1)/det,d=(Y2*a1-Y1*a2)/det,e=d0.x-a*s0[0]-c*s0[1],f=d0.y-b*s0[0]-d*s0[1],
 cx=(d0.x+d1.x+d2.x)/3,cy=(d0.y+d1.y+d2.y)/3,ex=p=>{const vx=p.x-cx,vy=p.y-cy,l=Math.hypot(vx,vy)||1;return[p.x+vx/l*.7,p.y+vy/l*.7]},q=[d0,d1,d2].map(ex);
 x.save();x.beginPath();x.moveTo(q[0][0],q[0][1]);x.lineTo(q[1][0],q[1][1]);x.lineTo(q[2][0],q[2][1]);x.closePath();x.clip();x.transform(a,b,c,d,e,f);x.drawImage(im,0,0);x.restore()}
function ftDraw(x,f){const im=f.im,iw=im.width,ih=im.height;x.imageSmoothingQuality='high';
 if(!f.m){x.save();x.translate(f.cx,f.cy);x.rotate(f.r);x.scale(f.fx,f.fy);x.drawImage(im,-f.w/2,-f.h/2,f.w,f.h);x.restore();return}
 const N=f.fin?32:14,V2=[],su=t=>(f.fx<0?1-t:t)*iw,sv2=t=>(f.fy<0?1-t:t)*ih;
 for(let b=0;b<=N;b++){V2[b]=[];for(let a=0;a<=N;a++)V2[b][a]=bz(f.m,a/N,b/N)}
 for(let b=0;b<N;b++)for(let a=0;a<N;a++){const p=V2[b][a],q=V2[b][a+1],r=V2[b+1][a],t=V2[b+1][a+1],u0=su(a/N),u1=su((a+1)/N),v0=sv2(b/N),v1=sv2((b+1)/N);
  tri(x,im,[u0,v0],[u1,v0],[u0,v1],p,q,r);tri(x,im,[u1,v0],[u1,v1],[u0,v1],q,t,r)}}
function ftO(){if(!FT)return;const f=FT,k=1/V.k;ox.save();ox.lineWidth=1.5*k;ox.strokeStyle='#fff';
 if(!f.m){const c=[[-1,-1],[1,-1],[1,1],[-1,1]].map(a=>ftP(f,a[0]*f.w/2,a[1]*f.h/2));ox.beginPath();c.forEach((p,i)=>i?ox.lineTo(p.x,p.y):ox.moveTo(p.x,p.y));ox.closePath();ox.setLineDash([6*k,4*k]);ox.stroke();ox.setLineDash([]);
  FTH.forEach(a=>{const p=ftP(f,a[0]*f.w/2,a[1]*f.h/2),s=4.5*k;ox.fillStyle='#fff';ox.fillRect(p.x-s,p.y-s,2*s,2*s);ox.strokeStyle='#4c9cff';ox.strokeRect(p.x-s,p.y-s,2*s,2*s)});
  const t=ftP(f,0,-f.h/2),r=ftP(f,0,-f.h/2-26*k);ox.strokeStyle='#fff';ox.beginPath();ox.moveTo(t.x,t.y);ox.lineTo(r.x,r.y);ox.stroke();ox.beginPath();ox.arc(r.x,r.y,5*k,0,7);ox.fillStyle='#4c9cff';ox.fill();ox.stroke()}
 else{ox.strokeStyle='#ffffff99';for(let j=0;j<4;j++){ox.beginPath();for(let i=0;i<4;i++){const p=f.m[j][i];i?ox.lineTo(p.x,p.y):ox.moveTo(p.x,p.y)}ox.stroke()}for(let i=0;i<4;i++){ox.beginPath();for(let j=0;j<4;j++){const p=f.m[j][i];j?ox.lineTo(p.x,p.y):ox.moveTo(p.x,p.y)}ox.stroke()}
  ox.strokeStyle='#4c9cff';for(let q=0;q<=3;q++){ox.beginPath();for(let s=0;s<=24;s++){const p=bz(f.m,s/24,q/3);s?ox.lineTo(p.x,p.y):ox.moveTo(p.x,p.y)}ox.stroke();ox.beginPath();for(let s=0;s<=24;s++){const p=bz(f.m,q/3,s/24);s?ox.lineTo(p.x,p.y):ox.moveTo(p.x,p.y)}ox.stroke()}
  f.m.forEach(r=>r.forEach(p=>{ox.beginPath();ox.arc(p.x,p.y,5*k,0,7);ox.fillStyle='#fff';ox.fill();ox.strokeStyle='#4c9cff';ox.stroke()}))}
 ox.restore()}
function ftHit(p){const f=FT,k=1/V.k;if(f.m){let bd=1e9,b=null;f.m.forEach((r,j)=>r.forEach((q,i)=>{const d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;b=[j,i]}}));return bd<14*k?{t:'pt',j:b[0],i:b[1]}:{t:'mv'}}
 const l=ftL(f,p);if(Math.hypot(l.x,l.y+f.h/2+26*k)<11*k)return{t:'rot'};
 for(const h of FTH)if(Math.hypot(l.x-h[0]*f.w/2,l.y-h[1]*f.h/2)<10*k)return{t:'sc',a:h[0],b:h[1]};
 return Math.abs(l.x)<=f.w/2&&Math.abs(l.y)<=f.h/2?{t:'mv'}:null}
function ftDown(e,p){const h=ftHit(p);if(!h)return;S={t:'ft',h,p0:p,o:JSON.parse(JSON.stringify({cx:FT.cx,cy:FT.cy,w:FT.w,h:FT.h,r:FT.r,m:FT.m}))}}
function ftMove(p,e){const f=FT,h=S.h,o=S.o,dx=p.x-S.p0.x,dy=p.y-S.p0.y;
 if(h.t==='mv'){if(f.m)f.m.forEach((r,j)=>r.forEach((q,i)=>{q.x=o.m[j][i].x+dx;q.y=o.m[j][i].y+dy}));else{f.cx=o.cx+dx;f.cy=o.cy+dy}}
 else if(h.t==='pt'){f.m[h.j][h.i]={x:o.m[h.j][h.i].x+dx,y:o.m[h.j][h.i].y+dy}}
 else if(h.t==='rot'){let r=Math.atan2(p.y-f.cy,p.x-f.cx)+Math.PI/2;if(e.shiftKey)r=Math.round(r/(Math.PI/12))*Math.PI/12;f.r=r}
 else{const l=ftL(o,p);let w=o.w,hh=o.h,sx=0,sy=0;if(h.a){w=Math.max(8,h.a*l.x+o.w/2);sx=(w-o.w)/2*h.a}if(h.b){hh=Math.max(8,h.b*l.y+o.h/2);sy=(hh-o.h)/2*h.b}
  if(h.a&&h.b&&!e.shiftKey){const k=Math.max(w/o.w,hh/o.h);w=o.w*k;hh=o.h*k;sx=(w-o.w)/2*h.a;sy=(hh-o.h)/2*h.b}
  f.w=w;f.h=hh;const c=ftP(o,sx,sy);f.cx=c.x;f.cy=c.y}
 ovD();rd()}
function ftStart(im,lay){ftC();if(tool==='mv')setTool('rc');if(!L)return;let w,h;
 if(lay){push();bake();im=cl(L.A);L.A.x.clearRect(0,0,W,H);w=W;h=H}else{w=im.width;h=im.height;const k=Math.min(1,W*.8/w,H*.8/h);w*=k;h*=k}
 FT={im,cx:W/2,cy:H/2,w,h,r:0,fx:1,fy:1,m:null,lay:!!lay};$('#ftb').hidden=false;$('#ftb [data-f=m]').classList.remove('on');ovD();draw()}
function ftSel(){if(!hasSel)return toast(LG==='en'?'Make a selection first':'Primero haz una selección');ftC();if(tool==='mv')setTool('rc');
 const d=L.sel.x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>8){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 if(x1<0)return;push();bake();const w=x1-x0+1,h=y1-y0+1,c=mc(w,h,1),t=c.x;t.drawImage(L.A,-x0,-y0);t.globalCompositeOperation='destination-in';t.drawImage(L.sel,-x0,-y0);
 L.A.x.save();L.A.x.globalCompositeOperation='destination-out';L.A.x.drawImage(L.sel,0,0);L.A.x.restore();
 FT={im:c,cx:x0+w/2,cy:y0+h/2,w,h,r:0,fx:1,fy:1,m:null,lay:true,sel:true};$('#ftb').hidden=false;$('#ftb [data-f=m]').classList.remove('on');ovD();draw()}
function ftEnd(ok){const f=FT;if(!f)return;FT=null;$('#ftb').hidden=true;cvE.style.cursor='';
 if(f.lay){if(ok){f.fin=1;ftDraw(L.A.x,f);if(f.sel)selNo()}else rest(HS.pop())}else if(ok){push();bake();f.fin=1;ftDraw(L.A.x,f)}else if(f.textState&&HS.length)rest(HS.pop());ovD();draw();btns()}
function ftLayerContent(){if(!L)return;const d=L.A.x.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>4){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<0)return toast('La capa no contiene píxeles para transformar');push();bake();const w=x1-x0+1,h=y1-y0+1,im=mc(w,h);im.x.drawImage(L.A,-x0,-y0);L.A.x.clearRect(0,0,W,H);FT={im,cx:x0+w/2,cy:y0+h/2,w,h,r:0,fx:1,fy:1,m:null,lay:true};$('#ftb').hidden=false;$('#ftb [data-f=m]').classList.remove('on');ovD();draw()}
function textToMesh(){if(!FT||!FT.textState)return toast('Primero coloca un texto');ftEnd(true);ftLayerContent();toast('Texto rasterizado: activa Malla y arrastra sus puntos') }
cvE.insertAdjacentHTML('beforeend','<div id="ftb" hidden><button class="p" data-f="ok">Aplicar</button><button data-f="no">Cancelar</button><button data-f="m">Malla</button><button data-f="h" title="Voltear horizontal">⇋</button><button data-f="v" title="Voltear vertical">⇅</button></div>');
$('#ftb').onclick=e=>{const b=e.target.closest('[data-f]');if(!b||!FT)return;const a=b.dataset.f,f=FT;
 if(a==='ok')ftEnd(1);else if(a==='no')ftEnd(0);else if(a==='h'){f.fx*=-1;rd()}else if(a==='v'){f.fy*=-1;rd()}
 else{f.m=f.m?null:[0,1,2,3].map(j=>[0,1,2,3].map(i=>ftP(f,(i/3-.5)*f.w,(j/3-.5)*f.h)));b.classList.toggle('on',!!f.m);ovD();rd()}};
const CUR={'-1,-1':'nwse-resize','1,1':'nwse-resize','1,-1':'nesw-resize','-1,1':'nesw-resize','0,-1':'ns-resize','0,1':'ns-resize','1,0':'ew-resize','-1,0':'ew-resize'};
cvE.addEventListener('pointermove',e=>{if(!FT||S)return;const h=ftHit(pos(e));cvE.style.cursor=!h?'default':h.t==='pt'?'crosshair':h.t==='rot'?'grab':h.t==='mv'?'move':CUR[h.a+','+h.b]});
const imgFile=(f,cb)=>{if(!f||!f.type.startsWith('image/'))return;const im=new Image();im.onload=()=>cb(im);im.src=URL.createObjectURL(f)},
place=im=>{if(!L||!$('#home').hidden)return openDoc({w:im.naturalWidth,h:im.naturalHeight,im,nm:'Imagen'});ftStart(im)};
addEventListener('dragover',e=>{if(E.hidden)return;e.preventDefault();e.stopImmediatePropagation()},true);
addEventListener('drop',e=>{if(E.hidden)return;e.preventDefault();e.stopImmediatePropagation();imgFile(e.dataTransfer.files[0],place)},true);
addEventListener('paste',e=>{if(E.hidden||e.target.closest('input,textarea'))return;const it=[...(e.clipboardData?e.clipboardData.items:[])].find(i=>i.type.startsWith('image/'));if(!it)return;e.preventDefault();e.stopImmediatePropagation();imgFile(it.getAsFile(),place)},true);
$('#fp').onchange=e=>{const f=e.target.files[0];e.target.value='';imgFile(f,place)};
/* ===== arrastrar capas para reordenarlas ===== */
$('#ll').addEventListener('pointerdown',e=>{const r=e.target.closest('.lr');if(!r||e.target.closest('button,.lni')||e.button)return;ldr={i:+r.dataset.i,y:e.clientY,m:0}});
addEventListener('pointermove',e=>{if(!ldr)return;if(!ldr.m){if(Math.abs(e.clientY-ldr.y)<5)return;ldr.m=1;const d=$('#ll .lr[data-i="'+ldr.i+'"]');d&&d.classList.add('dg')}
 const rows=$$('#ll .lr');let k=0;rows.forEach(r=>{const b=r.getBoundingClientRect();if(e.clientY>b.top+b.height/2)k++});ldr.k=k;
 let n=$('#ins');if(!n){n=document.createElement('div');n.id='ins';$('#ll').appendChild(n)}const a=rows[k]||rows[rows.length-1];n.style.top=((rows[k]?a.offsetTop:a.offsetTop+a.offsetHeight)-1)+'px'});
const lyDrop=()=>{const d=ldr;ldr=null;if(!d||!d.m)return;ldz=1;setTimeout(()=>ldz=0,0);
 const disp=LY.map((_,i)=>i).reverse(),di=disp.indexOf(d.i),D2=disp.filter(x=>x!==d.i);D2.splice(d.k>di?d.k-1:d.k,0,d.i);const nl=D2.slice().reverse();
 if(nl.every((x,i)=>x===i)){lrD();return}push();sv();const cu=LY[ai];LY=nl.map(i=>LY[i]);ai=LY.indexOf(cu);draw();btns()};
addEventListener('pointerup',lyDrop);addEventListener('pointercancel',lyDrop);
/* ===== barra de herramientas redimensionable ===== */
(()=>{const t=$('#tools');let d=null;t.addEventListener('pointerdown',e=>{if(e.target!==t||mob()||e.clientX<t.getBoundingClientRect().right-9)return;d={x:e.clientX,w:t.offsetWidth};t.setPointerCapture(e.pointerId);e.preventDefault()});
 t.addEventListener('pointermove',e=>{if(!d){t.style.cursor=e.target===t&&e.clientX>=t.getBoundingClientRect().right-9?'ew-resize':'';return}WS.tc=Math.max(54,Math.min(220,d.w+e.clientX-d.x));EM.style.setProperty('--tc',WS.tc+'px')});
 const u=()=>{if(d){d=null;wsS()}};t.addEventListener('pointerup',u);t.addEventListener('pointercancel',u)})();
mkMenu($('#mb'),MF());mkMenu($('#mb2'),MM());wsC('dk',$('#dt'));wsC('ly',$('#ly .ph'));$('#dMin').remove();wsA();
for(const k in PN){const p=PN[k];p.insertAdjacentHTML('beforeend','<div class="vs"></div>');const v=p.lastElementChild;let d=null;
 v.addEventListener('pointerdown',e=>{d={y:e.clientY,h:p.offsetHeight};v.setPointerCapture(e.pointerId);e.preventDefault()});
 v.addEventListener('pointermove',e=>{if(!d)return;p.style.flex='0 0 '+Math.max(110,d.h+e.clientY-d.y)+'px';const n=p.nextElementSibling;if(n&&n.classList.contains('dk'))n.style.flex='1 1 0'});
 v.addEventListener('pointerup',()=>d=null);v.addEventListener('pointercancel',()=>d=null)}
addEventListener('resize',()=>{if(mob()!==mb0){mb0=mob();wsA()}});if(LG==='en')tl(document.body);
setBr(BP['Suave']);bpD();setTool('rc');
})();

document.fonts&&document.fonts.ready.then(()=>render());
