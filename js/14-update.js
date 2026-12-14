/* 三重漫遊 — 14-update.js
 * 遊戲主程式：AI、行人、相機每幀更新
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  更新
// =====================================================================

/* V50: low-cost street collision & non-graphic injury layer.
   Respects existing rigBuild/npcRigUpdate/allRigTick/carRigUpdate/CARLIST. */
const V50_PHYS={pedHits:0,vehicleHits:0};
function v50Impact(v,imp){
 if(!v||imp<3||time-(v._v50HitAt??-100)<1.4)return;
 v._v50HitAt=time;V50_PHYS.vehicleHits++;
 if(v.type==='scooter'||v.type==='bike'){
  v._v50FallUntil=time+Math.min(7,2.4+imp*.26);
  v._v50Lean=(Math.sin(time+v.h)>0?1:-1)*(imp>9?1.16:.72);v.speed=0;
  if(PL.veh===v){exitVehicle();toast('撞擊！機車／腳踏車倒地',2);}
 }else{v.speed*=imp>10?.28:.53;if(PL.veh===v)toast('碰撞，車速下降',1.5);}
}
function v50LineDist(x,z,ax,az,bx,bz){
 const dx=bx-ax,dz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));
 return Math.hypot(x-(ax+t*dx),z-(az+t*dz));
}
function v50PhysicsTick(dt){
 // Every part of the map uses the same collision rules while near the player.
 const active=vehicles.filter(v=>(!v.ai||v.active)&&v.g.visible&&Math.abs(v.pos.x-PL.pos.x)<75&&Math.abs(v.pos.z-PL.pos.z)<75);
 for(const v of active){
  if(v._v50FallUntil>time){v.speed=0;v.g.rotation.z+=(v._v50Lean-v.g.rotation.z)*Math.min(1,dt*8);}
  else if(v._v50Lean){v.g.rotation.z*=Math.max(0,1-dt*3);if(Math.abs(v.g.rotation.z)<.03){v.g.rotation.z=0;v._v50Lean=0;}}
  const old=v._v50Prev;
  if(!old){v._v50Prev={x:v.pos.x,z:v.pos.z};continue;}
  const moved=Math.hypot(v.pos.x-old.x,v.pos.z-old.z);
  if(moved>20){old.x=v.pos.x;old.z=v.pos.z;continue;} // ignore distant AI respawns
  if(Math.abs(v.speed)>2.2&&!(v._v50FallUntil>time)){
   for(const p of peds){
    if(!p.c.g.visible||p._v50Injury&&p._v50Injury.until>time)continue;
    const x=p.c.g.position.x,z=p.c.g.position.z;
    if(Math.abs(x-v.pos.x)>6+moved||Math.abs(z-v.pos.z)>6+moved)continue;
    if(v50LineDist(x,z,old.x,old.z,v.pos.x,v.pos.z)>(v.type==='car'?1.75:1.05))continue;
    if(time-(p._v50LastHit??-100)<8)continue;
    const impact=Math.abs(v.speed),dur=impact<5?2.4:impact<11?5.2:8.2;
    const push=Math.min(2.1,impact*.14),ix=x+Math.sin(v.h)*push,iz=z+Math.cos(v.h)*push;
    p._v50LastHit=time;p._v50Injury={start:time,until:time+dur,x:ix,z:iz,angle:(Math.sin(p.t+time)>0?1:-1)*Math.min(1.12,.36+impact*.056),normal:p.sp};
    p.pause=Math.max(p.pause,dur);p.sp*=.6;v.speed*=impact>9?.43:.7;V50_PHYS.pedHits++;
    if(v===PL.veh)toast(impact<5?'行人受傷、踉蹌後退':'行人跌倒受傷，附近路人驚嚇閃避',2.4);
    for(const q of peds)if(q!==p&&q.c.g.visible&&Math.hypot(q.c.g.position.x-x,q.c.g.position.z-z)<6){q.pause=Math.max(q.pause,1.3+Math.random()*2);q.latV+=(Math.random()>.5?1:-1)*2.5;}
    break;
   }
  }
  old.x=v.pos.x;old.z=v.pos.z;
 }
 // Car/scooter/bicycle against other moving or parked vehicles; rate-limited.
 for(const a of active){
  if(Math.abs(a.speed)<2||a._v50FallUntil>time)continue;
  for(const b of active){
   if(a===b||Math.abs(a.pos.x-b.pos.x)>3.7||Math.abs(a.pos.z-b.pos.z)>3.7)continue;
   const dist=Math.hypot(a.pos.x-b.pos.x,a.pos.z-b.pos.z);
   const minD=(a.type==='car'?1.6:.7)+(b.type==='car'?1.6:.7);
   if(dist>=minD||dist<.02)continue;
   const rel=Math.hypot(Math.sin(a.h)*a.speed-Math.sin(b.h)*b.speed,Math.cos(a.h)*a.speed-Math.cos(b.h)*b.speed);
   if(rel<3||time-(a._v50HitAt??-100)<1.4||time-(b._v50HitAt??-100)<1.4)continue;
   v50Impact(a,rel);v50Impact(b,rel);break;
  }
 }
 // Injury animation: fall, remain hurt, stand slowly, limp briefly. No blood/death.
 for(const p of peds){
  const e=p._v50Injury;if(!e)continue;
  if(time>=e.until){
   p.c.g.rotation.z*=Math.max(0,1-dt*6);
   if(Math.abs(p.c.g.rotation.z)<.035){p.c.g.rotation.z=0;p.sp=e.normal*.8;p._v50Injury=null;}
  }else{
   const fall=Math.min(1,(time-e.start)/.3,(e.until-time)/.95),lean=e.angle*Math.max(0,fall);
   p.c.g.rotation.z=lean;
   p.c.g.position.set(e.x,groundY(e.x,e.z)+Math.abs(lean)*.17,e.z);
  }
 }
}


