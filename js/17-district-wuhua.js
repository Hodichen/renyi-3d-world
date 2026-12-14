/* 三重漫遊 — 17-district-wuhua.js
 * 建築管理：五華街（照街景）
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// ===== V61：五華街（照使用者 11/25 Google 街景影片＋Google 地點座標；五華街在仁義街西邊約 340m，與富華街／富福街／碧華街交會）=====
// 座標（V62 照地圖比例尺修正，離仁義街約 318m）：五華街中線 x=-318；東側（單號）店面 x≥-307、西側（雙號）x≤-329；北邊 z 為負。所有店家都可以走進去（SHOPIN）。
const WH2={X:-318,FE:-307,FW:-329,AD:2.6,SD:9.6,BD:15,GH:3.54,shops:[]};
(window.__LATE=window.__LATE||[]).push(()=>{
 {const sh=new THREE.Shape();sh.moveTo(-405,-260);sh.lineTo(-174.5,-260);sh.lineTo(-174.5,440);sh.lineTo(-405,440);sh.lineTo(-405,-260);const rm=new THREE.Mesh(new THREE.ShapeGeometry(sh),ROAD);rm.rotation.x=-Math.PI/2;rm.receiveShadow=true;S.add(rm);mapRects.unshift([-405,-460,-174,270,'#55595f']);}
 const{X,FE,FW,AD,SD,BD,GH}=WH2,EI=window.EXTRA_ITEMS,SS=window.SHOP_STYLE;
 const rr=(a,b)=>a+rnd()*(b-a);
 // ---------- 材質 ----------
 const FACM=(base,kind)=>{const[m,e]=tex2(384,205,(g,e,W,H)=>{g.fillStyle=base;g.fillRect(0,0,W,H);
   if(kind==='tile'){g.strokeStyle='rgba(0,0,0,.08)';for(let y=0;y<H;y+=6){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}for(let x=0;x<W;x+=10){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}}
   if(kind==='brick'){for(let y=0;y<H;y+=7)for(let x=((y/7)%2)*9;x<W;x+=18){g.fillStyle=pick(['#a8634a','#8e5040','#b06a50','#9c5a44']);g.fillRect(x,y,16,5);}}
   stains(g,W,H,8,.08);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,H-12,W,12);
   for(const x of[28,214]){const ww=140,wh=96,wy=H-12-52-wh;glassFill(g,x,wy,ww,wh);if(rnd()<0.45){e.fillStyle=pick(['#ffd9a0','#fff1d0']);e.fillRect(x+3,wy+3,ww-6,wh-6);}
    if(rnd()<0.7){g.strokeStyle=pick(['#e8e6de','#9aa3a8','#7a9a7a','#c9c4b8']);g.lineWidth=2;for(let i=x-6;i<x+ww+6;i+=8){g.beginPath();g.moveTo(i,wy-8);g.lineTo(i,wy+wh+8);g.stroke();}g.lineWidth=3;g.strokeRect(x-6,wy-8,ww+12,wh+16);}
    if(rnd()<0.5){g.fillStyle='#e8e8e4';g.fillRect(x+ww-34,wy+wh+12,30,20);g.fillStyle='#777';g.beginPath();g.arc(x+ww-19,wy+wh+22,6,0,7);g.fill();}}},true);return litMat(m,e,2);};
 const FACS=[...APT_FAC,FACM('#c9a19a','tile'),FACM('#d8b8b0','tile'),FACM('#b8a89a','tile'),FACM('#9a5a44','brick'),FACM('#e6e1d6','tile'),FACM('#8a6a5a','tile'),FACM('#cfc6b4','tile')];
 const PINK=APT_FAC.length,PINK2=PINK+1,TAN=PINK+2,BRICK=PINK+3,WHITE=PINK+4,BROWN=PINK+5,BEIGE=PINK+6;
 const SIDEM=M('#9a948a'),ROOFM=M('#77746e'),PIL=M('#d8d3c8'),PILD=M('#8f8a80');
 const ARC=SW.conc;
 // ---------- 招牌 ----------
 const signTex=(o)=>tex(512,96,(g,W,H)=>{g.fillStyle=o.bg;g.fillRect(0,0,W,H);if(o.band){g.fillStyle=o.band;g.fillRect(0,H-14,W,14);}if(o.band2){g.fillStyle=o.band2;g.fillRect(0,0,W,10);}
   if(o.logo){g.fillStyle=o.logoBg||o.fg;g.beginPath();g.arc(48,H/2,30,0,7);g.fill();SH_TXT(g,o.logo,48,H/2+1,30,o.bg,'900','sans-serif');}
   const tx=o.logo?W*0.55:W/2,maxw=o.logo?W*0.78:W*0.92;let fs=Math.min(58,maxw/Math.max(2,o.n.length)*1.05);if(o.sub)fs=Math.min(fs,48);SH_TXT(g,o.n,tx,o.sub?H*0.42:H/2+2,fs,o.fg,'900',o.font||FONT);
   if(o.sub){g.font=`800 16px ${FONT}`;g.fillStyle=o.fg;g.textAlign='center';g.fillText(o.sub,tx,H*0.82);}},false);
 const SIGNS=[];const sgn=(o)=>{const t=signTex(o);return nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),0.55);};
 const vsign=(side,z,y0,len,txt,bg,fg)=>{const t=tex(96,Math.round(96*len/0.9),(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(5,5,W-10,H-10);const n=txt.length,st=(H-20)/n;for(let i=0;i<n;i++)SH_TXT(g,txt[i],W/2,14+st*(i+0.5),Math.min(64,st*0.82),fg);},false);
  const m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),0.5),e=M(bg);const xf=side>0?FE:FW,x1=side>0?xf-1.15:xf+0.25,x2=side>0?xf-0.25:xf+1.15;
  boxR(x1,x2,z-0.09,z+0.09,y0,len,[e,e,e,e,m,m],{cast:false});addLight((x1+x2)/2,y0+len/2,z,'#fff2dc',3,'sign');};
 // ---------- 室內風格（依店家種類） ----------
 const KIT={
  tea:(o,UL)=>({cf:{kind:'none',counterU:[0.3,UL-0.3],counterD:1.5,counterTop:'#b88a55',counter:o.bg,wall:'#f4efe6',floor:'#c9bfae'},deco:{wains:[1.0,o.bg],
    ext:(h,mt)=>{h.B(0.3,UL-0.3,3.4,3.9,0.16,1.0,mt('#d9d6cf'),{col:1});for(let u=0.6;u<UL-0.4;u+=0.55){const p=h.W(u,3.65);cyl(p[0],1.16,p[1],0.12,0.12,0.4,mt(pick(['#c9a46a','#5a3a22','#e8e2d6','#7ab648'])),10);}
     h.B(0.4,UL-0.4,h.DL-0.06,h.DL-0.02,1.4,1.2,SH_IT(tex(256,128,(g,W,H)=>{g.fillStyle=o.bg;g.fillRect(0,0,W,H);for(let i=0;i<8;i++){g.fillStyle=o.fg;g.font=`800 14px ${FONT}`;g.textAlign='left';g.fillText(pick(['珍珠奶茶','四季春','紅茶拿鐵','冬瓜檸檬','烏龍鮮奶','蜂蜜綠茶','多多綠','芒果冰沙']),12+(i%2)*W/2,22+Math.floor(i/2)*26);}},false),0.5));}}}),
  food:(o,UL,DL)=>{const t=[];for(let u=1.2;u<UL-0.9;u+=2.3)for(let d=1.6;d<DL-3.4;d+=2.1)t.push([u,d,o.vi%3===0?4:2]);return{cf:{kind:'none',wall:o.wall||pick(['#f4efe6','#efe6d6','#f6f1e8','#e8dccb']),floor:pick(['#cfc6b6','#b9b2a6','#d9cfbd'])},
    deco:{wains:o.vi%2?[1.0,o.bg]:null,seat:o.seat||pick(['#c0392b','#2a2a2a','#7a4a2a','#d9a24a']),top:pick(['#d2b07a','#e8e2d6','#8a6a4a']),chair:pick(['back','stool','eames']),tables:t,ac:[UL/2],
     art:[['L',DL*0.45,2.1,Math.min(2.4,DL*0.4),0.9,(g,W,H)=>{g.fillStyle=o.bg;g.fillRect(0,0,W,H);SH_TXT(g,o.n,W/2,H/2,Math.min(40,W/o.n.length),o.fg);}]],
     ext:(h,mt)=>{if(o.kit){h.B(0.3,1.8,DL-1.2,DL-0.4,0.16,0.9,mt('#b9bec2',0.3),{col:1});h.C(1.0,1.06,DL-0.8,0.25,0.25,0.3,mt('#8a8f94'),12);}}}};},
  fast:(o,UL,DL)=>{const t=[];for(let u=1.3;u<UL-1;u+=2.2)for(let d=1.5;d<DL-3.4;d+=1.9)t.push([u,d,2]);return{cf:{kind:'none',wall:'#2a2a2c',floor:'#8a7a6a',counterU:[0.4,UL-0.4],counter:'#3a3a3c',counterTop:'#d9a24a',ceil:'#1d1d1f'},
    deco:{track:1,seat:'#d9a24a',top:'#c9a46a',chair:['back','high'],tables:t,bar:[0.3,UL*0.45,'#c9a46a'],art:[['B',UL*0.25,2.3,1.6,1.0,(g,W,H)=>{g.fillStyle='#c8302a';g.fillRect(0,0,W,H);g.fillStyle='#e9a23b';g.beginPath();g.ellipse(W/2,H*0.55,W*0.3,H*0.2,0,0,7);g.fill();g.fillStyle='#6b3a1f';g.fillRect(W*0.2,H*0.6,W*0.6,8);}]]}};},
  optical:(o,UL,DL)=>({cf:{kind:'none',wall:'#f6f6f4',floor:'#d9d6cf',counterU:[UL*0.5,UL-0.4],counterD:DL-2.4},deco:{band:o.bg,
    art:[['L',DL*0.5,1.8,0.8,1.2,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);['E','F P','T O Z','L P E D','P E C F D'].forEach((s,i)=>SH_TXT(g,s,W/2,14+i*20,18-i*2,'#111','900','sans-serif'));}]],
    ext:(h,mt)=>{const gl=new THREE.MeshLambertMaterial({color:'#e6f2f6',transparent:true,opacity:0.3,depthWrite:false});for(const[u1,u2,d]of[[0.25,0.8,1.2],[UL-0.8,UL-0.25,1.2],[UL*0.3,UL*0.6,3.0]]){
      h.B(u1,u2,d,d+(u1<1||u2>UL-1?DL-4:1.6),0.16,0.9,mt('#e8e4dc'),{col:1});h.B(u1,u2,d,d+(u1<1||u2>UL-1?DL-4:1.6),1.06,0.5,gl);
      for(let k=0;k<8;k++){const p=h.W(u1+0.1+rnd()*(u2-u1-0.2),d+0.2+rnd()*((u1<1||u2>UL-1?DL-4:1.6)-0.4));const f=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.04,0.05),M(pick(['#111','#6a3a22','#c9a24a','#2a4a8a'])));f.position.set(p[0],1.1,p[1]);S.add(f);}}
     h.P(UL/2,1.5,DL-0.03,0.9,1.6,new THREE.MeshLambertMaterial({color:'#cfe3ea',emissive:0x1a2a30}),h.RO);}}}),
  pharm:(o,UL,DL)=>({cf:{kind:'grocery',wall:'#fbfbf9',floor:'#e9e9e6',lamp:'#f4fbff',lampCol:'#f2fbff',goodsCols:['#e63946','#ffffff','#3a86ff','#2a9d8f','#f4a261','#e98fb4'],shelfBg:'#f8f8f6'},deco:{band:o.bg,
    art:[['B',UL*0.3,2.5,1.0,1.0,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=o.bg;g.fillRect(W*0.4,H*0.15,W*0.2,H*0.7);g.fillRect(W*0.15,H*0.4,W*0.7,H*0.2);}]],ext:(h,mt)=>{h.B(1.5,2.3,2.2,DL-3.2,0.16,1.5,SH_IT(SH_GOODS(31,4,'#f8f8f6',['#e63946','#3a86ff','#fff','#e98fb4']),0.35),{col:1});}}}),
  bank:(o,UL,DL)=>({cf:{kind:'none',wall:'#f2efe8',floor:'#cfc8bc',counterU:[0.3,UL-0.3],counterD:DL-3.0,counter:'#e8e2d6',counterTop:'#6a4a32'},deco:{band:o.bg,
    ext:(h,mt)=>{const gl=new THREE.MeshLambertMaterial({color:'#e6f2f6',transparent:true,opacity:0.25,depthWrite:false});h.B(0.3,UL-0.3,DL-3.0,DL-2.95,1.16,1.1,gl);
     for(let u=1.0;u<UL-0.5;u+=1.6)h.P(u,2.45,DL-3.0,0.6,0.25,SH_IT(tex(64,24,(g,W,H)=>{g.fillStyle='#111';g.fillRect(0,0,W,H);SH_TXT(g,String(RI(101,199)),W/2,H/2,16,'#ff5a3a','900','sans-serif');},false),1),h.RO);
     for(const u of[0.6,1.5]){h.B(u-0.35,u+0.35,0.3,0.9,0.16,1.6,mt('#4a5a6a'),{col:1});h.P(u,1.2,0.29,0.4,0.3,new THREE.MeshBasicMaterial({color:'#6ab0f0'}),h.RO+Math.PI);}
     for(let d=2.4;d<DL-4;d+=1.2)for(let u=1.2;u<UL-0.6;u+=0.55){h.C(u,0.16,d,0.025,0.025,0.42,mt('#555'),5);h.B(u-0.22,u+0.22,d-0.22,d+0.22,0.44,0.06,mt(o.bg));}}}}),
  phone:(o,UL,DL)=>({cf:{kind:'none',wall:'#fafafa',floor:'#dfe2e4',counterU:[0.4,UL-0.4],counterD:DL-2.4},deco:{band:o.bg,track:1,
    ext:(h,mt)=>{for(let d=1.4;d<DL-3.6;d+=2.0){h.B(UL*0.25,UL*0.75,d,d+1.0,0.16,0.9,mt('#f4f4f2'),{col:1});for(let k=0;k<5;k++){const p=h.W(UL*0.28+k*UL*0.1,d+0.5);const ph=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.012,0.16),M(pick(['#111','#e8e8e8','#c9a24a','#4a6ab0'])));ph.position.set(p[0],1.08,p[1]);S.add(ph);}}
     h.P(0.06,1.9,DL*0.5,2.0,1.1,SH_IT(tex(256,128,(g,W,H)=>{g.fillStyle=o.bg;g.fillRect(0,0,W,H);g.fillStyle='#111';g.fillRect(W*0.6,H*0.15,W*0.18,H*0.75);SH_TXT(g,'新機上市',W*0.3,H*0.4,26,o.fg);SH_TXT(g,'0元起',W*0.3,H*0.72,22,o.fg);},false),0.5),h.RU);}}}),
  clinic:(o,UL,DL)=>({cf:{kind:'none',wall:'#f4f7f6',floor:'#d9e2e0',counterU:[0.3,UL*0.55],counterD:1.8,counter:'#f2f2ee',counterTop:o.bg,uni:'#ffffff'},deco:{band:o.bg,
    art:[['L',DL*0.55,1.9,1.4,1.0,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);SH_TXT(g,'看診時間',W/2,18,18,o.bg);['上午 9:00-12:00','下午 3:00-6:00','晚上 6:30-9:30'].forEach((s,i)=>SH_TXT(g,s,W/2,46+i*20,14,'#333','700'));}]],
    ext:(h,mt)=>{for(let d=3.2;d<DL-1.2;d+=0.6){h.C(UL-0.45,0.16,d,0.025,0.025,0.42,mt('#555'),5);h.B(UL-0.7,UL-0.2,d-0.24,d+0.24,0.44,0.06,mt('#5a8ac8'));}h.P(UL*0.3,1.2,DL-0.03,1.0,2.1,mt('#a8b0b4'),h.RO);
     if(o.dental){const p=h.W(UL*0.35,DL-2.6);const ch=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.15,1.8),M('#5ab0c8'));a.position.y=0.65;a.rotation.x=0.1;ch.add(a);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.18,0.5,10),M('#e8e8e8'));b.position.y=0.3;ch.add(b);const l=new THREE.Mesh(new THREE.SphereGeometry(0.16,10,8),new THREE.MeshBasicMaterial({color:'#fffbe8'}));l.position.set(0,1.8,-0.4);ch.add(l);ch.position.set(p[0],0.16,p[1]);ch.rotation.y=h.RO;S.add(ch);}}}}),
  salon:(o,UL,DL)=>({cf:{kind:'none',wall:'#f6f2ea',floor:'#e2dcd2',counterU:[0.3,1.6],counterD:1.6,uni:'#2d3142'},deco:{band:o.bg,
    ext:(h,mt)=>{const mir=new THREE.MeshLambertMaterial({color:'#cfe3ea',emissive:0x1a2a30});for(let d=2.6;d<DL-1.5;d+=1.6){h.P(UL-0.05,1.6,d,0.9,1.1,mir,h.RU+Math.PI);const p=h.W(UL-0.9,d);cyl(p[0],0.16,p[1],0.12,0.2,0.45,mt('#888'),8);cyl(p[0],0.61,p[1],0.3,0.3,0.12,mt('#2a2a2a',0.1),12);}
     h.B(0.3,1.5,DL-1.0,DL-0.3,0.16,0.85,mt('#f2f2ee'),{col:1});h.C(0.9,1.01,DL-0.65,0.25,0.2,0.08,mt('#2a2a2a'),12);}}}),
  books:(o,UL,DL)=>({cf:{kind:'none',wall:'#f4efe6',floor:'#c9b89a',counterU:[0.3,1.8],counterD:1.6},deco:{band:o.bg,ext:(h,mt)=>{const bk=(s)=>SH_IT(SH_GOODS(s,6,'#5a3a22',['#c0392b','#2a6ab0','#e9a23b','#2a9d8f','#f2f2ee','#6a4c93']),0.3);
     h.B(0,0.45,2.6,DL-0.4,0.16,2.3,bk(41),{col:1});h.B(UL-0.45,UL,0.8,DL-0.4,0.16,2.3,bk(43),{col:1});for(let u=1.6;u<UL-1.2;u+=1.6)h.B(u-0.3,u+0.3,2.8,DL-2.6,0.16,1.6,bk(45+u|0),{col:1});
     h.B(UL*0.4,UL*0.7,1.6,2.3,0.16,0.8,mt('#8a6a4a'),{col:1});}}}),
  lottery:(o,UL,DL)=>SS.lot?{cf:Object.assign({},SS.lot.cf,{counterU:[0.3,UL-0.3]}),deco:SS.lot.deco}:{cf:{},deco:{}},
  betel:(o,UL,DL)=>({cf:{kind:'none',wall:'#f2f2ee',floor:'#cfc8bc',counterU:[0.3,UL-0.3],counterD:1.2,counter:'#e8f2f5',counterTop:'#c9ced2',uni:'#2d3142'},deco:{freezers:[[UL*0.5,DL-1.0,UL-0.8,0]],band:o.bg}}),
  conv:(o,UL,DL)=>({cf:{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6',lamp:'#f4fbff',lampCol:'#f2fbff',goodsCols:['#f58220','#008061','#e5202e','#ffd23f','#3a86ff']},deco:{bar:[0.3,Math.min(2.6,UL*0.4),'#b88a55'],freezers:[[UL*0.5,DL-1.2,UL-1.4,0]],band:o.bg}}),
  market:(o,UL,DL)=>({cf:{kind:'grocery',wall:'#f7f7f5',floor:'#dcdcd8',lamp:'#f4fbff',lampCol:'#f2fbff',goodsCols:['#e5202e','#f58220','#1f5fa8','#2a9d8f','#ffd23f','#ffffff']},deco:{band:o.bg,freezers:[[UL*0.7,2.4,DL-5,1]],ext:(h,mt)=>{for(let u=1.6;u<UL*0.55;u+=1.7)h.B(u-0.35,u+0.35,2.2,DL-3.0,0.16,1.6,SH_IT(SH_GOODS(51+u|0,4,'#f4f4f2'),0.35),{col:1});}}}),
  clothes:(o,UL,DL)=>({cf:{kind:'none',wall:'#f6f3ee',floor:'#d9cfbd',counterU:[UL-1.8,UL-0.3],counterD:DL-2.0},deco:{band:o.bg,ext:(h,mt)=>{for(let d=1.2;d<DL-2.6;d+=1.3){const p1=h.W(0.6,d),p2=h.W(UL-2.2,d);h.B(0.6,UL-2.2,d-0.02,d+0.02,1.45,0.04,mt('#8a8f94'));
     for(let u=0.7;u<UL-2.3;u+=0.18){const c=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.7,0.42),M(pick(['#c0392b','#f2f2ee','#2a2a2a','#3a6ab0','#e9a23b','#7a9a7a','#e98fb4'])));const p=h.W(u,d);c.position.set(p[0],1.05,p[1]);c.rotation.y=h.RU;S.add(c);}}
     h.B(0,0.4,0.6,DL-0.4,0.16,2.0,SH_IT(SH_GOODS(61,5,'#f2efe8',['#c0392b','#f2f2ee','#2a2a2a','#3a6ab0','#e9a23b']),0.3),{col:1});}}}),
  laundry:(o,UL,DL)=>({cf:{kind:'none',wall:'#eef4f8',floor:'#d9e2e8',counterU:[0.3,1.3],counterD:1.2},deco:{band:o.bg,ext:(h,mt)=>{for(let d=1.6;d<DL-0.6;d+=0.9)for(const u of[UL-0.45]){h.B(u-0.42,u+0.42,d-0.4,d+0.4,0.16,0.9,mt('#f4f4f2'),{col:1});const p=h.W(u-0.43,d);const c=new THREE.Mesh(new THREE.CircleGeometry(0.24,16),new THREE.MeshLambertMaterial({color:'#9fc6e8',emissive:0x223344}));c.position.set(p[0],0.6,p[1]);c.rotation.y=h.RU+Math.PI;S.add(c);}
     for(let d=2;d<DL-1;d+=0.6){h.C(0.4,0.16,d,0.025,0.025,0.42,mt('#555'),5);h.B(0.18,0.62,d-0.22,d+0.22,0.44,0.06,mt('#f2c12e'));}}}}),
  school:(o,UL,DL)=>{const t=[];for(let u=1.2;u<UL-0.8;u+=2.0)for(let d=1.8;d<DL-2.6;d+=1.5)t.push([u,d,2,'back']);return{cf:{kind:'none',wall:o.wall||'#f2e6a8',floor:'#e2dcd0',counterU:[0.3,UL*0.4],counterD:1.6,counter:o.bg},deco:{wains:[1.0,o.bg],seat:'#2f6fd6',top:'#f2f2ee',tw:1.4,td:0.5,tables:t,
    art:[['B',UL*0.6,1.8,Math.min(4,UL*0.7),1.2,(g,W,H)=>{g.fillStyle='#f6f6f4';g.fillRect(0,0,W,H);g.strokeStyle='#9aa0a6';g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);SH_TXT(g,o.board||'Unit 5  Animals',W/2,H*0.35,22,'#1f5fa8','800','sans-serif');SH_TXT(g,o.board2||'cat  dog  bird',W/2,H*0.7,20,'#c0392b','800','sans-serif');}]]}};},
  kinder:(o,UL,DL)=>{const t=[];for(let u=1.2;u<UL-0.8;u+=1.8)for(let d=2.2;d<DL-2.2;d+=1.6)t.push([u,d,4,'stool']);return{cf:{kind:'none',wall:'#fff4d6',floor:'#9ac86a',counterU:[0.3,UL*0.35],counterD:1.4,counter:o.bg},deco:{wains:[1.0,'#7ab6e8','#f2c12e'],seat:pick(['#e63946','#2a9d8f','#f4a261']),top:'#f6e7a8',tw:0.9,td:0.9,tables:t,
    art:[['L',DL*0.5,1.8,2.4,1.0,(g,W,H)=>{const c=['#e63946','#f4a261','#f2c12e','#2a9d8f','#3a86ff','#8a5ab0'];c.forEach((x,i)=>{g.fillStyle=x;g.fillRect(i*W/6,0,W/6,H);});SH_TXT(g,'A B C 1 2 3',W/2,H/2,26,'#fff','900','sans-serif');}]],
    ext:(h,mt)=>{for(let k=0;k<6;k++){const p=h.W(UL-0.6,1.2+k*0.5);const b=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,0.3),M(pick(['#e63946','#2a9d8f','#f4a261','#f2c12e'])));b.position.set(p[0],0.31+(k%2)*0.3,p[1]);S.add(b);}}}};},
  pet:(o)=>({cf:{kind:'pet',wall:'#fff6e8',floor:'#d9cfbd'},deco:{band:o.bg}}),
  deli:(o,UL,DL)=>({cf:{kind:'none',wall:'#2a2420',floor:'#6a5a4a',counterU:[0.3,UL-0.3],counterD:1.4,counter:'#1d1d1f',counterTop:'#b9bec2',uni:'#f4f1ea'},deco:{band:'#c9a24a',
    ext:(h,mt)=>{for(let u=0.5;u<UL-0.4;u+=0.45){const p=h.W(u,1.75);const tr=new THREE.Mesh(new THREE.BoxGeometry(0.38,0.06,0.3),M(pick(['#6a3a1a','#8a4a22','#c9a46a','#3a2a1a','#e9d6a0'])));tr.position.set(p[0],1.16,p[1]);S.add(tr);}
     for(let d=4;d<DL-1;d+=2.2)for(let u=1.2;u<UL-0.8;u+=2.2){h.B(u-0.4,u+0.4,d-0.35,d+0.35,0.74,0.05,mt('#8a6a4a'),{col:1});h.B(u-0.04,u+0.04,d-0.04,d+0.04,0.16,0.58,mt('#222'));}}}}),
  office:(o,UL,DL)=>({cf:{kind:'none',wall:'#f2efe8',floor:'#cfc8bc',counterU:[0.3,UL*0.6],counterD:DL-3,counterTop:'#6a4a32'},deco:{band:o.bg,art:[['B',UL*0.5,2.2,2.0,0.9,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);SH_TXT(g,o.n,W/2,H*0.4,22,o.bg);SH_TXT(g,'為民服務',W/2,H*0.75,16,'#333','700');}]],
    ext:(h,mt)=>{for(let d=1.8;d<DL-4;d+=1.6){h.B(UL*0.3,UL*0.7,d,d+0.8,0.74,0.05,mt('#8a6a4a'),{col:1});h.B(UL*0.5-0.04,UL*0.5+0.04,d+0.36,d+0.44,0.16,0.58,mt('#222'));}}}}),
  scooter:(o,UL,DL)=>({cf:{kind:'none',wall:'#e6e3dc',floor:'#8f9196',counterU:[UL-2.0,UL-0.3],counterD:DL-2.2,counter:'#5a5d60',counterTop:'#3a3f44'},deco:{band:o.bg,ext:(h,mt)=>{for(let i=0;i<3;i++){const p=h.W(0.9,1.5+i*1.5);decorScooter(p[0],p[1],h.RO+Math.PI/2);}for(let k=0;k<4;k++){const q=h.W(UL-0.35,1.2+k*0.75);cyl(q[0],0.16,q[1],0.32,0.32,0.22,mt('#2a2a2a'),14);}}}}),
 };
 const MENU={
  tea:[['珍','珍珠奶茶',55,'招牌・半糖少冰','food'],['四','四季春青茶',35,'清爽','food'],['拿','紅茶拿鐵',60,'奶香','food'],['檸','冬瓜檸檬',50,'酸甜','food'],['烏','烏龍鮮奶',65,'濃郁','food'],['冰','芒果冰沙',70,'夏季限定','food']],
  food:[['飯','招牌便當',95,'主菜三配菜','food'],['麵','乾麵',45,'淋肉燥','food'],['湯','餛飩湯',40,'鮮肉餛飩','food'],['菜','燙青菜',35,'地瓜葉','food'],['蛋','滷蛋',15,'入味','food']],
  fast:[['堡','大麥克堡',85,'雙層牛肉','food'],['雞','麥香雞',55,'經典','food'],['薯','薯條',45,'現炸','food'],['塊','雞塊',60,'6 塊','food'],['可','可樂',35,'冰涼','food'],['咖','美式咖啡',45,'跑步加速 90 秒・收進背包','run']],
  optical:[['配','配眼鏡',1800,'免費驗光','svc'],['隱','隱形眼鏡',650,'月拋一盒・收進背包','item'],['墨','太陽眼鏡',990,'收進背包','item'],['洗','清洗眼鏡',0,'免費','svc']],
  pharm:[['感','感冒藥',150,'收進背包','item'],['維','維他命C',299,'收進背包','item'],['口','口罩一盒',99,'收進背包','item'],['OK','OK繃',45,'收進背包','item'],['眼','眼藥水',120,'收進背包','item'],['面','面膜',199,'收進背包','item']],
  bank:[['存','存錢',0,'存進帳戶','svc'],['換','換零錢',0,'找零','svc'],['匯','匯款',30,'手續費','svc'],['卡','辦金融卡',100,'工本費','svc']],
  phone:[['機','新手機',12900,'收進背包','item'],['殼','手機殼',390,'收進背包','item'],['膜','保護貼',300,'現場貼好','svc'],['充','充電線',290,'收進背包','item'],['門','門號續約',0,'送好禮','svc']],
  clinic:[['掛','掛號看診',150,'看醫生','svc'],['藥','領藥',0,'照處方','svc'],['針','打流感疫苗',0,'公費','svc']],
  salon:[['剪','剪髮',250,'剪完變清爽','svc'],['洗','洗頭',150,'舒服','svc'],['染','染髮',800,'換個髮色','svc']],
  books:[['書','小說',280,'收進背包','item'],['漫','漫畫',110,'收進背包','item'],['筆','原子筆',15,'收進背包','item'],['本','筆記本',45,'收進背包','item'],['玩','桌遊',590,'收進背包','item']],
  betel:[['檳','檳榔',100,'一包','item'],['菸','香菸',125,'限成年','item'],['飲','提神飲料',35,'收進背包','item'],['水','礦泉水',20,'收進背包・解渴','item']],
  market:[['米','白米',199,'收進背包','item'],['蛋','雞蛋一盒',75,'收進背包','item'],['奶','鮮奶',95,'收進背包','item'],['麵','泡麵',35,'收進背包','item'],['果','水果',99,'收進背包','item'],['紙','衛生紙',179,'收進背包','item']],
  clothes:[['襪','襪子',99,'三雙一組・收進背包','item'],['褲','四角褲',150,'收進背包','item'],['衣','T恤',290,'收進背包','item'],['外','外套',890,'收進背包','item']],
  laundry:[['洗','洗衣',40,'一次','svc'],['烘','烘衣',30,'十分鐘','svc'],['精','洗衣精',20,'一包','item']],
  school:[['英','英文課',3200,'一個月','svc'],['數','數學課',2800,'一個月','svc'],['安','課後安親',4500,'寫完作業再回家','svc']],
  kinder:[['參','參觀教室',0,'歡迎參觀','svc'],['報','報名',3000,'註冊費','svc']],
  pet:[['飼','飼料',450,'收進背包','item'],['罐','罐頭',45,'收進背包','item'],['洗','寵物洗澡',500,'毛孩變香香','svc'],['玩','逗貓棒',99,'收進背包','item']],
  deli:[['滷','滷味拼盤',120,'夾到碗裡','food'],['豆','豆干',30,'入味','food'],['鴨','鴨翅',45,'辣味','food'],['海','海帶',20,'','food']],
  office:[['問','問里長',0,'有事好商量','svc'],['證','開證明',0,'','svc']],
  scooter:[['油','換機油',250,'機車保養一下','svc'],['胎','補胎',150,'快速修好','svc'],['帽','安全帽',600,'收進背包','item']],
  lottery:[['刮','刮刮樂',100,'試試手氣・收進背包','item'],['樂','大樂透',50,'收進背包','item'],['運','運動彩券',100,'猜比賽・收進背包','item']]};
 // ===== V64：五華街 惠文(207)～惠文(149) 照 Google 街景（使用者 11/28 截圖）=====
 const FP=(z,y,w,h,mat,dx=0)=>vplane(FE-0.06-dx,y,z,w,h,mat,-Math.PI/2);
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const TXA=(w,h,draw)=>new THREE.MeshLambertMaterial({map:tex(w,h,draw,false),transparent:true,alphaTest:0.35,side:THREE.DoubleSide});
 const FAC64=(base,kind)=>{const[m,e]=tex2(384,205,(g,e,W,H)=>{g.fillStyle=base;g.fillRect(0,0,W,H);
   g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=1;for(let y=0;y<H;y+=5){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}for(let x=0;x<W;x+=9){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}
   stains(g,W,H,8,.08);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,H-10,W,10);
   if(kind==='vent'){for(const x of[36,256]){g.fillStyle='#e8e6e0';g.fillRect(x,40,92,112);for(let y=46;y<146;y+=7){g.fillStyle='#a9a69e';g.fillRect(x+6,y,80,3);}g.strokeStyle='#4a4542';g.lineWidth=4;g.strokeRect(x,40,92,112);}
    g.fillStyle='#a8452e';g.fillRect(150,62,84,62);for(let r=0;r<4;r++)for(let c=0;c<6;c++){g.fillStyle='#4a1a10';g.beginPath();g.arc(158+c*13.5,70+r*14,4,0,7);g.fill();}}
   if(kind==='granite'){for(const x of[18,200]){glassFill(g,x,50,166,95);if(rnd()<0.45){e.fillStyle='#ffe2b0';e.fillRect(x+3,53,160,89);}g.strokeStyle='#d8d0cc';g.lineWidth=5;g.strokeRect(x,50,166,95);}}
   if(kind==='cage'||kind==='cream'){for(const x of[30,215]){const ww=140,wy=50,wh=98;glassFill(g,x,wy,ww,wh);if(rnd()<0.4){e.fillStyle='#ffd9a0';e.fillRect(x+3,wy+3,ww-6,wh-6);}
     g.strokeStyle=kind==='cage'?'#e8e6de':'#3a3a38';g.lineWidth=2;for(let i=x-8;i<x+ww+8;i+=7){g.beginPath();g.moveTo(i,wy-10);g.lineTo(i,wy+wh+6);g.stroke();}g.lineWidth=3;g.strokeRect(x-8,wy-10,ww+16,wh+16);
     if(kind==='cage'){g.fillStyle='#3f9a6a';g.beginPath();g.moveTo(x-14,wy-12);g.lineTo(x+ww+14,wy-12);g.lineTo(x+ww+4,wy-32);g.lineTo(x-4,wy-32);g.fill();}else{g.fillStyle='#8a8e90';g.fillRect(x-14,wy-24,ww+28,10);}
     if(rnd()<0.6){g.fillStyle='#ecebe6';g.fillRect(x+ww-36,wy+wh-30,32,22);}}}},true);return litMat(m,e,2);};
 const VENT=FAC64('#85796f','vent'),GRAN=FAC64('#a08a86','granite'),CAGE=FAC64('#c4a596','cage'),CREAM=FAC64('#d6cab0','cream');
 const GRL=TXA(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#1d1d1f';g.lineWidth=7;g.beginPath();g.moveTo(10,10);g.quadraticCurveTo(W/2,H/2,W-10,H-10);g.moveTo(W-10,10);g.quadraticCurveTo(W/2,H/2,10,H-10);g.stroke();
   g.lineWidth=5;for(const[x,y,r]of[[26,32,12],[100,34,10],[30,98,10],[100,96,12],[64,64,14]]){g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.beginPath();g.arc(x,y,r*0.4,0,7);g.stroke();}g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);});
 const VBOX=(z,y0,len,vt,col,xa=FE-0.95,xb=FE)=>{const c=M(col);boxR(xa,xb,z-0.1,z+0.1,y0,len,[c,c,c,c,vt,vt],{cast:false});addLight((xa+xb)/2-0.6,y0+len/2,z,'#fff4dd',4,'sign');};
 const roofY=o=>GH+((o.fl||5)-1)*3.2;
 const SETBACK=(z1,z2,y,h,fv)=>boxR(FE+5,FE+BD,z1,z2,y,h,[SIDEM,FACS[fv],ROOFM,MAT_CEIL,SIDEM,SIDEM],{tu:6,tv:3.2,block:1,map:MAPC});
 const D64={};
 // 慧文兒童領袖托兒所：白色鑲板女兒牆＋酒紅招牌、米色磚柱＋黃色 WeKIDZ、黑色鏤空鐵窗、紅衣衛兵、恐龍頭、綠黃城堡塔、格子地磚
 D64.lead=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1,top=roofY(o);
  boxR(FE-0.4,FE+0.6,z1+0.1,z2-0.1,GH-0.1,1.9,M('#ecebe6'),{});
  FP(zc,GH+0.85,w-0.3,1.8,TXE(1024,128,(g,W,H)=>{g.fillStyle='#f1f0ec';g.fillRect(0,0,W,H);g.strokeStyle='#b9b6ae';g.lineWidth=3;for(let x=0;x<W;x+=W/16){g.strokeRect(x+2,6,W/16-4,H/2-8);g.strokeRect(x+2,H/2+2,W/16-4,H/2-8);}
   g.fillStyle='#7a2232';g.fillRect(W*0.44,8,W*0.34,H-16);g.fillStyle='#f4e7c8';g.beginPath();g.arc(W*0.462,H/2,26,0,7);g.fill();g.fillStyle='#8a5a2a';g.beginPath();g.arc(W*0.462,H/2+2,14,0,7);g.fill();
   SH_TXT(g,'慧文兒童領袖托兒所',W*0.645,H/2+2,37,'#fff');
   g.fillStyle='#7ab6e8';g.beginPath();g.moveTo(W*0.36-28,20);g.lineTo(W*0.36+28,20);g.lineTo(W*0.36+24,82);g.lineTo(W*0.36,108);g.lineTo(W*0.36-24,82);g.closePath();g.fill();g.fillStyle='#f2a8b8';g.beginPath();g.arc(W*0.36,58,16,0,7);g.fill();},0.35),0.38);
  const TANT=M('#cdb48e'),nb=Math.max(5,Math.round(w/2.6)),bw=w/nb,gate=Math.floor(nb/2);
  const WK=TXE(256,64,(g,W,H)=>{g.fillStyle='#f2d21e';g.fillRect(0,0,W,H);g.strokeStyle='#c9a21a';g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);SH_TXT(g,'WeKIDZ',W/2,H/2+2,40,'#2a9a3a','900','sans-serif');},0.4);
  for(let i=0;i<=nb;i++){const z=z1+i*bw;boxR(FE-0.2,FE+0.45,z-0.3,z+0.3,0.15,GH-0.15,TANT,{col:1});}
  const FLW=[M('#d23a4a'),M('#3f8a3a'),M('#e85a9a')];
  for(let i=0;i<nb;i++){const z=z1+(i+0.5)*bw;FP(z,GH-0.5,bw-0.62,0.6,WK);
   if(i===gate){for(const s of[-1,1]){const gp=new THREE.Mesh(new THREE.PlaneGeometry(bw/2-0.35,2.3),GRL);gp.position.set(FE+0.35+(bw/2-0.35)/2,1.3,z+s*(bw/2-0.36));S.add(gp);}
    boxR(FE-0.05,FE+0.4,z-bw/2+0.3,z+bw/2-0.3,2.45,0.25,M('#1d1d1f'),{});continue;}
   FP(z,1.65,bw-0.62,2.2,GRL,-0.12);boxR(FE-0.55,FE-0.05,z-bw/2+0.32,z+bw/2-0.32,0.15,0.38,TANT,{col:1});addCol(FE-0.1,z-bw/2,FE+0.35,z+bw/2);
   for(let k=0;k<5;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.16,6,5),FLW[k%3]);b.position.set(FE-0.3,0.6,z-bw/2+0.5+k*(bw-1)/4);S.add(b);}}
  const zg=z1+(gate+0.5)*bw;
  for(const s of[-1,1]){const zz=zg+s*(bw/2);boxR(FE-0.95,FE-0.3,zz-0.32,zz+0.32,0.15,0.55,M('#e6e4de'),{col:1});
   const gd=makeChibi({shirt:'#c8202a',pants:'#1d1d1f',style:'cap',cap:'#1d1d1f',lower:'long',shadow:false,indoor:true});gd.g.position.set(FE-0.62,0.7,zz);gd.g.rotation.y=-Math.PI/2;scene.add(gd.g);
   const fp=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,2.6,6),M('#d8d8d4'));fp.position.set(FE-0.9,1.9,zz+s*0.35);fp.rotation.x=s*0.22;S.add(fp);
   const fg=TXA(96,96,(g,W,H)=>{g.fillStyle='#f2d21e';g.fillRect(0,0,W,H);g.fillStyle='#c8302a';g.beginPath();g.arc(W/2,H/2,26,0,7);g.fill();g.fillStyle='#3a8a3a';g.beginPath();g.arc(W/2,H/2,15,0,7);g.fill();g.fillStyle='#f6e7a8';g.beginPath();g.arc(W/2,H/2,7,0,7);g.fill();});
   const fl=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.6),fg);fl.position.set(FE-0.9,2.85,zz+s*0.75);fl.rotation.y=-Math.PI/2;S.add(fl);}
  {const ck=new THREE.MeshLambertMaterial({map:tex(128,128,(g,W,H)=>{for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.fillStyle=(x+y)%2?'#9ab8a0':'#eef0ea';g.fillRect(x*32,y*32,32,32);}},true)});ck.map.repeat.set(3,3);flat(FE-1.9,zg,3.6,bw+1.6,ck,0.165);}
  // 恐龍頭（南端屋頂，朝街道往南看）
  {const G=new THREE.Group(),GN=M('#7d8a2a'),YG=new THREE.MeshLambertMaterial({color:'#b8b84a',side:THREE.DoubleSide}),HN=M('#e8e2c8');
   const body=new THREE.Mesh(new THREE.SphereGeometry(1,12,9),GN);body.scale.set(1.6,0.9,1.2);body.position.set(1.3,-0.5,0);G.add(body);
   const head=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),GN);head.scale.set(1.25,0.9,0.95);G.add(head);
   const beak=new THREE.Mesh(new THREE.ConeGeometry(0.5,1.1,8),M('#4a4a30'));beak.rotation.z=Math.PI/2;beak.position.set(-1.55,-0.25,0);G.add(beak);
   const fr=new THREE.Mesh(new THREE.CircleGeometry(1.9,20,0,Math.PI),YG);fr.rotation.y=Math.PI/2;fr.position.set(0.55,0.15,0);G.add(fr);
   for(let i=0;i<9;i++){const a=i/8*Math.PI;const sp=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.5,6),YG);sp.position.set(0.55,0.15+Math.sin(a)*2.05,Math.cos(a)*2.05);sp.rotation.x=-(a-Math.PI/2);G.add(sp);}
   for(const s of[-1,1]){const hn=new THREE.Mesh(new THREE.ConeGeometry(0.16,1.7,8),HN);hn.position.set(-0.75,0.95,s*0.42);hn.rotation.z=0.95;G.add(hn);
    const ey=new THREE.Mesh(new THREE.SphereGeometry(0.14,8,6),M('#1d1d1f'));ey.position.set(-0.9,0.3,s*0.72);G.add(ey);}
   const nh=new THREE.Mesh(new THREE.ConeGeometry(0.13,0.55,8),HN);nh.position.set(-1.35,0.35,0);nh.rotation.z=0.6;G.add(nh);
   G.position.set(FE+1.9,top+1.25,z2-2.6);G.rotation.y=0.55;G.traverse(m=>{if(m.isMesh)m.castShadow=true;});S.add(G);}
  // 綠黃城堡塔＋藍色斜板（北端屋頂）
  {const tx=FE+1.7,tz=z1+2.0,Gm=M('#2f9a4a'),Ym=M('#f2d21e');let y=top;for(const[h,m]of[[1.3,Gm],[0.28,Ym],[1.3,Gm],[0.28,Ym],[1.0,Gm],[0.25,Ym]]){boxR(tx-1.0,tx+1.0,tz-1.0,tz+1.0,y,h,m,{});y+=h;}
   const cn=new THREE.Mesh(new THREE.ConeGeometry(1.5,1.9,4),Ym);cn.rotation.y=Math.PI/4;cn.position.set(tx,y+0.95,tz);S.add(cn);
   FP(tz,top+0.9,1.4,0.9,TXE(64,48,(g,W,H)=>{g.fillStyle='#f6e7a8';g.fillRect(0,0,W,H);g.fillStyle='#8a5a2a';g.beginPath();g.arc(W/2,H/2,12,0,7);g.fill();},0.3),-(1.7-1.06));
   const bp=new THREE.Mesh(new THREE.BoxGeometry(0.3,2.6,2.6),M('#2a5ad0'));bp.position.set(FE+0.8,top+1.0,z1+4.6);bp.rotation.z=0.5;S.add(bp);}
  SETBACK(z1,z2,top,22,PINK);};
 D64.orng=o=>{FP((o.z1+o.z2)/2,GH+1.1,o.z2-o.z1-0.2,1.5,TXE(192,64,(g,W,H)=>{['#f0782a','#2f9a4a','#f0a02a'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*W/3,0,W/3+1,H);});},0.3));};
 D64.gate=o=>{boxR(FE-0.1,FE+0.6,o.z1+0.15,o.z1+0.9,0.15,2.7,M('#cdb48e'),{col:1});boxR(FE-0.18,FE+0.68,o.z1+0.08,o.z1+0.97,2.85,0.12,M('#8a8478'),{});
  const sh=new THREE.Mesh(new THREE.SphereGeometry(0.7,8,6),M('#3f7a3a'));sh.position.set(FE+0.9,0.9,o.z1+1.7);S.add(sh);void 0;};
 // 215：紅磚騎樓＋綠色大橫幅「上頂文理補習班」＋高大黃色直立「喬丹美語 上頂國中文理」
 D64.s215=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1,top=roofY(o);
  FP(zc,GH+1.55,w-1.6,1.9,TXE(512,192,(g,W,H)=>{g.fillStyle='#8ac83a';g.fillRect(0,0,W,H);g.fillStyle='#f6e04a';g.fillRect(0,0,W,22);
   g.fillStyle='#2a6ab0';g.beginPath();g.moveTo(40,36);g.lineTo(112,36);g.lineTo(106,118);g.lineTo(76,150);g.lineTo(46,118);g.closePath();g.fill();SH_TXT(g,'上頂',76,90,26,'#f2d21e');
   ['幼大課後班','小一正音班','數學加強班','國小全科班'].forEach((s,i)=>SH_TXT(g,s,190,44+i*22,17,'#1d3a1a','800'));['兒童美語班','全民英檢班','讀寫作文班','寒暑生活營'].forEach((s,i)=>SH_TXT(g,s,310,44+i*22,17,'#1d3a1a','800'));
   SH_TXT(g,'2857-7878',440,96,26,'#c8302a');SH_TXT(g,'上頂文理補習班',300,160,38,'#fff');},0.35));
  VBOX(z1+0.9,GH+0.2,7.0,TXE(128,768,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(4,4,W-8,H-8);g.fillStyle='#c8302a';g.beginPath();g.arc(W/2,52,28,0,7);g.fill();
   const a='喬丹美語',b='上頂國中文理';for(let i=0;i<a.length;i++)SH_TXT(g,a[i],W/2,118+i*68,58,'#1d1d1f');for(let i=0;i<b.length;i++)SH_TXT(g,b[i],W/2,408+i*58,50,'#1d1d1f');},0.45),'#f6d21e',FE-1.05,FE);
  for(const zz of[z1+2.2,z2-2.2])FP(zz,GH+2.9,2.4,0.7,M('#2a2422'),0.02);
  SETBACK(z1-1,z2+1,top,26,WHITE);};
 D64.drive=o=>{const zc=(o.z1+o.z2)/2;for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.55,8,6),M(pick(['#3f7a3a','#4f8a3a','#2f6a2a'])));p.position.set(FE+1.0,0.75,o.z1+0.8+i*(o.z2-o.z1-1.6)/2);S.add(p);}
  for(const dz of[-0.7,0.7]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.62,10),M('#f06a2a'));c.position.set(FE-0.3,0.46,zc+dz);S.add(c);}};
 // 奧昇英國小學：粉紫色大看板、白色招牌、藍色直立招牌
 D64.oxen=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;
  FP(zc,GH+0.55,w-0.4,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#f4f4f2';g.fillRect(0,0,W,H);SH_TXT(g,'奧 昇 英 國 小 學',W/2,32,34,'#1d1d1f');SH_TXT(g,'OXEN ENGLISH SCHOOL',W/2,72,26,'#1d1d1f','900','serif');},0.5));
  FP(zc,GH+2.35,w-0.3,2.5,TXE(512,224,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#c9b8d8');gr.addColorStop(0.5,'#e8c8d0');gr.addColorStop(1,'#d8b8c8');g.fillStyle=gr;g.fillRect(0,0,W,H);
   g.fillStyle='#b03a4a';g.beginPath();g.moveTo(0,H);g.lineTo(W*0.6,H*0.35);g.lineTo(W,H*0.5);g.lineTo(W,H);g.fill();g.fillStyle='#8a8a9a';g.fillRect(W*0.72,62,124,130);g.fillStyle='#6a6a7a';for(let i=0;i<5;i++)g.fillRect(W*0.73+i*24,80,14,40);
   for(let i=0;i<3;i++){g.fillStyle=['#f2d0b0','#e8c0a0','#f4dcc0'][i];g.beginPath();g.arc(50+i*46,140,24,0,7);g.fill();g.fillStyle='#6a4a2a';g.fillRect(30+i*46,112,40,10);}
   SH_TXT(g,'幼兒啟蒙 / 發音 / 繪本班',W*0.25,26,20,'#fff');SH_TXT(g,'英國小學班  牛津小院士班',W*0.74,26,20,'#fff');SH_TXT(g,'奧昇英國小學',W*0.5,108,40,'#fff');SH_TXT(g,'OXEN ENGLISH',W*0.5,146,26,'#fff','900','serif');SH_TXT(g,'→ 來自英國牛津 ←',W*0.5,186,18,'#fff');},0.35));
  VBOX(z2-0.55,GH+0.4,5.2,TXE(128,640,(g,W,H)=>{g.fillStyle='#1f3aa0';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(5,5,W-10,H-10);g.fillStyle='#fff';g.beginPath();g.moveTo(W/2-18,22);g.lineTo(W/2+18,22);g.lineTo(W/2+15,52);g.lineTo(W/2,66);g.lineTo(W/2-15,52);g.closePath();g.fill();
   const a='奧昇英國小學';for(let i=0;i<a.length;i++)SH_TXT(g,a[i],W/2-14,112+i*82,54,'#fff');g.save();g.translate(W/2+32,340);g.rotate(Math.PI/2);SH_TXT(g,'OXEN ENGLISH',0,0,24,'#fff','900','serif');g.restore();},0.45),'#1f3aa0');};
 // 大樓門廳：紅磚＋藍色三角雨遮＋玻璃格子門＋假山花台，後面白色高樓
 D64.lobby=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1,top=roofY(o);
  void 0;
  {const sh=new THREE.Shape();sh.moveTo(-1.6,0);sh.lineTo(1.6,0);sh.lineTo(0,0.95);sh.lineTo(-1.6,0);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.5,bevelEnabled:false}),M('#2a5ab0'));m.rotation.y=Math.PI/2;m.position.set(FE+0.95,2.95,zc);S.add(m);
   void 0;const lg=new THREE.Mesh(new THREE.CircleGeometry(0.2,3),M('#d42a2a'));lg.position.set(FE+0.93,3.25,zc);lg.rotation.y=-Math.PI/2;lg.rotation.z=Math.PI/2;S.add(lg);}
  boxR(FE-0.1,FE+1.0,z1+0.3,zc-1.9,0.15,0.42,M('#a8a49b'),{col:1});for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.4,8,6),M('#3f7a3a'));p.position.set(FE+0.45,0.85,z1+0.8+i*0.8);S.add(p);}
  const rk=new THREE.Mesh(new THREE.DodecahedronGeometry(0.5),M('#9a9690'));rk.position.set(FE+0.5,0.9,zc-2.3);rk.scale.set(1,1.4,0.8);S.add(rk);
  const ev=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.12,w+0.2),M('#5f6468'));ev.position.set(FE+0.1,top+0.25,zc);ev.rotation.z=-0.42;S.add(ev);
  SETBACK(z1-3,z2+3,top,30,WHITE);};
 D64.jd1=o=>{WH2._jd1=o;};
 // 喬丹美語：二樓淺藍色 STEAM 大看板（橫跨兩間）、黃色招牌、橘色課程直立牌
 D64.jd2=o=>{const a=WH2._jd1,z1=o.z1,z2=a?a.z2:o.z2,zc=(z1+z2)/2,w=z2-z1;
  FP(zc,GH+2.05,w-0.3,3.0,TXE(1024,224,(g,W,H)=>{g.fillStyle='#cfe6f4';g.fillRect(0,0,W,H);g.globalAlpha=0.22;for(let i=0;i<12;i++)SH_TXT(g,"Jordan's Language School",130+(i%4)*260,26+Math.floor(i/4)*60,22,'#5a90c0','700','sans-serif');g.globalAlpha=1;
   g.fillStyle='#fff';g.fillRect(0,0,190,52);SH_TXT(g,'喬丹美語',95,22,30,'#1f3a8a');SH_TXT(g,"Jordan's Language School",95,44,12,'#1f3a8a','700','sans-serif');
   SH_TXT(g,'不同年齡 共同選擇',380,46,40,'#2a6ab0');SH_TXT(g,'從小到大 全程陪伴',760,58,40,'#2a6ab0');
   [['S','SCIENCE','#2a8a8a'],['T','TECHNOLOGY','#2a6ab0'],['E','ENGINEERING','#a03a6a'],['A','ART','#9a8ac0'],['M','MATH','#c9c9c9']].forEach(([l,t,c],i)=>{const x=230+i*135,y=128+(i%2)*14;g.fillStyle=c;g.beginPath();g.arc(x,y,40,0,7);g.fill();SH_TXT(g,l,x,y,46,'#fff','900','serif');SH_TXT(g,t,x+72,y,13,'#1d1d1f','800','serif');});
   g.fillStyle='#1f3a8a';g.beginPath();g.arc(930,120,44,0,7);g.fill();SH_TXT(g,"JORDAN'S",930,120,16,'#fff','900','sans-serif');
   SH_TXT(g,'幼兒課後▶小一先修▶兒童美語▶國小文理▶文品作文▶強棒數學▶寒暑營隊▶國中文理',W/2,H-20,26,'#1f3a8a');},0.3));
  FP(z1+0.5,1.8,0.7,2.2,TXE(64,224,(g,W,H)=>{g.fillStyle='#f0a050';g.fillRect(0,0,W,H);for(let i=0;i<8;i++){g.fillStyle='#fff';g.fillRect(6,10+i*26,W-12,20);g.fillStyle='#c8302a';g.fillRect(8,13+i*26,10,14);}},0.3),0.3);
  for(const zz of[zc-w*0.3,zc+w*0.25])void 0;};
 // 7-TEN 重華門市：灰色磁磚大樓＋每層紅磚透氣花磚箱、黃色直立「上頂國中文理」、無障礙藍牌
 D64.s7=o=>{const{z1,z2}=o;const BR=M('#a8452e');for(let f=1;f<(o.fl||10)-1;f++){const y=GH+(f-1)*3.2+0.8;for(const zz of[z1+1.9,z2-2.7])boxR(FE-0.5,FE,zz-0.5,zz+0.5,y,0.95,BR,{cast:false});}
  VBOX(z1+0.35,GH+0.3,3.8,TXE(96,480,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);const a='上頂國中文理';for(let i=0;i<a.length;i++)SH_TXT(g,a[i],W/2,42+i*76,56,'#1d1d1f');},0.45),'#f6d21e');
  FP(z2-0.45,1.45,0.6,0.8,TXE(64,96,(g,W,H)=>{g.fillStyle='#1f5fa8';g.fillRect(0,0,W,H);SH_TXT(g,'無障礙',W/2,20,14,'#fff');g.strokeStyle='#fff';g.lineWidth=5;g.beginPath();g.arc(W/2,62,16,Math.PI*0.2,Math.PI*1.6);g.stroke();},0.3),-0.25);};
 D64.g183=o=>{const zc=(o.z1+o.z2)/2;FP(zc,1.65,o.z2-o.z1-0.6,3.0,TXE(256,160,(g,W,H)=>{g.fillStyle='#1e1e20';g.fillRect(0,0,W,H);g.fillStyle='#4a4a4c';for(let y=8;y<72;y+=8)g.fillRect(0,y,W,3);g.fillStyle='#b9b6ae';g.fillRect(0,96,W*0.85,9);g.fillStyle='#c9c4bc';g.fillRect(W-44,64,34,90);SH_TXT(g,'183',W-27,40,22,'#fff','800','sans-serif');},0.12),-0.4);
  boxR(FE-0.2,FE+0.6,o.z1,o.z1+0.55,0.15,GH-0.15,M('#8a6a68'),{col:1});};
 // 馬克先生 健康烘焙：黃色磁磚門框、咖啡色雨遮、二樓紅色直立「喬柏森機電消防」、三樓「順發裝潢」
 D64.mk=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const YT=M('#e8b830');
  boxR(FE-0.15,FE+0.5,z1,z1+0.6,0.15,GH-0.15,YT,{col:1});boxR(FE-0.15,FE+0.5,z2-0.6,z2,0.15,GH-0.15,YT,{col:1});boxR(FE+2.3,FE+2.75,z1,z1+0.45,0.15,GH-0.15,YT,{col:1});
  {const aw=new THREE.Mesh(new THREE.BoxGeometry(1.0,0.06,w-1.4),M('#5a4030'));aw.position.set(FE+2.05,2.78,zc);aw.rotation.z=0.35;S.add(aw);}
  FP(z1+1.3,GH+2.4,1.25,3.8,TXE(96,320,(g,W,H)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(4,4,W-8,H-8);for(let i=0;i<3;i++)SH_TXT(g,'喬柏森'[i],W*0.3,46+i*80,48,'#f6e04a');for(let i=0;i<4;i++)SH_TXT(g,'機電消防'[i],W*0.74,44+i*64,34,'#fff');},0.4),0.12);
  FP(zc+0.7,GH+4.3,w-2.4,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#24357a';g.fillRect(0,0,W,H*0.56);g.fillStyle='#f6d21e';g.fillRect(0,H*0.56,W,H*0.44);SH_TXT(g,'順發裝潢展業有限公司',W/2,H*0.29,34,'#f6d21e');SH_TXT(g,'室內設計・裝潢・水電',W/2,H*0.78,24,'#c8302a');},0.35),0.1);};
 D64.aw0=o=>{const zc=(o.z1+o.z2)/2,w=o.z2-o.z1;const aw=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.05,w-0.3),M('#f4f4f0'));aw.position.set(FE-0.35,2.9,zc);aw.rotation.z=0.3;S.add(aw);
  FP(zc,2.3,0.6,0.38,TXE(64,40,(g,W,H)=>{g.fillStyle='#2f7a4a';g.beginPath();g.ellipse(W/2,H/2,W/2-2,H/2-2,0,0,7);g.fill();SH_TXT(g,'營業中',W/2,H/2+1,12,'#fff');},0.3),0.2);};
 // 29 Brunch 早午餐：淡紫色招牌、白色燈箱（小豬）、白牆橘色門框
 D64.br=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;
  FP(zc,GH+0.55,w-0.3,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#dcd0ec';g.fillRect(0,0,W,H);g.font=`italic 900 40px serif`;g.fillStyle='#5a3a8a';g.textAlign='left';g.textBaseline='middle';g.fillText('29 Brunch',20,40);SH_TXT(g,'早午餐',360,40,40,'#5a3a8a');SH_TXT(g,'TEL：2857-5868',W*0.62,80,18,'#5a3a8a','800','sans-serif');},0.5));
  VBOX(z1+0.3,GH+0.1,1.4,TXE(96,160,(g,W,H)=>{g.fillStyle='#f4f2f6';g.fillRect(0,0,W,H);g.fillStyle='#e8a8c0';g.beginPath();g.arc(W/2,52,26,0,7);g.fill();g.fillStyle='#1d1d1f';g.beginPath();g.arc(W/2-8,48,3,0,7);g.arc(W/2+8,48,3,0,7);g.fill();SH_TXT(g,'29',W/2,104,26,'#5a3a8a','900','serif');SH_TXT(g,'早午餐',W/2,136,18,'#5a3a8a');},0.5),'#f4f2f6',FE-0.65,FE);
  const OR=M('#c8602a');void 0;void 0;
  void 0;};
 // 粥年興炒飯：橘色招牌＋黃條、紅色營業時間布條、橘色柱子
 D64.ze=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const OR=M('#f2731e');
  boxR(FE-0.15,FE+0.5,z2-0.6,z2,0.15,GH-0.15,OR,{col:1});boxR(FE+2.3,FE+2.75,z1+w*0.5-0.25,z1+w*0.5+0.25,0.15,GH-0.15,OR,{col:1});
  void 0;
  VBOX(z1+0.4,0.9,1.6,TXE(64,192,(g,W,H)=>{g.fillStyle='#f6e04a';g.fillRect(0,0,W,H);for(let i=0;i<3;i++)SH_TXT(g,'海鮮粥'[i],W/2,34+i*60,40,'#c8302a');},0.4),'#f6e04a',FE-0.5,FE);
  void 0;};
 // 幼兒園（161）：白色矮牆＋藍綠藍拱形鐵窗、黑色鐵門「歡迎參觀」、紅色跑馬燈、二樓褪色壁畫
 D64.k161=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1,top=roofY(o);const WW=M('#f2f0ea');const gz=z1+0.3,ge=z1+2.4;
  boxR(FE-0.3,FE+0.1,ge,z2-0.05,0.15,2.35,WW,{col:1});boxR(FE-0.3,FE+0.1,z1,gz,0.15,2.35,WW,{col:1});
  FP((ge+z2)/2,1.35,z2-ge-0.1,1.7,TXE(384,96,(g,W,H)=>{g.fillStyle='#f2f0ea';g.fillRect(0,0,W,H);[['#2a6ab0',0.18],['#2f9a4a',0.5],['#2a6ab0',0.82]].forEach(([c,f])=>{const cx=W*f;g.fillStyle='#3a3a36';g.beginPath();g.moveTo(cx-44,4);g.lineTo(cx+44,4);g.lineTo(cx+44,50);g.arc(cx,50,44,0,Math.PI);g.closePath();g.fill();
    g.strokeStyle=c;g.lineWidth=7;g.beginPath();g.moveTo(cx-44,4);g.lineTo(cx-44,50);g.arc(cx,50,44,Math.PI,0,true);g.lineTo(cx+44,4);g.stroke();g.strokeStyle='#7a7a74';g.lineWidth=2;for(let x=cx-36;x<cx+40;x+=9){g.beginPath();g.moveTo(x,6);g.lineTo(x,86);g.stroke();}});},0.2),0.31);
  for(const s of[0,1]){const gp=new THREE.Mesh(new THREE.PlaneGeometry(1.0,2.0),GRL);gp.position.set(FE+0.2+0.5,1.15,s?ge-0.05:gz+0.05);S.add(gp);}
  boxR(FE-0.32,FE+0.12,gz,ge,2.1,0.4,M('#1d1d1f'),{});FP((gz+ge)/2,2.3,ge-gz-0.1,0.32,TXE(128,24,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);SH_TXT(g,'歡 迎 參 觀',W/2,H/2+1,18,'#d9b24a');},0.4),0.33);
  FP(zc+0.6,2.65,3.2,0.38,TXE(256,32,(g,W,H)=>{g.fillStyle='#1a0a0a';g.fillRect(0,0,W,H);SH_TXT(g,'歡迎蒞臨參觀・招生中',W/2,H/2+1,22,'#ff3a2a');},0.9),0.12);
  FP(zc,GH+3.0,w-0.3,5.6,TXE(256,320,(g,W,H)=>{g.fillStyle='#ecebe6';g.fillRect(0,0,W,H);g.strokeStyle='rgba(80,80,80,.35)';g.lineWidth=2;for(let i=0;i<9;i++){const x=30+(i%3)*80,y=40+Math.floor(i/3)*70;g.beginPath();g.arc(x,y,14,0,7);g.stroke();g.beginPath();g.moveTo(x,y+14);g.lineTo(x,y+44);g.moveTo(x-16,y+26);g.lineTo(x+16,y+26);g.stroke();}
   g.fillStyle='rgba(200,60,60,.35)';g.font=`900 20px ${FONT}`;g.textAlign='center';g.fillText('試讀諮詢專線：',W*0.45,262);g.fillText('(02) 2857-2999',W*0.45,292);g.fillStyle='rgba(230,90,110,.55)';g.beginPath();g.arc(W-40,250,26,0,7);g.fill();},0.15),0.04);};
 // WeLEADZ 學習中心：白色弧形建築、圓形洞洞板、圓窗、拱門、木頭招牌
 D64.wl=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1,top=roofY(o);const WT=M('#efeee9');const ga=z2-2.5;
  boxR(FE-0.25,FE+0.15,z1,ga,0.15,GH-0.15,WT,{col:1});boxR(FE-0.25,FE+0.15,ga,z2,2.6,GH-2.6,WT,{});
  FP((z1+ga)/2,1.75,ga-z1-0.2,3.2,TXE(256,128,(g,W,H)=>{g.fillStyle='#efeee9';g.fillRect(0,0,W,H);g.fillStyle='#2a2e30';g.beginPath();g.arc(W*0.62,H*0.55,42,0,7);g.fill();g.strokeStyle='#4a4e50';g.lineWidth=3;g.beginPath();g.moveTo(W*0.62-42,H*0.55);g.lineTo(W*0.62+42,H*0.55);g.moveTo(W*0.62,H*0.55-42);g.lineTo(W*0.62,H*0.55+42);g.stroke();
   g.fillStyle='#f0e0f0';g.fillRect(W*0.2,H*0.25,28,70);g.fillStyle='#e85a9a';g.fillRect(W*0.2+4,H*0.25+6,20,26);},0.2),0.27);
  FP(ga+1.25,GH-0.25,2.6,0.75,TXE(256,64,(g,W,H)=>{g.fillStyle='#7a5a3a';g.fillRect(0,0,W,H);for(let y=6;y<H;y+=12){g.fillStyle='#6a4a2a';g.fillRect(0,y,W,3);}SH_TXT(g,'WeLEADZ',W/2,26,34,'#f4f0e8','900','serif');SH_TXT(g,'未來領袖・學習力中心',W/2,52,13,'#f4f0e8');},0.35),0.28);
  FP(zc,GH+3.2,w-0.3,6.2,TXE(256,256,(g,W,H)=>{g.fillStyle='#efeee9';g.fillRect(0,0,W,H);for(const[x,y]of[[40,40],[110,40],[180,40],[40,120],[40,200]]){g.fillStyle='#dcdad4';g.beginPath();g.arc(x,y,26,0,7);g.fill();g.fillStyle='#bdbab2';for(let a=0;a<36;a++){const r=6+(a%3)*7,t=a*0.9;g.fillRect(x+Math.cos(t)*r-1,y+Math.sin(t)*r-1,2,2);}}
   g.fillStyle='#dcdad4';g.fillRect(100,90,30,110);for(const[x,y]of[[200,150],[200,215]]){g.fillStyle='#2a2e30';g.beginPath();g.arc(x,y,22,0,7);g.fill();}},0.15),0.3);
  {const c=new THREE.Mesh(new THREE.CylinderGeometry(w*0.35,w*0.35,0.4,20,1,false,0,Math.PI),WT);c.rotation.z=Math.PI/2;c.rotation.y=-Math.PI/2;c.position.set(FE-0.05,top+0.5,zc-w*0.12);c.scale.set(1,1,0.5);S.add(c);}};
 // ===== V68：五華街 惠文(149)～碧華街口 照 Google 街景（151/143/158/133）=====
 const SPECK=(()=>{const[m,e]=tex2(384,205,(g,e,W,H)=>{g.fillStyle='#8f9a86';g.fillRect(0,0,W,H);for(let i=0;i<2600;i++){g.fillStyle=pick(['#6f7a68','#a9b2a0','#7d8676','#5f6a58']);g.fillRect(rnd()*W,rnd()*H,2,2);}
   stains(g,W,H,8,.1);for(const x of[28,214]){const ww=142,wy=46,wh=104;glassFill(g,x,wy,ww,wh);if(rnd()<0.4){e.fillStyle='#ffd9a0';e.fillRect(x+3,wy+3,ww-6,wh-6);}
    g.fillStyle='#d6d2c6';g.fillRect(x-10,wy+wh-6,ww+20,10);g.strokeStyle='#e8e4da';g.lineWidth=2;for(let i=0;i<5;i++){g.beginPath();g.arc(x+14+i*28,wy+wh-6,13,Math.PI,0);g.stroke();}for(let i=x-8;i<x+ww+8;i+=7){g.beginPath();g.moveTo(i,wy+wh-20);g.lineTo(i,wy+wh-6);g.stroke();}
    if(rnd()<0.6){g.fillStyle='#3f8a3a';g.beginPath();g.arc(x+20+rnd()*100,wy+wh-12,9,0,7);g.fill();}}},true);return litMat(m,e,2);})();
 const SIDEP=(o,south,y,w,h,mat)=>vplane(FE+w/2+0.2,y,south?o.z2+0.06:o.z1-0.06,w,h,mat,south?0:Math.PI);
 const MANN=(x,z,c)=>{const b=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.26,1.1,10),M(c));b.position.set(x,0.85,z);S.add(b);const t=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.15,0.45,10),M('#efe6dc'));t.position.set(x,1.62,z);S.add(t);const hd=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),M('#efe6dc'));hd.position.set(x,1.95,z);S.add(hd);cyl(x,0.16,z,0.02,0.02,0.15,M('#888'),6);};
 // 傑昇通信（碧華街口轉角）：藍色弧形大招牌＋黃色條、藍色直立招牌、手機市場最低價立牌
 const JIE=TXE(512,144,(g,W,H)=>{g.fillStyle='#2a7ad8';g.fillRect(0,0,W,H);g.fillStyle='#f2c430';g.fillRect(0,H-38,W,38);g.fillStyle='#1d3a9a';g.beginPath();g.moveTo(70,14);g.lineTo(116,92);g.lineTo(24,92);g.closePath();g.fill();g.strokeStyle='#f0b050';g.lineWidth=5;g.beginPath();g.ellipse(70,58,44,14,-0.2,0,7);g.stroke();
   g.lineWidth=6;g.strokeStyle='#1d3a7a';g.font=`900 66px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.strokeText('傑 昇 通 信',320,56);g.fillStyle='#e8eef8';g.fillText('傑 昇 通 信',320,56);SH_TXT(g,'空機破盤・手機保險・門號申辦・高價回估・五華街133號',W/2,H-19,20,'#1d3a7a');},0.45);
 D64.jie=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.65,w-0.3,1.5,JIE);SIDEP(o,true,GH+0.65,6,1.5,JIE);
  VBOX(z1+0.5,GH+3.0,4.4,TXE(96,400,(g,W,H)=>{g.fillStyle='#2a7ad8';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(4,4,W-8,H-8);for(let i=0;i<4;i++)SH_TXT(g,'傑昇通信'[i],W/2,60+i*88,64,'#fff');},0.45),'#2a7ad8');
  for(const zz of[z1+0.7,z2-0.7])void 0;
  void 0;};
 // 上憶鑰匙刻印行：白色招牌＋黑色鑰匙、「碧華街404號 →」
 D64.key=o=>{const zc=(o.z1+o.z2)/2,w=o.z2-o.z1;FP(zc,GH+1.5,w-0.3,1.7,TXE(256,160,(g,W,H)=>{g.fillStyle='#fbfaf4';g.fillRect(0,0,W,H);g.fillStyle='#f2c430';g.beginPath();g.moveTo(30,8);g.lineTo(120,8);g.lineTo(140,60);g.lineTo(120,112);g.lineTo(30,112);g.lineTo(10,60);g.closePath();g.fill();
   g.fillStyle='#1d1d1f';g.fillRect(50,40,50,36);g.fillRect(70,24,12,20);SH_TXT(g,'配鎖',40,24,18,'#1f5fa8');SH_TXT(g,'印刻',60,100,18,'#1f5fa8');SH_TXT(g,'上憶鑰匙刻印行',196,40,18,'#c8302a');SH_TXT(g,'碧華街404號 ➜',W/2+20,136,28,'#c8302a');},0.4),0.1);};
 // 池上飯包：黃色招牌兩層＋直立招牌、紅色「便當65元起」布條
 const CHI=(t1,t2)=>TXE(512,128,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);g.fillStyle='#c8302a';g.beginPath();g.arc(52,62,34,0,7);g.fill();g.fillStyle='#fbe0c0';g.beginPath();g.arc(52,70,22,0,7);g.fill();g.fillStyle='#1d1d1f';g.fillRect(30,40,44,14);
   SH_TXT(g,t1,240,64,64,'#d42a2a');SH_TXT(g,t2,430,64,30,'#d42a2a');},0.45);
 D64.chi=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.55,w-0.3,1.0,CHI('池上飯包','2857-8299'));FP(zc+0.4,GH+1.85,w-1.2,1.3,CHI('池上飯包','外送電話'),0.08);
  VBOX(z1+0.45,GH+1.2,4.6,TXE(96,400,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'池上飯包'[i],W/2,62+i*88,70,'#d42a2a');},0.45),'#f6d21e');
  void 0;};
 // 北海道炙烤拉麵：米色書法招牌、紅色布條
 D64.hok=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.55,w-0.3,1.05,TXE(512,96,(g,W,H)=>{g.fillStyle='#ece4d0';g.fillRect(0,0,W,H);g.strokeStyle='#5a4a3a';g.lineWidth=4;g.strokeRect(4,4,W-8,H-8);
   g.font=`900 54px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d1d1f';g.fillText('北 海 道',140,46);g.fillStyle='#c8302a';g.fillText('炙烤',300,46);g.fillStyle='#1d1d1f';g.fillText('拉 麵',420,46);SH_TXT(g,'北海道の手作りラーメン専門店',W/2,82,14,'#5a4a3a');},0.4));
  void 0;
  VBOX(z2-0.4,GH+1.4,3.6,TXE(96,320,(g,W,H)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'北海道'[i]||'',W/2,46+i*70,54,'#1d1d1f');SH_TXT(g,'拉麵',W/2,280,40,'#c8302a');},0.4),'#f4f2ee');};
 // 莎威馬の店（141巷口轉角）：橘綠大招牌、綠色雨遮、白色「中東莎威馬」布條、紅色直立招牌
 const SAW=TXE(512,128,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#f2a050');gr.addColorStop(1,'#f8d8a0');g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle='#2f9a4a';g.fillRect(0,H-22,W,22);
   SH_TXT(g,'莎威馬',110,58,54,'#e8502a');SH_TXT(g,'の店',230,64,40,'#e8502a');SH_TXT(g,'漢堡／三明治',400,40,28,'#fff');SH_TXT(g,'研磨咖啡／奶茶',400,78,28,'#fff');SH_TXT(g,'訂購專線：(02)8287-7295',380,H-11,14,'#fff');},0.45);
 D64.saw=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.75,w-0.3,1.3,SAW);SIDEP(o,false,GH+0.75,6,1.3,SAW);
  const aw=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.08,w-0.2),M('#2f8a4a'));aw.position.set(FE-0.4,GH-0.2,zc);aw.rotation.z=0.3;S.add(aw);
  void 0;
  VBOX(z1+0.4,0.4,2.6,TXE(64,224,(g,W,H)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'莎威馬の'[i],W/2,30+i*48,36,'#fff');SH_TXT(g,'店',W/2,212,30,'#fff');},0.4),'#d42a2a',FE-0.6,FE);};
 // 喜芝莓名品（141巷口另一邊轉角）：粉紅大招牌、BEAUTY BLOSSOMING、磚柱、櫥窗模特兒、IVMEEO 突出招牌
 const XZM=TXE(512,112,(g,W,H)=>{g.fillStyle='#d83a8a';g.fillRect(0,0,W,H);SH_TXT(g,'喜 芝 莓 名 品',W/2,46,58,'#fff');SH_TXT(g,'BEAUTY  BLOSSOMING',W/2,92,20,'#fbe0ee','800','sans-serif');},0.45);
 D64.xzm=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.65,w-0.3,1.35,XZM);SIDEP(o,true,GH+0.65,6,1.35,XZM);
  for(const zz of[z1+0.35,zc,z2-0.35])boxR(FE-0.1,FE+0.5,zz-0.3,zz+0.3,0.15,GH-0.15,M('#9a5a44'),{col:1});
  for(let i=0;i<4;i++)MANN(FE+3.4,z1+1.0+i*(w-2)/3,pick(['#d83a5a','#2a3a5a','#e8e0d0','#3a6a8a']));
  const t=TXE(160,96,(g,W,H)=>{g.fillStyle='#c8307a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(4,4,W-8,H-8);SH_TXT(g,'IVMEEO',W/2,30,22,'#fff','800','sans-serif');SH_TXT(g,'喜芝莓',W/2,66,32,'#fff');},0.45);
  boxR(FE-1.6,FE,z1+0.4,z1+0.56,GH+2.3,0.95,[M('#c8307a'),M('#c8307a'),M('#c8307a'),M('#c8307a'),t,t],{cast:false});};
 // 維新診所：藍色招牌（H 標誌）、高高的藍色直立招牌、「感冒・腸胃炎」「高血壓・糖尿病」小直立牌
 D64.wx=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.55,w-0.3,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,W,H);g.fillStyle='#2a4ab0';g.fillRect(0,0,W,H-20);g.fillStyle='#fff';g.beginPath();g.arc(48,38,28,0,7);g.fill();SH_TXT(g,'H',48,40,34,'#2a9a4a','900','sans-serif');
   SH_TXT(g,'維新家庭醫學科診所',290,38,44,'#fff');SH_TXT(g,'(02)2857-2559',W-80,H-10,14,'#2a4ab0','800','sans-serif');},0.45));
  VBOX(z1+0.45,GH+1.4,6.2,TXE(112,560,(g,W,H)=>{g.fillStyle='#2a4ab0';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(4,4,W-8,H-8);for(let i=0;i<4;i++)SH_TXT(g,'維新診所'[i],W/2+12,70+i*110,82,'#fff');
   g.save();g.translate(22,280);g.rotate(Math.PI/2);SH_TXT(g,'WELLSUN FAMILY CLINIC',0,0,18,'#fff','800','sans-serif');g.restore();SH_TXT(g,'(02)2857-2559',W/2,H-20,13,'#fff','800','sans-serif');},0.45),'#2a4ab0');
  for(const[zz,s]of[[z1+0.25,'感冒・腸胃炎'],[z2-0.25,'高血壓・糖尿病']])FP(zz,1.5,0.45,1.7,TXE(48,176,(g,W,H)=>{g.fillStyle='#2a4ab0';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(3,3,W-6,H-6);const t=s.replace('・','');for(let i=0;i<t.length;i++)SH_TXT(g,t[i],W/2,18+i*(150/t.length),20,'#fff');},0.35),0.0);
  const hm=TXE(64,64,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#2a9a4a';g.beginPath();g.arc(W/2,H/2,26,0,7);g.fill();SH_TXT(g,'H',W/2,H/2+2,34,'#fff','900','sans-serif');},0.5);
  const hc=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.2,20),[M('#ddd'),hm,hm]);hc.rotation.x=Math.PI/2;hc.position.set(FE-0.43,GH-0.5,z2-0.3);S.add(hc);};
 // 甜不辣牛肉麵：白色書法招牌（Since 2011）、圓形橘色「甜不辣」燈箱、紅色直立招牌、紅布條
 D64.tbl=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.55,w-0.3,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,W,H);g.fillStyle='#e8782a';g.fillRect(0,H-16,W,16);g.font=`900 52px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d1d1f';g.fillText('牛 肉 麵 ・ 甜 不 辣',W/2,40);SH_TXT(g,'Since 2011',W-60,H-8,11,'#fff','800','sans-serif');},0.4));
  const tm=TXE(128,128,(g,W,H)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,W,H);g.fillStyle='#e8642a';g.beginPath();g.arc(W/2,H/2,58,0,7);g.fill();for(let i=0;i<3;i++)SH_TXT(g,'甜不辣'[i],W/2,26+i*38,34,'#fff');},0.5);
  const tc=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.85,0.3,24),[M('#f6f4ee'),tm,tm]);tc.rotation.x=Math.PI/2;tc.position.set(FE-0.86,GH+1.5,z2-0.5);S.add(tc);addLight(FE-1.6,GH+1.5,z2-0.5,'#ffd9a0',3,'sign');
  VBOX(z2-0.35,0.9,2.3,TXE(64,224,(g,W,H)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,H);SH_TXT(g,'宋',W/2,30,40,'#fff');for(let i=0;i<3;i++)SH_TXT(g,'牛肉麵'[i],W/2,90+i*44,34,'#fff');},0.4),'#d42a2a',FE-0.55,FE);
  for(const[zz,t1]of[[zc-0.9,'套餐 105・185'],[zc+1.1,'多種飲料']])void 0;};
 // 立方社區：水泥矮牆＋石牌＋花木
 D64.lif=o=>{const{z1,z2}=o,zc=(z1+z2)/2;boxR(FE-0.6,FE,z1+0.3,z2-1.8,0.15,1.3,M('#c9c4b8'),{col:1});FP(zc-0.6,0.9,1.4,0.6,TXE(128,56,(g,W,H)=>{g.fillStyle='#4a4e4c';g.fillRect(0,0,W,H);SH_TXT(g,'立 方',W/2,H/2+2,30,'#c9c4b8','900','serif');},0.2),0.62);
  for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.45,8,6),M(pick(['#3f7a3a','#4f8a3a'])));p.position.set(FE-0.3,1.6,z1+0.8+i*0.9);S.add(p);}};
 // ---- 碧華街～富福街（照 154/129/150 五華街）----
 D64.bao=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.55,w-0.3,1.05,TXE(512,96,(g,W,H)=>{g.fillStyle='#14204a';g.fillRect(0,0,W,H);g.fillStyle='#d42a2a';g.fillRect(24,18,60,60);g.fillStyle='#fff';g.beginPath();g.arc(54,48,18,0,7);g.fill();g.fillStyle='#d42a2a';g.beginPath();g.arc(54,48,9,0,7);g.fill();SH_TXT(g,'寶 到 眼 鏡',270,50,56,'#f2d21e');g.fillStyle='#fff';g.fillRect(380,78,120,3);},0.45));
  FP(zc+0.3,GH+3.3,w-0.3,1.6,TXE(512,160,(g,W,H)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,W,H);g.fillStyle='#4aaa4a';g.fillRect(W*0.6,0,W*0.4,H);g.strokeStyle='#4a5a6a';g.lineWidth=5;g.beginPath();g.arc(60,70,30,0.3,Math.PI*1.7);g.stroke();SH_TXT(g,'學悟處',190,56,46,'#4a5a6a');SH_TXT(g,'一對一補習班',190,104,22,'#4a5a6a');SH_TXT(g,'高中・國中・國小・私校',160,140,18,'#4a5a6a');
   SH_TXT(g,'私中考試  英語檢定',W*0.8,34,18,'#fff');SH_TXT(g,'數理資優  越級超修',W*0.8,66,18,'#fff');SH_TXT(g,'2985-6101',W*0.8,118,36,'#fff','900','sans-serif');},0.35),0.06);
  for(const zz of[z1+0.3,z2-0.3])FP(zz,1.5,0.5,1.8,TXE(48,176,(g,W,H)=>{g.fillStyle='#f4eef4';g.fillRect(0,0,W,H);g.fillStyle='#e8a0b8';g.beginPath();g.arc(W/2,50,16,0,7);g.fill();g.fillStyle='#3a5aa0';g.fillRect(6,90,W-12,60);},0.3),0.0);};
 D64.hall=o=>{const zc=(o.z1+o.z2)/2;boxR(FE-0.7,FE-0.1,zc-0.5,zc+0.5,0.15,1.4,M('#b9c2b0'),{col:1});};
 D64.twm=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.6,w-0.3,1.3,TXE(512,128,(g,W,H)=>{g.fillStyle='#f06a2a';g.fillRect(0,0,W,H);const cs=['#e63946','#f4a261','#e9c46a','#2a9d8f','#3a86ff','#9b5de5'];cs.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(70,62);g.arc(70,62,38,i*Math.PI/3,(i+1)*Math.PI/3);g.fill();});
   SH_TXT(g,'台灣大哥哥',300,50,54,'#fff');SH_TXT(g,'myphone 三重五華直營門市',300,100,22,'#5a2a8a','800','sans-serif');},0.45));
  void 0;};
 D64.dk=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.9,w-0.3,1.7,TXE(256,160,(g,W,H)=>{g.fillStyle='#f8f8f4';g.fillRect(0,0,W,H);g.strokeStyle='#5a2a2a';g.lineWidth=3;g.beginPath();g.arc(48,52,30,0.4,Math.PI*1.8);g.stroke();SH_TXT(g,'多肴',50,56,26,'#5a2a2a','900','serif');SH_TXT(g,'歡迎來電',50,104,13,'#1d1d1f');SH_TXT(g,'訂餐＆外送',50,122,13,'#1d1d1f');SH_TXT(g,'0913626705',50,142,12,'#1d1d1f','800','sans-serif');
   ['鍋燒','炒飯','湯品','炒蓋飯','咖哩','炒烏龍'].forEach((s,i)=>{const x=136+(i%2)*64,y=34+Math.floor(i/2)*46;g.fillStyle='#2a2a2a';g.beginPath();g.ellipse(x,y,30,17,0,0,7);g.fill();SH_TXT(g,s,x,y+1,s.length>2?14:18,'#fff');});},0.4),0.05);};
 D64.shan=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH-0.35,w-0.3,0.75,TXE(256,64,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);SH_TXT(g,'台南鱔魚麵',W/2,H/2+2,46,'#d42a2a');},0.45),-0.4);
  FP(zc,GH+0.85,w-0.3,1.4,TXE(256,112,(g,W,H)=>{g.fillStyle='#f6d8c8';g.fillRect(0,0,W,H);SH_TXT(g,'懷 念 台 南 鱔 魚 麵',W/2,16,18,'#d42a2a');const it=['鱔魚','花枝','蝦仁','招牌','牛肉','羊肉'];it.forEach((s,i)=>{for(let k=0;k<2;k++)SH_TXT(g,s[k],20+i*42,44+k*22,18,'#d42a2a');SH_TXT(g,'燴飯',20+i*42,96,12,'#d42a2a');});},0.4));
  VBOX(z2-0.3,GH+0.5,4.2,TXE(64,320,(g,W,H)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,W,H);for(let i=0;i<6;i++)SH_TXT(g,'懷念鱔魚麵'[i]||'',W/2,30+i*52,40,'#d42a2a');},0.4),'#f4f2ee');};
 D64.mk2=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.6,w-0.3,1.2,TXE(512,112,(g,W,H)=>{g.fillStyle='#f2dc4a';g.fillRect(0,0,W,H);SH_TXT(g,'明逵書局',140,58,62,'#d42a2a');[['文','具','#2a8a4a'],['漫','畫','#e8502a'],['禮','品','#1f3a9a'],['玩','具','#d42a2a']].forEach(([a,b,c],i)=>{SH_TXT(g,a,316+i*50,34,40,c);SH_TXT(g,b,316+i*50,84,40,c);});},0.45));
  FP(zc+0.2,GH+3.4,w-0.3,1.9,TXE(512,128,(g,W,H)=>{g.fillStyle='#7ac8d8';g.fillRect(0,0,W,H);g.fillStyle='#e8a0b8';g.fillRect(0,H-12,W,12);SH_TXT(g,'明逵圖書文化廣場',W/2,60,62,'#1d2a6a');},0.4),0.06);
  for(const[zz,t]of[[z1+1.2,'學生運動服'],[z2-1.2,'麻將大特價']])FP(zz,2.65,2.0,0.55,TXE(192,48,(g,W,H)=>{g.fillStyle='#e8302a';g.fillRect(0,0,W,H);SH_TXT(g,t,W/2,H/2+1,28,'#fff');},0.4),-0.4);};
 const HAO=TXE(512,144,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);g.strokeStyle='#f2d21e';g.lineWidth=4;g.beginPath();g.arc(56,52,34,0,7);g.stroke();SH_TXT(g,'JScience',56,54,15,'#7ad0f0','800','sans-serif');SH_TXT(g,'皓葳文教',230,54,60,'#fff');SH_TXT(g,'三重五華旗艦校',430,34,18,'#fff');SH_TXT(g,'(02)2857-5252',430,70,20,'#fff','800','sans-serif');
   g.fillStyle='#f2d21e';g.fillRect(0,96,W,3);SH_TXT(g,'國中黑馬讀書班・高中菁英讀書會',W/2,120,30,'#fff');},0.4);
 D64.bak=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;boxR(FE-0.2,FE+0.6,z1,z2,GH-0.75,0.75,M('#5a2a2a'),{});
  const CK=new THREE.MeshLambertMaterial({map:tex(64,64,(g,W,H)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?'#2a2422':'#e8e2d6';g.fillRect(x*8,y*8,8,8);}},true)});CK.map.repeat.set(1,4);
  for(const zz of[z1+0.35,z2-0.35])boxR(FE-0.15,FE+0.5,zz-0.3,zz+0.3,0.15,GH-0.9,CK,{col:1});FP(zc,GH+3.0,w-0.3,2.1,HAO,0.06);SIDEP(o,false,GH+3.0,6,2.1,HAO);
  const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.6,10),M('#f06a2a'));c.position.set(FE+1.2,0.45,zc);S.add(c);};
 // ---- 富福街～富華街（照 43 富福街／142／109 五華街）----
 D64.cx=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const CXS=TXE(512,128,(g,W,H)=>{g.fillStyle='#f0602a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(64,64,46,0,7);g.fill();g.fillStyle='#2a6ab0';g.beginPath();g.arc(64,64,40,0,7);g.fill();SH_TXT(g,'H',64,66,46,'#2a9a4a','900','sans-serif');
   SH_TXT(g,'晨興藥局',300,48,62,'#3aa04a');SH_TXT(g,'各國名藥・醫療用品・美妝保養・保健食品・生活百貨',300,104,15,'#fff');},0.45);
  FP(zc,GH+0.6,w-0.3,1.3,CXS);SIDEP(o,false,GH+0.6,6,1.3,CXS);
  VBOX(z1+0.4,GH+3.0,4.4,TXE(96,400,(g,W,H)=>{g.fillStyle='#f0602a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'晨興藥局'[i],W/2,60+i*90,70,'#3aa04a');},0.45),'#f0602a');
  FP(z1+0.5,1.5,0.55,2.0,TXE(48,176,(g,W,H)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,H);g.fillStyle='#3aa04a';g.fillRect(4,4,W-8,40);SH_TXT(g,'藥',W/2,24,30,'#fff');for(let i=0;i<4;i++)SH_TXT(g,'快速領藥'[i],W/2,64+i*28,20,'#fff');},0.35),0.0);
  for(const dz of[-1.2,1.2]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.9,8),M('#f2a030'));p.position.set(FE-1.4,0.6,zc+dz);S.add(p);}};
 D64.yhd=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.75,w-0.3,1.6,TXE(512,144,(g,W,H)=>{g.fillStyle='#6a1e3a';g.fillRect(0,0,W,H);g.strokeStyle='rgba(232,80,120,.6)';g.lineWidth=2;for(let i=0;i<6;i++){g.beginPath();g.arc(W-40,H-20,20+i*14,Math.PI,Math.PI*1.5);g.stroke();}
   SH_TXT(g,'耀華牙醫診所',W/2-10,56,66,'#f4f0f2');SH_TXT(g,'SPARKLING DENTAL CLINIC  預約專線：02-2988-6582',W/2,118,18,'#f4f0f2','800','serif');},0.45));
  VBOX(z2-0.35,GH+1.8,4.6,TXE(96,400,(g,W,H)=>{g.fillStyle='#6a1e3a';g.fillRect(0,0,W,H);g.fillStyle='#e8c050';g.beginPath();g.arc(W/2,40,24,0,7);g.fill();for(let i=0;i<4;i++)SH_TXT(g,'耀華牙醫'[i],W/2,104+i*70,54,'#fff');},0.45),'#6a1e3a');
  void 0;};
 D64.mm=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.55,w-0.3,1.05,TXE(256,96,(g,W,H)=>{g.fillStyle='#6aaee8';g.fillRect(0,0,W,H);g.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<14;i++){g.beginPath();g.arc(rnd()*W,rnd()*H,6,0,7);g.fill();}SH_TXT(g,'美滿檳榔',W/2,H/2+2,54,'#d42a2a');},0.45));
  FP(zc+0.3,2.65,w-0.3,0.6,TXE(256,48,(g,W,H)=>{g.fillStyle='#e02a2a';g.fillRect(0,0,W,H);SH_TXT(g,'假好康 藏詐騙 165幫你追',W/2,H/2+1,24,'#fff');},0.4),-0.4);
  void 0;FP(zc,0.7,1.2,0.6,TXE(96,48,(g,W,H)=>{g.fillStyle='#2a4ab0';g.fillRect(0,0,W,H);SH_TXT(g,'檳榔',W/2,H/2+2,30,'#f6d21e');},0.3),-0.55);
  VBOX(z2-0.3,GH+2.4,4.4,TXE(112,400,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);g.fillStyle='#3a6ad8';g.fillRect(0,0,10,H);g.fillRect(W-10,0,10,H);g.fillStyle='#e85a5a';g.fillRect(20,6,W-40,60);for(let i=0;i<5;i++)SH_TXT(g,'富華里服務處'[i]||'',W*0.3,100+i*58,34,'#1f3aa0');SH_TXT(g,'里長',W*0.72,100,24,'#d42a2a');for(let i=0;i<3;i++)SH_TXT(g,'宋美瀾'[i],W*0.72,150+i*64,44,'#d42a2a');},0.4),'#f6d21e');};
 D64.lot=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.65,w-0.3,1.4,TXE(512,128,(g,W,H)=>{g.fillStyle='#f2cc4a';g.fillRect(0,0,W,H);g.fillStyle='#1f8a8a';g.beginPath();g.moveTo(W*0.55,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(W*0.38,H);g.closePath();g.fill();
   g.fillStyle='#e02a3a';g.beginPath();g.arc(70,62,30,0,7);g.fill();SH_TXT(g,'公益彩券',180,64,38,'#d42a2a');g.fillStyle='#d42a2a';g.beginPath();g.arc(330,62,30,0,7);g.fill();SH_TXT(g,'We',330,62,16,'#fff','800','sans-serif');SH_TXT(g,'台彎彩券',430,64,38,'#fff');},0.45));
  FP(zc,2.62,w-0.6,0.6,TXE(256,48,(g,W,H)=>{g.fillStyle='#f6a02a';g.fillRect(0,0,W,H);SH_TXT(g,'買運彩 看比賽 滿千即可兌換商品卡',W/2,H/2+1,17,'#c8202a');},0.4),-0.4);
  const rt=TXE(128,128,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#d42a2a';g.beginPath();g.arc(W/2,H/2,60,0,7);g.fill();SH_TXT(g,'台彎',W/2,44,34,'#fff');SH_TXT(g,'運彩',W/2,86,34,'#fff');},0.5);
  const rc=new THREE.Mesh(new THREE.CylinderGeometry(0.9,0.9,0.25,24),[M('#fff'),rt,rt]);rc.rotation.x=Math.PI/2;rc.position.set(FE-0.92,GH+3.6,z2-0.4);S.add(rc);};
 D64.yho=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.6,w-0.3,1.2,TXE(512,112,(g,W,H)=>{g.fillStyle='#d8302a';g.fillRect(0,0,W,H);SH_TXT(g,'永 禾 豆 漿',W/2,42,58,'#fff');SH_TXT(g,'早點．宵夜／營業24小時',W/2,92,30,'#fff');},0.45));
  void 0;cyl(FE+1.15,1.15,z1+1.0,0.3,0.28,0.4,M('#c9ccd0'),12);};
 // ---- V68 西側（門朝東）：富華街～碧華街（照 109/142/146/150/129/154/139）----
 const FPW=(z,y,w,h,mat,dx=0)=>vplane(FW+0.06+dx,y,z,w,h,mat,Math.PI/2);
 const VBOXW=(z,y0,len,vt,col,xa=FW,xb=FW+0.95)=>{const c=M(col);boxR(xa,xb,z-0.1,z+0.1,y0,len,[c,c,c,c,vt,vt],{cast:false});addLight((xa+xb)/2+0.6,y0+len/2,z,'#fff4dd',4,'sign');};
 const SIDEW=(o,south,y,w,h,mat)=>vplane(FW-w/2-0.2,y,south?o.z2+0.06:o.z1-0.06,w,h,mat,south?0:Math.PI);
 D64.mkx=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const t=TXE(512,128,(g,W,H)=>{g.fillStyle='#2f6a3a';g.fillRect(0,0,W,H);for(let i=0;i<500;i++){g.fillStyle=pick(['#3f7a3a','#25582e','#4a8a44']);g.fillRect(rnd()*W,rnd()*H,4,3);}SH_TXT(g,'迷客廈',150,44,46,'#f4f4ee');SH_TXT(g,'Milk Shap',150,96,34,'#f4f4ee','900','sans-serif');SH_TXT(g,'牧場主題飲品',380,96,30,'#f4f4ee');},0.4);
  FPW(zc,GH+0.7,w-0.3,1.35,t);SIDEW(o,true,GH+0.7,6,1.35,t);void 0;};
 D64.bls=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.8,w-0.3,1.5,TXE(512,144,(g,W,H)=>{g.fillStyle='#24418a';g.fillRect(0,0,W,H);g.strokeStyle='#e8e0c8';g.lineWidth=3;g.strokeRect(8,8,W-16,H-16);SH_TXT(g,"BLISS' PESTO",W/2,34,24,'#e8e0c8','900','serif');SH_TXT(g,'布莉斯義大利麵',W/2,78,50,'#f4f0e6');SH_TXT(g,'SPAGHETTI・RISOTTO・GRATIN・FRIES FOOD',W/2,120,15,'#e8e0c8','800','serif');},0.45));
  void 0;
  boxR(FW,FW+1.2,z2-0.55,z2-0.4,GH+1.8,1.3,[M('#1d2a4a'),M('#1d2a4a'),M('#1d2a4a'),M('#1d2a4a'),TXE(96,96,(g,W,H)=>{g.fillStyle='#24418a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(W/2,44,22,0,7);g.fill();SH_TXT(g,'Pesto',W/2,46,14,'#24418a','900','serif');SH_TXT(g,'布莉斯',W/2,80,16,'#fff');},0.4),TXE(96,96,(g,W,H)=>{g.fillStyle='#24418a';g.fillRect(0,0,W,H);SH_TXT(g,'BLISS',W/2,48,22,'#fff','900','serif');},0.4)],{cast:false});};
 D64.cht=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.65,w-0.3,1.25,TXE(512,112,(g,W,H)=>{g.fillStyle='#f4f4f2';g.fillRect(0,0,W*0.62,H);['#f2a030','#f2d21e','#4aaa4a','#2a7ad8'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(0,26+i*14,70,12);});g.fillStyle='#1f5fa8';g.beginPath();g.arc(110,56,26,0.5,Math.PI*1.8);g.lineWidth=8;g.strokeStyle='#1f5fa8';g.stroke();
   SH_TXT(g,'中華電訊',210,52,42,'#1f5fa8');SH_TXT(g,'Chunghwa Telecon',210,88,14,'#1f5fa8','800','sans-serif');g.fillStyle='#1f5fa8';g.fillRect(W*0.62,0,W*0.38,H);SH_TXT(g,'神瑙生活',W*0.81,56,38,'#fff');},0.45));
  VBOXW(z1+0.5,GH+1.8,5.4,TXE(112,480,(g,W,H)=>{g.fillStyle='#1f5fa8';g.fillRect(0,0,W,H);g.fillStyle='#f4f4f2';g.fillRect(0,0,W,140);for(let i=0;i<3;i++)SH_TXT(g,'華電信'[i],W/2,30+i*40,34,'#1f5fa8');SH_TXT(g,'senao',W/2,180,26,'#fff','900','sans-serif');for(let i=0;i<4;i++)SH_TXT(g,'神瑙數位'[i],W/2,230+i*56,46,'#fff');},0.45),'#1f5fa8');
  boxR(FW+1.6,FW+2.0,z1+1.2,z1+2.4,GH+1.0,1.3,M('#1d1d1f'),{});FPW(z1+1.8,GH+1.65,1.1,1.1,TXE(64,64,(g,W,H)=>{g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);SH_TXT(g,'特價',W/2,20,16,'#3aff6a');SH_TXT(g,'PDA',W/2,44,16,'#ff5aff');},0.9),2.02);};
 D64.dhw=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.75,w-0.3,1.5,TXE(512,144,(g,W,H)=>{const gr=g.createRadialGradient(W/2,H/2,10,W/2,H/2,W/2);gr.addColorStop(0,'#3a5ad8');gr.addColorStop(1,'#1a2a8a');g.fillStyle=gr;g.fillRect(0,0,W,H);g.strokeStyle='#f2d21e';g.lineWidth=6;g.beginPath();g.moveTo(0,H-30);g.quadraticCurveTo(W*0.6,H-60,W,40);g.stroke();
   SH_TXT(g,'東樺文理補習班',W/2,56,58,'#fff');SH_TXT(g,'華東連鎖班系  SINCE 1992',W/2,112,24,'#fff');},0.45));
  FPW(zc,GH+2.6,w-0.8,1.4,TXE(256,96,(g,W,H)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,W,H);SH_TXT(g,'Miss Chang（張老師）',W/2,22,16,'#c8302a','700','serif');SH_TXT(g,'全方位英文教育中心',W/2,48,18,'#c8302a');SH_TXT(g,'ABC',W*0.3,78,30,'#e85a9a','900','sans-serif');},0.3),0.03);
  for(const[zz,c,t1]of[[z1+1.0,'#f4f2ee','高中英文聽力寫作'],[z2-0.8,'#e8302a','高中國文閱讀寫作']])void 0;};
 D64.wtg=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.3,TXE(512,128,(g,W,H)=>{g.fillStyle='#f06a2a';g.fillRect(0,0,W,H);g.fillStyle='#ecebe8';g.fillRect(10,8,W-20,H-36);SH_TXT(g,'五同號',130,52,56,'#5a5a5a','900','serif');SH_TXT(g,'WOOTEE',350,40,40,'#5a5a5a','900','serif');SH_TXT(g,'World Of Outstanding Tea',350,74,15,'#5a5a5a','700','serif');},0.45));
  boxR(FW-3.6,FW-2.6,zc-1.2,zc+1.2,0.15,1.0,M('#d8602a'),{col:1});void 0;};
 const DLU=TXE(512,128,(g,W,H)=>{g.fillStyle='#1f6a4a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=10;g.beginPath();g.arc(56,60,30,0.5,Math.PI*1.7);g.stroke();g.strokeStyle='#e8302a';g.lineWidth=5;g.beginPath();g.moveTo(36,40);g.lineTo(76,80);g.moveTo(76,40);g.lineTo(36,80);g.stroke();
   SH_TXT(g,'大睦眼鏡',220,58,60,'#fff');SH_TXT(g,'三重驗光所',420,56,34,'#fff');SH_TXT(g,'HOYO 特約代理店',260,108,20,'#fff','800','sans-serif');},0.45);
 D64.dlu=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.65,w-0.3,1.3,DLU);SIDEW(o,false,GH+0.65,6,1.3,DLU);
  void 0;
  for(const zz of[z1+0.3,z2-0.3])boxR(FW-0.5,FW+0.1,zz-0.3,zz+0.3,0.15,GH-0.15,M('#1d1d1f'),{col:1});
  const p=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.9,8),M('#f2a030'));p.position.set(FW+1.3,0.6,z1+0.2);S.add(p);};
 // 7-TEN 五華門市：樓上伊人坊、心算、蔬食環保招牌，2F 座位區
 D64.s7w=o=>{const{z1,z2}=o,zc=(z1+z2)/2;FPW(zc+1.5,GH+1.3,2.2,0.8,TXE(160,64,(g,W,H)=>{g.fillStyle='#f4f2c8';g.fillRect(0,0,W,H);g.fillStyle='#4a9a4a';g.beginPath();g.arc(30,30,18,0,7);g.fill();SH_TXT(g,'2F 座位區',100,34,22,'#2a5a2a');},0.4),0.02);
  boxR(FW,FW+1.3,z2-0.5,z2-0.35,GH+3.6,1.0,[M('#8a1e4a'),M('#8a1e4a'),M('#8a1e4a'),M('#8a1e4a'),TXE(160,96,(g,W,H)=>{g.fillStyle='#8a1e4a';g.fillRect(0,0,W,H);SH_TXT(g,'伊人坊',W/2,38,34,'#fff');SH_TXT(g,'髮型沙龍',W/2,74,22,'#fff');},0.4),TXE(160,96,(g,W,H)=>{g.fillStyle='#8a1e4a';g.fillRect(0,0,W,H);SH_TXT(g,'伊人坊',W/2,48,34,'#fff');},0.4)],{cast:false});
  VBOXW(z2-0.6,GH+4.8,3.6,TXE(96,320,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#2a9a5a';g.fillRect(4,4,W-8,H-8);SH_TXT(g,'心',W/2,70,70,'#fff');SH_TXT(g,'算',W/2,170,70,'#fff');SH_TXT(g,'教育部立案',W/2,250,14,'#fff');},0.4),'#2a9a5a');
  FPW(z2-1.8,GH+3.3,2.4,1.3,TXE(192,112,(g,W,H)=>{g.fillStyle='#f2d21e';g.fillRect(0,0,W,H);SH_TXT(g,'蔬食環保',W/2,24,26,'#c8302a');SH_TXT(g,'救地球',W/2,56,26,'#c8302a');SH_TXT(g,'浩瀚國術館',W/2,88,20,'#c8302a');},0.3),0.03);};
 D64.mmn=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.25,TXE(256,96,(g,W,H)=>{g.fillStyle='#eeedea';g.fillRect(0,0,W,H);g.font=`900 50px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#8a8a90';g.fillText('滿滿牛肉麵',W/2,50);},0.4));
  void 0;};
 D64.cby=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.75,w-0.3,1.55,TXE(512,144,(g,W,H)=>{g.fillStyle='#b8183a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(40,32,68,68);['#e63946','#f4a261','#2a9d8f','#3a86ff'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(56+i*10,48+i*6,14,30);});
   SH_TXT(g,'COMEBAY',290,66,74,'#fff','900','sans-serif');SH_TXT(g,"無可取代的單杯現萃   The world's tea shop",W/2+30,122,17,'#fff','800','sans-serif');},0.45));
  void 0;};
 D64.chf=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const t=TXE(512,128,(g,W,H)=>{g.fillStyle='#5a2a2a';g.fillRect(0,0,W,H);g.fillStyle='#f2df8a';g.fillRect(6,6,W-12,H-34);g.fillStyle='#f4f0e0';g.fillRect(150,26,70,44);g.fillStyle='#c8302a';g.beginPath();g.arc(200,36,14,0,7);g.fill();g.fillStyle='#6a9a3a';g.fillRect(160,36,20,18);
   g.font=`900 64px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5a2a2a';g.fillText('陳家飯檀',360,50);SH_TXT(g,'DELICIOUS CAFETERIA',W*0.68,H-14,18,'#f2df8a','800','sans-serif');},0.45);
  FPW(zc,GH+0.7,w-0.3,1.4,t);SIDEW(o,false,GH+0.7,6,1.4,t);
  const GRD=TXA(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#f4f4f0';g.lineWidth=4;for(let i=0;i<=W;i+=21){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(W,i);g.stroke();}});
  void 0;VBOXW(z2-0.3,GH+1.6,3.6,TXE(64,320,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'脆皮雞排'[i],W/2,50+i*70,48,'#d42a2a');},0.4),'#f6d21e');
  };
 // 碧華國小轉角：黑糖粉圓攤（鐵皮屋＋乳牛花紋）、大全中醫開幕紅布條、頌思牙醫藍色箭頭牌、蔥油餅推車
 function V68_corner(){const zA=-135.6,zB=-141.4,xa=FW-4.2,xb=FW-1.9,zc=(zA+zB)/2;
  const COW=TXE(256,128,(g,W,H)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,W,H);g.fillStyle='#1d1d1f';for(const[x,y,r]of[[30,30,22],[110,70,30],[200,30,24],[220,100,18],[60,100,16]]){g.beginPath();g.ellipse(x,y,r*1.3,r,0.4,0,7);g.fill();}},0.3);
  boxR(xa,xb,zB,zA,0.15,2.6,[COW,COW,M('#8a8478'),M('#8a8478'),COW,COW],{col:1});
  const rf=new THREE.Mesh(new THREE.BoxGeometry(3.4,0.08,6.6),M('#a06a3a'));rf.position.set((xa+xb)/2+0.4,2.95,zc);rf.rotation.z=-0.1;S.add(rf);
  const BS=TXE(512,96,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);SH_TXT(g,'黑糖粉圓',W*0.36,48,58,'#f4f0e6','900','serif');g.strokeStyle='#f4f0e6';g.lineWidth=3;g.beginPath();g.arc(W*0.62,48,28,0,7);g.stroke();SH_TXT(g,'圓',W*0.62,50,32,'#f4f0e6');g.fillStyle='#f4f0e6';g.fillRect(W*0.75,6,W*0.23,H-12);g.fillStyle='#5a3a2a';g.fillRect(W*0.8,30,W*0.13,56);},0.45);
  vplane(xb+0.06,3.4,zc,5.4,1.0,BS,Math.PI/2);vplane((xa+xb)/2,3.4,zA+0.06,2.4,1.0,BS,0);
  vplane(xb+0.08,1.9,zc+0.5,4.0,1.1,TXE(512,128,(g,W,H)=>{g.fillStyle='#e8202a';g.fillRect(0,0,W,H);SH_TXT(g,'賀',50,64,60,'#f6e04a');SH_TXT(g,'大全中醫診所',290,34,40,'#f6e04a');SH_TXT(g,'開幕期間 掛號優惠',290,78,34,'#f6e04a');SH_TXT(g,'碧華街323號  02-8983-6900',290,112,20,'#fff');},0.4),Math.PI/2);
  for(const dz of[-1.6,0.4]){boxR(xb+0.3,xb+1.2,zA-0.4+dz-1.4,zA-0.4+dz,0.15,1.0,M('#f4f0e0'),{col:1});vplane(xb+1.22,0.8,zA-0.4+dz-0.7,1.3,0.5,TXE(128,48,(g,W,H)=>{g.fillStyle='#f2c430';g.fillRect(0,0,W,H);SH_TXT(g,'山東蔥油餅',W/2,H/2+1,22,'#c8302a');},0.3),Math.PI/2);}
  cyl(FW+0.6,0.15,zA+0.3,0.08,0.1,5.6,M('#8a8e92'),8);const sg=TXE(192,128,(g,W,H)=>{g.fillStyle='#2a5aa0';g.fillRect(0,0,W,H);SH_TXT(g,'頌思',60,40,40,'#fff');SH_TXT(g,'牙醫診所',60,88,22,'#fff');g.fillStyle='#fff';g.beginPath();g.arc(150,64,30,0,7);g.fill();SH_TXT(g,'➜',150,66,36,'#2a5aa0');},0.4);
  boxR(FW+0.55,FW+0.65,zA-0.6,zA+1.6,4.0,1.3,[sg,sg,M('#2a5aa0'),M('#2a5aa0'),M('#2a5aa0'),M('#2a5aa0')],{cast:false});
  {const st=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.6,1.8),M('#2a8a4a'));st.position.set(FW+0.6,5.9,zA+0.5);S.add(st);}
  idle(xb+1.6,zA-0.8,-Math.PI/2,{style:'pony'});idle(xb+1.7,zA-1.6,-Math.PI/2,{});}
 // ---- V69：富華街～93巷～87巷 東側（照 101/97/93/128/91/126/122 五華街）----
 const ARM=(x0,x1,y,z)=>boxR(Math.min(x0,x1),Math.max(x0,x1),z-0.04,z+0.04,y-0.04,0.08,M('#6a6e72'),{cast:false});
 const NZS=TXE(512,112,(g,W,H)=>{g.fillStyle='#d8202a';g.fillRect(0,0,W,H);SH_TXT(g,'nzs',90,56,62,'#fff','900','sans-serif');SH_TXT(g,'新姿生',260,54,66,'#fff');g.fillStyle='#fff';g.beginPath();g.arc(450,48,34,0,7);g.fill();g.fillStyle='#2a8ad8';g.beginPath();g.arc(450,48,29,0,7);g.fill();SH_TXT(g,'H',450,50,32,'#2a9a4a','900','sans-serif');SH_TXT(g,'新姿生五華大藥局',430,98,16,'#fff');},0.45);
 D64.nzs=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.65,w-0.3,1.4,NZS);SIDEP(o,true,GH+0.65,7,1.4,NZS);
  SIDEP(o,true,GH+2.4,3.2,1.4,TXE(256,112,(g,W,H)=>{g.fillStyle='#e8302a';g.fillRect(0,0,W,H);SH_TXT(g,'EZ FITNES',W/2,34,36,'#fff','900','sans-serif');SH_TXT(g,'24H 健身房  TEL:2988-8368',W/2,80,16,'#fff');},0.4));
  void 0;
  const cs=['#e63946','#f4a261','#f6d21e','#2a9d8f','#3a86ff','#9b5de5'];for(let i=0;i<18;i++){const a=i/17*Math.PI;const b=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),M(cs[i%6]));b.position.set(FE+2.2,0.2+Math.sin(a)*2.3,zc+Math.cos(a)*1.2);S.add(b);}
  boxR(FE-0.9,FE,z2-0.35,z2-0.2,GH+3.2,2.2,[M('#d8202a'),M('#d8202a'),M('#d8202a'),M('#d8202a'),TXE(96,224,(g,W,H)=>{g.fillStyle='#d8202a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(6,6,W-12,H-12);SH_TXT(g,'藥',W/2,H/2,80,'#fff');},0.45),TXE(96,224,(g,W,H)=>{g.fillStyle='#d8202a';g.fillRect(0,0,W,H);SH_TXT(g,'藥',W/2,H/2,80,'#fff');},0.45)],{cast:false});};
 D64.tw=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.65,w-0.3,1.3,TXE(512,128,(g,W,H)=>{g.fillStyle='#d8b030';g.fillRect(0,0,W,H);g.fillStyle='#f8f8f6';g.fillRect(8,8,W-16,H-16);SH_TXT(g,'TRUE W',150,56,52,'#1d1d1f','900','sans-serif');g.strokeStyle='#d8b030';g.lineWidth=5;g.beginPath();g.arc(275,56,24,0,7);g.stroke();SH_TXT(g,'ON',340,56,52,'#1d1d1f','900','sans-serif');SH_TXT(g,'初韻',420,56,30,'#1d1d1f');SH_TXT(g,'幸韻・每一天  Your Luctea Day',W/2-20,100,18,'#3a3a3a','800','sans-serif');},0.45));
  void 0;
  const gd=TXE(128,128,(g,W,H)=>{g.fillStyle='#d8a828';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#fff6d0';g.lineWidth=4;g.beginPath();g.arc(64,64,50,0,7);g.stroke();SH_TXT(g,'W',64,66,56,'#fff6d0','900','serif');},0.5);
  const dc=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,0.18,24),[M('#d8a828'),gd,gd]);dc.rotation.x=Math.PI/2;dc.position.set(FE-0.8,GH+3.3,z1+0.6);S.add(dc);ARM(FE,FE-0.1,GH+3.3,z1+0.6);
  const YF=M('#e8c030');for(const zz of[z1+0.9,z2-0.6])void 0;};
 D64.xs=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.5,w-0.3,1.0,TXE(256,64,(g,W,H)=>{g.fillStyle='#f2eee4';g.fillRect(0,0,W,H);g.font=`900 44px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d1d1f';g.fillText('小說漫畫',W/2,34);},0.3));
  for(let i=0;i<16;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(R(0.2,0.35),6,5),M(pick(['#4f8a3a','#3f7a3a','#6a9a4a'])));b.position.set(FE-0.15,GH-0.1-R(0,0.6),z1+0.2+i*(w-0.4)/15);S.add(b);}
  void 0;};
 D64.dyz=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const LG=(g,x,y,s)=>{g.fillStyle='#f4f4f0';g.fillRect(x-s,y-s*0.3,s*2,s*1.3);g.fillStyle='#2a2a2a';g.beginPath();g.moveTo(x-s*1.15,y-s*0.2);g.lineTo(x,y-s*1.1);g.lineTo(x+s*1.15,y-s*0.2);g.lineTo(x+s*0.85,y-s*0.2);g.lineTo(x,y-s*0.8);g.lineTo(x-s*0.85,y-s*0.2);g.fill();g.fillStyle='#2a9a3a';g.beginPath();g.ellipse(x,y+s*0.3,s*0.35,s*0.2,-0.6,0,7);g.fill();};
  FP(zc,GH+0.75,w-0.3,1.5,TXE(512,144,(g,W,H)=>{g.fillStyle='#3ab03a';g.fillRect(0,0,W,H);LG(g,110,84,46);SH_TXT(g,'大苑仔',320,78,78,'#fff');},0.45));
  void 0;
  const sq=TXE(128,160,(g,W,H)=>{g.fillStyle='#3ab03a';g.fillRect(0,0,W,H);LG(g,W/2,64,34);SH_TXT(g,'大苑仔',W/2,124,30,'#fff');SH_TXT(g,'SINCE 2001',W/2,148,11,'#fff','800','sans-serif');},0.45);
  boxR(FE-1.4,FE,z2-0.42,z2-0.25,GH+2.6,1.8,[M('#3ab03a'),M('#3ab03a'),M('#3ab03a'),M('#3ab03a'),sq,sq],{cast:false});
  void 0;};
 D64.ld=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc-0.6,GH-0.3,3.0,0.65,TXE(256,56,(g,W,H)=>{g.fillStyle='#f6d23a';g.fillRect(0,0,W,H);SH_TXT(g,'六堆小吃',W*0.36,28,34,'#c8302a');SH_TXT(g,'五華店',W*0.82,30,18,'#2a6a2a');},0.4),0.0);
  const aw=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.06,w*0.5),M('#e8d8b0'));aw.position.set(FE-0.5,GH-0.65,zc+w*0.2);aw.rotation.z=0.35;S.add(aw);
  boxR(FE-0.9,FE+0.4,zc+0.2,zc+1.8,0.15,1.0,[M('#e8607a'),M('#e8607a'),M('#f6d23a'),M('#ddd'),M('#e8607a'),M('#e8607a')],{col:1});FP(zc+1.0,0.85,1.5,0.5,TXE(128,40,(g,W,H)=>{g.fillStyle='#f6d23a';g.fillRect(0,0,W,H);SH_TXT(g,'燒餅・油條',W/2,H/2+1,20,'#c8302a');},0.3),0.92);
  VBOX(z1+0.5,GH+0.6,4.0,TXE(96,400,(g,W,H)=>{g.fillStyle='#f6d23a';g.fillRect(0,0,W,H);g.fillStyle='#d8302a';g.fillRect(8,8,W-16,H-16);for(let i=0;i<4;i++)SH_TXT(g,'中山口味'[i],W/2,60+i*88,64,'#f6e04a');},0.4),'#f6d23a');
  {const t=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.05,w),M('#c9c4b6'));t.position.set(FE-0.9,2.6,zc);t.rotation.z=0.12;S.add(t);}};
 // 93巷以南：藏老滷（黑底金龍）、夾娃娃機＋開放居酒屋、OPPA 全正通訊、上虹小火鍋、麥當樂、日藥本鋪（87巷口）
 D64.zl=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const DR=TXE(512,192,(g,W,H)=>{g.fillStyle='#1a1a1c';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=8){g.fillStyle='#232326';g.fillRect(0,y,W,3);}
   for(const s of[-1,1]){const cx=W/2+s*190;g.strokeStyle='#c9a040';g.lineWidth=14;g.beginPath();g.moveTo(cx,20);g.bezierCurveTo(cx+s*40,60,cx-s*40,100,cx,140);g.bezierCurveTo(cx+s*30,170,cx-s*10,180,cx-s*20,186);g.stroke();g.fillStyle='#e8c050';g.beginPath();g.arc(cx,22,16,0,7);g.fill();}
   g.fillStyle='#c9a040';g.fillRect(W/2-140,40,280,110);g.fillStyle='#d8202a';g.fillRect(W/2-132,48,264,94);SH_TXT(g,'藏老滷',W/2,96,72,'#f6e04a');},0.4);
  FP(zc,GH+1.3,w-0.3,2.6,DR);SIDEP(o,false,GH+1.3,6,2.6,DR);void 0;};
 D64.claw=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;for(let i=0;i<Math.floor((w-0.4)/0.9);i++){const z=z1+0.65+i*0.9;void 0;}
  addLight(FE+0.5,1.6,zc,'#e070ff',4,'sign');
  FP(zc,GH+1.0,w-0.3,1.8,TXE(256,128,(g,W,H)=>{g.fillStyle='#14143a';g.fillRect(0,0,W,H);g.fillStyle='#e8602a';for(let i=0;i<12;i++){g.beginPath();g.arc(rnd()*W,rnd()*H*0.4,6,0,7);g.fill();}SH_TXT(g,'開放!',W*0.38,58,52,'#fff');SH_TXT(g,'五華店',W*0.82,24,16,'#fff');SH_TXT(g,'うようよ居酒屋',W*0.4,108,18,'#e83a3a');g.fillStyle='#ddd';g.beginPath();g.arc(W*0.82,74,26,0,7);g.fill();},0.4),0.05);};
 D64.op=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.85,w-0.3,1.7,TXE(512,160,(g,W,H)=>{g.fillStyle='#3a9a5a';g.fillRect(0,0,W,H);SH_TXT(g,'OPPA',W/2,72,110,'#f4f4f0','700','sans-serif');SH_TXT(g,'全正通訊',W-80,140,22,'#fff');},0.45));
  void 0;
  VBOX(z1+0.35,0.6,2.0,TXE(64,192,(g,W,H)=>{g.fillStyle='#d8302a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'專業包膜'[i],W/2,26+i*44,36,'#fff');},0.35),'#d8302a',FE-0.5,FE);};
 D64.sh=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.85,w-0.3,1.6,TXE(384,160,(g,W,H)=>{g.fillStyle='#e8b8d0';g.fillRect(0,0,W,H);g.fillStyle='#c890b0';g.fillRect(0,0,52,H);for(let i=0;i<5;i++)SH_TXT(g,'三重五華店'[i],26,18+i*30,22,'#6a2a4a');
   g.font=`900 72px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3a1a2a';g.fillText('上虹',200,86);SH_TXT(g,'小火鍋',326,40,30,'#6a2a4a');SH_TXT(g,'外帶專線',326,130,14,'#6a2a4a');},0.45));};
 D64.mcd=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const DK=M('#2c2c30'),WT=M('#f2f2ee');
  boxR(FE-0.35,FE+0.05,z1,z2,GH-0.6,0.6,WT,{});boxR(FE-0.35,FE+0.05,z1,z1+0.35,0.15,GH+3.6,WT,{col:1});boxR(FE-0.35,FE+0.05,z2-0.35,z2,0.15,GH+3.6,WT,{col:1});boxR(FE-0.36,FE+0.05,z1,z2,GH+3.4,0.4,WT,{});
  FP(zc,GH+1.6,w-0.7,3.0,TXE(256,128,(g,W,H)=>{g.fillStyle='#2c2c30';g.fillRect(0,0,W,H);g.fillStyle='#3a3a40';g.fillRect(20,10,60,50);g.fillRect(100,10,60,50);g.fillRect(180,10,60,50);g.fillStyle='#1d1d20';g.fillRect(0,64,W,30);SH_TXT(g,'麥當樂',60,80,22,'#f2c12e');},0.35),0.4);
  boxR(FE-0.1,FE+2.6,z1+0.35,z2-0.35,GH-0.62,0.02,DK,{});const rd=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.4,2.2),M('#d8202a'));rd.position.set(FE+0.2,GH-0.4,zc);S.add(rd);
  void 0;};
 const RZ=TXE(512,112,(g,W,H)=>{g.fillStyle='#e5202e';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(24,22,64,64);SH_TXT(g,'日藥',56,42,20,'#fff');SH_TXT(g,'本鋪',56,68,20,'#fff');SH_TXT(g,'日藥本鋪',260,50,66,'#fff');SH_TXT(g,'JAPAN MEDICAL',260,96,16,'#fff','800','sans-serif');},0.45);
 D64.rz=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.65,w-0.3,1.35,RZ);SIDEP(o,true,GH+0.65,7,1.35,RZ);
  void 0;
  FP(zc+0.8,GH+3.9,3.0,0.7,RZ,0.02);
  const DZ=TXE(192,224,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(6,6,W-12,H-12);SH_TXT(g,'大家鍋',W/2,50,48,'#1f3aa0');SH_TXT(g,'100',W/2,140,96,'#e8302a','900','sans-serif');SH_TXT(g,'平價小火鍋',W/2,200,20,'#e8302a');},0.45);
  boxR(FE-1.8,FE,z2-0.45,z2-0.3,GH+4.8,2.4,[M('#f6d21e'),M('#f6d21e'),M('#f6d21e'),M('#f6d21e'),DZ,DZ],{cast:false});
  VBOX(z2-0.35,0.5,1.8,TXE(64,176,(g,W,H)=>{g.fillStyle='#e5202e';g.fillRect(0,0,W,H);SH_TXT(g,'藥',W/2,40,44,'#fff');SH_TXT(g,'88',W/2,120,40,'#f6e04a','900','sans-serif');},0.4),'#e5202e',FE-0.5,FE);};
 // ---- V70：五華街 87巷以南～盡頭 東側（照 85/116/112/110/73/71/67/92 五華街）----
 const FMS=TXE(512,96,(g,W,H)=>{g.fillStyle='#fbfbf8';g.fillRect(0,0,W,H);g.fillStyle='#2a9a4a';g.fillRect(0,0,W,16);g.fillStyle='#1f6ad0';g.fillRect(0,H-12,W,12);g.fillStyle='#2a9a4a';g.fillRect(120,34,34,12);g.fillStyle='#1f6ad0';g.fillRect(120,48,34,12);SH_TXT(g,'全佳',196,48,32,'#1f6ad0');SH_TXT(g,'FamilyMark',330,48,38,'#1f6ad0','900','sans-serif');},0.6);
 D64.fm=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.45,w-0.3,0.95,FMS);SIDEP(o,false,GH+0.45,7,0.95,FMS);
  for(const zz of[z1+w*0.34,z1+w*0.67])boxR(FE-0.25,FE+0.35,zz-0.3,zz+0.3,0.15,GH-0.15,M('#e8e6e0'),{col:1});
  const t=TXE(96,192,(g,W,H)=>{g.fillStyle='#fbfbf8';g.fillRect(0,0,W,H);g.fillStyle='#2a9a4a';g.fillRect(0,0,22,H);g.fillStyle='#1f6ad0';g.fillRect(W-14,0,14,H);g.save();g.translate(W/2+4,H/2);g.rotate(-Math.PI/2);SH_TXT(g,'FamilyMark',0,0,26,'#1f6ad0','900','sans-serif');g.restore();},0.6);
  boxR(FE-0.95,FE,z1+0.5,z1+0.7,GH+2.2,2.2,[M('#eee'),M('#eee'),M('#eee'),M('#eee'),t,t],{cast:false});
  for(let i=0;i<3;i++)void 0;};
 D64.bf=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.75,w-0.3,1.5,TXE(512,144,(g,W,H)=>{g.fillStyle='#e8302a';g.fillRect(0,0,W,H);g.fillStyle='#f6d21e';g.fillRect(8,8,W-16,H-40);g.font=`900 64px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3a2a1a';g.fillText('八方雲聚',W/2,58);SH_TXT(g,'鍋貼水餃專賣店',W/2,124,22,'#fff');},0.45));
  void 0;
  VBOX(z2-0.35,GH+0.6,5.2,TXE(96,400,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);g.fillStyle='#e8302a';g.fillRect(0,H-70,W,70);for(let i=0;i<4;i++)SH_TXT(g,'八方雲聚'[i],W/2,50+i*72,58,'#3a2a1a');},0.45),'#f6d21e');};
 D64.gc=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.6,w-0.3,1.3,TXE(384,112,(g,W,H)=>{g.fillStyle='#1f6a4a';g.fillRect(0,0,W,H);g.strokeStyle='#d8b050';g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);SH_TXT(g,'國　晶',W/2,58,64,'#e8c060');},0.4));
  FP(zc+0.6,GH+2.5,w-1.4,1.1,TXE(384,96,(g,W,H)=>{g.fillStyle='#1f6a4a';g.fillRect(0,0,W,H);g.strokeStyle='#d8b050';g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);SH_TXT(g,'國晶眼鏡',W/2,50,58,'#e8c060');},0.4),0.06);
  for(const zz of[z1+0.35,z2-0.35])FP(zz,1.5,0.5,2.0,TXE(48,192,(g,W,H)=>{g.fillStyle='#1f6a4a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'國晶眼鏡'[i],W/2,26+i*46,34,'#e8c060');},0.35),-0.3);
  VBOX(z1+0.4,GH+3.6,4.4,TXE(96,400,(g,W,H)=>{g.fillStyle='#1f6a4a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'國晶眼鏡'[i],W/2,58+i*90,70,'#e8c060');},0.4),'#1f6a4a');};
 const F50=TXE(512,112,(g,W,H)=>{g.fillStyle='#f6dc2a';g.fillRect(0,0,W,H);g.fillStyle='#1f4fb0';g.beginPath();g.ellipse(W/2,H/2,90,40,0,0,7);g.fill();SH_TXT(g,'50崗',W/2,H/2+2,50,'#fff');},0.5);
 D64.f50=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.7,w-0.3,1.4,F50);SIDEP(o,true,GH+0.7,7,1.4,F50);
  const XW=TXE(512,112,(g,W,H)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,W*0.68,H);g.fillStyle='#4aaa4a';g.fillRect(W*0.68,0,W*0.32,H);SH_TXT(g,'學悟處',140,46,48,'#3a6a8a');SH_TXT(g,'一對一 文理補習班',330,40,22,'#3a6a8a');SH_TXT(g,'8985-7101',W*0.84,44,30,'#fff','900','sans-serif');SH_TXT(g,'由75巷進入 ➜',W*0.84,86,18,'#f2a030');},0.4);
  FP(zc,GH+6.6,w-0.3,1.4,XW,0.03);SIDEP(o,true,GH+6.6,7,1.4,XW);
  boxR(FE-0.9,FE,z1+0.4,z1+0.56,GH+1.8,1.4,[M('#f6dc2a'),M('#f6dc2a'),M('#f6dc2a'),M('#f6dc2a'),F50,F50],{cast:false});
  // 轉角的麻辣臭豆腐攤
  void 0;void 0;
  VBOX(z2-0.4,0.3,2.4,TXE(64,224,(g,W,H)=>{g.fillStyle='#1f7a4a';g.fillRect(0,0,W,H);for(let i=0;i<5;i++)SH_TXT(g,'麻辣臭豆腐'[i],W/2,24+i*42,34,'#fff');},0.35),'#1f7a4a',FE-0.5,FE);
  };
 D64.hs=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const HS=TXE(512,112,(g,W,H)=>{g.fillStyle='#e8502a';g.fillRect(0,0,W,H);g.fillStyle='#6a3a8a';g.fillRect(0,H-26,W,26);g.fillStyle='#fff';g.beginPath();g.arc(48,46,30,0,7);g.fill();SH_TXT(g,'宏昇',48,48,20,'#c8302a');
   SH_TXT(g,'小籠包',150,30,30,'#fff');SH_TXT(g,'豆漿店',150,66,30,'#fff');SH_TXT(g,'早餐．消夜．點心',360,48,40,'#fff');SH_TXT(g,'營業時間：下午4:00～中午11:00',W/2,H-13,16,'#fff');},0.45);
  FP(zc,GH+0.65,w-0.3,1.3,HS);SIDEP(o,false,GH+0.65,7,1.3,HS);const aw=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.06,w-0.4),M('#2a7ad0'));aw.position.set(FE-0.55,GH-0.2,zc);aw.rotation.z=0.3;S.add(aw);
  void 0;
  for(const s of['鼎藏豐碩','雙捷運地王']){}cyl(FE-1.3,0.15,z2-0.4,0.06,0.06,4.6,M('#9a9ea2'),8);
  for(const[dz,t]of[[0.35,'鼎藏豐碩'],[-0.35,'雙捷運地王']])vplane(FE-1.3,3.6,z2-0.4+dz,0.6,1.9,TXE(48,176,(g,W,H)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,W,H);g.fillStyle='#f2c030';g.fillRect(0,H-30,W,30);for(let i=0;i<t.length;i++)SH_TXT(g,t[i],W/2,20+i*(130/t.length),20,'#5a4a2a');},0.3),Math.PI/2);};
 D64.rh=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.7,w-0.3,1.5,TXE(512,128,(g,W,H)=>{g.fillStyle='#1f4a7a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(60,56,36,0,7);g.fill();SH_TXT(g,'H',60,58,40,'#2a9a4a','900','sans-serif');SH_TXT(g,'仁華藥局',290,52,70,'#f4f0e0');SH_TXT(g,'健保特約藥局・處方箋調劑領藥',290,108,18,'#cde');},0.45));
  VBOX(z2-0.3,0.5,2.6,TXE(64,256,(g,W,H)=>{g.fillStyle='#1f4a9a';g.fillRect(0,0,W,H);for(let i=0;i<3;i++)SH_TXT(g,'超低價'[i],W/2,40+i*60,40,'#fff');},0.35),'#1f4a9a',FE-0.5,FE);};
 const SPR=TXE(512,144,(g,W,H)=>{g.fillStyle='#1f3a8a';g.fillRect(0,0,W,H);g.fillStyle='#3aa0a0';g.fillRect(0,H-24,W,24);g.fillStyle='#f26a8a';g.beginPath();g.ellipse(50,56,20,34,-0.5,0,7);g.fill();g.fillStyle='#4ab0e0';g.beginPath();g.ellipse(70,56,20,34,0.5,0,7);g.fill();
   SH_TXT(g,'春夫藥局',190,48,52,'#fff');SH_TXT(g,'SPRING PHARMACY',190,92,18,'#fff','800','sans-serif');g.fillStyle='#3aa08a';g.fillRect(320,22,64,64);SH_TXT(g,'藥',352,56,44,'#fff');SH_TXT(g,'慢性處方',450,40,26,'#fff');SH_TXT(g,'免費領藥',450,78,26,'#fff');SH_TXT(g,'各國名藥・奶粉尿布・醫學美容・保健食品',W/2,H-12,15,'#fff');},0.45);
 D64.spr=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.8,w-0.3,1.7,SPR);SIDEP(o,true,GH+0.8,7,1.7,SPR);
  FP(zc,GH+3.0,w-0.3,2.0,TXE(384,160,(g,W,H)=>{g.fillStyle='#cfe4f4';g.fillRect(0,0,W,H);SH_TXT(g,'安索 7天增強體力',W/2,40,34,'#1f3a8a');SH_TXT(g,'幫助肌肉生長',W/2,90,30,'#1f3a8a');for(let i=0;i<3;i++){g.fillStyle='#e8e8ee';g.fillRect(90+i*80,112,52,42);}},0.3),0.03);
  for(const zz of[z1+0.5,z2-0.5])boxR(FE-0.1,FE+0.6,zz-0.4,zz+0.4,0.15,GH-0.15,M('#1f3a8a'),{col:1});
  VBOX(z1+0.3,GH+2.6,3.2,TXE(96,320,(g,W,H)=>{g.fillStyle='#e8602a';g.fillRect(0,0,W,H);SH_TXT(g,'奶粉',W/2,90,56,'#fff');SH_TXT(g,'尿布',W/2,210,56,'#fff');},0.4),'#e8602a');};
 const LOT2=TXE(512,128,(g,W,H)=>{g.fillStyle='#f2cc4a';g.fillRect(0,0,W,H);g.fillStyle='#1f8a8a';g.beginPath();g.moveTo(W*0.6,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(W*0.45,H);g.closePath();g.fill();g.fillStyle='#e02a3a';g.beginPath();g.arc(70,62,30,0,7);g.fill();SH_TXT(g,'公益彩券',200,64,46,'#d42a2a');g.fillStyle='#d42a2a';g.beginPath();g.arc(370,62,34,0,7);g.fill();SH_TXT(g,'We',370,62,18,'#fff','800','sans-serif');SH_TXT(g,'台彎',460,64,34,'#fff');},0.45);
 D64.lt2=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.8,w-0.3,1.7,LOT2);SIDEP(o,false,GH+0.8,7,1.7,LOT2);
  for(const zz of[z1+0.6,z2-0.6])FP(zz,1.5,0.7,2.4,TXE(64,224,(g,W,H)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,W,H);g.fillStyle='#e02a2a';g.beginPath();g.arc(W/2,28,20,0,7);g.fill();for(let i=0;i<4;i++)SH_TXT(g,'運動彩券'[i],W/2,72+i*38,30,'#e02a2a');},0.35),-0.3);
  VBOX(z2-0.4,0.4,2.4,TXE(64,224,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);SH_TXT(g,'超',W/2,40,40,'#d42a2a');SH_TXT(g,'低',W/2,130,60,'#d42a2a');},0.4),'#f6d21e',FE-0.5,FE);
  FP(zc,GH+3.6,w-1,1.0,TXE(384,72,(g,W,H)=>{g.fillStyle='#2a8ab0';g.fillRect(0,0,W,H);SH_TXT(g,'堅持做最好  免費法律諮詢 ☎8983-0466',W/2,H/2+1,22,'#fff');},0.3),0.03);};
 D64.kdm=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.7,w-0.3,1.5,TXE(512,128,(g,W,H)=>{g.fillStyle='#f6dc3a';g.fillRect(0,0,W,H);SH_TXT(g,'卡',60,62,66,'#e8302a');SH_TXT(g,'多',130,62,66,'#3aa04a');SH_TXT(g,'磨',200,62,66,'#1f5ad0');g.fillStyle='#9a3aa0';g.beginPath();g.ellipse(380,62,120,44,0,0,7);g.fill();SH_TXT(g,'嬰童館',380,64,52,'#f6dc3a');},0.45));
  for(const zz of[z1+0.4,z2-0.4])VBOX(zz,0.4,2.4,TXE(64,224,(g,W,H)=>{g.fillStyle='#e8302a';g.fillRect(0,0,W,H/2);g.fillStyle='#f6d21e';g.fillRect(0,H/2,W,H/2);SH_TXT(g,'奶粉',W/2,40,26,'#fff');SH_TXT(g,'尿布',W/2,80,26,'#fff');SH_TXT(g,'低',W/2,170,48,'#e8302a');},0.4),'#f6d21e',FE-0.5,FE);};
 D64.hx=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.7,w-0.3,1.4,TXE(512,128,(g,W,H)=>{g.fillStyle='#fbf8f4';g.fillRect(0,0,W,H);g.fillStyle='#e85a8a';g.fillRect(0,H*0.45,W,H*0.55);SH_TXT(g,'HONG HISHY MAKE UP HARTRODUCTS WHOLESALE',W*0.62,22,14,'#1f3aa0','800','sans-serif');SH_TXT(g,'鴻詳',96,72,64,'#1f3aa0');SH_TXT(g,'專業美容髮品批發',340,86,40,'#1f3aa0');},0.45));};
 D64.dk2=o=>{const zc=(o.z1+o.z2)/2,w=o.z2-o.z1;FP(zc,GH+0.6,w-0.3,1.4,M('#2a3430'));void 0;};
 const WTS=TXE(512,112,(g,W,H)=>{g.fillStyle='#14a0b0';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(30,28,44,52);SH_TXT(g,'wotsons',230,56,62,'#fff','700','sans-serif');SH_TXT(g,'health',410,56,50,'#a8e04a','700','sans-serif');},0.5);
 D64.wts=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FP(zc,GH+0.6,w-0.3,1.25,WTS);SIDEP(o,true,GH+0.6,7,1.25,WTS);
  FP(zc,GH+2.6,w-0.3,2.2,TXE(256,96,(g,W,H)=>{g.fillStyle='#4ac8d8';g.fillRect(0,0,W,H);g.fillStyle='#2a9ab0';for(let x=0;x<W;x+=40)g.fillRect(x,0,4,H);g.fillStyle='#a8d8e8';for(let x=10;x<W;x+=40)g.fillRect(x,14,26,64);},0.2),0.04);
  for(const zz of[z1+0.4,z2-0.4])boxR(FE-0.1,FE+0.5,zz-0.3,zz+0.3,0.15,GH-0.15,M('#a8d84a'),{col:1});
  void 0;
  VBOX(z1+0.3,GH+1.4,3.4,TXE(96,320,(g,W,H)=>{g.fillStyle='#14a0b0';g.fillRect(0,0,W,H);for(let i=0;i<3;i++)SH_TXT(g,'屈臣式'[i],W/2,60+i*80,60,'#fff');g.fillStyle='#e02a3a';g.fillRect(W/2-14,285,28,20);},0.45),'#14a0b0');};
 // 晴空大地 服務中心：灰色現代建築、斜屋頂、紅色「熱銷破千戶」圍籬、後面大樹
 D64.qk=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const GR=M('#7a7e84');boxR(FE+0.6,FE+12,z1+0.5,z2-0.5,0.15,5.4,[GR,GR,M('#5a5e64'),GR,GR,GR],{col:1,block:1});
  {const r=new THREE.Mesh(new THREE.BoxGeometry(12.6,0.4,w-0.6),M('#6a6e74'));r.position.set(FE+6.3,5.6,zc);r.rotation.z=0.12;S.add(r);}
  vplane(FE+0.58,2.0,zc+2,w*0.42,3.6,TXE(256,192,(g,W,H)=>{g.fillStyle='#141416';g.fillRect(0,0,W,H);g.fillStyle='#ffe2b0';g.globalAlpha=0.35;g.fillRect(20,20,W-40,H-40);},0.5),-Math.PI/2);
  vplane(FE+0.58,4.4,zc-w*0.25,5.4,0.9,TXE(256,48,(g,W,H)=>{g.fillStyle='#7a7e84';g.fillRect(0,0,W,H);SH_TXT(g,'晴空大池',W/2,H/2+1,30,'#e8e8ea');},0.3),-Math.PI/2);
  vplane(FE+0.56,1.8,zc-w*0.28,5.6,2.8,TXE(256,128,(g,W,H)=>{g.fillStyle='#d8202a';g.fillRect(0,0,W,H);SH_TXT(g,'熱銷破千戶',W/2,52,40,'#f6e04a');SH_TXT(g,'雙捷運・3分鐘',W/2,96,20,'#fff');},0.4),-Math.PI/2);
  for(let i=0;i<4;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(0.35,8,6),M('#3f7a3a'));p.position.set(FE+0.2,0.55,z1+1+i*(w-2)/3);S.add(p);}
  for(let i=0;i<5;i++)tree(FE+R(13,15),z1+i*(w/4),1.6,'big');};
 // ---- V71：五華街西側 富華街～盡頭（照 101/97/91/126/122/85/116/110/73/71/92/57 五華街，由北往南）----
 const PILW=(z,c)=>boxR(FW-0.5,FW+0.1,z-0.3,z+0.3,0.15,GH-0.15,M(c),{col:1});
 const RND=(z,y,r,t,dx=0.6)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.2,24),[M('#eee'),t,t]);c.rotation.x=Math.PI/2;c.rotation.z=-Math.PI/2;c.position.set(FW+dx,y,z);S.add(c);};
 const W2=(o,fn,h=1.4,k=0.45)=>{const{z1,z2}=o;const t=TXE(512,Math.round(512*h/(z2-z1-0.3)/4)*4||128,fn,k);FPW((z1+z2)/2,GH+0.15+h/2,z2-z1-0.3,h,t);return t;};
 D64.wa=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const t=TXE(512,128,(g,W,H)=>{g.fillStyle='#1f7a6a';g.fillRect(0,0,W,H);g.strokeStyle='#e8f4ee';g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);SH_TXT(g,'唯安連鎖藥局',W/2,52,60,'#f4f0e4','900','serif');SH_TXT(g,'處方調劑・保健食品・醫療用品',W/2,104,20,'#e8f4ee');},0.45);
  FPW(zc,GH+0.75,w-0.3,1.5,t);SIDEW(o,true,GH+0.75,7,1.5,t);
  VBOXW(z1+0.4,GH+1.8,5.4,TXE(96,480,(g,W,H)=>{g.fillStyle='#1f7a6a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'連鎖藥局'[i],W/2,64+i*104,76,'#f4f0e4','900','serif');},0.45),'#1f7a6a');PILW(z1+0.3,'#d8d4c8');PILW(z2-0.3,'#d8d4c8');};
 D64.lly=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.8,w-0.3,1.6,TXE(512,144,(g,W,H)=>{g.fillStyle='#2a8a4a';g.fillRect(0,0,W,H*0.66);g.fillStyle='#f2c430';g.fillRect(0,H*0.66,W,H*0.34);g.font=`900 64px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#f4f0e4';g.fillText('李烈禾診所',W/2,50);SH_TXT(g,'小兒成人感冒／氣管炎／高血壓／糖尿病',W/2,120,24,'#c8302a');},0.45));
  FPW(z2-0.4,1.5,0.5,1.8,TXE(48,176,(g,W,H)=>{g.fillStyle='#2a8a4a';g.fillRect(0,0,W,H);for(let i=0;i<5;i++)SH_TXT(g,'烈禾藥局'[i]||'',W/2,26+i*36,28,'#fff');},0.35),0.02);};
 D64.xl=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.8,w-0.3,1.4,TXE(512,128,(g,W,H)=>{g.fillStyle='#3aaa3a';g.fillRect(0,0,W,H);SH_TXT(g,'小　林',170,64,66,'#f4f4ee');g.font=`italic 700 46px serif`;g.textAlign='center';g.fillStyle='#f4f4ee';g.fillText('Hair Studio',380,70);},0.45));
  void 0;};
 D64.coco=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.8,w-0.3,1.6,TXE(512,160,(g,W,H)=>{g.fillStyle='#f06a2a';g.fillRect(0,0,W,H);SH_TXT(g,'CoCo',150,82,96,'#f4f4f0','900','sans-serif');g.fillStyle='#5a5a5a';g.beginPath();g.ellipse(330,80,44,56,0,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(316,74,10,0,7);g.arc(344,74,10,0,7);g.fill();SH_TXT(g,'都可',440,86,46,'#fff');},0.5));
  void 0;
  void 0;};
 D64.qx=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.8,w-0.3,1.6,TXE(512,160,(g,W,H)=>{g.fillStyle='#1f5a3a';g.fillRect(0,0,W,H);SH_TXT(g,'清心福全',W/2-30,80,92,'#f4f4f0');g.fillStyle='#e83a5a';g.beginPath();g.arc(W-70,40,18,0,7);g.fill();SH_TXT(g,'五華店',W-70,130,22,'#fff');},0.5));
  void 0;
  void 0;};
 D64.dx=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.9,w-0.3,1.8,TXE(512,176,(g,W,H)=>{g.fillStyle='#ece4cc';g.fillRect(0,0,W,H);g.font=`900 82px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#5a4a2a';g.fillText('大小廣東粥',W/2,70);SH_TXT(g,'皮蛋瘦肉・海鮮粥・廣東炒麵',W/2,140,26,'#8a2a1a');},0.4));
  void 0;};
 D64.flk=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;const t=TXE(512,144,(g,W,H)=>{g.fillStyle='#2aa89a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);g.fillStyle='#fff';g.beginPath();g.arc(66,72,42,0,7);g.fill();SH_TXT(g,'H',66,74,46,'#2a9a4a','900','sans-serif');
   SH_TXT(g,'膚麗康診所',300,48,52,'#fff');SH_TXT(g,'皮膚病．醫學美容',300,104,44,'#fff');},0.45);FPW(zc,GH+0.85,w-0.3,1.7,t);SIDEW(o,false,GH+0.85,7,1.7,t);
  {const r=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.1,w),M('#3a3e44'));r.position.set(FW+0.4,GH-0.05,zc);r.rotation.z=-0.45;S.add(r);}
  void 0;
  VBOXW(z1+0.4,GH+2.6,4.6,TXE(96,400,(g,W,H)=>{g.fillStyle='#2aa89a';g.fillRect(0,0,W,H);for(let i=0;i<5;i++)SH_TXT(g,'膚麗康診所'[i],W/2,50+i*76,60,'#fff');},0.45),'#2aa89a');};
 D64.xy=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.3,TXE(256,128,(g,W,H)=>{g.fillStyle='#f0b0b0';g.fillRect(0,0,W,H);g.font=`900 56px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#3a1a1a';g.fillText('小楊臘腸',W/2,64);},0.4));
  const gt=TXE(128,128,(g,W,H)=>{g.fillStyle='#1f7a3a';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#e8d070';g.lineWidth=4;g.beginPath();g.arc(64,64,54,0,7);g.stroke();SH_TXT(g,'檳',64,40,40,'#f6e04a');SH_TXT(g,'榔',64,90,40,'#f6e04a');},0.5);
  RND(zc,GH+2.6,0.85,gt,0.95);boxR(FW,FW+0.1,zc-0.03,zc+0.03,GH+2.6,0.06,M('#888'),{});void 0;};
 const KSM=TXE(512,144,(g,W,H)=>{g.fillStyle='#e8502a';g.fillRect(0,0,W,H);SH_TXT(g,'康適美',190,70,80,'#fff');const cs=['#e8302a','#f2a030','#3aa04a','#2a7ad8','#9a3aa0'];g.fillStyle='#fff';g.fillRect(330,24,30,96);g.fillRect(297,57,96,30);for(let i=0;i<14;i++){g.fillStyle=cs[i%5];g.beginPath();g.arc(305+(i%7)*13,40+Math.floor(i/7)*60+((i%7)>2&&(i%7)<5?18:0),4,0,7);g.fill();}
   g.fillStyle='#2a6ad0';g.beginPath();g.moveTo(410,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(380,H);g.closePath();g.fill();SH_TXT(g,'康適美',460,50,24,'#fff');SH_TXT(g,'五華藥局',460,90,24,'#fff');},0.5);
 D64.ksm=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.8,w-0.3,1.6,KSM);
  FPW(zc,GH+3.6,w-0.3,1.6,TXE(512,96,(g,W,H)=>{g.fillStyle='#e8502a';g.fillRect(0,0,W,H);g.font=`700 76px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('COSMET',W/2,52);},0.4),0.03);
  void 0;
  VBOXW(z2-0.4,GH+2.4,5.2,TXE(96,480,(g,W,H)=>{g.fillStyle='#e8502a';g.fillRect(0,0,W,H*0.62);g.fillStyle='#2a6ad0';g.fillRect(0,H*0.62,W,H*0.38);for(let i=0;i<3;i++)SH_TXT(g,'康適美'[i],W/2,60+i*90,70,'#fff');},0.45),'#e8502a');};
 const HT=TXE(512,144,(g,W,H)=>{g.fillStyle='#d8202a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(56,72,40,0,7);g.fill();SH_TXT(g,'H',56,74,44,'#d8202a','900','serif');SH_TXT(g,'華秦銀行',220,56,62,'#fff');SH_TXT(g,'HWACHIN BANK',220,108,24,'#fff','800','sans-serif');SH_TXT(g,'三重分行',420,82,30,'#fff');},0.5);
 D64.ht=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.75,w-0.3,1.5,HT);SIDEW(o,true,GH+0.75,8,1.5,HT);
  void 0;
  for(let i=0;i<3;i++)PILW(z1+0.4+i*(w-0.8)/2,'#a8503a');
  boxR(FW+2.0,FW+2.6,z2-2.6,z2-0.4,0.15,0.03,M('#2a6ad0'),{cast:false});cyl(FW+2.3,0.15,z2-0.6,0.05,0.05,2.6,M('#8a8e92'),8);vplane(FW+2.36,2.4,z2-0.6,0.6,0.7,TXE(64,72,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#2a4ab0';g.fillRect(4,4,W-8,36);SH_TXT(g,'♿',W/2,22,26,'#fff');SH_TXT(g,'專用停車位',W/2,56,12,'#2a4ab0');},0.2),Math.PI/2);};
 const LY=TXE(512,128,(g,W,H)=>{g.fillStyle='#d8302a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=6;g.strokeRect(24,22,110,84);SH_TXT(g,'eye',79,64,50,'#fff','700','sans-serif');SH_TXT(g,'龍　億　眼　鏡',330,66,62,'#fff');},0.5);
 D64.ly=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.75,w-0.3,1.5,LY);SIDEW(o,false,GH+0.75,8,1.5,LY);PILW(z1+0.4,'#8ac8b8');PILW(zc,'#e8a0b0');
  VBOXW(z2-0.4,GH+1.8,4.6,TXE(96,400,(g,W,H)=>{g.fillStyle='#d8302a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'龍億眼鏡'[i],W/2,54+i*92,70,'#fff');},0.45),'#d8302a');
  boxR(FW,FW+1.6,z2-0.6,z2-0.45,GH+0.2,1.0,[M('#d8302a'),M('#d8302a'),M('#d8302a'),M('#d8302a'),TXE(160,96,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);SH_TXT(g,'昌億驗光所',W/2,H/2,26,'#d8302a');},0.4),TXE(160,96,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);SH_TXT(g,'昌億驗光所',W/2,H/2,26,'#d8302a');},0.4)],{cast:false});};
 D64.bjh=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.45,w-0.3,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#1d2a4a';g.fillRect(0,0,W,H);SH_TXT(g,'白金翰美語',W/2,40,50,'#f4f4f0');SH_TXT(g,'INTERNATIONAL LANGUAGE SCHOOL',W/2,80,18,'#f4f4f0','700','serif');},0.45));
  for(const zz of[z1+0.35,z2-0.35]){boxR(FW-0.1,FW+0.6,zz-0.35,zz+0.35,0.15,GH-0.15,M('#2a4ab0'),{col:1});vplane(FW+0.62,1.4,zz,0.6,1.8,TXE(48,144,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);SH_TXT(g,'BU',W/2,90,18,'#2a4ab0','900','serif');SH_TXT(g,'KING',W/2,110,12,'#2a4ab0','900','serif');SH_TXT(g,'HAM',W/2,126,14,'#2a4ab0','900','serif');},0.3),Math.PI/2);}
  FPW(zc,GH+3.6,w-0.3,1.6,TXE(512,128,(g,W,H)=>{g.fillStyle='#2a3a6a';g.fillRect(0,0,W,H);SH_TXT(g,'ENGLISH IMMERSION PROGRAM',W/2,36,26,'#e8e8f0','700','serif');SH_TXT(g,'美國小學旗艦班',W/2,88,46,'#e8e8f0');},0.35),0.03);};
 D64.cj=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.85,w-0.3,1.7,TXE(512,176,(g,W,H)=>{g.fillStyle='#f6f2f2';g.fillRect(0,0,W,H);g.strokeStyle='#c8708a';g.lineWidth=4;g.beginPath();g.ellipse(110,58,90,34,0,0,7);g.stroke();SH_TXT(g,'陳季炸雞',110,60,40,'#3a2a2a');SH_TXT(g,'現炸香雞翅',110,124,26,'#3a2a2a');
   ['小雞塊','魷魚腳','雞腿排','香雞排','雞翅','雞腿','薯條','杏鮑菇'].forEach((s,i)=>{const x=W-28-i*36;for(let k=0;k<s.length;k++)SH_TXT(g,s[k],x,30+k*30,24,'#3a2a2a');SH_TXT(g,['70','80','45','55','110','25','40','40'][i],x,158,18,'#d42a2a','900','sans-serif');});},0.4));};
 const CF=TXE(512,112,(g,W,H)=>{g.fillStyle='#f06a2a';g.fillRect(0,0,W*0.6,H);g.fillStyle='#f4f2ee';g.beginPath();g.moveTo(W*0.6,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(W*0.55,H);g.closePath();g.fill();SH_TXT(g,'家樂褔',W*0.33,58,56,'#fff');SH_TXT(g,'Carrefour market',W*0.12,90,14,'#fff','700','sans-serif');SH_TXT(g,'24h 營業',W*0.8,58,52,'#f06a2a','900','sans-serif');},0.6);
 D64.cf=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.2,CF);for(let i=0;i<4;i++)PILW(z1+0.3+i*(w-0.6)/3,'#e8e6e0');
  FPW(zc,GH+3.6,w*0.5,1.0,TXE(256,64,(g,W,H)=>{g.fillStyle='#1f6a3a';g.fillRect(0,0,W,H);SH_TXT(g,'頂好文理補習班',W/2,H/2+1,30,'#fff');},0.35),0.03);
  VBOXW(z2-0.6,GH+2.6,4.6,TXE(96,400,(g,W,H)=>{g.fillStyle='#1f6a3a';g.fillRect(0,0,W,H);for(let i=0;i<5;i++)SH_TXT(g,'頂好補習班'[i],W/2,48+i*76,58,'#fff');},0.4),'#1f6a3a');
  boxR(FW,FW+0.9,z1+0.3,z1+0.5,1.0,1.8,[M('#1d2a4a'),M('#1d2a4a'),M('#1d2a4a'),M('#1d2a4a'),TXE(64,128,(g,W,H)=>{g.fillStyle='#1d2a4a';g.fillRect(0,0,W,H);SH_TXT(g,'剪髮',W/2,40,24,'#fff');SH_TXT(g,'100',W/2,90,30,'#fff','900','sans-serif');},0.4),TXE(64,128,(g,W,H)=>{g.fillStyle='#1d2a4a';g.fillRect(0,0,W,H);SH_TXT(g,'請星',W/2,64,24,'#fff');},0.4)],{cast:false});
  cyl(FW+2.5,0.15,zc,0.05,0.05,2.6,M('#c890d0'),8);vplane(FW+2.56,2.3,zc,0.7,0.6,TXE(64,48,(g,W,H)=>{g.fillStyle='#14141a';g.fillRect(0,0,W,H);SH_TXT(g,'公車',W/2,H/2,20,'#3aff6a');},0.8),Math.PI/2);};
 const SH3=TXE(512,128,(g,W,H)=>{g.fillStyle='#1f3a8a';g.fillRect(0,0,W,H);g.fillStyle='#f06a2a';g.fillRect(0,H-20,W,20);g.fillStyle='#fff';g.fillRect(24,20,70,70);SH_TXT(g,'SF',59,56,36,'#1f3a8a','900','sans-serif');SH_TXT(g,'三花生活館',290,56,62,'#fff');SH_TXT(g,'暢貨中心',W-70,H-10,14,'#fff');},0.5);
 D64.sh3=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.3,SH3);
  FPW(zc,GH+2.3,w-0.3,1.3,TXE(512,112,(g,W,H)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,W,H);SH_TXT(g,'朗德利',90,40,30,'#d82a2a');SH_TXT(g,'自助洗衣',330,56,74,'#1f3a8a');SH_TXT(g,'自動加洗劑',90,84,20,'#d82a2a');},0.45),0.03);
  VBOXW(z1+0.5,0.6,2.4,TXE(64,224,(g,W,H)=>{g.fillStyle='#1f3a8a';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'暢貨中心'[i],W/2,30+i*52,40,'#fff');},0.35),'#1f3a8a',FW,FW+0.5);
  for(let i=0;i<4;i++){void 0;}
  };
 D64.lai=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;boxR(FW-0.2,FW+0.3,z1,z2,GH-0.1,0.9,M('#c8a888'),{});FPW(zc,GH+0.95,w-0.4,1.3,TXE(512,128,(g,W,H)=>{g.fillStyle='#1a1a1c';g.fillRect(0,0,W,H);g.strokeStyle='#c9a560';g.lineWidth=4;g.strokeRect(12,12,W-24,H-24);g.strokeStyle='#c9a560';g.lineWidth=5;g.beginPath();g.arc(120,64,34,0,7);g.stroke();SH_TXT(g,'老瀨茶棧',290,54,48,'#e8d8a8');SH_TXT(g,'LIKE TEA SHOP  SINCE 1980',290,94,16,'#c9a560','700','serif');},0.45),0.32);
  void 0;
  VBOXW(z1+0.4,GH+3.4,4.2,TXE(96,400,(g,W,H)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'老瀨茶棧'[i],W/2,54+i*86,62,'#3a3a3a','900','serif');},0.4),'#f4f2ee');};
 D64.qe=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.55,w-0.3,1.0,TXE(512,96,(g,W,H)=>{g.fillStyle='#1d2a4a';g.fillRect(0,0,W*0.3,H);g.fillStyle='#1f5ad0';g.fillRect(W*0.3,0,W*0.7,H);SH_TXT(g,'仟恩菸酒',W*0.15,H/2,32,'#e8d8a8');SH_TXT(g,'仕高利達 蘇格蘭威士忌',W*0.65,H/2,30,'#fff');},0.45));
  void 0;
  void 0;};
 const KB=TXE(512,112,(g,W,H)=>{g.fillStyle='#1d4a5a';g.fillRect(0,0,W,H);g.strokeStyle='#c9a560';g.lineWidth=4;g.strokeRect(10,10,W*0.68,H-20);g.strokeRect(W*0.7,10,W*0.28,H-20);SH_TXT(g,'KEBOKE',W*0.35,58,62,'#e8d8a8','700','serif');SH_TXT(g,'可不可',W*0.84,58,40,'#e8d8a8','700','serif');},0.45);
 D64.kb=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.3,KB);SIDEW(o,true,GH+0.6,7,1.3,KB);
  const rt=TXE(128,128,(g,W,H)=>{g.fillStyle='#e8e4dc';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#5a4a3a';g.lineWidth=3;g.beginPath();g.arc(64,64,54,0,7);g.stroke();SH_TXT(g,'可不可',64,52,28,'#3a2a2a','700','serif');SH_TXT(g,'熟成紅茶',64,86,18,'#3a2a2a');},0.45);RND(z2-0.6,GH+2.5,0.8,rt,0.9);
  void 0;
  void 0;};
 D64.bt=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.7,w-0.3,1.4,TXE(512,128,(g,W,H)=>{g.fillStyle='#f6f4f4';g.fillRect(0,0,W,H);g.fillStyle='#d82a2a';g.fillRect(14,10,54,30);SH_TXT(g,'燕窩',41,25,16,'#fff');g.font=`900 54px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d1d1f';g.fillText('北投',140,74);g.fillStyle='#d82a2a';g.fillText('紅茶',250,74);SH_TXT(g,'紅茶・綠茶・快樂茶',400,44,24,'#d82a2a');SH_TXT(g,'中杯$20  大杯$25',400,92,20,'#d82a2a');},0.5));
  for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.42,10),new THREE.MeshLambertMaterial({color:'#f4f0ea',emissive:'#d02a2a',emissiveIntensity:0.25}));l.position.set(FW+0.5,2.35,z1+0.5+i*(w-1)/4);S.add(l);}
  VBOXW(z1+0.4,GH+2.0,4.8,TXE(96,400,(g,W,H)=>{g.fillStyle='#f6f4f4';g.fillRect(0,0,W,H);g.fillStyle='#d82a2a';g.fillRect(0,0,W,40);for(let i=0;i<4;i++)SH_TXT(g,'北投紅茶'[i],W/2,84+i*82,62,i<2?'#1d1d1f':'#d82a2a','900','serif');},0.45),'#f6f4f4');
  void 0;};
 D64.fet=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.2,TXE(384,112,(g,W,H)=>{g.fillStyle='#f4f4f4';g.fillRect(0,0,W*0.62,H);g.fillStyle='#d82a2a';g.beginPath();g.moveTo(W*0.62,0);g.lineTo(W,0);g.lineTo(W,H);g.lineTo(W*0.5,H);g.closePath();g.fill();g.strokeStyle='#d82a2a';g.lineWidth=6;g.beginPath();g.moveTo(30,36);g.lineTo(170,36);g.lineTo(150,24);g.stroke();SH_TXT(g,'遠轉FET',110,74,40,'#3a3a3a','900','sans-serif');SH_TXT(g,'三重店',W*0.82,H/2,22,'#fff');},0.5));
  boxR(FW,FW+1.2,zc-0.08,zc+0.08,GH+2.2,1.2,[M('#d82a2a'),M('#d82a2a'),M('#d82a2a'),M('#d82a2a'),TXE(128,128,(g,W,H)=>{g.fillStyle='#f4f4f4';g.fillRect(0,0,W,H);SH_TXT(g,'FET',W/2,H/2,40,'#d82a2a','900','sans-serif');},0.4),TXE(128,128,(g,W,H)=>{g.fillStyle='#f4f4f4';g.fillRect(0,0,W,H);SH_TXT(g,'FET',W/2,H/2,40,'#d82a2a','900','sans-serif');},0.4)],{cast:false});};
 D64.bl=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.2,TXE(384,112,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);g.fillStyle='#e8c040';g.beginPath();g.arc(42,56,22,0,7);g.fill();SH_TXT(g,'寶來眼鏡',W/2+30,56,52,'#f4f4f0');},0.45));
  const gl=TXE(256,96,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);g.strokeStyle='#f4f4f0';g.lineWidth=9;g.beginPath();g.arc(78,50,32,0,7);g.stroke();g.beginPath();g.arc(178,50,32,0,7);g.stroke();g.beginPath();g.moveTo(110,46);g.lineTo(146,46);g.stroke();SH_TXT(g,'P',78,52,40,'#f6d21e','900','sans-serif');},0.45);
  boxR(FW,FW+2.0,z2-0.5,z2-0.36,GH+2.0,0.8,[M('#1d1d1f'),M('#1d1d1f'),M('#1d1d1f'),M('#1d1d1f'),gl,gl],{cast:false});
  VBOXW(z1+0.4,GH+3.0,4.2,TXE(96,400,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);for(let i=0;i<4;i++)SH_TXT(g,'寶來眼鏡'[i],W/2,54+i*86,64,'#f4f4f0');},0.45),'#1d1d1f');};
 D64.lh=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.2,TXE(384,112,(g,W,H)=>{g.fillStyle='#2a8a5a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(48,56,30,0,7);g.fill();SH_TXT(g,'H',48,58,32,'#2a8a5a','900','sans-serif');SH_TXT(g,'龍華診所',W/2+30,56,54,'#fff');},0.45));};
 D64.jf=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.6,w-0.3,1.2,TXE(384,112,(g,W,H)=>{g.fillStyle='#f4f0ea';g.fillRect(0,0,W,H);g.fillStyle='#d82a2a';g.fillRect(0,0,W,16);SH_TXT(g,'家　福',W/2,62,64,'#d82a2a');},0.45));
  void 0;};
 D64.jc=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.75,w-0.3,1.5,TXE(512,144,(g,W,H)=>{g.fillStyle='#eef0f4';g.fillRect(0,0,W,H);SH_TXT(g,'京辰耳鼻喉科',W/2,56,66,'#2a3a6a');SH_TXT(g,'JING CHEN EAR NOSE  附設小兒耳鼻喉門診  ☎2987-6226',W/2,116,18,'#2a3a6a');},0.45));
  void 0;
  boxR(FW+0.8,FW+1.4,zc-0.8,zc+0.8,0.15,0.45,M('#8a6a4a'),{col:1});};
 const WD=TXE(512,144,(g,W,H)=>{g.fillStyle='#2aa8c0';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(56,60,38,0,7);g.fill();SH_TXT(g,'H',56,62,40,'#2a9a4a','900','sans-serif');SH_TXT(g,'人工植牙／快速矯正／全瓷美白／微笑貼片',260,40,24,'#fff');SH_TXT(g,'全方位整合牙科治療',260,84,30,'#fff');SH_TXT(g,'WUHUA Dental Clinic',W-90,124,16,'#fff','800','sans-serif');SH_TXT(g,'五華',W-40,60,40,'#fff');},0.5);
 D64.wd=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.85,w-0.3,1.7,WD);SIDEW(o,false,GH+0.85,8,1.7,WD);
  void 0;
  boxR(FW,FW+1.6,z2-0.5,z2-0.35,GH+3.2,1.4,[M('#1d1d1f'),M('#1d1d1f'),M('#1d1d1f'),M('#1d1d1f'),TXE(128,96,(g,W,H)=>{g.fillStyle='#e85a7a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(30,40,68,16);},0.7),TXE(128,96,(g,W,H)=>{g.fillStyle='#e85a7a';g.fillRect(0,0,W,H);},0.7)],{cast:false});};
 const BS=TXE(512,128,(g,W,H)=>{g.fillStyle='#f6d21e';g.fillRect(0,0,W,H);g.fillStyle='#f4e8c8';g.beginPath();g.arc(56,72,36,0,7);g.fill();SH_TXT(g,'寶伸',170,64,56,'#2a3ab0');SH_TXT(g,'日式 涮涮鍋',360,60,52,'#2a3ab0');SH_TXT(g,'訂位專線：2987-1326',W/2+60,110,18,'#2a3ab0');},0.5);
 D64.bs=o=>{const{z1,z2}=o,zc=(z1+z2)/2,w=z2-z1;FPW(zc,GH+0.75,w-0.3,1.5,BS);SIDEW(o,true,GH+0.75,8,1.5,BS);
  void 0;
  PILW(z2-0.4,'#f2a030');PILW(z1+0.4,'#f2a030');};
 // 163 巷「御花苑」社區大門＋紅綠燈＋巷內機車
 function V64_after(){V68_corner();
  {const zc=-250,x0=FE+0.4,TT=M('#d8c8a0');for(const dz of[-2.7,2.7]){boxR(x0-0.4,x0+0.4,zc+dz-0.4,zc+dz+0.4,0.15,3.7,TT,{col:1});}
   boxR(x0-0.55,x0+0.55,zc-3.2,zc+3.2,3.6,0.75,M('#ece2c8'),{});const r=new THREE.Mesh(new THREE.BoxGeometry(1.7,0.16,7.3),M('#7a4a32'));r.position.set(x0,4.45,zc);S.add(r);
   vplane(x0-0.57,3.98,zc,3.4,0.62,TXE(256,48,(g,W,H)=>{g.fillStyle='#efe4c8';g.fillRect(0,0,W,H);SH_TXT(g,'御 花 苑',W/2,H/2+1,36,'#c8302a','900','serif');},0.3),-Math.PI/2);
   for(const s of[-1,1]){const gp=new THREE.Mesh(new THREE.PlaneGeometry(2.0,2.5),GRL);gp.position.set(x0+1.5,1.4,zc+s*2.25);S.add(gp);}
   boxR(x0+0.25,x0+0.45,zc-2.3,zc-1.5,0.9,1.0,M('#9aa0a6'),{});
   cyl(FE-1.7,0.15,zc+3.7,0.09,0.11,5.4,M('#7a7e82'),8);const arm=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.1,0.1),M('#7a7e82'));arm.position.set(FE-2.8,5.2,zc+3.7);S.add(arm);
   for(const dx of[0,-2.2]){const hd=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.95,0.34),M('#2f6a4a'));hd.position.set(FE-1.75+dx,4.75,zc+3.7);S.add(hd);const lt=new THREE.Mesh(new THREE.CircleGeometry(0.09,10),new THREE.MeshBasicMaterial({color:'#39d36a'}));lt.position.set(FE-1.92+dx,4.45,zc+3.7);lt.rotation.y=-Math.PI/2;S.add(lt);}
   for(let i=0;i<4;i++)decorScooter(x0+2.2+i*0.9,zc+R(-1.2,1.2),R(0,6));}
  // 7-TEN／喬丹門口網狀線＋「慢」字、路邊機車格
  const NET=new THREE.MeshLambertMaterial({map:tex(256,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#e8c21e';g.lineWidth=10;g.strokeRect(5,5,W-10,H-10);for(let i=-W;i<W*2;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i+W,H);g.stroke();g.beginPath();g.moveTo(i+W,0);g.lineTo(i,H);g.stroke();}},false),transparent:true,depthWrite:false});
  const SLOW=new THREE.MeshLambertMaterial({map:tex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);SH_TXT(g,'慢',W/2,H/2,110,'#f4f4f2');},false),transparent:true,depthWrite:false});
  const s7=WH2.shops.find(s=>s.n.includes('重華'));if(s7){flat(X+3.5,s7.z,6.5,8,NET,0.04);flat(X+3.4,s7.z+9,2.6,2.6,SLOW,0.04,Math.PI/2);}
  for(const zz of[-180,-88])flat(X+3.5,zz,6.5,6.5,NET,0.04);
  const ld=WH2.shops.find(s=>s.n.includes('領袖'));if(ld){flat(X+3.5,ld.z+14,6.5,7,NET,0.04);flat(X+3.4,ld.z+4,2.6,2.6,SLOW,0.04,Math.PI/2);}
  for(const[za,zb]of[[-258,-275],[-283,-300],[-316,-328]])for(let z=za;z>zb;z-=0.95){decorScooter(X+6.3,z,Math.PI/2+R(-0.12,0.12));}
  // 五華街比仁義街熱鬧：多一些行人（騎樓、人行道）＋門口等人的家長、買東西的人
  for(let i=0;i<10;i++)addPed([FE-1.3,-184,FE-1.3,-381]);for(let i=0;i<6;i++)addPed([FE+1.3,-184,FE+1.3,-247]);for(let i=0;i<8;i++)addPed([FE+1.3,-253,FE+1.3,-381]);
  for(let i=0;i<7;i++)addPed([FE-1.3,95,FE-1.3,-180]);for(let i=0;i<5;i++)addPed([FE+1.3,92,FE+1.3,-180]);for(let i=0;i<5;i++)addPed([FW-1.3,92,FW-1.3,-130]);for(let i=0;i<4;i++)addPed([FW+1.3,90,FW+1.3,-130]);
  const at=(n,dz,dx,ry,opt)=>{const s=WH2.shops.find(q=>q.n.includes(n));if(s)idle(FE+dx,s.z+dz,ry,opt||{});};
  at('重華',-1.2,-1.2,Math.PI/2,{});at('重華',1.4,-0.9,-Math.PI/2,{style:'pony'});at('領袖',-3.2,-1.6,Math.PI/2,{style:'bun'});at('領袖',-2.4,-1.7,Math.PI/2,{});at('領袖',3.6,-1.5,-Math.PI/2,{style:'pony'});
  at('喬丹美語',0,-1.3,Math.PI/2,{style:'pony'});at('奧昇',-0.8,-1.4,0,{});at('馬克',0.5,-1.2,Math.PI/2,{style:'bun'});at('29 Brunch',0.2,-1.3,Math.PI/2,{});at('粥年興',0,-1.4,Math.PI/2,{});at('慧文幼兒園',1.5,-1.6,Math.PI/2,{style:'pony'});at('WeLEADZ',0,-1.5,-Math.PI/2,{});}
 // ---------- 店家清單（由南往北）：[寬度, 店名, 種類, 招牌底色, 字色, 小字, 其他] ----------
 // 東側（單號，門朝西）
 const E=[
  // V70：五華街盡頭～71巷～75巷～87巷（照 92/67/71/73/110/112/116/85 五華街，由南往北）
  [172.5,156,[[16,'晴空大池 服務中心','office','#7a7e84','#fff','',{fl:1,fv:WHITE,nosign:1,d64:'qk'}]]],
  [150,119.5,[[9,'屈臣式 watsons','pharm','#14a0b0','#fff','health',{fl:5,fv:BEIGE,nosign:1,d64:'wts'}],[4.5,'鐵捲門','door',0,0,'',{fl:5,fv:BEIGE,d64:'dk2'}],[6,'鴻詳美容髮品批發','pharm','#fbf8f4','#1f3aa0','',{fl:5,fv:BEIGE,nosign:1,d64:'hx'}],
   [6,'卡多磨嬰童館','clothes','#f6dc3a','#e8302a','奶粉・尿布',{fl:5,fv:BEIGE,nosign:1,d64:'kdm'}],[6.5,'公益彩券・台彎彩券','lottery','#f2cc4a','#d42a2a','運動彩券',{fl:5,fv:PINK,nosign:1,d64:'lt2'}]]],
  [114.5,95,[[7,'春夫藥局','pharm','#1f3a8a','#fff','SPRING PHARMACY',{fl:5,fv:PINK,nosign:1,d64:'spr'}],[6.5,'仁華藥局','pharm','#1f4a7a','#fff','健保特約',{fl:4,fv:BEIGE,nosign:1,d64:'rh'}],[6,'宏昇小籠包豆漿店','food','#e8502a','#fff','早餐・消夜・點心',{fl:4,fv:BEIGE,nosign:1,d64:'hs'}]]],
  [89,42.5,[[8,'50崗','tea','#f6dc2a','#1f4fb0','',{fl:5,fv:BEIGE,nosign:1,d64:'f50'}],[3.5,'公寓','door',0,0,'',{fl:5,fv:BEIGE}],[7,'國晶眼鏡','optical','#1f6a4a','#e8c060','',{fl:5,fv:BEIGE,nosign:1,d64:'gc'}],
   [7,'八方雲聚','food','#f6d21e','#3a2a1a','鍋貼水餃專賣店',{fl:5,fv:BEIGE,nosign:1,d64:'bf'}],[4,'公寓','door',0,0,'',{fl:5,fv:BEIGE}],[3.5,'公寓','door',0,0,'',{fl:6,fv:BROWN}],[13,'FamilyMark 全佳','conv','#fbfbf8','#1f6ad0','五華店',{fl:6,fv:BROWN,nosign:1,d64:'fm'}]]],
  // V69：87巷～93巷（照 126/91/128 五華街）
  [37.5,9.5,[[6,'日藥本鋪','pharm','#e5202e','#fff','藥妝・日本藥品',{fl:5,facm:CAGE,nosign:1,d64:'rz'}],[7,'麥當樂','fast','#2c2c30','#f2c12e','24 小時營業',{fl:5,fv:BROWN,dark:1,nosign:1,d64:'mcd'}],[4.2,'上虹小火鍋','food','#e8b8d0','#3a1a2a','',{fl:4,fv:BEIGE,nosign:1,d64:'sh'}],
   [5.5,'OPPA 全正通訊','phone','#3a9a5a','#fff','門號申辦・續約',{fl:4,fv:BEIGE,nosign:1,d64:'op'}],[2.6,'夾娃娃機','door',0,0,'',{fl:4,fv:BEIGE,d64:'claw'}],[5,'藏老滷','deli','#1a1a1c','#f6e04a','',{fl:4,fv:BEIGE,nosign:1,d64:'zl'}]]],
  // V69：93巷～富華街（照 93/97/101 五華街）
  [1.5,-37.5,[[7,'新姿生藥局','pharm','#d8202a','#fff','NZS',{fl:5,facm:CAGE,nosign:1,d64:'nzs'}],[5,'TRUE WON 初韻','tea','#f8f8f6','#1d1d1f','手搖飲',{fl:4,facm:SPECK,nosign:1,d64:'tw'}],[5,'小說漫畫','books','#f2eee4','#1d1d1f','租書・漫畫',{fl:4,facm:SPECK,nosign:1,d64:'xs'}],
   [2.6,'公寓','door',0,0,'',{fl:4,facm:SPECK}],[7,'大苑仔','tea','#3ab03a','#fff','水果茶',{fl:4,facm:SPECK,nosign:1,d64:'dyz'}],[7,'六堆小吃','food','#f6d23a','#c8302a','燒餅・油條',{fl:4,facm:SPECK,nosign:1,d64:'ld'}]]],
  // V68：富華街～富福街（照 Google 街景 43富福街／142／109）
  [-50.5,-81.5,[[5.5,'永禾豆漿','food','#d8302a','#fff','早點・宵夜・24小時',{fl:4,fv:BEIGE,nosign:1,d64:'yho'}],[6,'公益彩券・台彎彩券','lottery','#f2cc4a','#d42a2a','',{fl:4,facm:SPECK,nosign:1,d64:'lot'}],[4.5,'美滿檳榔','betel','#6aaee8','#d42a2a','',{fl:4,facm:SPECK,nosign:1,d64:'mm'}],
   [8,'耀華牙醫診所','clinic','#6a1e3a','#fff','SPARKLING DENTAL',{fl:4,facm:CREAM,dental:1,nosign:1,d64:'yhd'}],[7,'晨興藥局','pharm','#f0602a','#3aa04a','',{fl:5,facm:CREAM,nosign:1,d64:'cx'}]]],
  // V68：富福街～碧華街（照 Google 街景 150／129／154）
  [-94.5,-121,[[5,'寶到眼鏡','optical','#14204a','#f2d21e','',{fl:4,fv:BEIGE,nosign:1,d64:'bao'}],[2.4,'公寓','door',0,0,'',{fl:4,fv:BEIGE,d64:'hall'}],[4.8,'台灣大哥哥','phone','#f06a2a','#fff','myphone',{fl:4,fv:BEIGE,nosign:1,d64:'twm'}],
   [3.6,'多肴小吃','food','#f8f8f4','#5a2a2a','鍋燒・炒飯・炒烏龍',{fl:4,fv:BEIGE,nosign:1,d64:'dk'}],[3.4,'台南鱔魚意麵','food','#f6d21e','#d42a2a','',{fl:4,fv:BEIGE,nosign:1,d64:'shan'}],[5.6,'明逵書局','books','#f2dc4a','#d42a2a','文具・漫畫・禮品・玩具',{fl:4,fv:BEIGE,nosign:1,d64:'mk2'}],
   [4.5,'麵包坊','food','#5a2a2a','#f2e0c8','',{fl:4,fv:BEIGE,nosign:1,d64:'bak'}]]],
  // V68：碧華街～141巷（照 Google 街景 133／158）
  [-135,-176,[[7.5,'傑昇通信','phone','#2a7ad8','#fff','手機・平板',{fl:4,facm:CAGE,nosign:1,d64:'jie'}],[3.6,'上憶鑰匙刻印行','office','#fbfaf4','#c8302a','配鎖・刻印',{fl:4,fv:BEIGE,nosign:1,d64:'key'}],[3.6,'公寓','door',0,0,'',{fl:4,fv:BEIGE}],
   [7,'池上飯包','food','#f6d21e','#d42a2a','外送 2857-8299',{fl:4,fv:BEIGE,nosign:1,d64:'chi'}],[6,'北海道炙烤拉麵','food','#ece4d0','#1d1d1f','',{fl:4,facm:SPECK,nosign:1,d64:'hok'}],[7,'莎威馬の店','food','#f2a050','#e8502a','漢堡・三明治・咖啡',{fl:4,facm:SPECK,nosign:1,d64:'saw'}]]],
  [-184,-247,[[6.5,'喜芝莓名品','clothes','#d83a8a','#fff','BEAUTY BLOSSOMING',{fl:4,facm:SPECK,nosign:1,d64:'xzm'}],[6,'維新診所','clinic','#2a4ab0','#fff','家庭醫學科',{fl:4,facm:SPECK,nosign:1,d64:'wx'}],[5.5,'甜不辣牛肉麵','food','#f6f4ee','#1d1d1f','Since 2011',{fl:4,facm:SPECK,nosign:1,d64:'tbl'}],
   [5,'立方社區','door',0,0,'',{fl:5,fv:BEIGE,d64:'lif'}],[14,'慧文幼兒園','kinder','#f4f2ee','#2a8a4a','WELCOME',{castle:1,fl:2}],[8,'WeLEADZ 學習中心','kinder','#efeee9','#6a4a2a','',{fl:3,fv:WHITE,nosign:1,d64:'wl'}],
   [9,'幼兒園（歡迎參觀）','kinder','#f2f0ea','#2a6ab0','',{fl:2,fv:WHITE,nosign:1,d64:'k161'}],[7,'粥年興炒飯','food','#f2731e','#fff','專業炒飯・炒麵・海鮮粥',{band:'#f6d21e',fl:5,facm:CREAM,d64:'ze'}]]],
  // V64：163巷（御花苑）以北照 Google 街景：29 Brunch、馬克先生、183 車庫、7-TEN 重華、喬丹美語、大樓門廳、奧昇英國小學、215 上頂文理、慧文兒童領袖托兒所
  [-253,-365.8,[[5,'29 Brunch 早午餐','food','#dcd0ec','#5a3a8a','TEL：2857-5868',{fl:5,facm:CREAM,nosign:1,d64:'br'}],[3.4,'公寓','door',0,0,'',{fl:5,facm:CREAM,d64:'aw0'}],[6,'馬克先生 健康烘焙','food','#4a3228','#f2e0c8','健康烘焙・雜糧麵包',{fl:7,facm:CAGE,logo:'馬',d64:'mk'}],[4.5,'183 號','door',0,0,'',{fl:7,facm:GRAN,d64:'g183'}],
   [12.5,'7-TEN 七拾便利','conv','#ffffff','#008061','重華門市',{fl:10,facm:VENT,band:'#f58220',band2:'#e5202e',d64:'s7',ws:1}],[7,'喬丹上頂國中文理','school','#f6d21e','#c8302a','小一到國三完整的教育規劃',{fl:6,fv:TAN,d64:'jd1',board:'國中文理 段考衝刺',board2:'數學  理化  國文'}],[8,'喬丹美語','school','#f6d21e','#c8302a',"Jordan's Language System",{fl:6,fv:TAN,d64:'jd2'}],
   [7,'大樓門廳','door',0,0,'',{fl:2,fv:BRICK,d64:'lobby'}],[8,'奧昇英國小學','school','#f4f4f2','#1d1d1f','OXEN ENGLISH SCHOOL',{fl:3,fv:BRICK,nosign:1,d64:'oxen',wall:'#e8eef8',board:'OXEN ENGLISH',board2:'Oxford  Cambridge'}],[5,'車道','door',0,0,'',{fl:3,fv:BRICK,d64:'drive'}],
   [9,'上頂文理補習班','school','#8ac83a','#fff','上頂文理補習班',{fl:3,fv:BRICK,nosign:1,d64:'s215'}],[3.6,'公寓','door',0,0,'',{fl:3,fv:TAN,d64:'gate'}],[4.5,'公寓','door',0,0,'',{fl:5,fv:PINK,d64:'orng'}],[5,'公寓','door',0,0,'',{fl:4,fv:BEIGE}],
   [16,'慧文兒童領袖托兒所','kinder','#7a2232','#fff','',{fl:2,fv:WHITE,nosign:1,d64:'lead'}],[5,'公寓','door',0,0,'',{fl:6,fv:BEIGE}],[8,'丁寶寵物沙龍精品店','pet','#f2c12e','#c8302a','美容・旅館',{fl:5}],[6,'KW 寵物美容','pet','#c8302a','#fff','',{fl:4}],[6,'公寓','door',0,0,'',{fl:5}]]]];
// 西側（雙號，門朝東）
 const W=[
  // V71：西側 照 Google 街景（由南往北；每段第一間是南邊那間）
  // V92：五華街到三和路 第 1～5 段（照 ALLEYS.md／SHOPS.md：自強路五段口→377巷→五福街→397巷→92巷→98巷，門牌由南往北 60→92）
  [249,240.6,[[8.4,'萊爾福','market','#ffffff','#d8202a','北縣五華三店・24小時',{fl:5,fv:BEIGE}]]],
  [234.6,213.9,[[5.5,'國興肉焿','food','#f6e6b0','#8a2a1a','肉焿・米粉・魯肉飯',{fl:4,fv:PINK}],[5,'華泰藥師藥局','pharm','#1f6a3a','#ffffff','健保藥局',{fl:4,fv:BEIGE}],[6,'萊爾福','market','#ffffff','#d8202a','三重福華店',{fl:5,fv:TAN}],[4.2,'無名炸物攤','food','#f2c12e','#5a2a1a','鹹酥雞・炸物',{fl:4,fv:BROWN}]]],
  [207.9,190,[[6,'宏生診所','clinic','#f4f4f0','#1f4a8a','家庭醫學科',{fl:5,fv:BEIGE}],[6,'小琳眼鏡','optical','#1a7a3a','#ffffff','驗光配鏡',{fl:4,fv:PINK}],[6,'好吃雞肉飯','food','#f6d21e','#c8302a','雞肉飯・魯肉飯・燙青菜',{fl:4,fv:BEIGE}]]],
  [184,169,[[8,'寶伸日式涮涮鍋','food','#f6d21e','#2a3ab0','',{fl:5,fv:BEIGE,nosign:1,d64:'bs'}],[8,'五華牙醫診所','clinic','#2aa8c0','#fff','WUHUA Dental',{fl:5,fv:BEIGE,nosign:1,dental:1,d64:'wd'}]]],
  [165,156,[[7,'京辰耳鼻喉科','clinic','#eef0f4','#2a3a6a','',{fl:5,fv:BEIGE,nosign:1,d64:'jc'}]]],
  [150,136.5,[[6,'公寓','door',0,0,'',{fl:5,fv:BEIGE}]]],/*V92：京辰照門牌移到 92巷～98巷；這段（98巷～104巷）第 6 段再補*/
  [131.5,119.5,[[6,'家福','market','#f4f0ea','#d82a2a','',{fl:5,fv:BEIGE,nosign:1,d64:'jf'}],[6,'龍華診所','clinic','#2a8a5a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'lh'}]]],
  [114.5,95,[[5,'寶來眼鏡','optical','#1d1d1f','#f4f4f0','',{fl:5,fv:BEIGE,nosign:1,d64:'bl'}],[4,'遠轉FET','phone','#f4f4f4','#d82a2a','',{fl:5,fv:BEIGE,nosign:1,d64:'fet'}],[5.5,'北投紅茶','tea','#f6f4f4','#d82a2a','紅茶・綠茶・快樂茶',{fl:5,fv:BEIGE,nosign:1,d64:'bt'}],[5.5,'KEBOKE 可不可','tea','#1d4a5a','#e8d8a8','熟成紅茶',{fl:5,fv:BEIGE,nosign:1,d64:'kb'}]]],
  [89,36.5,[[5,'仟恩菸酒','door',0,0,'',{fl:5,fv:BEIGE,d64:'qe'}],[6,'老瀨茶棧','tea','#1a1a1c','#e8d8a8','LIKE TEA SHOP',{fl:2,fv:WHITE,nosign:1,d64:'lai'}],[9,'三花生活館','clothes','#1f3a8a','#fff','暢貨中心',{fl:5,fv:BEIGE,nosign:1,d64:'sh3'}],
   [13,'家樂褔 Carrefour market','market','#f06a2a','#fff','24h營業',{fl:5,fv:BEIGE,nosign:1,d64:'cf'}],[6,'陳季炸雞','food','#f6f2f2','#3a2a2a','現炸香雞翅',{fl:5,fv:BEIGE,nosign:1,d64:'cj'}],[6,'白金翰美語','school','#1d2a4a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'bjh'}],[7,'龍億眼鏡','optical','#d8302a','#fff','昌億驗光所',{fl:5,fv:BEIGE,nosign:1,d64:'ly'}]]],
  [31.5,7.5,[[8,'華秦銀行','bank','#d8202a','#fff','HWACHIN BANK',{fl:5,fv:BRICK,nosign:1,d64:'ht'}],[8,'康適美 五華藥局','pharm','#e8502a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'ksm'}],[3.6,'小楊臘腸','betel','#f0b0b0','#3a1a1a','檳榔・香菸',{fl:5,fv:BEIGE,nosign:1,d64:'xy'}],[6,'膚麗康診所','clinic','#2aa89a','#fff','皮膚病・醫學美容',{fl:5,fv:BEIGE,nosign:1,d64:'flk'}]]],
  [2.5,-37.5,[[7,'唯安連鎖藥局','pharm','#1f7a6a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'wa'}],[6,'李烈禾診所','clinic','#2a8a4a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'lly'}],[5.5,'小林 Hair Studio','salon','#3aaa3a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'xl'}],[5.5,'CoCo 都可','tea','#f06a2a','#fff','',{fl:5,fv:BEIGE,nosign:1,d64:'coco'}],
   [5.5,'清心福全','tea','#1f5a3a','#fff','五華店',{fl:5,fv:BEIGE,nosign:1,d64:'qx'}],[6.5,'大小廣東粥','food','#ece4cc','#5a4a2a','',{fl:5,fv:BEIGE,nosign:1,d64:'dx'}],[4,'公寓','door',0,0,'',{fl:5,fv:BEIGE}]]],
  // V68：西側 富華街～富福街（照 109/142/146）
  [-50.5,-81.5,[[4.5,'迷客廈 Milk Shap','tea','#2f6a3a','#fff','牧場主題飲品',{fl:4,facm:SPECK,nosign:1,d64:'mkx'}],[5,'布莉斯義大利麵','food','#24418a','#fff',"BLISS' PESTO",{fl:4,facm:SPECK,nosign:1,d64:'bls'}],[6,'中華電訊・神瑙數位','phone','#1f5fa8','#fff','senao',{fl:4,fv:BEIGE,nosign:1,d64:'cht'}],
   [6.5,'東樺文理補習班','school','#1a2a8a','#fff','華東連鎖班系',{fl:4,fv:BEIGE,nosign:1,d64:'dhw'}],[4,'五同號 WOOTEE','tea','#f06a2a','#5a5a5a','',{fl:4,fv:BEIGE,nosign:1,d64:'wtg'}],[5.5,'大睦眼鏡','optical','#1f6a4a','#fff','三重驗光所',{fl:4,facm:SPECK,nosign:1,d64:'dlu'}]]],
  // V68：西側 富福街～碧華街（照 150/129/154）
  [-94.5,-121,[[12.5,'7-TEN 七拾便利','conv','#ffffff','#008061','五華門市',{fl:5,fv:BEIGE,band:'#f58220',band2:'#e5202e',ws:1,d64:'s7w'}],[5,'滿滿牛肉麵','food','#eeedea','#8a8a90','鮮豆漿・麥香紅茶免費暢飲',{fl:4,fv:WHITE,nosign:1,d64:'mmn'}],[5,'COMEBAY','tea','#b8183a','#fff',"The world's tea shop",{fl:4,fv:WHITE,nosign:1,d64:'cby'}],[5,'陳家飯檀','food','#f2df8a','#5a2a2a','DELICIOUS CAFETERIA',{fl:4,facm:SPECK,nosign:1,d64:'chf'}]]]];
 // ---------- 建造 ----------
 const MAPC='#a39a8e';
 function buildSide(side,bands){
  for(const[zA,zB,list]of bands){const tot=list.reduce((s,e)=>s+e[0],0),span=zA-zB,k=span/tot;let z=zA;
   list.forEach((e,i)=>{const w=e[0]*k;const z2=z,z1=z-w;z=z1;const o=Object.assign({n:e[1],kind:e[2],bg:e[3]||'#ddd',fg:e[4]||'#222',sub:e[5]||''},e[6]||{});o.vi=WH2.shops.length;o.z1=z1;o.z2=z2;o.side=side;
    const first=i===0,last=i===list.length-1;build1(o,first,last);});}}
 function build1(o,first,last){const{z1,z2,side}=o,zc=(z1+z2)/2,w=z2-z1;const fl=o.fl||RI(4,6),H=(fl-1)*3.2;
  const xF=side>0?FE:FW,xB=side>0?FE+BD:FW-BD,xa=Math.min(xF,xB),xb=Math.max(xF,xB);
  const fac=o.facm||FACS[o.fv!==undefined?o.fv:RI(0,APT_FAC.length-1)];
  const front=side>0?1:0,mats=[SIDEM,SIDEM,ROOFM,MAT_CEIL,SIDEM,SIDEM];mats[front]=fac;if(last)mats[5]=fac;if(first)mats[4]=fac;
  boxR(xa,xb,z1,z2,GH,H,mats,{tu:6,tv:3.2,block:1,map:MAPC});boxR(xa+0.3,xb-0.3,z1+0.3,z2-0.3,GH+H,0.9,ROOFM,{cast:false});
  if(rnd()<0.5)boxR(xa+2,xa+5,z1+1,z1+3,GH+H+0.9,2.2,M('#a8a49b'),{});
  // 騎樓地面、柱子
  sidewalk(side>0?xF:xF-AD,z1,side>0?xF+AD:xF,z2,'conc');
  for(const zp of last?[z2,z1]:[z2])boxR(side>0?xF:xF-0.55,side>0?xF+0.55:xF,zp-0.28,zp+0.28,0.15,GH-0.15,PIL,{col:1});
  const ga=side>0?xF+AD:xF-AD-SD,gb=side>0?xF+AD+SD:xF-AD;
  // 店後方一樓
  if(!o.ws){if(side>0)boxR(gb+0.3,xb,z1,z2,0,GH,SIDEM,{col:1,block:1});else boxR(xa,ga-0.3,z1,z2,0,GH,SIDEM,{col:1,block:1});}
  // 招牌（騎樓上方）
  if(o.kind!=='door'&&!o.nosign&&!o.ws){const sm=sgn(o);vplane(side>0?xF-0.04:xF+0.04,GH+0.55,zc,w-0.5,1.0,sm,side>0?-Math.PI/2:Math.PI/2);addLight(side>0?xF-1.2:xF+1.2,GH+0.4,zc,'#fff4dd',4,'sign');}
  if(o.v&&Array.isArray(o.v))vsign(side,zc+(side>0?-w*0.3:w*0.3),GH+1.2,Math.min(5.5,0.9+o.v[0].length*0.75),o.v[0],o.v[1],o.v[2]);
  if(o.up){const t=signMat(o.up[0],o.up[1],o.up[2],false,0.4);vplane(side>0?xF-0.05:xF+0.05,GH+3.6,zc,Math.min(w-0.4,o.up[0].length*0.9),0.8,t,side>0?-Math.PI/2:Math.PI/2);}
  if(o.big){const t=tex(64,320,(g,W,Hh)=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,W,Hh);for(let i=0;i<o.big.length;i++)SH_TXT(g,o.big[i],W/2,40+i*72,54,'#e8e2d6','900',"serif");},false);vplane(side>0?xF-0.05:xF+0.05,GH+7,z1+1.2,0.9,4.5,new THREE.MeshLambertMaterial({map:t,transparent:true}),side>0?-Math.PI/2:Math.PI/2);}
  if(o.mural){const t=tex(512,128,(g,W,Hh)=>{const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#bfe0f6');gr.addColorStop(1,'#7ab6e8');g.fillStyle=gr;g.fillRect(0,0,W,Hh);for(let i=0;i<5;i++){g.fillStyle=pick(['#fff','#f2c12e','#e85a9a','#2a6ab0']);g.beginPath();g.arc(60+i*95,64,30,0,7);g.fill();SH_TXT(g,'ABCDE'[i],60+i*95,64,30,'#1f3a8a','900','sans-serif');}SH_TXT(g,'MATH',W*0.85,30,28,'#1f3a8a','900','sans-serif');},false);
   vplane(side>0?xF-0.06:xF+0.06,GH+3.2,zc,w-0.6,3.4,new THREE.MeshLambertMaterial({map:t,emissive:0x222222,emissiveMap:t}),side>0?-Math.PI/2:Math.PI/2);}
  if(o.d64&&D64[o.d64])D64[o.d64](o);
  // V65：7-TEN 跟仁義街那間一樣（WS：冷藏飲料牆、貨架、櫃檯、咖啡機、ATM、ibox、霜淇淋機、窗邊座位、自動門）
  if(o.ws){const D=12.2,OR='#f58220',GN='#008061',RD='#e5202e';const x1=side>0?xF+AD:xF-AD-D,x2=side>0?xF+AD+D:xF-AD,W0=z2-z1-0.4,dm=W0/2;
   const cfw={x1,x2,z1:z1+0.2,z2:z2-0.2,xb:x1,signY:2.72,signH:0.78,door:[dm-1,dm+1],store:1,seed:RI(1,20),tile:'#d8cfb8',th:{c1:GN,c2:OR,uni:'#cfd3d6',short:'7-TEN',fridge:'冰涼飲料  COLD DRINKS',cafe:['城市精品','CITY PRIMO','#1d2a4a'],kiosk:'ibox',stool:'#e5202e'},
    posters:[[1.6,2.1,1.6,0.8,'#1d3a6e','精品咖啡','為咖啡極致而生'],[3.6,2.1,1.6,0.8,'#f2efe6','花香耶加雪菲','探索莊園新滋味','#3a4a6a'],[Math.min(9.9,W0-1.2),1.4,1.0,1.0,'#e5202e','集點換好禮','7-TEN 好鄰居']],
    picks:[['冰紅茶','冰紅茶',25],['御飯糰','鮭魚飯糰',35],['牛奶糖','牛奶糖',20]],
    sign:(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);for(const[y,c]of[[12,OR],[28,GN],[44,RD]]){g.fillStyle=c;g.fillRect(0,y,W*0.44,9);g.fillRect(W*0.56,y,W*0.44,9);}
     g.font='900 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=OR;g.fillText('7',W*0.47,30);g.font='900 18px sans-serif';g.fillStyle=GN;g.fillText('-TEN',W*0.525,40);}};
   try{(side>0?WSM:WS)(cfw);}catch(err){console.warn('ws',o.n,err);}
   boxR(side>0?xF+AD-0.6:xF-AD,side>0?xF+AD:xF-AD+0.6,z1,z2,0.15,0.04,PAINT('#e8c23a'),{cast:false});
   // V66：外觀照仁義街 7-TEN：騎樓上方整條三色招牌、綠色「7／ATM」直立燈箱、精品咖啡直立旗
   {const SG=tex(1024,64,cfw.sign,false),sm=new THREE.MeshLambertMaterial({map:SG,emissive:0x444444,emissiveMap:SG});nightEmi(sm,0.7);const wm=M('#ffffff'),ms=[wm,wm,M('#e8e8e8'),M('#ccc'),wm,wm];ms[side>0?1:0]=sm;
    /*V67：只留店面那條招牌*/addLight(side>0?xF-1.4:xF+1.4,GH+0.4,zc,'#ffffff',5,'sign');
    const t=tex(128,256,(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle=GN;g.fillRect(0,0,W,Hh*0.42);g.font='900 80px sans-serif';g.textAlign='center';g.fillStyle=OR;g.fillText('7',W/2,90);g.fillStyle='#1f4fa8';g.fillRect(0,Hh*0.45,W,Hh*0.55);g.fillStyle='#fff';g.font='900 22px sans-serif';g.fillText('ATM',W/2,Hh*0.62);g.fillText('☕  🍴',W/2,Hh*0.85);},false);
    const m=new THREE.MeshLambertMaterial({map:t,emissive:0x333333,emissiveMap:t});const vz=side>0?z2-0.55:z1+0.55;boxR(side>0?xF-0.7:xF,side>0?xF:xF+0.7,vz-0.2,vz+0.2,GH+1.4,2.8,[m,m,M('#fff'),M('#fff'),m,m],{cast:false});addLight(side>0?xF-1.3:xF+1.3,GH+2.6,vz,'#ffffff',4,'sign');
    const b=signMat('精品咖啡','#1d3a6e','#e8d6a8',true,0.4),px=side>0?xF-1.0:xF+1.0,pz=side>0?z1+1.2:z2-1.2;cyl(px,0.15,pz,0.03,0.03,2.6,M('#ccc'),5);vplane(px,1.6,pz+0.3,0.6,2,b,Math.PI/2);vplane(px,1.6,pz+0.3,0.6,2,b,-Math.PI/2);
    boxR(side>0?xF-1.6:xF+1.0,side>0?xF-1.0:xF+1.6,z1,z2,0.15,0.04,PAINT('#e8c23a'),{cast:false});}
   WH2.shops.push({n:o.n,x:side>0?FE+AD:FW-AD,z:zc,side});return;}
  if(o.kind==='door'){const dm=tex(128,128,(g,W,Hh)=>{g.fillStyle='#6a6660';g.fillRect(0,0,W,Hh);g.fillStyle='#2a3a3a';g.fillRect(W*0.25,Hh*0.15,W*0.5,Hh*0.85);g.strokeStyle='#c9c4b8';g.lineWidth=3;for(let x=W*0.25;x<W*0.75;x+=8){g.beginPath();g.moveTo(x,Hh*0.15);g.lineTo(x,Hh);g.stroke();}g.fillStyle='#e8e2d6';g.fillRect(W*0.3,Hh*0.04,W*0.4,Hh*0.08);},false);
   boxR(ga,gb,z1+0.2,z2-0.2,0,GH,[SIDEM,SIDEM,SIDEM,SIDEM,SIDEM,SIDEM],{col:1,block:1});vplane(side>0?ga-0.02:gb+0.02,GH/2,zc,w-0.4,GH,new THREE.MeshLambertMaterial({map:dm}),side>0?-Math.PI/2:Math.PI/2);
   for(let k=0;k<3;k++){const p=[side>0?ga-0.3:gb+0.3,z1+0.6+k*0.9];decorScooter(p[0],p[1],side>0?-Math.PI/2:Math.PI/2);}return;}
  // 可走進去的店
  const key='wh'+WH2.shops.length;const UL=w-0.3,DL=SD;const kp=(KIT[o.kind]||KIT.food)(o,UL,DL)||{cf:{},deco:{}};SS[key]=kp;EI[key]=MENU[o.kind]||MENU.food;
  const hello=pick(['「歡迎光臨！」','「你好～需要什麼？」','「歡迎光臨，慢慢看喔！」','「來喔～今天有優惠！」']);
  const d0=Math.max(0.4,UL/2-0.95),d1=Math.min(UL-0.4,UL/2+0.95);
  const cf={x1:side>0?ga:ga,x2:side>0?gb:gb,z1:z1+0.15,z2:z2-0.15,face:side>0?'nx':'px',door:[d0,d1],th:{key,name:o.n,hello,sub:o.sub||'五華街',c1:o.bg},uni:o.uni||o.bg,menu:1,menuBg:o.dark?'#1d1d1f':'#2b2b2e',
   verb:(o.kind==='clinic'||o.kind==='salon'||o.kind==='bank'||o.kind==='school'||o.kind==='kinder'||o.kind==='office')?'服務':'點餐／購物',headerMat:SIDEM,outer:SIDEM};
  if(o.wall)cf.wall=o.wall;if(o.dental)kp.cf=Object.assign({},kp.cf);
  const pf=propsFor(o.n,o.kind);if(pf){cf.props=pf;if(pf.tt&&kp.deco)kp.deco.tt=pf.tt;}
  try{SHOPIN(cf);}catch(err){console.warn('shop',o.n,err);}
  WH2.shops.push({n:o.n,x:side>0?FE+AD:FW-AD,z:zc,side});
  // 特殊外觀
  if(o.castle){const cm=M('#f2efe8');const xf=side>0?FE-0.3:FW+0.3;boxR(side>0?xf-0.6:xf,side>0?xf:xf+0.6,z1+0.5,z2-0.5,0.15,4.2,cm,{col:0});
   for(const zz of[z1+2,z1+w*0.5,z2-2]){const r=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.2,0.62,20,1,false,0,Math.PI),cm);r.rotation.z=Math.PI/2;r.rotation.y=side>0?0:Math.PI;r.position.set(side>0?xf-0.3:xf+0.3,4.35,zz);S.add(r);}
   const ww=new THREE.Mesh(new THREE.CircleGeometry(0.6,18),M('#3a4a5a'));ww.position.set(side>0?xf-0.62:xf+0.62,2.6,z1+w*0.25);ww.rotation.y=side>0?-Math.PI/2:Math.PI/2;S.add(ww);
   vplane(side>0?xf-0.62:xf+0.62,1.4,zc,2.2,2.4,M('#2a2a2a'),side>0?-Math.PI/2:Math.PI/2);}
  if(o.guard){for(const dz of[-1.4,1.4]){const g=makeChibi({shirt:'#c8202a',pants:'#1d1d1f',style:'cap',cap:'#1d1d1f',lower:'long',shadow:false,indoor:true});g.g.position.set(side>0?FE-0.6:FW+0.6,0.16,zc+dz);g.g.rotation.y=side>0?-Math.PI/2:Math.PI/2;scene.add(g.g);}}
  if(o.green){boxR(side>0?FE:FW-0.4,side>0?FE+0.4:FW,z1,z2,GH,10,M('#2a8a4a'),{});}
 }
 buildSide(1,E);buildSide(-1,W);V64_after();
 for(const sh of WH2.shops){
   const no={'傑昇通信':133,'丁寶寵物沙龍精品店':213}[sh.n];
   if(no)sh.no=no;
 }
 streetPlate(FE-.7,-394.4,'五華街241巷','#1f4f8a',Math.PI/2);
 for(const c of [BI_Z,FR_Z]){
   const p=LJ(-18,c-5.6);
   streetPlate(p[0],p[1],c===BI_Z?'碧華街':'仁義街',undefined,JX_RY);
   flat(jxW(c)-2.3,c,7.3,2.8,P_ZEB,.031,Math.PI/2);
 }
 streetPlate(FW+1,BI_Z+5,'五華街');
 
 /*V92：第 1～5 段騎樓停機車（每間店兩側各一台，門口留空）*/
 for(const sh of WH2.shops)if(sh.side<0&&sh.z>156&&sh.z<249)for(const dz of[-2.2,-1.4,1.4,2.2])if(rnd()<0.7)decorScooter(FW-1.5,sh.z+dz,Math.PI/2+R(-0.15,0.15));
 // ---------- 西側：碧華國小（碧華街以北）＋南端住宅 ----------
 {const x1=-392,x2=FW,zA=-135,zB=-338;sidewalk(FW-4,zB,FW,zA,'paver');
  const FENCE=M('#3a5a3a'),WALL=M('#a8a49b');boxR(FW-4.3,FW-4,zB,zA,0.15,0.9,WALL,{col:1});for(let z=zB;z<zA;z+=2.4)boxR(FW-4.25,FW-4.05,z,z+0.06,1.05,1.3,FENCE,{cast:false});boxR(FW-4.25,FW-4.05,zB,zA,2.3,0.06,FENCE,{cast:false});
  for(let z=zA-4;z>zB+3;z-=8.5){tree(FW-2,z,1.3,'big');boxR(FW-3,FW-1,z-1,z+1,0.15,0.35,[CURB,CURB,grassMat(),CURB,CURB,CURB],{cast:false,col:1});}
  sidewalk(x1,-376,FW-14.5,zB,'conc');mapRects.push([x1,-376,FW-14.5,zB,'#c9c2b0']);
  sidewalk(x1,zB,FW-4.3,zA,'conc');mapRects.push([x1,zB,FW-4.3,zA,'#c9c2b0']);
  const SB=(()=>{const[m,e]=tex2(384,205,(g,e,W,H)=>{g.fillStyle='#d8cdb4';g.fillRect(0,0,W,H);g.fillStyle='#c8302a';g.fillRect(0,H*0.62,W,10);for(const x of[20,200]){glassFill(g,x,40,160,90);if(rnd()<0.4){e.fillStyle='#fff1d0';e.fillRect(x+3,43,154,84);}}},true);return litMat(m,e,2);})();
  for(const[za,zb,h]of[[-150,-200,13],[-215,-245,16],[-265,-320,13],[-330,-370,10]]){boxR(-364,-344,zb,za,0,h,[SB,SB,ROOFM,MAT_CEIL,SB,SB],{tu:6,tv:3.2,col:1,block:1,map:'#d8cdb4'});}
  // 公車亭
  {const zc=-232;const roof=new THREE.Mesh(new THREE.CylinderGeometry(3,3,0.08,24,1,true,0,Math.PI),M('#7a8a7a'));roof.scale.set(1,1,0.35);roof.rotation.z=Math.PI/2;roof.rotation.y=Math.PI/2;roof.position.set(FW-1.4,2.6,zc);S.add(roof);
   for(const dz of[-2,2])boxR(FW-1.5,FW-1.35,zc+dz-0.06,zc+dz+0.06,0.15,2.45,M('#2a5a3a'),{col:1});const ad=tex(256,128,(g,W,H)=>{g.fillStyle='#e8c090';g.fillRect(0,0,W,H);for(let i=0;i<6;i++){g.fillStyle=pick(['#c0392b','#2a2a2a','#f2f2ee','#6a3a22']);g.fillRect(14+i*40,30,26,80);g.fillStyle='#f2d8c8';g.beginPath();g.arc(27+i*40,24,12,0,7);g.fill();}SH_TXT(g,'一家人',W*0.8,20,18,'#6a3a22');},false);
   vplane(FW-2.3,1.5,zc-0.8,2.2,1.4,new THREE.MeshLambertMaterial({map:ad,emissive:0x333333,emissiveMap:ad}),Math.PI/2);boxR(FW-2,FW-1.6,zc,zc+1.8,0.15,0.5,M('#2a6a3a'),{col:1});boxR(FW-3.2,FW-2.4,zc-3.4,zc-2.4,0.15,0.4,[CURB,CURB,grassMat(),CURB,CURB,CURB],{col:1});}
  // 校門：混凝土長廊＋銀色雕塑＋大時鐘（163 號路口）
  {const zc=-250;const CON=M('#a9a59c');for(const zz of[zc+5,zc-1,zc-7]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.7,7,0.7),CON);p.position.set(FW-6,3.6,zz);p.rotation.z=-0.18;S.add(p);addCol(FW-6.5,zz-0.4,FW-5.5,zz+0.4);}
   boxR(FW-14,FW-2,zc-9,zc+7,7.0,0.6,CON,{});const sc=new THREE.Group();const SM=new THREE.MeshLambertMaterial({color:'#c4c8cc',emissive:0x2a2c30});for(let i=0;i<9;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(rr(0.6,1.3),12,9),SM);b.scale.set(1.6,0.9,1);b.position.set(rr(-0.6,0.6),rr(0.5,2.2),i*0.9-4);sc.add(b);}
   for(let i=0;i<10;i++){const g2=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,6),new THREE.MeshLambertMaterial({color:'#d9b24a',emissive:0x3a2a08}));g2.position.set(rr(-0.8,0.8),rr(1,2.8),rr(-4,4));sc.add(g2);}sc.position.set(FW-5,0.15,zc+1);S.add(sc);addCol(FW-6.2,zc-4,FW-3.8,zc+5);
   const ck=tex(128,128,(g,W,H)=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=4;g.stroke();for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.fillRect(64+Math.sin(a)*50-2,64-Math.cos(a)*50-2,4,4);}g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,28);g.moveTo(64,64);g.lineTo(90,70);g.stroke();},false);
   vplane(FW-8.9,5.2,zc-6,1.6,1.6,new THREE.MeshLambertMaterial({map:ck,transparent:true}),Math.PI/2);vplane(FW-4.32,3.2,zc+7.5,3.4,0.6,signMat('新北市三重區碧華國民小學','#2a2a2a','#e8e2d6',false,0.2),Math.PI/2);}
  // 南端（425巷以南）住宅
  /*V92：西側改由 W 清單照門牌蓋（第 1～5 段）*/for(const[side,xa,xb]of[[1,FE,FE+BD]])for(let z=176;z<ZE-6;z+=rr(8,13)){const z2=Math.min(ZE-6,z+rr(7,12));if(Math.abs(z-134)<4||Math.abs(z2-134)<4||(z<134&&z2>134))continue;const f=FACS[RI(0,APT_FAC.length-1)];const ms=[SIDEM,SIDEM,ROOFM,MAT_CEIL,SIDEM,SIDEM];ms[side>0?1:0]=f;boxR(xa,xb,z,z2,0,GH+RI(3,5)*3.2,ms,{tu:6,tv:3.2,col:1,block:1,map:MAPC});z=z2;}
 }
 // ---------- 道路：人行道、標線、斑馬線、機車格 ----------
 const CROSS=[[117,2.5,'五華街71巷'],[153,3,'五華街53巷'],[92,3,'仁愛街425巷／五華街75巷'],[37.5+2.5,2.5,'五華街87巷'],[5.5,4,'五華街93巷'],[FH_Z,3.5,'富華街'],[FU_Z,3.5,'富福街'],[BI_Z,4,'碧華街'],[FR_Z,4,'五華街141巷'],[-250,3,'五華街163巷'],[-388,4,'溪尾街']];
 const WCROSS=[/*V92：377巷、五福街、397巷、92巷*/[237.6,3],[210.9,3],[187,3],[167,2],[117,2.5],[134,2.5],[153,3],[92,3],[34,2.5],[5,2.5],[FH_Z,3.5],[FU_Z,3.5],[BI_Z,4]];
 const gapsE=CROSS.filter(c=>c[2]!=='溪尾街').map(c=>[c[0]-c[1]-0.01,c[0]+c[1]+0.01]),gapsW=WCROSS.map(c=>[c[0]-c[1],c[0]+c[1]]);
 const segs=(gaps,a,b)=>{const s=[];let z=a;for(const[g1,g2]of[...gaps].sort((p,q)=>p[0]-q[0])){if(g2<a||g1>b)continue;if(g1>z)s.push([z,g1]);z=Math.max(z,g2);}if(z<b)s.push([z,b]);return s;};
 for(const[a,b]of segs(gapsE,-392,ZE))sidewalk(X+7,a,FE,b,'paver');
 for(const[a,b]of segs(gapsW,-135,ZE))sidewalk(FW,a,X-7,b,'paver');
 for(const[a,b]of segs(CROSS.map(c=>[c[0]-c[1],c[0]+c[1]]),-392,ZE)){lineZ(X-0.13,a+1,b-1,0.11,P_YEL);lineZ(X+0.13,a+1,b-1,0.11,P_YEL);lineZ(X-6.7,a,b,0.12,P_RED);lineZ(X+6.7,a,b,0.12,P_RED);lineZ(X-4.6,a+1,b-1,0.1,P_WHITE);lineZ(X+4.6,a+1,b-1,0.1,P_WHITE);
  for(let z=a+3;z<b-3;z+=40){const t=new THREE.MeshLambertMaterial({map:tex(64,128,(g,W,H)=>{g.clearRect(0,0,W,H);SH_TXT(g,'五',W/2,24,40,'#eee');SH_TXT(g,'華',W/2,64,40,'#eee');SH_TXT(g,'街',W/2,104,40,'#eee');},false),transparent:true});flat(X+2.3,z,1.4,2.8,t,0.03,Math.PI);flat(X-2.3,z+6,1.4,2.8,t,0.03,0);}
  for(let z=a+1;z<b-1;z+=1.1){if(z>-260&&rnd()<0.42)decorScooter(X+5.7,z,Math.PI/2+R(-.12,.12));if(rnd()<0.42&&z>-135)decorScooter(X-5.7,z,-Math.PI/2+R(-.12,.12));}
  for(const s of[1,-1])for(let z=a+0.5;z<b-0.5;z+=1.1)flat(X+s*5.7,z,2,0.06,P_WHITE,0.026);}
 for(const[c,hw,name]of CROSS){for(let k=-6;k<=6;k+=1.2)flat(X+k,c+hw+1.4,0.6,2.4,P_WHITE,0.027);for(let k=-6;k<=6;k+=1.2)flat(X+k,c-hw-1.4,0.6,2.4,P_WHITE,0.027);
  if(name){streetPlate(name==='溪尾街'?FW+0.6:FE-0.6,c+hw+0.6,name,'#1f4f8a',Math.PI/2);}const pole=new THREE.MeshLambertMaterial({map:tex(32,128,(g,W,H)=>{for(let y=-W;y<H;y+=16){g.fillStyle=(Math.floor(y/16)%2)?'#111':'#f2c12e';g.beginPath();g.moveTo(0,y);g.lineTo(W,y+W/2);g.lineTo(W,y+W/2+16);g.lineTo(0,y+16);g.fill();}},false)});
  cyl(X+7.4,0.15,c+hw+0.6,0.14,0.16,2.2,pole,10);cyl(X+7.4,2.35,c+hw+0.6,0.12,0.14,6.5,M('#8a8f94'),8);addCol(X+7.25,c+hw+0.45,X+7.55,c+hw+0.75);}
 for(let z=-380;z<ZE;z+=32)lamp(X+7.2,z,-1,LAMP_LED,'#e8f0ff',2.2);
 // 十字路口黃網（富福街、141巷、163巷）
 for(const c of[FU_Z,FR_Z,-250]){const hw=4;const Y=P_YEL;flat(X,c,14,0.12,Y,0.028);flat(X,c,0.12,2*hw,Y,0.028);for(const s of[-1,1]){flat(X,c+s*hw,14,0.12,Y,0.028);}
  for(const r of[Math.atan2(2*hw,14),-Math.atan2(2*hw,14)])flat(X,c,Math.hypot(14,2*hw),0.12,Y,0.028,r);}
 // ---------- 五華街與仁義街之間的街廓（簡化公寓） ----------
 // ---------- V62：五華街和仁義街之間照 Google 地圖：巷子垂直接兩條街，兩側整齊的透天厝／公寓（不再亂擺） ----------
 const LW=[[FR_Z,-186,-173],[BI_Z,BI_Z-7,BI_Z+7],[FU_Z,FU_Z-6.5,FU_Z+6.5],[FH_Z,FH_Z-6.5,FH_Z+6.5],[5.5,1.5,9.5],[40,37.5,42.5],[92,89.5,94.5],[117,114.5,119.5],[153,150,156],[175,172.5,177.5],[216,213.5,218.5],[-250,-253,-247],[-320,-322.5,-317.5],[-388,-392,-384]];
 const townRows=(xa,xb,lanes,zmin,zmax,xbOf,skip)=>{const L=lanes.map(l=>[l[1],l[2]]).sort((p,q)=>p[0]-q[0]);let z=zmin;const bands=[];for(const[g1,g2]of L){if(g2<=zmin||g1>=zmax)continue;if(g1-z>6)bands.push([z,g1]);z=Math.max(z,g2);}if(zmax-z>6)bands.push([z,zmax]);
  for(const[za,zb]of bands){const D=zb-za,n=clamp(Math.round(D/17),1,3),dep=(D-0.8*(n-1))/n;const xe=xbOf?xbOf(za,zb):xb;
   for(let k=0;k<n;k++){const z1=za+k*(dep+0.8),z2=z1+dep,f=n===1?'nzpz':k===0?'nz':k===n-1?'pz':'nzpz';let x=xe,first=true;
    while(x-xa>3){let w=rr(4.6,6.6);if(x-w-xa<3)w=x-xa;const x1=x-w;let faces=f;if(first)faces+='px';if(x1-xa<0.01)faces+='nx';if(!(skip&&skip(x1,x,z1,z2)))building(x1,x,z1,z2,faces,{lite:1,floors:pick([4,4,4,5,5,3]),kind:first&&rnd()<0.5?pick(['shop','eatery','motor']):undefined});x=x1;first=false;}}}};
 // 五華街東側建築後方 → 仁義街這邊原本街廓（x=-150）之間；87巷在 x≈-155 轉接仁義街230巷
 // V63（照 11/27 影片）：仁義街230巷 → 沿五華公園北邊 → 87巷37弄（x≈-183.5）轉到五華街87巷（z 40）；228巷盡頭是公園、對面接五華街75巷
 const J37=[-186,-181];
 townRows(FE+BD+0.4,-150.2,LW,-392,ZE-1,(za,zb)=>za>=42&&zb<=90?J37[0]-0.2:-150.2,(x1,x2,z1,z2)=>Math.abs(z1-94.5)<0.1&&x2<J37[0]+0.5&&x1>-283);
 townRows(J37[1]+0.2,-150.2,[],37.5,62.5);
 // 五華街西側店家後方
 /*V78：五華街西側店家後方改由 OSM 路網產生*/
 /*V84：自強路以南五華街那一帶改由 OSM 產生*//*V76：自強路以南*/
 // ===== V63：五華公園（照 11/27 影片）：仁義街228巷盡頭、87巷南邊、37弄東邊；里民活動中心＋藍色瞭望台、白色涼亭、大榕樹、遊樂場 =====
 {const x1=J37[1],x2=WH_X-4,z1=67.5,z2=94.5,cx=(x1+x2)/2,cz=81;const PH=0.17;
  sidewalk(x1,z1,x2,z2,'paver',PH);mapRects.push([x1+2,z1+2,x2-2,z2-2,'#8fc28a']);
  const STONE=M('#b8ae9c'),STONE2=M('#a39886'),GR=grassMat(),PATHM=PAINT('#d6cfc2');
  // 低矮石砌花台（裡面是草地＋大樹），中間東西向步道 z 79.5~82.5，南北向步道每段之間
  const XS=[[x1+2.6,-160],[-157,-136],[-133,-112],[-109,-100]],ZS=[[z1+2.6,79.5],[82.5,z2-2.6]];
  const BEDS=[];for(const[a,b]of XS)for(const[c,d]of ZS)BEDS.push([a,b,c,d]);
  for(const[a,b,c,d]of BEDS){if(a<-158&&c>80)continue;/*西南角是遊樂場*/
   boxR(a,b,c,d,PH,0.42,[STONE,STONE,GR,STONE,STONE,STONE],{tu:2,tv:0.42,cast:false});walkRects.push([a,c,b,d,PH+0.42]);
   for(let x=a+0.4;x<b-0.6;x+=R(2.4,4))if(rnd()<0.7)blob(x,PH+0.8,c+R(0.6,d-c-0.6),R(0.45,0.8),0.7,LEAFS[R(0,5)|0]);}
  // 外圈低牆（留入口）：北邊 87巷、東邊入口、西邊 37弄
  const GAPN=[-150,-122,-98],GAPW=[cz],GAPE=[84];
  for(let x=x1;x<x2;x+=0.5){if(GAPN.some(g=>Math.abs(x+0.25-g)<1.6))continue;boxR(x,x+0.5,z1,z1+0.3,PH,0.5,STONE2,{cast:false,col:1});}
  for(let z=z1;z<z2;z+=0.5){if(!GAPW.some(g=>Math.abs(z+0.25-g)<1.6))boxR(x1,x1+0.3,z,z+0.5,PH,0.5,STONE2,{cast:false,col:1});if(!GAPE.some(g=>Math.abs(z+0.25-g)<1.8))boxR(x2-0.3,x2,z,z+0.5,PH,0.5,STONE2,{cast:false,col:1});}
  // 大榕樹（照片：一排排很大的樹，樹幹分岔）
  for(const[a,b,c,d]of BEDS){if(a<-158&&c>80)continue;for(let x=a+3;x<b-2;x+=R(7.5,9.5)){tallTree(x,(c+d)/2+R(-1.5,1.5),R(9,12.5),'broad');}}
  // 中央步道兩側長椅、白色球形路燈
  const BEN=M('#7a4a2a'),BENL=M('#3a3a3a');const bench=(x,z,ry)=>{const b=new THREE.Group();const sl=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.07,0.5),BEN);sl.position.y=0.45;b.add(sl);const bk=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.42,0.05),BEN);bk.position.set(0,0.74,-0.24);b.add(bk);
   for(const s of[-0.75,0.75]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.45,0.5),BENL);l.position.set(s,0.22,0);b.add(l);}b.position.set(x,PH,z);b.rotation.y=ry;S.add(b);addCol(x-0.9,z-0.3,x+0.9,z+0.3);};
  for(let x=-170;x<-100;x+=9){bench(x,79.1,Math.PI);bench(x+4.5,82.9,0);}
  const GLOBE=new THREE.MeshLambertMaterial({color:'#f6f4ee',emissive:0x8a8a80});for(let x=-171;x<-80;x+=15){for(const z of[79.0,83.0]){cyl(x,PH,z,0.06,0.08,3.6,M('#d8d8d4'),8);const g=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,9),GLOBE);g.position.set(x,PH+3.85,z);S.add(g);}}
  addLight(-150,3.6,cz,'#fff2dd',9,'lamp');addLight(-112,3.6,cz,'#fff2dd',9,'lamp');
  // 白色八角涼亭（步道南邊）
  {const gx=-122.5,gz=88.5,Rg=2.6;const WH=M('#f2f0ea'),WH2m=M('#dcdad4');for(let i=0;i<8;i++){const a=i/8*Math.PI*2;cyl(gx+Math.cos(a)*Rg,PH,gz+Math.sin(a)*Rg,0.09,0.09,2.7,WH,8);addCol(gx+Math.cos(a)*Rg-0.12,gz+Math.sin(a)*Rg-0.12,gx+Math.cos(a)*Rg+0.12,gz+Math.sin(a)*Rg+0.12);
    if(i!==2){const b=a+Math.PI/8;const lw=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.8,2*Rg*Math.sin(Math.PI/8)),WH2m);lw.position.set(gx+Math.cos(b)*Rg*0.93,PH+0.45,gz+Math.sin(b)*Rg*0.93);lw.rotation.y=-b;S.add(lw);}}
   const rf=new THREE.Mesh(new THREE.ConeGeometry(Rg*1.35,1.5,8),WH);rf.position.set(gx,PH+2.7+0.75,gz);rf.rotation.y=Math.PI/8;rf.castShadow=true;S.add(rf);const ring=new THREE.Mesh(new THREE.CylinderGeometry(Rg*1.12,Rg*1.12,0.22,8),WH2m);ring.position.set(gx,PH+2.72,gz);ring.rotation.y=Math.PI/8;S.add(ring);
   const tip=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,6),WH);tip.position.set(gx,PH+4.3,gz);S.add(tip);boxR(gx-0.7,gx+0.7,gz-0.5,gz+0.5,PH,0.72,M('#b9b2a4'),{col:1});flat(gx,gz,Rg*2.2,Rg*2.2,PAINT('#c9c2b6'),PH+0.005);}
  // 西南角遊樂場（紅、黃、藍）＋ 北邊健身器材
  {const px=-169,pz=88;flat(px,pz,19,10,PAINT('#c8503a'),PH+0.006);flat(px,pz,15,7,PAINT('#2f8a5a'),PH+0.008);
   const RED=M('#d8402a'),YEL=M('#f2c12e'),BLU=M('#2a6ab8'),GRY=M('#bfc3c7');for(const[dx,dz]of[[-1,-1],[1,-1],[-1,1],[1,1]])cyl(px+dx*1.1,PH,pz+dz*1.1,0.08,0.08,2.6,YEL,8);
   boxR(px-1.3,px+1.3,pz-1.3,pz+1.3,PH+1.4,0.12,BLU,{col:1});const rf=new THREE.Mesh(new THREE.ConeGeometry(1.9,1.1,4),RED);rf.rotation.y=Math.PI/4;rf.position.set(px,PH+3.2,pz);S.add(rf);
   const sl=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.08,3.4),RED);sl.position.set(px+2.6,PH+0.85,pz);sl.rotation.x=0;sl.rotation.z=0;sl.rotation.y=Math.PI/2;sl.rotateX(0.45);S.add(sl);
   for(const s of[-1,1])boxR(px-1.2,px+1.2,pz+s*1.3-0.05,pz+s*1.3+0.05,PH+1.5,0.7,GRY,{cast:false});
   const sx=px-6;for(const dz of[-1.6,1.6]){const l=new THREE.Mesh(new THREE.BoxGeometry(0.1,2.6,0.1),BLU);l.position.set(sx,PH+1.3,pz+dz);S.add(l);}boxR(sx-0.08,sx+0.08,pz-1.7,pz+1.7,PH+2.5,0.12,BLU,{});
   for(const dz of[-0.7,0.7]){boxR(sx-0.25,sx+0.25,pz+dz-0.12,pz+dz+0.12,PH+0.45,0.06,M('#222'),{});for(const e of[-0.2,0.2])boxR(sx-0.01,sx+0.01,pz+dz+e-0.01,pz+dz+e+0.01,PH+0.5,2.0,GRY,{cast:false});}addCol(sx-0.3,pz-1.8,sx+0.3,pz+1.8);addCol(px-1.3,pz-1.3,px+1.3,pz+1.3);
   for(const[x,c]of[[-145,'#e8b62e'],[-141,'#2a9d8f'],[-137,'#e8b62e']]){cyl(x,PH,73.6,0.07,0.07,1.7,M(c),8);boxR(x-0.6,x+0.6,73.55,73.65,1.5,0.08,M(c),{});boxR(x-0.4,x+0.4,73.2,74,PH+0.5,0.06,M('#555'),{});}}
  // 東邊入口：U 形不鏽鋼車阻、禁止進入標誌、黃黑電線桿、變電箱
  {const ex=x2-1.0;const SS=M('#c9ccd0');for(const z of[82.6,84,85.4]){for(const dz of[-0.32,0.32])cyl(ex,PH,z+dz,0.04,0.04,0.75,SS,8);boxR(ex-0.04,ex+0.04,z-0.36,z+0.36,PH+0.72,0.06,SS,{});}
   const NO=tex(64,64,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#d8262a';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.fillStyle='#fff';g.fillRect(12,27,40,10);},false);const NOM=new THREE.MeshLambertMaterial({map:NO,transparent:true,side:THREE.DoubleSide});
   for(const z of[81.6,86.4]){cyl(x2-0.6,PH,z,0.035,0.035,2.2,M('#9a9ea2'),6);vplane(x2-0.55,PH+2.0,z,0.6,0.6,NOM,Math.PI/2);}
   const ST=new THREE.MeshLambertMaterial({map:tex(32,128,(g,W,H)=>{for(let y=-W;y<H;y+=16){g.fillStyle=(Math.floor(y/16)%2)?'#111':'#f2c12e';g.beginPath();g.moveTo(0,y);g.lineTo(W,y+W/2);g.lineTo(W,y+W/2+16);g.lineTo(0,y+16);g.fill();}},false)});
   for(const z of[80.4,87.6]){cyl(x2+0.6,0,z,0.17,0.19,2.2,ST,10);cyl(x2+0.6,2.2,z,0.14,0.17,7.8,M('#8a8f94'),8);addCol(x2+0.42,z-0.2,x2+0.78,z+0.2);}
   boxR(x2-2.6,x2-1.4,70,71.6,PH,1.4,M('#b4b8b8'),{col:1});boxR(x2-2.4,x2-1.6,72.6,73.6,PH,1.1,M('#2f7a4a'),{col:1});}
  // 里民活動中心（灰色兩層、斜屋頂、旁邊廁所）
  {const ax1=-100.5,ax2=x2-3.2,az1=87.2,az2=z2-0.5;const GW=M('#8d9092'),GW2=M('#6e7275'),GL=new THREE.MeshLambertMaterial({color:'#3a4a55',emissive:0x0a1218});
   boxR(ax1,ax2,az1,az2,PH,6.6,[GW,GW,M('#55595d'),MAT_CEIL,GW,GW],{col:1,map:'#8d9092'});for(const y of[1.2,4.3])for(const s of[az1-0.02,az2+0.02]){boxR(ax1+1.2,ax2-1.2,s-0.02,s+0.02,PH+y,1.4,GL,{cast:false});}
   for(let x=ax1+2;x<ax2-1;x+=3.2)boxR(x,x+0.12,az1-0.08,az1,PH,6.6,GW2,{cast:false});
   const rf=new THREE.Mesh(new THREE.BoxGeometry(ax2-ax1+1.2,0.18,az2-az1+1.6),M('#4a4f55'));rf.position.set((ax1+ax2)/2,PH+7.0,(az1+az2)/2-0.3);rf.rotation.x=-0.1;rf.castShadow=true;S.add(rf);
   for(const x of[ax1-0.6,ax2+0.6])cyl(x,PH,az1-1.2,0.08,0.08,7.0,GW2,8);
   vplane((ax1+ax2)/2,PH+3.2,az1-0.12,6,0.7,signMat('五華里 里民活動中心','#f4f2ee','#2a5a3a',false,0.2),Math.PI);
   const WC=tex(128,64,(g,W,H)=>{g.fillStyle='#1f5fa8';g.fillRect(0,0,W,H);SH_TXT(g,'🚻 公廁',W/2,H/2,30,'#fff');},false);vplane(ax2+0.02,2.6,az1+2,1.4,0.7,new THREE.MeshLambertMaterial({map:WC}),Math.PI/2);}
  // 藍色瞭望台（高柱＋平台＋欄杆＋上面的小箱）
  {const tx=x2-5.2,tz=76.5,BL=M('#4a88b8'),BL2=M('#3a6f98');cyl(tx,PH,tz,0.22,0.26,5.8,BL,10);addCol(tx-0.3,tz-0.3,tx+0.3,tz+0.3);
   for(const a of[0.6,2.2,3.8,5.4])limb(tx,PH+4.2,tz,tx+Math.cos(a)*1.2,PH+5.7,tz+Math.sin(a)*1.2,0.06,0.06,BL2);
   boxR(tx-1.6,tx+1.6,tz-1.6,tz+1.6,PH+5.8,0.14,BL,{});for(const[a,b,c,d]of[[-1.6,1.6,-1.6,-1.52],[-1.6,1.6,1.52,1.6],[-1.6,-1.52,-1.6,1.6],[1.52,1.6,-1.6,1.6]]){boxR(tx+a,tx+b,tz+c,tz+d,PH+6.5,0.07,BL2,{cast:false});boxR(tx+a,tx+b,tz+c,tz+d,PH+6.1,0.05,BL2,{cast:false});}
   for(const dx of[-1.55,1.55])for(const dz of[-1.55,1.55])boxR(tx+dx-0.04,tx+dx+0.04,tz+dz-0.04,tz+dz+0.04,PH+5.9,0.65,BL2,{cast:false});boxR(tx-0.9,tx+0.9,tz-0.7,tz+0.7,PH+5.94,1.0,M('#e9ecee'),{});}
  // 公園牌子
  {const sx=x2-2.2,sz=z1+1.4;boxR(sx-1.6,sx+1.6,sz-0.3,sz+0.3,PH,0.9,M('#9a8e7a'),{col:1});vplane(sx,PH+0.55,sz-0.31,2.8,0.6,signMat('五華公園','#9a8e7a','#fff',false,0.2),Math.PI);}
  // 沿 87巷（公園北側）機車格＋停滿機車
  for(let x=x1+1;x<x2-4;x+=1.1){if(GAPN.some(g=>Math.abs(x-g)<2.2))continue;flat(x,66.0,0.06,2.0,P_WHITE,0.026);if(rnd()<0.8)decorScooter(x+0.55,66.0,rnd()<0.5?0:Math.PI);}
  lineX(65.0,x1+1,x2-4,0.1,P_WHITE);
  // 公園裡散步的人
  for(let i=0;i<5;i++)addPed([x1+4,cz,x2-4,cz]);for(let i=0;i<2;i++)addPed([-150,z1+1.4,-150,z2-1.4]);
 }
 // ===== 87巷37弄（公園西邊的南北向小巷）＋ 75巷綠色鐵皮圍牆 =====
 {const xm=(J37[0]+J37[1])/2;flat(xm,92,5,5,PAINT('#f2c12e'),0.028);for(let k=-2;k<=2;k++){flat(xm+k,92,0.1,5,P_YEL,0.03);flat(xm,92+k,5,0.1,P_YEL,0.03);}
  // 反光鏡
  for(const[x,z,ry]of[[J37[1]+0.4,61.6,Math.PI*0.75],[J37[0]-0.4,43.2,-Math.PI*0.25]]){cyl(x,0,z,0.05,0.05,2.6,M('#e8731e'),8);const mr=new THREE.Mesh(new THREE.CircleGeometry(0.42,20),new THREE.MeshLambertMaterial({color:'#cfd8e0',emissive:0x334050,side:THREE.DoubleSide}));mr.position.set(x,2.75,z);mr.rotation.y=ry;S.add(mr);const rim=new THREE.Mesh(new THREE.TorusGeometry(0.43,0.04,6,20),M('#e8731e'));rim.position.copy(mr.position);rim.rotation.y=ry;S.add(rim);}
  streetPlate(J37[1]+0.5,38.6,'五華街87巷37弄','#1f4f8a',0);parked(makeCar('#f0f0ee'),J37[0]+1.2,74,0);
  for(let z=44;z<88;z+=0.95)if(rnd()<0.55&&!(z>70&&z<79))decorScooter(J37[0]+0.8,z,Math.PI/2);
  // 75巷南側：綠色鐵皮圍牆（後面是鐵皮屋）
  const FX1=-282,FX2=J37[0]-0.6,FZ=94.7;const CORR=tex(64,128,(g,W,H)=>{g.fillStyle='#6f9a86';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=8){g.fillStyle='#87b29d';g.fillRect(x,0,3,H);g.fillStyle='#557d6a';g.fillRect(x+5,0,2,H);}g.fillStyle='rgba(120,80,40,0.25)';g.fillRect(0,H-18,W,18);});
  const CM=new THREE.MeshLambertMaterial({map:CORR});CM.map.repeat.set((FX2-FX1)/1.2,1);boxR(FX1,FX2,FZ,FZ+0.12,0,2.5,[CM,CM,M('#557d6a'),CM,CM,CM],{col:1,cast:false});
  for(let x=FX1;x<FX2;x+=3)boxR(x,x+0.08,FZ+0.12,FZ+0.2,0,2.55,M('#4a6a5a'),{cast:false});
  const RUST=M('#8a6a4a'),RUST2=M('#a9a397');for(let x=FX1+1;x<FX2-4;){const w=R(7,14),d=R(6,12);boxR(x,Math.min(x+w,FX2-1),FZ+1,FZ+1+d,0,R(2.8,3.6),[RUST2,RUST2,RUST,MAT_CEIL,RUST2,RUST2],{col:1,map:'#9a8a78'});x+=w+R(1,3);}
  for(const x of[-196,-212,-229,-247,-266])if(rnd()<0.85)parked(makeCar(pick(CAR_COLS)),x,93.2,rnd()<0.5?Math.PI/2:-Math.PI/2);
  for(let x=-276;x<-188;x+=0.9)if(rnd()<0.3)decorScooter(x,90.4,0);
  // 75巷口（五華街）：鵝肉飯招牌、游師傅立牌
  vplane(-286,3.3,89.38,4.2,0.9,signMat('鵝肉飯・羊肉麵','#c8302a','#fff',false,0.2),Math.PI);
  {const sx=FE+BD+1.5,sz=90.3;boxR(sx-0.04,sx+0.04,sz-0.5,sz+0.5,0,1.4,M('#888'),{});vplane(sx+0.06,1.0,sz,0.9,1.3,signMat('游師傅','#1f5fa8','#fff',true,0.2),Math.PI/2);}
 }
 // ===== V63：五華街93巷（照影片：路寬約 8m、黃色中線、兩邊停滿機車、汽車、鐵皮雨遮、電線桿） =====
 {const Z0=1.5,Z1=9.5,ZC=5.5,XA=FE+BD+0.4,XB=-30;
  lineX(ZC-0.12,XA+2,XB-1,0.1,P_YEL);lineX(ZC+0.12,XA+2,XB-1,0.1,P_YEL);lineX(Z0+1.9,XA+1,XB,0.1,P_WHITE);lineX(Z1-1.9,XA+1,XB,0.1,P_WHITE);
  const AWN=['#2f7a4a','#b0453a','#4a6a8a','#9aa0a6','#2f7a4a','#c8a03a'].map(c=>M(c));
  for(const[zf,dir]of[[Z0,1],[Z1,-1]]){for(let x=XB;x>XA+2;){const w=R(4.5,7);if(rnd()<0.7){const m=pick(AWN);boxR(x-w+0.2,x-0.2,dir>0?zf:zf-1.3,dir>0?zf+1.3:zf,2.7,0.06,m,{cast:false,rx:dir*0.18});}
    if(rnd()<0.35)boxR(x-w*0.6,x-w*0.6+0.8,dir>0?zf:zf-0.45,dir>0?zf+0.45:zf,3.6,0.55,MAT_AC,{cast:false});x-=w;}}
  for(let x=XB-1;x>XA+2;){const car=rnd()<0.16;if(car){parked(makeCar(pick(CAR_COLS)),x-2.3,Z0+1.05+0.4,rnd()<0.5?Math.PI/2:-Math.PI/2);x-=6;continue;}if(rnd()<0.72)decorScooter(x,Z0+0.95,Math.PI);x-=0.86;}
  for(let x=XB-1;x>XA+2;x-=0.86){if(rnd()<0.62)decorScooter(x,Z1-0.95,0);}
  for(let x=XB-12;x>XA+6;x-=R(26,34)){cyl(x,0,Z1-0.25,0.16,0.2,8.6,M('#8a8f94'),8);addCol(x-0.2,Z1-0.45,x+0.2,Z1-0.05);boxR(x-0.6,x+0.6,Z1-0.35,Z1-0.15,7.8,0.1,M('#555'),{cast:false});}
  for(const dy of[7.6,7.9,8.2])boxR(XA+6,XB-12,Z1-0.27+dy*0.01-0.08,Z1-0.24+dy*0.01-0.08,dy,0.025,M('#1d1d1d'),{cast:false});
  for(const z of[Z0,Z1])for(let x=XB-20;x>XA;x-=R(28,40))wallLamp(x,z,0,z<ZC?1:-1);
  streetPlate(XA+1.2,Z0+0.4,'五華街93巷','#1f4f8a',0);}
 // ===== 93巷口對面：天祐宮牌樓（五華街西側小巷）＋ 巷口攤車 =====
 {const ax=FW-2.6,za=2.6,zb=7.4,RD=M('#b8322a'),GD=M('#d9a83a');for(const z of[za,zb]){cyl(ax,0,z,0.13,0.15,5.4,RD,10);addCol(ax-0.18,z-0.18,ax+0.18,z+0.18);}
  const AT=tex(512,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#d9a83a';g.lineWidth=10;g.beginPath();g.moveTo(10,120);g.quadraticCurveTo(W/2,-30,W-10,120);g.stroke();
   for(const[i,ch]of[[0,'宮'],[1,'祐'],[2,'天']]){const x=W/2+(i-1)*110;g.fillStyle='#c8302a';g.beginPath();g.arc(x,74,40,0,7);g.fill();g.strokeStyle='#f2d070';g.lineWidth=4;g.stroke();SH_TXT(g,ch,x,76,46,'#fff');}},false);
  const AM=new THREE.MeshLambertMaterial({map:AT,transparent:true,side:THREE.DoubleSide});vplane(ax,5.0,(za+zb)/2,6.4,1.6,AM,Math.PI/2);boxR(ax-0.06,ax+0.06,za-0.4,zb+0.4,4.3,0.16,GD,{});
  const sun=new THREE.Mesh(new THREE.SphereGeometry(0.28,10,8),new THREE.MeshLambertMaterial({color:'#e8b62e',emissive:0x553300}));sun.position.set(ax,6.1,(za+zb)/2);S.add(sun);
  // 93巷口南側（全正通訊前）攤車
  const st=tex(256,96,(g,W,H)=>{g.fillStyle='#f2d04a';g.fillRect(0,0,W,H);SH_TXT(g,'當歸鴨・米糕',W/2,34,30,'#c8302a');SH_TXT(g,'豬血湯・四神湯',W/2,72,24,'#1d1d1f');},false);
  const sx=X+6.2,sz=11.4;boxR(sx-0.5,sx+0.5,sz-0.9,sz+0.9,0.15,0.95,M('#b8bcbf'),{col:1});boxR(sx-0.55,sx+0.55,sz-0.95,sz+0.95,1.1,0.06,M('#9a9ea2'),{});vplane(sx-0.52,1.65,sz,1.8,0.6,new THREE.MeshLambertMaterial({map:st}),-Math.PI/2);
  for(const dz of[-0.7,0.7])boxR(sx-0.03,sx+0.03,sz+dz-0.03,sz+dz+0.03,1.1,0.9,M('#9a9ea2'),{cast:false});cyl(sx+0.7,0.15,sz-0.4,0.18,0.18,0.6,M('#3a6ab0'),10);}
 // 橫向街道人行道（五華街到原本地圖邊界）
 for(const[c,hw]of[[FH_Z,3.5],[FU_Z,3.5],[BI_Z,4],[FR_Z,4]]){for(const s of[-1,1]){sidewalk(FE,Math.min(c+s*hw,c+s*(hw+3)),-150,Math.max(c+s*hw,c+s*(hw+3)),'walk');if(c!==FR_Z)sidewalk(-392,Math.min(c+s*hw,c+s*(hw+3)),FW,Math.max(c+s*hw,c+s*(hw+3)),'walk');}
  lineX(c-0.13,FE,-150,0.11,P_YEL);lineX(c+0.13,FE,-150,0.11,P_YEL);}
 mapRects.push([X-7,-392,X+7,ZE,'#55595f']);
 // 路邊停的汽車（碧華國小旁、北段）
 for(let z=-140;z>-372;z-=rr(6.5,9)){if(CROSS.some(c=>Math.abs(z-c[0])<c[1]+3))continue;if(rnd()<0.75)parked(makeCar(pick(CAR_COLS)),X-5.4,z,Math.PI);}
 for(let z=-262;z>-372;z-=rr(9,14)){if(CROSS.some(c=>Math.abs(z-c[0])<c[1]+3))continue;if(rnd()<0.5)parked(makeCar(pick(CAR_COLS)),X+5.4,z,0);}
 // 五華街上的行人
 for(let i=0;i<10;i++)addPed([FE-1.2,88,FE-1.2,-376]);for(let i=0;i<7;i++)addPed([FW+1.2,88,FW+1.2,-134]);for(let i=0;i<4;i++)addPed([FW-2.5,-140,FW-2.5,-376]);
});
