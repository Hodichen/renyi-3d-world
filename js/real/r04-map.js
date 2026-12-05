/* 三重漫遊 真實地圖版 — r04-map.js
 * 遊戲介面：右上角小地圖（點一下打開全螢幕地圖），全螢幕地圖可拖曳、縮放（滾輪／雙指／＋－），顯示路名、玩家、車子位置。
 * 只畫 REAL_ROADS 的道路，不畫店家。
 */
const MAPV={big:false,cx:0,cz:0,scale:1.2,mini:2.2};// scale：每公尺幾個像素
const MAPC={road:'#ffffff',edge:'#c9c4ba',major:'#f7d774',majorEdge:'#d9b04a',bridge:'#b8c4d6',bg:'#efeae2',land:'#f2eee8',out:'#cfe3c4',poly:'#e8b100'};
function drawRoadMap(g,W,H,cx,cz,sc,rot,labels){g.fillStyle=MAPC.out;g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);if(rot)g.rotate(rot);g.scale(sc,sc);g.translate(-cx,-cz);
 const pl=REAL_ROADS.poly;g.beginPath();for(let i=0;i<pl.length;i+=2)i?g.lineTo(pl[i],pl[i+1]):g.moveTo(pl[i],pl[i+1]);g.closePath();g.fillStyle=MAPC.land;g.fill();
 g.lineCap='round';g.lineJoin='round';
 const pass=(sel,col,extra)=>{for(const r of ROADS){if(!sel(r))continue;g.strokeStyle=col(r);g.lineWidth=Math.max(r.w+extra,(2.2+extra)/sc);g.beginPath();r.pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();}};
 const minor=r=>!MAJOR(r.h),maj=r=>MAJOR(r.h);
 pass(minor,()=>MAPC.edge,2/sc*1.5);pass(minor,r=>r.br?MAPC.bridge:MAPC.road,0);pass(maj,()=>MAPC.majorEdge,2/sc*1.5);pass(maj,r=>r.br?MAPC.bridge:MAPC.major,0);
 g.restore();
 if(labels){/*路名：每條路取最長的一段寫一次*/const done=new Set();g.font='600 12px system-ui,"PingFang TC","Noto Sans TC",sans-serif';g.textAlign='center';g.textBaseline='middle';
  const named=ROADS.filter(r=>r.name).sort((a,b)=>b.len-a.len);
  for(const r of named){if(done.has(r.name)||r.len*sc<g.measureText(r.name).width+20)continue;const mid=r.len/2;let s=0;for(let i=0;i<r.pts.length-1;i++){const a=r.pts[i],b=r.pts[i+1];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(s+L>=mid){const t=(mid-s)/L;const x=(a[0]+(b[0]-a[0])*t-cx)*sc+W/2,y=(a[1]+(b[1]-a[1])*t-cz)*sc+H/2;if(x<-50||x>W+50||y<-20||y>H+20)break;
     let ang=Math.atan2(b[1]-a[1],b[0]-a[0]);if(ang>Math.PI/2)ang-=Math.PI;if(ang<-Math.PI/2)ang+=Math.PI;g.save();g.translate(x,y);g.rotate(ang);g.lineWidth=3;g.strokeStyle='rgba(255,255,255,0.9)';g.strokeText(r.name,0,0);g.fillStyle='#4a4640';g.fillText(r.name,0,0);g.restore();done.add(r.name);break;}s+=L;}}}}
function mapPt(x,z,cx,cz,sc,W,H){return[(x-cx)*sc+W/2,(z-cz)*sc+H/2];}
function drawMarkers(g,W,H,cx,cz,sc,rot){g.save();g.translate(W/2,H/2);if(rot)g.rotate(rot);g.translate(-W/2,-H/2);
 const[cxp,czp]=mapPt(PL.carPos.x,PL.carPos.z,cx,cz,sc,W,H);if(!PL.inCar){g.fillStyle='#d8202a';g.beginPath();g.arc(cxp,czp,5,0,7);g.fill();g.strokeStyle='#fff';g.lineWidth=2;g.stroke();}
 const p=PL.inCar?PL.carPos:PL.pos,r=PL.inCar?PL.carRot:PL.rot;const[x,y]=mapPt(p.x,p.z,cx,cz,sc,W,H);g.translate(x,y);g.rotate(-r+Math.PI);g.fillStyle='#1a73e8';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-11);g.lineTo(8,8);g.lineTo(0,4);g.lineTo(-8,8);g.closePath();g.fill();g.stroke();g.restore();}
