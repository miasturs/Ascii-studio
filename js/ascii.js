const $=s=>document.querySelector(s),v=k=>+$('#'+k).value;
const D={cols:110,fs:10,sp:0,br:0,ct:0,sa:0,ga:1,ed:0,gr:0,inv:false,fg:'#e6e8ec',bg:'#0b0d10',mode:'original',cs:'standard',fx:'ascii',sl:0,vg:0,gl:0,gt:0,spd:1,dur:4,fps:12,live:false,trn:false};
const S1=[['cols','Columnas',20,300,1],['fs','Tamaño de letra',4,24,1],['sp','Espaciado',0,10,.5]];
const S2=[['br','Brillo',-100,100,1],['ct','Contraste',-100,100,1],['sa','Saturación',-100,100,1],['ga','Gamma',.3,3,.05],['ed','Realce de bordes',0,100,1],['gr','Grano',0,100,1]];
const S3=[['sl','Líneas CRT',0,100,1],['vg','Viñeta',0,100,1],['gl','Resplandor',0,100,1],['gt','Glitch',0,100,1]];
const S4=[['spd','Velocidad',.2,4,.1],['dur','Duración al exportar (s)',1,10,1],['fps','Cuadros por seg. del GIF',5,20,1]];
const mk=a=>a.map(([i,l,mn,mx,s])=>`<label class="r"><span>${l}</span><output id="o_${i}">${D[i]}</output><input type="range" id="${i}" min="${mn}" max="${mx}" step="${s}" value="${D[i]}"></label>`).join('');
$('#sl1').innerHTML=mk(S1);$('#sl2').innerHTML=mk(S2);$('#sl3').innerHTML=mk(S3);$('#sl4').innerHTML=mk(S4);
const CS={standard:' .:-=+*#%@',bloques:' ░▒▓█',binario:' 01',detallado:" .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",minimo:' .oO@',alfabeto:' ilcoaemMW',numeros:' 1-7459860',mate:' .-+=×÷±∑∞',simbolos:' .,:;!?*#&%@$',braille:' ⠁⠃⠇⡇⣇⣧⣷⣿',puntos:' ·•●',katakana:' ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉ',circulos:' ○◔◑◕●◐◒◓',flechas:' ←↑→↓↖↗↘↙↔↕⇐⇒⇑⇓',musica:' ♪♫♬♩𝄞𝄢',runas:' ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ',bloques2:' ▖▗▘▙▚▛▜▝▞▟',frase:''};
const NM={standard:'Estándar',bloques:'Bloques',binario:'Binario',detallado:'Detallado',minimo:'Mínimo',alfabeto:'Alfabeto',numeros:'Números',mate:'Matemático',simbolos:'Símbolos',braille:'Braille',puntos:'Puntos suaves',katakana:'Katakana',circulos:'Círculos',flechas:'Flechas',musica:'Música',runas:'Runas',bloques2:'Bloques 2',frase:'Mi frase (creativo)'};
$('#cs').innerHTML=Object.keys(CS).map(k=>`<option value="${k}">${NM[k]}</option>`).join('');
const out=$('#out'),ctx=out.getContext('2d'),sc=document.createElement('canvas'),sx=sc.getContext('2d',{willReadFrequently:true});
let src=null,grid=null,cam=null,prev=null,pend=false,tf={r:0,f:0},face='user',lw,lh,cm=0,sp=.5,held=0,prevCm=0,hinted=0,lt='mouse';
const SZ=()=>[src.videoWidth||src.naturalWidth||src.width,src.videoHeight||src.naturalHeight||src.height];
function dims(){const[w,h]=SZ();return tf.r%2?[h,w]:[w,h]}
function drawSrc(c,W,H){c.save();c.translate(W/2,H/2);c.rotate(tf.r*Math.PI/2);if(tf.f)c.scale(-1,1);const o=tf.r%2;c.drawImage(src,-(o?H:W)/2,-(o?W:H)/2,o?H:W,o?W:H);c.restore()}
let FG=[0,0,0],BG=[0,0,0],T=0,gc;const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const colr=(m,c,l,fg,x=0,y=0)=>m==='original'?`rgb(${c.map(Math.round)})`:m==='mono'?fg:m==='matrix'?`rgb(${l*.1|0},${60+l*.75|0},${l*.2|0})`:m==='ambar'?`rgb(${l|0},${l*.62|0},${l*.1|0})`:m==='termico'?`hsl(${240-l*.94|0} 100% ${25+l/6|0}%)`:m==='arcoiris'?`hsl(${(x*3+y*2+T*60)%360|0} 90% ${25+l/5|0}%)`:m==='sepia'?`rgb(${l|0},${l*.78|0},${l*.52|0})`:m==='oceano'?`hsl(${200+l*.1|0} 85% ${12+l/4.2|0}%)`:m==='fuego'?`rgb(${60+l*.76|0},${l*.45|0},${l*.08|0})`:m==='duotono'?`rgb(${BG.map((b,k)=>b+(FG[k]-b)*l/255|0)})`:`hsl(${290-l*.55|0} 100% ${35+l/7|0}%)`;
const each=(E,f)=>{for(let y=0;y<E.rows;y++)for(let x=0;x<E.cols;x++){const i=y*E.cols+x,l=E.lv(i);f(x,y,x*E.cw,y*E.chh,l,colr(E.mode,E.C[i],l,E.fg,x,y),i)}};
const dot=(px,py,r)=>{ctx.beginPath();ctx.arc(px,py,r,0,7);ctx.fill()};
const FX={
 halftone(E){each(E,(x,y,px,py,l,c)=>{ctx.fillStyle=c;dot(px+E.cw/2,py+E.chh/2,l/255*E.cw*.62)})},
 puntos(E){each(E,(x,y,px,py,l,c)=>{if(l<20)return;ctx.fillStyle=c;dot(px+E.cw/2,py+E.chh/2,E.cw*.2+l/255*E.cw*.12)})},
 bloques(E){each(E,(x,y,px,py,l,c)=>{ctx.globalAlpha=E.mode==='mono'?l/255:1;ctx.fillStyle=c;ctx.fillRect(px,py,E.cw-.5,E.chh-.5)});ctx.globalAlpha=1},
 hex(E){const r=E.cw*.62;each(E,(x,y,px,py,l,c)=>{const cx=px+E.cw/2+(y%2?E.cw/2:0),cy=py+E.chh/2;ctx.fillStyle=c;ctx.beginPath();for(let k=0;k<6;k++)ctx[k?'lineTo':'moveTo'](cx+r*Math.cos(k*1.0472+.5236),cy+r*Math.sin(k*1.0472+.5236));ctx.fill()})},
 dither(E){const B=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];each(E,(x,y,px,py,l,c)=>{if(l/255>(B[y%4*4+x%4]+.5)/16){ctx.fillStyle=c;ctx.fillRect(px,py,E.cw,E.chh)}})},
 umbral(E){each(E,(x,y,px,py,l,c)=>{if(l>128){ctx.fillStyle=c;ctx.fillRect(px,py,E.cw,E.chh)}})},
 contorno(E){const{cols,rows}=E,M=new Float32Array(cols*rows);for(let y=1;y<rows-1;y++)for(let x=1;x<cols-1;x++){const i=y*cols+x;M[i]=Math.hypot(E.L[i+1]-E.L[i-1],E.L[i+cols]-E.L[i-cols])}
  each(E,(x,y,px,py,l,c,i)=>{const m=Math.min(255,M[i]*2.5);if(m>40){ctx.globalAlpha=m/255;ctx.fillStyle=c;ctx.fillRect(px,py,E.cw,E.chh)}});ctx.globalAlpha=1},
 pixelsort(E){const{cols,rows}=E,px=(i,x,y)=>{ctx.fillStyle=colr(E.mode,E.C[i],E.lv(i),E.fg,x,y);ctx.fillRect(x*E.cw,y*E.chh,E.cw,E.chh)};
  for(let y=0;y<rows;y++){const id=[...Array(cols).keys()].map(x=>y*cols+x);let s=0;const fl=e=>id.slice(s,e).sort((a,b)=>E.L[a]-E.L[b]).forEach((i,k)=>px(i,s+k,y));
   for(let x=0;x<cols;x++){const l=E.L[id[x]];if(l<50||l>210){if(x>s)fl(x);px(id[x],x,y);s=x+1}}if(s<cols)fl(cols)}},
 ondas(E){ctx.lineWidth=Math.max(1,E.chh*.14);ctx.lineCap='round';for(let y=0;y<E.rows;y++){let a=0,b=0;for(let x=0;x<E.cols;x++){const i=y*E.cols+x,l=E.lv(i),X=x*E.cw,Y=y*E.chh+E.chh/2+Math.sin(x*.8+T*4+y*.7)*l/255*E.chh*.9;
   if(x){ctx.strokeStyle=colr(E.mode,E.C[i],l,E.fg,x,y);ctx.globalAlpha=.25+l/340;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(X,Y);ctx.stroke()}a=X;b=Y}}ctx.globalAlpha=1},
 trama(E){ctx.lineWidth=Math.max(1,E.cw*.08);each(E,(x,y,px,py,l,c)=>{ctx.strokeStyle=c;const w=E.cw,h=E.chh,Ln=(a,b,d,e)=>{ctx.moveTo(px+a*w,py+b*h);ctx.lineTo(px+d*w,py+e*h)};ctx.beginPath();if(l>40)Ln(0,1,1,0);if(l>90)Ln(0,0,1,1);if(l>150)Ln(.5,0,.5,1);if(l>210)Ln(0,.5,1,.5);ctx.stroke()})},
 vhs(E){const W=out.width,H=out.height;ctx.imageSmoothingEnabled=true;ctx.drawImage(sc,0,0,W,H);const s=ctx.getImageData(0,0,W,H).data,o=new Uint8ClampedArray(s),sh=Math.round(W*.012),cl=x=>Math.min(W-1,Math.max(0,x));let off=0;
  for(let y=0;y<H;y++){if(y%(Math.max(1,H/6|0))===0)off=Math.random()<.4?(Math.random()-.5)*W*.06|0:0;for(let x=0;x<W;x++){const j=(y*W+x)*4;o[j]=s[(y*W+cl(x+sh+off))*4];o[j+1]=s[(y*W+cl(x+off))*4+1];o[j+2]=s[(y*W+cl(x-sh+off))*4+2]}}
  ctx.putImageData(new ImageData(o,W,H),0,0);ctx.fillStyle='rgba(0,0,0,.25)';for(let y=0;y<H;y+=4)ctx.fillRect(0,y,W,2)},
 lineas(E){each(E,(x,y,px,py,l,c)=>{const h=Math.max(.5,l/255*E.chh);ctx.fillStyle=c;ctx.fillRect(px,py+(E.chh-h)/2,E.cw+.5,h)})},
 rombos(E){each(E,(x,y,px,py,l,c)=>{const r=l/255*E.cw*.7,cx=px+E.cw/2,cy=py+E.chh/2;ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(cx,cy-r);ctx.lineTo(cx+r,cy);ctx.lineTo(cx,cy+r);ctx.lineTo(cx-r,cy);ctx.fill()})},
 cruces(E){ctx.lineWidth=Math.max(1,E.cw*.14);ctx.lineCap='round';each(E,(x,y,px,py,l,c)=>{if(l<25)return;const r=l/255*E.cw*.4,cx=px+E.cw/2,cy=py+E.chh/2;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(cx-r,cy-r);ctx.lineTo(cx+r,cy+r);ctx.moveTo(cx+r,cy-r);ctx.lineTo(cx-r,cy+r);ctx.stroke()})},
 poster(E){each(E,(x,y,px,py,l,c,i)=>{const q=Math.round(l/255*3)/3*255;ctx.fillStyle=colr(E.mode,E.C[i].map(u=>Math.round(u/255*3)/3*255),q,E.fg,x,y);ctx.fillRect(px,py,E.cw+.5,E.chh+.5)})},
 lluvia(E){const G='ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿ0123456789',tail=14;ctx.font=`${E.fs}px "IBM Plex Mono",monospace`;ctx.textBaseline='top';
  each(E,(x,y,px,py,l)=>{const v0=.6+(x*7919%13)/10,d=((T*v0*8+(x*131%97))%(E.rows+tail))-y;if(d<0||d>tail)return;const b=(1-d/tail)*(.25+.75*l/255);
   ctx.fillStyle=d<1?'#fff':colr(E.mode==='original'?'matrix':E.mode,E.C[y*E.cols+x],b*255,E.fg,x,y);ctx.fillText(G[(x*31+y*17+(T*6|0)*(x+3))%G.length],px,py)})}
};
function post(){
 const W=out.width,H=out.height,sl=v('sl'),vg=v('vg'),gl=v('gl'),gt=v('gt');
 if(gt)for(let k=0;k<gt/8;k++){const y=Math.random()*H|0,h=2+(Math.random()*H*.04|0),o=(Math.random()-.5)*gt*.8;ctx.drawImage(out,0,y,W,h,o,y,W,h)}
 if(gl&&'filter' in ctx){gc=gc||document.createElement('canvas');gc.width=W;gc.height=H;const x=gc.getContext('2d');x.filter=`blur(${gl/6}px)`;x.drawImage(out,0,0);ctx.globalCompositeOperation='lighter';ctx.drawImage(gc,0,0);ctx.globalCompositeOperation='source-over'}
 if(sl){ctx.fillStyle=`rgba(0,0,0,${sl/160})`;for(let y=0;y<H;y+=3)ctx.fillRect(0,y,W,1)}
 if(vg){const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.3,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(0,0,0,${vg/100})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
}

function render(p=1){
 if(!src)return;
 const[w,h]=dims();
 if(!w||!h)return;
 const fx=$('#fx').value,tx=fx==='ascii'||fx==='lluvia',fs=v('fs'),sp=v('sp'),cw=tx?fs*.6+sp:fs*.8+sp,chh=tx?fs+sp:cw,cols=cam?Math.min(v('cols'),150):v('cols'),rows=Math.max(1,Math.round(cols*h/w*cw/chh));
 sc.width=cols;sc.height=rows;drawSrc(sx,cols,rows);
 const d=sx.getImageData(0,0,cols,rows).data,n=cols*rows,L=new Float32Array(n),C=new Array(n);
 const k0=v('ct')*2.55,f=259*(k0+255)/(255*(259-k0)),b=v('br')*2.55,sa=1+v('sa')/100,g=1/v('ga');
 for(let i=0;i<n;i++){
  const y=.299*d[i*4]+.587*d[i*4+1]+.114*d[i*4+2];
  const m=x=>{x=y+(x-y)*sa;x=f*(x-128)+128+b;return Math.max(0,Math.min(255,255*Math.pow(Math.max(0,x)/255,g)))};
  C[i]=[m(d[i*4]),m(d[i*4+1]),m(d[i*4+2])];L[i]=.299*C[i][0]+.587*C[i][1]+.114*C[i][2];
 }
 const ed=v('ed')/100,gr=v('gr')*2.55;
 if(ed){const E=new Float32Array(n);
  for(let y=1;y<rows-1;y++)for(let x=1;x<cols-1;x++){const i=y*cols+x;E[i]=Math.hypot(L[i+1]-L[i-1],L[i+cols]-L[i-cols])*2}
  for(let i=0;i<n;i++)L[i]+=E[i]*ed}
 const bg=$('#bg').value,fg=$('#fg').value,mode=$('#mode').value,inv=$('#inv').checked,cs=$('#cs').value,ph=$('#ph').value||'ASCII',ramp=[...CS[cs]];
 out.width=Math.ceil(cols*cw);out.height=Math.ceil(rows*chh);if(lw!==out.width||lh!==out.height){lw=out.width;lh=out.height;fit();if(cm)cmUpdate()}
 if($('#trn').checked)ctx.clearRect(0,0,out.width,out.height);
 else{ctx.fillStyle=bg;ctx.fillRect(0,0,out.width,out.height)}
 FG=hx(fg);BG=hx(bg);
 if(p<1){ctx.save();ctx.beginPath();ctx.rect(0,0,out.width,out.height*p);ctx.clip()}
 if(fx!=='ascii'){grid=null;FX[fx]({L,C,cols,rows,cw,chh,inv,mode,fg,fs,bg,lv:i=>{const l=Math.max(0,Math.min(255,L[i]+(gr?(Math.random()-.5)*gr:0)));return inv?255-l:l}});
  if(p<1)ctx.restore();post();$('#empty').hidden=true;out.hidden=false;$('#bar').hidden=false;return}
 ctx.font=`${fs}px "IBM Plex Mono",ui-monospace,monospace`;ctx.textBaseline='top';
 const lines=[],colors=[];let k=0;
 for(let y=0;y<rows;y++){let line='';
  for(let x=0;x<cols;x++){
   const i=y*cols+x;let l=L[i]+(gr?(Math.random()-.5)*gr:0);l=Math.max(0,Math.min(255,l));if(inv)l=255-l;
   const q=cs==='frase'?(l>25?ph[k++%ph.length]:' '):ramp[Math.min(ramp.length-1,l/256*ramp.length|0)];
   const col=colr(mode,C[i],l,fg,x,y);line+=q;colors.push(col);
   if(q!==' '&&y<rows*p){ctx.fillStyle=col;ctx.fillText(q,x*cw,y*chh)}
  }lines.push(line)}
 grid={lines,colors,cols,rows,cw,chh,bg,fs};if(p<1)ctx.restore();post();
 $('#empty').hidden=true;out.hidden=false;$('#bar').hidden=false;
}
const sched=()=>{if(pend)return;pend=true;requestAnimationFrame(()=>{pend=false;render()})};

function setSrc(s){
 stopCam();tf={r:0,f:0};src=s;prev=null;setM('img');cm=0;cmUpdate();Z.k=1;zApply();hintTouch();uReset();
 if(s.complete===false)s.onload=()=>render();else render();
}
function load(file){
 if(!file||!file.type.startsWith('image/'))return;
 const im=new Image();im.onload=()=>setSrc(im);im.src=URL.createObjectURL(file);
}
function demo(){
 const c=document.createElement('canvas');c.width=c.height=600;const x=c.getContext('2d');
 const g=x.createRadialGradient(300,260,20,300,300,300);
 g.addColorStop(0,'#fff');g.addColorStop(.35,'#ff7a45');g.addColorStop(.7,'#5b2a86');g.addColorStop(1,'#050510');
 x.fillStyle=g;x.fillRect(0,0,600,600);x.fillStyle='#000';x.font='bold 150px sans-serif';x.textAlign='center';x.fillText('ASCII',300,340);
 setSrc(c);
}
$('#bUp').onclick=$('#bUp2').onclick=()=>$('#file').click();
$('#file').onchange=e=>load(e.target.files[0]);
$('#bDemo').onclick=demo;
const st=$('#stage');
['dragenter','dragover'].forEach(t=>st.addEventListener(t,e=>{e.preventDefault();st.classList.add('drag')}));
['dragleave','drop'].forEach(t=>st.addEventListener(t,e=>{e.preventDefault();st.classList.remove('drag')}));
st.addEventListener('drop',e=>load(e.dataTransfer.files[0]));
addEventListener('paste',e=>{const f=[...e.clipboardData.files][0];if(f)load(f)});

/* cámara en vivo */
function stopCam(){if(cam){cam.getTracks().forEach(t=>t.stop());cam=null}}
function setM(m){if(m==='cam'){cm=0;cmUpdate();Z.k=1;zApply()}st.classList.toggle('live',m==='cam');document.body.classList.toggle('camon',m==='cam');if(m!=='cam')camSheet(0);$('#camui').hidden=$('#rec').hidden=m!=='cam';document.querySelectorAll('#seg button').forEach(b=>b.classList.toggle('on',b.dataset.m===m))}
async function startCam(){
 stopCam();
 try{
  const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:face,width:{ideal:1280}},audio:false});
  const vd=document.createElement('video');vd.srcObject=s;vd.muted=true;vd.playsInline=true;await vd.play();
  if(src&&!src.srcObject)prev=src;cam=s;src=vd;tf={r:0,f:face==='user'?1:0};setM('cam');
  (function lp(){if(cam===s){T=performance.now()/1000*v('spd');render();requestAnimationFrame(lp)}})();
 }catch(e){setM('img');alert('No se pudo acceder a la cámara. Revisa los permisos del navegador.')}
}
function leaveCam(){const was=cam;stopCam();setM('img');if(!was)return;if(prev){src=prev;tf={r:0,f:0};render();loopCheck();uReset()}else{src=null;out.hidden=true;$('#bar').hidden=true;$('#empty').hidden=false}}
function camSheet(on){document.body.classList.toggle('sheet',!!on);$('#bSet').textContent=on?'Listo':'Ajustes'}
$('#bSet').onclick=()=>camSheet(!document.body.classList.contains('sheet'));
$('#bCamE').onclick=startCam;$('#bClose').onclick=leaveCam;
$('#bFlip').onclick=()=>{face=face==='user'?'environment':'user';startCam()};
$('#seg').onclick=e=>{const b=e.target.closest('[data-m]');if(b)b.dataset.m==='cam'?startCam():leaveCam()};
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove('on'),2200)};
$('#bShot').onclick=()=>{
 if(!cam)return;const vd=src,vw=vd.videoWidth,vh=vd.videoHeight,fw=Math.min(1,st.clientWidth/vp.offsetWidth),fh=Math.min(1,st.clientHeight/vp.offsetHeight),sw=Math.round(vw*fw),sh=Math.round(vh*fh),c=document.createElement('canvas');c.width=sw;c.height=sh;c.getContext('2d').drawImage(vd,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,sw,sh);
 const t=tf;stopCam();prev=null;src=c;tf=t;setM('img');cm=0;cmUpdate();uReset();
 $('#flash').classList.add('go');setTimeout(()=>$('#flash').classList.remove('go'),150);render();loopCheck();toast('Foto lista: edítala o guárdala');
};
const xf=()=>{render();if(cm)cmUpdate();uCommit()};$('#bRl').onclick=()=>{tf.r=(tf.r+3)%4;xf()};$('#bRr').onclick=()=>{tf.r=(tf.r+1)%4;xf()};$('#bFl').onclick=()=>{tf.f^=1;xf()};
$('#bExp').onclick=()=>$('#ePng').click();

