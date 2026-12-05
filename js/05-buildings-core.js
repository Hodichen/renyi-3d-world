/* 三重漫遊 — 05-buildings-core.js
 * 建築管理：仁義街兩側、集賢路、進安公園、五華國小、新北高中
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
/* （原本在 16-district-school.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function regCar(g,col){
 // Hide every old decorative cuboid car; retain CARLIST for real-model streaming.
 const parts=[...g.children];
 for(const item of parts){item.visible=false;item.traverse(o=>{if(o.isMesh)o.userData.v53CarPlaceholder=true;});}
 (window.CARLIST||(window.CARLIST=[])).push({g,col,box:parts});
}
/* （原本在 08-vehicles.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function makeCar(color,taxi){const g=new THREE.Group();const bm=M(color);const glass=M('#1f2a33');
 const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,.62,4.3),bm);b.position.y=.6;b.castShadow=true;g.add(b);
 const c=new THREE.Mesh(new THREE.BoxGeometry(1.62,.6,2.3),glass);c.position.set(0,1.18,-.25);c.castShadow=true;g.add(c);
 const r=new THREE.Mesh(new THREE.BoxGeometry(1.64,.07,2.05),bm);r.position.set(0,1.5,-.3);g.add(r);
 for(const x of[-.62,.62]){const fl=new THREE.Mesh(new THREE.BoxGeometry(.38,.14,.05),HEAD_M);fl.position.set(x,.72,2.16);g.add(fl);const tl=new THREE.Mesh(new THREE.BoxGeometry(.36,.12,.05),TAIL_M);tl.position.set(x,.78,-2.16);g.add(tl);}
 const bump=new THREE.Mesh(new THREE.BoxGeometry(1.84,.2,4.36),M('#2a2c2f'));bump.position.y=.36;g.add(bump);
 if(taxi){const s=new THREE.Mesh(new THREE.BoxGeometry(.7,.22,.3),HEAD_M);s.position.set(0,1.64,-.2);g.add(s);}
 const wheels=[];for(const[x,z]of[[-.86,1.35],[.86,1.35],[-.86,-1.35],[.86,-1.35]]){const w=new THREE.Mesh(G_WHEEL,M('#1b1b1b'));w.position.set(x,.33,z);g.add(w);wheels.push(w);}
 for(const part of g.children){part.visible=false;part.userData.v53CarPlaceholder=true;}
 (window.CARLIST||(window.CARLIST=[])).push({g,col:color,taxi,box:[...g.children]});
 return {g,wheels,type:'car',hl:2.15,hw:.9,max:taxi?10:9,wr:.33,seat:null,lf:2.2,lh:.72};}
// =====================================================================
//  左側：公寓與巷弄（街道、巷子位置依衛星圖）
// =====================================================================
let LANES=[[-74,-68],[-120,-114]];
const ROOF_COLS=['#dcdcd6','#cfd1cc','#e4e2da','#c2c6c2','#d6d0c0','#b7bcb9','#8fb2ac','#b77a6e','#86a3ba','#d9d4c6'];
const ROOFADD=ROOF_COLS.map(c=>{const t=T_CORR.clone();t.needsUpdate=true;t.repeat.set(2,2);return TM(t,{color:c});});
const MAT_CAGE=new THREE.MeshLambertMaterial({map:tex(64,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#dcdcd6';g.lineWidth=3;for(let x=2;x<w;x+=8){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();}for(const y of[2,22,42,62]){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();}},false),transparent:true,alphaTest:0.4,side:THREE.DoubleSide});
const MAT_AC=M('#dedbd2'),MAT_TANK=M('#c4c8ca'),MAT_POT=M('#7a4e32'),MAT_PLANT=M('#4a7a3a'),MAT_PARA=M('#a9a397');
const ALLEYS=[];
const matCache={};
function matsFor(fac,side,faces){const k=fac.uuid+side.uuid+faces;if(!matCache[k]){const f=c=>faces.includes(c)?fac:side;matCache[k]=[f('px'),f('nx'),MAT_ROOF,MAT_CEIL,f('pz'),f('nz')];}return matCache[k];}
function roofStuff(x1,x2,z1,z2,top){
 boxR(x1,x2,z1,z1+0.15,top,0.9,MAT_PARA,{cast:false});boxR(x1,x2,z2-0.15,z2,top,0.9,MAT_PARA,{cast:false});
 const r=rnd();let lift=0;
 if(r<0.6&&x2-x1>3.5){const m=pick(ROOFADD);const ax1=x1+0.3,ax2=x2-0.3,az1=z1+R(0.3,2),az2=z2-R(0.3,2);boxR(ax1,ax2,az1,az2,top,2.4,m,{block:1});lift=2.4;
  if(rnd()<0.7){prismRoof(ax1-0.3,ax2+0.3,az1-0.3,az2+0.3,top+2.4,R(0.8,1.4),(ax2-ax1)>(az2-az1),m);lift=-1;}}
 if(lift>=0&&rnd()<0.6){const n=RI(1,2);for(let i=0;i<n;i++){const tx=x1+R(1,Math.max(1.1,x2-x1-1)),tz=z1+R(1,Math.max(1.1,z2-z1-1));boxR(tx-0.7,tx+0.7,tz-0.7,tz+0.7,top+lift,0.5,M('#8a8a86'),{cast:false});cyl(tx,top+lift+0.5,tz,0.6,0.6,1.3,MAT_TANK,10);}}
}
const SC_COLS=['#e8e8e8','#b52f2f','#2c3e50','#7f8c8d','#d6b33a','#1f8a7a','#c66a2a','#e48aa8','#222'];
// V53: street displays use real GLB visuals only; no cuboid scooter/car props.
const V53_DECOR_SCOOTERS=[],V53_DECOR_BIKES=[];
function decorBike(x,z,h,scale=1){
 const g=new THREE.Group();g.position.set(x,groundY(x,z),z);g.rotation.y=h;g.scale.setScalar(scale);g.visible=false;
 scene.add(g);
 V53_DECOR_BIKES.push({g,pos:new THREE.Vector3(x,groundY(x,z),z),h,type:'bike',
  speed:0,ai:false,parked:true,_v52Fallback:[],_v52Variant:Math.random()<.5?0:1,seat:[0,.68,-.22]});
}
function decorScooter(x,z,h){
 const g=new THREE.Group();g.position.set(x,groundY(x,z),z);g.rotation.y=h;g.visible=false;
 scene.add(g);
 V53_DECOR_SCOOTERS.push({g,pos:new THREE.Vector3(x,groundY(x,z),z),h,type:'scooter',
  speed:0,ai:false,parked:true,_v52Fallback:[],seat:[0,.82,-.22]});
}
function decorCar(x,z,h){
 const g=new THREE.Group(),color=pick(['#f0f0ee','#c4c7cb','#1f2328','#7b8188','#8b1e24','#1f3b63','#b9a58a']);
 g.position.set(x,groundY(x,z),z);g.rotation.y=h;scene.add(g);
 regCar(g,color);
 const side=Math.abs(Math.sin(h))>.5;
 addCol(x-(side?2.15:.9),z-(side?.9:2.15),x+(side?2.15:.9),z+(side?.9:2.15));
}
let signIdx=0;
function streetPlate(x,z,text,col='#1f6b4a',ry=0){cyl(x,0,z,0.05,0.05,3.2,M('#8d9296'),6);const mat=signMat(text,col,'#fff',false,0.5);
 const a=vplane(x,3.0,z,1.5,0.32,mat,ry);a.position.x+=Math.sin(ry)*0.02;a.position.z+=Math.cos(ry)*0.02;vplane(x,3.0,z,1.5,0.32,mat,ry+Math.PI);}
function wallLamp(x,z,fx,fz){boxR(x-0.12+fx*0.2,x+0.12+fx*0.2,z-0.12+fz*0.2,z+0.12+fz*0.2,3.3,0.18,LAMP_WARM,{cast:false});addLight(x+fx*0.6,3.2,z+fz*0.6,pick(['#ffcf8a','#ffd9a0','#e9f0ff']),4.5,'wall');}
function building(x1,x2,z1,z2,faces,opt={}){
 const floors=opt.floors||pick([3,4,4,4,5,5,5,5,6]);const gH=3.4,H=(floors-1)*3.2;const seed=rnd()*100;
 const fac=opt.fac||pick(APT_FAC);const kind=opt.kind||pick(GROUND_KINDS);const gm=groundMat(kind);
 boxR(x1,x2,z1,z2,0,gH,matsFor(gm,MAT_SIDE,faces),{tu:5,tv:3.4,block:1,col:1,seed});
 boxR(x1,x2,z1,z2,gH,H,matsFor(fac,MAT_SIDE,faces),{tu:6,tv:3.2,block:1,seed,map:'#9b8f80'});
 const top=gH+H;if(opt.lite)return {top,kind};roofStuff(x1,x2,z1,z2,top);
 const fs=[];if(faces.includes('pz'))fs.push([z2,0,1]);if(faces.includes('nz'))fs.push([z1,0,-1]);if(faces.includes('px'))fs.push([x2,1,0]);
 for(const[c,fx,fz]of fs){const along=fx?[z1,z2]:[x1,x2];const L=along[1]-along[0];
  for(let fl=0;fl<floors-1;fl++){const y=gH+fl*3.2;
   if(rnd()<0.45){const a=along[0]+R(0.3,Math.max(0.4,L-1.1));if(fx)boxR(c,c+0.42,a,a+0.8,y+R(0.25,0.5),0.55,MAT_AC,{});else boxR(a,a+0.8,fz>0?c:c-0.42,fz>0?c+0.42:c,y+R(0.25,0.5),0.55,MAT_AC,{});}
   if(rnd()<0.3){const a=along[0]+R(0.2,Math.max(0.3,L-2.2));if(fx)boxR(c,c+0.5,a,a+2,y+0.8,1.55,MAT_CAGE,{cast:false});else boxR(a,a+2,fz>0?c:c-0.5,fz>0?c+0.5:c,y+0.8,1.55,MAT_CAGE,{cast:false});}}
  if(!fx&&rnd()<0.5){const a=x1+R(0.3,Math.max(0.4,x2-x1-0.8));boxR(a,a+0.45,fz>0?c+0.1:c-0.55,fz>0?c+0.55:c-0.1,0,0.45,MAT_POT,{cast:false});cyl(a+0.22,0.45,fz>0?c+0.33:c-0.33,0.35,0.2,0.6,MAT_PLANT,6);}}
 return {top,kind};}
function row(z1,z2,faceZ,xStart=-9,xEnd=XOLD,cornerShops=0.4,firstOpt=null){
 let x=xStart,first=true;
 while(x-xEnd>3){
  const inLane=LANES.find(l=>x>l[0]+0.01&&x<=l[1]+0.01);if(inLane){x=inLane[0];continue;}
  let w=R(4.6,6.6);const ln=LANES.find(l=>x-w<l[1]&&x>l[1]);if(ln){w=x-ln[1];if(w<3){x=ln[0];continue;}}
  if(x-w-xEnd<3)w=x-xEnd;
  const x1=x-w,x2=x;let faces=faceZ;if(first)faces+='px';if(LANES.some(l=>Math.abs(x1-l[1])<0.01))faces+='nx';if(LANES.some(l=>Math.abs(x2-l[0])<0.01))faces+='px';
  let kind;if(first&&firstOpt)kind=firstOpt.kind;else if(first)kind=rnd()<cornerShops?pick(['shop','eatery','shop','motor']):pick(GROUND_KINDS);else kind=rnd()<0.05?pick(['shop','eatery']):undefined;
  const old=z1>-174&&z2<-40&&x2>-40;building(x1,x2,z1,z2,faces,old?{kind,floors:pick([4,5,5]),fac:pick([APT_FAC[3],APT_FAC[8],APT_FAC[1],APT_FAC[13]])}:{kind});
  if(first&&(kind==='shop'||kind==='eatery'||kind==='motor')){const[bg,fg]=pick(SIGN_COLS);const t=(firstOpt&&firstOpt.sign)||SIGN_TEXTS[signIdx++%SIGN_TEXTS.length];const zc=(z1+z2)/2,sw=Math.min(z2-z1-0.6,6);
   vplane(x2+0.03,3.95,zc,sw,0.9,signMat(t,bg,fg,false),Math.PI/2);addLight(x2+1.2,3.9,zc,bg==='#ffffff'?'#fff2dd':bg,4,'sign');
   addBox(x2+0.8,3.0,zc,1.6,0.08,sw,M(pick(['#2e6f9e','#b0453a','#3f7d53','#d29a2c'])),{rz:-0.25});addLight(x2+1,3.0,zc,'#ffd59a',3.5,'shop');}
  else if(first&&rnd()<0.25){const[bg,fg]=pick(SIGN_COLS);const m=signMat(pick(['補習班','牙醫','中醫','診所','汽機車','美語','當舖']),bg,fg,true);vplane(x2+0.55,6.5,z1+0.7,0.9,3.4,m,0);vplane(x2+0.55,6.5,z1+0.68,0.9,3.4,m,Math.PI);}
  first=false;x-=w;}}
function leftBlocks(){
 const bands=[[-186,-173],[BI_Z-7,BI_Z+7],[FU_Z-6.5,FU_Z+6.5],[FH_Z-6.5,FH_Z+6.5]];for(const l of LANEZ)bands.push([l.z-2.5,l.z+2.5]);bands.push([ZQ-13,ZQ+13]);bands.push([ZMAX,ZMAX+10]);bands.sort((a,b)=>a[0]-b[0]);
 for(let i=0;i<bands.length-1;i++){const za=bands[i][1],zb=bands[i+1][0];const D=zb-za;if(D<6)continue;
  LANES=za>55&&za<ZQ?[[WH_X-4,WH_X+4]]:[];const xE=(Math.abs(za-67.5)<0.1)?WH_X+4:XOLD;
  const n=clamp(Math.round(D/17),1,3),gap=0.8,dep=(D-gap*(n-1))/n;
  for(let k=0;k<n;k++){const z1=za+k*(dep+gap),z2=z1+dep;const f=n===1?'nzpz':k===0?'nz':k===n-1?'pz':'nzpz';
   if(Math.abs(za-6.5)<0.1&&k===0){row(9.5,z2,f,-30,xE,0.35,null);continue;}/*V63：93巷 x<-30 加寬到 8m*/
   const cust=(Math.abs(za-(FH_Z+6.5))<0.1&&k<2)||Math.abs(za-6.5)<0.1||Math.abs(za-67.5)<0.1||Math.abs(za-94.5)<0.1||Math.abs(za-113)<0.1||Math.abs(za-136.5)<0.1||(Math.abs(za-(BI_Z+7))<0.1&&k<2)||((Math.abs(za-(FU_Z+6.5))<0.1||Math.abs(za+173)<0.1)&&(k===0||Math.abs(za+173)<0.1));row(z1,z2,f,cust?-30:-9,xE,0.35,null);}}}
leftBlocks();
LANES=[];row(-222,-187,'pz',-54,XOLD,0.2);
const NS_LANES=[[WH_X-4,WH_X+4]];
for(const l of LANEZ)ALLEYS.push({z:l.z,name:l.name||'巷弄'});
ALLEYS.forEach(a=>{if(a.name!=='巷弄')streetPlate(-5.5,a.z+2.9,a.name,'#1f4f8a',Math.PI/2);const XL=a.z===4?-30:a.z===92?WH_X-4:XOLD;/*V63：93巷西段另外做、228巷到公園為止*/
 for(let x=-14;x>XL+4;x-=R(13,19)){if(NS_LANES.some(l=>x>l[0]-1&&x<l[1]+1))continue;const side=rnd()<0.5?1:-1;wallLamp(x,a.z+side*2.5,0,-side);}
 for(let x=-11;x>XL+3;){if(NS_LANES.some(l=>x>l[0]-1.5&&x<l[1]+1.5)){x-=2;continue;}
  if(rnd()<0.45){const n=RI(2,6);const side=rnd()<0.5?1:-1;for(let k=0;k<n&&x>XL+3;k++){decorScooter(x,a.z+side*1.5,side>0?0:Math.PI);x-=0.85;}}
  x-=R(1.5,6);}});
for(const c of[BI_Z,FU_Z,FH_Z]){for(let x=-12;x>XOLD+3;){if(NS_LANES.some(l=>x>l[0]-1.5&&x<l[1]+1.5)){x-=2;continue;}if(rnd()<0.3){const n=RI(2,5);for(let k=0;k<n;k++){decorScooter(x,c+(c===BI_Z?5.5:5),0);x-=0.85;}}x-=R(2,8);}}


// =====================================================================
//  右側：重劃區大樓（仁義街—進安街—集賢路）
// =====================================================================
const TREE_SPOTS=[];const COL1=[];
function tower(x1,x2,z1,z2,floors,v,shopsFace,cuts){const V=TOWER_V[v];const seed=rnd()*100;
 if(!cuts)boxR(x1,x2,z1,z2,0,7,V.pod,{tu:8,tv:7,block:1,col:1,map:'#7f8a93',seed});
 else{/*V64：一樓挖出店面*/boxR(x1,x2,z1,z2,3.6,3.4,V.pod,{tu:8,tv:7,block:1,map:'#7f8a93',seed});const U=(i,j)=>[...new Set([i,j,...cuts.flatMap(c=>[c[i===x1?0:2],c[i===x1?1:3]])])].filter(v=>v>=i&&v<=j).sort((p,q)=>p-q);const xs=U(x1,x2),zs=U(z1,z2);
  for(let i=0;i<xs.length-1;i++)for(let j=0;j<zs.length-1;j++){const cx=(xs[i]+xs[i+1])/2,cz=(zs[j]+zs[j+1])/2;if(cuts.some(c=>cx>c[0]&&cx<c[1]&&cz>c[2]&&cz<c[3]))continue;boxR(xs[i],xs[i+1],zs[j],zs[j+1],0,3.6,V.pod,{tu:8,tv:7,block:1,col:1,seed});}}
 const H=floors*3.3;boxR(x1+2,x2-2,z1+2,z2-2,7,H,V.mats,{tu:8,tv:3.3,block:1,seed});
 const top=7+H;boxR(x1+5,x2-5,z1+5,z2-5,top,3.5,M(shade(V.frame,-15)),{});
 if(rnd()<0.3){const g=new THREE.Mesh(new THREE.SphereGeometry(2.6,16,10,0,Math.PI*2,0,Math.PI/2),M('#c9a24a'));g.position.set((x1+x2)/2,top+3.5,(z1+z2)/2);g.castShadow=true;S.add(g);cyl((x1+x2)/2,top+6,(z1+z2)/2,0.05,0.12,2.4,M('#c9a24a'),6);}
 if(shopsFace&&rnd()<0.6){const z=(z1+z2)/2+R(-6,6);const[bg,fg]=pick([['#ffffff','#1f5fa8'],['#f2c230','#1f3a6b'],['#1f5fa8','#fff']]);
  vplane(x1-0.02,4.4,z,6.5,0.8,signMat(pick(['小學美語','文心補習班','兒童才藝','安親班','藥局','咖啡','房屋仲介','眼科診所','牙醫']),bg,fg,false),-Math.PI/2);addLight(x1-1.2,4.2,z,'#fff4dd',4,'sign');}}
function towerRun(x1,x2,za,zb,shops,list){let z=za+2;while(zb-z>16){const L=Math.min(R(24,34),zb-z-2);const xx2=Math.min(x2,jxW(z)-6.8);if(xx2-x1>16){tower(x1,xx2,z,z+L,RI(14,24),RI(0,3),shops);if(list)list.push([z,z+L]);TREE_SPOTS.push([(x1+xx2)/2,z+L+4.5,'big']);}z+=L+R(8,12);}}
for(const[a,b]of[[BI_Z+7,TH_Z-7],[TH_Z+7,ZQ-15],[ZQ+15,ZMAX]]){if(a===BI_Z+7)towerRun(16,41,-30,40,true,COL1);else if(a===TH_Z+7){tower(16,41,TH_Z+9,TH_Z+36,18,1,false,[[16,28,189,201]]);towerRun(16,41,TH_Z+36,b,true,COL1);}else{towerRun(16,41,a,b,true,COL1);towerRun(48,82,a,b,true);}/*V64：進安街西側改成照 Google 地圖的大樓（見 V64 進安街）*/if(a!==BI_Z+7)towerRun(JA_X+9,JA_X+38,a,b,false);/*V74：BI~TH 東側照街景，見 V74*/towerRun(JA_X+44,JA_X+84,a,b,false);
 for(let t=a+3;t<b-2;t+=8.5){boxR(5.4,7.8,t-2.6,t+2.6,0.15,0.4,[CURB,CURB,grassMat(),CURB,CURB,CURB],{cast:false,col:1});TREE_SPOTS.push([6.6,t,'street']);}
 for(let t=a+4;t<b-2;t+=12){TREE_SPOTS.push([JA_X-6,t,'street']);TREE_SPOTS.push([JA_X+6,t,'street']);}}
towerRun(102,126,-172,-136,false);
// ===== V58：仁義街 222 號大社區（照 Google 街景影片：美廉社、71巷、JSP 對面）—— 後退的米色高樓＋前廣場、樹、綠籬花台、路燈、地下停車場車道 =====
(window.__LATE=window.__LATE||[]).push(()=>{const Z1=42,Z2=172,XP=15,XT=27,XB=44;
 const FAC=(()=>{const[m,e]=tex2(256,256,(g,e,W,H)=>{g.fillStyle='#d8ccb6';g.fillRect(0,0,W,H);speckle(g,W,H,500,['#bfb39c','#e8decb'],1.5,.05,.2);
   for(let f=0;f<2;f++){const y=f*128;for(let b=0;b<2;b++){const x=b*128;
    g.fillStyle='#b9ad96';g.fillRect(x,y,10,128);
    g.fillStyle='#3d4852';g.fillRect(x+24,y+22,84,72);g.fillStyle='rgba(170,200,215,.35)';g.fillRect(x+26,y+24,40,68);if(rnd()<0.45){e.fillStyle=pick(['#ffd9a0','#fff1d0']);e.fillRect(x+26,y+24,80,68);}
    g.fillStyle='#e9e4da';g.fillRect(x+16,y+96,100,12);g.fillStyle='#c8c2b6';g.fillRect(x+16,y+108,100,4);
    g.strokeStyle='#f4f2ee';g.lineWidth=2;g.beginPath();g.moveTo(x+18,y+78);g.lineTo(x+114,y+78);g.stroke();for(let i=x+20;i<x+114;i+=7){g.beginPath();g.moveTo(i,y+78);g.lineTo(i,y+96);g.stroke();}
    if(rnd()<0.5){g.fillStyle='#e8e8e4';g.fillRect(x+92,y+82,18,12);}}}
   stains(g,W,H,6,.05);},true);return nightEmi(TM(m,{emissiveMap:e}),0.4);})();
 const BASE=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#c9c2b4';g.fillRect(0,0,W,H);g.strokeStyle='rgba(90,85,75,.35)';g.lineWidth=2;for(let y=0;y<H;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}for(let x=0;x<W;x+=64){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}speckle(g,W,H,300,['#a9a294','#ddd6c8'],1.2,.1,.3);}));
 const ROOFM=M('#8f8a80'),GLASS=new THREE.MeshLambertMaterial({color:'#2e3a42',emissive:0x141a1e}),COLM=M('#ebe6dc');
 // 高樓（四棟，中間是花園）
 const TW=[[46,74,15],[82,110,14],[118,140,16],[148,170,13]];
 for(const[za,zb,fl]of TW){boxR(XT,XB,za,zb,0,4.4,[BASE,BASE,M('#9a958b'),MAT_CEIL,BASE,BASE],{tu:4,tv:4.4,col:1,block:1,map:'#b9b2a4'});
  const H=fl*3.2;boxR(XT+0.6,XB-0.4,za+0.5,zb-0.5,4.4,H,[FAC,FAC,ROOFM,MAT_CEIL,FAC,FAC],{tu:8,tv:6.4,block:1});
  for(let y=4.4+3.2;y<4.4+H;y+=6.4)boxR(XT+0.2,XT+0.6,za+1,zb-1,y-0.12,0.24,COLM,{cast:false});
  boxR(XT+3,XB-3,za+3,zb-3,4.4+H,3.2,M('#c9c0ad'),{});boxR(XT+0.4,XB-0.2,za+0.3,zb-0.3,4.4+H,0.6,M('#b8ae98'),{cast:false});
  // 大廳：玻璃門＋白柱＋門牌
  const zc=(za+zb)/2;vplane(XT-0.02,1.7,zc,4.6,3.1,GLASS,-Math.PI/2);for(const dz of[-2.6,2.6])boxR(XT-0.5,XT,zc+dz-0.3,zc+dz+0.3,0.15,4.2,COLM,{col:1});boxR(XT-1.6,XT,zc-3.2,zc+3.2,4.0,0.35,COLM,{cast:true});
  addLight(XT-1,3.6,zc,'#fff1d8',6,'shop');
  for(let z=za+1.5;z<zb-1;z+=4)if(Math.abs(z-zc)>3.6)vplane(XT-0.02,2.2,z,2.6,2.2,GLASS,-Math.PI/2);}
 {const m=signMat('仁義大第','#2b2b2b','#e8c66a',true,0.3);vplane(XT-1.62,4.18,60,2.4,0.3,m,-Math.PI/2);}
 // 前廣場：淺灰石磚＋深色斜線
 const PZ=tex(256,256,(g,W,H)=>{g.fillStyle='#bdb9b1';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){g.fillStyle=pick(['#c3bfb7','#b7b3ab','#c8c4bc']);g.fillRect(x+1,y+1,30,30);}
  g.strokeStyle='#6b6760';g.lineWidth=4;for(let i=-W;i<W*2;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke();g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.stroke();}speckle(g,W,H,600,['#8e8a83','#d6d2ca'],1,.2,.4);});
 PZ.repeat.set((XT-XP)/8,(Z2-Z1)/8);sidewalk(XP,Z1,XT,Z2,'conc');flat((XP+XT)/2,(Z1+Z2)/2,XT-XP,Z2-Z1,PAINT('#fff',{map:PZ}),0.158);
 // 人行道邊的矮石牆（黃黑斜紋邊）＋開口
 const YB=new THREE.MeshLambertMaterial({map:tex(128,16,(g,W,H)=>{for(let x=-H;x<W;x+=16){g.fillStyle=(Math.floor(x/16)%2)?'#111':'#f2c12e';g.beginPath();g.moveTo(x,H);g.lineTo(x+8,0);g.lineTo(x+16,0);g.lineTo(x+8,H);g.fill();}})});
 const DRIVE=[121,127];
 const GAPS=[[57,61],[76.5,79.5],[93,97],DRIVE,[141,145],[158,162]];
 let z=Z1;for(const[a,b]of[...GAPS,[Z2,Z2]]){if(a-z>0.4){boxR(XP,XP+0.4,z,a,0.15,0.35,[YB,YB,M('#a9a49a'),M('#888'),YB,YB],{col:1,cast:false});}z=b;}
 // 綠籬花台（石框＋修剪綠籬）、紅磚花台、樹
 const HEDGE=new THREE.MeshLambertMaterial({color:'#3f7a35'}),HEDGE2=new THREE.MeshLambertMaterial({color:'#4d8a3a'}),FR=M('#b9b3a6'),BRK=M('#b5563e');
 z=Z1+1;for(const[a,b]of[...GAPS,[Z2-1,Z2]]){for(let s=z;s<a-1.2;s+=6.5){const e=Math.min(s+5.2,a-1);if(e-s<1.5)continue;
   boxR(16.6,19.2,s,e,0.15,0.5,FR,{col:1,cast:false});boxR(16.75,19.05,s+0.15,e-0.15,0.65,0.45,(s|0)%2?HEDGE:HEDGE2,{cast:true});
   const tz=(s+e)/2;tree(22.3,tz,1.25,'big');boxR(21.3,23.3,tz-1,tz+1,0.15,0.45,BRK,{col:1,cast:false});boxR(21.4,23.2,tz-0.9,tz+0.9,0.6,0.08,M('#4a3a2c'),{cast:false});
   for(let k=0;k<3;k++){const b2=new THREE.Mesh(G_BLOB,pick(LEAFS));b2.scale.set(0.35,0.3,0.35);b2.position.set(21.6+k*0.8,0.85,tz+R(-0.6,0.6));S.add(b2);}}
  z=b+1;}
 // 社區路燈（黑色柱＋燈籠）
 for(let lz=Z1+8;lz<Z2;lz+=14){if(GAPS.some(([a,b])=>lz>a-1&&lz<b+1))continue;cyl(20.2,0.16,lz,0.06,0.08,3.6,M('#232527'),8);boxR(20.0,20.4,lz-0.2,lz+0.2,3.76,0.45,LAMP_WARM,{cast:false});boxR(19.95,20.45,lz-0.25,lz+0.25,4.2,0.08,M('#232527'),{cast:false});addLight(20.2,3.9,lz,'#ffd9a0',5,'lamp');addCol(20.1,lz-0.1,20.3,lz+0.1);}
 // 地下停車場車道：柏油坡道＋柵欄＋入口標示
 flat(21,(DRIVE[0]+DRIVE[1])/2,12,DRIVE[1]-DRIVE[0],PAINT('#4a4a4c'),0.165);
 {const za=118,zb=140;vplane(XT-0.03,1.6,(DRIVE[0]+DRIVE[1])/2,5.6,2.9,new THREE.MeshLambertMaterial({color:'#121314'}),-Math.PI/2);
  const sg=new THREE.MeshLambertMaterial({map:tex(512,64,(g,W,H)=>{g.fillStyle='#1d1d1d';g.fillRect(0,0,W,H);SH_TXT(g,'出口',90,32,26,'#e8b62e');g.fillStyle='#d6281e';g.beginPath();g.arc(220,32,20,0,7);g.fill();SH_TXT(g,'限高2.1M',300,32,24,'#fff');SH_TXT(g,'入口',430,32,26,'#e8392e');},false),emissive:0x222222});
  vplane(XT-0.04,3.4,(DRIVE[0]+DRIVE[1])/2,5.8,0.6,sg,-Math.PI/2);
  for(const[pz,dir]of[[DRIVE[0]+0.3,1],[DRIVE[1]-0.3,-1]]){boxR(23.6,23.9,pz-0.15,pz+0.15,0.15,1.0,M('#e0a42a'),{col:1});const arm=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.08,2.6),new THREE.MeshLambertMaterial({map:tex(64,8,(g,W,H)=>{for(let x=0;x<W;x+=16){g.fillStyle=(x/16)%2?'#d6281e':'#fff';g.fillRect(x,0,16,H);}},false)}));arm.position.set(23.75,1.0,pz+dir*1.35);S.add(arm);}
  cyl(17.2,0.15,DRIVE[1]+0.6,0.05,0.05,1.2,M('#8a8f94'),6);boxR(17.0,17.4,DRIVE[1]+0.4,DRIVE[1]+0.8,1.2,0.5,M('#3a3f44'),{cast:false});}
 // 三角錐、自行車架
 for(const cz of[DRIVE[0]-0.5,DRIVE[1]+0.5]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(15.8,0.5,cz);S.add(c);}
});
for(let i=TREE_SPOTS.length-1;i>=0;i--){const t=TREE_SPOTS[i];if(t[2]==='street'&&t[0]===6.6&&t[1]>-121&&t[1]<-98)TREE_SPOTS.splice(i,1);}
{const hit=COL1.find(r=>-36>r[0]+1&&-36<r[1]-1);if(hit){vplane(15.97,4.4,-36,6,0.8,signMat('便利商店','#ffffff','#1f8a5a',false),-Math.PI/2);addLight(14.8,4.2,-36,'#f2fff6',4,'sign');}}
for(let z=ZMIN+4;z<JX_END;){const L=R(24,34);const x1=jxC(z+L)+JX_HW/JXD.z+7;tower(x1,x1+30,z,z+L,RI(16,28),RI(0,3),false);z+=L+R(8,14);}
for(let z=ZMIN+6;z<JX_END;z+=24){const p=LJ(0,z);if(Math.abs(z-FR_Z)<10||Math.abs(z-BI_Z)<10||(z>-408&&z<-250))continue;TREE_SPOTS.push([p[0],p[1],'street']);}
for(let z=ZMIN+10;z<JX_END;z+=14){if(Math.abs(z-FR_Z)<8||Math.abs(z-BI_Z)<8)continue;const p=LJ(-(JX_HW+2.2),z);TREE_SPOTS.push([p[0],p[1],'street']);}

// --- 樹
/*V80：樹比較真實：樹冠表面有葉子紋理、形狀凹凸不平；樹幹有樹皮紋理*/
const LEAF_TEX=(()=>{const t=tex(256,256,(g,W,H)=>{g.fillStyle='#2e4a22';g.fillRect(0,0,W,H);for(let i=0;i<2600;i++){const x=Math.random()*W,y=Math.random()*H,r=2+Math.random()*5;const l=40+Math.random()*55;g.fillStyle=`hsl(${85+Math.random()*30},${38+Math.random()*25}%,${l*0.6}%)`;g.beginPath();g.ellipse(x,y,r,r*0.55,Math.random()*3.14,0,6.29);g.fill();}
 for(let i=0;i<500;i++){g.fillStyle='rgba(255,255,220,'+(0.08+Math.random()*0.12)+')';g.beginPath();g.ellipse(Math.random()*W,Math.random()*H*0.6,2+Math.random()*3,1.2,Math.random()*3,0,6.29);g.fill();}},true);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,2);return t;})();
const BARK_TEX=(()=>{const t=tex(64,128,(g,W,H)=>{g.fillStyle='#5e4a38';g.fillRect(0,0,W,H);for(let i=0;i<60;i++){g.strokeStyle=`rgba(${30+Math.random()*30},${22+Math.random()*20},${15+Math.random()*12},.7)`;g.lineWidth=1+Math.random()*2;const x=Math.random()*W;g.beginPath();g.moveTo(x,0);g.bezierCurveTo(x+Math.random()*6-3,H*0.3,x+Math.random()*6-3,H*0.6,x+Math.random()*4-2,H);g.stroke();}for(let i=0;i<40;i++){g.fillStyle='rgba(150,140,120,.25)';g.fillRect(Math.random()*W,Math.random()*H,3+Math.random()*6,2);}},true);t.wrapS=t.wrapT=THREE.RepeatWrapping;return t;})();
const LEAF=['#ffffff','#e8f2d8','#d8e8c8','#f2f8e4'].map(c=>new THREE.MeshLambertMaterial({color:c,map:LEAF_TEX}));const TRUNK=new THREE.MeshLambertMaterial({color:'#d8ccc0',map:BARK_TEX});
const G_LEAF=(()=>{const g=new THREE.IcosahedronGeometry(1,1);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const k=0.82+0.3*Math.abs(Math.sin(x*4.1+y*2.3)*Math.cos(z*3.7-y*1.9));p.setXYZ(i,x*k,y*k*(y<0?0.7:1),z*k);}g.computeVertexNormals();return g;})();
function tree(x,z,s=1,kind){const y0=groundY(x,z);const h=(kind==='street'?4.2:3)*s;cyl(x,y0,z,0.12*s,0.18*s,h,TRUNK,6);
 const n=kind==='street'?4:3;for(let i=0;i<n;i++){const m=new THREE.Mesh(G_LEAF,pick(LEAF));const r=(kind==='street'?1.25:1.6)*s*R(.8,1.15);m.scale.set(r,r*R(.8,1.1),r);m.position.set(x+R(-.8,.8)*s,y0+h+R(-.6,1.4)*s,z+R(-.8,.8)*s);m.castShadow=true;S.add(m);}}

// 高大的樹（照片比例）：校園四周高 9–15 公尺的闊葉樹、細長的高樹、肯氏南洋杉、椰子樹、圓錐形灌木
const TRUNK2=new THREE.MeshLambertMaterial({color:'#e0d2c4',map:BARK_TEX}),TRUNK3=new THREE.MeshLambertMaterial({color:'#f2ead8',map:BARK_TEX}),LEAFS=['#ffffff','#eaf4dc','#dcecc8','#f4f8e8','#d4e4c0','#fafff0'].map(c=>new THREE.MeshLambertMaterial({color:c,map:LEAF_TEX}));
const G_BLOB=G_LEAF;
function blob(x,y,z,r,sy=0.8,mat){const m=new THREE.Mesh(G_BLOB,mat||pick(LEAFS));m.scale.set(r*R(0.9,1.15),r*sy,r*R(0.9,1.15));m.rotation.y=R(0,6);m.position.set(x,y,z);m.castShadow=true;S.add(m);}
function limb(x1,y1,z1,x2,y2,z2,r1,r2,mat){const L=Math.hypot(x2-x1,y2-y1,z2-z1);const m=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,L,6),mat||TRUNK2);m.position.set((x1+x2)/2,(y1+y2)/2,(z1+z2)/2);
 m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(x2-x1,y2-y1,z2-z1).normalize());m.castShadow=true;S.add(m);}
