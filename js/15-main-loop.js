/* 三重漫遊 — 15-main-loop.js
 * 遊戲主程式：主迴圈
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  主迴圈
// =====================================================================
let last=performance.now(),frame=0,time=0,started=false,perfT=0,perfN=0,perfDone=false;
function loop(now){requestAnimationFrame(loop);const rawDt=(now-last)/1000;// Split slow on-foot frames into short collision steps. Never catch up after a tab switch.
 const walking=started&&!PL.veh&&!PL.sit&&!AIM&&!BATTLE&&!DESIGN&&!window.__TAXI;
 const dt=rawDt>.3?1/60:Math.min(walking ? .125:.05,Math.max(0,rawDt));last=now;perfTick(rawDt);renderer.info.reset();time+=dt;frame++;liftRestore();
 if(started){
   const steps=walking?Math.max(1,Math.ceil(dt/.034)):1;
   for(let i=0;i<steps;i++)updatePlayer(dt/steps);
   updateBattle(dt);
 }if(typeof rigTick==='function')rigTick(dt);v53RefreshCarVisuals();v53DecorScooterTick(frame);if(!started&&typeof titleCam==='function')titleCam(dt);
 const camP=camera.position;
 updateAI(dt,camP);v52WheelTick(dt);updatePeds(dt,camP,frame);if(started)v50PhysicsTick(dt);v54WheelGroundTick(frame);updateSchool(dt,camP,time);updateXinbei(dt,time,camP);updateInteract(dt);for(let i=0;i<(window.__LIFE_X||1);i++)updateSchoolLife(dt,time);if(window.__TICKS)for(const f of window.__TICKS)f(dt,time);cullMerged(dt);if(isTouch){renderer.shadowMap.autoUpdate=false;if(frame%3===0)renderer.shadowMap.needsUpdate=true;}updateCamera(dt);StreetLight.frameUpdate(time);updateLightFX(camP,frame);
 rainMat.uniforms.uT.value=time;if(finalPass)finalPass.uniforms.uTime.value=time;
 for(const c of idlers)c.head.rotation.y=Math.sin(time*0.5+c.phase)*0.4;
 if(frame%3===0){drawMap();const[a,b]=locationName(PL.pos.x,PL.pos.z);if(locEl.dataset.k!==a+b){locEl.dataset.k=a+b;locEl.innerHTML=`<b>${a}</b><span>${b}</span>`;}
  if(BATTLE||AIM){speedEl.style.display='none';promptEl.style.display='none';}else if(PL.sit){speedEl.style.display='none';promptEl.style.display='block';promptEl.textContent=isTouch?'點「起立」站起來':'按 E 站起來';}
  else if(PL.veh){speedEl.style.display='block';speedEl.innerHTML=`${Math.round(Math.abs(PL.veh.speed)*3.6)}<small>km/h</small>`;promptEl.style.display='block';promptEl.textContent=isTouch?'點「下車」離開':'按 E 下車';}
  else{speedEl.style.display='none';const it=nearestInteract();const nv=it?null:nearestParked();if(it){promptEl.style.display='block';promptEl.textContent=isTouch?`點「互動」${it.label}`:`按 E ${it.label}`;}else if(nv){promptEl.style.display='block';const nm=nv.type==='car'?'開車':nv.type==='scooter'?'騎機車':'騎腳踏車';promptEl.textContent=isTouch?`點「上車」${nm}`:`按 E ${nm}`;}else promptEl.style.display='none';}
  if(isTouch)document.getElementById('tbVeh').textContent=PL.sit?'起立':PL.veh?'下車':(nearestInteract()?'互動':'上車');
  if(AC&&ST.sound){let nv=0;for(const v of vehicles){if(v.ai&&!v.active)continue;const d=Math.hypot(v.pos.x-camP.x,v.pos.z-camP.z);if(v.speed>1)nv+=(v.type==='car'?1:0.7)*Math.min(1,25/(d*d+4));}updateAudio(nv);}}
 if(false&&started&&!perfDone){/*V88：改由效能管理自動調整*/perfT+=dt;perfN++;if(perfT>5){perfDone=true;if(perfN/perfT<28&&PR>1){PR=1;renderer.setPixelRatio(PR);if(composer){composer.setPixelRatio(PR);composer.setSize(innerWidth,innerHeight);}}}}
 liftApply(dt);
 const direct=isTouch&&QUALITY.level==='low'&&!ST.film&&!ST.bloom;
 if(composer&&!direct)composer.render(dt);else renderer.render(scene,camera);}

