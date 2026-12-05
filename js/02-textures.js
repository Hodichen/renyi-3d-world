/* 三重漫遊 — 02-textures.js
 * 貼圖與材質管理：tex()、材質快取、貼圖去重
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  材質與貼圖
// =====================================================================
const MC={};
function M(color,opt){const k=color+(opt?JSON.stringify(opt):'');if(!MC[k])MC[k]=new THREE.MeshLambertMaterial(Object.assign({color},opt||{}));return MC[k];}
function TM(map,opt){return new THREE.MeshLambertMaterial(Object.assign({map},opt||{}));}
const PAINT=(color,extra)=>new THREE.MeshLambertMaterial(Object.assign({color,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4},extra||{}));
function mkTex(c,rep){const t=new THREE.CanvasTexture(c);if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;return t;}
// V58: iPad／手機上大張的程式貼圖用一半解析度（夜間發光圖再減半），顯示卡記憶體少一大半，走動、進店比較不卡
const TEXK=(w,h)=>isTouch&&w*h>=32768?(w*h>=1048576?0.25:0.5):1;/*V63b：iPad 貼圖記憶體不夠時建築會變黑，觸控裝置 256x256 以上就減半*/
const TEXC=new Map(),TXEM=new Map();window.__TEXSTAT={made:0,reused:0};
/*V88：畫出來的貼圖內容一樣就共用同一張（招牌、牆面很多是一模一樣的），省顯示卡記憶體，也讓合併時能併成同一塊*/
function texHash(c){try{const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=2166136261>>>0;for(let i=0;i<d.length;i+=12){h^=d[i]|(d[i+1]<<8)|(d[i+2]<<16);h=Math.imul(h,16777619)>>>0;}return c.width+'x'+c.height+':'+h.toString(36)+':'+d.length;}catch(_){return null;}}
function tex(w,h,draw,rep=true){const k=TEXK(w,h)*(window.QUALITY?QUALITY.texScale:1),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const g=c.getContext('2d',{willReadFrequently:true});if(k!==1)g.scale(k,k);draw(g,w,h);
 const hk=texHash(c);if(hk){const key=hk+(rep?'r':'c');const t0=TEXC.get(key);if(t0){__TEXSTAT.reused++;return t0;}const t=mkTex(c,rep);TEXC.set(key,t);__TEXSTAT.made++;return t;}__TEXSTAT.made++;return mkTex(c,rep);}
function tex2(w,h,draw,rep=true){const k=TEXK(w,h),k2=k<1?k*0.5:1,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=Math.max(1,Math.round(w*k));a.height=Math.max(1,Math.round(h*k));b.width=Math.max(1,Math.round(w*k2));b.height=Math.max(1,Math.round(h*k2));
 const g=a.getContext('2d'),e=b.getContext('2d');if(k!==1)g.scale(k,k);if(k2!==1)e.scale(k2,k2);e.fillStyle='#000';e.fillRect(0,0,w,h);draw(g,e,w,h);return[mkTex(a,rep),mkTex(b,rep)];}
function speckle(g,w,h,n,cols,sz=1,a0=.05,a1=.22){for(let i=0;i<n;i++){g.globalAlpha=R(a0,a1);g.fillStyle=pick(cols);g.fillRect(R(0,w),R(0,h),sz*R(.6,2),sz*R(.6,2));}g.globalAlpha=1;}
function fitText(g,text,maxW,size,weight='900'){let s=size;do{g.font=`${weight} ${s}px ${FONT}`;s-=2;}while(g.measureText(text).width>maxW&&s>8);}
function stains(g,W,H,n,a=.08){for(let i=0;i<n;i++){const x=R(0,W),y=R(0,H*0.7),h=R(20,H);const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,`rgba(40,36,30,${a})`);gr.addColorStop(1,'rgba(40,36,30,0)');g.fillStyle=gr;g.fillRect(x,y,R(2,8),h);}}