function tallTree(x,z,h,kind){const y0=groundY(x,z);
 if(kind==='pine'){limb(x,y0,z,x,y0+h,z,0.32,0.08,TRUNK2);const tiers=Math.floor((h-2.2)/0.85);for(let t=0;t<tiers;t++){const y=y0+2.2+t*0.85,k=1-t/tiers,L=0.6+3.0*k;const a0=R(0,6);
   for(let i=0;i<6;i++){const a=a0+i*Math.PI/3;const ex=x+Math.cos(a)*L,ez=z+Math.sin(a)*L;limb(x,y,z,ex,y-0.25*k,ez,0.05,0.03,TRUNK2);
    const m=new THREE.Mesh(G_BLOB,LEAFS[4]);m.scale.set(L*0.55,0.22,0.38);m.rotation.y=-a;m.position.set((x+ex)/2+Math.cos(a)*0.2,y-0.1*k,(z+ez)/2+Math.sin(a)*0.2);m.castShadow=true;S.add(m);}}
  blob(x,y0+h+0.2,z,0.35,1.6,LEAFS[4]);return;}
 if(kind==='palm'){let px=x,pz=z,py=y0;const bx=R(-0.5,0.5),bz=R(-0.5,0.5);const n=8;for(let i=0;i<n;i++){const t=(i+1)/n;const nx=x+bx*t*t,nz=z+bz*t*t,ny=y0+h*t;limb(px,py,pz,nx,ny,nz,0.24-0.06*t,0.22-0.06*t,TRUNK3);px=nx;py=ny;pz=nz;}
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2+R(-0.1,0.1),d=R(0.25,0.75);const g=new THREE.Group();g.position.set(px,py,pz);g.rotation.y=-a;const f=new THREE.Mesh(new THREE.BoxGeometry(2.8,0.03,0.55),pick([LEAFS[0],LEAFS[3],LEAFS[5]]));f.position.x=1.35;f.rotation.x=0.25;const p=new THREE.Group();p.rotation.z=-d;p.add(f);g.add(p);f.castShadow=true;S.add(g);}
  blob(px,py,pz,0.35,1,TRUNK3);return;}
 if(kind==='shrub'){blob(x,y0+h*0.45,z,h*0.42,1.25,LEAFS[4]);blob(x+R(-0.3,0.3),y0+h*0.8,z+R(-0.3,0.3),h*0.26,1.3,LEAFS[2]);return;}
 const slender=kind==='slender';const tH=h*(slender?0.68:0.5),lean=[R(-0.6,0.6),R(-0.6,0.6)];const tx=x+lean[0],tz=z+lean[1];
 limb(x,y0,z,tx,y0+tH,tz,slender?0.2:0.34,slender?0.13:0.22);
 const nb=slender?3:R(3,5)|0;const tops=[];for(let i=0;i<nb;i++){const a=i/nb*Math.PI*2+R(-0.4,0.4),L=slender?R(0.6,1.3):R(1.4,2.8);const ex=tx+Math.cos(a)*L,ez=tz+Math.sin(a)*L,ey=y0+tH+R(1.2,2.4)*(slender?1.1:1);
  limb(tx,y0+tH-0.3,tz,ex,ey,ez,slender?0.1:0.16,0.07);tops.push([ex,ey,ez]);}
 limb(tx,y0+tH-0.2,tz,tx+R(-0.3,0.3),y0+h-1.4,tz+R(-0.3,0.3),slender?0.11:0.15,0.06);tops.push([tx,y0+h-1.2,tz]);
 const rr=slender?[0.9,1.5]:[1.5,2.3];for(const[ex,ey,ez]of tops){blob(ex,ey+0.5,ez,R(rr[0],rr[1]),0.72);blob(ex+R(-1,1),ey+R(0.4,1.3),ez+R(-1,1),R(rr[0],rr[1])*0.85,0.7);if(!slender)blob(ex+R(-1.2,1.2),ey-R(0.1,0.6),ez+R(-1.2,1.2),R(1.0,1.6),0.65);}}
// --- 電線桿（附路燈）、路燈、電線
const wirePts=[];
function pole(x,z){cyl(x,0.15,z,0.13,0.19,9,M('#a29f98'),8);boxR(x-0.9,x+0.9,z-0.06,z+0.06,8.2,0.12,M('#666'),{cast:false});cyl(x+0.3,7.2,z,0.25,0.25,0.7,M('#7d8a92'),8);
 boxR(x,x+1.4,z-0.05,z+0.05,6.3,0.08,M('#666'),{cast:false});boxR(x+1.1,x+1.6,z-0.15,z+0.15,6.15,0.15,LAMP_LED,{cast:false});addLight(x+1.4,6.1,z,'#e8f0ff',7,'lamp');}
for(const[a,b]of MAIN_L){let prev=null;for(let z=a+4;z<b-2;z+=30){pole(-5.3,z);if(prev!==null){for(const dx of[-0.8,0,0.8]){for(let i=0;i<8;i++){const t1=i/8,t2=(i+1)/8;const sag=t=>-1.0*4*t*(1-t);wirePts.push(-5.3+dx,8.25+sag(t1),prev+(z-prev)*t1,-5.3+dx,8.25+sag(t2),prev+(z-prev)*t2);}}}
 for(let k=0;k<2;k++)wirePts.push(-5.3,8.0,z,-9.2,6.4+R(0,2),z+R(-6,6));prev=z;}}
for(const a of ALLEYS){for(let x=-14;x>XOLD+40;x-=36){wirePts.push(x,7.5,a.z-2.4,x-36,7.5+R(-.5,.5),a.z+2.4);wirePts.push(x,7.0,a.z+2.4,x-20,7.2,a.z-2.4);}}
{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(wirePts,3));scene.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x18181a,transparent:true,opacity:.75})));}
function lamp(x,z,dir,mat=LAMP_WARM,col='#ffc98a',len=1.6,axis='x'){cyl(x,0.15,z,0.07,0.1,7.5,M('#5d6266'),8);
 if(axis==='x'){boxR(Math.min(x,x+dir*len),Math.max(x,x+dir*len),z-0.06,z+0.06,7.4,0.1,M('#5d6266'),{cast:false});boxR(Math.min(x+dir*(len-.3),x+dir*(len+.3)),Math.max(x+dir*(len-.3),x+dir*(len+.3)),z-0.2,z+0.2,7.25,0.18,mat,{cast:false});addLight(x+dir*len,7.2,z,col,8,'lamp');}
 else{boxR(x-0.06,x+0.06,Math.min(z,z+dir*len),Math.max(z,z+dir*len),7.4,0.1,M('#5d6266'),{cast:false});boxR(x-0.2,x+0.2,Math.min(z+dir*(len-.3),z+dir*(len+.3)),Math.max(z+dir*(len-.3),z+dir*(len+.3)),7.25,0.18,mat,{cast:false});addLight(x,7.2,z+dir*len,col,8,'lamp');}}
for(const[a,b]of MAIN_R)for(let z=a+12;z<b-3;z+=30)lamp(5.3,z,-1);
for(const c of[BI_Z,FU_Z,FH_Z])for(let x=-20;x>XOLD+5;x-=34)lamp(x,c-(c===BI_Z?4.4:3.9),1,LAMP_LED,'#e8f0ff',1.4,'z');
for(let x=-20;x>XOLD+5;x-=34)lamp(x,FR_Z+4.4,-1,LAMP_LED,'#e8f0ff',1.4,'z');
for(const c of[BI_Z,FR_Z,TH_Z])for(let x=24;x<(c===TH_Z?JA_X-10:jxW(c)-9);x+=30)lamp(x,c+4.4,-1,LAMP_LED,'#e8f0ff',1.4,'z');
for(let z=BI_Z+14;z<ZE-4;z+=32)lamp(JA_X-5.3,z,1,LAMP_LED,'#e8f0ff',1.4,'x');
{const LP=M('#5d6266');for(let z=ZMIN+10;z<JX_END;z+=32){if(Math.abs(z-FR_Z)<9||Math.abs(z-BI_Z)<9||(z>-408&&z<-250))continue;const p=LJ(0,z);cyl(p[0],0.25,p[1],0.09,0.12,9,LP,8);addBox(p[0],8.9,p[1],5.2,0.1,0.12,LP,{ry:JX_RY,cast:false});
 for(const d of[-1,1]){const q=LJ(d*2.6,z);addBox(q[0],8.75,q[1],0.8,0.18,0.44,LAMP_LED,{ry:JX_RY,cast:false});addLight(q[0],8.7,q[1],'#eef3ff',10,'lamp');}}}

// =====================================================================
//  集賢路：捷運環狀線北環段 高架工程（學校門口中央分隔島）
// =====================================================================
const MRT_Z1=-400,MRT_Z2=-258,MRT_HW=3.6;
function jbox(off,z,len,w,h,y0,mat,o={}){const p=LJ(off,z);const m=addBox(p[0],y0,p[1],w,h,len,mat,Object.assign({ry:JX_RY,cast:o.cast!==false},o.mo||{}));
 if(o.col){const s=Math.sin(JX_RY),c=Math.cos(JX_RY),hx=Math.abs(c*w/2)+Math.abs(s*len/2),hz=Math.abs(s*w/2)+Math.abs(c*len/2);addCol(p[0]-hx,p[1]-hz,p[0]+hx,p[1]+hz);}return m;}
{const FENCE=M('#f2f2ee'),FGRN=M('#2f8f5b'),CON=M('#a7a6a0'),CON2=M('#bdbcb5'),YEL=M('#f2b51e'),ORG=M('#ff7a1a'),RUST=M('#8a4b2e'),STEEL=M('#7d848a'),BLUE=M('#2f5e9e'),FLASH=new THREE.MeshBasicMaterial({color:0xffc21a});
 const RY_OUT=Math.atan2(JXN.x,JXN.z);
 // 施工圍籬（兩側）＋頂部綠帶＋警示燈
 for(const s of[-1,1])for(let z=MRT_Z1;z<MRT_Z2;z+=3){if(s<0&&z>-312&&z<-305)continue;jbox(s*MRT_HW,z+1.5,2.96,0.08,2.4,0,FENCE,{col:true,cast:false});jbox(s*(MRT_HW+0.05),z+1.5,2.96,0.04,0.28,2.0,FGRN,{cast:false});
  if(Math.round((z-MRT_Z1)/3)%3===0){const p=LJ(s*MRT_HW,z+1.5);boxR(p[0]-0.08,p[0]+0.08,p[1]-0.08,p[1]+0.08,2.4,0.16,FLASH,{cast:false});}}
 for(const z of[MRT_Z1,MRT_Z2]){const p=LJ(0,z);addBox(p[0],0,p[1],MRT_HW*2,2.4,0.08,FENCE,{ry:JX_RY,cast:false});}
 // 圍籬上的工程告示（面向學校與面向對向車道）
 const board=tex(1024,256,(g,W,H)=>{g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.fillStyle='#2f8f5b';g.fillRect(0,0,W,46);g.fillStyle='#fff';g.font=`900 32px ${FONT}`;g.fillText('新北市捷運環狀線北環段',24,34);
  g.fillStyle='#1f3b63';g.font=`900 64px ${FONT}`;g.fillText('高架橋工程 施工中',24,124);g.fillStyle='#c0392b';g.font=`800 38px ${FONT}`;g.fillText('施工期間造成不便 敬請見諒',24,184);
  g.fillStyle='#555';g.font=`600 26px ${FONT}`;g.fillText('工區：集賢路（五華國小前）  夜間施工時段 22:00–06:00',24,232);
  g.fillStyle='#f2b51e';g.beginPath();g.moveTo(W-150,70);g.lineTo(W-40,220);g.lineTo(W-260,220);g.closePath();g.fill();g.fillStyle='#222';g.font=`900 90px ${FONT}`;g.fillText('!',W-168,200);},false);
 const BM=new THREE.MeshLambertMaterial({map:board});
 for(const z of[-372,-330,-288]){for(const s of[-1,1]){const p=LJ(s*(MRT_HW+0.06),z);const m=vplane(p[0],1.25,p[1],5.6,1.4,BM,s<0?RY_OUT+Math.PI:RY_OUT);}}
 // 高架橋墩（完成、施工中、只有鋼筋）
 const PIERS=[[-388,'done'],[-358,'done'],[-328,'cap'],[-298,'rebar'],[-270,'base']];
 for(const[z,st]of PIERS){const p=LJ(0,z);const H=st==='base'?1.2:st==='rebar'?7:12.5;
  addBox(p[0],0,p[1],3.2,0.4,3.2,CON2,{ry:JX_RY});
  if(st!=='base')addBox(p[0],0.4,p[1],2.2,H-0.4,2.2,CON,{ry:JX_RY});
  if(st==='done'||st==='cap'){jbox(0,z,2.6,7.2,1.6,H,CON,{});jbox(0,z,2.2,6.2,0.4,H-0.4,CON2,{});}
  if(st==='cap'){for(const s of[-1,1])for(const d of[-1,1]){const q=LJ(s*3.2,z+d*1.4);cyl(q[0],0,q[1],0.06,0.06,H+2,YEL,4);}for(let y=2;y<H+2;y+=2)jbox(0,z,3.2,7.6,0.08,y,YEL,{cast:false});}
  if(st==='rebar'){for(let i=0;i<10;i++){const a=i/10*Math.PI*2;const q=[p[0]+Math.cos(a)*0.8,p[1]+Math.sin(a)*0.8];cyl(q[0],H,q[1],0.025,0.025,2.6,RUST,4);}
   for(const s of[-1,1])for(const d of[-1,1]){const q=LJ(s*1.8,z+d*1.8);cyl(q[0],0,q[1],0.05,0.05,H+1.5,YEL,4);}for(let y=1.8;y<H+1.5;y+=1.8)jbox(0,z,3.8,3.8,0.06,y,YEL,{cast:false});}
  if(st==='base'){for(let i=0;i<14;i++){const a=i/14*Math.PI*2;cyl(p[0]+Math.cos(a)*0.85,1.2,p[1]+Math.sin(a)*0.85,0.025,0.025,3.2,RUST,4);}}
  {const hx=1.8;addCol(p[0]-hx,p[1]-hx,p[0]+hx,p[1]+hx);}}
 // 已架設的箱型梁（兩座完成的橋墩之間）
 {const za=-388,zb=-358,zm=(za+zb)/2;jbox(0,zm,zb-za+2.6,6.4,1.9,14.1,CON2,{});for(const s of[-1,1])jbox(s*3.05,zm,zb-za+2.6,0.3,1.1,16.0,CON,{});
  jbox(0,zm+16,4,6.4,1.9,14.1,CON2,{});}
 // 履帶式吊車（吊鋼筋籠）
 {const z=-314,o=0;const g=new THREE.Group();const p=LJ(o,z);g.position.set(p[0],0,p[1]);g.rotation.y=JX_RY+Math.PI;
  const tr=M('#2b2b2b');for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.9,5.2),tr);t.position.set(s*1.4,0.45,0);g.add(t);}
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.8,1.8,3.6),M('#e8a21e'));body.position.set(0,1.8,0.3);g.add(body);const cab=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.3,1.4),M('#e8a21e'));cab.position.set(-1.1,3.2,-1.0);g.add(cab);
  const win=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.7,0.05),M('#55727c'));win.position.set(-1.1,3.35,-1.73);g.add(win);const cw=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.4,1.0),M('#444'));cw.position.set(0,2.0,2.4);g.add(cw);
  const boom=new THREE.Group();boom.position.set(0,2.6,-1.4);boom.rotation.x=0.95;g.add(boom);const L=17;
  for(const sx of[-0.45,0.45])for(const sy of[-0.45,0.45]){const c=new THREE.Mesh(new THREE.BoxGeometry(0.1,0.1,L),M('#d8941a'));c.position.set(sx,sy,-L/2);boom.add(c);}
  for(let i=0;i<L;i+=1.2){const r=new THREE.Mesh(new THREE.BoxGeometry(0.95,0.05,0.05),M('#d8941a'));r.position.set(0,0.45*(i%2.4<1.2?1:-1),-i);boom.add(r);const r2=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.95,0.05),M('#d8941a'));r2.position.set(0.45*(i%2.4<1.2?1:-1),0,-i-0.6);boom.add(r2);}
  for(const m of[g])m.traverse(o=>{if(o.isMesh){o.castShadow=true;}});scene.add(g);
  const tip=new THREE.Vector3(0,0,-L).applyEuler(boom.rotation).add(boom.position);tip.applyEuler(g.rotation).add(g.position);
  const hook=tip.y-7;cyl(tip.x,hook,tip.z,0.02,0.02,7,M('#222'),4);
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;cyl(tip.x+Math.cos(a)*0.7,hook-4.2,tip.z+Math.sin(a)*0.7,0.025,0.025,4.2,RUST,4);}for(const y of[0.4,1.6,2.8,4.0])cyl(tip.x,hook-4.2+y,tip.z,0.72,0.72,0.04,RUST,12);
  addCol(p[0]-2.6,p[1]-3,p[0]+2.6,p[1]+3);}
 // 挖土機
 {const z=-279,p=LJ(1.2,z);const g=new THREE.Group();g.position.set(p[0],0,p[1]);g.rotation.y=JX_RY+0.6;const Y=M('#f2b51e');
  for(const s of[-1,1]){const t=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.7,3.2),M('#2b2b2b'));t.position.set(s*1.0,0.35,0);g.add(t);}
  const b=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.1,2.6),Y);b.position.y=1.3;g.add(b);const c=new THREE.Mesh(new THREE.BoxGeometry(1.0,1.2,1.1),Y);c.position.set(-0.55,2.4,0.5);g.add(c);
  const a1=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.35,3.0),Y);a1.position.set(0.5,2.6,1.9);a1.rotation.x=-0.6;g.add(a1);const a2=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.3,2.4),Y);a2.position.set(0.5,2.4,3.9);a2.rotation.x=0.9;g.add(a2);
  const bk=new THREE.Mesh(new THREE.BoxGeometry(0.8,0.5,0.5),M('#555'));bk.position.set(0.5,1.2,4.5);g.add(bk);g.traverse(o=>{if(o.isMesh)o.castShadow=true;});scene.add(g);addCol(p[0]-2,p[1]-2.6,p[0]+2,p[1]+2.6);}
 // 工務所貨櫃、材料堆、沙堆、鋼筋
 {const p=LJ(0,-396.5);addBox(p[0],0,p[1],2.4,2.6,5.8,BLUE,{ry:JX_RY});addBox(p[0],2.6,p[1],2.4,2.6,5.8,M('#f2f2ee'),{ry:JX_RY});
  vplane(p[0]-JXN.x*1.22,4.1,p[1]-JXN.z*1.22,3,0.6,signMat('工務所','#2f8f5b','#ffffff',false,0.3),RY_OUT+Math.PI);addCol(p[0]-1.9,p[1]-3.2,p[0]+1.9,p[1]+3.2);}
 for(const z of[-346,-342])jbox(-1.6,z,4,1.4,0.6,0,CON2,{});jbox(-1.6,-344,4,1.4,0.6,0.6,CON2,{});
 for(let i=0;i<7;i++)jbox(1.5+(i%3)*0.18,-341+i*0.3,6,0.12,0.12,0.12+Math.floor(i/3)*0.13,RUST,{cast:false});
 {const p=LJ(-1.2,-306);const sd=new THREE.Mesh(new THREE.ConeGeometry(1.6,1.2,12),M('#c9b48a'));sd.position.set(p[0],0.6,p[1]);sd.castShadow=true;S.add(sd);}
 // 兩端的交通錐、紐澤西護欄、箭頭指示車
 for(const z of[MRT_Z1-1,MRT_Z1-5,MRT_Z1-9,MRT_Z2+1,MRT_Z2+5,MRT_Z2+9])for(const o of[-3.2,0,3.2]){const p=LJ(o,z);const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,8),ORG);c.position.set(p[0],0.35,p[1]);c.castShadow=true;S.add(c);}
 for(const[z,d]of[[MRT_Z2+4,1],[MRT_Z1-4,-1]]){const p=LJ(0,z);addBox(p[0],0,p[1],2.2,1.0,3.6,M('#f2f2ee'),{ry:JX_RY});addBox(p[0],1.0,p[1],2.0,1.6,0.1,M('#111'),{ry:JX_RY});
  const at=tex(128,96,(g,W,H)=>{g.fillStyle='#111';g.fillRect(0,0,W,H);g.fillStyle='#ffc21a';for(let i=0;i<12;i++){const x=16+i*8,y=48+(i<6?0:0);g.beginPath();g.arc(x,y,3,0,7);g.fill();}g.beginPath();g.moveTo(W-14,48);g.lineTo(W-40,22);g.lineTo(W-40,74);g.fill();},false);
  vplane(p[0]+JXD.x*1.86*d,1.8,p[1]+JXD.z*1.86*d,1.9,1.4,new THREE.MeshBasicMaterial({map:at}),JX_RY+(d>0?0:Math.PI));}
 // 中央的黃線
 for(const s of[-1,1]){const a=LJ(s*(MRT_HW+0.25),MRT_Z1-12),b=LJ(s*(MRT_HW+0.25),MRT_Z2+12);flat((a[0]+b[0])/2,(a[1]+b[1])/2,0.15,Math.hypot(b[0]-a[0],b[1]-a[1]),P_YEL,0.026,JX_RY);}
 mapPolys.push([[LJ(-MRT_HW,MRT_Z1),LJ(MRT_HW,MRT_Z1),LJ(MRT_HW,MRT_Z2),LJ(-MRT_HW,MRT_Z2)],'#c9a24a']);
}
streetPlate(-5.6,BI_Z+4.6,'碧華街',undefined,Math.PI/2);streetPlate(5.6,BI_Z-4.6,'仁義街',undefined,0);
streetPlate(-5.6,FU_Z+4.1,'富福街',undefined,Math.PI/2);streetPlate(-5.6,FH_Z+4.1,'富華街',undefined,Math.PI/2);
streetPlate(5.6,TH_Z-4.6,'通華街',undefined,Math.PI/2);streetPlate(5.6,FR_Z+4.6,'仁義街',undefined,0);
streetPlate(JA_X-5.6,BI_Z+4.6,'進安街',undefined,0);
for(const c of[FR_Z,BI_Z]){const p=LJ(-(JX_HW+1.4),c+5);streetPlate(p[0],p[1],'集賢路',undefined,-Math.PI/2);}
function utilBox(x,z,ry=0){addBox(x,0.15,z,1.0,1.4,0.6,M('#3f7c5a'),{ry,cast:true});}
utilBox(-7.2,BI_Z-5.0);utilBox(7.0,BI_Z+10.5);utilBox(-7.2,FU_Z+8);

// =====================================================================
//  進安公園（仁義街東側，碧華街與學校前的仁義街之間）
// =====================================================================
const PARK=[15,-173,60,-135];
sidewalk(15,-173,60,-135,'paver');mapRects.push([15,-173,60,-135,'#5f8f4a']);
function bench(x,z,ry){const g=new THREE.Group();addBox(0,0.4,0,1.8,0.08,0.5,M('#8f6a45'),{parent:g});addBox(0,0.68,-0.22,1.8,0.4,0.06,M('#8f6a45'),{parent:g});addBox(-0.75,0,0,0.08,0.42,0.45,M('#444'),{parent:g});addBox(0.75,0,0,0.08,0.42,0.45,M('#444'),{parent:g});g.position.set(x,0.15,z);g.rotation.y=ry;S.add(g);}
bench(25,-149,Math.PI/2);bench(25,-156,Math.PI/2);bench(42,-168,0);bench(34,-139,Math.PI);
{const t=tex(512,256,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#ff7a59');gr.addColorStop(.5,'#ffcc4d');gr.addColorStop(1,'#4fc3f7');g.fillStyle=gr;g.fillRect(0,0,W,H);
 for(let i=0;i<14;i++){g.fillStyle=`hsla(${R(0,360)},80%,60%,.55)`;g.beginPath();g.arc(R(0,W),R(0,H),R(20,70),0,7);g.fill();}
 g.fillStyle='#fff';g.font=`900 64px ${FONT}`;g.textAlign='center';g.fillText('三重 好生活',W/2,H*0.45);g.font=`700 30px ${FONT}`;g.fillText('社區藝術節',W/2,H*0.72);},false);
 const mat=nightEmi(new THREE.MeshLambertMaterial({map:t,emissiveMap:t}),0.9);
 cyl(17.5,0.15,-144,0.08,0.08,2.4,M('#555'),6);cyl(17.5,0.15,-150,0.08,0.08,2.4,M('#555'),6);
 boxR(17.3,17.5,-151,-143,2.3,3.2,M('#333'),{});vplane(17.28,3.9,-147,7.8,3,mat,-Math.PI/2);addLight(15.5,3.5,-147,'#ffcf9a',4,'sign');}

// =====================================================================
//  五華國小（依空拍圖：日字形校舍在南，操場與籃球場在北）
// =====================================================================
const SCH={x1:-52,x2:55,z1:-412,z2:-186.3};
{const H=[21.4,24.8,-319,-309.2];for(const[a,b,c,d]of[[-52,H[0],-412,-186],[H[1],55,-412,-186],[H[0],H[1],-412,H[2]],[H[0],H[1],H[3],-186]])boxR(a,b,c,d,0,0.15,SW.conc,{tu:2,cast:false});walkRects.push([-52,-412,55,-186,0.15]);mapRects.push([-52,-412,55,-186,'#cfc7b1']);}
const T_MURAL=tex(512,128,(g,W,H)=>{g.fillStyle='#bfe3f2';g.fillRect(0,0,W,H);g.fillStyle='#8fcf6a';g.beginPath();g.moveTo(0,H*.7);for(let x=0;x<=W;x+=32)g.lineTo(x,H*.65+Math.sin(x/40)*8);g.lineTo(W,H);g.lineTo(0,H);g.fill();
 g.fillStyle='#ffd23f';g.beginPath();g.arc(60,30,18,0,7);g.fill();
 for(let i=0;i<6;i++){const x=110+i*68;g.fillStyle=pick(['#ff6b6b','#4d96ff','#ffd93d','#6bcb77','#c77dff']);g.beginPath();g.arc(x,H*.55,9,0,7);g.fill();g.fillRect(x-7,H*.55+8,14,22);g.fillStyle='#f6c7a1';g.beginPath();g.arc(x,H*.42,10,0,7);g.fill();}
 stains(g,W,H,8,.06);g.strokeStyle='#e9e3d3';g.lineWidth=8;g.strokeRect(0,0,W,H);});
const MURAL=TM(T_MURAL),WALLC=M('#ddd6c6'),WALLTOP=M('#9d9a8f');
boxR(-52,-15,-186.6,-186.3,0.15,2.4,[WALLC,WALLC,WALLTOP,WALLC,MURAL,WALLC],{tu:12,tv:2.4,col:1,block:1});
boxR(6.5,55,-186.6,-186.3,0.15,2.4,[WALLC,WALLC,WALLTOP,WALLC,MURAL,WALLC],{tu:12,tv:2.4,col:1,block:1});
boxR(-52.3,-52,-412,-306,0.15,2.4,WALLC,{col:1,block:1});boxR(-52.3,-52,-298,-186.3,0.15,2.4,WALLC,{col:1,block:1});boxR(-52,37,-412.3,-412,0.15,2.4,WALLC,{col:1,block:1});boxR(46,55,-412.3,-412,0.15,2.4,WALLC,{col:1,block:1});

// 仁義門（照片）：白色小磁磚門柱＋圓球燈、白色鐵柵拉門、左邊弧形白磁磚警衛室（金色校名）、門口路面黃色網狀線
const WTILE=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,W,H);g.fillStyle='#cdc9be';for(let i=0;i<=W;i+=16){g.fillRect(i,0,1.5,H);g.fillRect(0,i,W,1.5);}speckle(g,W,H,120,['#000'],1,.02,.05);}));
function globeLampPost(x,y,z){const b=new THREE.Mesh(new THREE.SphereGeometry(0.28,14,10),new THREE.MeshBasicMaterial({color:0xf6eed6}));b.position.set(x,y+0.28,z);S.add(b);boxR(x-0.12,x+0.12,z-0.12,z+0.12,y-0.05,0.08,M('#c9a24a'),{cast:false});}
function tilePillar(x1,x2,z1,z2,h,lamp){boxR(x1,x2,z1,z2,0.15,h,WTILE,{col:1,block:1,tu:1,tv:1});boxR(x1-0.08,x2+0.08,z1-0.08,z2+0.08,0.15+h,0.12,M('#e9e6dc'),{cast:false});if(lamp)globeLampPost((x1+x2)/2,0.27+h,(z1+z2)/2);}
function slideGate(x1,x2,z,h,c){const C=M(c||'#eeeeea');boxR(x1,x2,z-0.05,z+0.05,0.15,0.08,C,{cast:false});boxR(x1,x2,z-0.05,z+0.05,0.15+h-0.08,0.08,C,{cast:false});boxR(x1,x2,z-0.04,z+0.04,0.15+h*0.55,0.06,C,{cast:false});
 for(let x=x1+0.06;x<x2;x+=0.13)boxR(x-0.018,x+0.018,z-0.018,z+0.018,0.15,h,C,{cast:false});for(let x=x1;x<x2;x+=1.6)cyl(x+0.3,0.05,z,0.07,0.07,0.1,M('#333'),8);addCol(x1,z-0.15,x2,z+0.15);}
function curvedGuard(x1,x2,z1,z2,rc,corner,name,en,face){// corner: 角落在哪邊要做成弧形：'ne'|'nw'|'se'|'sw'（以世界座標）
 const s=new THREE.Shape();const cs=[[x1,z1],[x2,z1],[x2,z2],[x1,z2]];const ax=corner[1]==='e'?x2:x1,az=corner[0]==='s'?z2:z1;const out=[];
 cs.forEach((C,i)=>{if(C[0]!==ax||C[1]!==az){out.push(C);return;}const pv=cs[(i+3)%4],nx=cs[(i+1)%4];const ua=[Math.sign(pv[0]-C[0]),Math.sign(pv[1]-C[1])],ub=[Math.sign(nx[0]-C[0]),Math.sign(nx[1]-C[1])];
  const cen=[C[0]+(ua[0]+ub[0])*rc,C[1]+(ua[1]+ub[1])*rc],va=[C[0]+ua[0]*rc-cen[0],C[1]+ua[1]*rc-cen[1]],vb=[C[0]+ub[0]*rc-cen[0],C[1]+ub[1]*rc-cen[1]];
  const A=Math.atan2(va[1],va[0]);let d=Math.atan2(vb[1],vb[0])-A;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;for(let k=0;k<=14;k++){const t=A+d*k/14;out.push([cen[0]+Math.cos(t)*rc,cen[1]+Math.sin(t)*rc]);}});
 out.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));
 s.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:3.2,bevelEnabled:false}),[M('#e9e6dc'),WTILE]);m.rotation.x=-Math.PI/2;m.position.y=0.15;m.castShadow=true;m.receiveShadow=true;S.add(m);
 const r=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.18,bevelEnabled:false}),M('#d9d5c9'));r.rotation.x=-Math.PI/2;r.position.y=3.35;r.scale.set(1.0,1.0,1);S.add(r);addCol(x1,z1,x2,z2);
 const gold=tex(512,160,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#b8862b';const fs=Math.min(64,Math.floor(480/name.length));g.font=`900 ${fs}px ${FONT}`;g.textAlign='center';g.fillText(name,W/2,70);g.font=`italic 600 30px Georgia,serif`;en.forEach((t,i)=>g.fillText(t,W/2,112+i*32));},false);
 const GM=new THREE.MeshLambertMaterial({map:gold,transparent:true,depthWrite:false});vplane(face[0],2.2,face[1],3.6,1.15,GM,face[2]);}
{tilePillar(-7.6,-6.3,-187.3,-185.8,3.0,false);tilePillar(6.3,7.6,-187.3,-185.8,3.0,true);tilePillar(-7.4,-6.6,-187.2,-185.9,3.0,true);
 slideGate(-6.3,0.6,-186.45,1.95);
 curvedGuard(-15,-7.6,-192.6,-186.3,3.2,'se','五華國民小學',['Wu Hua Elementary School'],[-12.4,-186.27,0]);
 for(let i=0;i<3;i++)boxR(-17.6+i*0.4,-17.2+i*0.4,-187.6,-186.4,0.15,0.18+0.15*i,M('#bdb6a6'),{cast:false});
 boxR(-15.02,-14.98,-191,-189.4,1.1,1.1,M('#55727c'),{cast:false});
 // 門口路面的黃色網狀線
 const yb=tex(256,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#d9b92e';g.lineWidth=3;g.strokeRect(3,3,W-6,H-6);g.beginPath();for(let k=-H;k<W;k+=58){g.moveTo(k,0);g.lineTo(k+H,H);g.moveTo(k+H,0);g.lineTo(k,H);}g.stroke();},false);
 const YB=new THREE.MeshLambertMaterial({map:yb,transparent:true,depthWrite:false});flat(0,-183.4,13,5.6,YB,groundY(0,-183.4)+0.03);
 addLight(0,3.8,-185,'#ffe2b0',5,'lamp');window.YB_MAT=YB;}

for(const[x1,x2]of[[-48,-28],[14,50]]){boxR(x1,x2,-189.4,-187,0.15,0.45,[CURB,CURB,grassMat(),CURB,CURB,CURB],{tu:3,col:1,cast:false});for(let x=x1+3;x<x2-2;x+=9)TREE_SPOTS.push([x,-188.2,'school']);}
{const pm=PAINT('#c0453a');for(let x=-44;x<44;x+=2.6){if(Math.abs(x)<16||(x>-28&&x<-15))continue;flat(x,-193.5,0.1,4.6,pm,0.18);}}

const[T_SF,T_SFe]=tex2(480,218,(g,e,W,H)=>{g.fillStyle='#e6ddc0';g.fillRect(0,0,W,H);speckle(g,W,H,700,['#000','#fff'],1.5,.02,.07);stains(g,W,H,8,.06);
 g.fillStyle='#aec8aa';g.fillRect(0,H-26,W,26);g.fillStyle='#93b18e';g.fillRect(0,H-26,W,4);
 for(let i=0;i<3;i++){const x=38+i*140,y=40,w=120,h=110;const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'#526a66');gr.addColorStop(1,'#7a9188');g.fillStyle=gr;g.fillRect(x,y,w,h);e.fillStyle='#fff';e.fillRect(x+3,y+3,w-6,h-6);
  g.strokeStyle='#9fc29a';g.lineWidth=5;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x+w/3,y);g.lineTo(x+w/3,y+h);g.moveTo(x+2*w/3,y);g.lineTo(x+2*w/3,y+h);g.moveTo(x,y+h*0.3);g.lineTo(x+w,y+h*0.3);g.stroke();
  e.strokeStyle='#000';e.lineWidth=5;e.beginPath();e.moveTo(x+w/3,y);e.lineTo(x+w/3,y+h);e.moveTo(x+2*w/3,y);e.lineTo(x+2*w/3,y+h);e.stroke();}
 g.fillStyle='#e19a34';g.fillRect(0,0,22,H);g.fillStyle='#eeb55c';g.fillRect(4,0,8,H);});
const[T_SC,T_SCe]=tex2(480,218,(g,e,W,H)=>{// 中庭立面：拱形走廊、綠色圓孔飾板（依空拍圖）
 g.fillStyle='#ebe4cc';g.fillRect(0,0,W,H);speckle(g,W,H,600,['#000','#fff'],1.5,.02,.06);stains(g,W,H,6,.05);
 for(let i=0;i<3;i++){const x=46+i*146,w=118,top=22,bot=H-62;g.fillStyle='#3d4440';g.beginPath();g.moveTo(x,bot);g.lineTo(x,top+w/2);g.arc(x+w/2,top+w/2,w/2,Math.PI,0);g.lineTo(x+w,bot);g.closePath();g.fill();
  g.fillStyle='#6f817b';g.fillRect(x+18,top+40,34,58);g.fillRect(x+66,top+40,34,58);e.fillStyle='#fff';e.fillRect(x+20,top+42,30,54);e.fillRect(x+68,top+42,30,54);
  g.fillStyle='#8b5a3c';g.fillRect(x+54,top+48,10,bot-top-48);}
 g.fillStyle='#e4ddc6';g.fillRect(0,H-62,W,40);g.fillStyle='#9fc9a0';g.fillRect(0,H-64,W,5);g.fillStyle='#d9d1b9';g.fillRect(0,H-22,W,22);
 g.fillStyle='#9fcfa6';g.fillRect(0,0,34,H);g.fillStyle='#ebe4cc';g.beginPath();g.arc(17,60,9,0,7);g.arc(17,120,9,0,7);g.fill();g.fillStyle='#7fb488';g.fillRect(30,0,4,H);});
