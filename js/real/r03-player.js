/* 三重漫遊 真實地圖版 — r03-player.js
 * 人物與車輛管理＋玩家輸入：走路／跑步／開車、鍵盤與觸控搖桿、第三人稱相機。
 * 鍵盤：WASD 或方向鍵移動、Shift 跑步、F 上下車、滑鼠拖曳轉視角、滾輪拉近拉遠。
 * 觸控：左下搖桿移動、右邊拖曳轉視角、「上車」按鈕。
 */
function makePerson(){const g=new THREE.Group();const skin=M('#f1c7a4'),shirt=M('#3a7bd5'),pants=M('#2b2f3a'),hair=M('#2a1d16'),shoe=M('#1d1d1f');
 const body=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.36,0.75,10),shirt);body.position.y=1.0;
 const head=new THREE.Mesh(new THREE.SphereGeometry(0.34,16,12),skin);head.position.y=1.65;
 const hr=new THREE.Mesh(new THREE.SphereGeometry(0.36,16,10,0,Math.PI*2,0,Math.PI*0.55),hair);hr.position.y=1.7;
 const legs=[],arms=[];for(const s of[-1,1]){const l=new THREE.Group();const m=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.1,0.62,8),pants);m.position.y=-0.31;const f=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.1,0.3),shoe);f.position.set(0,-0.62,0.05);l.add(m,f);l.position.set(s*0.15,0.64,0);legs.push(l);
  const a=new THREE.Group();const am=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.07,0.6,8),shirt);am.position.y=-0.3;a.add(am);a.position.set(s*0.42,1.3,0);arms.push(a);}
 g.add(body,head,hr,...legs,...arms);g.traverse(o=>{if(o.isMesh)o.castShadow=true;});g.userData={legs,arms};return g;}
function makeCar(col){const g=new THREE.Group();const paint=new THREE.MeshStandardMaterial({color:col,metalness:0.5,roughness:0.35});const glass=new THREE.MeshStandardMaterial({color:'#1e2a33',metalness:0.3,roughness:0.1});const tire=M('#151515');
 const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.6,4.3),paint);b.position.y=0.6;const c=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.55,2.2),glass);c.position.set(0,1.15,-0.2);const roof=new THREE.Mesh(new THREE.BoxGeometry(1.62,0.06,2.0),paint);roof.position.set(0,1.44,-0.2);
 g.add(b,c,roof);const wheels=[];for(const[x,z]of[[0.85,1.35],[-0.85,1.35],[0.85,-1.35],[-0.85,-1.35]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.24,14),tire);w.rotation.z=Math.PI/2;w.position.set(x,0.34,z);g.add(w);wheels.push(w);}
 for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.15,0.05),new THREE.MeshBasicMaterial({color:'#fff6d8'}));h.position.set(s*0.6,0.65,2.16);g.add(h);const t=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.15,0.05),new THREE.MeshBasicMaterial({color:'#c01818'}));t.position.set(s*0.6,0.7,-2.16);g.add(t);}
 g.traverse(o=>{if(o.isMesh)o.castShadow=true;});g.userData.wheels=wheels;return g;}