const NIGHT_EMI=[];function nightEmi(m,k=1){NIGHT_EMI.push({m,k});m.emissive=new THREE.Color(0,0,0);return m;}
const U_LIT={value:2};
function litMat(map,emi,cx){const m=new THREE.MeshLambertMaterial({map,emissiveMap:emi,emissive:0xffffff});
 m.onBeforeCompile=sh=>{sh.uniforms.uLit=U_LIT;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float aSeed;\nvarying float vSeed;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSeed=aSeed;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vSeed;\nuniform float uLit;').replace('#include <emissivemap_fragment>',
  `#ifdef USE_EMISSIVEMAP
   vec4 emc=texture2D(emissiveMap,vUv);
   vec3 cell=vec3(floor(vUv.x*${cx}.0),floor(vUv.y+0.001),vSeed);
   float hh=fract(sin(dot(cell,vec3(12.9898,78.233,37.719)))*43758.5453);
   float lit=step(uLit,hh);
   vec3 tint=mix(vec3(1.0,0.72,0.42),vec3(0.82,0.9,1.0),step(0.78,fract(hh*7.31)));
   totalEmissiveRadiance*=emc.rgb*lit*tint*(0.5+0.6*fract(hh*3.71));
  #endif`);};
 m.customProgramCacheKey=()=>'lit'+cx;return m;}

// --- 地面
const T_ASPHALT=tex(512,512,(g,w,h)=>{g.fillStyle='#4b4d51';g.fillRect(0,0,w,h);speckle(g,w,h,9000,['#5e6064','#3c3e42','#6c6e71','#333538'],1.5);
 for(let i=0;i<14;i++){g.fillStyle=`rgba(25,25,28,${R(.05,.14)})`;g.beginPath();g.ellipse(R(0,w),R(0,h),R(14,70),R(8,30),R(0,3),0,7);g.fill();}
 for(let i=0;i<6;i++){g.fillStyle=`rgba(80,80,84,${R(.08,.16)})`;g.fillRect(R(0,w),R(0,h),R(40,140),R(30,90));}
 g.strokeStyle='rgba(20,20,22,.45)';g.lineWidth=1.3;for(let i=0;i<9;i++){g.beginPath();let x=R(0,w),y=R(0,h);g.moveTo(x,y);for(let k=0;k<6;k++){x+=R(-18,18);y+=R(-18,18);g.lineTo(x,y);}g.stroke();}});
const T_PUDDLE=tex(512,512,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.filter='blur(6px)';for(let i=0;i<7;i++){const v=RI(40,90);g.fillStyle=`rgb(${v},${v},${v})`;g.beginPath();g.ellipse(R(0,w),R(0,h),R(20,70),R(10,30),R(0,3),0,7);g.fill();}g.filter='none';speckle(g,w,h,3000,['#ddd','#999'],2,.2,.5);});
const T_PAVER=tex(256,256,(g,w,h)=>{g.fillStyle='#6d6a64';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=32)for(let x=0;x<w;x+=32){const red=((x+y)/32)%2===0;g.fillStyle=red?pick(['#a8625a','#9e5a52','#b06a60']):pick(['#9c9a94','#a7a59e','#8f8d87']);g.fillRect(x+1.5,y+1.5,29,29);}speckle(g,w,h,1800,['#000','#fff'],1.2,.03,.1);});
const T_SWALK=tex(256,256,(g,w,h)=>{g.fillStyle='#77756f';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=42)for(let x=0;x<w;x+=42){g.fillStyle=pick(['#a29f98','#9a978f','#aba8a0','#928f88']);g.fillRect(x+1.5,y+1.5,39,39);}speckle(g,w,h,1200,['#000'],1.2,.03,.12);stains(g,w,h,6,.06);});
const T_CONC=tex(256,256,(g,w,h)=>{g.fillStyle='#b3afa5';g.fillRect(0,0,w,h);speckle(g,w,h,3000,['#a19d93','#c3bfb4','#959187'],1.6);g.strokeStyle='rgba(80,75,70,.3)';g.lineWidth=2;g.strokeRect(0,0,w,h);stains(g,w,h,5,.05);});
const T_TERRAZZO=tex(256,256,(g,w,h)=>{g.fillStyle='#c9c4b6';g.fillRect(0,0,w,h);speckle(g,w,h,3000,['#8c8579','#e6e0d2','#6f8a7a','#a8735f'],2,.3,.7);g.strokeStyle='rgba(60,60,50,.35)';g.lineWidth=2;g.strokeRect(1,1,w-2,h-2);});
const T_GRASS=tex(256,256,(g,w,h)=>{g.fillStyle='#55803d';g.fillRect(0,0,w,h);speckle(g,w,h,5000,['#456f32','#6e9a4d','#3a6029','#83a85c','#7b6f45'],2,.2,.5);});
const T_WOOD=tex(128,128,(g,w,h)=>{g.fillStyle='#a3754b';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.strokeStyle=`rgba(80,50,25,${R(.08,.25)})`;g.beginPath();const y=R(0,h);g.moveTo(0,y);g.bezierCurveTo(40,y+R(-6,6),80,y+R(-6,6),w,y+R(-3,3));g.stroke();}});
const T_CORR=tex(64,64,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);for(let x=0;x<w;x+=8){g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x,0,3,h);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x+4,0,2,h);}speckle(g,w,h,80,['#7a5a3a'],2,.1,.3);});
const grassMat=()=>{const t=T_GRASS.clone();t.needsUpdate=true;return TM(t);};

