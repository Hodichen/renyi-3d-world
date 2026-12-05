/* 三重漫遊 — 03b-pbr-materials.js
 * 貼圖與材質管理：半寫實 PBR 建築材質（V89 試做）
 * - 全部用程式畫出來（不用下載圖檔，不會載入失敗）：Base Color、Normal Map、Roughness Map
 *   AO 直接烘進 Base Color（磁磚縫、窗角較暗），另在建築底部加接地陰影片。
 * - 共用：同一種材質全城只建一次，mergeStatic 會把同材質同街區合成一個 Draw Call。
 * - 貼圖 1024（平板會自動減半成 512，見 02-textures 的 TEXK／QUALITY.texScale）。
 * - 任何一步出錯就回傳 null，呼叫端會改用原本的單色材質（不會變黑）。
 * 用法：const P=PBRMAT(); P.tile[0] … 由 19-district-osm.js 的 PBLD 使用。
 */
let __PBR=null;
function PBRMAT(){if(__PBR!==null)return __PBR;try{__PBR=buildPBR();}catch(e){console.warn('[三重漫遊] PBR 材質建立失敗，改用原本材質',e);__PBR=false;}return __PBR;}
function pbrNormalFromHeight(hc,strength){const W=hc.width,H=hc.height;const src=hc.getContext('2d').getImageData(0,0,W,H).data;const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');const out=g.createImageData(W,H);const o=out.data;
 const h=(x,y)=>src[(((y+H)%H)*W+((x+W)%W))*4]/255;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(h(x+1,y)-h(x-1,y))*strength,dy=(h(x,y+1)-h(x,y-1))*strength;let nx=-dx,ny=dy,nz=1;const l=Math.hypot(nx,ny,nz);const i=(y*W+x)*4;o[i]=(nx/l*0.5+0.5)*255;o[i+1]=(ny/l*0.5+0.5)*255;o[i+2]=(nz/l*0.5+0.5)*255;o[i+3]=255;}
 g.putImageData(out,0,0);return c;}