/* V50: real Sanchong clock and live near-Sanchong weather (Open-Meteo).
   School period simulation is intentionally independent of real-world time. */
const V50_REAL={auto:true,weather:'連線中',updated:'',code:null,cloud:0};
const v50TimeTW=new Intl.DateTimeFormat('zh-TW',{timeZone:'Asia/Taipei',hour:'2-digit',minute:'2-digit',hour12:false,month:'2-digit',day:'2-digit'});
const v50HourTW=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Taipei',hour:'2-digit',hourCycle:'h23'});
const v50WeatherHUD=document.createElement('button');
v50WeatherHUD.id='v50WeatherHUD';v50WeatherHUD.type='button';v50WeatherHUD.title='點擊恢復三重即時時間與天氣';
v50WeatherHUD.style.cssText='position:fixed;left:12px;top:151px;z-index:9;border:1px solid #ffffff44;background:rgba(14,16,30,.75);border-radius:12px;padding:8px 11px;color:white;cursor:pointer;font:600 12px system-ui;backdrop-filter:blur(7px);max-width:260px;text-align:left;line-height:1.5';
document.body.appendChild(v50WeatherHUD);

async function v50WeatherFetch(){
 try{
  const addr='https://api.open-meteo.com/v1/forecast?latitude=25.08&longitude=121.49&current=weather_code,precipitation,rain,cloud_cover&timezone=Asia%2FTaipei&forecast_days=1';
  const res=await fetch(addr,{cache:'no-store',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(9500):undefined});
  if(!res.ok)throw Error('status '+res.status);
  const cur=(await res.json()).current;
  if(!cur||typeof cur.weather_code!=='number')throw Error('empty');
  const w=cur.weather_code,wet=cur.precipitation>.05||cur.rain>.05||(w>=51&&w<=67)||(w>=80&&w<=82)||w>=95;
  const label=wet?'下雨':w===0?'晴朗':w<=2?'晴時多雲':w===3?'陰天':w===45||w===48?'有霧':'多雲';
  V50_REAL.weather=label;V50_REAL.updated=cur.time;V50_REAL.code=w;V50_REAL.cloud=Math.max(0,Math.min(1,(cur.cloud_cover||0)/100));
  if(V50_REAL.auto&&ST.rain!==wet){ST.rain=wet;applyPreset();}
  else if(V50_REAL.auto&&ST.tod==='day')applyPreset();
  try{sessionStorage.setItem('renyi_live_weather',JSON.stringify({stamp:Date.now(),label,wet,cloud:V50_REAL.cloud}));}catch(_){}
 }catch(_){
  try{
   const cached=JSON.parse(sessionStorage.getItem('renyi_live_weather')||'null');
   if(cached&&Date.now()-cached.stamp<3600000){V50_REAL.weather=cached.label+'（快取）';V50_REAL.cloud=cached.cloud;if(V50_REAL.auto){ST.rain=cached.wet;applyPreset();}}
   else V50_REAL.weather='氣象暫無資料';
  }catch(_){V50_REAL.weather='氣象暫無資料';}
 }
 v50Clock();
}
v50WeatherHUD.onclick=()=>{V50_REAL.auto=true;v50Clock();v50WeatherFetch();};
setInterval(v50Clock,60000);setInterval(v50WeatherFetch,600000);