const WET=[];
function stdMat(map,dry=0.95,wet=0.35){const m=new THREE.MeshStandardMaterial({map,roughness:dry,metalness:0,envMapIntensity:0.5});WET.push({m,dry,wet});return m;}
const ROAD=stdMat(T_ASPHALT,0.95,0.16);
const CURB=M('#87857e');
const SW={paver:[CURB,CURB,stdMat(T_PAVER,0.9,0.4),CURB,CURB,CURB],walk:[CURB,CURB,stdMat(T_SWALK,0.92,0.38),CURB,CURB,CURB],conc:[CURB,CURB,stdMat(T_CONC,0.95,0.45),CURB,CURB,CURB]};

// --- 公寓外牆 (6m × 3.2m，兩扇窗)
function glassFill(g,x,y,w,h){const gr=g.createLinearGradient(x,y,x+w*0.7,y+h);gr.addColorStop(0,'#8a9eab');gr.addColorStop(.45,'#4a5c68');gr.addColorStop(1,'#33414b');g.fillStyle=gr;g.fillRect(x,y,w,h);}
function drawWindow(g,e,x,y,w,h,type,base){
 if(type==='balcony'){g.fillStyle='#2f2e2b';g.fillRect(x,y-10,w,h+22);glassFill(g,x+12,y-4,w-24,h*0.8);e.fillStyle='#fff';e.fillRect(x+12,y-4,w-24,h*0.8);
  const lc=['#e8e2d0','#4a77b4','#c95c5c','#f0d36b','#7aa86a','#fff','#333'];for(let i=0;i<7;i++){const lx=x+8+i*(w-16)/7,lh=R(14,32);g.fillStyle=pick(lc);g.fillRect(lx,y+2,(w-16)/8,lh);e.fillStyle='#000';e.fillRect(lx,y+2,(w-16)/8,lh);}
  g.strokeStyle='#777';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y+2);g.lineTo(x+w,y+2);g.stroke();
  g.fillStyle=shade(base,-8);g.fillRect(x-3,y+h*0.5,w+6,h*0.5+12);e.fillStyle='#000';e.fillRect(x-3,y+h*0.5,w+6,h*0.5+12);
  g.fillStyle='#4f7d3e';for(let i=0;i<5;i++){g.beginPath();g.arc(x+R(8,w-8),y+h*0.5,R(4,9),0,7);g.fill();}return;}
 glassFill(g,x,y,w,h);e.fillStyle='#fff';e.fillRect(x+2,y+2,w-4,h-4);
 if(type==='curtain'||rnd()<0.4){const cc=pick(['#e9d9b8','#d8c3d6','#cfdcc9','#efe6d2','#c9b48f']);g.fillStyle=cc;g.globalAlpha=.85;g.fillRect(x+3,y+3,w*R(.25,.45),h-6);g.fillRect(x+w*R(.55,.75),y+3,w*.3,h-6);g.globalAlpha=1;e.fillStyle='#bbb';e.fillRect(x+3,y+3,w*.35,h-6);}
 g.strokeStyle='#bfc3c3';g.lineWidth=4;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.stroke();e.strokeStyle='#000';e.lineWidth=4;e.strokeRect(x,y,w,h);e.beginPath();e.moveTo(x+w/2,y);e.lineTo(x+w/2,y+h);e.stroke();
 if(type==='grille'||type==='rust'){const col=type==='grille'?'#e4e4de':'#8a6248';g.fillStyle='rgba(0,0,0,.28)';g.fillRect(x-7,y+h+2,w+14,6);
  g.strokeStyle=col;g.lineWidth=2.4;e.strokeStyle='#000';e.lineWidth=2.4;
  for(let i=-7;i<=w+7;i+=9){g.beginPath();g.moveTo(x+i,y-9);g.lineTo(x+i,y+h+4);g.stroke();e.beginPath();e.moveTo(x+i,y-9);e.lineTo(x+i,y+h+4);e.stroke();}
  for(const yy of[y-9,y+h*0.35,y+h*0.7,y+h+4]){g.beginPath();g.moveTo(x-7,yy);g.lineTo(x+w+7,yy);g.stroke();}
  g.fillStyle=pick(['#3c6fa8','#9aa3a8','#d6d2c4','#5e8a5b','#b0543f']);g.fillRect(x-11,y-17,w+22,8);}
 g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x-4,y+h,w+8,3);
 for(let i=0;i<3;i++){const sx=x+R(0,w);const gr=g.createLinearGradient(0,y+h,0,y+h+70);gr.addColorStop(0,'rgba(50,44,36,.22)');gr.addColorStop(1,'rgba(50,44,36,0)');g.fillStyle=gr;g.fillRect(sx,y+h+3,R(2,5),70);}
}
const APT_BASES=['#cbbfae','#b5aea2','#d3c3a6','#a7a399','#cfc5b5','#bdb5a8','#d8cdbb','#c1a796','#9ea5a4','#ddd2bf','#b7a38b','#aab0a2','#c9b9b0','#bfc3be'];
const APT_TYPES=[['grille','grille'],['grille','balcony'],['curtain','rust'],['rust','grille'],['balcony','grille'],['grille','curtain'],['rust','rust'],['grille','grille']];
function aptTex(base,types){return tex2(384,205,(g,e,W,H)=>{
 g.fillStyle=base;g.fillRect(0,0,W,H);
 for(let y=0;y<H;y+=5)for(let x=0;x<W;x+=7){if(rnd()<0.35){g.fillStyle=`rgba(${rnd()<.5?0:255},${rnd()<.5?0:255},${rnd()<.5?0:255},.035)`;g.fillRect(x,y,7,5);}}
 g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=1;for(let x=0;x<W;x+=7){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}for(let y=0;y<H;y+=5){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}
 stains(g,W,H,10,.07);
 g.fillStyle=shade(base,-24);g.fillRect(0,H-12,W,12);g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,H-12,W,2);
 const wh=88,ww=124,wy=H-12-56-wh;drawWindow(g,e,30,wy,ww,wh,types[0],base);drawWindow(g,e,228,wy,ww,wh,types[1],base);
});}
const T_SIDE=tex(128,128,(g,w,h)=>{g.fillStyle='#958f84';g.fillRect(0,0,w,h);speckle(g,w,h,1200,['#7a756b','#aca69a'],2);stains(g,w,h,8,.12);});
const T_ROOF=tex(128,128,(g,w,h)=>{g.fillStyle='#87857f';g.fillRect(0,0,w,h);speckle(g,w,h,1400,['#6c6a65','#9f9d96','#5f6e5a','#777'],2);});
const MAT_SIDE=TM(T_SIDE),MAT_ROOF=TM(T_ROOF),MAT_CEIL=M('#cfc9be');
const APT_FAC=[];for(let i=0;i<APT_BASES.length;i++){const[m,e]=aptTex(APT_BASES[i],APT_TYPES[i%APT_TYPES.length]);APT_FAC.push(litMat(m,e,2));}