const T_EXT_GF=tex(160,230,(g,W,H)=>{g.fillStyle='#e6ddc0';g.fillRect(0,0,W,H);g.fillStyle='#aec8aa';g.fillRect(0,H-60,W,60);
 const x=14,y=40,w=W-28,h=96;g.fillStyle='#5d756f';g.fillRect(x,y,w,h);g.strokeStyle='#9fc29a';g.lineWidth=5;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(W/2,y);g.lineTo(W/2,y+h);g.stroke();stains(g,W,H,3,.06);});
const T_CORR_GF=tex(160,230,(g,W,H)=>{g.fillStyle='#e6ddc0';g.fillRect(0,0,W,H);g.fillStyle='#86ad81';g.fillRect(0,H-64,W,64);
 const x=14,y=60,w=W-28,h=70;g.fillStyle='#6c8a85';g.fillRect(x,y,w,h);g.fillStyle='rgba(255,250,220,.5)';g.fillRect(x+4,y+4,w-8,h-8);g.strokeStyle='#9fc29a';g.lineWidth=5;g.strokeRect(x,y,w,h);});
const T_IN_WIN=tex(160,230,(g,W,H)=>{g.fillStyle='#f3edd9';g.fillRect(0,0,W,H);g.fillStyle='#9cc59a';g.fillRect(0,H-64,W,64);g.fillStyle='#7ea87c';g.fillRect(0,H-66,W,4);
 const x=12,y=56,w=W-24,h=100;const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#dff1ff');gr.addColorStop(1,'#b6d8ef');g.fillStyle=gr;g.fillRect(x,y,w,h);g.strokeStyle='#8fb48a';g.lineWidth=6;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(W/2,y);g.lineTo(W/2,y+h);g.stroke();});
const T_IN_PLAIN=tex(160,230,(g,W,H)=>{g.fillStyle='#f3edd9';g.fillRect(0,0,W,H);g.fillStyle='#9cc59a';g.fillRect(0,H-64,W,64);g.fillStyle='#7ea87c';g.fillRect(0,H-66,W,4);});
// ---------------------------------------------------------------------
//  3D 立面套件：真實的窗框、玻璃、窗台、樓層線、壁柱、走廊拱圈（不再用貼圖畫窗戶）
// ---------------------------------------------------------------------
const SCH_TILE=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#e7dec2';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=16){g.fillStyle='rgba(120,105,70,.10)';g.fillRect(0,y,W,1.5);const o=(y/16%2)*32;for(let x=o;x<W+32;x+=64){g.fillRect(x,y,1.5,16);}}speckle(g,W,H,300,['#000','#fff'],1,.02,.05);}));
const SCH_WT=TM(tex(64,64,(g,W,H)=>{g.fillStyle='#f1efe9';g.fillRect(0,0,W,H);g.strokeStyle='#cfccc4';g.lineWidth=1;for(let i=0;i<=W;i+=8){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(W,i);g.stroke();}},true)),SCH_WT2=M('#e9e7e1'),SCH_STEEL=new THREE.MeshStandardMaterial({color:'#c8cdd1',roughness:.25,metalness:.85}),SCH_LINE=M('#f6f6f2'),SCH_DISP=M('#4a4f55'),SCH_MINT=M('#a9d8bd');
const SCH_PLAIN=M('#e6ddc0'),SCH_BAND=M('#d8ceb0'),SCH_PIL=M('#e2a24c'),SCH_FRAME=M('#c99a5b'),SCH_SILL=M('#d2c8ad'),SCH_GREEN=M('#9fcfa6'),SCH_DADO=M('#aec8aa'),SCH_DOOR=M('#3fb5a5'),SCH_RED=M('#cf3b30');
const GLASSM=[];function glassMat(c,extra){const m=new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:0.08,metalness:0.6,envMapIntensity:1.2},extra||{}));GLASSM.push(m);return m;}
const SCH_GLASS=glassMat('#55727c'),GLASS_CLEAR=glassMat('#cfe6ee',{transparent:true,opacity:0.22,depthWrite:false,metalness:0.2}),GOLD=glassMat('#d4a537',{roughness:0.3,metalness:0.9});
const HOOPS=[];
const FZ=(p,s)=>({ax:'z',p,s}),FX=(p,s)=>({ax:'x',p,s});
// 在牆面 F 上放一個盒子：u 為沿牆方向，d 為往外突出的距離
function fb(F,u1,u2,y0,h,d0,d1,mat,o){const a=F.p+F.s*d0,b=F.p+F.s*d1;const lo=Math.min(a,b),hi=Math.max(a,b),U1=Math.min(u1,u2),U2=Math.max(u1,u2);
 return F.ax==='z'?boxR(U1,U2,lo,hi,y0,h,mat,o||{cast:false}):boxR(lo,hi,U1,U2,y0,h,mat,o||{cast:false});}
const FL_Y=[0.15,3.6,7.0,10.4,13.8];
function inSpan(a,b,rs){return rs.some(([p,q])=>a>=p-0.01&&b<=q+0.01);}
// 窗：四邊窗框、內凹玻璃、直橫窗櫺、突出窗台
function win3(F,uc,y0,w,h,o={}){const fr=o.frame||SCH_FRAME,t=0.08,dp=o.dp||0.14;
 fb(F,uc-w/2,uc+w/2,y0,h,0,0.03,o.glass||SCH_GLASS);
 fb(F,uc-w/2-t,uc+w/2+t,y0+h,t,0,dp,fr);fb(F,uc-w/2-t,uc+w/2+t,y0-t,t,0,dp,fr);
 fb(F,uc-w/2-t,uc-w/2,y0,h,0,dp,fr);fb(F,uc+w/2,uc+w/2+t,y0,h,0,dp,fr);
 const nm=o.mull||2;for(let i=1;i<nm;i++){const u=uc-w/2+w*i/nm;fb(F,u-0.03,u+0.03,y0,h,0,0.08,fr);}
 if(o.trans!==false)fb(F,uc-w/2,uc+w/2,y0+h*0.7,0.05,0,0.08,fr);
 fb(F,uc-w/2-0.18,uc+w/2+0.18,y0-t-0.1,0.1,0,0.28,SCH_SILL,{});}
function door3(F,uc,y0,w,o={}){fb(F,uc-w/2-0.09,uc+w/2+0.09,y0,2.3,0,0.06,SCH_FRAME);fb(F,uc-w/2,uc+w/2,y0,2.18,0,0.09,o.mat||SCH_DOOR);fb(F,uc-w/2+0.15,uc+w/2-0.15,y0+1.25,0.65,0,0.11,SCH_GLASS);fb(F,uc+w/2-0.22,uc+w/2-0.12,y0+1.0,0.05,0.09,0.16,M('#c8c8c8'));}
// 外牆：樓層線、綠色腰帶、壁柱、整排窗戶
function facade(F,u1,u2,o={}){const n=Math.max(1,Math.round((u2-u1)/3.3)),bay=(u2-u1)/n,G0=o.g||[[u1,u2]];
 const SEG=o.cut?[[u1,o.cut[0]],[o.cut[1],u2]]:[[u1,u2]];for(let f=1;f<5;f++)for(const[a,b]of SEG){fb(F,a-(a===u1?0.13:0),b+(b===u2?0.13:0),FL_Y[f]-0.18,0.34,0,0.13,SCH_BAND,{});fb(F,a,b,FL_Y[f]+0.5,0.12,0,0.03,SCH_GREEN);}
 for(const[a,b]of G0)fb(F,a,b,0.15,0.85,0,0.05,SCH_DADO);
 for(let i=0;i<=n;i+=3){const u=clamp(u1+i*bay,u1+0.2,u2-0.2);if(o.cut&&u>o.cut[0]-0.3&&u<o.cut[1]+0.3)continue;fb(F,u-0.2,u+0.2,0.15,TOPY+0.75,0,0.17,SCH_PIL,{});}
 for(let i=0;i<n;i++){const uc=u1+(i+0.5)*bay;for(let f=0;f<5;f++){if(f===0&&!inSpan(uc-bay/2+0.3,uc+bay/2-0.3,G0))continue;
  if(o.cut&&uc>o.cut[0]&&uc<o.cut[1])continue;if(o.skip&&o.skip.some(([a,b,ff])=>(ff===undefined||ff===f)&&uc>a&&uc<b))continue;
  win3(F,uc,f?FL_Y[f]+0.95:1.05,bay-0.95,1.75,{mull:3});}}
 if(o.doors)for(const[uc,w]of o.doors)door3(F,uc,0.15,w);}
// 中庭走廊：每層樓板、欄杆與扶手、柱子、拱圈；後方核心牆有門與窗
const ARCH_G={};
function archGeo(w){const k=w.toFixed(2);if(ARCH_G[k])return ARCH_G[k];const Ha=0.85,h=Ha-0.2,R0=(w*w/4+h*h)/(2*h),cy=-0.2-R0,a0=Math.atan2(R0-h,w/2);
 const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,-Ha);s.absarc(0,cy,R0,a0,Math.PI-a0,false);s.lineTo(-w/2,0);
 return ARCH_G[k]=new THREE.ExtrudeGeometry(s,{depth:0.22,bevelEnabled:false,curveSegments:10});}
function archAt(F,uc,w,yTop,D){const m=new THREE.Mesh(archGeo(w),SCH_PLAIN);const d0=Math.min(F.p+F.s*(D-0.22),F.p+F.s*D);
 if(F.ax==='z')m.position.set(uc,yTop,d0);else{m.rotation.y=Math.PI/2;m.position.set(d0,yTop,uc);}m.castShadow=true;m.receiveShadow=true;S.add(m);}
function corridor(F,u1,u2,o={}){const D=2.4,p1=u1+(o.in1||0),p2=u2-(o.in2||0);
 for(let f=1;f<5;f++){const y=FL_Y[f];fb(F,u1,u2,y-0.26,0.26,0,D,SCH_BAND,{});
  fb(F,p1,p2,y,1.0,D-0.16,D,SCH_WT,{});fb(F,p1,p2,y+1.0,0.07,D-0.22,D+0.03,SCH_WT2,{});fb(F,p1,p2,y+1.13,0.045,D-0.14,D-0.095,SCH_STEEL,{cast:false});for(let u=p1+0.6;u<p2;u+=1.75)fb(F,u-0.02,u+0.02,y+1.07,0.08,D-0.14,D-0.1,SCH_STEEL,{cast:false});fb(F,p1,p2,y+0.42,0.14,D,D+0.03,SCH_GREEN);
  fb(F,p1+0.3,p2-0.3,y+0.004,0.01,D*0.55-0.04,D*0.55+0.04,SCH_LINE,{cast:false});{const u=p1+(p2-p1)*0.31;fb(F,u-0.24,u+0.24,y,1.35,0.02,0.44,SCH_DISP,{cast:false,col:1});fb(F,u-0.2,u+0.2,y+0.82,0.22,0.43,0.46,SCH_GLASS,{cast:false});fb(F,u+0.34,u+0.5,y,0.48,0.04,0.2,SCH_RED,{cast:false});}}
 fb(F,u1,u2,TOPY-0.26,0.26,0,D,SCH_BAND,{});fb(F,p1,p2,TOPY,0.9,D-0.2,D,SCH_SILL,{});
 const n=Math.max(1,Math.round((p2-p1)/3.5)),bay=(p2-p1)/n;
 for(let i=(o.e1===false?1:0);i<=n-(o.e2===false?1:0);i++){const u=clamp(p1+i*bay,p1+0.23,p2-0.23);fb(F,u-(i%3===0?0.55:0.23),u+(i%3===0?0.55:0.23),0.15,TOPY-0.15,D-0.46,D,i%3===0?SCH_MINT:SCH_PLAIN,{col:1});}
 for(let i=0;i<n;i++){const uc=p1+(i+0.5)*bay;for(let f=0;f<5;f++)archAt(F,uc,bay-0.46,(f<4?FL_Y[f+1]:TOPY)-0.26,D);}
 const cn=Math.max(1,Math.round((u2-u1)/3.4)),cb=(u2-u1)/cn;
 for(let i=0;i<cn;i++){const ua=u1+i*cb,uc=ua+cb/2;for(let f=0;f<5;f++){if(f===0&&(o.noG||(o.gSkip&&o.gSkip.some(([a,b])=>uc+cb/2>a&&uc-cb/2<b))))continue;
  const y=FL_Y[f];if(f===0)fb(F,ua,ua+cb,0.15,0.75,0,0.04,SCH_DADO);if(i%3===0){door3(F,ua+0.95,y,1.0);win3(F,ua+cb*0.62,y+1.05,cb*0.45,1.45,{mull:2});}else win3(F,uc,y+1.05,cb-1.0,1.45,{mull:3});}}
}
const IN_EMI={emissive:0x4a4a42};
const MI_WIN=TM(T_IN_WIN,IN_EMI),MI_PLAIN=TM(T_IN_PLAIN,IN_EMI),ME_GF=SCH_PLAIN,ME_CORR=SCH_PLAIN,ME_PLAIN=M('#e6ddc0');
const SF=litMat(T_SF,T_SFe,3),SC=litMat(T_SC,T_SCe,3),SROOF=M('#9a968a'),SCEIL=M('#f2efe6',{emissive:0x3a3a36});
const MAT_SLATE=TM((()=>{const t=T_CORR.clone();t.needsUpdate=true;t.repeat.set(6,2);return t;})(),{color:'#6f8299'});
const SOLAR=TM((()=>{const t=tex(128,64,(g,W,H)=>{g.fillStyle='#1c2a44';g.fillRect(0,0,W,H);g.strokeStyle='#8e9aa8';g.lineWidth=1.2;for(let x=0;x<=W;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}for(let y=0;y<=H;y+=16){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}g.fillStyle='rgba(120,160,220,.18)';g.fillRect(0,0,W,H/3);},true);return t;})(),{color:'#ffffff'});
const SOLAR_DONE=new Set();
function solarRoof(x1,x2,z1,z2,y){const k=[x1,x2,z1,z2].join();if(SOLAR_DONE.has(k))return;SOLAR_DONE.add(k);const along=(x2-x1)>(z2-z1);
 if(along){for(let z=z1+1.0;z<z2-1.9;z+=2.6){const g=new THREE.Mesh(new THREE.BoxGeometry(x2-x1-2,0.06,1.8),SOLAR);const t=SOLAR.map.clone();t.needsUpdate=true;g.material=TM(t);t.repeat.set((x2-x1-2)/2,1);g.position.set((x1+x2)/2,y+0.45,z+0.9);g.rotation.x=-0.22;S.add(g);boxR(x1+1,x2-1,z+1.4,z+1.5,y,0.55,M('#8a8f94'),{cast:false});}}
 else{for(let x=x1+1.0;x<x2-1.9;x+=2.6){const g=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.06,z2-z1-2),SOLAR);const t=SOLAR.map.clone();t.needsUpdate=true;t.repeat.set(1,(z2-z1-2)/2);g.material=TM(t);g.position.set(x+0.9,y+0.45,(z1+z2)/2);g.rotation.z=0.22;S.add(g);boxR(x+1.4,x+1.5,z1+1,z2-1,y,0.55,M('#8a8f94'),{cast:false});}}}
function wing(x1,x2,z1,z2,y0,h,faces){const f=k=>SCH_TILE;if(Math.abs(y0+h-TOPY)<0.05)solarRoof(x1,x2,z1,z2,TOPY);return boxR(x1,x2,z1,z2,y0,h,[f('px'),f('nx'),SROOF,SCEIL,f('pz'),f('nz')],{tu:1.6,tv:1.6,block:1,col:y0<1,map:'#ddd2b4',seed:rnd()*100});}
const BZ2=-197,CZ=-209.3,BZ1=-213,TOPY=17.2;
wing(-45,-29,-331,-257,0,TOPY,{});wing(-45,-29,-213,BZ2,0,TOPY,{});
wing(25,41,-331,BZ2,3.6,TOPY-3.6,{px:'f',nx:'c',pz:'f',nz:'f'});wing(25,41,-331,-256,0.15,3.45,{px:'f',nx:'c',pz:'f',nz:'f'});wing(25,41,-209.3,BZ2,0.15,3.45,{px:'f',nx:'c',pz:'f'});wing(28.5,41,-216,-209.3,0.15,3.45,{px:'f',nx:'c'});
wing(-29,25,BZ1,BZ2,7.0,TOPY-7.0,{});wing(-29,-15,BZ1,BZ2,3.6,3.4,{});wing(15,25,BZ1,BZ2,3.6,3.4,{});boxR(-15,15,BZ2-0.3,BZ2,3.6,3.4,SCH_TILE,{});boxR(-15,15,BZ1,BZ1+0.3,3.6,3.4,SCH_TILE,{});
for(const[za,zb]of[[-269,-257]]){wing(-29,25,za,zb,3.6,TOPY-3.6,{});wing(-29,-5,za,zb,0.15,3.45,{});wing(5,25,za,zb,0.15,3.45,{});}
wing(-29,25,-331,-307,7.0,TOPY-7.0,{});wing(-29,-12.5,-331,-307,3.6,3.4,{});wing(12.5,25,-331,-307,3.6,3.4,{});
wing(-29,-12.5,-331,-307,0.15,3.45,{});wing(-12.5,-4,-319,-307,0.15,3.45,{});wing(4,5,-319,-307,0.15,3.45,{});wing(12.5,25,-331,-319,0.15,3.45,{});
for(const[x1,x2,z1,z2]of[[-45,-29,-331,-257],[-45,-29,-213,BZ2],[25,41,-331,BZ2],[-29,25,BZ1,BZ2],[-29,25,-269,-257],[-29,25,-331,-307]]){boxR(x1,x2,z1,z1+0.2,TOPY,0.9,M('#d4cab0'),{cast:false});boxR(x1,x2,z2-0.2,z2,TOPY,0.9,M('#d4cab0'),{cast:false});}
prismRoof(-45.6,-28.4,-331.6,-256.4,TOPY,3.2,false,MAT_SLATE);
{const n0=S.children.length;wing(-35.5,-29,-257,-213,3.6,TOPY-3.6,{});facade(FX(-35.5,-1),-257,-213,{skip:[[-257,-213,0]]});facade(FX(-29,1),-257,-213,{skip:[[-257,-213,0]]});
 prismRoof(-36.1,-28.4,-257.2,-212.8,TOPY,2.4,false,MAT_SLATE);boxR(-35.5,-29,-257,-213,3.45,0.15,SCH_BAND,{cast:false});
 for(let i=n0;i<S.children.length;i++)S.children[i].position.y+=1.2;
 for(let z=-255.5;z<=-214;z+=5.2)for(const x of[-35.2,-29.3])boxR(x-0.3,x+0.3,z-0.3,z+0.3,0.15,4.65,M('#e6ddc0'),{col:1});
 const c=new THREE.Mesh(new THREE.PlaneGeometry(6.5,44),M('#e9e4d6'));c.rotation.x=Math.PI/2;c.position.set(-32.25,4.79,-235);S.add(c);for(const z of[-250,-240,-230,-220])boxR(-33,-31.5,z-0.08,z+0.08,4.72,0.06,LAMP_LED,{cast:false});}
// 屋頂：一心樓加藍色斜屋頂；屋頂邊緣一排白色小山牆（空拍照片）
prismRoof(-29.6,25.6,BZ1-0.6,BZ2+0.6,TOPY,2.6,true,MAT_SLATE);
{const GW=M('#f2efe6'),GL=M('#3c4a5c');const sh=new THREE.Shape();sh.moveTo(-1.25,0);sh.lineTo(1.25,0);sh.lineTo(0,1.05);sh.closePath();const geo=new THREE.ExtrudeGeometry(sh,{depth:1.8,bevelEnabled:false});
 const sh2=new THREE.Shape();sh2.moveTo(-1.45,-0.05);sh2.lineTo(1.45,-0.05);sh2.lineTo(0,1.22);sh2.closePath();const geo2=new THREE.ExtrudeGeometry(sh2,{depth:1.7,bevelEnabled:false});
 const gable=(x,ze,out)=>{for(const[g,m,o]of[[geo2,GL,0.12],[geo,GW,0]]){const k=new THREE.Mesh(g,m);k.position.set(x,TOPY+0.05,ze+(out>0?-o:o));k.rotation.y=out>0?Math.PI:0;k.castShadow=true;S.add(k);}};
 for(let x=-25;x<=22;x+=7.8){if(Math.abs(x)>12.5)gable(x,BZ2+0.62,1);gable(x,BZ1-0.62,-1);if(Math.abs(x)>9.6)gable(x,-331.62,-1);gable(x,-306.38,1);}}
prismRoof(-29,25,-331.6,-306.4,TOPY,3.2,true,MAT_SLATE);prismRoof(24.4,41.6,-331.6,-290,TOPY,3.2,false,MAT_SLATE);
boxR(-6,6,BZ1+2,BZ2-2,TOPY,3.2,M('#e3dbc3'),{});boxR(-36,-32,-300,-292,TOPY,3,M('#d4cab0'),{});boxR(30,34,-245,-237,TOPY,3,M('#d4cab0'),{});

// ---- 五華國小 外牆（3D 窗戶） ----
facade(FZ(BZ2,1),-45,41,{g:[[-45,-15.5],[15.5,41]],skip:[[-6.6,6.6,1]]});
facade(FZ(-331,-1),-45,41,{g:[[-45,-12.7],[12.7,41]],skip:[[-12.7,12.7,0]],cut:[-12.7,12.7]});
facade(FX(-45,-1),-331,-257,{skip:[[-287,-279,0]],doors:[[-283,1.8]]});facade(FX(-45,-1),-213,BZ2,{});facade(FZ(-257,1),-45,-29,{});facade(FZ(-213,-1),-45,-29,{});
facade(FX(41,1),-331,BZ2,{skip:[[-212.2,-198,1],[-212.2,-198,2],[-212.2,-198,3],[-212.2,-198,4]]});
// ---- 中庭走廊（突出 2.4 公尺，含柱、拱、欄杆） ----
{const D=2.4;
 corridor(FZ(BZ1,-1),-29,25,{in1:0,in2:D,noG:true});
 corridor(FZ(-257,1),-29,25,{in1:0,in2:D,gSkip:[[-5,5]]});
 corridor(FX(25,-1),-257+D,BZ1-D,{e1:false,e2:false,noG:true});
 corridor(FZ(-269,-1),-29,25,{in1:D,in2:D,gSkip:[[-5,5]]});
 corridor(FZ(-307,1),-29,25,{in1:D,in2:D,gSkip:[[-4,4],[5,25]]});
 corridor(FX(-29,1),-307+D,-269-D,{e1:false,e2:false});
 corridor(FX(25,-1),-307+D,-269-D,{e1:false,e2:false});}
// ---- 六藝樓 圓形穿堂（照片）：一層樓高的開放圓廳，粉紅色小磁磚圓柱、磨石子地、上面一圈彩繪；半圓突出到操場那側，前面樓梯下到操場 ----
{const __ROT0=S.children.length,__RW0=new Set(walkRects);const LF=1.2,CX=0,CZ0=-330,RR=6.5,HF=1.35,CEIL=3.6+LF,TAU=Math.PI*2;
 window.ROTUNDA={x:CX,z:CZ0,r:RR};
 const PKT=tex(128,256,(g,W,H)=>{g.fillStyle='#e7b4ad';g.fillRect(0,0,W,H);g.fillStyle='#d49c95';for(let i=0;i<=W;i+=10)g.fillRect(i,0,1.2,H);for(let y=0;y<=H;y+=10)g.fillRect(0,y,W,1.2);},true);PKT.repeat.set(3,3);
 const PK=new THREE.MeshLambertMaterial({map:PKT,emissive:0x2a1a18});
 const halfShape=(r)=>{const s=new THREE.Shape();s.absarc(0,0,r,0,Math.PI,false);s.closePath();return s;};// 往北（-z）的半圓
 const half=(r,y,h,mat)=>{const m=new THREE.Mesh(new THREE.ExtrudeGeometry(halfShape(r),{depth:h,bevelEnabled:false,curveSegments:40}),mat);m.rotation.x=-Math.PI/2;m.position.set(CX,y,-331);m.castShadow=true;m.receiveShadow=true;S.add(m);return m;};
 // 突出到外面的半圓（中心在牆線上，半徑 RR）：地板、屋頂、上緣彩繪帶
 const DZ=-331;const T2=T_TERRAZZO.clone();T2.needsUpdate=true;T2.repeat.set(0.3,0.3);
 half(RR,0,HF,[TM(T2,{emissive:0x262626}),M('#c9c1ae')]);half(RR+0.25,CEIL,0.35,[M('#f2efe6'),M('#e9e4d6')]);

 // 地板在外面那半圓上可以走
 for(let z=DZ-RR;z<DZ;z+=0.5){const dz=Math.max(Math.abs(z-DZ),Math.abs(z+0.5-DZ)),hw=Math.sqrt(Math.max(0,RR*RR-dz*dz));walkRects.unshift([CX-hw,z,CX+hw,z+0.5,HF]);}
 // 粉紅磁磚圓柱：外圈（半圓）＋裡面幾根
 const col=(x,z)=>{const c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,CEIL-HF,20),PK);c.position.set(x,HF+(CEIL-HF)/2,z);c.castShadow=true;c.receiveShadow=true;S.add(c);addCol(x-0.42,z-0.42,x+0.42,z+0.42);};
 for(const a of[0.62,Math.PI-0.62])col(CX+Math.cos(a)*(RR-0.7),DZ-Math.sin(a)*(RR-0.7));
 // 天花燈
 for(const[x,z]of[[0,-333],[0,-328],[-3,-330.5],[3,-330.5]])boxR(x-0.5,x+0.5,z-0.5,z+0.5,CEIL-0.06,0.05,LAMP_LED,{cast:false});addLight(CX,CEIL-0.5,-330.5,'#fff4e0',8,'wall');
 window.__ROT=[__ROT0,S.children.length];for(const r of walkRects)if(!__RW0.has(r))r.noLift=1;

 mapRects.push([-RR,DZ-RR,RR,DZ,'#ddd2b4']);}
// ---- 學務處（六藝樓一樓東段，面向北中庭）：十個有隔板的辦公桌；進門右手邊是往地下室器材室的樓梯 ----
const STAIR={x1:21.4,x2:24.8,zTop:-309.2,zBot:-319,yBot:-3.3};
{const x1=5,x2=25,z1=-319,z2=-307,IN=M('#f3eee0',IN_EMI);
 boxR(x1,x1+0.3,z1,z2,0.15,3.45,[IN,SCH_PLAIN,M('#ddd'),M('#ddd'),IN,IN],{col:1,block:1});
 boxR(x1+0.3,x2,z1,z1+0.05,0.15,3.45,IN,{cast:false});
 const ft=T_TERRAZZO.clone();ft.needsUpdate=true;ft.repeat.set(4,3);const FM=TM(ft,{emissive:0x262626});
 flat((x1+0.3+STAIR.x1)/2,(z1+z2)/2,STAIR.x1-x1-0.3,z2-z1,FM,0.16);flat((STAIR.x1+x2)/2,(STAIR.zTop+z2)/2,x2-STAIR.x1,z2-STAIR.zTop,FM,0.16);
 const DX1=13.2,DX2=14.8;
 for(const[a,b]of[[x1+0.3,DX1],[DX2,x2]]){boxR(a,b,z2-0.25,z2,0.15,0.85,[M('#d8ceb0'),M('#d8ceb0'),SCH_SILL,M('#ddd'),SCH_PLAIN,IN],{});addCol(a,z2-0.3,b,z2);
  boxR(a,b,z2-0.2,z2-0.05,1.0,2.0,GLASS_CLEAR,{cast:false});for(let x=a;x<=b+0.01;x+=(b-a)/Math.max(1,Math.round((b-a)/1.6)))boxR(x-0.04,x+0.04,z2-0.24,z2-0.01,1.0,2.0,SCH_FRAME,{cast:false});
  boxR(a,b,z2-0.24,z2-0.01,0.98,0.06,SCH_FRAME,{cast:false});}
 boxR(x1+0.3,x2,z2-0.25,z2,3.0,0.6,[SCH_PLAIN,SCH_PLAIN,SCH_PLAIN,M('#ddd'),SCH_PLAIN,IN],{block:1});
 for(const x of[DX1,DX2])boxR(x-0.06,x+0.06,z2-0.25,z2,0.15,2.85,SCH_FRAME,{cast:false});
 {const m=addBox(DX1+0.42,0.15,z2+0.38,0.06,2.75,0.8,GLASS_CLEAR,{cast:false});m.rotation.y=0.9;}
 vplane((DX1+DX2)/2,3.15,z2+0.01,2.4,0.36,signMat('學務處','#1f4f8a','#ffffff',false,0.4),0);
 for(const lx of[8,12.5,17,20])for(const lz of[-310.5,-315.5])boxR(lx-0.6,lx+0.6,lz-0.3,lz+0.3,3.5,0.05,LAMP_LED,{cast:false});
 addLight(13,3.3,-313,'#eef3ff',8,'wall');
 // 十個有隔板的辦公桌（兩排各五）
 const DK=TM(T_WOOD,{color:'#e8dcc4',emissive:0x2a2a2a}),GREY=M('#9aa3a8',IN_EMI),DARK=M('#2b2f33',IN_EMI);
 const fab=tex(64,64,(g,W,H)=>{g.fillStyle='#6f8796';g.fillRect(0,0,W,H);speckle(g,W,H,300,['#5d7482','#82a0b0'],1,.2,.5);g.fillStyle='#c9ced3';g.fillRect(0,0,W,3);});const PANEL=TM(fab,IN_EMI);
 const scr=tex(128,80,(g,W,H)=>{g.fillStyle='#dfeaf5';g.fillRect(0,0,W,H);g.fillStyle='#2f6fd6';g.fillRect(0,0,W,10);g.fillStyle='#9ab';for(let y=16;y<H-4;y+=7){g.fillRect(6,y,R(40,110),3);}g.fillStyle='#3a8f5a';g.fillRect(W-30,20,20,30);},false);
 const SCRM=new THREE.MeshBasicMaterial({map:scr});
 window.OFFICE_DESKS=[];
 const cubicle=(x,z,boss)=>{const w=1.5,d=0.75,ph=1.25;
  boxR(x-w/2,x+w/2,z-d/2,z+d/2,0.74,0.04,DK,{});boxR(x+w/2-0.45,x+w/2-0.05,z-d/2+0.05,z+d/2-0.05,0.15,0.55,GREY,{cast:false});
  boxR(x-w/2-0.08,x+w/2+0.08,z-d/2-0.08,z-d/2,0.15,ph,PANEL,{});for(const s of[-1,1])boxR(x+s*(w/2+0.04)-0.04,x+s*(w/2+0.04)+0.04,z-d/2-0.08,z+d/2+0.35,0.15,ph,PANEL,{});
  boxR(x-w/2-0.1,x+w/2+0.1,z-d/2-0.1,z-d/2+0.02,0.15+ph,0.04,M('#c9ced3'),{cast:false});
  boxR(x-0.05,x+0.05,z-d/2+0.12,z-d/2+0.2,0.78,0.22,DARK,{cast:false});boxR(x-0.3,x+0.3,z-d/2+0.15,z-d/2+0.19,0.97,0.36,DARK,{cast:false});vplane(x,1.15,z-d/2+0.195,0.54,0.31,SCRM,0);
  boxR(x-0.22,x+0.22,z-0.02,z+0.12,0.78,0.02,DARK,{cast:false});boxR(x+0.3,x+0.6,z-0.25,z+0.05,0.78,R(0.03,0.14),M('#fafafa',IN_EMI),{cast:false});
  cyl(x-0.5,0.78,z-0.1,0.04,0.035,0.09,M(pick(['#e74c3c','#ffffff','#3498db','#f1c40f']),IN_EMI),8);
  vplane(x-0.45,1.05,z-d/2+0.005,0.3,0.22,M(pick(['#fff4c2','#ffd1dc','#d4f1ff'])),0);
  if(boss){boxR(x-0.25,x+0.25,z+0.22,z+0.32,0.78,0.11,M('#7a5a3c',IN_EMI),{cast:false});vplane(x,0.84,z+0.325,0.48,0.1,signMat('學務主任','#7a5a3c','#f3e3b0',false,0.25),0);}
  const cz=z+d/2+0.5;boxR(x-0.25,x+0.25,cz-0.24,cz+0.24,0.44,0.08,M('#2d3a4a',IN_EMI),{cast:false});boxR(x-0.24,x+0.24,cz+0.18,cz+0.26,0.52,0.5,M('#2d3a4a',IN_EMI),{cast:false});cyl(x,0.15,cz,0.03,0.03,0.3,M('#777'),6);
  addCol(x-w/2-0.1,z-d/2-0.1,x+w/2+0.1,z+d/2);OFFICE_DESKS.push([x,cz,Math.PI,boss]);};
 const XS=[7.1,9.5,11.9,16.4,18.8];for(const x of XS)cubicle(x,-311.0,false);for(const x of XS)cubicle(x,-315.3,x===18.8);
 // 檔案櫃、獎盃櫃、行事曆白板、時鐘
 const cab=tex(128,256,(g,W,H)=>{g.fillStyle='#b9c0c4';g.fillRect(0,0,W,H);for(let i=0;i<4;i++){g.fillStyle='#a3abb0';g.fillRect(6,8+i*62,W-12,54);g.fillStyle='#6b7378';g.fillRect(W/2-14,28+i*62,28,6);g.fillStyle='#fff';g.fillRect(W/2-12,14+i*62,24,10);}},false);
 for(const z of[-318.0,-317.05])boxR(x1+0.3,x1+0.85,z,z+0.92,0.15,1.75,[TM(cab,IN_EMI),GREY,GREY,GREY,GREY,GREY],{col:1});
 boxR(7.0,12.6,z1+0.05,z1+0.55,0.15,2.05,[DK,DK,DK,M('#ddd'),GLASS_CLEAR,DK],{col:1});
 for(const y of[0.2,0.85,1.45])boxR(7.05,12.55,z1+0.08,z1+0.5,y,0.03,DK,{cast:false});boxR(7.0,12.6,z1+0.05,z1+0.55,2.2,0.06,DK,{cast:false});
 for(const y of[0.23,0.88,1.48])for(let x=7.4;x<12.4;x+=R(0.42,0.62)){const h=R(0.18,0.5),s=R(0.7,1.2);
  if(rnd()<0.7){cyl(x,y,z1+0.3,0.07*s,0.05*s,0.04,M('#3b2f25'),8);cyl(x,y+0.04,z1+0.3,0.025,0.03,h*0.55,GOLD,8);cyl(x,y+0.04+h*0.55,z1+0.3,0.09*s,0.04*s,h*0.45,GOLD,10);}
  else{boxR(x-0.12,x+0.12,z1+0.12,z1+0.16,y,0.3,M('#7a5a3c'),{cast:false});boxR(x-0.09,x+0.09,z1+0.161,z1+0.17,y+0.06,0.18,GOLD,{cast:false});}}
 vplane(9.8,2.45,z1+0.08,2.6,0.4,signMat('榮譽榜','#b23a48','#fff',false,0.25),0);
 const wb=tex(512,256,(g,W,H)=>{g.fillStyle='#fbfbf8';g.fillRect(0,0,W,H);g.fillStyle='#1f4f8a';g.font=`900 30px ${FONT}`;g.fillText('本週行事曆',18,38);g.strokeStyle='#bbb';g.lineWidth=2;
  const days=['一','二','三','四','五'],ev=['朝會','導護交接','防災演練','校慶籌備會','健康操'];for(let i=0;i<5;i++){const y=64+i*38;g.strokeRect(16,y,W-32,34);g.fillStyle='#222';g.font=`700 22px ${FONT}`;g.fillText(`週${days[i]}`,26,y+25);g.fillStyle=i===2?'#d23b32':'#333';g.fillText(ev[i],100,y+25);}},false);
 boxR(14.0,18.6,z1+0.05,z1+0.12,1.05,1.45,M('#c8ccd0'),{cast:false});vplane(16.3,1.775,z1+0.125,4.5,1.35,new THREE.MeshLambertMaterial({map:wb,emissive:0x333333}),0);
 {const ct=tex(64,64,(g)=>{g.fillStyle='#fff';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.strokeStyle='#333';g.lineWidth=3;g.stroke();g.beginPath();g.moveTo(32,32);g.lineTo(32,12);g.moveTo(32,32);g.lineTo(46,36);g.stroke();},false);vplane(20.2,2.85,z1+0.07,0.45,0.45,new THREE.MeshLambertMaterial({map:ct,emissive:0x444444}),0);}
 // 廣播系統（前方西側）、影印機、飲水機、遺失物招領
 boxR(x1+0.3,x1+1.3,-309.4,-307.6,0.15,0.75,DK,{col:1});boxR(x1+0.35,x1+0.9,-309.2,-307.8,0.9,0.45,DARK,{cast:false});
 {const pt=tex(64,48,(g,W,H)=>{g.fillStyle='#202428';g.fillRect(0,0,W,H);for(let i=0;i<8;i++){g.fillStyle=i<5?'#3fd16b':'#f2b33a';g.fillRect(6+i*7,8,4,4);}g.fillStyle='#888';for(let i=0;i<6;i++){g.beginPath();g.arc(8+i*9,30,3,0,7);g.fill();}},false);vplane(x1+0.91,1.12,-308.5,1.35,0.42,new THREE.MeshBasicMaterial({map:pt}),Math.PI/2);}
 cyl(x1+1.0,0.9,-308.3,0.012,0.012,0.35,M('#333'),5);{const mic=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),M('#222'));mic.position.set(x1+1.05,1.27,-308.3);S.add(mic);}
 vplane(x1+0.32,2.1,-308.5,1.3,0.32,signMat('廣播系統','#1f4f8a','#ffffff',false,0.25),Math.PI/2);
 boxR(10.4,11.6,z2-0.95,z2-0.4,0.15,0.95,M('#e2e4e6',IN_EMI),{col:1});boxR(10.5,11.5,z2-0.9,z2-0.45,1.1,0.12,M('#cfd3d6',IN_EMI),{cast:false});
 boxR(20.0,20.55,z2-0.9,z2-0.4,0.15,1.05,M('#f2f2f2',IN_EMI),{col:1});cyl(20.27,1.2,z2-0.65,0.15,0.15,0.42,glassMat('#6fb6e8',{transparent:true,opacity:0.6,metalness:0.1}),12);
 pot(5.9,z1+0.9,'#b5683f',0.8);
 boxR(15.4,16.8,z2-0.95,z2-0.35,0.15,0.55,M('#c79a5b',IN_EMI),{col:1});
 for(let i=0;i<8;i++){const c=pick(['#3a86ff','#e63946','#2a9d8f','#ffbe0b','#6a4c93','#222']);if(i%3===0)cyl(R(15.6,16.6),0.7,R(z2-0.85,z2-0.45),0.05,0.05,0.22,M(c),8);else{const xa=R(15.5,16.4);boxR(xa,xa+0.3,z2-0.85,z2-0.5,0.7,R(0.06,0.15),M(c),{cast:false});}}
 vplane(16.1,1.2,z2-0.32,1.2,0.3,signMat('遺失物招領','#fff4c2','#b23a48',false,0.25),Math.PI);
 // ===== 往地下室的樓梯（進門右手邊）=====
 const S2=STAIR,n=28,run=(S2.zTop-S2.zBot)/n,rise=(0.15-S2.yBot)/n,STP=M('#bdb6a8'),NOSE=M('#e1b12c');
 for(let i=0;i<n;i++){const za=S2.zTop-run*(i+1),zb=S2.zTop-run*i,h=0.15-rise*(i+1);boxR(S2.x1,S2.x2,za,zb,S2.yBot-0.2,h-S2.yBot+0.2,STP,{cast:false});boxR(S2.x1,S2.x2,zb-0.05,zb,h-0.02,0.025,NOSE,{cast:false});walkRects.unshift([S2.x1,za,S2.x2,zb,h]);}
 for(const[a,b]of[[S2.x1-0.2,S2.x1],[S2.x2,S2.x2+0.2]])boxR(a,b,S2.zBot,S2.zTop,S2.yBot-0.2,-S2.yBot+0.35,M('#e8e2d2',IN_EMI),{block:1});
 for(let z=S2.zTop;z>=S2.zBot-0.01;z-=1.4)cyl(S2.x1-0.08,0.15,z,0.025,0.025,1.0,M('#c0c4c8'),6);boxR(S2.x1-0.12,S2.x1-0.04,S2.zBot,S2.zTop,1.1,0.06,M('#c0c4c8'),{cast:false});addCol(S2.x1-0.15,S2.zBot,S2.x1,S2.zTop);
 vplane(S2.x1-0.13,1.75,-310.4,1.8,0.42,signMat('↓ 地下室 器材室','#2f8f5b','#ffffff',false,0.3),-Math.PI/2);
 // 地下室：體育器材室（借器材）
 const BX1=5.3,BX2=24.8,BZ1_=-330.6,BZ2_=-319,BY=S2.yBot,WALL=M('#e8e2d2',{emissive:0x3a3a36});
 boxR(BX1-0.2,BX2+0.2,BZ1_-0.2,BZ2_,BY-0.25,0.25,M('#8f9a8a',{emissive:0x202020}),{cast:false});walkRects.unshift([BX1,BZ1_,BX2,BZ2_,BY]);
 const gf=tex(128,128,(g,W,H)=>{g.fillStyle='#4f7a5a';g.fillRect(0,0,W,H);speckle(g,W,H,400,['#456b4f','#5c8a67'],1.5,.2,.5);});gf.repeat.set(6,4);flat((BX1+BX2)/2,(BZ1_+BZ2_)/2,BX2-BX1,BZ2_-BZ1_,TM(gf,{emissive:0x202020}),BY+0.01);
 boxR(BX1-0.2,BX1,BZ1_,BZ2_+9.8,BY,-BY+0.15,WALL,{col:1,block:1});boxR(BX2,BX2+0.2,BZ1_,BZ2_,BY,-BY+0.15,WALL,{col:1,block:1});boxR(BX1,BX2,BZ1_-0.2,BZ1_,BY,-BY,WALL,{col:1,block:1});
 boxR(BX1,S2.x1-0.2,BZ2_,BZ2_+0.2,BY,-BY,WALL,{col:1,block:1});
 boxR(BX1-0.2,BX2+0.2,BZ1_-0.2,BZ2_+0.2,-0.12,0.12,M('#e8e4da',{emissive:0x333333}),{cast:false});
 for(const x of[9,15,21])for(const z of[-322,-327.5])boxR(x-0.6,x+0.6,z-0.3,z+0.3,-0.17,0.05,LAMP_LED,{cast:false});
 // 置物架與器材
 const SH=M('#7d848a'),BALLC={籃球:'#e8732f',排球:'#f4f4f0',足球:'#f4f4f0',躲避球:'#e04a3a'};
 const shelf=(xa,xb,z)=>{for(const y of[0.0,0.7,1.4])boxR(xa,xb,z-0.3,z+0.3,BY+0.35+y,0.04,SH,{cast:false});for(const x of[xa,xb])for(const dz of[-0.28,0.28])boxR(x-0.03,x+0.03,z+dz-0.03,z+dz+0.03,BY,2.1,SH,{cast:false});addCol(xa,z-0.3,xb,z+0.3);};
 shelf(6,12,-330.1);shelf(13,19,-330.1);
 for(const[xa,xb]of[[6,12],[13,19]])for(const y of[0.0,0.7,1.4])for(let x=xa+0.25;x<xb-0.2;x+=0.42){const t=pick(Object.keys(BALLC));const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,8),M(BALLC[t]));b.position.set(x,BY+0.56+y,-330.1+R(-0.1,0.1));S.add(b);}
 for(const[x,z]of[[7,-322],[8.8,-322]]){boxR(x-0.6,x+0.6,z-0.4,z+0.4,BY+0.15,0.03,SH,{cast:false});for(const sx of[-0.6,0.6])for(const sz of[-0.4,0.4])cyl(x+sx,BY,z+sz,0.02,0.02,1.0,SH,4);
  for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,8),M(i%2?'#e8732f':'#f4f4f0'));b.position.set(x+R(-0.4,0.4),BY+0.38+R(0,0.5),z+R(-0.25,0.25));S.add(b);}addCol(x-0.65,z-0.45,x+0.65,z+0.45);}
 for(let i=0;i<5;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(0.17,0.38,8),M('#ff7a1a'));c.position.set(11,BY+0.19+i*0.09,-321.4);S.add(c);}
 for(let i=0;i<6;i++){const h=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.02,5,20),M(['#e63946','#f2c12e','#2f74d0','#2fa36b','#7d4ea3','#ff7aa2'][i]));h.position.set(BX2-0.06,BY+1.2,-328+i*0.18);h.rotation.y=Math.PI/2;S.add(h);}
 for(let i=0;i<4;i++)boxR(13+i*0.02,15,-322.4-i*0.0,-321.2,BY+i*0.12,0.11,M('#2f6fd6'),{col:i===3});
 for(let i=0;i<5;i++){const r=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.015,4,12),M(pick(['#e63946','#2f74d0','#f2c12e'])));r.position.set(BX1+0.05,BY+1.1,-324+i*0.4);r.rotation.y=Math.PI/2;S.add(r);}
 // 借用櫃台
 boxR(19.5,22.4,-323.4,-322.7,BY,1.0,[DK,DK,M('#d9cfb8'),DK,DK,DK],{col:1});boxR(19.6,20.4,-323.3,-322.8,BY+1.0,0.03,M('#fafafa'),{cast:false});
 vplane(20.95,BY+1.85,BZ1_+0.21,3.2,0.6,signMat('體育器材室','#2f8f5b','#ffffff',false,0.35),0);
 const rule=tex(256,256,(g,W,H)=>{g.fillStyle='#fffbe8';g.fillRect(0,0,W,H);g.fillStyle='#2f8f5b';g.font=`900 26px ${FONT}`;g.fillText('借用須知',16,36);g.fillStyle='#333';g.font=`600 18px ${FONT}`;['1. 填寫借用登記簿','2. 下課前歸還','3. 器材要愛惜','4. 用完放回原位'].forEach((t,i)=>g.fillText(t,20,80+i*36));},false);
 vplane(BX1+0.01,BY+1.4,-326,1.4,1.4,new THREE.MeshLambertMaterial({map:rule,emissive:0x333333}),Math.PI/2);
 addLight(15,-0.6,-325,'#eef3ff',8,'wall');
 mapRects.push([x1,z1,x2,z2,'#d8ceb0']);}