const raycaster=new THREE.Raycaster();const tmpV=new THREE.Vector3(),tmpV2=new THREE.Vector3();
function inputVec(){let ix=0,iy=0;if(keys.KeyD||keys.ArrowRight)ix+=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyW||keys.ArrowUp)iy+=1;if(keys.KeyS||keys.ArrowDown)iy-=1;ix+=joy.x;iy+=joy.y;return[clamp(ix,-1,1),clamp(iy,-1,1)];}

function updatePlayer(dt){if(BATTLE)return;if(AIM){updateAim(dt);return;}if(DESIGN){player.g.position.copy(PL.pos);player.g.rotation.set(0,PL.rot+DESIGN.yaw,0);player.legs.forEach(l=>l.rotation.x*=0.8);player.arms[0].rotation.x=player.arms[1].rotation.x=Math.sin(time*1.6)*0.05;if(player.umb)player.umb.visible=false;return;}if(PL.sit){player.g.position.set(PL.sit.x,PL.sit.y,PL.sit.z);return;}const[ix,iy]=inputVec();
 if(!PL.veh){const mag=Math.min(1,Math.hypot(ix,iy));const running=PL.run||keys.ShiftLeft||keys.ShiftRight;let sp=0;
  if(player.umb)player.umb.visible=ST.rain;
  if(!PL.vel)PL.vel={x:0,z:0};if(window.BUFF&&BUFF.run>0)BUFF.run-=dt;let tvx=0,tvz=0;if(mag>0.08){const fx=-Math.sin(camYaw),fz=-Math.cos(camYaw),rx=Math.cos(camYaw),rz=-Math.sin(camYaw);let dx=fx*iy+rx*ix,dz=fz*iy+rz*ix;const l=Math.hypot(dx,dz);dx/=l;dz/=l;const ts=(running?7.5*(1+0.03*PROF.sk.speed)*(window.BUFF&&BUFF.run>0?1.3:1):(player&&player.rig?2.8:3.8))*Math.min(1,mag*1.15);tvx=dx*ts;tvz=dz*ts;PL.rot=angLerp(PL.rot,Math.atan2(dx,dz),Math.min(1,dt*10));if(lookTimer<=0&&iy>0.3&&lookId===null)camYaw=angLerp(camYaw,PL.rot+Math.PI,dt*1.4*iy);}
  const ka=Math.min(1,dt*(mag>0.08?9:12));PL.vel.x+=(tvx-PL.vel.x)*ka;PL.vel.z+=(tvz-PL.vel.z)*ka;PL.pos.x+=PL.vel.x*dt;PL.pos.z+=PL.vel.z*dt;sp=Math.hypot(PL.vel.x,PL.vel.z);
  resolveCircle(PL.pos,0.35);
  for(const v of vehicles){if(v.ai&&!v.active)continue;const dx=PL.pos.x-v.pos.x,dz=PL.pos.z-v.pos.z;const fx=Math.sin(v.h),fz=Math.cos(v.h);const a=dx*fx+dz*fz,b=-dx*fz+dz*fx;const ha=v.hl+0.3,hb=v.hw+0.3;if(Math.abs(a)<ha&&Math.abs(b)<hb){const pa=ha-Math.abs(a),pb=hb-Math.abs(b);if(pb<pa){const s=Math.sign(b)||1;PL.pos.x+=-fz*s*pb;PL.pos.z+=fx*s*pb;}else{const s=Math.sign(a)||1;PL.pos.x+=fx*s*pa;PL.pos.z+=fz*s*pa;}}}
  const gy=groundY(PL.pos.x,PL.pos.z,(PL.pos.y>4.2&&PL.pos.x>-12.6&&PL.pos.x<12.6&&PL.pos.z>-323&&PL.pos.z<-306.9)?2:1);if((keys.Space||keys.TouchJump)&&PL.onGround){PL.vy=7.5+0.3*PROF.sk.jump;PL.onGround=false;}
  PL.vy-=24*dt;PL.pos.y+=PL.vy*dt;if(PL.pos.y<=gy){PL.pos.y=gy;PL.vy=0;PL.onGround=true;}
  player.g.position.copy(PL.pos);player.g.rotation.y=PL.rot;animWalk(player,sp,dt);if(sp<0.1){player.legs[0].rotation.x*=0.8;player.legs[1].rotation.x*=0.8;player.arms[0].rotation.x*=0.8;}
  if(!PL.onGround){player.legs[0].rotation.x=-0.5;player.legs[1].rotation.x=0.3;}
 }else{const v=PL.veh;const thr=iy,steer=ix;const acc=v.type==='car'?12:v.type==='scooter'?6:3.5;const max=v.type==='car'?(PL.run||keys.ShiftLeft||keys.ShiftRight?38:30):v.type==='scooter'?16:7;
  if(v._v50FallUntil>time)v.speed=0;else if(thr>0.05)v.speed+=acc*thr*dt*(v.speed<0?2.5:1);else if(thr<-0.05)v.speed+=(v.speed>0.5?-14:-acc*0.6)*(-thr)*dt;else v.speed*=Math.pow(0.55,dt);
  if(keys.Space)v.speed*=Math.pow(0.05,dt);v.speed=clamp(v.speed,-max*0.3,max);
  const turn=v._v50FallUntil>time?0:(v.type==='car'?1.5:2.0)*clamp(Math.abs(v.speed)/4,0,1)*Math.sign(v.speed);v.h-=steer*turn*dt;
  v.pos.x+=Math.sin(v.h)*v.speed*dt;v.pos.z+=Math.cos(v.h)*v.speed*dt;
  const fx=Math.sin(v.h),fz=Math.cos(v.h);const off=v.type==='car'?1.25:0.5;const rr=v.type==='car'?0.95:0.4;let hit=false;
  for(const s of[1,-1]){const c={x:v.pos.x+fx*off*s,z:v.pos.z+fz*off*s};const bx=c.x,bz=c.z;if(resolveCircle(c,rr)){v.pos.x+=c.x-bx;v.pos.z+=c.z-bz;hit=true;}}
  for(const o of vehicles){if(o===v||(!o.active&&o.ai))continue;const dx=v.pos.x-o.pos.x,dz=v.pos.z-o.pos.z;const d=Math.hypot(dx,dz);const md=(v.type==='car'?1.6:0.8)+(o.type==='car'?1.6:0.6);if(d<md&&d>0.01){v.pos.x+=dx/d*(md-d);v.pos.z+=dz/d*(md-d);hit=true;}}
  if(hit){const collisionSpeed=Math.abs(v.speed);v.speed*=.5;v50Impact(v,collisionSpeed);}
  v.pos.y=groundY(v.pos.x,v.pos.z);v.g.position.copy(v.pos);v.g.rotation.y=v.h;v.g.rotation.z=v.type!=='car'?-steer*clamp(v.speed/10,0,1)*0.25:0;
  for(const w of v.wheels)w.rotation.x+=v.speed*dt/v.wr;
  if(v.type==='bike'){player.phase+=v.speed*dt*2;player.legs[0].rotation.x=-1.45+Math.sin(player.phase)*0.5;player.legs[1].rotation.x=-1.45-Math.sin(player.phase)*0.5;}
  PL.pos.set(v.pos.x,v.pos.y,v.pos.z);PL.rot=v.h;}}