// --- 一樓 (5m × 3.4m)
function groundTex(kind,base){return tex2(256,174,(g,e,W,H)=>{
 g.fillStyle=base;g.fillRect(0,0,W,H);for(let y=0;y<H;y+=6){g.fillStyle='rgba(0,0,0,.05)';g.fillRect(0,y,W,1);}stains(g,W,H,6,.08);
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,0,W,6);
 if(kind==='shutter'||kind==='shutter2'){const x2=kind==='shutter2'?178:W-10;g.fillStyle='#8f918d';g.fillRect(10,22,x2-10,H-22);for(let y=24;y<H;y+=5){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(10,y,x2-10,1.6);g.fillStyle='rgba(255,255,255,.08)';g.fillRect(10,y+2,x2-10,1);}
   g.fillStyle='#6d6f6b';g.fillRect(10,16,x2-10,8);stains(g,W,H,5,.1);g.fillStyle='#ddd';g.fillRect(x2/2-20,H-60,40,24);g.fillStyle='#c33';g.font=`900 11px ${FONT}`;g.fillText('車庫 請勿停車',x2/2-36,H-44);
   if(kind==='shutter2'){g.fillStyle='#5d2a24';g.fillRect(188,34,58,H-34);g.strokeStyle='#c8b28a';g.lineWidth=2;for(let x=194;x<246;x+=8){g.beginPath();g.moveTo(x,40);g.lineTo(x,H-4);g.stroke();}g.fillStyle='#ffdca0';g.fillRect(208,20,18,8);e.fillStyle='#fff';e.fillRect(208,20,18,8);}
   e.fillStyle='#3a2a18';e.fillRect(10,H-4,x2-10,4);}
 else if(kind==='gate'){g.fillStyle='#d9d3c5';g.fillRect(60,26,136,H-26);g.fillStyle='#2f4b3e';g.fillRect(70,40,116,H-40);g.strokeStyle='#a9b5a6';g.lineWidth=2;for(let x=76;x<186;x+=8){g.beginPath();g.moveTo(x,46);g.lineTo(x,H-6);g.stroke();}
   g.fillStyle='#b9b2a3';for(let i=0;i<4;i++)g.fillRect(10+i*12,70,10,16);g.fillStyle='#ffd9a0';g.fillRect(118,26,20,9);e.fillStyle='#fff';e.fillRect(118,26,20,9);
   for(const px of[22,226]){g.fillStyle='#7a4e32';g.fillRect(px-10,H-26,20,26);g.fillStyle='#4f7d3e';g.beginPath();g.arc(px,H-34,15,0,7);g.fill();}
   g.fillStyle='#55606a';g.fillRect(200,50,46,40);e.fillStyle='#ffd';e.fillRect(202,52,42,36);}
 else if(kind==='shop'){const gr=g.createLinearGradient(0,22,0,H);gr.addColorStop(0,'#f3e5c8');gr.addColorStop(1,'#cdb894');g.fillStyle=gr;g.fillRect(8,22,W-16,H-22);
   for(let s=0;s<3;s++){g.fillStyle='#8b7b66';g.fillRect(16,58+s*32,W-32,3);for(let i=0;i<15;i++){g.fillStyle=pick(['#d94b3d','#3b7dd8','#f1c232','#4caf50','#fff','#8e44ad','#ff8c42']);g.fillRect(18+i*15,58+s*32-R(10,20),R(8,12),R(10,20));}}
   g.strokeStyle='#cfd2d0';g.lineWidth=4;g.strokeRect(8,22,W-16,H-22);g.beginPath();g.moveTo(W/2,22);g.lineTo(W/2,H);g.stroke();
   e.fillStyle='#ffe6b8';e.fillRect(10,24,W-20,H-24);e.strokeStyle='#000';e.lineWidth=4;e.beginPath();e.moveTo(W/2,22);e.lineTo(W/2,H);e.stroke();}
 else if(kind==='eatery'){g.fillStyle='#efdcb8';g.fillRect(8,22,W-16,H-22);g.fillStyle='#b9b3a6';g.fillRect(14,H-50,96,50);for(let i=0;i<3;i++){g.fillStyle='#ccc';g.beginPath();g.ellipse(30+i*30,H-50,12,5,0,0,7);g.fill();}
   g.fillStyle='#c4462f';g.fillRect(8,24,W-16,20);g.fillStyle='#fff';g.font=`900 13px ${FONT}`;g.fillText('滷肉飯 35  肉羹湯 40  燙青菜 35',14,39);
   for(let i=0;i<3;i++){g.fillStyle='#d23c2c';g.fillRect(124+i*42,H-34,30,4);g.fillStyle='#5a3d28';g.fillRect(136+i*42,H-30,4,30);}
   e.fillStyle='#ffd9a0';e.fillRect(10,24,W-20,H-24);}
 else if(kind==='motor'){g.fillStyle='#2b2a28';g.fillRect(8,22,W-16,H-22);for(let i=0;i<4;i++){g.fillStyle=pick(['#c94040','#3d6fb5','#e8e8e8','#222']);g.fillRect(20+i*58,H-48,36,24);g.fillStyle='#111';g.beginPath();g.arc(26+i*58,H-20,9,0,7);g.arc(52+i*58,H-20,9,0,7);g.fill();}
   for(let i=0;i<6;i++){g.strokeStyle='#111';g.lineWidth=5;g.beginPath();g.arc(30+i*12,44,10,0,7);g.stroke();}e.fillStyle='#665544';e.fillRect(10,24,W-20,H-24);}
});}
const GROUND_KINDS=['shutter','shutter','shutter2','gate','gate','shutter2'];
const GBASES=['#bdb3a2','#a9a397','#c7b9a0','#9da09a'];
const GROUND_MATS={};
function groundMat(kind){const base=pick(GBASES);const k=kind+base;if(!GROUND_MATS[k]){const[m,e]=groundTex(kind,base);GROUND_MATS[k]=nightEmi(TM(m,{emissiveMap:e}),kind==='shop'?0.95:kind==='eatery'?0.95:0.4);}return GROUND_MATS[k];}