/* comparar y animar */
/* zoom, desplazar y antes/después */
const vp=$('#vp'),orig=$('#orig'),octx=orig.getContext('2d'),hd=$('#hd'),Z={k:1,x:0,y:0},P=new Map();
let lpT=0,mv=0,tapT=0;const isLive=()=>st.classList.contains('live');
const FULLQ='(max-width:820px),(max-height:520px) and (pointer:coarse)',camFull=()=>isLive()&&matchMedia(FULLQ).matches;
function fit(){const c=getComputedStyle(st),aw=st.clientWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),ah=st.clientHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom),kc=Math.min(aw/out.width,ah/out.height),kv=Math.max(aw/out.width,ah/out.height),k=Math.max(.01,camFull()&&kv<kc*1.5?kv:kc);vp.style.width=out.width*k+'px';vp.style.height=out.height*k+'px'}
function zApply(){const w=vp.offsetWidth,h=vp.offsetHeight;Z.k=Math.min(8,Math.max(1,Z.k));if(Z.k<1.01){Z.k=1;Z.x=Z.y=0}else{Z.x=Math.max(-w*Z.k/2,Math.min(w*Z.k/2,Z.x));Z.y=Math.max(-h*Z.k/2,Math.min(h*Z.k/2,Z.y))}
 vp.style.transform=`translate(${Z.x}px,${Z.y}px) scale(${Z.k})`;vp.style.setProperty('--is',1/Z.k);out.style.imageRendering=orig.style.imageRendering=Z.k>2?'pixelated':'auto';$('#zl').textContent=Math.round(Z.k*100)+'%';st.style.cursor=Z.k>1?'grab':''}