// ===================== 學習區墊高：所有大樓（含走廊）都在 1.2 公尺高的基座上，用樓梯上下；中庭和操場在下面 =====================
const LIFT=1.2;
const FOOT=[[-45,-213,41,-197],[-29,-215.4,25,-213],[22.6,-254.6,25,-215.4],[25,-331,41,-213],[-29,-271.4,25,-254.6],[-45,-331,-29,-257],[-29,-304.6,-26.6,-271.4],[22.6,-304.6,25,-271.4],[-29,-331,25,-304.6]];
const STAIRS=[[-12.6,BZ2,12.6,BZ2+3.2,'pz'],[-4,-218.6,4,-215.4,'nz'],[-3.5,-254.6,3.5,-251.4,'pz'],[19.4,-238,22.6,-232,'nx'],
 [-3.5,-274.6,3.5,-271.4,'nz'],[-3.5,-304.6,3.5,-301.4,'pz'],[-26.6,-291,-23.4,-285,'px'],[19.4,-291,22.6,-285,'nx'],
 [17,-334.2,21,-331,'nz'],[-24,-334.2,-20,-331,'nz'],[41,-232,44.2,-226,'px']];
const SKIPZ=[[-12.6,-338,12.6,-319],[-47.2,-292.2,-44.5,-278.8]];
const inFoot=(x,z,t=0)=>FOOT.some(f=>x>=f[0]-t&&x<=f[2]+t&&z>=f[1]-t&&z<=f[3]+t);
const inRect=(r,x,z,t=0)=>x>=r[0]-t&&x<=r[2]+t&&z>=r[1]-t&&z<=r[3]+t;

function liftDyn(x,z){for(const s of STAIRS)if(inRect(s,x,z))return clamp(groundY(x,z)-0.15,0,LIFT);if(inFoot(x,z,0.2))return LIFT;if(z<-331&&Math.hypot(x,z+331)<6.6)return LIFT;for(const s of STAIRS)if(inRect(s,x,z,0.6))return clamp(groundY(x,z)-0.15,0,LIFT);return 0;}
function boxInFoot(b,t){const w=b.max.x-b.min.x,d=b.max.z-b.min.z;const nx=Math.min(60,Math.ceil(w/2)+1),nz=Math.min(60,Math.ceil(d/2)+1);
 for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){const x=b.min.x+w*i/nx,z=b.min.z+d*j/nz;if(!inFoot(x,z,t))return false;}return true;}
const RAILG=M('#5f9e6e');function edgeRail(x1,z1,x2,z2){const L=Math.hypot(x2-x1,z2-z1);if(L<0.6)return;const y=0.15+LIFT;if(x1===x2){boxR(x1-0.04,x1+0.04,z1,z2,y+0.88,0.07,RAILG,{cast:false});boxR(x1-0.03,x1+0.03,z1,z2,y+0.45,0.04,RAILG,{cast:false});for(let z=z1;z<=z2+0.01;z+=1.2)boxR(x1-0.04,x1+0.04,z-0.04,z+0.04,y,0.92,RAILG,{cast:false});}
 else{boxR(x1,x2,z1-0.04,z1+0.04,y+0.88,0.07,RAILG,{cast:false});boxR(x1,x2,z1-0.03,z1+0.03,y+0.45,0.04,RAILG,{cast:false});for(let x=x1;x<=x2+0.01;x+=1.2)boxR(x-0.04,x+0.04,z1-0.04,z1+0.04,y,0.92,RAILG,{cast:false});}}