const PL={pos:new THREE.Vector3(),rot:0,vel:0,inCar:false,car:null,carPos:new THREE.Vector3(),carRot:0,carSpeed:0,steer:0,g:null,walkT:0};
const CAM={yaw:Math.PI,pitch:0.32,dist:7};
const KEY={};
function initPlayer(x,z,rot){PL.pos.set(x,0,z);PL.rot=rot||0;PL.g=makePerson();scene.add(PL.g);PL.car=makeCar('#c8322a');PL.carPos.set(x+4,0,z+2);PL.carRot=PL.rot;scene.add(PL.car);CAM.yaw=PL.rot+Math.PI;
 addEventListener('keydown',e=>{KEY[e.code]=true;if(e.code==='KeyF')toggleCar();});addEventListener('keyup',e=>{KEY[e.code]=false;});
 // 滑鼠拖曳／觸控拖曳轉視角
 const cv=renderer.domElement;let drag=null;
 cv.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'&&e.clientX<innerWidth*0.45&&e.clientY>innerHeight*0.45)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId);});
 cv.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;CAM.yaw-=(e.clientX-drag.x)*0.006;CAM.pitch=clamp(CAM.pitch+(e.clientY-drag.y)*0.004,0.05,1.2);drag.x=e.clientX;drag.y=e.clientY;});
 cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
 cv.addEventListener('wheel',e=>{CAM.dist=clamp(CAM.dist*(e.deltaY>0?1.1:0.9),3,PL.inCar?30:22);},{passive:true});
 // 觸控搖桿
 const js=document.getElementById('joy'),knob=document.getElementById('knob');let jid=null,jx=0,jy=0,cx=0,cy=0;
 js.addEventListener('pointerdown',e=>{jid=e.pointerId;js.setPointerCapture(jid);const r=js.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2;mv(e);});
 const mv=e=>{if(e.pointerId!==jid)return;let dx=e.clientX-cx,dy=e.clientY-cy;const l=Math.hypot(dx,dy),R=48;if(l>R){dx*=R/l;dy*=R/l;}knob.style.transform=`translate(${dx}px,${dy}px)`;JOY.x=dx/R;JOY.y=dy/R;};
 js.addEventListener('pointermove',mv);const up=()=>{jid=null;JOY.x=JOY.y=0;knob.style.transform='';};js.addEventListener('pointerup',up);js.addEventListener('pointercancel',up);
 document.getElementById('carBtn').onclick=toggleCar;document.getElementById('runBtn').onpointerdown=()=>JOY.run=!JOY.run;}
const JOY={x:0,y:0,run:false};
function toggleCar(){if(PL.inCar){PL.inCar=false;PL.pos.set(PL.carPos.x+Math.cos(PL.carRot)*2.2,0,PL.carPos.z-Math.sin(PL.carRot)*2.2);PL.g.visible=true;CAM.dist=7;}
 else{if(PL.pos.distanceTo(PL.carPos)>8){toast('離車子太遠了（車子在地圖上是紅點）');return;}PL.inCar=true;PL.g.visible=false;PL.carSpeed=0;CAM.dist=11;}
 document.getElementById('carBtn').textContent=PL.inCar?'下車':'上車';}
