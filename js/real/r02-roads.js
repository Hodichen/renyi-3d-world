/* 三重漫遊 真實地圖版 — r02-roads.js
 * 地圖管理：照 OpenStreetMap 1:1 蓋出地面、道路（瀝青、人行道、路面標線）、高架橋。
 * 只有 REAL_ROADS 裡的路，不加任何多餘道路。
 * 效能：所有路面依 256m 街區＋材質合併（一個街區只有幾個 Draw Call），遠處街區不畫、太遠就釋放顯示卡記憶體。
 */
const ROAD_W={motorway:22,trunk:18,primary:16,secondary:14,tertiary:10,unclassified:6.5,residential:7,living_street:5,service:4.5,motorway_link:7,trunk_link:7,primary_link:7,secondary_link:7,tertiary_link:6};
const ROAD_RANK={motorway:7,trunk:6,primary:5,secondary:4,tertiary:3,unclassified:2,residential:2,living_street:1,service:1};
const MAJOR=h=>['motorway','trunk','primary','secondary'].includes(h.split('_')[0]);
const ROADS=[];// {h,name,w,br,pts:[[x,z]...],len}
(function parse(){for(const[h,name,lanes,oneway,br,c]of REAL_ROADS.roads){const pts=[];for(let i=0;i<c.length;i+=2)pts.push([c[i],c[i+1]]);let w=ROAD_W[h]||6;if(lanes>0)w=Math.max(w*0.6,Math.min(w*1.4,lanes*3.3+(oneway?1:2)));
 let len=0;for(let i=1;i<pts.length;i++)len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);ROADS.push({h,base:h.split('_')[0],name,w,br,oneway,pts,len});}})();
// 路口：兩條以上道路共用（或很接近）的點 → 標線在路口內斷開
const JUNC=[];(function(){const key=(x,z)=>Math.round(x/2)+','+Math.round(z/2);const cnt=new Map();for(const r of ROADS){const seen=new Set();for(const p of r.pts){const k=key(p[0],p[1]);if(seen.has(k))continue;seen.add(k);const e=cnt.get(k);if(e){e.n++;e.w=Math.max(e.w,r.w);}else cnt.set(k,{n:1,x:p[0],z:p[1],w:r.w});}}for(const e of cnt.values())if(e.n>=2)JUNC.push(e);})();
const JGRID=new Map();for(const j of JUNC){const k=Math.floor(j.x/50)+','+Math.floor(j.z/50);(JGRID.get(k)||JGRID.set(k,[]).get(k)).push(j);}
function nearJunction(x,z,pad){const gx=Math.floor(x/50),gz=Math.floor(z/50);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const L=JGRID.get((gx+a)+','+(gz+b));if(!L)continue;for(const j of L){const r=j.w/2+pad;if((j.x-x)**2+(j.z-z)**2<r*r)return true;}}return false;}
// 高架高度：橋的頭尾若接到一般道路，就在 60m 內慢慢降到地面
function bridgeH(r,s){if(!r.br)return 0;const H=7*r.br;const ramp=60;const a=r.rampA?Math.min(1,s/ramp):1,b=r.rampB?Math.min(1,(r.len-s)/ramp):1;return H*Math.min(a,b);}
(function(){const ends=new Map();const key=(p)=>Math.round(p[0])+','+Math.round(p[1]);for(const r of ROADS){if(r.br)continue;for(const p of r.pts)ends.set(key(p),1);}for(const r of ROADS){if(!r.br)continue;r.rampA=ends.has(key(r.pts[0]));r.rampB=ends.has(key(r.pts[r.pts.length-1]));}})();