function updateAI(dt,camP){const plv=PL.veh;
 for(const v of vehicles){if(!v.ai)continue;
  if(v._v50FallUntil>time){v.speed=0;continue;}
  if(!v.active){v.respawn=(v.respawn||0)-dt;if(v.respawn>0)continue;if(v.qi===undefined)v.qi=Math.random();if(v.qi>QUALITY.car){v.respawn=2;continue;}/*V88：車輛數量依畫質*/const pi=pickPath();const p=PATHS[pi];pathSample(p,0,tmpS);
   if(Math.hypot(tmpS.x-camP.x,tmpS.z-camP.z)<95){v.respawn=0.5;continue;}if(vehicles.some(o=>o!==v&&(o.active||!o.ai)&&Math.hypot(o.pos.x-tmpS.x,o.pos.z-tmpS.z)<12)){v.respawn=0.7;continue;}placeOnPath(v,pi,0);continue;}
  const fx=Math.sin(v.h),fz=Math.cos(v.h);let target=v.max*(ST.rain?0.85:1);const look=8+v.speed*1.6;
  if(v.ghost<=0){const check=(ox,oz,ohl,ohw)=>{const dx=ox-v.pos.x,dz=oz-v.pos.z;const a=dx*fx+dz*fz;if(a<=0||a>look+ohl)return;const b=Math.abs(-dx*fz+dz*fx);if(b>v.hw+ohw+0.15)return;const gap=a-v.hl-ohl;target=Math.min(target,Math.max(0,(gap-1.5)*1.1));};
   for(const o of vehicles){if(o===v)continue;if(o.ai&&!o.active)continue;check(o.pos.x,o.pos.z,o.hl,o.hw);}
   if(!plv)check(PL.pos.x,PL.pos.z,0.4,0.4);}else v.ghost-=dt;
  for(const e of v.path.entries){if(v.s>e.sOut){e.I.users.delete(v);continue;}if(v.s<e.sIn){const dist=e.sIn-v.s;if(dist<2+v.speed*0.9&&!e.I.users.has(v)){let ok=true;for(const[o,oe]of e.I.users){if(o.active&&!compat(e,oe)){ok=false;break;}}if(ok)e.I.users.set(v,e);else target=Math.min(target,Math.max(0,(dist-1)*1.2));}}break;}
  if(target<0.3){v.wait+=dt;if(v.wait>7){v.ghost=2.5;v.wait=0;}}else v.wait=0;
  const a=target>v.speed?3.5:9;v.speed+=clamp(target-v.speed,-a*dt,a*dt);v.s+=v.speed*dt;
  if(v.s>=v.path.len-0.5){v.active=false;v.g.visible=false;v.respawn=R(0.5,3);for(const I of INTERS)I.users.delete(v);v.pos.set(9999,0,9999);continue;}
  pathSample(v.path,v.s,tmpS);v.h=tmpS.h;v.pos.set(tmpS.x-Math.cos(v.h)*v.lat,0,tmpS.z+Math.sin(v.h)*v.lat);v.pos.y=groundY(v.pos.x,v.pos.z);v.g.position.copy(v.pos);v.g.rotation.y=v.h;
  for(const w of v.wheels)w.rotation.x+=v.speed*dt/v.wr;
  if(v.rider&&v.type==='bike'){v.rider.phase+=v.speed*dt*2;v.rider.legs[0].rotation.x=-1.45+Math.sin(v.rider.phase)*0.5;v.rider.legs[1].rotation.x=-1.45-Math.sin(v.rider.phase)*0.5;}}}