// --- 招牌
const SIGN_CACHE={};
function signMat(text,bg,fg,vertical,k=1){const key=text+bg+fg+vertical;if(SIGN_CACHE[key])return SIGN_CACHE[key];
 const w=vertical?96:512,h=vertical?384:96;
 const t=tex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.strokeStyle=shade(bg,-30);g.lineWidth=6;g.strokeRect(3,3,w-6,h-6);
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';
  if(vertical){const chars=[...text];const step=Math.min(78,(h-30)/chars.length);g.font=`900 ${Math.min(72,step*0.9)}px ${FONT}`;chars.forEach((c,i)=>g.fillText(c,w/2,15+step*(i+0.5)));}
  else{fitText(g,text,w-40,70);g.fillText(text,w/2,h/2+3);}},false);
 return SIGN_CACHE[key]=nightEmi(new THREE.MeshLambertMaterial({map:t,emissiveMap:t}),k*0.75);}
const SIGN_TEXTS=['自助餐','早餐店','水電行','機車行','藥局','牛肉麵','手搖飲','自助洗衣','牙醫診所','房屋仲介','文具行','五金行','小吃部','美髮','中醫診所','便當','滷肉飯','麵包店','眼鏡行','通訊行','鍋貼水餃','雜貨店','快炒'];
const SIGN_COLS=[['#c0392b','#fff'],['#1f5fa8','#fff'],['#f2c230','#b3261e'],['#ffffff','#c0392b'],['#2e7d4f','#fff'],['#e67e22','#fff'],['#ffffff','#1f5fa8']];