{const t=tex(512,96,(g,W,H)=>{g.fillStyle='#e85b8a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font=`900 52px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('歡迎蒞臨 五華國小',W/2,H/2+2);},false);
 vplane(0,5.0,BZ2+0.03,11,1.6,nightEmi(new THREE.MeshLambertMaterial({map:t,emissiveMap:t}),0.4),0);
 const t2=tex(512,96,(g,W,H)=>{g.fillStyle='#1f6b4a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font=`900 50px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('快樂學習 ‧ 健康成長',W/2,H/2+2);},false);
 vplane(0,4.1,BZ1-2.45,5.6,0.9,new THREE.MeshLambertMaterial({map:t2,emissive:0x222222}),Math.PI);
 vplane(-45.03,2.9,-283,6,0.7,signMat('附設幼兒園','#ffffff','#d0533c',false,0.5),-Math.PI/2);}
// 正面入口：綠色雨遮、彩色飾帶、兩側弧形坡道、樓梯間、紅色飾板、太陽能板
{// 穿堂正面（照片）：白色小磁磚的三個弧形拱、上面紅紫色布條
 const ZF=BZ2+5.4,ZB=BZ2+6.0;boxR(-13.2,13.2,BZ2,ZB,5.45,0.3,M('#e9e6dc'),{});
 {const s=new THREE.Shape();const b0=3.05;s.moveTo(-13.2,5.45);s.lineTo(13.2,5.45);s.lineTo(13.2,b0);
  for(const[a,b]of[[12.7,4.55],[3.95,-3.95],[-4.55,-12.7]]){s.lineTo(a,b0);s.lineTo(a,3.35);s.quadraticCurveTo((a+b)/2,4.85,b,3.35);s.lineTo(b,b0);}
  s.lineTo(-13.2,b0);s.closePath();const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:ZB-ZF,bevelEnabled:false,curveSegments:16}),WTILE);m.position.z=ZF;m.castShadow=true;S.add(m);}
 for(const x of[-12.95,-4.25,4.25,12.95])boxR(x-0.3,x+0.3,ZF,ZB,0.15,2.95,WTILE,{col:1,block:1});
 const bn=tex(1024,48,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#e0457b');gr.addColorStop(0.35,'#c43a6e');gr.addColorStop(0.5,'#7b3d8f');gr.addColorStop(0.65,'#c43a6e');gr.addColorStop(1,'#e0457b');g.fillStyle=gr;g.fillRect(0,0,W,H);
  g.fillStyle='#fff';g.font=`900 26px ${FONT}`;g.textBaseline='middle';const it=[['閱讀','教育部閱讀磐石學校'],['藝術','教育部藝術教育貢獻學校'],['雙語','新北市雙語實驗學校']];
  it.forEach(([a,b],i)=>{const x=20+i*340;g.fillStyle='#fff';g.beginPath();g.arc(x+22,H/2,20,0,7);g.fill();g.fillStyle='#c43a6e';g.font=`900 16px ${FONT}`;g.fillText(a,x+6,H/2);g.fillStyle='#fff';g.font=`900 26px ${FONT}`;g.fillText(b,x+50,H/2+1);});},false);
 boxR(-12.4,12.4,ZB-0.08,ZB,5.75,0.75,M('#ddd'),{cast:false});vplane(0,6.12,ZB+0.01,24.6,0.72,TM(bn),0);
 // 一心樓頂端：綠色山牆板＋金色校名
 {const F=BZ2+0.32;boxR(-11.5,11.5,BZ2,F,TOPY-1.5,2.35,M('#8fb39a'),{});const sh=new THREE.Shape();sh.moveTo(-11.5,0);sh.lineTo(11.5,0);sh.lineTo(0,1.6);sh.closePath();const tg=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.3,bevelEnabled:false}),M('#8fb39a'));tg.position.set(0,TOPY+0.85,BZ2+0.02);S.add(tg);
  const gt=tex(1024,96,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#d9b04a';g.font=`900 74px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('新 北 市 三 重 區 五 華 國 民 小 學',W/2,H/2+4);},false);
  vplane(0,TOPY-0.3,F+0.01,21,1.95,new THREE.MeshLambertMaterial({map:gt,transparent:true,depthWrite:false}),0);
  for(const x of[-14.5,14.5])boxR(x-0.6,x+0.6,BZ2,BZ2+0.25,3.6,TOPY-3.6,M('#e2b84a'),{cast:false});}

 const rampM=M('#e6ddc0'),rampF=M('#cfc7b1');
 for(const sx of[-1,1]){for(const r of[3.4,1.9]){const t=new THREE.Mesh(new THREE.TorusGeometry(r,0.15,6,24,Math.PI),rampM);t.rotation.x=Math.PI/2;t.position.set(sx*18,0.85,BZ2);t.castShadow=true;S.add(t);}
  const ring=new THREE.Mesh(new THREE.RingGeometry(1.9,3.4,24,1,0,Math.PI),rampF);ring.rotation.x=Math.PI/2;ring.position.set(sx*18,0.55,BZ2);S.add(ring);}
 for(const[x1,z1]of[[-45,BZ2-6],[35,BZ2-6],[-45,-331],[35,-331],[-29,-269],[19,-269]])boxR(x1,x1+6,z1,z1+6,TOPY,3.6,M('#e3dbc3'),{});
 const red=tex(128,128,(g,W,H)=>{g.fillStyle='#ebe4cc';g.fillRect(0,0,W,H);for(let y=10;y<H;y+=26){g.fillStyle='#d23b32';g.fillRect(8,y,W-16,9);}},false);
 {const F=FX(41,1);fb(F,-211.6,-198.4,4.3,12.6,0,0.12,SCH_PLAIN,{});for(let k=0;k<10;k++)fb(F,-211.2,-198.8,4.75+k*1.2,0.34,0.12,0.5,SCH_RED,{});for(const u of[-211.4,-198.6])fb(F,u-0.2,u+0.2,4.3,12.6,0,0.55,SCH_RED,{});}
 const pv=M('#1f2c46');for(let x=1;x<24;x+=2.3)addBox(x,TOPY+0.5,-263,2.0,0.08,9,pv,{rx:0.25,cast:false});
}

const ROOMS=[
 {x1:-25,name:'三年二班',subj:'國語',board:['國語  第八課','秋天的樹葉','落葉 飄 飄 飄','生字：楓 黃 飄 落']},
 {x1:15,name:'五年二班',subj:'英語',board:['English  Unit 4','Apple  蘋果','Banana  香蕉','How are you?  I\'m fine.']}];
function doorPlate(x,name){const m=signMat(name,'#ffffff','#1f4f8a',false,0.3);vplane(x,2.95,CZ-0.75,1.1,0.26,m,Math.PI/2);vplane(x+0.01,2.95,CZ-0.75,1.1,0.26,m,-Math.PI/2);}
function wallZ(x1,x2,z1,z2,matIn,matOut,isNorth){const mats=isNorth?[ME_PLAIN,ME_PLAIN,M('#ddd'),M('#ddd'),matIn,matOut]:[ME_PLAIN,ME_PLAIN,M('#ddd'),M('#ddd'),matOut,matIn];boxR(x1,x2,z1,z2,0.15,3.45,mats,{tu:2.5,tv:3.6,col:1,block:1});}
boxR(-29,-25,CZ,BZ2,0.15,3.45,[ME_PLAIN,ME_PLAIN,M('#ddd'),M('#ddd'),ME_GF,ME_CORR],{tu:2.5,tv:3.6,col:1,block:1});doorPlate(-27.5,'樓梯');
const classrooms=[];
const DESK=TM(T_WOOD,IN_EMI),LEG=M('#5b6770',IN_EMI);
for(const r of ROOMS){const x1=r.x1,x2=x1+10,zc=(CZ+BZ2)/2;
 wallZ(x1,x2,BZ2-0.3,BZ2,MI_WIN,ME_GF,false);
 for(const[a,b]of[[x1,x1+0.8],[x1+2.0,x2-2.0],[x2-0.8,x2]])wallZ(a,b,CZ,CZ+0.3,MI_WIN,ME_CORR,true);
 for(const[a,b]of[[x1+0.8,x1+2.0],[x2-2.0,x2-0.8]])boxR(a,b,CZ,CZ+0.3,2.35,1.25,M('#e6ddc0'),{cast:false,block:1});
 boxR(x1,x1+0.15,CZ,BZ2,0.15,3.45,[MI_PLAIN,ME_PLAIN,M('#ddd'),M('#ddd'),MI_PLAIN,MI_PLAIN],{tu:2.5,tv:3.6,col:1,block:1});
 boxR(x2-0.15,x2,CZ,BZ2,0.15,3.45,[ME_PLAIN,MI_PLAIN,M('#ddd'),M('#ddd'),MI_PLAIN,MI_PLAIN],{tu:2.5,tv:3.6,col:1,block:1});
 doorPlate(x1+0.4,r.name);win3(FZ(CZ,-1),(x1+x2)/2,1.3,4.6,1.3,{mull:3});
 const ft=T_TERRAZZO.clone();ft.needsUpdate=true;ft.repeat.set(4,4);flat((x1+x2)/2,zc,9.7,11.7,TM(ft,{emissive:0x262626}),0.16);
 const bt=tex(512,200,(g,W,H)=>{g.fillStyle='#2f5a45';g.fillRect(0,0,W,H);speckle(g,W,H,400,['#fff'],1.5,.03,.08);g.fillStyle='rgba(255,255,255,.08)';for(let i=0;i<5;i++)g.fillRect(R(0,W),R(0,H),R(40,120),R(8,20));
  g.fillStyle='#f4f1e6';g.textBaseline='top';g.font=`700 30px ${FONT}`;g.fillText(r.board[0],20,14);g.font=`700 34px ${FONT}`;for(let i=1;i<r.board.length;i++)g.fillText(r.board[i],44,20+i*44);
  g.font=`500 18px ${FONT}`;g.fillStyle='#ffd27a';g.fillText('11月7日  值日生：12號',W-210,H-30);},false);
 boxR(x1+0.15,x1+0.25,zc-3.5,zc+3.5,1.0,1.85,M('#c9ccd0',IN_EMI),{cast:false});vplane(x1+0.26,1.92,zc-2.25,2.2,1.6,new THREE.MeshLambertMaterial({map:bt,emissive:0x2a2a2a}),Math.PI/2);{const bt2=tex(256,200,(g,W,H)=>{g.fillStyle='#2f5a45';g.fillRect(0,0,W,H);speckle(g,W,H,200,['#fff'],1.5,.03,.08);g.fillStyle='#f4f1e6';g.font=`700 22px ${FONT}`;g.textBaseline='top';g.fillText('今日作業',14,12);g.font=`500 18px ${FONT}`;['1. 數習 P.32','2. 國語圈詞','3. 帶水彩'].forEach((t,i)=>g.fillText(t,20,52+i*34));},false);vplane(x1+0.26,1.92,zc+2.25,2.2,1.6,new THREE.MeshLambertMaterial({map:bt2,emissive:0x2a2a2a}),Math.PI/2);const sc=tex(256,160,(g,W,H)=>{g.fillStyle='#e9eef5';g.fillRect(0,0,W,H);g.fillStyle='#2a4f8a';g.fillRect(0,0,W,18);g.fillStyle='#1d2430';g.fillRect(8,26,110,126);g.fillStyle='#9fe3a0';for(let i=0;i<7;i++)g.fillRect(14,34+i*16,R(40,95),5);g.fillStyle='#fff';g.fillRect(126,26,122,126);g.fillStyle='#c7d6ea';for(let i=0;i<8;i++)g.fillRect(132,32+i*15,110,9);},false);boxR(x1+0.2,x1+0.3,zc-1.12,zc+1.12,1.05,1.5,M('#202326',IN_EMI),{cast:false});vplane(x1+0.31,1.8,zc,2.1,1.36,new THREE.MeshBasicMaterial({map:sc,color:'#dfe6ee'}),Math.PI/2);}
 {const ct=tex(64,64,(g)=>{g.fillStyle='#fff';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.strokeStyle='#333';g.lineWidth=3;g.stroke();g.beginPath();g.moveTo(32,32);g.lineTo(32,14);g.moveTo(32,32);g.lineTo(44,38);g.stroke();},false);vplane(x1+0.17,3.05,zc,0.45,0.45,new THREE.MeshLambertMaterial({map:ct,emissive:0x444444}),Math.PI/2);}
 boxR(x1+0.15,x1+1.5,zc-3.5,zc+3.5,0.15,0.18,TM(T_WOOD,IN_EMI),{cast:false});
 boxR(x1+1.7,x1+2.4,zc-0.9,zc+0.9,0.15,0.95,TM(T_WOOD,IN_EMI),{col:1});
 const bb=tex(512,140,(g,W,H)=>{g.fillStyle='#c7955f';g.fillRect(0,0,W,H);speckle(g,W,H,800,['#8b6234','#e0b27a'],2);g.fillStyle='#fff';g.font=`900 26px ${FONT}`;g.fillText('學習園地',12,30);
  for(let i=0;i<9;i++){g.fillStyle=pick(['#fff4c2','#ffd1dc','#d4f1ff','#e1ffd4','#fff']);const x=130+i*42,y=R(8,40);g.fillRect(x,y,36,R(50,80));g.fillStyle=pick(['#e74c3c','#3498db','#2ecc71']);g.fillRect(x+6,y+8,24,10);}},false);
 vplane(x2-0.16,2.3,zc,5,1.3,new THREE.MeshLambertMaterial({map:bb,emissive:0x2a2a2a}),-Math.PI/2);
 const cub=tex(256,64,(g,W,H)=>{g.fillStyle='#d9c39b';g.fillRect(0,0,W,H);for(let i=0;i<10;i++)for(let j=0;j<2;j++){g.fillStyle='#8a6a42';g.fillRect(4+i*25,4+j*30,21,26);g.fillStyle=pick(['#e74c3c','#3498db','#f1c40f','#2ecc71','#9b59b6']);g.fillRect(6+i*25,14+j*30,17,16);}},false);
 boxR(x2-0.65,x2-0.15,zc-3.6,zc+3.6,0.15,1.1,[TM(cub,IN_EMI),M('#d9c39b'),M('#d9c39b'),M('#d9c39b'),M('#d9c39b'),M('#d9c39b')],{col:1});
 for(const z of[zc-3.5,zc,zc+3.5])for(const dx of[3,6.5]){boxR(x1+dx-0.62,x1+dx+0.62,z-0.07,z+0.07,3.3,0.05,M('#e8e8e4',IN_EMI),{cast:false});for(const o of[-0.035,0.035])boxR(x1+dx-0.6,x1+dx+0.6,z+o-0.016,z+o+0.016,3.27,0.03,LAMP_LED,{cast:false});for(const o of[-0.5,0.5])boxR(x1+dx+o-0.008,x1+dx+o+0.008,z-0.008,z+0.008,3.35,0.25,M('#aaa'),{cast:false});}for(const z of[zc-2.2,zc+2.2]){const fx=x1+4.8;boxR(fx-0.01,fx+0.01,z-0.01,z+0.01,3.0,0.6,M('#bbb'),{cast:false});boxR(fx-0.1,fx+0.1,z-0.12,z+0.08,2.85,0.18,M('#e9e9e6',IN_EMI),{cast:false});const cg=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.012,4,18),M('#cfcfcf'));cg.position.set(fx,2.9,z+0.12);S.add(cg);const bl=new THREE.Mesh(new THREE.CircleGeometry(0.2,12),new THREE.MeshLambertMaterial({color:'#e8e8e8',transparent:true,opacity:0.5,side:THREE.DoubleSide}));bl.position.copy(cg.position);S.add(bl);}{const MINT=M('#8fd3bf',IN_EMI);boxR(x1+0.15,x1+0.18,CZ+0.3,BZ2-0.3,0.15,0.85,MINT,{cast:false});boxR(x2-0.18,x2-0.15,CZ+0.3,BZ2-0.3,0.15,0.85,MINT,{cast:false});boxR(x1+0.15,x2-0.15,BZ2-0.33,BZ2-0.3,0.15,0.95,MINT,{cast:false});boxR(x1+0.15,x2-0.15,CZ+0.3,CZ+0.33,0.15,0.95,MINT,{cast:false});boxR(x1+0.18,x1+0.8,zc-5.6,zc-3.9,0.15,2.2,M('#bfe6d2',IN_EMI),{col:1,cast:false});const CUR=new THREE.MeshLambertMaterial({color:'#7fa595',emissive:0x223028,side:THREE.DoubleSide});for(const x of[x1+0.7,x1+5,x2-0.7])vplane(x,2.0,BZ2-0.36,0.7,2.5,CUR,0);for(const x of[x1+2.8,x2-2.8])vplane(x,2.1,CZ+0.36,0.5,2.3,CUR,Math.PI);}
 // 教室細節：電視、班級公約、掃具櫃、回收桶、講桌電腦
 
 vplane(x1+0.27,3.05,zc-3.7,1.5,0.42,signMat('班級公約','#fff4c2','#b23a48',false,0.2),Math.PI/2);
 boxR(x2-0.7,x2-0.15,zc+4.0,zc+5.5,0.15,1.85,M('#8aa0b0',IN_EMI),{col:1});
 [['#2f6fd6',0],['#2e9a4f',0.55],['#e8b51e',1.1]].forEach(([c,o])=>boxR(x2-1.5-o,x2-1.05-o,zc-5.5,zc-5.0,0.15,0.75,M(c,IN_EMI),{cast:false}));
 boxR(x1+1.85,x1+2.25,zc-0.35,zc+0.05,1.1,0.3,M('#222'),{cast:false});
 // 走廊鞋櫃
 {const sh=tex(256,64,(g,W,H)=>{g.fillStyle='#c9b48f';g.fillRect(0,0,W,H);for(let i=0;i<12;i++)for(let j=0;j<2;j++){g.fillStyle='#6b5434';g.fillRect(3+i*21,4+j*30,18,26);g.fillStyle=pick(['#fff','#e74c3c','#3498db','#222','#f1c40f']);g.fillRect(5+i*21,20+j*30,14,8);}},false);
  boxR(x1+2.3,x2-2.3,CZ-0.45,CZ,0.15,0.95,[M('#c9b48f'),M('#c9b48f'),M('#b8a37e'),M('#c9b48f'),M('#c9b48f'),TM(sh)],{col:1,cast:false});}
 const seats=[];
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){const dx=x1+3.4+i*1.3,dz=BZ2-2.3-j*2.4;
  boxR(dx-0.28,dx+0.28,dz-0.36,dz+0.36,0.7,0.05,DESK,{cast:false});boxR(dx-0.22,dx+0.22,dz-0.3,dz+0.3,0.15,0.55,LEG,{cast:false});
  boxR(dx+0.4,dx+0.8,dz-0.2,dz+0.2,0.47,0.05,DESK,{cast:false});boxR(dx+0.78,dx+0.83,dz-0.2,dz+0.2,0.52,0.45,DESK,{cast:false});boxR(dx+0.45,dx+0.75,dz-0.15,dz+0.15,0.15,0.32,LEG,{cast:false});
  addCol(dx-0.3,dz-0.38,dx+0.3,dz+0.38);seats.push([dx+0.6,dz]);}
 classrooms.push({r,x1,x2,zc,seats,kids:[],teacher:null,fans:[]});}