function inputVec(){let f=0,s=0;if(KEY.KeyW||KEY.ArrowUp)f+=1;if(KEY.KeyS||KEY.ArrowDown)f-=1;if(KEY.KeyA||KEY.ArrowLeft)s-=1;if(KEY.KeyD||KEY.ArrowRight)s+=1;f+=-JOY.y;s+=JOY.x;return{f:clamp(f,-1,1),s:clamp(s,-1,1)};}
function updatePlayer(dt){const iv=inputVec();
 if(!PL.inCar){const run=KEY.ShiftLeft||KEY.ShiftRight||JOY.run;const sp=(run?7:3.2);const mag=Math.min(1,Math.hypot(iv.f,iv.s));
  if(mag>0.05){const ang=CAM.yaw+Math.PI-Math.atan2(iv.s,iv.f);/*相機正後方為前進*/const tx=Math.sin(ang),tz=Math.cos(ang);const ox=PL.pos.x,oz=PL.pos.z;PL.pos.x+=tx*sp*mag*dt;PL.pos.z+=tz*sp*mag*dt;GLBMAP.solve(PL.pos,ox,oz,0.3);/*GLB 建築碰撞*/let d=Math.atan2(tx,tz)-PL.rot;d=Math.atan2(Math.sin(d),Math.cos(d));PL.rot+=d*Math.min(1,dt*10);PL.walkT+=dt*sp*2.2*mag;}
  else PL.walkT*=0.9;
  PL.g.position.copy(PL.pos);PL.g.rotation.y=PL.rot;const sw=Math.sin(PL.walkT)*0.6*Math.min(1,mag||0);PL.g.userData.legs.forEach((l,i)=>l.rotation.x=(i?sw:-sw));PL.g.userData.arms.forEach((a,i)=>a.rotation.x=(i?-sw:sw)*0.8);}
 else{const acc=iv.f;const max=acc<0&&PL.carSpeed<=0.5?-8:22;PL.carSpeed+=acc*(acc*PL.carSpeed<0?16:7)*dt;if(Math.abs(acc)<0.05)PL.carSpeed*=Math.pow(0.4,dt);PL.carSpeed=clamp(PL.carSpeed,-8,max);
  PL.steer+=((iv.s)*-0.6-PL.steer)*Math.min(1,dt*6);PL.carRot+=PL.steer*PL.carSpeed*dt/3.0;
  const cox=PL.carPos.x,coz=PL.carPos.z;PL.carPos.x+=Math.sin(PL.carRot)*PL.carSpeed*dt;PL.carPos.z+=Math.cos(PL.carRot)*PL.carSpeed*dt;if(GLBMAP.solve(PL.carPos,cox,coz,1.1))PL.carSpeed*=-0.25;/*GLB 建築碰撞*/PL.pos.copy(PL.carPos);
  for(const w of PL.car.userData.wheels)w.rotation.x+=PL.carSpeed*dt/0.34;}
 PL.car.position.copy(PL.carPos);PL.car.rotation.y=PL.carRot;
 // 高架橋上：照路面高度（找最近的橋）
 const tgt=PL.inCar?PL.carPos:PL.pos;const y=groundY(tgt.x,tgt.z,tgt.y);tgt.y+=(y-tgt.y)*Math.min(1,dt*8);if(PL.inCar)PL.car.position.y=tgt.y;else PL.g.position.y=tgt.y;
 // 相機
 const fx=PL.inCar?PL.carPos:PL.pos;if(PL.inCar&&Math.abs(PL.carSpeed)>2){let d=(PL.carRot+Math.PI)-CAM.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));CAM.yaw+=d*Math.min(1,dt*2.2);}
 const cy=Math.cos(CAM.pitch);camera.position.set(fx.x+Math.sin(CAM.yaw)*CAM.dist*cy,fx.y+1.6+Math.sin(CAM.pitch)*CAM.dist,fx.z+Math.cos(CAM.yaw)*CAM.dist*cy);camera.lookAt(fx.x,fx.y+1.4,fx.z);
 sun.position.set(fx.x+SUN_OFF.x,SUN_OFF.y,fx.z+SUN_OFF.z);sun.target.position.set(fx.x,0,fx.z);sky.position.set(fx.x,0,fx.z);}
// 橋面高度：在橋的範圍內就回傳橋高，否則 0
function groundY(x,z,cur){let best=0;for(const r of BRIDGES){const b=r.bb;if(x<b[0]||x>b[2]||z<b[1]||z>b[3])continue;let s=0;for(let i=0;i<r.pts.length-1;i++){const a=r.pts[i],c=r.pts[i+1];const dx=c[0]-a[0],dz=c[1]-a[1];const L=Math.hypot(dx,dz)||1;const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/(L*L),0,1);const d=Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z);
   if(d<r.w/2){const h=bridgeH(r,s+t*L)+0.05;if(Math.abs(h-cur)<2.5||cur<0.5&&h<1.5)best=Math.max(best,h);}s+=L;}}return best;}
const BRIDGES=ROADS.filter(r=>r.br).map(r=>{const xs=r.pts.map(p=>p[0]),zs=r.pts.map(p=>p[1]);r.bb=[Math.min(...xs)-r.w,Math.min(...zs)-r.w,Math.max(...xs)+r.w,Math.max(...zs)+r.w];return r;});