// --- 大樓
function towerTex(frame,glass){return tex2(512,211,(g,e,W,H)=>{g.fillStyle=frame;g.fillRect(0,0,W,H);speckle(g,W,H,700,['#000','#fff'],1.5,.02,.07);
 for(let i=0;i<3;i++){const x=22+i*164,y=20,w=140,h=H-56;const gr=g.createLinearGradient(x,y,x+w,y+h);gr.addColorStop(0,glass[0]);gr.addColorStop(.55,glass[1]);gr.addColorStop(1,glass[0]);g.fillStyle=gr;g.fillRect(x,y,w,h);
  g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.moveTo(x+20,y);g.lineTo(x+60,y);g.lineTo(x+20,y+h);g.lineTo(x-20,y+h);g.fill();
  if(rnd()<.6){g.fillStyle=pick(['#e9dcc0','#d9d0c4','#c8d4dc']);g.globalAlpha=.6;g.fillRect(x+4,y+4,w*.3,h-8);g.globalAlpha=1;}
  g.strokeStyle=shade(frame,-25);g.lineWidth=4;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.stroke();
  e.fillStyle='#fff';e.fillRect(x+3,y+3,w-6,h-6);e.strokeStyle='#000';e.lineWidth=4;e.beginPath();e.moveTo(x+w/2,y);e.lineTo(x+w/2,y+h);e.stroke();}
 g.fillStyle=shade(frame,12);g.fillRect(0,H-36,W,12);g.fillStyle='rgba(200,225,235,.4)';g.fillRect(0,H-70,W,34);e.fillStyle='#000';e.fillRect(0,H-70,W,70);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,H-70,W,3);
 g.fillStyle=shade(frame,-18);g.fillRect(0,H-24,W,24);stains(g,W,H,6,.05);});}