// 東翼一樓：健康中心、福利社、圖書室（面向中庭的走廊）
{const EW=28.5,EZ1=-256,EZ2=-216;
 const wallXs=(z1,z2)=>boxR(EW,EW+0.3,z1,z2,0.15,3.45,[MI_WIN,ME_CORR,M('#ddd'),M('#ddd'),MI_PLAIN,MI_PLAIN],{tu:2.5,tv:3.6,col:1,block:1});
 const doors=[[-221.5,-220.3],[-232.6,-230.4],[-240,-238.8],[-252,-250.8]];let z=EZ1;
 for(const[a,b]of doors.slice().sort((p,q)=>p[0]-q[0])){wallXs(z,a);boxR(EW,EW+0.3,a,b,2.35,1.25,M('#e6ddc0'),{cast:false,block:1});z=b;}wallXs(z,EZ2);
 boxR(40.7,41,EZ1,EZ2,0.15,3.45,[ME_GF,MI_WIN,M('#ddd'),M('#ddd'),MI_PLAIN,MI_PLAIN],{tu:2.5,tv:3.6,col:1,block:1});
 for(const pz of[-224,-236])boxR(EW+0.3,40.7,pz-0.15,pz+0.15,0.15,3.45,MI_PLAIN,{tu:2.5,tv:3.6,col:1,block:1});
 for(let pz=-253;pz>=-253&&pz<=-218;pz+=5)boxR(25,25.5,pz-0.25,pz+0.25,0.15,3.45,M('#e19a34'),{col:1,block:1});
 const ft=T_TERRAZZO.clone();ft.needsUpdate=true;ft.repeat.set(4,12);flat((EW+41)/2,(EZ1+EZ2)/2,12,40,TM(ft,{emissive:0x262626}),0.16);
 for(let lz=-253;lz<-217;lz+=4)boxR(33,35,lz-0.08,lz+0.08,3.5,0.06,LAMP_LED,{cast:false});
 const plate=(z,name)=>{const m=signMat(name,'#ffffff','#1f4f8a',false,0.3);vplane(EW-0.75,2.95,z,1.1,0.26,m,0);vplane(EW-0.75,2.95,z-0.01,1.1,0.26,m,Math.PI);};
 for(const[zc,w]of[[-254,2.4],[-245.4,5],[-235.7,4],[-226,5],[-218.15,2.4]])win3(FX(EW,-1),zc,1.25,w,1.3,{mull:w>3?3:2});plate(-219.6,'健康中心');plate(-229.8,'福利社');plate(-237.9,'圖書室');
 // 健康中心
 boxR(37,40.4,-219.4,-217.2,0.15,0.62,[M('#fff',IN_EMI),M('#fff',IN_EMI),M('#f4f6f8',IN_EMI),M('#ddd'),M('#fff',IN_EMI),M('#fff',IN_EMI)],{col:1});boxR(39.6,40.3,-219.1,-217.5,0.77,0.15,M('#e8eef4',IN_EMI),{cast:false});
 boxR(36.6,36.65,-219.6,-216.4,0.15,2.2,new THREE.MeshLambertMaterial({color:'#9fc6dd',emissive:0x223344,side:THREE.DoubleSide,transparent:true,opacity:.85}),{cast:false});
 boxR(30.6,31.4,-217.4,-216.6,0.15,0.08,M('#ddd'),{cast:false});cyl(31.0,0.15,-216.55,0.04,0.04,2.1,M('#bbb'),6);
 const eye=tex(128,256,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#111';let y=26;for(const s of[40,30,22,16,12,9,7,5]){for(let i=0;i<Math.floor(80/s);i++){const x=14+i*(s+8);g.save();g.translate(x+s/2,y+s/2);g.rotate(Math.floor(rnd()*4)*Math.PI/2);g.fillRect(-s/2,-s/2,s,s/5);g.fillRect(-s/2,-s/10,s,s/5);g.fillRect(-s/2,s/2-s/5,s,s/5);g.fillRect(-s/2,-s/2,s/5,s);g.restore();}y+=s+12;}},false);
 vplane(34,1.6,-223.83,0.6,1.2,new THREE.MeshLambertMaterial({map:eye,emissive:0x333333}),0);
 boxR(39.8,40.6,-223.4,-221.4,0.15,1.8,M('#f2f2f2',IN_EMI),{col:1});vplane(39.78,1.4,-222.4,0.5,0.5,signMat('＋','#ffffff','#d23b32',false,0.2),-Math.PI/2);
 boxR(32.4,34,-221.2,-220.2,0.15,0.75,TM(T_WOOD,IN_EMI),{col:1});
 // 福利社
 boxR(31,31.9,-235.2,-225,0.15,1.0,[TM(T_WOOD,IN_EMI),TM(T_WOOD,IN_EMI),M('#e9e2d0',IN_EMI),M('#ddd'),TM(T_WOOD,IN_EMI),TM(T_WOOD,IN_EMI)],{col:1});
 const snack=tex(256,128,(g,W,H)=>{g.fillStyle='#e9e2d0';g.fillRect(0,0,W,H);for(let s=0;s<4;s++){g.fillStyle='#8b7b66';g.fillRect(0,28+s*31,W,3);for(let i=0;i<20;i++){g.fillStyle=pick(['#e9573f','#4a89dc','#f6bb42','#8cc152','#fff','#967adc','#d770ad','#37bc9b']);g.fillRect(4+i*12.6,28+s*31-R(10,22),10,R(10,22));}}},false);
 boxR(39.8,40.6,-235.4,-224.6,0.15,2.1,[M('#e9e2d0'),TM(snack,IN_EMI),M('#e9e2d0'),M('#ddd'),M('#e9e2d0'),M('#e9e2d0')],{col:1});
 const fr=tex(128,128,(g,W,H)=>{g.fillStyle='#dff3ff';g.fillRect(0,0,W,H);for(let s=0;s<3;s++)for(let i=0;i<9;i++){g.fillStyle=pick(['#f7d348','#e94e3c','#ffffff','#5cb85c','#f39c34']);g.fillRect(6+i*13,10+s*40,9,30);}g.strokeStyle='#999';g.lineWidth=4;g.strokeRect(2,2,W-4,H-4);},false);
 boxR(34.5,38.5,-235.85,-235.1,0.15,2.0,[M('#ccc'),M('#ccc'),M('#ddd'),M('#ccc'),TM(fr,{emissive:0x666666}),M('#ccc')],{col:1});
 const price=tex(512,256,(g,W,H)=>{g.fillStyle='#fffbe8';g.fillRect(0,0,W,H);g.fillStyle='#c0392b';g.font=`900 34px ${FONT}`;g.fillText('福利社 價目表',20,44);g.fillStyle='#222';g.font=`700 26px ${FONT}`;
  [['乳酸飲料',12],['鋁箔包紅茶',15],['茶葉蛋',12],['布丁',18],['飯糰',30],['小餅乾',20]].forEach(([n,p],i)=>g.fillText(`${n} ………… ${p} 元`,30+(i%2)*240,96+Math.floor(i/2)*52));g.fillStyle='#c0392b';g.font=`700 20px ${FONT}`;g.fillText('只在下課時間營業',30,H-16);},false);
 vplane(40.67,2.75,-230,4.2,1.1,new THREE.MeshLambertMaterial({map:price,emissive:0x444444}),-Math.PI/2);
 // 圖書室
 const books=tex(256,256,(g,W,H)=>{g.fillStyle='#7a5a3a';g.fillRect(0,0,W,H);for(let s=0;s<5;s++){g.fillStyle='#5e4430';g.fillRect(0,s*51+46,W,5);let x=3;while(x<W-4){const w=R(5,11);g.fillStyle=pick(['#c0392b','#2e86c1','#27ae60','#f1c40f','#8e44ad','#e67e22','#ecf0f1','#34495e','#d35400']);g.fillRect(x,s*51+6+R(0,8),w,40-R(0,8));x+=w+1;}}},false);
 const bm=TM(books,IN_EMI),sideB=M('#7a5a3a',IN_EMI);
 for(const bz of[-254.6,-251.2,-247.8,-244.4])boxR(34.5,40.4,bz,bz+0.6,0.15,2.1,[sideB,sideB,sideB,sideB,bm,bm],{col:1});
 for(const tz of[-241,-246]){boxR(31,32.2,tz-1.3,tz+1.3,0.72,0.06,TM(T_WOOD,IN_EMI),{cast:false});boxR(31.3,31.9,tz-1,tz+1,0.15,0.57,M('#8a6a42',IN_EMI),{cast:false});addCol(31,tz-1.3,32.2,tz+1.3);
  for(const[cx,dz]of[[30.5,-0.7],[30.5,0.7],[32.7,-0.7],[32.7,0.7]])boxR(cx-0.2,cx+0.2,tz+dz-0.2,tz+dz+0.2,0.15,0.32,TM(T_WOOD,IN_EMI),{cast:false});}
 boxR(32.2,33.6,-237.6,-236.6,0.15,0.85,TM(T_WOOD,IN_EMI),{col:1});vplane(36,2.9,-236.14,4,0.6,signMat('閱讀 好好玩','#2e7d4f','#fff',false,0.2),0);
 // 東翼走廊盡頭飲水機、洗手台
 boxR(28.0,28.5,-255.4,-254.6,0.15,1.05,M('#c8ccd0'),{col:1});boxR(27.9,28.5,-250,-246,0.15,0.85,M('#e8e8e8'),{col:1});
}
for(let x=-27.5;x<=22.5;x+=5){if(Math.abs(x)<15)continue;boxR(x-0.25,x+0.25,BZ1,BZ1+0.5,0.15,3.45,M('#e19a34'),{col:1,block:1});}
// 穿堂（仁義門進來）：粉紅磁磚柱與彩繪藤蔓、白色小磁磚牆、「希望之牆」鯨魚拼貼、樂高小火車展示櫃、馬賽克牆
{const Z1=BZ1,Z2=BZ2;
 const wt=tex(128,128,(g,W,H)=>{g.fillStyle='#f4f2ec';g.fillRect(0,0,W,H);g.fillStyle='#d6d2c8';for(let i=0;i<=W;i+=16){g.fillRect(i,0,1.5,H);g.fillRect(0,i,W,1.5);}});wt.repeat.set(11.7/1.2,3.3/1.2);
 for(const[x,ry]of[[-14.98,Math.PI/2],[14.98,-Math.PI/2]])vplane(x,1.8,(CZ+Z2)/2,11.7,3.3,new THREE.MeshLambertMaterial({map:wt,emissive:0x1a1a1a}),ry);
 const ft=T_TERRAZZO.clone();ft.needsUpdate=true;ft.repeat.set(9,5);flat(0,(Z1+Z2)/2,29.96,16,TM(ft,{emissive:0x222222}),0.161);
 const wd=tex(256,256,(g,W,H)=>{g.fillStyle='#8a5a34';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=32){g.fillStyle=pick(['#94603a','#7f5230','#9a6840']);g.fillRect(0,y+2,W,28);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y,W,2);}});wd.repeat.set(6,4);
 {const c=new THREE.Mesh(new THREE.PlaneGeometry(30,16),new THREE.MeshLambertMaterial({map:wd,emissive:0x221810}));c.rotation.x=Math.PI/2;c.position.set(0,6.95,(Z1+Z2)/2);S.add(c);}
 // 粉紅柱＋藤蔓
 const pk=tex(128,512,(g,W,H)=>{g.fillStyle='#f0b7bf';g.fillRect(0,0,W,H);g.fillStyle='#e3a2ab';for(let i=0;i<=W;i+=16)g.fillRect(i,0,1.5,H);for(let y=0;y<=H;y+=16)g.fillRect(0,y,W,1.5);
  g.strokeStyle='#2f7a3a';g.lineWidth=5;g.beginPath();for(let y=H;y>=0;y-=4){const x=W/2+Math.sin(y/38)*34;y===H?g.moveTo(x,y):g.lineTo(x,y);}g.stroke();
  for(let y=H-20;y>10;y-=26){const x=W/2+Math.sin(y/38)*34,s=y%52<26?1:-1;g.fillStyle=pick(['#3e9a4a','#5cb85c','#2f7a3a']);g.beginPath();g.ellipse(x+s*14,y,13,6,s*0.5,0,7);g.fill();}});
 const PK=new THREE.MeshLambertMaterial({map:pk,emissive:0x2a1a1a});
 for(const x of[-9.6,-3.3,3.3,9.6])for(const z of[-200.6,-209.4]){const zz=z<-205?-210.2:z;boxR(x-0.62,x+0.62,zz-0.62,zz+0.62,0.15,6.8,PK,{col:1,block:1});boxR(x-0.66,x+0.66,zz-0.66,zz+0.66,0.15,0.18,M('#c98a92'),{cast:false});}
 for(const[x,c]of[[-6,'#c0392b'],[-2,'#3f8f5a'],[2,'#c0392b'],[6,'#3f8f5a']])flat(x,-202.6,0.1,11,PAINT(c),0.168);
 boxR(10.24,10.3,-209.0,-207.4,2.9,0.95,M('#1a1a1c'),{cast:false});
 // 希望之牆（鯨魚，由許多彩色紙鶴拼成）
 const wh=tex(1024,320,(g,W,H)=>{g.fillStyle='#111';g.fillRect(0,0,W,H);
  const inWhale=(x,y)=>{const cx=470,cy=170;const dx=(x-cx)/360,dy=(y-cy)/105;const body=dx*dx+dy*dy<1&&!(x>780&&Math.abs(y-cy)>40);const tail=x>760&&x<930&&Math.abs(y-(cy-30-(x-760)*0.55))<30+(x-760)*0.25;const tail2=x>760&&x<930&&Math.abs(y-(cy+30+(x-760)*0.45))<20+(x-760)*0.18;return body||tail||tail2;};
  for(let i=0;i<5200;i++){const x=R(80,960),y=R(40,300);if(!inWhale(x,y))continue;g.fillStyle=pick(['#f4d35e','#ee964b','#f95738','#0d3b66','#5fa8d3','#9bc53d','#e9f5db','#c77dff','#ffffff','#ffadad']);g.beginPath();g.ellipse(x,y,R(5,8),R(3,5),R(0,3),0,7);g.fill();}
  g.fillStyle='#111';g.beginPath();g.arc(300,190,12,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(298,186,4,0,7);g.fill();
  g.strokeStyle='#111';g.lineWidth=6;g.beginPath();g.moveTo(130,215);g.quadraticCurveTo(300,250,470,232);g.stroke();
  g.fillStyle='#c9b58a';g.font=`700 44px ${FONT}`;['希','望','之','牆'].forEach((c,i)=>g.fillText(c,960,70+i*56));},false);
 boxR(-15,-14.86,-209.2,-200.8,1.2,2.2,M('#6b4a32'),{cast:false});vplane(-14.855,2.3,-205,8.1,2.05,new THREE.MeshLambertMaterial({map:wh,emissive:0x202020}),Math.PI/2);
 // 樂高小火車展示櫃（牆下）
 {const RED=M('#d8342a'),YEL=M('#f2c12e'),BLU=M('#2f6fd6'),BLK=M('#222');
  boxR(-14.9,-14.1,-203.2,-201.0,0.15,0.9,RED,{col:1});boxR(-14.85,-14.15,-202.2,-201.0,1.05,0.55,YEL,{});cyl(-14.5,1.05,-202.8,0.18,0.18,0.5,BLK,10);
  for(const z of[-201.3,-202.9])for(const x of[-14.92,-14.08]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.08,12),BLK);w.rotation.z=Math.PI/2;w.position.set(x,0.37,z);S.add(w);}
  for(let k=0;k<3;k++){const za=-203.5-k*1.9,zb=za-1.7;boxR(-14.9,-14.1,zb,za,0.15,0.35,RED,{col:1});boxR(-14.88,-14.12,zb+0.05,za-0.05,0.5,0.75,M('#f6f1e4'),{});
   vplane(-14.11,0.88,(za+zb)/2,1.5,0.6,TM(tex(128,64,(g,W,H)=>{g.fillStyle='#2b2f33';g.fillRect(0,0,W,H);for(let i=0;i<10;i++){g.fillStyle=pick(['#f4d35e','#ee964b','#5fa8d3','#9bc53d','#ffadad','#fff']);g.fillRect(R(4,W-20),R(4,H-20),R(8,16),R(8,16));}},false),{emissive:0x333333}),Math.PI/2);
   boxR(-14.95,-14.05,zb-0.02,za+0.02,1.25,0.12,k%2?BLU:YEL,{});for(let i=0;i<4;i++){const st=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.05,8),k%2?BLU:YEL);st.position.set(-14.5+(i%2?0.2:-0.2),1.4,(za+zb)/2+(i<2?0.4:-0.4));S.add(st);}
   for(const z of[za-0.3,zb+0.3])for(const x of[-14.92,-14.08]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.06,10),BLK);w.rotation.z=Math.PI/2;w.position.set(x,0.3,z);S.add(w);}}}
 // 馬賽克牆（東側）：兩個小朋友舉著牌子
 const mo=tex(1024,320,(g,W,H)=>{for(let y=0;y<H;y+=10)for(let x=0;x<W;x+=10){const sky=y<H*0.55;g.fillStyle=sky?pick(['#7fb7e0','#8cc4ea','#6aa8d6','#a9d3ef']):pick(['#f4d35e','#f6c445','#e9b23a','#9bc53d','#e07a5f']);g.fillRect(x,y,9,9);}
  for(let x=0;x<W;x+=60){g.fillStyle='#ffffff';g.beginPath();g.arc(x+30,40+Math.sin(x)*10,22,0,7);g.fill();}
  const kid=(cx,shirt,txt)=>{g.fillStyle='#f3c9a8';g.beginPath();g.arc(cx,120,34,0,7);g.fill();g.fillStyle='#2b2119';g.beginPath();g.arc(cx,108,36,Math.PI,0);g.fill();g.fillStyle=shirt;g.fillRect(cx-34,152,68,90);g.fillStyle='#1f6b4a';g.fillRect(cx-30,242,60,40);
   g.fillStyle='#c0392b';g.fillRect(cx-70,170,140,46);g.fillStyle='#fff';g.font=`900 30px ${FONT}`;g.textAlign='center';g.fillText(txt,cx,204);g.fillStyle='#222';g.beginPath();g.arc(cx-12,122,4,0,7);g.arc(cx+12,122,4,0,7);g.fill();};
  kid(330,'#dcefe3','五華國小');kid(690,'#dcefe3','歡迎你');},false);
 vplane(14.865,1.95,-205,9.0,2.8,new THREE.MeshLambertMaterial({map:mo,emissive:0x202020}),-Math.PI/2);boxR(14.86,15,-209.6,-200.4,0.15,0.35,M('#c0392b'),{cast:false});
 for(const x of[-9,0,9])for(const z of[-200,-205,-210])boxR(x-1,x+1,z-0.08,z+0.08,6.86,0.06,LAMP_LED,{cast:false});for(const x of[-9,0,9])addLight(x,6.4,-205,'#eef3ff',5,'wall');
 // 舞台背景：日出馬賽克牆＋上方黑色電子看板
 {const mt=tex(2048,360,(g,W,H)=>{g.fillStyle='#ece4d2';g.fillRect(0,0,W,H);const cx=W*0.5,cy=H*1.05,T=6;
   const bands=[['#e39a3a','#f0b54e','#d9822e'],['#f3d27a','#f6e2a0','#e9c25e'],['#7f9fd6','#9db8e6','#6a8cc8'],['#e39a3a','#f0b54e','#cf7b33'],['#f3d27a','#f6e2a0','#ead08a'],['#7f9fd6','#a9c1ea','#6f90cc']];
   for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T){const dx=x-cx,dy=y-cy;const a=Math.atan2(dy,dx),r=Math.hypot(dx,dy);let col;
    const wav=Math.sin(a*26+r*0.02)*0.04;const k=Math.floor(((a+Math.PI)/Math.PI)*16+wav*16)%2;const bi=Math.floor((r/90+Math.sin(a*9)*0.6))%bands.length;
    if(y>H*0.78+Math.sin(x*0.012)*14)col=pick(['#8fb36a','#a4c27c','#7d9a5c','#b9d18f']);else if(r<120)col=pick(['#d62828','#e63946','#c1121f']);else if(k)col=pick(bands[(bi+6)%bands.length]);else col=Math.random()<0.7?pick(['#efe7d4','#f4eee0','#e6dcc6']):pick(bands[bi]);
    g.fillStyle=col;g.fillRect(x,y,T-1,T-1);}
   g.fillStyle='rgba(120,100,80,.25)';for(let x=0;x<W;x+=T)g.fillRect(x+T-1,0,1,H);},false);
  const WW=M('#e9e3d3');boxR(-9,9,-208.4,-208.0,0.15,3.05,[WW,WW,M('#cfc9ba'),WW,TM(mt),WW],{col:1,block:1});
  const led=tex(512,64,(g,W,H)=>{g.fillStyle='#0b0b0d';g.fillRect(0,0,W,H);g.fillStyle='#ff5a2a';g.font=`900 34px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('歡迎光臨五華國小 ★ 祝大家學習愉快',W/2,H/2+2);},false);
  boxR(-6.6,6.6,-208.36,-208.06,4.3,1.6,M('#141416'),{});vplane(0,5.1,-208.04,13,1.45,new THREE.MeshBasicMaterial({map:led}),0);for(const x of[-5.5,5.5])boxR(x-0.03,x+0.03,-208.24,-208.18,5.9,1.05,M('#555'),{cast:false});}
 // 正面（往仁義街）兩邊的牆，中間全開
 for(const[a,b]of[[-15,-13],[13,15]])boxR(a,b,Z2-0.3,Z2,0.15,3.45,[SCH_PLAIN,SCH_PLAIN,M('#ddd'),M('#ddd'),SCH_PLAIN,SCH_PLAIN],{col:1,block:1});
 // 收起來的鐵捲門柵（往中庭那側）
 for(let i=0;i<8;i++)boxR(14.3+i*0.07,14.33+i*0.07,-212.9,-212.6,0.15,2.6,M('#9aa0a6'),{cast:false});}

{TREE_SPOTS.push([-18.2,-191.4,'pine',14]);TREE_SPOTS.push([-23,-190.6,'broad',11]);}
// ===== 共用小物件：花台（粉紅邊）、變葉木、陶盆、球形路燈 =====
const CURB_PINK=M('#d97a86'),SOIL2=M('#5a3e2a'),CROTON=['#c0392b','#e67e22','#f1c40f','#6a8f3a','#8e2a3a','#d35400','#4f7d2c'];
const G_CROT=new THREE.IcosahedronGeometry(0.28,0);
function croton(x,z,y,s=1){const m=new THREE.Mesh(G_CROT,M(pick(CROTON)));m.scale.set(s*R(0.9,1.3),s*R(0.7,1.1),s*R(0.9,1.3));m.rotation.y=R(0,6);m.position.set(x,y+0.18*s,z);m.castShadow=true;S.add(m);}
function planter(x1,x2,z1,z2,h=0.45,dens=1.6){boxR(x1,x2,z1,z2,0.15,h,[CURB_PINK,CURB_PINK,SOIL2,CURB_PINK,CURB_PINK,CURB_PINK],{col:1});
 boxR(x1-0.06,x2+0.06,z1-0.06,z2+0.06,0.15+h,0.06,M('#e6a0a8'),{cast:false});
 const n=Math.max(1,Math.round((x2-x1)*(z2-z1)*dens));for(let i=0;i<n;i++)croton(R(x1+0.25,x2-0.25),R(z1+0.25,z2-0.25),0.15+h,R(0.8,1.25));}
function pot(x,z,c,s=1){cyl(x,0.15,z,0.32*s,0.24*s,0.55*s,M(c||pick(['#b5683f','#2f6fd6','#e8b51e','#c0392b','#2f8f5b'])),12);const p=new THREE.Mesh(new THREE.IcosahedronGeometry(0.4*s,1),M(pick(['#4f8a3a','#6a9f45','#3f7a30'])));p.scale.y=1.2;p.position.set(x,0.15+0.55*s+0.3*s,z);p.castShadow=true;S.add(p);
 for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.08*s,6,5),M(pick(['#e63946','#ffbe0b','#ff7aa2','#ffffff','#9b5de5'])));f.position.set(x+R(-0.3,0.3)*s,0.15+0.95*s,z+R(-0.3,0.3)*s);S.add(f);}addCol(x-0.3*s,z-0.3*s,x+0.3*s,z+0.3*s);}
const GLOBE=new THREE.MeshBasicMaterial({color:0xf4f1e8});
function globeLamp(x,z){cyl(x,0.15,z,0.06,0.08,3.1,M('#3b3f44'),8);boxR(x-0.6,x+0.6,z-0.04,z+0.04,3.0,0.06,M('#3b3f44'),{cast:false});
 for(const[dx,dy]of[[-0.6,3.25],[0.6,3.25],[0,3.45]]){const g=new THREE.Mesh(new THREE.SphereGeometry(0.2,12,10),GLOBE);g.position.set(x+dx,dy,z);S.add(g);}addLight(x,3.2,z,'#fff4dd',6,'lamp');addCol(x-0.12,z-0.12,x+0.12,z+0.12);}
function tileFloor(x1,x2,z1,z2,c1,c2,y=0.166){const t=tex(128,128,(g,W,H)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.fillStyle=c2;for(let i=0;i<=W;i+=64){g.fillRect(i-1,0,2,H);g.fillRect(0,i-1,W,2);}speckle(g,W,H,500,['#000','#fff'],1,.02,.06);});
 t.repeat.set((x2-x1)/1.6,(z2-z1)/1.6);flat((x1+x2)/2,(z1+z2)/2,x2-x1,z2-z1,PAINT('#fff',{map:t}),y);}
// 溜滑梯（平台、柱、屋頂、滑道），回傳滑道資訊
function slideTower(x,z,h,roofC,postC){for(const dx of[-1,1])for(const dz of[-1,1])cyl(x+dx*1.0,0.15,z+dz*1.0,0.08,0.08,h+1.45,M(postC),8);
 boxR(x-1.1,x+1.1,z-1.1,z+1.1,h-0.12,0.12,M('#e9bd18'),{});const rf=new THREE.Mesh(new THREE.ConeGeometry(1.65,1.0,4),M(roofC));rf.rotation.y=Math.PI/4;rf.position.set(x,h+1.95,z);rf.castShadow=true;S.add(rf);addCol(x-1.15,z-1.15,x+1.15,z+1.15);}
function chute(x0,y0,z0,x1,y1,z1,w,mat,rail){const L=Math.hypot(x1-x0,y1-y0,z1-z0),dir=new THREE.Vector3(x1-x0,y1-y0,z1-z0).normalize();const g=new THREE.Group();g.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);
 g.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),dir);const b=new THREE.Mesh(new THREE.BoxGeometry(w,0.06,L),mat);b.castShadow=true;g.add(b);
 for(const s of[-1,1]){const r=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.3,L),rail||mat);r.position.set(s*w/2,0.14,0);g.add(r);}S.add(g);}

// 小溜滑梯（幼小孩子用）
function smallSlide(x,z){boxR(x-0.6,x+0.6,z-0.6,z+0.6,0.15,0.85,M('#ff7aa2'),{col:1});const mu=new THREE.Mesh(new THREE.SphereGeometry(1.0,14,8,0,Math.PI*2,0,Math.PI/2),M('#e04a3a'));mu.scale.y=0.55;mu.position.set(x,2.0,z);mu.castShadow=true;S.add(mu);
  cyl(x,1.0,z,0.08,0.08,1.0,M('#f2f2ee'),8);for(let i=0;i<3;i++)boxR(x-0.4,x+0.4,z+0.6+i*0.3,z+0.9+i*0.3,0.15,0.75-i*0.25,M('#2f74d0'),{});chute(x,0.95,z-0.6,x,0.3,z-2.3,0.6,M('#f2c12e'),M('#f39c34'));
  for(let i=0;i<10;i++){const w=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,5),M('#fff'));const a=i/10*Math.PI*2;w.position.set(x+Math.cos(a)*0.75,2.05+Math.sin(i)*0.1,z+Math.sin(a)*0.75);S.add(w);}}
// ===================== 南中庭（一心樓與三民樓之間）=====================
// 前段空地、旁邊（二聖樓側）是花園，其餘一半遊樂設施（人工草皮）、一半樹林
{const CX1=-26.6,CX2=22.6,CZ1=-254.6,CZ2=BZ1-2.4;
 tileFloor(CX1,CX2,CZ1,CZ2,'#d9d4c8','#bcb6a8');
 mapRects.push([CX1,CZ1,CX2,CZ2,'#cfc9bb']);
 // 人工草皮（遊樂區）
 {const t=tex(256,256,(g,W,H)=>{g.fillStyle='#4fae3e';g.fillRect(0,0,W,H);for(let i=0;i<6000;i++){g.fillStyle=pick(['#5cc04a','#46a036','#62c652','#3f9630']);g.fillRect(R(0,W),R(0,H),1,R(2,5));}});t.repeat.set(6,8);
  flat(-15.3,-238.05,22.4,32.6,PAINT('#fff',{map:t}),0.172);const wl=PAINT('#ffffff');flat(-15.3,-221.85,22.4,0.12,wl,0.174);flat(-4.15,-238.05,0.12,32.6,wl,0.174);
  mapRects.push([-26.5,-254.4,-4.1,-221.8,'#4fae3e']);}
 {const POST=M('#2f74d0');
 // 連續的 U 形滑道
  window.slideChannel=function(pts,w,mat,rail){const curve=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)));const N=48,prof=[[-w/2,0.34],[-w/2,0],[w/2,0],[w/2,0.34]];const pos=[],idx=[];
   for(let i=0;i<=N;i++){const u=i/N,p=curve.getPointAt(u),t=curve.getTangentAt(u);const side=new THREE.Vector3().crossVectors(t,new THREE.Vector3(0,1,0)).normalize();const up=new THREE.Vector3().crossVectors(side,t).normalize();
    for(const[a,b]of prof){const q=p.clone().addScaledVector(side,a).addScaledVector(up,b);pos.push(q.x,q.y,q.z);}}
   for(let i=0;i<N;i++)for(let k=0;k<3;k++){const a=i*4+k,b=a+1,c=a+4,d=a+5;idx.push(a,c,b,b,c,d);}
   const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
   const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:mat,side:THREE.DoubleSide}));m.castShadow=true;S.add(m);
   for(const s of[-1,1]){const rp=[];for(let i=0;i<=N;i++){const u=i/N,p=curve.getPointAt(u),t=curve.getTangentAt(u);const side=new THREE.Vector3().crossVectors(t,new THREE.Vector3(0,1,0)).normalize();rp.push(p.clone().addScaledVector(side,s*w/2).add(new THREE.Vector3(0,0.36,0)));}
    const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rp),N,0.05,6,false),M(rail||'#f39c34'));S.add(tb);}
   for(let u=0.25;u<0.95;u+=0.3){const p=curve.getPointAt(u);if(p.y>0.6)cyl(p.x,0.15,p.z,0.06,0.06,p.y-0.17,POST,8);}
   const e=curve.getPointAt(1);boxR(e.x-0.45,e.x+0.45,e.z-0.45,e.z+0.45,0.15,0.1,M('#555'),{cast:false});};
  // 圓形彩色馬賽克小廣場（空拍照上那個圓的）
  {const cx=-17.5,cz=-236,R0=3.1;const rim=new THREE.Mesh(new THREE.TorusGeometry(R0,0.22,8,40),M('#2fa3a0'));rim.rotation.x=Math.PI/2;rim.position.set(cx,0.3,cz);S.add(rim);
   const mt=tex(256,256,(g,W,H)=>{g.fillStyle='#3d8fd6';g.fillRect(0,0,W,H);for(let i=0;i<2500;i++){const a=Math.random()*7,r=Math.random()*128;const col=r<40?pick(['#f6f1e4','#e9e2cf']):r<80?pick(['#f2c12e','#e04a3a','#2fa36b','#f39c34']):pick(['#3d8fd6','#2f74d0','#5fa8d3','#2fa3a0']);g.fillStyle=col;g.fillRect(128+Math.cos(a)*r,128+Math.sin(a)*r,6,6);}},false);
   const d=new THREE.Mesh(new THREE.CircleGeometry(R0,40),new THREE.MeshLambertMaterial({map:mt}));d.rotation.x=-Math.PI/2;d.position.set(cx,0.2,cz);S.add(d);
   const dome=new THREE.Mesh(new THREE.SphereGeometry(1.1,20,10,0,Math.PI*2,0,Math.PI/2),M('#f2efe6'));dome.scale.y=0.6;dome.position.set(cx,0.2,cz);dome.castShadow=true;S.add(dome);
   for(let i=0;i<8;i++){const a=i/8*Math.PI*2;const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,8,6),M(pick(['#e04a3a','#f2c12e','#2fa36b','#2f74d0'])));b.scale.y=0.5;b.position.set(cx+Math.cos(a)*0.9,0.48,cz+Math.sin(a)*0.9);S.add(b);}addCol(cx-1.1,cz-1.1,cx+1.1,cz+1.1);}}
 // 大溜滑梯（照片）：半圓形人工草皮上，中間白色圓筒（正面有腳印校徽），兩邊張開的白色大樓梯，後面一圈半圓高台（欄杆），後面兩條白色滑梯、兩側木條滑道、攀爬桿
 {const CX=0,CZ=-246.5,RT=10.5,H=2.4,WH=M('#efebe1'),WH2=M('#dcd6c8'),STP=M('#e4dfd3'),RL=M('#b9bec4'),WDS=M('#a8784a');window.BIGSLIDE={CX,CZ,H};
  // 半圓草皮
  {const gt=tex(128,128,(g,W,H)=>{g.fillStyle='#4fae3e';g.fillRect(0,0,W,H);for(let i=0;i<2500;i++){g.fillStyle=pick(['#5cc04a','#46a036','#62c652','#3f9630']);g.fillRect(R(0,W),R(0,H),1,R(2,4));}});gt.repeat.set(4,4);
   const s=new THREE.Shape();s.absarc(0,0,RT,Math.PI,2*Math.PI,false);s.closePath();const m=new THREE.Mesh(new THREE.ShapeGeometry(s,40),PAINT('#fff',{map:gt}));m.rotation.x=-Math.PI/2;m.position.set(CX,0.19,CZ);m.receiveShadow=true;S.add(m);
   const e=new THREE.Mesh(new THREE.TorusGeometry(RT,0.12,6,48,Math.PI),M('#b9b2a2'));e.rotation.x=Math.PI/2;e.position.set(CX,0.2,CZ);S.add(e);mapRects.push([CX-RT,CZ,CX+RT,CZ+RT,'#4fae3e']);}
  // 中間白色圓筒（上面一圈矮牆，裡面是草皮和一顆大球）
  {const d=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,H,32,1,true),new THREE.MeshLambertMaterial({color:'#efebe1',side:THREE.DoubleSide}));d.position.set(CX,0.15+H/2,CZ-0.2);d.castShadow=true;S.add(d);
   const rim=new THREE.Mesh(new THREE.CylinderGeometry(2.35,2.35,0.9,32,1,true),new THREE.MeshLambertMaterial({color:'#e3ddcf',side:THREE.DoubleSide}));rim.position.set(CX,0.15+H+0.45,CZ-0.2);S.add(rim);
   const top=new THREE.Mesh(new THREE.CircleGeometry(2.3,32),M('#4fae3e'));top.rotation.x=-Math.PI/2;top.position.set(CX,0.15+H-0.02,CZ-0.2);S.add(top);
   const ball=new THREE.Mesh(new THREE.SphereGeometry(0.55,16,12),M('#d9903a'));ball.position.set(CX-0.8,0.15+H+0.5,CZ+0.2);ball.castShadow=true;S.add(ball);addCol(CX-2.3,CZ-2.5,CX+2.3,CZ+2.1);
   const paw=tex(256,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#8a5a3c';g.beginPath();g.arc(128,150,70,0,7);g.fill();g.fillStyle='#2f74d0';g.beginPath();g.arc(128,150,56,0,7);g.fill();g.fillStyle='#f2c12e';g.beginPath();g.arc(128,150,34,0,7);g.fill();g.fillStyle='#2fa36b';g.beginPath();g.arc(128,150,18,0,7);g.fill();
    g.fillStyle='#7a3a2a';for(let i=0;i<7;i++){const a=Math.PI+0.25+i*(Math.PI-0.5)/6;g.beginPath();g.ellipse(128+Math.cos(a)*100,150+Math.sin(a)*100,13,10,a,0,7);g.fill();}},false);
   const pm=new THREE.Mesh(new THREE.CylinderGeometry(2.32,2.32,1.6,24,1,true,Math.PI-0.55,1.1),new THREE.MeshLambertMaterial({map:paw,transparent:true,depthWrite:false,side:THREE.DoubleSide}));pm.position.set(CX,1.2,CZ-0.2);S.add(pm);}
  // 後面半圓高台＋欄杆（從圓筒兩側繞到後面）
  {const s=new THREE.Shape();s.absarc(0,0,6.2,-0.05,Math.PI+0.05,false);s.absarc(0,0,4.6,Math.PI+0.05,-0.05,true);
   const dk=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.25,bevelEnabled:false,curveSegments:32}),STP);dk.rotation.x=Math.PI/2;dk.position.set(CX,0.15+H,CZ);dk.castShadow=true;S.add(dk);
   const fs=new THREE.Shape();fs.absarc(0,0,6.25,-0.05,Math.PI+0.05,false);fs.absarc(0,0,6.05,Math.PI+0.05,-0.05,true);const fa=new THREE.Mesh(new THREE.ExtrudeGeometry(fs,{depth:H,bevelEnabled:false,curveSegments:32}),WH);fa.rotation.x=Math.PI/2;fa.position.set(CX,0.15+H,CZ);fa.castShadow=true;S.add(fa);
   for(let a=0;a<=Math.PI+0.01;a+=Math.PI/22){const x=CX+Math.cos(a)*6.15,z=CZ+Math.sin(a)*6.15;cyl(x,0.15+H,z,0.03,0.03,1.0,RL,5);addCol(x-0.3,z-0.3,x+0.3,z+0.3);}
   const rr=new THREE.Mesh(new THREE.TorusGeometry(6.15,0.04,6,48,Math.PI),RL);rr.rotation.x=Math.PI/2;rr.position.set(CX,0.15+H+1.0,CZ);S.add(rr);
   const ri=new THREE.Mesh(new THREE.TorusGeometry(4.6,0.04,6,48,Math.PI),RL);ri.rotation.x=Math.PI/2;ri.position.set(CX,0.15+H+1.0,CZ);S.add(ri);
   for(let a=0.2;a<Math.PI;a+=Math.PI/14)cyl(CX+Math.cos(a)*4.6,0.15+H,CZ+Math.sin(a)*4.6,0.03,0.03,1.0,RL,5);
   for(const a of[0.5,1.2,1.95,2.65])cyl(CX+Math.cos(a)*5.4,0.15,CZ+Math.sin(a)*5.4,0.09,0.09,H,WH2,8);}
  // 兩邊張開的大樓梯（從高台兩端往前下來）
  const flight=(x0,z0,x1,z1,w)=>{const dx=x1-x0,dz=z1-z0,L=Math.hypot(dx,dz),ry=Math.atan2(dx,dz),n=12;for(let i=0;i<n;i++){const u=(i+0.5)/n,y=0.15+H*(1-i/n);const cx=x0+dx*u,cz=z0+dz*u;addBox(cx,0.15,cz,w,y-0.15,L/n+0.02,STP,{ry,cast:true});
    for(const s of[-1,1]){const ox=Math.cos(ry)*s*(w/2+0.1),oz=-Math.sin(ry)*s*(w/2+0.1);addBox(cx+ox,0.15,cz+oz,0.2,y-0.15+0.5,L/n+0.02,WH,{ry,cast:true});}}};
  flight(-5.4,CZ+0.6,-6.6,CZ-3.6,2.2);flight(5.4,CZ+0.6,6.6,CZ-3.6,2.2);
  for(const s of[-1,1])addCol(Math.min(s*4.2,s*7.8),CZ-3.8,Math.max(s*4.2,s*7.8),CZ+0.8);
  // 滑梯：後面兩條白色、兩側木條滑道
  slideChannel([[CX-0.7,0.15+H+0.05,CZ+6.2],[CX-0.8,1.6,CZ+7.4],[CX-0.9,0.7,CZ+8.6],[CX-1.0,0.32,CZ+9.8]],0.9,'#f4f2ec','#cfd3d6');
  slideChannel([[CX+0.7,0.15+H+0.05,CZ+6.2],[CX+0.8,1.6,CZ+7.4],[CX+0.9,0.7,CZ+8.6],[CX+1.0,0.32,CZ+9.8]],0.9,'#f4f2ec','#cfd3d6');
  for(const s of[-1,1])slideChannel([[s*6.2,0.15+H+0.05,CZ+0.6],[s*7.4,1.7,CZ+0.4],[s*8.6,0.8,CZ+0.2],[s*9.9,0.32,CZ]],1.2,'#b98a55','#7a5a3c');
  // 攀爬桿
  for(const[x,z]of[[3.2,CZ+7.4],[3.8,CZ+7.0],[4.4,CZ+6.6]])cyl(x,0.15,z,0.05,0.05,H+0.9,RL,6);
  vplane(CX,0.75,CZ-2.6,2.2,0.38,signMat('大溜滑梯','#ffffff','#2f74d0',false,0.28),Math.PI);}
 smallSlide(-8.5,-233.5);vplane(-8.5,0.6,-231.3,1.6,0.4,signMat('小小溜滑梯','#ffffff','#2f74d0',false,0.3),0);
 for(const[x,z,ry]of[[-25,-251,Math.PI/2],[-25,-244,Math.PI/2],[-11,-253.6,0]])bench(x,z,ry);
 // 樹林（東半）：很多樹、步道、裝飾
 window.CY_TREES=[[4,-224.2],[8,-223.6],[12.4,-224.4],[15.2,-227.2],[4.3,-230.2],[14.6,-232.2],[4,-234.2],[14.8,-243.4],[8.4,-252.8],[12.8,-252.2],[-3.2,-226.2],[7.2,-228.6],[11,-229.4],[13,-239.6]];
 for(const[x,z]of CY_TREES){TREE_SPOTS.push([x,z,'school']);const r=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.8,0.28,14),M('#8f8577'));r.position.set(x,0.29,z);r.receiveShadow=true;S.add(r);
  const sp=new THREE.Mesh(new THREE.CircleGeometry(0.62,14),M('#5a3e2a'));sp.rotation.x=-Math.PI/2;sp.position.set(x,0.435,z);S.add(sp);addCol(x-0.35,z-0.35,x+0.35,z+0.35);}
 // 白色帳篷亭
 {const cx=8.6,cz=-238.4;for(let i=0;i<6;i++){const a=i/6*Math.PI*2;cyl(cx+Math.cos(a)*2.2,0.15,cz+Math.sin(a)*2.2,0.08,0.08,2.3,M('#f2f0ea'),6);}
  const tent=new THREE.Mesh(new THREE.ConeGeometry(3.0,2.4,12),M('#f6f4ee'));tent.position.set(cx,3.6,cz);tent.castShadow=true;S.add(tent);const tip=new THREE.Mesh(new THREE.SphereGeometry(0.28,10,8),M('#ffbe0b'));tip.position.set(cx,4.85,cz);S.add(tip);
  for(let i=0;i<3;i++){const a=(i+0.25)/3*Math.PI*2;bench(cx+Math.cos(a)*1.25,cz+Math.sin(a)*1.25,-a-Math.PI/2);}}
 // 貓頭鷹（校園吉祥物）雕像、蘑菇椅、鳥屋、彩繪石頭、球形燈、木牌
 {const ox=12.2,oz=-235.2;boxR(ox-0.45,ox+0.45,oz-0.45,oz+0.45,0.15,0.7,M('#bdb6a6'),{col:1});const OW=M('#8b5a3c');const b=new THREE.Mesh(new THREE.SphereGeometry(0.42,14,10),OW);b.scale.set(1,1.25,0.9);b.position.set(ox,1.35,oz);b.castShadow=true;S.add(b);
  const h=new THREE.Mesh(new THREE.SphereGeometry(0.34,14,10),OW);h.position.set(ox,2.0,oz);h.castShadow=true;S.add(h);for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),M('#fff'));e.position.set(ox+s*0.13,2.05,oz+0.27);S.add(e);const p=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),M('#111'));p.position.set(ox+s*0.13,2.05,oz+0.37);S.add(p);
   const ear=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.2,5),OW);ear.position.set(ox+s*0.2,2.32,oz);S.add(ear);}const bk=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.12,5),M('#e8b51e'));bk.rotation.x=Math.PI/2;bk.position.set(ox,1.95,oz+0.36);S.add(bk);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.06,0.5),M('#222'));cap.position.set(ox,2.38,oz);S.add(cap);vplane(ox,0.5,oz+0.46,0.8,0.25,signMat('五華小貓頭鷹','#efe7d2','#5a3e2a',false,0.25),0);}
 for(let i=0;i<5;i++){const a=i/5*Math.PI*2,x=16.6+Math.cos(a)*1.3,z=-246+Math.sin(a)*1.3;cyl(x,0.15,z,0.12,0.14,0.32,M('#f2efe6'),8);const c=new THREE.Mesh(new THREE.SphereGeometry(0.3,12,8,0,Math.PI*2,0,Math.PI/2),M(pick(['#e04a3a','#f2c12e','#2f74d0','#ff7aa2'])));c.position.set(x,0.47,z);c.castShadow=true;S.add(c);}
 for(const[x,z]of[[7.2,-232.6],[15.6,-236.8],[10.2,-250.2]]){cyl(x,0.15,z,0.04,0.04,2.2,M('#7a5a3c'),5);boxR(x-0.22,x+0.22,z-0.2,z+0.2,2.3,0.4,M(pick(['#f2c12e','#2fa36b','#e04a3a'])),{});const rf=new THREE.Mesh(new THREE.ConeGeometry(0.35,0.25,4),M('#7a3a2a'));rf.rotation.y=Math.PI/4;rf.position.set(x,2.82,z);S.add(rf);}
 for(let i=0;i<7;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(0.17,7,5),M(pick(['#e04a3a','#f2c12e','#2f74d0','#2fa36b','#ff7aa2','#ffffff'])));s.scale.y=0.6;s.position.set(i%2?2.55:-2.55,0.24,-224-i*2.2);S.add(s);}
 for(const z of[-226,-232])globeLamp(2.9,z);
 cyl(-3.2,0.15,-221.2,0.05,0.05,1.3,M('#7a5a3c'),5);vplane(-3.2,1.25,-221.15,1.6,0.42,signMat('五華小森林','#7a5a3c','#f3e3b0',false,0.3),0);
 // 花園（二聖樓側）：階梯花台與一盆盆花
 planter(20.5,22.4,-254.2,-222,0.85,2.0);planter(18.5,20.4,-254.2,-222,0.5,2.0);
 for(let z=-223;z>-254;z-=1.55)pot(17.6,z,pick(['#e67e22','#2f6fd6','#e8b51e','#c0392b']),0.8);
 vplane(17.2,1.1,-221.6,1.8,0.42,signMat('花園','#2f8f5b','#ffffff',false,0.3),0);cyl(17.2,0.15,-221.62,0.04,0.04,1.0,M('#7a5a3c'),5);
}

// ===================== 北中庭（三民樓與六藝樓之間，沒有溜滑梯）：紅磚地、黃色弧形花台（樹、紫葉、黃綠葉）、藍色地墊區、白磁磚圓柱、同學在打掃 =====================
{const X1=-26.6,X2=22.6,Z1=-304.6,Z2=-271.4;
 {const bt=tex(128,128,(g,W,H)=>{g.fillStyle='#8c8a86';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){g.fillStyle=pick(['#94918c','#8a8783','#9a9792','#86837f']);g.fillRect(x+1,y+1,30,30);}speckle(g,W,H,300,['#000','#fff'],1,.03,.06);});bt.repeat.set((X2-X1)/2.4,(Z2-Z1)/2.4);
  flat((X1+X2)/2,(Z1+Z2)/2,X2-X1,Z2-Z1,PAINT('#fff',{map:bt}),0.166);mapRects.push([X1,Z1,X2,Z2,'#b9655a']);}
 // 藍色地墊＋綠松色邊
 flat(-2,-288,22.6,18.6,PAINT('#2fa3a0'),0.176);flat(-2,-288,21.8,17.8,PAINT('#5d9fd6'),0.18);mapRects.push([-13,-297,9,-279,'#5d9fd6']);
 // 黃色弧形花台
 const YC=M('#e8862e'),SO=M('#5a3e2a');
 const arcPlanter=(cx,cz,r1,r2,a0,a1,tree)=>{const s=new THREE.Shape();s.absarc(0,0,r2,a0,a1,false);s.absarc(0,0,r1,a1,a0,true);const curb=new THREE.Shape();curb.absarc(0,0,r2,a0,a1,false);curb.absarc(0,0,r2-0.28,a1,a0,true);
   const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.3,bevelEnabled:false,curveSegments:24}),SO);m.rotation.x=-Math.PI/2;m.position.set(cx,0.15,cz);S.add(m);
   for(const[rr1,rr2]of[[r2-0.3,r2],[r1,r1+0.3]]){const c=new THREE.Shape();c.absarc(0,0,rr2,a0,a1,false);c.absarc(0,0,rr1,a1,a0,true);const k=new THREE.Mesh(new THREE.ExtrudeGeometry(c,{depth:0.48,bevelEnabled:false,curveSegments:24}),YC);k.rotation.x=-Math.PI/2;k.position.set(cx,0.15,cz);k.castShadow=true;S.add(k);}
   const n=Math.round((a1-a0)*(r1+r2)*1.2);for(let i=0;i<n;i++){const a=a0+(a1-a0)*Math.random(),r=r1+0.4+(r2-r1-0.8)*Math.random();const x=cx+Math.cos(a)*r,z=cz-Math.sin(a)*r;const kind=Math.random();
    if(kind<0.3){const p=new THREE.Mesh(G_BLOB,M(pick(['#6a2848','#7a2a4a','#5a2040'])));p.scale.set(0.45,0.55,0.45);p.position.set(x,0.75,z);p.castShadow=true;S.add(p);}
    else if(kind<0.55){for(let k=0;k<3;k++){const l=new THREE.Mesh(new THREE.BoxGeometry(0.08,0.02,0.36),M('#c7d96a'));l.position.set(x+R(-0.1,0.1),0.55+k*0.05,z+R(-0.1,0.1));l.rotation.set(R(-0.6,0.6),R(0,6),0);S.add(l);}}
    else{const p=new THREE.Mesh(G_BLOB,M(pick(['#4c8a3a','#5b9a3f','#3f7a30'])));p.scale.set(0.55,0.5,0.55);p.position.set(x,0.68,z);p.castShadow=true;S.add(p);}}
   for(let a=a0;a<=a1;a+=0.25){const x=cx+Math.cos(a)*(r1+r2)/2,z=cz-Math.sin(a)*(r1+r2)/2;addCol(x-0.6,z-0.6,x+0.6,z+0.6);}
   if(tree){const am=(a0+a1)/2,rm=(r1+r2)/2;TREE_SPOTS.push([cx+Math.cos(am)*rm,cz-Math.sin(am)*rm,'broad',R(8,10)]);}};
 arcPlanter(-26.6,-271.4,4.2,7.2,0,Math.PI/2,true);arcPlanter(22.6,-271.4,4.2,7.2,Math.PI/2,Math.PI,true);
 arcPlanter(-26.6,-304.6,4.2,7.2,-Math.PI/2,0,true);arcPlanter(22.6,-304.6,4.2,7.2,Math.PI,1.5*Math.PI,true);
 for(const[x,z,ry]of[[-17,-288,Math.PI/2],[13,-288,-Math.PI/2]])bench(x,z,ry);
 for(const[x,z]of[[-20,-284],[16,-292]])TREE_SPOTS.push([x,z,'broad',R(9,11)]);}

// ===== 北中庭頒獎台（藍色地墊南邊，面向北） =====
{const cx=-2,cz=-281.2,W=M('#f6f4ee'),RD=M('#d62828'),BL=M('#1f4fa8');
 for(const[dx,h,n,c]of[[0,0.95,'1','#e8b62e'],[1.5,0.65,'2','#b9bec4'],[-1.5,0.45,'3','#c98a4a']]){boxR(cx+dx-0.75,cx+dx+0.75,cz-0.6,cz+0.6,0.18,h,W,{col:1});boxR(cx+dx-0.76,cx+dx+0.76,cz-0.61,cz+0.61,0.18+h-0.08,0.08,dx===0?RD:BL,{cast:false});
  const t=tex(128,128,(g,W2,H)=>{g.fillStyle='#f6f4ee';g.fillRect(0,0,W2,H);g.fillStyle=c;g.beginPath();g.arc(64,64,50,0,7);g.fill();g.fillStyle='#fff';g.font='900 72px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,64,68);},false);
  vplane(cx+dx,0.18+h/2,cz-0.61,Math.min(1.0,h*1.1),Math.min(1.0,h*1.1)*0.95,new THREE.MeshLambertMaterial({map:t}),Math.PI);}
 vplane(cx,1.75,cz+0.62,4.2,0.45,signMat('頒 獎 台','#d62828','#ffffff',false,0.3),Math.PI);boxR(cx-2.1,cx+2.1,cz+0.6,cz+0.66,0.18,1.95,M('#d62828'),{cast:false});}
// ===== 重陽橋（縮小版的重陽大橋模型，放在三民樓中廊）：紅色 H 形橋塔、白色斜張鋼索、橋面可以走過去；旁邊書櫃 =====
{const RD=M('#d9472a'),RD2=M('#b8391f'),WC=M('#f2f2ee'),DK=M('#b9b6ae'),ZS=[-266.6,-259.4],XP=1.9,HT=3.3,ZC=(ZS[0]+ZS[1])/2;
 for(const z of ZS){for(const x of[-XP,XP]){boxR(x-0.22,x+0.22,z-0.22,z+0.22,0.15,HT,RD,{col:1,block:1});boxR(x-0.3,x+0.3,z-0.3,z+0.3,0.15,0.35,RD2,{cast:false});}
  boxR(-XP,XP,z-0.18,z+0.18,2.55,0.32,RD,{});boxR(-XP,XP,z-0.16,z+0.16,0.75,0.14,RD2,{cast:false});
  const nm=tex(256,48,(g,W,H)=>{g.fillStyle='#d9472a';g.fillRect(0,0,W,H);g.fillStyle='#f1d27a';g.font=`900 32px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('重 陽 橋',W/2,H/2+1);},false);
  for(const[dz,ry]of[[-0.19,Math.PI],[0.19,0]])vplane(0,2.71,z+dz,2.6,0.28,new THREE.MeshLambertMaterial({map:nm}),ry);}
 // 橋面（中間微微拱起）＋兩側白色欄杆
 const Z1=-268.4,Z2=-257.6,N=16;for(let i=0;i<N;i++){const za=Z1+(Z2-Z1)*i/N,zb=Z1+(Z2-Z1)*(i+1)/N,y=0.15+0.12*Math.sin((i+0.5)/N*Math.PI);boxR(-1.5,1.5,za,zb,0.15,y-0.15+0.12,DK,{cast:false});}
 walkRects.unshift([-1.5,Z1,1.5,Z2,0.35]);
 for(const x of[-1.55,1.55]){boxR(x-0.03,x+0.03,Z1,Z2,0.95,0.05,WC,{cast:false});for(let z=Z1;z<=Z2+0.01;z+=0.9)boxR(x-0.03,x+0.03,z-0.03,z+0.03,0.27,0.7,WC,{cast:false});}
 // 斜張鋼索：從橋塔頂往兩邊橋面拉
 const RB=['#e04a3a','#f39c34','#f2c12e','#2fa36b','#2fa3d6','#2f74d0','#7d4ea3'].map(c=>M(c));for(const z of ZS)for(const x of[-XP,XP])for(let k=1;k<=6;k++)for(const s of[-1,1]){const zz=z+s*k*0.48;if(zz<Z1+0.2||zz>Z2-0.2)continue;limb(x,HT-0.1-k*0.1,z,x*0.82,0.38,zz,0.045,0.045,RB[(k-1)%7]);}
 boxR(-1.5,1.5,Z1-0.6,Z1,0.15,0.1,DK,{cast:false});boxR(-1.5,1.5,Z2,Z2+0.6,0.15,0.1,DK,{cast:false});
 // 書櫃（中廊兩側牆，整面都是）
 {const BW=M('#c49a5a'),z1=-268.8,z2=-257.4;
  const bk=tex(512,256,(g,W,H)=>{g.fillStyle='#6a4a2a';g.fillRect(0,0,W,H);for(let r=0;r<5;r++){const y=8+r*50;g.fillStyle='#c49a5a';g.fillRect(0,y+42,W,8);let x=4;while(x<W-6){const w=R(6,14);g.fillStyle=pick(['#e04a3a','#2f74d0','#f2c12e','#2fa36b','#f6f1e4','#7d4ea3','#f39c34','#1f4fa8']);const t=R(4,12);g.fillRect(x,y+t,w,42-t);x+=w+1;}}g.strokeStyle='#c49a5a';g.lineWidth=8;for(let i=0;i<=8;i++){g.beginPath();g.moveTo(i*64,0);g.lineTo(i*64,H);g.stroke();}},false);
  for(const[x,ry,o]of[[-4.95,Math.PI/2,0.46],[4.95,-Math.PI/2,-0.46]]){boxR(Math.min(x,x+o),Math.max(x,x+o),z1,z2,0.15,2.3,BW,{col:1});vplane(x+o+(o>0?0.005:-0.005),1.3,(z1+z2)/2,z2-z1-0.1,2.2,new THREE.MeshLambertMaterial({map:bk,emissive:0x202020}),ry);
   vplane(x+o+(o>0?0.01:-0.01),2.55,(z1+z2)/2,2.6,0.32,signMat('重陽書坊','#f6f1e4','#7a3a22',false,0.25),ry);}}}