// ---- 材質（共用）----
const ROADMAT={
 asphalt:new THREE.MeshLambertMaterial({map:canvasTex(256,256,(g,W,H)=>{g.fillStyle='#55575b';g.fillRect(0,0,W,H);for(let i=0;i<5000;i++){const v=70+Math.random()*40|0;g.fillStyle=`rgba(${v},${v},${v+3},0.5)`;g.fillRect(Math.random()*W,Math.random()*H,1.5,1.5);}for(let i=0;i<6;i++){g.fillStyle='rgba(30,30,32,0.07)';g.beginPath();g.ellipse(Math.random()*W,Math.random()*H,20+Math.random()*40,8+Math.random()*20,Math.random()*3,0,7);g.fill();}}),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),
 lane:new THREE.MeshLambertMaterial({map:canvasTex(128,128,(g,W,H)=>{g.fillStyle='#4a4c50';g.fillRect(0,0,W,H);for(let i=0;i<2500;i++){const v=60+Math.random()*30|0;g.fillStyle=`rgba(${v},${v},${v},0.5)`;g.fillRect(Math.random()*W,Math.random()*H,1.5,1.5);}}),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),
 walk:new THREE.MeshLambertMaterial({map:canvasTex(128,128,(g,W,H)=>{g.fillStyle='#b9b2a6';g.fillRect(0,0,W,H);g.strokeStyle='#9f988c';g.lineWidth=2;for(let i=0;i<=W;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(W,i);g.stroke();}})}),
 curb:M('#d5d0c6'),white:new THREE.MeshBasicMaterial({color:'#f2f2ee',polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),
 yellow:new THREE.MeshBasicMaterial({color:'#f2c230',polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),
 red:new THREE.MeshBasicMaterial({color:'#c8322a',polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),
 deck:M('#8d8f92'),pier:M('#a9a7a2'),barrier:M('#c9c6be'),
 land:new THREE.MeshLambertMaterial({map:canvasTex(256,256,(g,W,H)=>{g.fillStyle='#cfc8ba';g.fillRect(0,0,W,H);for(let i=0;i<3000;i++){const v=180+Math.random()*40|0;g.fillStyle=`rgba(${v},${v-6},${v-16},0.35)`;g.fillRect(Math.random()*W,Math.random()*H,2,2);}})}),
 outside:M('#9fb08f')};
ROADMAT.land.map.repeat.set(1,1);for(const k of['asphalt','lane','walk','curb','white','yellow','red','deck','barrier'])ROADMAT[k].side=THREE.DoubleSide;

// ---- 幾何收集：依 256m 街區＋材質 ----
const CH=256;const BUCK=new Map();
function bucket(mat,x,z){const k=mat.uuid+'|'+Math.floor(x/CH)+','+Math.floor(z/CH);let b=BUCK.get(k);if(!b){b={mat,p:[],uv:[],ck:Math.floor(x/CH)+','+Math.floor(z/CH)};BUCK.set(k,b);}return b;}
// 一條帶子（沿折線、寬 w、中心偏移 off），y 由 yf(s) 決定；回傳四邊形
function ribbon(pts,w,off,mat,yf,uvScale,skip){const n=pts.length;if(n<2)return;
 const L=[];let s=0;const cum=[0];for(let i=1;i<n;i++){s+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);cum.push(s);}
 const nrm=[];for(let i=0;i<n;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];let dx=b[0]-a[0],dz=b[1]-a[1];const l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;let nx=-dz,nz=dx;
  if(i>0&&i<n-1){const d1x=pts[i][0]-pts[i-1][0],d1z=pts[i][1]-pts[i-1][1],l1=Math.hypot(d1x,d1z)||1;const cos=(nx*(-d1z/l1)+nz*(d1x/l1));const k=1/Math.max(0.5,cos);nx*=k;nz*=k;}nrm.push([nx,nz]);}
 for(let i=0;i<n-1;i++){const a=pts[i],b=pts[i+1];const mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;if(skip&&skip(mx,mz,cum[i],cum[i+1]))continue;
  const B=bucket(mat,mx,mz);const lo=off-w/2,hi=off+w/2;
  const A1=[a[0]+nrm[i][0]*lo,a[1]+nrm[i][1]*lo],A2=[a[0]+nrm[i][0]*hi,a[1]+nrm[i][1]*hi],B1=[b[0]+nrm[i+1][0]*lo,b[1]+nrm[i+1][1]*lo],B2=[b[0]+nrm[i+1][0]*hi,b[1]+nrm[i+1][1]*hi];
  const ya=yf(cum[i]),yb=yf(cum[i+1]);
  B.p.push(A1[0],ya,A1[1],B1[0],yb,B1[1],A2[0],ya,A2[1], A2[0],ya,A2[1],B1[0],yb,B1[1],B2[0],yb,B2[1]);
  const u0=cum[i]/uvScale,u1=cum[i+1]/uvScale;B.uv.push(0,u0,0,u1,w/uvScale,u0, w/uvScale,u0,0,u1,w/uvScale,u1);}}
// 虛線：沿折線每 period 畫 dash 長的小段
function dashed(pts,w,off,mat,yf,dash,period,r){let s=0;for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<0.01)continue;const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
 let t=(period-(s%period))%period;while(t<L){const e=Math.min(L,t+dash);const p0=[a[0]+ux*t,a[1]+uz*t],p1=[a[0]+ux*e,a[1]+uz*e];if(!nearJunction((p0[0]+p1[0])/2,(p0[1]+p1[1])/2,3))ribbon([p0,p1],w,off,mat,()=>yf(s+t)+0.02,4);t+=period;}s+=L;}}

function buildRoads(){
 // 地面：黃線範圍內是城市地面，外面是綠地
 const pl=REAL_ROADS.poly;const shp=new THREE.Shape();for(let i=0;i<pl.length;i+=2){i?shp.lineTo(pl[i],-pl[i+1]):shp.moveTo(pl[i],-pl[i+1]);}
 const land=new THREE.Mesh(new THREE.ShapeGeometry(shp),ROADMAT.land);land.rotation.x=-Math.PI/2;land.receiveShadow=true;
 {const uv=land.geometry.attributes.uv,p=land.geometry.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i)/40,p.getY(i)/40);}scene.add(land);
 const out=new THREE.Mesh(new THREE.PlaneGeometry(9000,9000),ROADMAT.outside);out.rotation.x=-Math.PI/2;out.position.y=-0.05;scene.add(out);
 // 依等級由小到大畫，大路蓋在小路上面
 const order=[...ROADS].sort((a,b)=>(ROAD_RANK[a.base]||1)-(ROAD_RANK[b.base]||1));
 for(const r of order){const rank=ROAD_RANK[r.base]||1;const y0=0.04+rank*0.004;const yf=s=>bridgeH(r,s)+y0;
  // 人行道（主要道路兩側），路口處斷開
  const sw=MAJOR(r.h)||r.base==='tertiary'?2.6:0;
  if(sw&&!r.br){for(const sd of[-1,1])ribbon(r.pts,sw,sd*(r.w/2+sw/2),ROADMAT.walk,s=>yf(s)+0.12,3,(x,z)=>nearJunction(x,z,sw+1));
   for(const sd of[-1,1])ribbon(r.pts,0.25,sd*(r.w/2+0.12),ROADMAT.curb,s=>yf(s)+0.14,4,(x,z)=>nearJunction(x,z,sw+1));}
  ribbon(r.pts,r.w,0,r.base==='service'?ROADMAT.lane:ROADMAT.asphalt,yf,12);
  // 標線（路口內不畫）
  const sk=(x,z)=>nearJunction(x,z,2);
  if(MAJOR(r.h)&&!r.oneway){ribbon(r.pts,0.15,-0.15,ROADMAT.yellow,s=>yf(s)+0.02,4,sk);ribbon(r.pts,0.15,0.15,ROADMAT.yellow,s=>yf(s)+0.02,4,sk);}
  else if(r.base==='tertiary'||r.base==='unclassified'||r.base==='residential'&&r.w>=7){if(!r.oneway)dashed(r.pts,0.13,0,ROADMAT.white,yf,3,8,r);}
  if(r.w>=9){for(const sd of[-1,1])ribbon(r.pts,0.15,sd*(r.w/2-0.4),ROADMAT.white,s=>yf(s)+0.02,4,sk);}
  if(MAJOR(r.h)&&r.w>=12&&!r.oneway){for(const sd of[-1,1])dashed(r.pts,0.12,sd*r.w/4,ROADMAT.white,yf,4,10,r);}
  if(r.base==='residential'||r.base==='service'){for(const sd of[-1,1])ribbon(r.pts,0.12,sd*(r.w/2-0.3),ROADMAT.red,s=>yf(s)+0.02,4,sk);}/*台灣巷弄的紅線*/
  // 高架：橋面厚度、護欄、橋墩
  if(r.br){ribbon(r.pts,r.w,0,ROADMAT.deck,s=>yf(s)-0.6,12);for(const sd of[-1,1])ribbon(r.pts,0.35,sd*(r.w/2-0.18),ROADMAT.barrier,s=>yf(s)+0.55,4);
   let s=0;for(let i=0;i<r.pts.length-1;i++){const a=r.pts[i],b=r.pts[i+1];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let t=(30-s%30)%30;t<L;t+=30){const h=bridgeH(r,s+t);if(h<2)continue;const x=a[0]+(b[0]-a[0])*t/L,z=a[1]+(b[1]-a[1])*t/L;
     const m=new THREE.Mesh(PIER_GEO,ROADMAT.pier);m.scale.set(1,h-0.6,1);m.position.set(x,(h-0.6)/2,z);m.castShadow=true;PIERS.push(m);}s+=L;}}}
 // 合併成網格
 for(const b of BUCK.values()){if(!b.p.length)continue;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.uv,2));const nn=new Float32Array(b.p.length);for(let i=1;i<nn.length;i+=3)nn[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(nn,3));g.computeBoundingSphere();/*路面法線一律朝上；材質雙面，不管三角形方向*/
  const m=new THREE.Mesh(g,b.mat);m.receiveShadow=true;m.userData.ck=b.ck;scene.add(m);CHUNKS.push(m);b.p=b.uv=null;}
 BUCK.clear();
 if(PIERS.length){const im=new THREE.InstancedMesh(PIER_GEO,ROADMAT.pier,PIERS.length);PIERS.forEach((m,i)=>{m.updateMatrix();im.setMatrixAt(i,m.matrix);});im.castShadow=true;scene.add(im);}}