function zoomAt(k2,cx,cy){const r=st.getBoundingClientRect(),px=cx==null?0:cx-(r.left+vp.offsetLeft+vp.offsetWidth/2),py=cy==null?0:cy-(r.top+vp.offsetTop+vp.offsetHeight/2),f=Math.min(8,Math.max(1,k2))/Z.k;Z.x=px-(px-Z.x)*f;Z.y=py-(py-Z.y)*f;Z.k*=f;zApply()}
new ResizeObserver(()=>{fit();zApply()}).observe(st);
function showOrig(){const W=out.width,H=out.height;if(orig.width!==W||orig.height!==H){orig.width=W;orig.height=H}drawSrc(octx,W,H)}
function cmUpdate(){st.dataset.cm=cm;$('#bCmp').classList.toggle('on',cm===1);if(!cm||!src||!out.width)return;showOrig();orig.style.clipPath=cm===1?`inset(0 ${100-sp*100}% 0 0)`:'none';hd.style.left=sp*100+'%'}
function hold(on){if(on&&!held){held=1;prevCm=cm;cm=2;cmUpdate();navigator.vibrate&&navigator.vibrate(8)}else if(!on&&held){held=0;cm=prevCm;cmUpdate()}}
function hintTouch(){if(!hinted&&matchMedia('(pointer:coarse)').matches){hinted=1;setTimeout(()=>toast('Mantén presionada la imagen para ver el original · pellizca para hacer zoom'),500)}}
$('#bCmp').onclick=()=>{cm=cm===1?0:1;sp=.5;cmUpdate()};
hd.onpointerdown=e=>{hd.setPointerCapture(e.pointerId);hd.onpointermove=ev=>{const r=vp.getBoundingClientRect();sp=Math.min(1,Math.max(0,(ev.clientX-r.left)/r.width));cmUpdate()};hd.onpointerup=()=>{hd.onpointermove=hd.onpointerup=null}};
$('#zi').onclick=()=>zoomAt(Z.k*1.4);$('#zo').onclick=()=>zoomAt(Z.k/1.4);$('#zl').onclick=()=>{Z.k=1;zApply()};
const ign=e=>isLive()||out.hidden||e.target.closest('button,#empty,.zoom,.bar,#hd');
st.addEventListener('pointerdown',e=>{lt=e.pointerType;if(ign(e))return;st.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY});
 if(P.size===1){mv=0;if(lt!=='mouse'){clearTimeout(lpT);lpT=setTimeout(()=>{if(P.size===1&&!mv)hold(1)},300)}}else{clearTimeout(lpT);hold(0);mv=1}});