// ===================== 西側：教學農園、幼兒園遊戲區 =====================
{const WOOD=TM(T_WOOD,{color:'#b88a5a'}),SOIL=M('#5a3e2a'),BAMBOO=M('#c9b26b');
 const KINDS=['空心菜','高麗菜','番茄','玉米','地瓜葉','小白菜','九層塔','茄子'];
 const leaf=new THREE.IcosahedronGeometry(0.22,0),ball=new THREE.SphereGeometry(0.1,8,6);const L1=M('#5f9a3c'),L2=M('#79b34c'),L3=M('#3f7a30'),CAB=M('#b9d68e');
 function crop(kind,px,pz){const y=0.53;
  if(kind==='高麗菜'){const m=new THREE.Mesh(leaf,L2);m.scale.set(1.15,0.55,1.15);m.position.set(px,y,pz);S.add(m);const c=new THREE.Mesh(ball,CAB);c.scale.setScalar(1.7);c.position.set(px,y+0.1,pz);c.castShadow=true;S.add(c);}
  else if(kind==='番茄'){cyl(px,y,pz,0.015,0.015,1.25,BAMBOO,4);const m=new THREE.Mesh(leaf,L3);m.scale.set(0.9,1.8,0.9);m.position.set(px,y+0.55,pz);m.castShadow=true;S.add(m);for(let i=0;i<3;i++){const t=new THREE.Mesh(ball,M('#d8342a'));t.scale.setScalar(0.6);t.position.set(px+R(-0.15,0.15),y+R(0.3,0.8),pz+R(-0.15,0.15));S.add(t);}}
  else if(kind==='玉米'){cyl(px,y,pz,0.025,0.035,1.5,M('#7aa63f'),5);for(let i=0;i<3;i++){const m=new THREE.Mesh(leaf,L2);m.scale.set(0.4,1.6,0.15);m.position.set(px,y+0.5+i*0.3,pz);m.rotation.set(R(-0.6,0.6),R(0,6),R(-0.8,0.8));S.add(m);}cyl(px+0.06,y+0.8,pz,0.035,0.035,0.2,M('#e7c34a'),6);}
  else if(kind==='茄子'){const m=new THREE.Mesh(leaf,L1);m.scale.set(1,1.2,1);m.position.set(px,y+0.2,pz);m.castShadow=true;S.add(m);const e=new THREE.Mesh(ball,M('#5b2a6e'));e.scale.set(0.5,1.2,0.5);e.position.set(px+0.12,y+0.15,pz);S.add(e);}
  else if(kind==='九層塔'){const c=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.42,6),L3);c.position.set(px,y+0.21,pz);c.castShadow=true;S.add(c);}
  else{const m=new THREE.Mesh(leaf,kind==='小白菜'?CAB:L1);m.scale.set(1,kind==='空心菜'?0.9:0.6,1);m.position.set(px,y+0.05,pz);m.rotation.y=R(0,6);m.castShadow=true;S.add(m);}}
 // 教學農園（南中庭西側，五育樓只蓋到三民樓那邊）：從中庭走樓梯上去、再走樓梯下來，就是農園；有菜圃、很多樹、生態池
 {const FX1=-52,FX2=-31.6,FZ1=-256.8,FZ2=-213.2,TOPH=1.35,SA=-238,SB=-232;
  const gt=T_GRASS.clone();gt.needsUpdate=true;gt.repeat.set(5,9);flat((FX1+FX2)/2,(FZ1+FZ2)/2,FX2-FX1,FZ2-FZ1,PAINT('#d6e8c4',{map:gt}),0.165);
  // 擋土牆（中間留樓梯）＋上面的花台
  const STW=TM(tex(128,64,(g,W,H)=>{g.fillStyle='#b9ae97';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=16)for(let x=-(y/16%2)*20;x<W;x+=40){g.fillStyle=pick(['#b1a58c','#c2b79f','#a99d84']);g.fillRect(x+1,y+1,38,14);}}));
  for(const[a,b]of[[FZ1,SA],[SB,FZ2]]){boxR(-31.6,-29.2,a,b,0.15,TOPH-0.15,[STW,STW,SOIL,STW,STW,STW],{col:1,tu:2,tv:1});for(let i=0;i<Math.round((b-a)*1.2);i++)croton(R(-31.3,-29.5),R(a+0.3,b-0.3),TOPH,R(0.8,1.2));}
  boxR(-31.6,-29.2,SA,SB,0.15,TOPH-0.15,STW,{tu:2,tv:1});walkRects.unshift([-31.6,SA,-29.2,SB,TOPH]);
  const STP=M('#c9c0aa'),NOSE=M('#e1b12c');
  for(let i=0;i<4;i++){const h=0.39+0.24*i;const xe=-27.2-0.5*i;boxR(xe-0.5,xe,SA,SB,0.15,h-0.15,STP,{});boxR(xe-0.04,xe,SA,SB,h-0.02,0.025,NOSE,{cast:false});walkRects.unshift([xe-0.5,SA,xe,SB,h]);
   const xw=-31.6-0.5*(3-i);boxR(xw-0.5,xw,SA,SB,0.15,h-0.15,STP,{});walkRects.unshift([xw-0.5,SA,xw,SB,h]);}
  for(const z of[SA,SB]){boxR(-33.6,-27.2,z-0.08,z+0.08,0.15,TOPH+0.25,STW,{col:1});for(let x=-33.4;x<=-27.4;x+=0.75)cyl(x,TOPH+0.4,z,0.025,0.025,0.85,M('#7a5a3c'),5);boxR(-33.6,-27.2,z-0.04,z+0.04,TOPH+1.2,0.06,M('#7a5a3c'),{cast:false});}
  for(const z of[SA+0.3,SB-0.3])cyl(-30.4,TOPH,z,0.07,0.07,2.4,TM(T_WOOD),6);boxR(-30.9,-29.9,SA+0.2,SB-0.2,TOPH+2.2,0.14,TM(T_WOOD),{});
  vplane(-29.88,TOPH+1.95,(SA+SB)/2,5.2,0.62,signMat('教學農園','#fdf6e3','#2e7d4f',false,0.4),Math.PI/2);vplane(-30.92,TOPH+1.95,(SA+SB)/2,5.2,0.62,signMat('教學農園 ‧ 生態池','#fdf6e3','#2e7d4f',false,0.4),-Math.PI/2);
  // 菜圃（西側）
  const BX1=-51.6,BX2=-47.4;
  for(let i=0;i<20;i++){const zc=-216-2*i,kind=KINDS[i%KINDS.length];boxR(BX1,BX2,zc-0.6,zc+0.6,0.15,0.38,[WOOD,WOOD,SOIL,WOOD,WOOD,WOOD],{col:1,cast:false});
   cyl(BX2+0.15,0.15,zc+0.45,0.03,0.03,0.6,WOOD,4);vplane(BX2+0.16,0.8,zc+0.45,0.8,0.28,signMat(kind,'#ffffff','#2e7d4f',false,0.25),Math.PI/2);
   if(i===4)continue;for(let x=BX1+0.5;x<BX2-0.3;x+=0.9)for(const dz of[-0.28,0.28])crop(kind,x+R(-0.06,0.06),zc+dz);}
  for(const[a,b]of[[-226,-232],[-246,-252]]){for(const x of[BX1,BX2])for(const z of[a,b])cyl(x,0.15,z,0.04,0.04,1.9,M('#888'),5);boxR(BX1,BX2,b,a,2.0,0.04,new THREE.MeshLambertMaterial({color:'#1f6b5a',transparent:true,opacity:0.75,side:THREE.DoubleSide}),{});}
  {const sx=-46.8,sz=-241;cyl(sx,0.15,sz,0.04,0.04,1.9,WOOD,5);boxR(sx-0.04,sx+0.04,sz-0.7,sz+0.7,1.45,0.06,WOOD,{});boxR(sx-0.14,sx+0.14,sz-0.32,sz+0.32,0.95,0.6,M('#c0453a'),{});
   const hd=new THREE.Mesh(new THREE.SphereGeometry(0.2,10,8),M('#d9c08a'));hd.position.set(sx,1.82,sz);S.add(hd);const hat=new THREE.Mesh(new THREE.ConeGeometry(0.42,0.22,12),M('#e0c46c'));hat.position.set(sx,2.03,sz);S.add(hat);}
  {const tx=-46.8,tz=-221.2;boxR(tx-0.3,tx+0.3,tz-0.6,tz+0.6,0.15,0.75,M('#bfbab0'),{col:1});cyl(tx-0.1,0.9,tz,0.025,0.025,0.4,M('#c0c4c8'),6);cyl(tx+0.1,0.15,tz+0.95,0.17,0.14,0.32,M('#2f6fd6'),10);}
  // 生態池
  {const cx=-40.4,cz=-242,rx=4.4,rz=6.2;const WATER=glassMat('#2f6a6e',{roughness:0.04,metalness:0.35,envMapIntensity:1.4});
   const basin=new THREE.Mesh(new THREE.CircleGeometry(1,40),M('#3d4f3a'));basin.scale.set(rx+0.3,rz+0.3,1);basin.rotation.x=-Math.PI/2;basin.position.set(cx,0.19,cz);S.add(basin);
   const w=new THREE.Mesh(new THREE.CircleGeometry(1,40),WATER);w.scale.set(rx,rz,1);w.rotation.x=-Math.PI/2;w.position.set(cx,0.205,cz);S.add(w);
   for(let i=0;i<46;i++){const a=i/46*Math.PI*2;const r=new THREE.Mesh(new THREE.IcosahedronGeometry(R(0.28,0.5),0),M(pick(['#8f8a80','#a39e94','#7d786f','#b0aa9e'])));r.scale.y=0.55;r.position.set(cx+Math.cos(a)*(rx+0.25),0.22,cz+Math.sin(a)*(rz+0.25));r.rotation.y=R(0,6);r.castShadow=true;S.add(r);}
   for(let i=0;i<16;i++){const a=R(0,7),rr=Math.sqrt(R(0.05,0.8));const p=new THREE.Mesh(new THREE.CircleGeometry(R(0.22,0.4),10,0.4,Math.PI*1.8),M('#4f8f3a'));p.rotation.x=-Math.PI/2;p.position.set(cx+Math.cos(a)*rr*rx*0.85,0.215,cz+Math.sin(a)*rr*rz*0.85);S.add(p);
    if(i%3===0){const f=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.18,6),M('#f2a2b8'));f.position.set(p.position.x,0.27,p.position.z);S.add(f);}}
   for(let i=0;i<9;i++){const a=R(Math.PI*0.6,Math.PI*1.5),x=cx+Math.cos(a)*(rx-0.4),z=cz+Math.sin(a)*(rz-0.4);for(let k=0;k<6;k++){const r=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.02,R(0.8,1.4),4),M('#6f8f3a'));r.position.set(x+R(-0.2,0.2),0.6,z+R(-0.2,0.2));r.rotation.z=R(-0.15,0.15);S.add(r);}}
   // 木棧台（東側，從樓梯下來就到）
   boxR(cx+rx-1.2,cx+rx+1.4,cz-1.6,cz+1.6,0.15,0.3,TM(T_WOOD),{});walkRects.unshift([cx+rx-1.2,cz-1.6,cx+rx+1.4,cz+1.6,0.45]);
   for(const z of[cz-1.6,cz+1.6])for(let x=cx+rx-1.2;x<=cx+rx+1.4;x+=0.65)cyl(x,0.45,z,0.03,0.03,0.85,TM(T_WOOD),5);for(const z of[cz-1.6,cz+1.6])boxR(cx+rx-1.2,cx+rx+1.4,z-0.03,z+0.03,1.25,0.06,TM(T_WOOD),{cast:false});
   cyl(cx+rx-1.25,0.45,cz-1.6,0.03,0.03,0.85,TM(T_WOOD),5);cyl(cx+rx-1.25,0.45,cz+1.6,0.03,0.03,0.85,TM(T_WOOD),5);boxR(cx+rx-1.26,cx+rx-1.2,cz-1.6,cz+1.6,1.25,0.06,TM(T_WOOD),{cast:false});
   addCol(cx-rx,cz-rz+0.6,cx+rx-1.25,cz+rz-0.6);addCol(cx-rx+0.8,cz-rz,cx+rx-0.8,cz+rz);
   vplane(cx+rx+1.45,0.9,cz+2.4,1.6,0.42,signMat('生態池','#2f6a6e','#ffffff',false,0.3),Math.PI/2);cyl(cx+rx+1.45,0.15,cz+2.4,0.04,0.04,0.75,TM(T_WOOD),5);
   window.POND={cx,cz,rx,rz,fish:[]};for(let i=0;i<7;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.12,8,6),M(pick(['#ff7a1a','#f2f2ee','#e63946','#ffbe0b'])));f.scale.set(0.55,0.35,1.4);f.position.set(cx,0.13,cz);scene.add(f);POND.fish.push({m:f,a:R(0,6),r:R(0.4,0.85),sp:R(0.2,0.5)*(i%2?1:-1)});}}
  // 很多樹、踏腳石步道、木頭長椅
  for(const[x,z]of[[-39.2,-216.6],[-42.8,-216.8],[-38.8,-223],[-44.6,-226.4],[-39.2,-230.8],[-38.8,-250.6],[-43.8,-253.6],[-46,-247.6],[-46,-233]])TREE_SPOTS.push([x,z,'big']);
  for(let i=0;i<11;i++){const s=new THREE.Mesh(new THREE.CircleGeometry(0.38,12),PAINT('#bdb6a6'));s.rotation.x=-Math.PI/2;s.position.set(-34.4-i*1.05,0.178,-233.4+Math.sin(i*0.9)*0.35);S.add(s);}
  bench(-35.6,-231.4,0);bench(-46.2,-236.0,Math.PI/2);
  mapRects.push([FX1,FZ1,FX2,FZ2,'#6f8f4a']);mapRects.push([-44.8,-248.2,-36,-235.8,'#2f6a6e']);}
 boxR(-51.8,-48.6,-266.5,-262.8,0.15,2.3,M('#7a8b6a'),{col:1});prismRoof(-52,-48.4,-266.7,-262.6,2.45,0.6,false,M('#5d4a3a'));vplane(-48.58,1.9,-264.6,2,0.4,signMat('工具間','#ffffff','#5d4a3a',false,0.25),Math.PI/2);
 for(const z of[-268.2,-269.6])cyl(-51,0.15,z,0.55,0.55,1.0,M('#2f6b3a'),10);
 cyl(-46.3,0.15,-213.6,0.05,0.05,1.6,WOOD,5);cyl(-50.9,0.15,-213.6,0.05,0.05,1.6,WOOD,5);boxR(-51.2,-46,-213.7,-213.5,1.55,0.5,WOOD,{});vplane(-48.6,1.8,-213.48,4.6,0.42,signMat('教學農園','#fdf6e3','#2e7d4f',false,0.4),0);
 // 幼兒園遊樂場（很大）：五育樓西側一整條綠色交通公園——車道、斑馬線、交通號誌、小汽車、腳踏車棚、藍色桶子、木頭樓梯平台；北邊是遊樂設施
 const KX1=-52,KX2=-45.2,KZ1=-331,KZ2=-258;
 {flat((KX1+KX2)/2,(KZ1+KZ2)/2,KX2-KX1,KZ2-KZ1,PAINT('#3f9a52'),0.172);
  const gt=tex(128,128,(g,W,H)=>{g.fillStyle='#4fae3e';g.fillRect(0,0,W,H);for(let i=0;i<1500;i++){g.fillStyle=pick(['#5cc04a','#46a036','#62c652']);g.fillRect(R(0,W),R(0,H),1,R(2,4));}});gt.repeat.set(1,30);flat(-51.1,(KZ1+KZ2)/2,1.8,KZ2-KZ1,PAINT('#fff',{map:gt}),0.174);
  const WL=PAINT('#f4f4ee');for(const x of[-50.1,-45.6])flat(x,(KZ1+KZ2)/2,0.12,KZ2-KZ1-1,WL,0.176);
  for(let z=KZ1+2;z<KZ2-2;z+=2.4)flat(-47.85,z,0.1,1.2,WL,0.176);
  for(const zc of[-318,-300,-270]){for(let x=-49.7;x<-45.9;x+=0.8)flat(x+0.25,zc,0.42,2.2,WL,0.177);flat(-47.85,zc+1.6,4.3,0.14,WL,0.177);}
  const arrowT=dir=>tex(64,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#f4f4ee';g.save();if(dir<0){g.translate(W,H);g.rotate(Math.PI);}g.beginPath();g.moveTo(W/2,4);g.lineTo(W-6,48);g.lineTo(W/2+10,48);g.lineTo(W/2+10,H-4);g.lineTo(W/2-10,H-4);g.lineTo(W/2-10,48);g.lineTo(6,48);g.closePath();g.fill();g.restore();},false);
  const AU=new THREE.MeshLambertMaterial({map:arrowT(1),transparent:true,depthWrite:false}),AD=new THREE.MeshLambertMaterial({map:arrowT(-1),transparent:true,depthWrite:false});
  for(const z of[-310,-288,-264]){flat(-48.95,z,0.8,1.6,AU,0.178);flat(-46.75,z+4,0.8,1.6,AD,0.178);}
  // 毛毛蟲跳格子
  {const t=tex(256,512,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#f2c12e';g.lineWidth=7;const cs=[[128,440,46],[118,350,40],[138,268,38],[122,190,36],[134,116,34]];for(const[x,y,r]of cs){g.beginPath();g.arc(x,y,r,0,7);g.stroke();}
    g.beginPath();g.ellipse(128,470,90,26,0,0,7);g.stroke();for(const s of[-1,1]){g.beginPath();g.moveTo(128+s*30,484);g.lineTo(128+s*48,508);g.stroke();}
    g.fillStyle='#4aa3e0';for(const[x,y]of[[100,460],[156,460],[128,480]]){g.beginPath();g.arc(x,y,12,0,7);g.fill();}
    g.fillStyle='#f4f4ee';g.font=`900 40px ${FONT}`;g.textAlign='center';g.textBaseline='middle';['9','8','7','6','5'].forEach((n,i)=>g.fillText(n,cs[i][0],cs[i][1]));
    g.beginPath();g.moveTo(134,82);g.quadraticCurveTo(150,30,128,10);g.stroke();},false);
   flat(-47.0,-283,2.2,4.4,new THREE.MeshLambertMaterial({map:t,transparent:true,depthWrite:false}),0.179);}
  // 交通號誌（紅色底座）
  const st=tex(128,128,(g,W,H)=>{g.fillStyle='#ffffff';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#d62828';g.lineWidth=14;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.strokeStyle='#111';g.lineWidth=9;g.beginPath();g.moveTo(74,100);g.lineTo(74,58);g.quadraticCurveTo(74,40,52,40);g.stroke();g.fillStyle='#111';g.beginPath();g.moveTo(34,40);g.lineTo(54,26);g.lineTo(54,54);g.fill();g.strokeStyle='#d62828';g.lineWidth=9;g.beginPath();g.moveTo(26,102);g.lineTo(102,26);g.stroke();},false);
  const SM=new THREE.MeshLambertMaterial({map:st,transparent:true,alphaTest:0.3,side:THREE.DoubleSide});
  for(const[x,z]of[[-45.95,-306],[-50.0,-293],[-45.95,-276],[-50.0,-322]]){cyl(x,0.15,z,0.3,0.36,0.2,M('#c0392b'),16);cyl(x,0.35,z,0.035,0.035,1.3,M('#d62828'),6);const d=new THREE.Mesh(new THREE.CircleGeometry(0.34,24),SM);d.position.set(x,1.85,z);S.add(d);addCol(x-0.3,z-0.3,x+0.3,z+0.3);}
  // 腳踏車棚（樹那邊）＋小腳踏車、藍色桶子、長椅
  {const x1=-52,x2=-50.3,z1=-302,z2=-288;for(const x of[x1+0.15,x2-0.15])for(const z of[z1+0.2,z2-0.2,(z1+z2)/2])boxR(x-0.06,x+0.06,z-0.06,z+0.06,0.15,2.5,M('#3d2f28'),{col:1});
   const rf=addBox((x1+x2)/2,2.65,(z1+z2)/2,2.3,0.08,z2-z1+0.4,M('#2f7f7a'),{});rf.rotation.z=-0.12;
   for(let i=0;i<6;i++){const z=z1+1.2+i*2.1,c=pick(['#e05a8a','#d62828','#7d4ea3','#e05a8a']);const g=new THREE.Group();for(const dz of[-0.32,0.32]){const w=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.035,6,14),M('#222'));w.position.set(0,0.35,dz);w.rotation.y=Math.PI/2;g.add(w);}
    const fr=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,0.7),M(c));fr.position.y=0.55;g.add(fr);const sp=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.35,0.05),M(c));sp.position.set(0,0.62,-0.1);g.add(sp);const hb=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.04,0.04),M('#ddd'));hb.position.set(0,0.8,0.3);g.add(hb);
    g.position.set(-51.3,0.15,z);g.rotation.y=0.25;S.add(g);}
   for(const z of[-312,-310.4,-308.8,-307.2,-286,-284.4,-282.8,-266,-264.4])cyl(-51.6,0.15,z,0.3,0.3,0.85,M('#1f6fd1'),14),addCol(-51.9,z-0.3,-51.3,z+0.3);
   for(const z of[-280,-262])boxR(-51.9,-51.2,z-0.9,z+0.9,0.45,0.08,TM(T_WOOD),{col:1});}
  // 玩具小汽車（紅色車身、白色車頂）
  const toyCar=(c)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.62,0.42,0.95),M(c));b.position.y=0.38;g.add(b);const h=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.28,0.4),M(c));h.position.set(0,0.62,0.32);g.add(h);
   for(const[dx,dz]of[[-0.25,-0.35],[0.25,-0.35],[-0.25,0.18],[0.25,0.18]]){const p=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.55,0.05),M('#fff6dc'));p.position.set(dx,0.85,dz);g.add(p);}
   const top=new THREE.Mesh(new THREE.BoxGeometry(0.66,0.07,0.75),M('#fff6dc'));top.position.set(0,1.14,-0.08);g.add(top);
   for(const[dx,dz]of[[-0.33,-0.3],[0.33,-0.3],[-0.33,0.3],[0.33,0.3]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.11,0.07,10),M('#222'));w.rotation.z=Math.PI/2;w.position.set(dx,0.13,dz);g.add(w);}g.traverse(m=>{if(m.isMesh)m.castShadow=true;});return g;};
  for(const[x,z,ry,c]of[[-46.6,-296,0.3,'#d62828'],[-49.2,-279.5,-2.6,'#f2c12e'],[-46.4,-262.5,1.4,'#d62828']]){const g=toyCar(c);g.position.set(x,0.15,z);g.rotation.y=ry;scene.add(g);addCol(x-0.4,z-0.5,x+0.4,z+0.5);}
  window.toyCar=toyCar;
  // 木頭樓梯平台（靠五育樓，幼兒園門口）
  {const W=TM(T_WOOD,{color:'#8a5a3c'}),RL=M('#5a3a2a'),Y=1.35;boxR(-46.7,-45.05,-292,-279,0.15,Y-0.15,W,{});walkRects.unshift([-46.7,-292,-45.05,-279,Y]);
   for(let i=0;i<5;i++){const h=0.35+0.2*i,x=-48.7+0.4*i;boxR(x,x+0.4,-289.5,-287.3,0.15,h-0.15,W,{});walkRects.unshift([x,-289.5,x+0.4,-287.3,h]);}
   for(const[za,zb]of[[-292,-289.5],[-287.3,-279]]){for(let z=za;z<=zb+0.01;z+=0.6)boxR(-46.75,-46.65,z-0.04,z+0.04,Y,0.95,RL,{cast:false});boxR(-46.78,-46.62,za,zb,Y+0.9,0.08,RL,{cast:false});addCol(-46.8,za,-46.6,zb);}
   for(let z=-292;z<=-279;z+=1.3)boxR(-46.7,-46.55,z-0.08,z+0.08,0.15,Y-0.15,RL,{cast:false});}
  // 北邊：大型遊樂設施（塔＋溜滑梯）、小溜滑梯、小房子
  slideTower(-48.6,-327,1.6,'#e04a3a','#7d4ea3');chute(-48.6,1.6,-325.9,-48.6,0.32,-322.2,0.62,M('#f2c12e'),M('#f39c34'));
  for(let i=0;i<4;i++)boxR(-47.35+0.32*i,-47.03+0.32*i,-327.5,-326.5,0.15,1.5-0.36*i,M('#2f74d0'),{});
  {const hx=-50.6,hz=-266;boxR(hx-0.9,hx+0.9,hz-0.9,hz+0.9,0.15,1.3,M('#f6e3b4'),{col:1});prismRoof(hx-1.1,hx+1.1,hz-1.1,hz+1.1,1.45,0.8,false,M('#e04a3a'));vplane(hx+0.91,0.75,hz,0.6,0.9,M('#7a5a3c'),Math.PI/2);}
  // 低矮彩色圍籬（南邊與菜園分開；北邊留門）
  for(const[xa,xb,z]of[[KX1,KX2,KZ2],[KX1,-49,KZ1],[-46.5,KX2,KZ1]]){for(let x=xa;x<xb;x+=0.3)boxR(x,x+0.12,z-0.05,z+0.05,0.15,0.8,M(pick(['#e63946','#f2c12e','#2f74d0','#2fa36b'])),{cast:false});addCol(xa,z-0.1,xb,z+0.1);}
  vplane(-48.6,1.7,KZ2-0.06,3.4,0.5,signMat('五華附幼 遊樂場','#ff7aa2','#ffffff',false,0.3),Math.PI);cyl(-50.4,0.15,KZ2-0.08,0.04,0.04,1.95,M('#7a5a3c'),5);cyl(-46.8,0.15,KZ2-0.08,0.04,0.04,1.95,M('#7a5a3c'),5);
  for(let z=-327;z<-259;z+=8.5){const tx=-51.5+R(-0.2,0.2),tz=z+R(-0.8,0.8);TREE_SPOTS.push([tx,tz,'tall',R(12,16)]);cyl(tx,0.15,tz,0.34,0.34,1.6,M('#2f6fd1'),14);addCol(tx-0.35,tz-0.35,tx+0.35,tz+0.35);}
  mapRects.push([KX1,KZ1,KX2,KZ2,'#3f9a52']);}
}