function updatePeds(dt,camP,frame){const pv=PL.veh;
 for(const p of peds){if(frame%15===0)p.c.g.visible=showPed(p,camP);
  if(!p.c.g.visible){if(p.dog){p.dog.g.visible=false;p.dog.leash.visible=false;}continue;}const s=p.seg;const ux=(s[2]-s[0])/p.L,uz=(s[3]-s[1])/p.L;let sp=0;
  if(p.pause>0)p.pause-=dt;else{sp=p.sp*(ST.rain?1.15:1);p.t+=p.dir*sp*dt;if(p.t>p.L){p.t=p.L;p.dir=-1;p.pause=R(.5,3);}if(p.t<0){p.t=0;p.dir=1;p.pause=R(.5,3);}if(rnd()<dt*0.02)p.pause=R(1,4);}
  let x=s[0]+ux*p.t,z=s[1]+uz*p.t;const nx=-uz,nz=ux;
  if(pv&&Math.abs(pv.speed)>2){const dx=x+nx*p.lat-pv.pos.x,dz=z+nz*p.lat-pv.pos.z;if(dx*dx+dz*dz<12){const side=(dx*nx+dz*nz)>=0?1:-1;p.latV=side*6;}}
  if(p.latV){p.lat+=p.latV*dt;p.latV*=Math.pow(0.02,dt);if(Math.abs(p.latV)<0.05)p.latV=0;}else p.lat+=(p.lat0-p.lat)*dt*0.4;
  p.lat=clamp(p.lat,-2.5,2.5);x+=nx*p.lat;z+=nz*p.lat;
  p.c.g.position.set(x,groundY(x,z),z);if(sp>0)p.c.g.rotation.y=Math.atan2(ux*p.dir,uz*p.dir);if(!p.c.rig)animWalk(p.c,sp,dt);if(sp===0){p.c.legs[0].rotation.x*=.85;p.c.legs[1].rotation.x*=.85;}if(p.dog)updateDog(p,sp,dt,time);}
 for(const d of IDLE_DOGS){if(frame%15===0)d.g.visible=Math.hypot(d.x-camP.x,d.z-camP.z)<90;d.leash.visible=false;if(d.g.visible){animDog(d,0,dt,time);leashTo(d,d.owner,true);}}}
