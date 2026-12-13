/* 三重漫遊 真實地圖版 — r05-main.js
 * 遊戲主程式：啟動、主迴圈、路燈（夜間）、目前路名、效能管理（自動畫質＋效能面板）、時段切換。
 */
function toast(t){const e=document.getElementById('toast');e.textContent=t;e.style.opacity=1;clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.opacity=0,2400);}
// 路燈：主要道路每 35m 一支（InstancedMesh，夜間發光）
const LAMPS=(()=>{const pole=[],head=[];for(const r of ROADS){if(!MAJOR(r.h)&&r.base!=='tertiary'||r.br)continue;let s=0;for(let i=0;i<r.pts.length-1;i++){const a=r.pts[i],b=r.pts[i+1];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<1)continue;const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
  for(let t=(35-s%35)%35;t<L;t+=35){const x=a[0]+ux*t,z=a[1]+uz*t;if(nearJunction(x,z,4))continue;const off=r.w/2+0.6;pole.push([x-uz*off,z+ux*off]);head.push([x-uz*(off-1.2),z+ux*(off-1.2)]);}s+=L;}}
 const pg=new THREE.CylinderGeometry(0.08,0.11,7,6);pg.translate(0,3.5,0);const hg=new THREE.BoxGeometry(0.9,0.18,0.35);
 const pm=new THREE.InstancedMesh(pg,M('#6d7175'),pole.length),hm=new THREE.InstancedMesh(hg,new THREE.MeshBasicMaterial({color:'#3a3a38'}),head.length);const o=new THREE.Object3D();
 pole.forEach((p,i)=>{o.position.set(p[0],0,p[1]);o.rotation.set(0,0,0);o.updateMatrix();pm.setMatrixAt(i,o.matrix);});head.forEach((p,i)=>{o.position.set(p[0],7,p[1]);o.updateMatrix();hm.setMatrixAt(i,o.matrix);});
 pm.frustumCulled=hm.frustumCulled=false;scene.add(pm,hm);return{n:pole.length,setNight(k){hm.material.color.set(k>0.2?'#ffe0a0':'#3a3a38');}};})();
// 效能：自動畫質＋面板
const PERF={acc:0,fr:0,fps:0,t:0,n:0,good:0,cool:5};
const perfEl=document.getElementById('perf');
function perfTick(rdt){if(!(rdt>0&&rdt<1))return;PERF.acc+=rdt;PERF.fr++;if(PERF.acc>=0.5){PERF.fps=PERF.fr/PERF.acc;PERF.acc=0;PERF.fr=0;if(perfEl.style.display==='block'){const i=renderer.info;perfEl.textContent='FPS '+PERF.fps.toFixed(0)+'（目標 '+QUALITY.target+'）\nDraw Calls '+i.render.calls+'\n三角形 '+(i.render.triangles/1000).toFixed(0)+'k\n貼圖 '+i.memory.textures+'\n模型 '+i.memory.geometries+'\n已載入街區 '+CHUNK.loaded.size+'／'+CHUNKS.length+' 塊網格\n畫質 '+QUALITY.name+(QUALITY.mode==='auto'?'（自動）':'');}}
 if(!started||QUALITY.mode!=='auto')return;PERF.t+=rdt;PERF.n++;PERF.cool-=rdt;if(PERF.t<3)return;const f=PERF.n/PERF.t;PERF.t=PERF.n=0;if(PERF.cool>0)return;const i=QORDER.indexOf(QUALITY.level),max=isTouch?2:3;
 if(f<QUALITY.target*0.85&&i>0){applyQuality(QORDER[i-1]);PERF.cool=6;PERF.good=0;}else if(f>QUALITY.target*1.12&&i<max){if(++PERF.good>=3){applyQuality(QORDER[i+1]);PERF.cool=8;PERF.good=0;}}else PERF.good=0;}
function qUI(){const b=document.getElementById('qBtn');b.textContent='畫質：'+QUALITY.name+(QUALITY.mode==='auto'?'（自動）':'');const m=document.getElementById('qMenu');m.innerHTML='';
 [['auto','自動'],['low','低'],['medium','中'],['high','高'],['ultra','超高']].forEach(([k,n])=>{const x=document.createElement('button');x.textContent=n;if(QUALITY.mode===k)x.className='on';x.onclick=e=>{e.stopPropagation();QUALITY.mode=k;try{localStorage.setItem('scr_quality',k);}catch(_){}applyQuality(k==='auto'?(isTouch?'medium':'high'):k);};m.appendChild(x);});
 const t=document.createElement('button');t.className='wide';t.textContent=(perfEl.style.display==='block'?'關閉':'開啟')+'效能面板';t.onclick=e=>{e.stopPropagation();perfEl.style.display=perfEl.style.display==='block'?'none':'block';qUI();};m.appendChild(t);
 const tods=document.createElement('div');tods.className='tods';[['dawn','日出'],['day','白天'],['dusk','黃昏'],['night','夜晚']].forEach(([k,n])=>{const x=document.createElement('button');x.textContent=n;if(CUR_TOD===k)x.className='on';x.onclick=e=>{e.stopPropagation();setTod(k);qUI();};tods.appendChild(x);});m.appendChild(tods);}
document.getElementById('qBtn').onclick=e=>{e.stopPropagation();const m=document.getElementById('qMenu');m.style.display=m.style.display==='block'?'none':'block';};
addEventListener('keydown',e=>{if(e.key==='F3'){e.preventDefault();perfEl.style.display=perfEl.style.display==='block'?'none':'block';qUI();}});
// 啟動
let started=false,last=performance.now(),roadT=0,miniT=0;
buildRoads();
const SP=roadMeet('仁義街','自強路五段')||{x:0,z:0};
initPlayer(SP.x+6,SP.z+6,0);setTod(CUR_TOD);qUI();
window.__real={GLBMAP,PL,ROADS,CHUNK,applyQuality,setTod,openBig,closeBig,CAM};
document.getElementById('startBtn').onclick=()=>{started=true;document.getElementById('title').style.display='none';toast(isTouch?'左下搖桿走路，點右上角地圖看全圖':'WASD 走路、Shift 跑、F 上車、M 開地圖');};
document.getElementById('loading').style.display='none';
function loop(now){requestAnimationFrame(loop);const rdt=(now-last)/1000;const dt=Math.min(0.05,rdt);last=now;perfTick(rdt);renderer.info.reset();
 if(started)updatePlayer(dt);else{CAM.yaw+=dt*0.05;updatePlayer(0);}
 const p=PL.inCar?PL.carPos:PL.pos;GLBMAP.tick(p.x,p.z);cullChunks(p.x,p.z,PL.inCar?Math.sin(PL.carRot)*PL.carSpeed:0,PL.inCar?Math.cos(PL.carRot)*PL.carSpeed:0);
 roadT-=dt;if(roadT<=0){roadT=0.5;const n=nearestRoad(p.x,p.z);document.getElementById('roadName').textContent=n&&n.d<20&&n.r.name?n.r.name:'三重／蘆洲';}
 miniT-=dt;if(miniT<=0){miniT=0.1;drawMini();}
 if(!MAPV.big)renderer.render(scene,camera);}
requestAnimationFrame(loop);