function buildPBR(){
 const S0=Math.max(256,Math.round((isTouch?512:1024)*Math.min(1,QUALITY.texScale||1)));/* 電腦 1024、平板 512、低畫質再減半 */
 const cv=()=>{const c=document.createElement('canvas');c.width=c.height=S0;return c;};
 const asTex=(c,rep=true,srgb=false)=>{const t=new THREE.CanvasTexture(c);if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=ANISO;if(srgb)t.encoding=THREE.sRGBEncoding;return t;};
 // 天空反射（玻璃、金屬用）：漸層天空做成 PMREM 環境貼圖
 let env=null;try{const e=document.createElement('canvas');e.width=256;e.height=128;const g=e.getContext('2d');const gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#8fb3d9');gr.addColorStop(0.48,'#dfe8ee');gr.addColorStop(0.52,'#8a8780');gr.addColorStop(1,'#55524c');g.fillStyle=gr;g.fillRect(0,0,256,128);
  const et=new THREE.CanvasTexture(e);et.mapping=THREE.EquirectangularReflectionMapping;const pm=new THREE.PMREMGenerator(renderer);env=pm.fromEquirectangular(et).texture;pm.dispose();et.dispose();}catch(_){env=null;}
 // ---- 外牆磁磚（3 種：米色二丁掛、粉褐二丁掛、灰洗石）----
 const tileSet=(base,vary,tw,th,grout,streak)=>{const C=cv(),Hc=cv(),Rc=cv();const g=C.getContext('2d'),h=Hc.getContext('2d'),r=Rc.getContext('2d');const s=S0/1024;
  g.fillStyle=grout;g.fillRect(0,0,S0,S0);h.fillStyle='#000';h.fillRect(0,0,S0,S0);r.fillStyle='#f0f0f0';r.fillRect(0,0,S0,S0);
  const TW=tw*s,TH=th*s,G=Math.max(1,3*s);let row=0;
  for(let y=0;y<S0;y+=TH,row++)for(let x=-(row%2)*TW/2;x<S0;x+=TW){const v=vary[(Math.random()*vary.length)|0];g.fillStyle=v;g.fillRect(x+G/2,y+G/2,TW-G,TH-G);
   g.fillStyle='rgba(255,255,255,0.07)';g.fillRect(x+G/2,y+G/2,TW-G,(TH-G)*0.35);h.fillStyle='#b8b8b8';h.fillRect(x+G,y+G,TW-2*G,TH-2*G);h.fillStyle='#c8c8c8';h.fillRect(x+G*1.6,y+G*1.6,TW-3.2*G,TH-3.2*G);r.fillStyle='#707070';r.fillRect(x+G/2,y+G/2,TW-G,TH-G);}
  if(streak){for(let i=0;i<22;i++){const x=Math.random()*S0,w=(6+Math.random()*26)*s,l=(80+Math.random()*420)*s,y0=Math.random()*S0;const gr=g.createLinearGradient(0,y0,0,y0+l);gr.addColorStop(0,'rgba(40,36,30,0.28)');gr.addColorStop(1,'rgba(40,36,30,0)');g.fillStyle=gr;g.fillRect(x,y0,w,l);r.fillStyle='rgba(255,255,255,0.25)';r.fillRect(x,y0,w,l*0.6);}
   for(let i=0;i<2500;i++){g.fillStyle=`rgba(${Math.random()<0.5?'0,0,0':'255,255,255'},${Math.random()*0.06})`;g.fillRect(Math.random()*S0,Math.random()*S0,2*s,2*s);}}
  const map=asTex(C,true,false),nrm=asTex(pbrNormalFromHeight(Hc,2.2)),rough=asTex(Rc);
  return new THREE.MeshStandardMaterial({map,normalMap:nrm,normalScale:new THREE.Vector2(0.9,0.9),roughnessMap:rough,roughness:1,metalness:0,envMap:env,envMapIntensity:0.35});};
 const tile=[tileSet('#d9cdb4',['#dccfb6','#d5c8ad','#e0d4bc','#cfc2a6','#d8cbb0'],60,20,'#a49a88',true),
             tileSet('#b98a72',['#b88870','#c29179','#ad7f68','#b58670','#a97c66'],60,20,'#8a7666',true),
             tileSet('#a9a8a2',['#aaa9a3','#a3a29b','#b1b0aa','#9e9d96'],128,128,'#8f8e88',true)];
 // ---- 水泥（柱子、女兒牆、樓梯間）----
 const conc=(()=>{const C=cv(),Hc=cv(),g=C.getContext('2d'),h=Hc.getContext('2d');g.fillStyle='#b9b5ac';g.fillRect(0,0,S0,S0);h.fillStyle='#808080';h.fillRect(0,0,S0,S0);
  for(let i=0;i<9000;i++){const x=Math.random()*S0,y=Math.random()*S0,a=Math.random()*0.12;g.fillStyle=`rgba(${Math.random()<0.5?'60,56,50':'240,236,228'},${a})`;g.fillRect(x,y,3,3);h.fillStyle=`rgba(${Math.random()<0.5?'0,0,0':'255,255,255'},0.3)`;h.fillRect(x,y,2,2);}
  for(let i=0;i<14;i++){const x=Math.random()*S0,l=Math.random()*S0*0.6;const gr=g.createLinearGradient(0,0,0,l);gr.addColorStop(0,'rgba(50,46,40,0.25)');gr.addColorStop(1,'rgba(50,46,40,0)');g.fillStyle=gr;g.fillRect(x,0,8+Math.random()*20,l);}
  return new THREE.MeshStandardMaterial({map:asTex(C),normalMap:asTex(pbrNormalFromHeight(Hc,1.2)),roughness:0.92,metalness:0,envMap:env,envMapIntensity:0.2});})();
 // ---- 鐵皮浪板（遮雨棚、鐵捲門）----
 const corr=(col)=>{const C=cv(),Hc=cv(),g=C.getContext('2d'),h=Hc.getContext('2d');for(let x=0;x<S0;x++){const v=Math.sin(x/S0*Math.PI*2*32);h.fillStyle=`rgb(${(v*0.5+0.5)*255|0},0,0)`;h.fillRect(x,0,1,S0);}
  g.fillStyle=col;g.fillRect(0,0,S0,S0);for(let x=0;x<S0;x+=S0/32){g.fillStyle='rgba(0,0,0,0.12)';g.fillRect(x,0,S0/64,S0);}for(let i=0;i<40;i++){g.fillStyle='rgba(120,70,40,0.12)';g.fillRect(Math.random()*S0,Math.random()*S0,6,30+Math.random()*80);}
  return new THREE.MeshStandardMaterial({map:asTex(C),normalMap:asTex(pbrNormalFromHeight(Hc,3)),roughness:0.55,metalness:0.55,envMap:env,envMapIntensity:0.6});};
 // ---- 鐵窗（鏤空鐵條，alphaTest）----
 const cage=(()=>{const C=cv(),g=C.getContext('2d');g.clearRect(0,0,S0,S0);g.fillStyle='#2e3236';const s=S0/1024;for(let x=0;x<S0;x+=48*s)g.fillRect(x,0,7*s,S0);for(let y=0;y<S0;y+=256*s)g.fillRect(0,y,S0,10*s);g.strokeStyle='#2e3236';g.lineWidth=5*s;for(let x=0;x<S0;x+=192*s){g.beginPath();g.arc(x+96*s,128*s,60*s,0,Math.PI*2);g.stroke();}
  const t=asTex(C);return new THREE.MeshStandardMaterial({map:t,alphaTest:0.5,transparent:false,side:THREE.DoubleSide,metalness:0.7,roughness:0.45,envMap:env,envMapIntensity:0.5});})();
 // ---- 玻璃、鋁框、不鏽鋼水塔、冷氣 ----
 // 窗玻璃：天空反射漸層＋裡面的窗簾／燈影（不是一片黑）
 const winTex=(lit)=>{const C=document.createElement('canvas');C.width=128;C.height=128;const g=C.getContext('2d');const gr=g.createLinearGradient(0,0,128,128);gr.addColorStop(0,lit?'#f6d9a4':'#9bb4c6');gr.addColorStop(0.55,lit?'#e9b878':'#5d7282');gr.addColorStop(1,lit?'#c98a50':'#3c4a55');g.fillStyle=gr;g.fillRect(0,0,128,128);
  const cc=['#e8e0d0','#d8c8b0','#c8d0d8','#b8a890'][(Math.random()*4)|0];g.fillStyle=cc;g.globalAlpha=lit?0.55:0.7;g.fillRect(0,0,30+Math.random()*20,128);g.fillRect(128-(20+Math.random()*30),0,64,128);g.globalAlpha=0.25;g.fillStyle='#fff';g.beginPath();g.moveTo(40,0);g.lineTo(70,0);g.lineTo(20,128);g.lineTo(-10,128);g.fill();g.globalAlpha=1;g.fillStyle='#8d9296';g.fillRect(62,0,4,128);return asTex(C,false);};
 const glass=new THREE.MeshStandardMaterial({map:winTex(false),metalness:0.15,roughness:0.1,envMap:env,envMapIntensity:0.9});
 const glassLit=nightEmi(new THREE.MeshStandardMaterial({map:winTex(true),metalness:0.05,roughness:0.2,envMap:env,envMapIntensity:0.5,emissive:'#ffd9a0',emissiveMap:winTex(true)}),0.9);
 const alu=new THREE.MeshStandardMaterial({color:'#8d9296',metalness:0.75,roughness:0.38,envMap:env,envMapIntensity:0.7});
 const steel=new THREE.MeshStandardMaterial({color:'#c9cdd1',metalness:0.88,roughness:0.28,envMap:env,envMapIntensity:1});
 const acGrill=(()=>{const C=document.createElement('canvas');C.width=C.height=128;const g=C.getContext('2d');g.fillStyle='#e6e4de';g.fillRect(0,0,128,128);g.fillStyle='#9a9892';for(let y=10;y<118;y+=8)g.fillRect(60,y,60,3);g.strokeStyle='#8a8882';g.lineWidth=3;g.beginPath();g.arc(30,64,22,0,7);g.stroke();
  return new THREE.MeshStandardMaterial({map:asTex(C,false),roughness:0.6,metalness:0.1,envMap:env,envMapIntensity:0.3});})();
 const floorTile=(()=>{const C=cv(),g=C.getContext('2d'),s=S0/1024;for(let y=0;y<S0;y+=128*s)for(let x=0;x<S0;x+=128*s){g.fillStyle=['#a5553f','#9c4e3a','#ad5c45','#8f8a80'][(Math.random()*4)|0];g.fillRect(x,y,128*s,128*s);g.strokeStyle='#6d6a62';g.lineWidth=4*s;g.strokeRect(x,y,128*s,128*s);}
  return new THREE.MeshStandardMaterial({map:asTex(C),roughness:0.75,metalness:0});})();
 // 接地陰影（AO）：中間深、往外淡的方形漸層
 const contact=(()=>{const C=document.createElement('canvas');C.width=C.height=128;const g=C.getContext('2d');const gr=g.createRadialGradient(64,64,20,64,64,64);gr.addColorStop(0,'rgba(0,0,0,0.55)');gr.addColorStop(0.75,'rgba(0,0,0,0.25)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  return new THREE.MeshBasicMaterial({map:asTex(C,false),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});})();
 /*材質的環境反射跟著日出／白天／黃昏／夜晚換（11-light-weather 的 GLASSM）*/try{const L=[glass,glassLit,alu,steel,cage,conc,...tile];if(typeof GLASSM!=='undefined')GLASSM.push(...L);if(typeof envRT!=='undefined'&&envRT)for(const m of L)m.envMap=envRT.texture;}catch(_){}
 return {tile,conc,corrBlue:corr('#4a7fa8'),corrGrey:corr('#9aa0a4'),cage,glass,glassLit,alu,steel,acGrill,floorTile,contact,env};}
window.PBRMAT=PBRMAT;