function updateSchool(dt,camP,time){const near=Math.hypot(camP.x,camP.z+205)<80||Math.hypot(PL.pos.x,PL.pos.z+205)<70;schoolGroup.visible=near;
 const pe=Math.hypot(camP.x-TRACK.x,camP.z-TRACK.z)<140&&ST.tod!=='night';
 
 if(window.FLAG){const pos=FLAG.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i)+1.2;pos.setZ(i,Math.sin(time*4-x*2.2)*0.12*x/2.4);}pos.needsUpdate=true;}
 updateOffice(dt,time,camP);updateCourtyard(dt,time);updateSports(dt,time,camP);updateDirector(dt,time);if(!near)return;
 for(const cr of classrooms){for(const f of cr.fans)f.rotation.y+=dt*5;
  for(const k of cr.kids){if(k.state!=='seat')continue;k.next-=dt;if(k.raise>0){k.raise-=dt;k.arms[1].rotation.x=-2.9;if(k.raise<=0)k.arms[1].rotation.x=-0.9;}else if(k.next<0){if(rnd()<0.3)k.raise=R(1.5,3);k.next=R(3,14);}
   k.head.rotation.x=0.18+Math.sin(time*2+k.phase)*0.08;k.head.rotation.y=Math.sin(time*0.7+k.phase*3)*0.2;}
  const t=cr.teacher;t.timer-=dt;
  if(t.mode==='walk'){const dz=t.tz-t.g.position.z;if(Math.abs(dz)>0.05){const s=Math.sign(dz)*1.0*dt;t.g.position.z+=Math.abs(s)>Math.abs(dz)?dz:s;t.g.rotation.y=dz>0?0:Math.PI;animWalk(t,1,dt);}else{t.mode=rnd()<0.5?'point':'talk';t.timer=R(2,4);}}
  else{t.legs[0].rotation.x*=.8;t.legs[1].rotation.x*=.8;if(t.mode==='point'){t.arms[1].rotation.x=-2.2;t.g.rotation.y=-Math.PI/2;}else{t.g.rotation.y=Math.PI/2;t.arms[1].rotation.x=Math.sin(time*3)*0.4-0.6;t.arms[0].rotation.x=Math.sin(time*3+1)*0.3-0.3;}
   if(t.timer<0){t.mode='walk';t.tz=cr.zc+R(-2.8,2.8);t.arms[1].rotation.x=0;t.arms[0].rotation.x=0;}}}}