// ===================== 校長宿舍（西北角）=====================
{const x1=-50.6,x2=-41.4,z1=-410.6,z2=-403.6;boxR(x1,x2,z1,z2,0.15,3.2,[M('#efe6cf'),M('#efe6cf'),M('#ddd'),M('#ddd'),M('#efe6cf'),M('#efe6cf')],{col:1,block:1});
 boxR(x1,x2,z1,z2,0.15,0.6,M('#b8a88a'),{cast:false});prismRoof(x1-0.6,x2+0.6,z1-0.6,z2+0.6,3.35,1.5,true,M('#a8452f'));
 const F=FZ(z2,1);door3(F,-46,0.15,1.0,{mat:M('#6b3a24')});win3(F,-48.6,1.2,1.5,1.2,{mull:2});win3(F,-43.4,1.2,1.5,1.2,{mull:2});
 vplane(-44.9,2.1,z2+0.02,1.3,0.3,signMat('校長宿舍','#7a5a3c','#f3e3b0',false,0.25),0);
 for(let x=x1;x<=x2;x+=0.5)boxR(x,x+0.08,-399.6,-399.5,0.15,0.75,M('#f2f0ea'),{cast:false});boxR(x1,x2,-399.6,-399.5,0.6,0.06,M('#f2f0ea'),{cast:false});addCol(x1,-399.65,-46.6,-399.45);addCol(-45.4,-399.65,x2,-399.45);
 pot(-49.6,-402.6,'#b5683f',0.8);pot(-42.4,-402.6,'#b5683f',0.8);TREE_SPOTS.push([-50.4,-401,'school']);
 mapRects.push([x1,z1,x2,z2,'#a8452f']);}

// ===================== 六藝樓北側：紅磚廣場、日晷、遊樂場 =====================
{const bt=tex(128,128,(g,W,H)=>{g.fillStyle='#b5523f';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=16)for(let x=-(y/16%2)*16;x<W;x+=32){g.fillStyle=pick(['#c25f48','#b0503c','#c96a52','#a94a37']);g.fillRect(x+1,y+1,30,14);}});
 bt.repeat.set(85/2,7.2/2);flat(9.5,-334.95,85,7.1,PAINT('#fff',{map:bt}),0.168);mapRects.push([-33,-338.5,52,-331.4,'#b5523f']);
 // 日晷（八角形）
 {const cx=13,cz=-335.2;const oc=new THREE.Mesh(new THREE.CylinderGeometry(2.7,2.7,0.35,8),M('#a89f8e'));oc.rotation.y=Math.PI/8;oc.position.set(cx,0.325,cz);oc.castShadow=true;S.add(oc);
  const dt=tex(256,256,(g,W,H)=>{g.fillStyle='#8e877b';g.fillRect(0,0,W,H);g.strokeStyle='#f2f0ea';g.lineWidth=6;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.moveTo(W/2+Math.cos(a)*30,H/2+Math.sin(a)*30);g.lineTo(W/2+Math.cos(a)*120,H/2+Math.sin(a)*120);g.stroke();}
   g.beginPath();g.arc(W/2,H/2,40,0,7);g.stroke();g.fillStyle='#fff';g.font=`700 16px ${FONT}`;g.textAlign='center';['12','3','6','9'].forEach((t,i)=>{const a=-Math.PI/2+i*Math.PI/2;g.fillText(t,W/2+Math.cos(a)*108,H/2+Math.sin(a)*108+6);});},false);
  const top=new THREE.Mesh(new THREE.CircleGeometry(2.55,8),new THREE.MeshLambertMaterial({map:dt}));top.rotation.set(-Math.PI/2,0,Math.PI/8);top.position.set(cx,0.505,cz);S.add(top);
  cyl(cx,0.5,cz,0.3,0.36,0.75,M('#cfc6b0'),10);const gn=addBox(cx,1.25,cz,0.04,0.5,0.7,M('#3b3f44'),{});gn.rotation.x=0.5;
  for(let i=0;i<4;i++){const a=i/4*Math.PI*2+Math.PI/4;const x=cx+Math.cos(a)*2.5,z=cz+Math.sin(a)*2.5;cyl(x,0.5,z,0.18,0.18,0.5,M('#cfc6b0'),8);const f=new THREE.Mesh(new THREE.IcosahedronGeometry(0.22,0),M('#e98fb4'));f.position.set(x,1.12,z);S.add(f);}
  walkRects.unshift([cx-2.4,cz-2.4,cx+2.4,cz+2.4,0.5]);addCol(cx-0.4,cz-0.4,cx+0.4,cz+0.4);vplane(cx,0.33,cz+2.6,1.4,0.3,signMat('日晷','#efe7d2','#5a3e2a',false,0.25),0);}
 // 遊樂場（操場旁）：黑色地墊、木條圍牆的木頭遊戲屋、紅色溜滑梯、圓形木頭椅、鞦韆，旁邊一棵大樹
 {const BLK=PAINT('#2c2d2f'),STEEL=M('#c9ccd0'),WD=TM(T_WOOD,{color:'#a87a52'}),POST=M('#4a3a2e'),SLAT=M('#b7a86e'),SLAT2=M('#a8995e'),RED=M('#7a2430');
  {const t=tex(128,128,(g,W,H)=>{g.fillStyle='#2c2d2f';g.fillRect(0,0,W,H);speckle(g,W,H,900,['#3a3b3e','#222'],1.5,.3,.7);g.fillStyle='rgba(60,120,80,.5)';g.fillRect(0,96,W,32);});t.repeat.set(4,3);flat(-40.5,-340.2,15,11.6,PAINT('#fff',{map:t}),0.172);}
  mapRects.push([-48,-346,-33,-334.4,'#2c2d2f']);
  // 木頭遊戲屋：高低兩個平台、木條圍牆、斜坡
  const X=-38.4,Z=-340.6,H1=1.3,H2=0.7;
  for(const dx of[-1.3,1.3])for(const dz of[-1.3,1.3])boxR(X+dx-0.09,X+dx+0.09,Z+dz-0.09,Z+dz+0.09,0.15,3.4,POST,{});
  boxR(X-1.4,X+1.4,Z-1.4,Z+1.4,H1-0.1,0.1,WD,{});addCol(X-1.45,Z-1.45,X+1.45,Z+1.45);
  for(let i=0;i<16;i++){const x=X-1.3+i*0.175;boxR(x-0.065,x+0.065,Z-1.45,Z-1.35,0.35,3.0-(i%3)*0.12,i%2?SLAT:SLAT2,{});}
  for(let i=0;i<16;i++){const z=Z-1.3+i*0.175;boxR(X+1.35,X+1.45,z-0.065,z+0.065,0.35,3.0-(i%3)*0.12,i%2?SLAT:SLAT2,{});}
  boxR(X-1.45,X+1.45,Z-1.45,Z-1.35,2.4,0.09,POST,{});boxR(X+1.35,X+1.45,Z-1.45,Z+1.45,2.4,0.09,POST,{});
  boxR(X-0.6,X+0.6,Z+1.35,Z+1.45,H1,0.8,SLAT,{});
  {const X2=X+2.6;for(const dx of[-0.9,0.9])for(const dz of[-0.9,0.9])boxR(X2+dx-0.08,X2+dx+0.08,Z+dz-0.08,Z+dz+0.08,0.15,1.6,POST,{});boxR(X2-1,X2+1,Z-1,Z+1,H2-0.08,0.08,WD,{});addCol(X2-1,Z-1,X2+1,Z+1);
   for(let i=0;i<4;i++)boxR(X2+1+i*0.35,X2+1.35+i*0.35,Z-0.5,Z+0.5,0.15,H2-0.15-i*0.14,WD,{});
   const rp=addBox(X+1.75,H2+0.15,Z+0.6,0.9,0.06,0.9,WD,{});rp.rotation.z=0.6;}
  // 紅色溜滑梯（半管）
  {const L=Math.hypot(3.7,0.95),th=Math.atan2(0.95,3.7);const g=new THREE.Group();g.position.set(X-1.4-1.85,(H1+0.35)/2+0.05,Z);g.rotation.z=th;
   const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,L,18,1,true,Math.PI*0.5,Math.PI),new THREE.MeshLambertMaterial({color:'#7a2430',side:THREE.DoubleSide}));tr.rotation.z=Math.PI/2;tr.castShadow=true;g.add(tr);S.add(g);
   const hood=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.62,1.0,18,1,true),new THREE.MeshLambertMaterial({color:'#6a1f2a',side:THREE.DoubleSide}));hood.rotation.z=Math.PI/2;hood.position.set(X-1.7,H1+0.45,Z);hood.castShadow=true;S.add(hood);
   boxR(X-5.4,X-4.9,Z-0.5,Z+0.5,0.15,0.2,RED,{});addCol(X-5.2,Z-0.55,X-1.4,Z+0.55);}
  // 銀色螺旋管狀滑梯（從平台東南角下來）
 {const pts=[];for(let i=0;i<=40;i++){const u=i/40,a=-Math.PI/2+u*Math.PI*2.2;pts.push(new THREE.Vector3(-36.2+Math.cos(a)*1.15,1.25-1.0*u,-343.4+Math.sin(a)*1.15));}pts.unshift(new THREE.Vector3(-37.1,1.32,-341.9));
  const tb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),60,0.42,14,false),new THREE.MeshStandardMaterial({color:'#c9ccd0',metalness:0.6,roughness:0.35,side:THREE.DoubleSide}));tb.castShadow=true;S.add(tb);cyl(-36.2,0.15,-343.4,0.12,0.12,1.5,M('#9aa0a6'),8);addCol(-37.6,-344.8,-34.8,-342);}
 {const nt=tex(128,512,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#e9e2cf';g.lineWidth=4;g.fillStyle='#e9e2cf';g.font='700 46px sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<8;i++){g.strokeRect(14,8+i*62,100,56);g.fillText(String(i+1),64,36+i*62);}},false);
  flat(-34.3,-339.4,1.3,5,new THREE.MeshLambertMaterial({map:nt,transparent:true,depthWrite:false}),0.176);
  for(const[x,z,w,d,c]of[[-40.5,-334.6,15,0.35,'#e8b62e'],[-40.5,-345.8,15,0.35,'#7d4ea3'],[-47.8,-340.2,0.35,11.6,'#e8b62e'],[-33.2,-340.2,0.35,11.6,'#7d4ea3']])flat(x,z,w,d,PAINT(c),0.177);}
 // 圓形木頭椅
  {const cx=-41.6,cz=-336.6;const sh=new THREE.Shape();sh.absarc(0,0,1.45,0,Math.PI*1.25,false);sh.absarc(0,0,0.95,Math.PI*1.25,0,true);
   const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.42,bevelEnabled:false,curveSegments:24}),WD);m.rotation.x=-Math.PI/2;m.position.set(cx,0.15,cz);m.castShadow=true;S.add(m);addCol(cx-1.4,cz-1.4,cx+1.4,cz-0.2);}
  // 鞦韆
  {const x0=-47.6,x1=-42.8,z=-343.8,H=2.7,RD=M('#7a2430');for(const x of[x0,x1]){for(const dz of[-1,1]){const p=addBox(x,0.15,z+dz*0.38,0.1,H,0.1,RD,{});p.rotation.x=-dz*0.285;}addCol(x-0.15,z-1.3,x+0.15,z+1.3);}
   boxR(x0,x1,z-0.06,z+0.06,H+0.05,0.12,RD,{});
   window.SWINGS=[];for(const sx of[-46.4,-44.0]){const g=new THREE.Group();g.position.set(sx,H+0.1,z);for(const dx of[-0.24,0.24]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,2.15,4),STEEL);c.position.set(dx,-1.075,0);g.add(c);}
    const seat=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.05,0.26),M('#2d3142'));seat.position.y=-2.17;seat.castShadow=true;g.add(seat);scene.add(g);SWINGS.push({g,x:sx,z,top:H+0.1,a:0,ph:R(0,6)});}}
  // 一棵大樹
  {const tx=-46.2,tz=-337.4;const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.62,4.6,12),M('#5a4232'));tr.position.set(tx,2.45,tz);tr.castShadow=true;S.add(tr);
   for(const[a,l]of[[0.6,2.6],[2.4,2.3],[4.3,2.5]]){const b=addBox(tx+Math.cos(a)*0.9,3.6,tz+Math.sin(a)*0.9,0.22,l,0.22,M('#5a4232'),{});b.rotation.set(Math.sin(a)*0.7,0,-Math.cos(a)*0.7);}
   for(const[dx,dy,dz,r]of[[0,6.6,0,3.4],[2.2,5.6,1.2,2.6],[-2.3,5.8,-0.8,2.7],[0.8,5.4,-2.4,2.4],[-1.2,5.2,2.3,2.4],[0.3,7.8,0.4,2.2]]){const c=new THREE.Mesh(new THREE.IcosahedronGeometry(r,1),M(pick(['#3f7a30','#4c8a3a','#376b2a'])));c.position.set(tx+dx,dy,tz+dz);c.scale.y=0.8;c.castShadow=true;S.add(c);}
   const ring=new THREE.Mesh(new THREE.CylinderGeometry(1.2,1.3,0.3,16),M('#8f8577'));ring.position.set(tx,0.3,tz);S.add(ring);addCol(tx-0.7,tz-0.7,tx+0.7,tz+0.7);}
  cyl(-33.6,0.15,-337.2,0.05,0.05,1.6,M('#7a5a3c'),5);vplane(-33.6,1.55,-337.15,1.8,0.42,signMat('遊樂場','#ffffff','#7a2430',false,0.3),0);}}

// ===================== 大樓名稱：一心樓、二聖樓、三民樓、四維樓、五育樓、六藝樓 =====================
{const nb=(x,z,ry,t,c,w=5.4)=>{const y=TOPY+0.48;const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;const b=new THREE.Mesh(new THREE.BoxGeometry(w+0.25,1.05,0.12),M('#f3efe4'));b.position.z=-0.07;g.add(b);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,0.88),signMat(t,c,'#ffffff',false,0.42));g.add(p);S.add(g);};
 nb(0,BZ1-2.42,Math.PI,'一心樓','#e85b8a');
 nb(0,-257+2.42,0,'三民樓','#8b6b4a');nb(0,-269-2.42,Math.PI,'三民樓','#8b6b4a');
 nb(-17,-331-0.08,Math.PI,'六藝樓','#2f7fd6',6);nb(0,-307+2.42,0,'六藝樓','#2f7fd6');
 nb(41.08,-238,Math.PI/2,'二聖樓','#e0a81e');nb(25-2.42,-235,-Math.PI/2,'二聖樓','#e0a81e');
 nb(41.08,-297,Math.PI/2,'四維樓','#7d4ea3');nb(25-2.42,-288,-Math.PI/2,'四維樓','#7d4ea3');
 nb(-45.08,-267.5,-Math.PI/2,'五育樓','#f08a24',6);nb(-29+2.42,-288,Math.PI/2,'五育樓','#f08a24');}

const TRACK={x:-18,z:-371};
{const outer=new THREE.Shape();outer.absellipse(0,0,21,32,0,Math.PI*2,false);const hole=new THREE.Path();hole.absellipse(0,0,14.5,25.5,0,Math.PI*2,true);outer.holes.push(hole);
 const tr=new THREE.Mesh(new THREE.ShapeGeometry(outer,64),PAINT('#ad4d3c'));tr.rotation.x=-Math.PI/2;tr.position.set(TRACK.x,0.17,TRACK.z);tr.receiveShadow=true;S.add(tr);
 for(let k=0;k<6;k++){const r1=14.5+6.5*k/6,r2=14.5+6.5*(k+1)/6;const o=new THREE.Shape();o.absellipse(0,0,r2,r2+11,0,Math.PI*2,false);const h=new THREE.Path();h.absellipse(0,0,r1,r1+11,0,Math.PI*2,true);o.holes.push(h);const m=new THREE.Mesh(new THREE.ShapeGeometry(o,64),PAINT(k%2?'#b4483a':'#3f86d6'));m.rotation.x=-Math.PI/2;m.position.set(TRACK.x,0.172,TRACK.z);m.receiveShadow=true;S.add(m);}
 const inner=new THREE.Shape();inner.absellipse(0,0,14.5,25.5,0,Math.PI*2,false);const gt=T_GRASS.clone();gt.needsUpdate=true;gt.repeat.set(0.15,0.15);
 const fld=new THREE.Mesh(new THREE.ShapeGeometry(inner,64),PAINT('#fff',{map:gt}));fld.rotation.x=-Math.PI/2;fld.position.set(TRACK.x,0.17,TRACK.z);fld.receiveShadow=true;S.add(fld);
 const lp=[];for(const k of[0.25,0.5,0.75]){const rx=14.5+6.5*k,rz=25.5+6.5*k;for(let i=0;i<96;i++){const a1=i/96*Math.PI*2,a2=(i+1)/96*Math.PI*2;lp.push(TRACK.x+Math.cos(a1)*rx,0.19,TRACK.z+Math.sin(a1)*rz,TRACK.x+Math.cos(a2)*rx,0.19,TRACK.z+Math.sin(a2)*rz);}}
 const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));scene.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xe9e4d8})));
 mapRects.push([-39,-403,3,-339,'#ad4d3c']);
 const ct=tex(256,256,(g,W,H)=>{g.fillStyle='#3d8fd6';g.fillRect(0,0,W,H);g.fillStyle='#b9504a';g.beginPath();g.arc(W/2,14,64,0,Math.PI);g.fill();g.beginPath();g.arc(W/2,H-14,64,Math.PI,0);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(10,10,W-20,H-20);g.beginPath();g.moveTo(10,H/2);g.lineTo(W-10,H/2);g.stroke();g.beginPath();g.arc(W/2,H/2,28,0,7);g.stroke();},false);
 // 籃球場：三面，長邊沿東西向，籃框朝向東側校門（集賢路）
 const cm=PAINT('#fff',{map:ct});const POLE=M('#3d8fd1'),BOARD=M('#fbfbf8'),RIM=M('#e8552f');window.NETS=[];
 for(const z of[-346.5,-364,-381.5]){flat(21,z,14,27,cm,0.17,Math.PI/2);
  for(const s of[-1,1]){const px=21+s*14.3;cyl(px,0.15,z,0.1,0.12,3.3,M('#e8b51e'),8);boxR(Math.min(px,21+s*13.2),Math.max(px,21+s*13.2),z-0.07,z+0.07,3.1,0.12,POLE,{});
   cyl(px,0.15,z,0.32,0.36,0.3,M('#3d3d3d'),10);addCol(px-0.2,z-0.2,px+0.2,z+0.2);
   const bx=21+s*13.2;boxR(bx-0.03,bx+0.03,z-0.9,z+0.9,2.75,1.05,BOARD,{});
   for(const[a,b,y,h]of[[z-0.3,z+0.3,2.95,0.04],[z-0.3,z+0.3,3.4,0.04],[z-0.3,z-0.26,2.95,0.49],[z+0.26,z+0.3,2.95,0.49]])boxR(bx-s*0.035-0.01,bx-s*0.035+0.01,a,b,y,h,RIM,{cast:false});
   for(const[a,b,y,h]of[[z-0.9,z+0.9,2.75,0.05],[z-0.9,z+0.9,3.75,0.05],[z-0.9,z-0.85,2.75,1.05],[z+0.85,z+0.9,2.75,1.05]])boxR(bx-s*0.035-0.01,bx-s*0.035+0.01,a,b,y,h,M('#1f3b63'),{cast:false});
   const rim=new THREE.Mesh(new THREE.TorusGeometry(0.23,0.018,6,18),RIM);rim.rotation.x=Math.PI/2;rim.position.set(bx-s*0.28,3.05,z);S.add(rim);HOOPS.push({x:bx-s*0.28,y:3.05,z,name:'綜合球場'});boxR(Math.min(bx,bx-s*0.06),Math.max(bx,bx-s*0.06),z-0.06,z+0.06,3.0,0.06,RIM,{cast:false});
   const net=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.13,0.42,10,3,true),new THREE.MeshBasicMaterial({color:0xf2f2f2,wireframe:true,transparent:true,opacity:0.85}));net.position.set(bx-s*0.28,2.83,z);scene.add(net);NETS.push(net);}}
 mapRects.push([7,-389,35,-339,'#3c7a68']);}
// 司令台：面向操場（東），可從正面與兩側樓梯走上去
{const X1=-50,X2=-43.5,Z1=-381,Z2=-361,TOP=1.32;
 const TILE=TM(tex(128,64,(g,W,H)=>{g.fillStyle='#cdbfa5';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=16)for(let x=-(y/16%2)*16;x<W;x+=32){g.fillStyle=pick(['#c7b89c','#d3c6ad','#bfae91']);g.fillRect(x+1,y+1,30,14);}}));
 const STONE=M('#cfc6b0'),TOPM=M('#b9ae97'),CREAM=M('#efe8d6'),GRN=M('#3a7a5a'),RAIL=M('#e9ecef');
 boxR(X1,X2,Z1,Z2,0.15,1.05,[TILE,TILE,STONE,STONE,TILE,TILE],{tu:2,tv:1,block:1});
 boxR(X1-0.15,X2+0.15,Z1-0.15,Z2+0.15,1.2,0.12,TOPM,{});
 walkRects.unshift([X1,Z1,X2,Z2,TOP]);
 // 正面樓梯（中央）與兩側樓梯
 const SA=-374,SB=-368;
 for(let i=0;i<4;i++){const xa=X2+0.5*(3-i),h=0.27+0.23*i;boxR(xa,xa+0.5,SA,SB,0.15,h-0.15,[STONE,STONE,TOPM,STONE,STONE,STONE],{});walkRects.unshift([xa,SA,xa+0.5,SB,h]);
  for(const[za,zb]of[[Z1-0.5*(4-i),Z1-0.5*(3-i)],[Z2+0.5*(3-i),Z2+0.5*(4-i)]]){boxR(-48,-45.5,za,zb,0.15,h-0.15,[STONE,STONE,TOPM,STONE,STONE,STONE],{});walkRects.unshift([-48,za,-45.5,zb,h]);}}
 for(const[za,zb]of[[Z1-2,Z1],[Z2,Z2+2]]){boxR(-48.2,-48,za,zb,0.15,1.2,STONE,{col:1});boxR(-45.5,-45.3,za,zb,0.15,1.2,STONE,{col:1});}
 for(const z of[SA,SB])boxR(X2,X2+2,z-0.1,z+0.1,0.15,0.6,STONE,{col:1});
 // 外緣碰撞（留出樓梯口）
 addCol(X2-0.1,Z1,X2+0.05,SA);addCol(X2-0.1,SB,X2+0.05,Z2);addCol(X1,Z1-0.05,-48,Z1+0.1);addCol(-45.5,Z1-0.05,X2,Z1+0.1);addCol(X1,Z2-0.1,-48,Z2+0.05);addCol(-45.5,Z2-0.1,X2,Z2+0.05);
 // 欄杆
 const rail=(xa,za,xb,zb)=>{const L=Math.hypot(xb-xa,zb-za),n=Math.max(1,Math.round(L/1.2));for(let i=0;i<=n;i++){const t=i/n;cyl(xa+(xb-xa)*t,TOP,za+(zb-za)*t,0.03,0.03,0.95,RAIL,6);}
  boxR(Math.min(xa,xb)-0.04,Math.max(xa,xb)+0.04,Math.min(za,zb)-0.04,Math.max(za,zb)+0.04,TOP+0.92,0.06,RAIL,{cast:false});boxR(Math.min(xa,xb)-0.02,Math.max(xa,xb)+0.02,Math.min(za,zb)-0.02,Math.max(za,zb)+0.02,TOP+0.45,0.04,RAIL,{cast:false});};
 rail(X2-0.1,Z1+0.1,X2-0.1,SA);rail(X2-0.1,SB,X2-0.1,Z2-0.1);rail(X1+0.4,Z1+0.1,-48,Z1+0.1);rail(-45.5,Z1+0.1,X2-0.1,Z1+0.1);rail(X1+0.4,Z2-0.1,-48,Z2-0.1);rail(-45.5,Z2-0.1,X2-0.1,Z2-0.1);
 // 背牆、校徽、標語
 boxR(X1-0.4,X1,Z1-0.2,Z2+0.2,0.15,6.4,[CREAM,CREAM,CREAM,CREAM,CREAM,CREAM],{col:1,block:1});
 const emb=tex(256,256,(g,W,H)=>{g.fillStyle='#1f6b4a';g.beginPath();g.arc(W/2,H/2,120,0,7);g.fill();g.fillStyle='#f3e3b0';g.beginPath();g.arc(W/2,H/2,104,0,7);g.fill();g.fillStyle='#1f6b4a';g.beginPath();g.arc(W/2,H/2,92,0,7);g.fill();
  g.fillStyle='#ffd23f';g.save();g.translate(W/2,H/2-26);g.beginPath();for(let i=0;i<10;i++){const r=i%2?16:40,a=i/10*Math.PI*2-Math.PI/2;g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.closePath();g.fill();g.restore();
  g.fillStyle='#fff';g.font=`900 54px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('五華',W/2,H/2+44);},false);
 vplane(X1+0.02,3.6,(Z1+Z2)/2,2.4,2.4,new THREE.MeshLambertMaterial({map:emb,transparent:true,alphaTest:0.5}),Math.PI/2);
 const ban=tex(512,96,(g,W,H)=>{g.fillStyle='#b23a48';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font=`900 52px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('健康 ‧ 快樂 ‧ 有禮貌',W/2,H/2+2);},false);
 for(const zc of[-377.6,-364.4])vplane(X1+0.02,3.6,zc,4.2,0.75,new THREE.MeshLambertMaterial({map:ban}),Math.PI/2);
 {const mt=tex(1024,512,(g,W,H)=>{const T=7;for(let y=0;y<H;y+=T)for(let x=0;x<W;x+=T){g.fillStyle=pick(['#e9e6df','#dcd8cf','#f2efe8','#cfd8d2']);g.fillRect(x,y,T-1,T-1);}
   const blob=(cx,cy,r,cols)=>{for(let y=-r;y<r;y+=T)for(let x=-r;x<r;x+=T)if(x*x+y*y<r*r){g.fillStyle=pick(cols);g.fillRect(cx+x,cy+y,T-1,T-1);}};
   for(let x=0;x<W;x+=T)for(let y=Math.floor(260+Math.sin(x/90)*50);y<H;y+=T){g.fillStyle=pick(['#2f6a4a','#3a7a5a','#25503a','#4a8a62']);g.fillRect(x,y,T-1,T-1);}
   for(let x=0;x<W;x+=T)for(let y=Math.floor(400+Math.sin(x/120)*30);y<Math.floor(440+Math.sin(x/120)*30);y+=T){g.fillStyle=pick(['#e04a3a','#f39c34','#f2c12e']);g.fillRect(x,y,T-1,T-1);}
   for(const[cx,cy]of[[90,380],[200,430],[820,390],[930,440],[700,450]]){blob(cx,cy,62,['#f2c12e','#f6d24a','#e8b62e']);blob(cx,cy,26,['#5a3a1e','#3e2814','#7a4a22']);}
   blob(470,250,62,['#f3c9a8','#f0bf9a']);blob(470,215,64,['#c06a2a','#a85a22']);blob(470,262,52,['#f3c9a8','#f0bf9a']);blob(600,260,58,['#f3c9a8','#f0bf9a']);blob(600,226,60,['#e8b05a','#d9a04a']);blob(600,270,48,['#f3c9a8']);
   blob(470,380,70,['#2f4a7a','#3a5a8a']);blob(600,380,70,['#e04a3a','#c0392b']);for(const[cx,cy]of[[400,110],[700,90],[780,200]])blob(cx,cy,30,['#e04a3a','#d62828']);
   g.fillStyle='#2a1a12';g.font=`900 92px ${FONT}`;g.textBaseline='top';['健','康','成','長'].forEach((c,i)=>g.fillText(c,30+i*92,30+i*28));},false);
  vplane(X1+0.08,3.3,(Z1+Z2)/2,Z2-Z1-0.4,4.0,new THREE.MeshLambertMaterial({map:mt,emissive:0x222222}),Math.PI/2);}
 // 柱子、屋頂、招牌
 for(const z of[Z1+0.45,SA-0.3,SB+0.3,Z2-0.45]){boxR(X2-0.75,X2-0.2,z-0.27,z+0.27,TOP,4.3,CREAM,{col:1});boxR(X2-0.8,X2-0.15,z-0.32,z+0.32,TOP,0.35,GRN,{});boxR(X2-0.8,X2-0.15,z-0.32,z+0.32,TOP+4.0,0.3,M('#e19a34'),{});}
 boxR(X1-0.6,X2+0.7,Z1-0.6,Z2+0.6,5.6,0.35,CREAM,{block:1});boxR(X1-0.65,X2+0.75,Z1-0.65,Z2+0.65,5.95,0.12,GRN,{});
 prismRoof(X1-0.8,X2+0.9,Z1-0.8,Z2+0.8,6.07,1.3,false,MAT_SLATE);
 vplane(X2+0.76,5.78,(Z1+Z2)/2,4.6,0.62,signMat('司令台','#b23a48','#ffffff',false,0.3),Math.PI/2);
 // 講台與麥克風
 {const lx=-45.3,lz=-371;boxR(lx-0.35,lx+0.35,lz-0.55,lz+0.55,TOP,1.05,[TM(T_WOOD),TM(T_WOOD),TM(T_WOOD),M('#5a4030'),TM(T_WOOD),TM(T_WOOD)],{col:1});
  boxR(lx-0.42,lx+0.42,lz-0.62,lz+0.62,TOP+1.05,0.06,M('#6b4a32'),{});vplane(lx+0.36,TOP+0.62,lz,0.6,0.6,new THREE.MeshLambertMaterial({map:emb,transparent:true,alphaTest:0.5}),Math.PI/2);
  cyl(lx+0.2,TOP+1.1,lz,0.012,0.012,0.4,M('#333'),5);{const m=new THREE.Mesh(new THREE.SphereGeometry(0.04,8,6),M('#222'));m.position.set(lx+0.32,TOP+1.52,lz);S.add(m);}
  boxR(lx+0.5,lx+1.1,lz-1.7,lz-1.1,TOP,0.75,TM(T_WOOD),{cast:false});boxR(lx+0.55,lx+0.95,lz-1.6,lz-1.2,TOP+0.75,0.02,M('#f2f2f2'),{cast:false});}
 // 喇叭、盆栽、牌匾
 for(const z of[Z1+0.45,Z2-0.45]){const sp=addBox(X2-0.2,TOP+3.3,z,0.4,0.6,0.4,M('#2b2f33'),{});sp.rotation.y=Math.PI/2;sp.rotation.x=0.25;}
 for(const z of[Z1+1.2,Z1+3,Z1+5,SB+1.6,SB+3.6,Z2-1.2]){boxR(X2+0.05,X2+0.75,z-0.45,z+0.45,0.15,0.5,M('#b5683f'),{});for(let i=0;i<4;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(0.13,8,6),M(pick(['#e63946','#ffbe0b','#ff7aa2','#ffffff','#f39c34'])));f.position.set(X2+0.4+R(-0.2,0.2),0.75,z+R(-0.3,0.3));S.add(f);}
  const l=new THREE.Mesh(new THREE.IcosahedronGeometry(0.32,0),M('#4c7d39'));l.scale.set(1,0.6,1.4);l.position.set(X2+0.4,0.7,z);S.add(l);}
 vplane(X2+0.01,0.72,SA-4.4,1.6,0.42,signMat('五華國小 司令台','#efe7d2','#5a4030',false,0.3),Math.PI/2);
 mapRects.push([X1,Z1,X2+2,Z2,'#cfc6b0']);}