const PIER_GEO=new THREE.BoxGeometry(1.6,1,1.6);const PIERS=[];const CHUNKS=[];
// 街區顯示／卸載
const CHUNK={loaded:new Set(),up:0,next:0};
function cullChunks(px,pz,vx,vz){const now=performance.now();if(now<CHUNK.next)return;CHUNK.next=now+250;const V=QUALITY.view+40;const ax=px+vx*2.5,az=pz+vz*2.5;CHUNK.loaded.clear();let up=0;
 for(const m of CHUNKS){const b=m.geometry.boundingSphere;const d=Math.sqrt(Math.min((b.center.x-px)**2+(b.center.z-pz)**2,(b.center.x-ax)**2+(b.center.z-az)**2))-b.radius;const vis=d<V;
  if(vis){m.userData.up=1;CHUNK.loaded.add(m.userData.ck);}else if(m.userData.up&&d>V+150){m.geometry.dispose();m.userData.up=0;}if(m.userData.up)up++;m.visible=vis;}CHUNK.up=up;}
// 找兩條路的交叉點（出生點用）
function roadMeet(a,b){let best=null;for(const r1 of ROADS){if(r1.name!==a)continue;for(const r2 of ROADS){if(r2.name!==b)continue;for(const p of r1.pts)for(const q of r2.pts){const d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(!best||d<best.d)best={d,x:(p[0]+q[0])/2,z:(p[1]+q[1])/2};}}}return best;}
// 某點最近的路（顯示目前路名用）
function nearestRoad(x,z){let best=null;for(const r of ROADS){for(let i=0;i<r.pts.length-1;i++){const a=r.pts[i],b=r.pts[i+1];const dx=b[0]-a[0],dz=b[1]-a[1];const L=dx*dx+dz*dz||1;let t=((x-a[0])*dx+(z-a[1])*dz)/L;t=Math.max(0,Math.min(1,t));const d=Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z);if(!best||d<best.d)best={d,r};}}return best;}