const cand=[];
function setStreak(i,x,y,z,c,k,camP){const dx=camP.x-x,dz=camP.z-z;const d=Math.hypot(dx,dz)||1;const ux=dx/d,uz=dz/d;const L=clamp(y*2.4+d*0.05,2,16)*k;const w=clamp(0.35+y*0.08,0.4,1.3);
 dummy.position.set(x+ux*L*0.5,groundY(x,z)+0.06,z+uz*L*0.5);dummy.rotation.set(-Math.PI/2,0,Math.atan2(-ux,-uz));dummy.scale.set(w,L,1);dummy.updateMatrix();streaks.setMatrixAt(i,dummy.matrix);streaks.setColorAt(i,c);}
const cTmp=new THREE.Color(),cW=new THREE.Color(1,0.93,0.82),cR=new THREE.Color(1,0.12,0.1);
function updateLightFX(camP,frame){const N=ST.night,sk=N*(ST.rain?1:0);let si=0,bi=0;
 if(sk>0.01){cand.length=0;for(const L of LIGHTS){const d=Math.hypot(L.x-camP.x,L.z-camP.z);if(d<95)cand.push([d,L]);}cand.sort((a,b)=>a[0]-b[0]);
  for(const[d,L]of cand){if(si>=MAXS-70)break;cTmp.copy(L.c).multiplyScalar(sk*(L.kind==='lamp'?0.75:0.55));setStreak(si++,L.x,L.y,L.z,cTmp,1,camP);}}
 for(const v of vehicles){if((v.ai&&!v.active)||!(v.ai||v===PL.veh))continue;const d=Math.hypot(v.pos.x-camP.x,v.pos.z-camP.z);if(d>85)continue;const fx=Math.sin(v.h),fz=Math.cos(v.h);
  if(sk>0.01&&si<MAXS-2){cTmp.copy(cW).multiplyScalar(sk*0.8);setStreak(si++,v.pos.x+fx*v.lf,v.lh,v.pos.z+fz*v.lf,cTmp,0.8,camP);cTmp.copy(cR).multiplyScalar(sk*0.7);setStreak(si++,v.pos.x-fx*v.lf,v.lh,v.pos.z-fz*v.lf,cTmp,0.6,camP);}
  if(N>0.3&&bi<MAXB&&v.type!=='bike'){const len=v.type==='car'?11:8,w=v.type==='car'?4.2:2.6;dummy.position.set(v.pos.x+fx*(v.lf+len*0.5),groundY(v.pos.x,v.pos.z)+0.07,v.pos.z+fz*(v.lf+len*0.5));dummy.rotation.set(-Math.PI/2,0,Math.atan2(-fx,-fz)+Math.PI);dummy.scale.set(w,len,1);dummy.updateMatrix();beams.setMatrixAt(bi,dummy.matrix);cTmp.setRGB(1,0.92,0.78).multiplyScalar(N*0.35);beams.setColorAt(bi,cTmp);bi++;}}
 streaks.count=si;streaks.instanceMatrix.needsUpdate=true;streaks.instanceColor.needsUpdate=true;
 beams.count=bi;beams.instanceMatrix.needsUpdate=true;beams.instanceColor.needsUpdate=true;
 pools.visible=N>0.05;
 if(frame%20===0){const on=N>0.3;cand.length=0;if(on){for(const L of LIGHTS){if(L.kind==='sign')continue;cand.push([Math.hypot(L.x-PL.pos.x,L.z-PL.pos.z),L]);}cand.sort((a,b)=>a[0]-b[0]);}
  PLIGHTS.forEach((pl,i)=>{const c=cand[i];if(on&&c&&c[0]<45){const L=c[1];pl.position.set(L.x,L.y-0.4,L.z);pl.color.copy(L.c);pl.intensity=(L.kind==='lamp'?1.6:1.1)*N;pl.distance=L.kind==='lamp'?22:12;}else pl.intensity=0;});}}