cyl(48,0.15,-345,0.07,0.09,10,M('#e0e0e0'),8);
{const t=tex(192,128,(g,W,H)=>{g.fillStyle='#d01c1f';g.fillRect(0,0,W,H);g.fillStyle='#1f3c95';g.fillRect(0,0,W/2,H/2);g.fillStyle='#fff';g.save();g.translate(W/4,H/4);for(let i=0;i<12;i++){g.rotate(Math.PI/6);g.beginPath();g.moveTo(-5,0);g.lineTo(0,-26);g.lineTo(5,0);g.fill();}g.beginPath();g.arc(0,0,13,0,7);g.fill();g.fillStyle='#1f3c95';g.beginPath();g.arc(0,0,11,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(0,0,9.5,0,7);g.fill();g.restore();},false);
 const fm=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.6,8,1),new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));fm.position.set(49.25,9.0,-345);scene.add(fm);window.FLAG=fm;}
{const t=tex(256,256,(g,W,H)=>{g.fillStyle='#b9725f';g.fillRect(0,0,W,H);g.fillStyle='#5aa0d8';g.beginPath();g.moveTo(0,H*.6);g.bezierCurveTo(W*.3,H*.3,W*.6,H*.9,W,H*.5);g.lineTo(W,H*.7);g.bezierCurveTo(W*.6,H,W*.3,H*.5,0,H*.8);g.fill();g.fillStyle='#fff';g.font=`900 40px ${FONT}`;g.fillText('ㄅ ㄆ ㄇ',40,H*.35);},false);flat(48,-330,13,24,PAINT('#fff',{map:t}),0.17);}
for(let x=-48;x<=50;x+=11){if(x<-38||(x>34&&x<48))continue;TREE_SPOTS.push([x,-409,'school']);}for(let z=-405;z<-200;z+=12){if((z<-386&&z>-398)||(z>-350&&z<-334))TREE_SPOTS.push([-49,z,'school']);if(z>-318)TREE_SPOTS.push([52,z,'school']);}
{// ===== 東側（集賢路側）：依校園平面圖 由南到北：家長接送區 → 停車場 → 風雨操場 → 集賢門 → 警衛室 =====
 const WOFF=-(JX_HW+4.6);const bx=z=>LJ(WOFF,z)[0];const RY_OUT=Math.atan2(JXN.x,JXN.z);
 // 斜向圍牆（沿集賢路人行道內側），留出集賢門
 const GZ1=-337.5,GZ2=-322.5;
 for(let z=-412;z<-186.4;z+=2){const z2=Math.min(z+2,-186.4);if(z2>GZ1&&z<GZ2)continue;const a=LJ(WOFF,z),b=LJ(WOFF,z2);const cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2,L=Math.hypot(b[0]-a[0],b[1]-a[1]);
  addBox(cx,0,cz,0.3,1.0,L+0.02,WALLC,{ry:JX_RY,block:1});addBox(cx,1.0,cz,0.12,1.5,L+0.02,MAT_CAGE,{ry:JX_RY,cast:false});addCol(Math.min(a[0],b[0])-0.15,cz-L/2,Math.max(a[0],b[0])+0.15,cz+L/2);}
 for(let z=-410;z<-188;z+=6){if(z>GZ1-2&&z<GZ2+2)continue;const p=LJ(WOFF,z);boxR(p[0]-0.22,p[0]+0.22,p[1]-0.22,p[1]+0.22,0,2.6,WALLC,{});}
 // 南側圍牆延伸到集賢路（中間留車道入口）
 const xs=bx(-186.5);boxR(55,88,-186.6,-186.3,0.15,2.4,[WALLC,WALLC,M('#9d9a8f'),WALLC,MURAL,WALLC],{tu:12,tv:2.4,col:1,block:1});boxR(96,xs,-186.6,-186.3,0.15,2.4,[WALLC,WALLC,M('#9d9a8f'),WALLC,MURAL,WALLC],{tu:12,tv:2.4,col:1,block:1});
 for(const x of[88,96])boxR(x-0.35,x+0.35,-186.8,-186.1,0,2.8,M('#d6cfbf'),{col:1});boxR(88,96,-186.5,-186.4,0,0.05,M('#888'),{cast:false});
 // 家長接送區（z -207 ~ -188）
 const YL=PAINT('#e8c22a');for(let x=58;x<bx(-197)-1;x+=3.2)flat(x,-197.5,0.15,16,YL,0.03);
 flat(80,-206.6,46,0.18,YL,0.03);flat(80,-188.4,46,0.18,YL,0.03);
 {const t=tex(512,128,(g,W,H)=>{g.fillStyle='#e8c22a';g.textAlign='center';g.textBaseline='middle';g.font=`900 90px ${FONT}`;g.fillText('家長接送區',W/2,H/2+4);},false);flat(76,-197.5,11,2.8,PAINT('#fff',{map:t,transparent:true,depthWrite:false}),0.031,Math.PI);}
 {const x=58.6,z1=-204,z2=-191;for(const[a,b]of[[x-1.5,z1],[x+1.5,z1],[x-1.5,z2],[x+1.5,z2]])cyl(a,0,b,0.07,0.07,2.9,M('#5d6266'),6);boxR(x-1.9,x+1.9,z1-0.4,z2+0.4,2.9,0.12,M('#2f8f5b'),{});
  for(const z of[-201,-197,-193])bench(x+0.4,z,-Math.PI/2);vplane(x+1.95,2.6,(z1+z2)/2,4.2,0.6,signMat('家長接送區 請勿久停','#2f8f5b','#ffffff',false,0.3),Math.PI/2);}
 mapRects.push([56,-207,100,-188,'#8a8460']);
 // 停車場（z -250 ~ -209）
 {const t=tex(128,256,(g,W,H)=>{g.strokeStyle='#e8e8e2';g.lineWidth=4;g.strokeRect(2,2,W-4,H+10);},false);const pm=PAINT('#fff',{map:t,transparent:true,depthWrite:false});
  for(const[x,ry]of[[62.5,Math.PI/2],[81.5,-Math.PI/2],[100.5,-Math.PI/2]])for(let z=-211;z>-250;z-=2.6){if(x+2.6>bx(z-1.3)-0.6)continue;flat(x,z,5,2.5,pm,0.026,Math.PI/2);if(rnd()<0.65)decorCar(x,z,ry);}
  vplane(58,2.2,-209,3,0.6,signMat('教職員停車場','#1f5fa8','#ffffff',false,0.3),Math.PI/2);cyl(58,0,-209,0.05,0.05,1.9,M('#888'),5);
  mapRects.push([56,-250,104,-208,'#6b6e74']);}
 // ===== 風雨操場：鋼構桁架屋頂、藍色全場籃球場、兩側牆面籃框 =====
 {const X1=57.4,X2=84.6,Z1=-303,Z2=-253,XC=(X1+X2)/2,EAVE=10,RIDGE=12.4;
  boxR(X1,X2,Z1,Z2,0,0.15,[M('#8f948f'),M('#8f948f'),M('#9ea39d'),M('#8f948f'),M('#8f948f'),M('#8f948f')],{cast:false});walkRects.unshift([X1,Z1,X2,Z2,0.15]);
  const ct=tex(256,512,(g,W,H)=>{g.fillStyle='#9aa09a';g.fillRect(0,0,W,H);for(let k=0;k<2500;k++){g.fillStyle=pick(['rgba(70,80,70,.12)','rgba(255,255,255,.08)']);g.fillRect(R(0,W),R(0,H),R(2,8),R(2,8));}
   for(let k=0;k<6;k++){g.fillStyle='rgba(60,70,60,.18)';g.beginPath();g.ellipse(R(0,W),R(0,H),R(20,60),R(10,30),R(0,3),0,7);g.fill();}
   g.strokeStyle='#f2f2ee';g.lineWidth=3;g.strokeRect(8,8,W-16,H-16);g.beginPath();g.moveTo(8,H/2);g.lineTo(W-8,H/2);g.stroke();g.beginPath();g.arc(W/2,H/2,30,0,7);g.stroke();g.beginPath();g.arc(W/2,8,100,0,Math.PI);g.stroke();g.beginPath();g.arc(W/2,H-8,100,Math.PI,0);g.stroke();
   g.strokeRect(W/2-34,8,68,104);g.strokeRect(W/2-34,H-112,68,104);g.fillStyle='#e8c84a';g.fillRect(W/2-14,H*0.62,28,6);},false);
  flat(XC,(Z1+Z2)/2,15,28,PAINT('#fff',{map:ct}),0.16);
  const STL=M('#c9ced3'),STL2=M('#9aa3ab');
  const cz=[];for(let z=Z1;z<=Z2+0.01;z+=50/7)cz.push(z);
  for(const z of cz){for(const x of[X1+0.3,X2-0.3]){boxR(x-0.32,x+0.32,z-0.32,z+0.32,0.15,EAVE,M('#8ec5e6'),{col:1});boxR(x-0.36,x+0.36,z-0.36,z+0.36,0.15,1.4,M('#1f3fa8'),{cast:false});}
   boxR(X1,X2,z-0.12,z+0.12,EAVE-0.35,0.35,STL,{});
   for(const s of[-1,1]){const L=Math.hypot(XC-X1,RIDGE-EAVE),a=Math.atan2(RIDGE-EAVE,XC-X1);const m=addBox((XC+(s<0?X1:X2))/2,(EAVE+RIDGE)/2-0.2,z,L,0.3,0.24,STL,{});m.rotation.z=-s*a;}
   for(let k=1;k<8;k++){const x=X1+(X2-X1)*k/8,y=EAVE+(RIDGE-EAVE)*(1-Math.abs(x-XC)/(XC-X1));boxR(x-0.05,x+0.05,z-0.05,z+0.05,EAVE-0.2,y-EAVE,STL2,{cast:false});}}
  for(let k=0;k<=8;k++){const x=X1+(X2-X1)*k/8,y=EAVE+(RIDGE-EAVE)*(1-Math.abs(x-XC)/(XC-X1));boxR(x-0.06,x+0.06,Z1,Z2,y-0.12,0.12,STL2,{cast:false});}
  const roofT=tex(256,256,(g,W,H)=>{g.fillStyle='#eef2f4';g.fillRect(0,0,W,H);g.fillStyle='#cfd6da';for(let x=0;x<=W;x+=64)g.fillRect(x-3,0,6,H);for(let y=0;y<=H;y+=32)g.fillRect(0,y-2,W,4);g.fillStyle='#b9c2c8';g.fillRect(0,0,W,4);},false);
  roofT.repeat.set(4,10);const RM=new THREE.MeshLambertMaterial({map:roofT,side:THREE.DoubleSide,transparent:true,opacity:0.82,emissive:0x2a2e30});
  for(const s of[-1,1]){const L=Math.hypot(XC-X1+0.8,RIDGE-EAVE),a=Math.atan2(RIDGE-EAVE,XC-X1);const m=addBox((XC+(s<0?X1-0.8:X2+0.8))/2,(EAVE+RIDGE)/2+0.05,(Z1+Z2)/2,L,0.06,Z2-Z1+1.6,RM,{});m.rotation.z=-s*a;}
  // 兩側牆：下段實牆＋上段格柵
  const GRID=new THREE.MeshLambertMaterial({map:tex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.strokeStyle='#2f7a4a';g.lineWidth=2;for(let k=0;k<W;k+=8){g.beginPath();g.moveTo(k,0);g.lineTo(k,H);g.moveTo(0,k);g.lineTo(W,k);g.stroke();}g.strokeStyle='#e9e4d6';g.lineWidth=8;g.strokeRect(3,3,W-6,H-6);g.lineWidth=3;g.beginPath();g.moveTo(W/2,0);g.lineTo(W/2,H);g.moveTo(0,H/2);g.lineTo(W,H/2);g.stroke();}),transparent:true,alphaTest:0.4,side:THREE.DoubleSide});
  GRID.map.repeat.set(10,3);
  for(const x of[X1,X2]){const segs=[[Z1,-282],[-274,Z2]];for(const[a,b]of segs){boxR(x-0.12,x+0.12,a,b,0.15,1.3,M('#d8d2c2'),{col:1});}
   vplane(x,4.4,(Z1+Z2)/2,Z2-Z1,6,GRID,Math.PI/2);}
  boxR(X1,X2,Z1-0.12,Z1+0.12,0.15,1.3,M('#d8d2c2'),{col:1});
  // 主籃框（全場兩端）
  const POLE=M('#2d5d8a'),PAD=M('#1f3b63'),BOARD=new THREE.MeshLambertMaterial({color:'#e8f2f8',transparent:true,opacity:0.85}),RIM=M('#e8552f');
  for(const s of[-1,1]){const zb=(Z1+Z2)/2+s*13.2,zp=(Z1+Z2)/2+s*14.6;boxR(XC-0.5,XC+0.5,zp-0.5,zp+0.5,0.15,0.6,PAD,{col:1});boxR(XC-0.15,XC+0.15,zp-0.15,zp+0.15,0.75,3.0,POLE,{});
   boxR(XC-0.1,XC+0.1,Math.min(zp,zb),Math.max(zp,zb),3.55,0.15,POLE,{});boxR(XC-0.9,XC+0.9,zb-0.03,zb+0.03,2.75,1.05,BOARD,{});
   boxR(XC-0.3,XC+0.3,zb-s*0.04-0.01,zb-s*0.04+0.01,2.95,0.04,RIM,{cast:false});
   const rim=new THREE.Mesh(new THREE.TorusGeometry(0.23,0.018,6,18),RIM);rim.rotation.x=Math.PI/2;rim.position.set(XC,3.05,zb-s*0.28);S.add(rim);HOOPS.push({x:XC,y:3.05,z:zb-s*0.28,name:'風雨操場'});
   const net=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.13,0.42,10,3,true),new THREE.MeshBasicMaterial({color:0xf2f2f2,wireframe:true,transparent:true,opacity:0.85}));net.position.set(XC,2.83,zb-s*0.28);scene.add(net);}
  // 側邊壁掛籃框（每邊三個）
  for(const[x,s]of[[X1+0.45,1],[X2-0.45,-1]])for(const z of[-292,-278,-264]){boxR(Math.min(x,x-s*0.4),Math.max(x,x-s*0.4),z-0.06,z+0.06,2.4,1.6,POLE,{cast:false});boxR(x-0.03,x+0.03,z-0.8,z+0.8,2.7,1.0,M('#fbfbf8'),{});
   boxR(x+s*0.04-0.01,x+s*0.04+0.01,z-0.28,z+0.28,2.9,0.04,RIM,{cast:false});const r=new THREE.Mesh(new THREE.TorusGeometry(0.22,0.016,6,16),RIM);r.rotation.x=Math.PI/2;r.position.set(x+s*0.28,3.0,z);S.add(r);HOOPS.push({x:x+s*0.28,y:3.0,z,name:'風雨操場'});}
  // 燈、看台、布條、招牌
  for(const z of cz.slice(0,-1))for(const x of[64,71,78]){const zz=z+25/7;cyl(x,EAVE-1.2,zz,0.3,0.22,0.35,M('#555'),10);boxR(x-0.25,x+0.25,zz-0.25,zz+0.25,EAVE-1.25,0.04,LAMP_LED,{cast:false});}
  addLight(71,8.5,-278,'#f2f6ff',14,'wall');
  for(let i=0;i<4;i++)boxR(X1+0.3+i*0.55,X1+0.85+i*0.55,-288.6,-284.4,0.15,0.4+i*0.4,M(i%2?'#3d6fb5':'#5c86c8'),{col:i===3});
  const ban=['五華盃籃球賽','加油','團結','拚到底','五華國小','運動家精神'];ban.forEach((t,i)=>{const z=Z1+5+i*7.4;vplane(X2-0.3,7.2,z,3.4,0.9,signMat(t,pick(['#c0392b','#e8b51e','#2f8f5b','#1f5fa8']),'#ffffff',false,0.3),-Math.PI/2);});
  vplane(XC,RIDGE-1.2,Z2+0.3,6,1.1,signMat('風雨操場','#1f5fa8','#ffffff',false,0.35),0);boxR(XC-3.1,XC+3.1,Z2+0.2,Z2+0.28,RIDGE-1.8,1.25,STL,{cast:false});
  mapRects.push([X1,Z1,X2,Z2,'#2e5aa3']);}
 // 集賢門（在斜向圍牆上）＋警衛室（門內北側）
 {const zc=(GZ1+GZ2)/2,p=LJ(WOFF,zc),stone=M('#d6cfbf');
  for(const z of[GZ1,GZ2]){const q=LJ(WOFF,z);boxR(q[0]-1,q[0]+1,q[1]-1,q[1]+1,0,5.2,stone,{col:1,block:1});}
  const beamL=GZ2-GZ1+2.2;const bm=addBox(p[0],4.6,p[1],1.8,1.0,beamL/JXD.z,M('#e3ddce'),{ry:JX_RY});const rf=addBox(p[0],5.6,p[1],3,0.25,beamL/JXD.z+1.2,M('#7f3a2a'),{ry:JX_RY});
  const sp=LJ(WOFF+0.92,zc);vplane(sp[0],5.1,sp[1],12,0.85,signMat('新北市三重區五華國民小學','#f3efe4','#2d2a26',false,0.5),RY_OUT);
  const ip=LJ(WOFF-0.92,zc);vplane(ip[0],5.1,ip[1],3.2,0.7,signMat('集賢門','#7f3a2a','#f3e3b0',false,0.4),RY_OUT+Math.PI);
  for(let i=0;i<4;i++){const q=LJ(WOFF+0.25,GZ1+1.3+i*0.7);boxR(q[0]-0.04,q[0]+0.04,q[1]-0.3,q[1]+0.3,0.1,1.6,M('#9aa0a6'),{cast:false});}
  addLight(p[0]+1,4,p[1],'#ffe2b0',6,'lamp');
  sidewalk(72,-336,bx(-336)-0.6,-324,'paver');
  const g=LJ(WOFF-3.4,-344.5);const W=3.6,D=4.4;const gb=addBox(g[0],0,g[1],W,2.8,D,M('#e3ddce'),{ry:JX_RY,block:1});addBox(g[0],2.8,g[1],W+0.8,0.25,D+0.8,M('#7f3a2a'),{ry:JX_RY});
  addCol(g[0]-2.4,g[1]-2.6,g[0]+2.4,g[1]+2.6);
  const wp=LJ(WOFF-3.4-W/2-0.03,-344.5);vplane(wp[0],1.7,wp[1],2.6,1.0,M('#55727c'),RY_OUT+Math.PI);vplane(wp[0]-0.01*JXN.x,2.45,wp[1],1.6,0.36,signMat('警衛室','#1f5fa8','#ffffff',false,0.3),RY_OUT+Math.PI);
  const ap=LJ(WOFF-3.4-W/2-0.03,-342.6);vplane(ap[0],1.2,ap[1],0.5,0.6,signMat('AED','#c0392b','#ffffff',false,0.25),RY_OUT+Math.PI);
  window.GUARD_POS=LJ(WOFF-3.4-W/2-0.6,-345.5);}
 sidewalk(55.3,-352,72,-304,'paver');mapRects.push([55.3,-352,72,-304,'#a9665a']);
 for(const[x,z]of[[62,-310],[68,-348]])TREE_SPOTS.push([x,z,'big']);
 for(let z=-404;z<-354;z+=9){const p=LJ(WOFF-2.4,z);TREE_SPOTS.push([p[0],p[1],'big']);}
 for(let z=-246;z<-212;z+=12){const p=LJ(WOFF-2.2,z);TREE_SPOTS.push([p[0],p[1],'street']);}
 // 後門（照片：從北邊馬路看進來）：白色小磁磚門柱＋圓球燈、鐵柵拉門、左邊弧形白磁磚警衛室（金色校名）、門外路面黃色網狀線、圍牆外矮樹籬
 {tilePillar(36.9,38.0,-412.7,-411.4,3.0,true);tilePillar(45.4,46.5,-412.7,-411.4,3.0,true);slideGate(38.0,42.6,-412.15,1.95,'#9aa0a6');
  curvedGuard(46.5,52.5,-412.4,-405.6,3.0,'nw','新北市三重區五華國民小學',['Wu Hua Elementary School,','Sanchong District, New Taipei City'],[50.6,-412.43,Math.PI]);
  sidewalk(-52,-415.2,55,-412.3,'paver');
  {const ro=tex(256,256,(g,W,H)=>{g.fillStyle='#4a4d52';g.fillRect(0,0,W,H);speckle(g,W,H,1200,['#55585d','#3f4247'],1.5,.3,.7);});ro.repeat.set(30,3);flat(1.5,-421.5,130,12.6,PAINT('#fff',{map:ro}),0.02);
   flat(1.5,-415.35,130,0.16,PAINT('#c0453a'),0.03);for(let x=-60;x<64;x+=6)flat(x,-421.5,3,0.15,PAINT('#f4f4ee'),0.03);mapRects.push([-63,-427.8,66,-415.2,'#5d6066']);
   flat(41.7,-417.8,9.2,5.0,window.YB_MAT,0.035);}
  for(const[a,b]of[[-48,36.3],[47,54]]){boxR(a,b,-413.3,-412.35,0.15,0.4,[M('#3d6fb5'),M('#3d6fb5'),M('#2f6b2f'),M('#3d6fb5'),M('#3d6fb5'),M('#3d6fb5')],{cast:false});
   for(let x=a+0.4;x<b;x+=0.9){const h=new THREE.Mesh(new THREE.IcosahedronGeometry(0.42,0),M(pick(['#3f7a30','#4c8a3a','#5b9a3f'])));h.scale.set(1.2,0.8,0.9);h.position.set(x,0.85,-412.82);S.add(h);}}
  {cyl(48,0.15,-414.4,0.16,0.18,0.7,M('#c0392b'),10);const t=new THREE.Mesh(new THREE.SphereGeometry(0.17,10,6,0,6.3,0,1.6),M('#c0392b'));t.position.set(48,0.85,-414.4);S.add(t);}
  cyl(44,0.15,-414.6,0.08,0.1,6.2,M('#a9adb2'),8);boxR(43.2,44,-414.66,-414.54,6.1,0.12,M('#a9adb2'),{cast:false});
  vplane(41.5,3.0,-411.35,3,0.5,signMat('後門','#7f3a2a','#f3e3b0',false,0.35),Math.PI);
  for(const[x,z]of[[-30,-413.8],[-8,-413.8],[20,-413.8],[53,-413.8]])TREE_SPOTS.push([x,z,'broad',R(10,13)]);
  for(const[x,z,k,h]of[[35.6,-410.4,'palm',8.5],[29,-405,'palm',9],[50,-404,'broad',13],[54,-409,'broad',12],[25,-409,'broad',12.5],[31.5,-407.5,'shrub',2.6],[33.4,-406.4,'shrub',2.2],[30.2,-403.8,'shrub',2.8],[34.8,-404.4,'shrub',2.0],[27.6,-402.6,'shrub',2.4]])TREE_SPOTS.push([x,z,k,h]);
  (window.__LATE=window.__LATE||[]).push(()=>{for(const[x,c]of[[30.8,'#cfd3d6'],[33.6,'#3a3d42'],[36.4,'#e9e9e6']]){const car=makeCar(c).g;car.position.set(x,0.15,-409.4);car.rotation.y=0;scene.add(car);addCol(x-1,-411.6,x+1,-407.2);}});}
}

// =====================================================================
//  新北高中（依空拍圖；可從五華國小西側小門進入）
//  南側大操場（含直線跑道）、西南籃網球場、北側磚紅色校舍群與圓形大樓、體育館（可進入）
// =====================================================================
const GYM={x1:-86,x2:-58,z1:-332,z2:-296};const NB_TRACK={x:-92,z:-258,rx:30,rz:19};
{ const NB_W=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#c4704f';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=8){const o=(y/8%2)*16;for(let x=-o;x<W;x+=32){g.fillStyle=pick(['#c06a4a','#c87654','#bb6646','#cc7a58']);g.fillRect(x+1,y+1,30,6);}}}));
 const NBF=[NB_W,NB_W,M('#77736c'),MAT_CEIL,NB_W,NB_W];const bfm=NB_W;
 const NB_FR=M('#efe4d0'),NB_BAND=M('#ead9c2');
 const nbWin=(F,u1,u2,h,fh=3.5)=>{const n=Math.max(1,Math.round((u2-u1)/3.2)),bay=(u2-u1)/n,nf=Math.floor((h-0.6)/fh);
  for(let f=1;f<=nf;f++)fb(F,u1-0.1,u2+0.1,f*fh-0.15,0.3,0,0.1,NB_BAND,{});
  for(let i=0;i<n;i++){const uc=u1+(i+0.5)*bay;for(let f=0;f<nf;f++){const y=f*fh+1.0,w=bay-1.0,wh=Math.min(1.7,fh-1.5);
   fb(F,uc-w/2-0.1,uc+w/2+0.1,y-0.1,wh+0.2,0,0.06,NB_FR);fb(F,uc-w/2,uc+w/2,y,wh,0,0.08,SCH_GLASS);fb(F,uc-0.03,uc+0.03,y,wh,0,0.11,NB_FR);fb(F,uc-w/2-0.15,uc+w/2+0.15,y-0.2,0.1,0,0.22,NB_BAND,{});}}};
 const nbBox=(x1,x2,z1,z2,h,fh)=>{nbWin(FZ(z2,1),x1,x2,h,fh);nbWin(FZ(z1,-1),x1,x2,h,fh);nbWin(FX(x1,-1),z1,z2,h,fh);nbWin(FX(x2,1),z1,z2,h,fh);};
 const brick=TM(tex(128,128,(g,w,h)=>{g.fillStyle='#8f4e3c';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=-(y/8%2)*8;x<w;x+=16){g.fillStyle=pick(['#b0614a','#9f5542','#c06d52','#a85c47']);g.fillRect(x+1,y+1,14,6);}}));
 const WN=M('#d7d0c0');
 boxR(-150,-54,-226,-224,0.15,2.6,WN,{col:1,block:1});boxR(-150,-52,-412.3,-412,0.15,2.6,WN,{col:1,block:1});
 boxR(-55,-53,-306,-224,0.15,2.6,WN,{col:1,block:1});boxR(-55,-53,-412,-298,0.15,2.6,WN,{col:1,block:1});
 sidewalk(XOLD,-412,-52.3,-226,'conc');mapRects.push([XOLD,-412,-52.3,-226,'#c9c2b0']);
 vplane(-53.95,2.9,-302,3.6,0.4,signMat('新北高中 側門','#1f4f8a','#fff',false,0.4),-Math.PI/2);vplane(-52.25,2.9,-302,3.6,0.4,signMat('新北高中 側門','#1f4f8a','#fff',false,0.4),Math.PI/2);
 // 草地
 const gm=(rx,rz)=>{const t=T_GRASS.clone();t.needsUpdate=true;t.repeat.set(rx,rz);return TM(t);};
 flat(-95,-371,14,66,gm(3,13),0.16);flat(-73,-391,30,28,gm(6,6),0.16);flat(-92,-292,62,8,gm(12,2),0.16);
 // 主校舍群（磚紅色）＋青綠色屋頂塔
 for(const[x1,x2,z1,z2,h]of[[-148,-108,-336,-322,17.5],[-148,-134,-405,-336,17.5],[-126,-104,-372,-342,14],[-126,-104,-405,-380,21]]){boxR(x1,x2,z1,z2,0,h,NBF,{tu:2,tv:2,block:1,col:1,map:'#c4704f',seed:rnd()*100});nbBox(x1,x2,z1,z2,h);
  boxR(x1,x2,z1,z1+0.2,h,0.9,M('#b8644a'),{cast:false});boxR(x1,x2,z2-0.2,z2,h,0.9,M('#b8644a'),{cast:false});boxR(x1,x1+4,z1,z1+4,h,3,M('#4fa39a'),{});boxR(x2-4,x2,z2-4,z2,h,3,M('#4fa39a'),{});}
 {const cg=new THREE.CylinderGeometry(8,8,14,28,1,true);{const uv=cg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*25,uv.getY(i)*7);}const rot=new THREE.Mesh(cg,bfm);rot.position.set(-100,7,-329);rot.castShadow=true;rot.receiveShadow=true;rot.userData.block=true;S.add(rot);
  cyl(-100,14,-329,8.3,8.3,0.6,M('#b8644a'),28);cyl(-100,14.6,-329,7.4,7.4,0.2,M('#6f9f5a'),28);addCol(-107,-336,-93,-322);vplane(-100,4.5,-320.9,8,0.9,signMat('新北市立新北高級中學','#f3efe4','#8f3a28',false,0.4),0);
  for(let k=0;k<20;k++){const a=k/20*Math.PI*2;if(Math.abs(Math.sin(a/2))<0.18)continue;for(let f=0;f<3;f++){const y=1.0+f*4.2;addBox(-100+Math.sin(a)*8.02,y-0.1,-329+Math.cos(a)*8.02,1.7,1.9,0.08,NB_FR,{ry:a,cast:false});addBox(-100+Math.sin(a)*8.07,y,-329+Math.cos(a)*8.07,1.5,1.7,0.06,SCH_GLASS,{ry:a,cast:false});}}}
 // 游泳池館（磚紅色）
 boxR(-86,-60,-372,-345,0,20,NBF,{tu:2,tv:2,block:1,col:1,map:'#c4704f',seed:rnd()*100});nbBox(-86,-60,-372,-345,20,5);vplane(-73,8,-344.9,9,1.1,signMat('游泳池','#2a8d80','#fff',false,0.4),0);
 // 大操場（含北側直線跑道）、足球門、司令台
 {const T=NB_TRACK;const outer=new THREE.Shape();outer.absellipse(0,0,T.rx,T.rz,0,Math.PI*2,false);const hole=new THREE.Path();hole.absellipse(0,0,T.rx-7,T.rz-7,0,Math.PI*2,true);outer.holes.push(hole);
  const tr=new THREE.Mesh(new THREE.ShapeGeometry(outer,64),PAINT('#b5584a'));tr.rotation.x=-Math.PI/2;tr.position.set(T.x,0.17,T.z);S.add(tr);
  const inner=new THREE.Shape();inner.absellipse(0,0,T.rx-7,T.rz-7,0,Math.PI*2,false);const gt=T_GRASS.clone();gt.needsUpdate=true;gt.repeat.set(0.12,0.12);const fld=new THREE.Mesh(new THREE.ShapeGeometry(inner,48),PAINT('#fff',{map:gt}));fld.rotation.x=-Math.PI/2;fld.position.set(T.x,0.17,T.z);S.add(fld);
  flat(-104,-280.5,40,5,PAINT('#b5584a'),0.171);
  const lp=[];for(let k=1;k<4;k++){const rx=T.rx-7+k*1.75,rz=T.rz-7+k*1.75;for(let i=0;i<96;i++){const a1=i/96*Math.PI*2,a2=(i+1)/96*Math.PI*2;lp.push(T.x+Math.cos(a1)*rx,0.19,T.z+Math.sin(a1)*rz,T.x+Math.cos(a2)*rx,0.19,T.z+Math.sin(a2)*rz);}lp.push(-124,0.19,-283+k*1.2,-84,0.19,-283+k*1.2);}
  const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.Float32BufferAttribute(lp,3));scene.add(new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0xece6d8})));
  for(const gx of[-112,-72]){const s=Math.sign(gx+92);for(const dz of[-3.6,3.6])cyl(gx,0.15,T.z+dz,0.06,0.06,2.4,M('#fff'),6);boxR(gx-0.06,gx+0.06,T.z-3.6,T.z+3.6,2.45,0.1,M('#fff'),{cast:false});}
  mapRects.push([T.x-T.rx,T.z-T.rz,T.x+T.rx,T.z+T.rz,'#b5584a']);}
 boxR(-100,-88,-296,-290,0.15,1.1,M('#cfc6b0'),{col:1,block:1});boxR(-101,-87,-297,-289,4.6,0.25,M('#3a7a5a'),{});for(const x of[-100.5,-87.5])boxR(x-0.25,x+0.25,-296.5,-296,1.25,3.4,M('#c4704f'),{});
 vplane(-94,2.6,-289.9,6,0.8,signMat('司令台','#8f3a28','#fff',false,0.3),0);
 // 西南球場：藍色籃球場 3×2、綠色網球場 1×2（紅色底）
 {const bc=tex(128,256,(g,W,H)=>{g.fillStyle='#4f93c8';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(6,6,W-12,H-12);g.beginPath();g.moveTo(6,H/2);g.lineTo(W-6,H/2);g.stroke();g.beginPath();g.arc(W/2,H/2,16,0,7);g.stroke();g.beginPath();g.arc(W/2,6,34,0,Math.PI);g.stroke();g.beginPath();g.arc(W/2,H-6,34,Math.PI,0);g.stroke();},false);
  const gc=tex(128,256,(g,W,H)=>{g.fillStyle='#3d9e6e';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(10,10,W-20,H-20);g.beginPath();g.moveTo(10,H/2);g.lineTo(W-10,H/2);g.moveTo(W/2,40);g.lineTo(W/2,H-40);g.stroke();},false);
  flat(-138,-277,23,92,PAINT('#a8503f'),0.165);const bm2=PAINT('#fff',{map:bc}),gm2=PAINT('#fff',{map:gc});
  for(const x of[-143.5,-132.5])for(const z of[-243,-265,-287]){flat(x,z,10.4,21,bm2,0.17);for(const dz of[-10,10]){cyl(x,0.15,z+dz+Math.sign(dz)*0.5,0.07,0.07,3.1,M('#ddd'),6);boxR(x-0.8,x+0.8,z+dz-0.04,z+dz+0.04,2.8,1.0,M('#fff'),{cast:false});}}
  for(const x of[-143.5,-132.5]){flat(x,-312,10.4,19,gm2,0.17);boxR(x-5,x+5,-312.05,-311.95,0.15,0.95,MAT_CAGE,{cast:false});}
  mapRects.push([-149.5,-323,-126.5,-231,'#4f93c8']);}
 // 體育館（可進入）：磚牆、斜屋頂天窗、室內籃球場、看台
 {const G=GYM,H=9,IN=M('#efe8d6',{emissive:0x55524a});const wall=(x1,x2,z1,z2,out)=>boxR(x1,x2,z1,z2,0.15,H,[out==='px'?brick:IN,out==='nx'?brick:IN,M('#9a8f80'),IN,out==='pz'?brick:IN,out==='nz'?brick:IN],{tu:4,col:1,block:1});
  wall(G.x1,-75,G.z2-0.4,G.z2,'pz');wall(-69,G.x2,G.z2-0.4,G.z2,'pz');boxR(-75,-69,G.z2-0.4,G.z2,3.2,H-3.05,[IN,IN,IN,IN,brick,IN],{tu:4,cast:false,block:1});
  wall(G.x1,G.x2,G.z1,G.z1+0.4,'nz');wall(G.x1,G.x1+0.4,G.z1+0.4,-318,'nx');wall(G.x1,G.x1+0.4,-310,G.z2-0.4,'nx');boxR(G.x1,G.x1+0.4,-318,-310,3.2,H-3.05,[IN,brick,IN,IN,IN,IN],{tu:4,cast:false,block:1});
  wall(G.x2-0.4,G.x2,G.z1+0.4,G.z2-0.4,'px');
  const sky=tex(256,256,(g,W,Hh)=>{g.fillStyle='#e07f6a';g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=6){g.fillStyle='rgba(0,0,0,.07)';g.fillRect(0,y,W,2);}for(const[x,y]of[[40,50],[150,50],[40,170],[150,170]]){g.fillStyle='#aac8d8';g.fillRect(x,y,60,34);}});
  sky.repeat.set(1/14,1/14);prismRoof(G.x1-0.6,G.x2+0.6,G.z1-0.6,G.z2+0.6,H+0.15,4,false,new THREE.MeshLambertMaterial({map:sky,side:THREE.DoubleSide}));
  const wood=tex(256,512,(g,W,Hh)=>{g.fillStyle='#c99a62';g.fillRect(0,0,W,Hh);for(let x=0;x<W;x+=8){g.fillStyle=`rgba(90,55,25,${R(.05,.15)})`;g.fillRect(x,0,1,Hh);}g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(12,12,W-24,Hh-24);g.beginPath();g.moveTo(12,Hh/2);g.lineTo(W-12,Hh/2);g.stroke();g.beginPath();g.arc(W/2,Hh/2,30,0,7);g.stroke();
   g.fillStyle='rgba(200,60,50,.55)';g.fillRect(W/2-34,12,68,90);g.fillRect(W/2-34,Hh-102,68,90);g.beginPath();g.arc(W/2,12,90,0,Math.PI);g.stroke();g.beginPath();g.arc(W/2,Hh-12,90,Math.PI,0);g.stroke();},false);
  flat((G.x1+G.x2)/2,(G.z1+G.z2)/2,G.x2-G.x1-0.8,G.z2-G.z1-0.8,TM(wood,{emissive:0x3a3026}),0.17);
  for(const[z,s]of[[G.z1+1.6,1],[G.z2-1.6,-1]]){const cx=(G.x1+G.x2)/2;boxR(cx-0.9,cx+0.9,z-0.05,z+0.05,2.9,1.1,M('#fafafa',{emissive:0x444444}),{cast:false});const rim=new THREE.Mesh(new THREE.TorusGeometry(0.24,0.025,6,16),M('#e8552f'));rim.rotation.x=Math.PI/2;rim.position.set(cx,3.05,z+s*0.35);S.add(rim);
   boxR(cx-0.1,cx+0.1,z-s*0.5-0.1,z-s*0.5+0.1,3.1,0.1,M('#555'),{cast:false});}
  for(let k=0;k<4;k++)boxR(G.x1+0.4+k*0.9,G.x1+1.3+k*0.9,G.z1+3,G.z2-3,0.15,0.45+k*0.45,M(k%2?'#3d6fb5':'#5c86c8',{emissive:0x202a3a}),{col:k===3});
  for(let z=G.z1+4;z<G.z2-2;z+=6)boxR(-74,-70,z-0.1,z+0.1,8.6,0.08,LAMP_LED,{cast:false});addLight(-72,8,-314,'#eef3ff',8,'wall');
  vplane(G.x2-0.42,6,-314,10,1.2,signMat('新北高中 體育館','#8f3a28','#fff',false,0.3),-Math.PI/2);vplane(-72,7.2,G.z2+0.03,8,0.9,signMat('體育館','#8f3a28','#fff',false,0.3),0);}
 // 樹
 for(let x=-146;x<=-58;x+=9)TREE_SPOTS.push([x,-229,'school']);for(let x=-124;x<=-92;x+=8)TREE_SPOTS.push([x,-300,'school']);
 for(let z=-376;z>-408;z-=9)TREE_SPOTS.push([-95,z,'school']);for(const[x,z]of[[-70,-380],[-60,-395],[-78,-402]])TREE_SPOTS.push([x,z,'big']);
}
for(const[x,z,k,h]of TREE_SPOTS){if(k==='school'&&!(Math.abs(x+18)<1&&Math.abs(z+188.2)<1))tallTree(x,z,h||R(9,13),rnd()<0.3?'slender':'broad');else if(k==='tall'||k==='slender'||k==='pine'||k==='palm'||k==='shrub'||k==='broad')tallTree(x,z,h||12,k==='tall'?'slender':k);else if(k!=='school')tree(x,z,k==='big'?1.5:1,k==='street'?'street':'big');}