// 小地圖（右上角，跟著玩家，北方朝上）
const mini=document.getElementById('mini'),mg=mini.getContext('2d');
function drawMini(){const W=mini.width,H=mini.height;const p=PL.inCar?PL.carPos:PL.pos;drawRoadMap(mg,W,H,p.x,p.z,MAPV.mini*(W/180),0,false);drawMarkers(mg,W,H,p.x,p.z,MAPV.mini*(W/180),0);}
// 全螢幕地圖
const big=document.getElementById('bigmap'),bc=document.getElementById('bigc'),bg=bc.getContext('2d');
function openBig(){MAPV.big=true;big.style.display='block';const p=PL.inCar?PL.carPos:PL.pos;MAPV.cx=p.x;MAPV.cz=p.z;MAPV.scale=1.0;sizeBig();drawBig();}
function closeBig(){MAPV.big=false;big.style.display='none';}
function sizeBig(){const d=Math.min(2,devicePixelRatio||1);bc.width=innerWidth*d;bc.height=innerHeight*d;bc.style.width=innerWidth+'px';bc.style.height=innerHeight+'px';}
function drawBig(){if(!MAPV.big)return;const d=bc.width/innerWidth;bg.setTransform(d,0,0,d,0,0);drawRoadMap(bg,innerWidth,innerHeight,MAPV.cx,MAPV.cz,MAPV.scale,0,true);drawMarkers(bg,innerWidth,innerHeight,MAPV.cx,MAPV.cz,MAPV.scale,0);
 bg.fillStyle='rgba(255,255,255,.85)';bg.fillRect(12,innerHeight-34,190,24);bg.fillStyle='#333';bg.font='12px system-ui';bg.textAlign='left';bg.fillText('地圖資料 © OpenStreetMap 貢獻者',18,innerHeight-22);}
mini.parentElement.addEventListener('click',openBig);
document.getElementById('bmClose').onclick=closeBig;
document.getElementById('bmIn').onclick=()=>{MAPV.scale=clamp(MAPV.scale*1.4,0.15,8);drawBig();};
document.getElementById('bmOut').onclick=()=>{MAPV.scale=clamp(MAPV.scale/1.4,0.15,8);drawBig();};
document.getElementById('bmMe').onclick=()=>{const p=PL.inCar?PL.carPos:PL.pos;MAPV.cx=p.x;MAPV.cz=p.z;drawBig();};
{const P=new Map();let pinch=0;
 bc.addEventListener('pointerdown',e=>{P.set(e.pointerId,{x:e.clientX,y:e.clientY});bc.setPointerCapture(e.pointerId);if(P.size===2){const[a,b]=[...P.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y);}});
 bc.addEventListener('pointermove',e=>{const o=P.get(e.pointerId);if(!o)return;if(P.size===1){MAPV.cx-=(e.clientX-o.x)/MAPV.scale;MAPV.cz-=(e.clientY-o.y)/MAPV.scale;}
  o.x=e.clientX;o.y=e.clientY;if(P.size===2){const[a,b]=[...P.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch)MAPV.scale=clamp(MAPV.scale*d/pinch,0.15,8);pinch=d;}drawBig();});
 const end=e=>{P.delete(e.pointerId);pinch=0;};bc.addEventListener('pointerup',end);bc.addEventListener('pointercancel',end);
 bc.addEventListener('wheel',e=>{e.preventDefault();const k=e.deltaY>0?1/1.15:1.15;const mx=(e.clientX-innerWidth/2)/MAPV.scale+MAPV.cx,mz=(e.clientY-innerHeight/2)/MAPV.scale+MAPV.cz;MAPV.scale=clamp(MAPV.scale*k,0.15,8);MAPV.cx=mx-(e.clientX-innerWidth/2)/MAPV.scale;MAPV.cz=mz-(e.clientY-innerHeight/2)/MAPV.scale;drawBig();},{passive:false});}
addEventListener('resize',()=>{if(MAPV.big){sizeBig();drawBig();}});
addEventListener('keydown',e=>{if(e.code==='KeyM')MAPV.big?closeBig():openBig();if(e.code==='Escape'&&MAPV.big)closeBig();});