let FREECAM=null;
function updateCamera(dt){if(FREECAM){camera.position.set(...FREECAM[0]);camera.lookAt(...FREECAM[1]);sky.position.copy(camera.position);sun.position.copy(camera.position).add(SUN_OFF);sun.target.position.set(...FREECAM[1]);sun.shadow.camera.left=-250;sun.shadow.camera.right=250;sun.shadow.camera.top=250;sun.shadow.camera.bottom=-250;sun.shadow.camera.updateProjectionMatrix();rainMat.uniforms.uC.value.copy(camera.position);return;}if(DESIGN){designCam(dt);return;}if(POV){camPos.lerp(POV.from,Math.min(1,dt*8));camera.position.copy(camPos);camera.lookAt(POV.look);player.g.visible=false;sky.position.copy(camera.position);sun.position.copy(PL.pos).add(SUN_OFF);sun.target.position.copy(PL.pos);rainMat.uniforms.uC.value.copy(camera.position);return;}const tgt=tmpV;const v=PL.veh;
 if(v){tgt.set(v.pos.x,v.pos.y+(v.type==='car'?1.6:1.8),v.pos.z);if(lookTimer<=0&&Math.abs(v.speed)>1)camYaw=angLerp(camYaw,v.h+Math.PI,dt*2.2);}else tgt.set(PL.pos.x,PL.pos.y+1.55,PL.pos.z);
 lookTimer-=dt;
 const indoor=!v&&((PL.pos.x>290)||(typeof inFM==='function'&&inFM())||(PL.pos.y<-0.6)||(PL.pos.x>-29&&PL.pos.x<25&&PL.pos.z>BZ1-0.5&&PL.pos.z<BZ2+0.5)||(PL.pos.x>5&&PL.pos.x<25&&PL.pos.z>-319&&PL.pos.z<-307)||(PL.pos.y>4.2&&Math.abs(PL.pos.x)<12.5&&PL.pos.z>-319&&PL.pos.z<-307)||(PL.pos.x>25&&PL.pos.x<41&&PL.pos.z>-256&&PL.pos.z<-213));const inGym=!v&&insideGym();
 let dist=v?camDistCar:(indoor?Math.min(camDist,4.2):camDist);const pitch=(indoor||(!v&&insideGym()))?Math.min(camPitch,0.32):camPitch;
 const dir=tmpV2.set(Math.sin(camYaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(camYaw)*Math.cos(pitch));
 raycaster.set(tgt,dir);raycaster.far=dist+0.3;const hits=raycaster.intersectObjects(localSolids(tgt,dist+1),false);if(hits.length)dist=Math.max(0.6,hits[0].distance-0.35);
 if(inGym)dist=Math.min(dist,7);const want=tgt.clone().addScaledVector(dir,dist);if(indoor)want.y=Math.min(want.y,tgt.y+1.3);if(!v&&PL.pos.y<-1&&PL.pos.z<-318.5)want.y=Math.min(want.y,-0.4);if(inGym)want.y=Math.min(want.y,6.2);
 camPos.lerp(want,1-Math.exp(-18*dt));if(camPos.distanceTo(want)>dist*1.5)camPos.copy(want);
 // During a tight turn keep the camera outside the avatar and frame the shoulders.
 if(!v&&camPos.distanceToSquared(tgt)<.36)camPos.copy(tgt).addScaledVector(dir,.6);
 camera.position.copy(camPos);
 if(!v&&dist<1.4)camera.lookAt(tgt.x,tgt.y-(1.4-dist)*.22,tgt.z);
 else camera.lookAt(tgt);
 player.g.visible=!(PL.veh&&PL.veh.type==='car');
 sky.position.copy(camera.position);sun.position.copy(tgt).add(SUN_OFF);sun.target.position.copy(tgt);rainMat.uniforms.uC.value.copy(camera.position);rain.visible=ST.rain&&PL.pos.x<290&&!(typeof inFM==='function'&&inFM());}