st.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;
 if(P.size===2){const[a,b]=[...P.values()],d0=Math.hypot(a.x-b.x,a.y-b.y);p.x=e.clientX;p.y=e.clientY;const d1=Math.hypot(a.x-b.x,a.y-b.y);Z.x+=dx/2;Z.y+=dy/2;zoomAt(d0>0?Z.k*d1/d0:Z.k,(a.x+b.x)/2,(a.y+b.y)/2);return}
 p.x=e.clientX;p.y=e.clientY;if(Math.hypot(p.x-p.x0,p.y-p.y0)>8){mv=1;clearTimeout(lpT)}
 if(mv&&!held&&Z.k>1){Z.x+=dx;Z.y+=dy;zApply()}});
const up=e=>{if(!P.delete(e.pointerId))return;clearTimeout(lpT);if(held){if(!P.size)hold(0);return}
 if(!mv&&e.type==='pointerup'&&lt!=='mouse'){const t=Date.now();if(t-tapT<300){tapT=0;zoomAt(Z.k>1?1:2.5,e.clientX,e.clientY)}else tapT=t}};
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
st.addEventListener('dblclick',e=>{if(lt==='mouse'&&!ign(e))zoomAt(Z.k>1?1:2.5,e.clientX,e.clientY)});
st.addEventListener('wheel',e=>{if(isLive()||out.hidden)return;e.preventDefault();zoomAt(Z.k*Math.exp(-e.deltaY*(e.ctrlKey?.01:.0018)),e.clientX,e.clientY)},{passive:false});
st.addEventListener('contextmenu',e=>{if(lt!=='mouse')e.preventDefault()});
addEventListener('keydown',e=>{if(!src||isLive()||e.target.closest('input,select,textarea,button'))return;if(e.key==='+'||e.key==='=')zoomAt(Z.k*1.25);else if(e.key==='-')zoomAt(Z.k/1.25);else if(e.key==='0'){Z.k=1;zApply()}else if(e.code==='Space'&&!e.repeat){e.preventDefault();hold(1)}});
addEventListener('keyup',e=>{if(e.code==='Space')hold(0)});
$('#bAnim').onclick=()=>{const t0=performance.now();(function a(t){const p=Math.min(1,(t-t0)/1800);render(p);if(p<1)requestAnimationFrame(a)})(t0)};