function liftSchool(){
 // 靜態物件：整個在大樓範圍裡的就往上抬
 const box=new THREE.Box3();const[r0,r1]=window.__ROT||[0,0];
 S.children.slice().forEach((o,i)=>{if(i>=r0&&i<r1)return;box.setFromObject(o);if(box.isEmpty())return;const t=box.min.y>3?1.0:0.36;if(boxInFoot(box,t))o.position.y+=LIFT;});
 for(const L of LIGHTS)if(inFoot(L.x,L.z,0.3))L.y+=LIFT;
 // 可走的地面
 for(const r of walkRects)if(!r.noLift&&FOOT.some(f=>r[0]>=f[0]-0.01&&r[2]<=f[2]+0.01&&r[1]>=f[1]-0.01&&r[3]<=f[3]+0.01))r[4]+=LIFT;
 const gi=walkRects.findIndex(r=>r[0]===-52&&r[1]===-412&&r[2]===55);walkRects.splice(gi<0?walkRects.length:gi,0,...FOOT.map(f=>[f[0],f[1],f[2],f[3],0.15+LIFT]));
 // 基座
 const SIDE=M('#c9c1ae'),TOP=TM((()=>{const t=T_TERRAZZO.clone();t.needsUpdate=true;t.repeat.set(0.25,0.25);return t;})(),{});const BASE=M('#8f8676');
 for(const f of FOOT){boxR(f[0],f[2],f[1],f[3],0,0.15+LIFT,[SIDE,SIDE,TOP,SIDE,SIDE,SIDE],{tu:1,cast:false});}
 // 樓梯（8 階，每階 15 公分）
 const STP=M('#d3ccbb'),NOSE=M('#9a9283'),RL=M('#b9bec4');
 for(const s of STAIRS){const[x1,z1,x2,z2,d]=s;const n=8;const along=(d==='pz'||d==='nz')?(z2-z1):(x2-x1),run=along/n;
  for(let k=1;k<=n;k++){const y=0.15+LIFT*k/n;let a,b;
   if(d==='pz'){a=z2-k*run;b=z2-(k-1)*run;boxR(x1,x2,a,b,0,y,STP,{cast:false});boxR(x1,x2,b-0.04,b,y-0.02,0.03,NOSE,{cast:false});walkRects.unshift([x1,a,x2,b,y]);}
   else if(d==='nz'){a=z1+(k-1)*run;b=z1+k*run;boxR(x1,x2,a,b,0,y,STP,{cast:false});boxR(x1,x2,a,a+0.04,y-0.02,0.03,NOSE,{cast:false});walkRects.unshift([x1,a,x2,b,y]);}
   else if(d==='px'){a=x2-k*run;b=x2-(k-1)*run;boxR(a,b,z1,z2,0,y,STP,{cast:false});boxR(b-0.04,b,z1,z2,y-0.02,0.03,NOSE,{cast:false});walkRects.unshift([a,z1,b,z2,y]);}
   else{a=x1+(k-1)*run;b=x1+k*run;boxR(a,b,z1,z2,0,y,STP,{cast:false});boxR(a,a+0.04,z1,z2,y-0.02,0.03,NOSE,{cast:false});walkRects.unshift([a,z1,b,z2,y]);}}
  // 兩側扶手
  const alongZ=(d==='pz'||d==='nz');for(const sd of[0,1]){const sx=alongZ?(sd?x2:x1):null,sz=alongZ?null:(sd?z2:z1);
   if(alongZ){boxR(sx-0.05,sx+0.05,z1,z2,0.15,LIFT+0.9,RL,{cast:false});addCol(sx-0.1,z1,sx+0.1,z2);}else{boxR(x1,x2,sz-0.05,sz+0.05,0.15,LIFT+0.9,RL,{cast:false});addCol(x1,sz-0.1,x2,sz+0.1);}}}
 // 基座邊緣不能直接走下去（樓梯的地方除外）
 const G=0.5,X0=-46,Z0=-336,NX=Math.ceil((45-X0)/G),NZ=Math.ceil((-193-Z0)/G);const IN=(i,j)=>i>=0&&j>=0&&i<NX&&j<NZ&&inFoot(X0+(i+0.5)*G,Z0+(j+0.5)*G);
 const skip=(x,z)=>STAIRS.some(s=>inRect(s,x,z,0.6))||SKIPZ.some(s=>inRect(s,x,z));
 for(const side of[-1,1]){for(let j=0;j<NZ;j++){let run=null;const zE=Z0+(side<0?j:j+1)*G;for(let i=0;i<=NX;i++){const e=i<NX&&IN(i,j)&&!IN(i,j+side)&&!skip(X0+(i+0.5)*G,zE);if(e&&run===null)run=i;if(!e&&run!==null){addCol(X0+run*G,zE-0.12,X0+i*G,zE+0.12);edgeRail(X0+run*G,zE,X0+i*G,zE);run=null;}}}
  for(let i=0;i<NX;i++){let run=null;const xE=X0+(side<0?i:i+1)*G;for(let j=0;j<=NZ;j++){const e=j<NZ&&IN(i,j)&&!IN(i+side,j)&&!skip(xE,Z0+(j+0.5)*G);if(e&&run===null)run=j;if(!e&&run!==null){addCol(xE-0.12,Z0+run*G,xE+0.12,Z0+j*G);edgeRail(xE,Z0+run*G,xE,Z0+j*G);run=null;}}}}
}
// 每一幀：人物、會動的東西走到大樓裡就跟著抬高（樓梯上慢慢升降）
function liftEach(cb){for(const o of scene.children){if(o===S)continue;if(o.isGroup&&o.position.x===0&&o.position.z===0&&o.children.length&&!o.userData.isChibi){for(const c of o.children)cb(c);}else cb(o);}}
function liftRestore(){liftEach(o=>{const a=o.userData.lfA;if(a){o.position.y-=a;o.userData.lfA=0;}});}
function liftApply(dt){liftEach(o=>{if(o===S||o===player.g||o.isLight||o.isCamera||o.userData.noLift)return;const p=o.position;if(p.x<-47||p.x>46||p.z>-190||p.z<-337){if(o.userData.lf){o.userData.lf=0;}return;}
  const t=liftDyn(p.x,p.z);let lf=o.userData.lf;if(lf===undefined)lf=t;else lf+=(t-lf)*Math.min(1,dt*9);if(Math.abs(lf)<0.001){o.userData.lf=lf;return;}o.userData.lf=lf;p.y+=lf;o.userData.lfA=lf;});}