function podiumTex(stone){return tex2(512,448,(g,e,W,H)=>{g.fillStyle=stone;g.fillRect(0,0,W,H);speckle(g,W,H,1400,['#000','#fff'],2,.02,.07);
 for(let y=0;y<H;y+=28){g.fillStyle='rgba(0,0,0,.06)';g.fillRect(0,y,W,2);}
 const gr=g.createLinearGradient(0,H-250,0,H);gr.addColorStop(0,'#38444b');gr.addColorStop(1,'#d9cbb0');g.fillStyle=gr;g.fillRect(60,H-250,W-120,250);
 e.fillStyle='#ffe2b0';e.fillRect(64,H-246,W-128,246);
 g.strokeStyle='#2a2a2a';g.lineWidth=5;g.strokeRect(60,H-250,W-120,250);e.strokeStyle='#000';e.lineWidth=5;for(let x=60;x<W-60;x+=98){g.beginPath();g.moveTo(x,H-250);g.lineTo(x,H);g.stroke();e.beginPath();e.moveTo(x,H-250);e.lineTo(x,H);e.stroke();}
 g.fillStyle=shade(stone,-15);g.fillRect(0,0,60,H);g.fillRect(W-60,0,60,H);g.fillStyle=shade(stone,10);g.fillRect(8,0,44,H);g.fillRect(W-52,0,44,H);
 g.fillStyle=shade(stone,-25);g.fillRect(0,H-290,W,22);
 for(let i=0;i<3;i++){g.fillStyle='#2f3b42';g.fillRect(90+i*130,40,100,110);g.strokeStyle=shade(stone,-30);g.lineWidth=6;g.strokeRect(90+i*130,40,100,110);if(rnd()<.6){e.fillStyle='#fff';e.fillRect(92+i*130,42,96,106);}}});}
const TOWER_V=[{frame:'#d8cbb2',glass:['#6f8da0','#2f4756'],stone:'#cbb89b'},{frame:'#e1ded8',glass:['#7d9cb0','#34505f'],stone:'#bdb8ae'},{frame:'#b9977e',glass:['#6c8796','#2b3e4a'],stone:'#a8836a'},{frame:'#cdd1cf',glass:['#88a7b6','#3b5664'],stone:'#9fa4a2'}];
TOWER_V.forEach(v=>{const[t,te]=towerTex(v.frame,v.glass);const tm=litMat(t,te,3);v.mats=[tm,tm,M(shade(v.frame,-20)),MAT_CEIL,tm,tm];const[p,pe]=podiumTex(v.stone);const pm=nightEmi(TM(p,{emissiveMap:pe}),0.3);v.pod=[pm,pm,M('#9c9a92'),MAT_CEIL,pm,pm];});