/* controles */
document.addEventListener('input',e=>{
 const t=e.target;if(t.type==='range')$('#o_'+t.id).textContent=t.value;
 if(t.id==='cs')$('#phw').hidden=t.value!=='frase';
 if(t.id==='fx'&&['lluvia','ondas','vhs'].includes(t.value))$('#live').checked=true;if(t.closest('aside')){sched();loopCheck()}
});
function apply(o,nc){
 o=Object.assign({},D,o);
 for(const k in o){const el=$('#'+k);if(!el)continue;if(el.type==='checkbox')el.checked=o[k];else el.value=o[k];const op=$('#o_'+k);if(op)op.textContent=o[k]}
 $('#phw').hidden=$('#cs').value!=='frase';render();loopCheck();if(!nc)uCommit();
}
const PR={'Terminal':{cs:'standard',mode:'mono',cols:120},'Matrix':{cs:'binario',mode:'matrix',bg:'#000000',cols:140,gr:10},'Ámbar retro':{cs:'detallado',mode:'ambar',bg:'#140a00',cols:130,gr:15},'Cyberpunk':{cs:'simbolos',mode:'neon',bg:'#07040f',cols:120,ed:40},'Papel':{cs:'detallado',mode:'mono',fg:'#1b1b1b',bg:'#f1ede4',cols:150,inv:true},'Bloques':{cs:'bloques',mode:'original',bg:'#000000',cols:90},'Mosaico grande':{cs:'standard',mode:'original',cols:45,fs:18,sp:2},
'Lluvia digital':{fx:'lluvia',mode:'matrix',bg:'#000000',cols:120,live:true,gl:30},
'Revista':{fx:'halftone',mode:'mono',fg:'#1b1b1b',bg:'#f1ede4',cols:80,fs:12,inv:true},
'Cinta VHS':{fx:'vhs',cols:140,live:true,sl:60,gt:30},
'Pixel art':{fx:'bloques',cols:64,fs:14},
'Game Boy':{fx:'dither',mode:'duotono',fg:'#9bbc0f',bg:'#0f380f',cols:90,fs:8},
'Térmico':{fx:'bloques',mode:'termico',cols:80,fs:10},
'Osciloscopio':{fx:'ondas',mode:'matrix',bg:'#000000',cols:90,live:true,gl:40},
'Grabado':{fx:'trama',mode:'mono',fg:'#1b1b1b',bg:'#f1ede4',cols:80,fs:12,inv:true},
'Neón contorno':{fx:'contorno',mode:'neon',bg:'#05030a',cols:130,gl:50},
'Glitch sort':{fx:'pixelsort',cols:140,fs:6},
'Mosaico hex':{fx:'hex',cols:50,fs:12},
'Arcoíris':{cs:'detallado',mode:'arcoiris',cols:120,live:true,vg:40}};
Object.assign(PR,{'Cianotipo':{fx:'trama',mode:'duotono',fg:'#e8f1ff',bg:'#12307a',cols:90,fs:10},'Punto de cruz':{fx:'cruces',bg:'#f4efe6',cols:70,fs:12},'Rombos neón':{fx:'rombos',mode:'neon',bg:'#07040f',cols:60,fs:14,gl:40},'Escáner':{fx:'lineas',mode:'matrix',bg:'#000000',cols:110,fs:8,sl:40},'Póster pop':{fx:'poster',cols:60,fs:12,ct:20,sa:40},'Braille':{cs:'braille',mode:'mono',cols:140,fs:8},'Sepia dither':{fx:'dither',mode:'duotono',fg:'#f2d9a6',bg:'#2a1708',cols:110,fs:7},'Atardecer':{cs:'bloques',mode:'duotono',fg:'#ffb36b',bg:'#2b1055',cols:100},'Vaporwave':{fx:'puntos',mode:'duotono',fg:'#ff71ce',bg:'#1b0f3b',cols:70,fs:12},'Fuego':{cs:'simbolos',mode:'fuego',bg:'#0a0200',cols:110,gl:30},'Océano':{fx:'lineas',mode:'oceano',bg:'#020b14',cols:100,fs:8}});
let MY={};try{MY=JSON.parse(localStorage.getItem('as_my')||'{}')}catch(e){}
const sv=()=>{try{localStorage.setItem('as_my',JSON.stringify(MY))}catch(e){}};
const tile=(k,p,my)=>`<button class="tile" data-p="${k}" style="--a:${p.bg||'#0b0d10'};--b:${p.fg||'#7d8491'}"><span></span>${k}${my?`<i class="x" data-del="${k}">×</i>`:''}</button>`;
function drawPr(){
 $('#pr').innerHTML=Object.keys(PR).map(k=>tile(k,PR[k])).join('');
 $('#my').innerHTML=Object.keys(MY).map(k=>tile(k,MY[k],1)).join('')||'<p class="hint">Aún no tienes estilos guardados.</p>';
 $('#strip').innerHTML=Object.keys(MY).concat(Object.keys(PR)).map(k=>tile(k,MY[k]||PR[k])).join('');
}
['#pr','#my','#strip'].forEach(q=>$(q).onclick=e=>{const d=e.target.closest('[data-del]');if(d){delete MY[d.dataset.del];sv();drawPr();return}const b=e.target.closest('[data-p]');if(b)apply(MY[b.dataset.p]||PR[b.dataset.p])});
drawPr();
function state(){const o={ph:$('#ph').value};for(const k in D){const el=$('#'+k);if(el)o[k]=el.type==='checkbox'?el.checked:el.type==='range'?+el.value:el.value}return o}
$('#bSave').onclick=()=>{const n=($('#nm').value||'').replace(/[<>"&]/g,'').trim()||'Estilo '+(Object.keys(MY).length+1);MY[n]=state();sv();$('#nm').value='';drawPr();toast('Estilo guardado')};
$('#bReset').onclick=()=>apply({});
const PAL=[['#e6e8ec','#0b0d10'],['#9bbc0f','#0f380f'],['#ffb36b','#2b1055'],['#ff71ce','#1b0f3b'],['#1b1b1b','#f1ede4'],['#7cf7d4','#04201b'],['#ff5a5f','#1a0709'],['#f2d9a6','#2a1708']];
$('#pal').innerHTML=PAL.map((p,i)=>`<button class="sw" data-i="${i}" aria-label="Paleta ${i+1}" style="background:linear-gradient(135deg,${p[1]} 50%,${p[0]} 50%)"></button>`).join('');
$('#pal').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const p=PAL[b.dataset.i];$('#fg').value=p[0];$('#bg').value=p[1];$('#mode').value='duotono';sched();uCommit()};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;document.querySelectorAll('#tabs button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.pane section').forEach(q=>q.hidden=q.dataset.t!==b.dataset.t)};
$('#bRnd').onclick=()=>{
 const pick=a=>a[Math.random()*a.length|0],ks=Object.keys(CS).filter(k=>k!=='frase');
 const fx=pick(Object.keys(FX).concat('ascii'));apply({fx,live:['lluvia','ondas','vhs'].includes(fx),cs:pick(ks),mode:pick(['original','mono','matrix','ambar','neon','termico','arcoiris','duotono']),cols:70+Math.random()*130|0,ed:Math.random()*50|0,gr:Math.random()*30|0,inv:Math.random()<.2,ct:Math.random()*40|0,bg:pick(['#0b0d10','#000000','#12080e','#08121a'])});
};

/* exportar */
const dl=(b,n)=>{const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
$('#ePng').onclick=()=>src&&out.toBlob(b=>dl(b,'ascii-studio.png'));
$('#eTxt').onclick=()=>need()&&dl(new Blob([grid.lines.join('\n')],{type:'text/plain'}),'ascii-studio.txt');
$('#eCp').onclick=async()=>{if(!need())return;try{await navigator.clipboard.writeText(grid.lines.join('\n'));$('#eCp').textContent='¡Copiado!'}catch(e){$('#eCp').textContent='No se pudo copiar'}setTimeout(()=>$('#eCp').textContent='Copiar texto',1500)};
$('#eSvg').onclick=()=>{
 if(!need())return;const e=c=>c==='&'?'&amp;':c==='<'?'&lt;':c==='>'?'&gt;':c;
 let t='';grid.lines.forEach((ln,y)=>{let s='';for(let x=0;x<ln.length;x++){if(ln[x]!==' ')s+=`<tspan x="${(x*grid.cw).toFixed(1)}" fill="${grid.colors[y*grid.cols+x]}">${e(ln[x])}</tspan>`}
  t+=`<text y="${((y+.82)*grid.chh).toFixed(1)}">${s}</text>`});
 const W=Math.ceil(grid.cols*grid.cw),H=Math.ceil(grid.rows*grid.chh);
 dl(new Blob([`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="${grid.bg}"/><g font-family="IBM Plex Mono,monospace" font-size="${grid.fs}" xml:space="preserve">${t}</g></svg>`],{type:'image/svg+xml'}),'ascii-studio.svg');
};

const need=()=>grid||(alert('Este efecto no es de texto. Usa PNG, GIF o video, o cambia a ASCII clásico.'),0);
const prog=t=>$('#st').textContent=t,tick0=()=>new Promise(r=>setTimeout(r));
let raf=0;const tick=ts=>{T=ts/1000*v('spd');render();raf=$('#live').checked?requestAnimationFrame(tick):0};
function loopCheck(){if($('#live').checked&&!raf&&!cam)raf=requestAnimationFrame(tick)}
function gifEnc(W,H,dl){
 const o=[],w=(...a)=>{for(const b of a)o.push(b)},w16=n=>w(n&255,n>>8);
 w(71,73,70,56,57,97);w16(W);w16(H);w(247,0,0);
 for(let i=0;i<256;i++){if(i<216)w((i/36|0)*51,((i/6|0)%6)*51,(i%6)*51);else{const g=Math.round((i-216)/39*255);w(g,g,g)}}
 w(33,255,11,78,69,84,83,67,65,80,69,50,46,48,3,1,0,0,0);
 return{add(d){
  w(33,249,4,0);w16(dl);w(0,0,44);w16(0);w16(0);w16(W);w16(H);w(0,8);
  const n=W*H,ix=new Uint8Array(n);
  for(let i=0;i<n;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];ix[i]=Math.max(r,g,b)-Math.min(r,g,b)<14?216+Math.round((r+g+b)/765*39):36*Math.round(r/51)+6*Math.round(g/51)+Math.round(b/51)}
  let bits=0,nb=0,sz=9,nx=258;const buf=[],dc=new Map(),em=(c,s)=>{bits|=c<<nb;nb+=s;while(nb>=8){buf.push(bits&255);bits>>=8;nb-=8}};
  em(256,sz);let pre=ix[0];
  for(let i=1;i<n;i++){const k=ix[i],key=pre<<8|k,f=dc.get(key);
   if(f!==undefined)pre=f;else{em(pre,sz);if(nx>=(1<<sz)&&sz<12)sz++;if(nx<4096)dc.set(key,nx++);else{em(256,sz);dc.clear();sz=9;nx=258}pre=k}}
  em(pre,sz);em(257,sz);if(nb)buf.push(bits&255);
  for(let i=0;i<buf.length;i+=255){const m=Math.min(255,buf.length-i);o.push(m);for(let j=0;j<m;j++)o.push(buf[i+j])}o.push(0)},
 end(){w(59);return new Blob([new Uint8Array(o)],{type:'image/gif'})}}
}
$('#eGif').onclick=async()=>{
 if(!src)return;const fps=v('fps'),n=Math.round(v('dur')*fps),W=Math.min(out.width,480),H=Math.round(out.height*W/out.width),t=document.createElement('canvas');
 t.width=W;t.height=H;const x=t.getContext('2d',{willReadFrequently:true}),G=gifEnc(W,H,Math.round(100/fps));cancelAnimationFrame(raf);raf=0;
 for(let i=0;i<n;i++){T=i/fps*v('spd');render();x.drawImage(out,0,0,W,H);G.add(x.getImageData(0,0,W,H).data);prog(`Creando GIF ${i+1}/${n}`);await tick0()}
 dl(G.end(),'ascii-studio.gif');prog('Listo: GIF descargado');loopCheck();
};
$('#eVid').onclick=async()=>{
 if(!src)return;if(!window.MediaRecorder)return alert('Tu navegador no permite grabar video.');
 const mt=['video/mp4;codecs=avc1','video/webm;codecs=vp9','video/webm'].find(m=>MediaRecorder.isTypeSupported(m))||'video/webm',ch=[],rec=new MediaRecorder(out.captureStream(30),{mimeType:mt,videoBitsPerSecond:6e6});
 rec.ondataavailable=e=>e.data.size&&ch.push(e.data);const done=new Promise(r=>rec.onstop=r);cancelAnimationFrame(raf);raf=0;rec.start();
 const t0=performance.now(),d=v('dur')*1000;
 await new Promise(res=>{(function a(){const e=performance.now()-t0;T=e/1000*v('spd');render();prog(`Grabando ${Math.min(100,e/d*100|0)}%`);e<d?requestAnimationFrame(a):res()})()});
 rec.stop();await done;dl(new Blob(ch,{type:mt.split(';')[0]}),'ascii-studio.'+(mt.includes('mp4')?'mp4':'webm'));prog('Listo: video descargado');loopCheck();
};

/* deshacer / rehacer (ajustes, estilos y giros del editor ASCII) */
const UH={u:[],r:[],c:null,max:100};
const uSnap=()=>({s:state(),t:{r:tf.r,f:tf.f}}),uSame=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function uBtns(){const a=$('#hUn'),b=$('#hRe');if(a)a.disabled=!UH.u.length;if(b)b.disabled=!UH.r.length}
function uReset(){UH.u=[];UH.r=[];UH.c=uSnap();uBtns()}
function uCommit(){if(!UH.c){UH.c=uSnap();return}const n=uSnap();if(uSame(n,UH.c))return;UH.u.push(UH.c);if(UH.u.length>UH.max)UH.u.shift();UH.r=[];UH.c=n;uBtns()}
function uGo(from,to){if(!from.length||cam)return;to.push(UH.c);UH.c=from.pop();tf={r:UH.c.t.r,f:UH.c.t.f};apply(UH.c.s,1);if(cm)cmUpdate();uBtns()}
const uUndo=()=>uGo(UH.u,UH.r),uRedo=()=>uGo(UH.r,UH.u);
$('#hUn').onclick=uUndo;$('#hRe').onclick=uRedo;
document.addEventListener('change',e=>{if(e.target.closest('aside'))uCommit()});
addEventListener('keydown',e=>{if(!(e.ctrlKey||e.metaKey)||document.querySelector('#pro:not([hidden])')||e.target.closest('input[type=text],textarea'))return;const k=e.key.toLowerCase();if(k==='z'){e.preventDefault();e.shiftKey?uRedo():uUndo()}else if(k==='y'){e.preventDefault();uRedo()}});
uReset();

/* ===== puente con el editor profesional ===== */
window.ASB=window.ASB||{ret:null};
function asciiReturn(){
 if(!window.ASB.ret||out.hidden||!out.width)return;
 const c=document.createElement('canvas');c.width=out.width;c.height=out.height;
 c.getContext('2d').drawImage(out,0,0);
 const f=window.ASB.ret;window.ASB.ret=null;$('#bBack').hidden=true;
 f(c);
}
$('#bBack').onclick=asciiReturn;
