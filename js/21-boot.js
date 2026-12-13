/* 三重漫遊 — 21-boot.js
 * 遊戲主程式：啟動、版本資訊
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
/* ===== 啟動：執行各區域延後的工作 → 合併靜態網格 → 光源、後製（V89 從 19-district-osm.js 搬來，之後新增的區域模組放在 20 之前即可）===== */
(window.__LATE||[]).forEach(f=>f());liftSchool();mergeStatic(S);buildLightFX();setupComposer();applyPreset();drawMapBg();
// V58: 先把所有貼圖和 shader 送進顯示卡（分批，不卡畫面），走進店裡時就不會因為第一次看到新貼圖而卡一下
{const TX=new Set();scene.traverse(o=>{const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];for(const m of ms)for(const k of['map','emissiveMap','normalMap','roughnessMap','alphaMap','aoMap'])if(m[k]&&m[k].isTexture)TX.add(m[k]);});
 const list=[...TX];let i=0;const step=()=>{const t0=performance.now();while(i<list.length&&performance.now()-t0<8){try{renderer.initTexture(list[i]);}catch(_){}i++;}if(i<list.length)setTimeout(step,16);};setTimeout(step,200);
 setTimeout(()=>{try{renderer.compile(scene,camera);}catch(_){}},600);}
// Real cars only: expand nearby GLB display without burdening tablets.
CARRIG.max=isTouch?16:27;CARRIG.range=isTouch?62:92;
v53VehicleGrounding();v52LoadBikeModels();
PL.pos.y=groundY(PL.pos.x,PL.pos.z);camYaw=PL.rot+Math.PI;camPos.set(PL.pos.x,PL.pos.y+4,PL.pos.z+7);


requestAnimationFrame(loop);
for(const id of['ttStart','ttDesign','ttDay'])document.getElementById(id).disabled=false;document.getElementById('loading').textContent='準備好了';

/* V51: 3D in-engine cinematic opening + original Web Audio score.
 * Audio starts ONLY after a user click (browser autoplay policy).
 * No licensed tracks or external media files.
 */
const GAME_META={version:'V93.1',updated:'2026/12/13',feature:'Blender＋Blosm 真實三重地圖（Sanchong_001.glb）：五華街以西巷弄內 44 棟真實位置建築，自動台灣風格窗戶、鐵窗、冷氣、店面、騎樓；地圖資料 © OpenStreetMap 貢獻者；五華街到三和路分段施工（照 ALLEYS.md／SHOPS.md，第 1～5 段：五華街西側 自強路口～98巷，打開 377巷／五福街／397巷／92巷巷口，店家照門牌排）；背景音樂 5 首（依時間天氣自動換，手機音樂 App 選歌）；照 OpenStreetMap 路網重做五華街到三和路（溪尾街、仁愛街、巷子、公園、三和國中、捷運站、三和路店家）；五華街往北延伸；傳送改成手機 Taxi App'};
window.GAME_META=GAME_META;
document.getElementById('ttBuildVersion').textContent=GAME_META.version;
document.getElementById('ttBuildDate').textContent='更新日期｜'+GAME_META.updated;
const INTRO_SCORE={ctx:null,master:null,timer:null,step:0,nextTime:0,enabled:false};
function v51Pitch(midi){return 440*Math.pow(2,(midi-69)/12);}
function v51Tone(freq,start,duration,level,shape='triangle'){
 const ctx=INTRO_SCORE.ctx;
 if(!ctx||ctx.state==='closed')return;
 const osc=ctx.createOscillator(),env=ctx.createGain();
 osc.type=shape;osc.frequency.setValueAtTime(freq,start);
 env.gain.setValueAtTime(.0001,start);
 env.gain.exponentialRampToValueAtTime(Math.max(.0002,level),start+Math.min(.06,duration*.18));
 env.gain.exponentialRampToValueAtTime(.0001,start+duration);
 osc.connect(env);env.connect(INTRO_SCORE.master);
 osc.start(start);osc.stop(start+duration+.015);
 osc.onended=()=>{osc.disconnect();env.disconnect();};
}
function v51ScoreStep(step,when){
 const beat=60/93,unit=beat/2,bar=Math.floor(step/16)%4,i=step%16;
 const chords=[[53,56,60],[49,53,56],[56,60,63],[51,55,58]];
 const bass=[41,37,44,39],lead=[
  65,0,68,0,72,0,68,65,0,63,0,60,63,0,65,0,
  65,0,68,0,73,0,72,68,0,65,0,61,63,0,65,0,
  68,0,72,0,75,0,72,68,0,65,0,63,65,0,68,0,
  67,0,70,0,75,0,70,67,0,63,0,58,63,0,67,0];
 if(i===0){
  for(const m of chords[bar])v51Tone(v51Pitch(m),when,beat*7.1,.034,'sine');
  v51Tone(v51Pitch(bass[bar]),when,beat*1.45,.11,'sawtooth');
 }
 if(i===8)v51Tone(v51Pitch(bass[bar]),when,beat*1.3,.073,'triangle');
 if(i%2===0){const arp=chords[bar][(i/2)%3]+12;v51Tone(v51Pitch(arp),when,unit*.65,.028,'sine');}
 const m=lead[step%64];if(m)v51Tone(v51Pitch(m),when,unit*.92,.042,'triangle');
 if(i===4||i===12)v51Tone(110,when,.11,.027,'sine');
}
function v51ScheduleMusic(){
 const q=INTRO_SCORE,ctx=q.ctx;if(!q.enabled||!ctx||ctx.state==='closed')return;
 const unit=60/93/2;
 while(q.nextTime<ctx.currentTime+.19){
  v51ScoreStep(q.step++,q.nextTime);q.nextTime+=unit;
 }
}
function v51MusicStart(){
 if(INTRO_SCORE.enabled)return;
 const Ctx=window.AudioContext||window.webkitAudioContext;
 if(!Ctx){document.getElementById('ttMusicToggle').textContent='♫ 裝置不支援音效';return;}
 try{
  const ctx=new Ctx(),master=ctx.createGain();
  master.gain.value=.0001;master.connect(ctx.destination);
  INTRO_SCORE.ctx=ctx;INTRO_SCORE.master=master;INTRO_SCORE.step=0;INTRO_SCORE.nextTime=ctx.currentTime+.055;INTRO_SCORE.enabled=true;
  master.gain.setTargetAtTime(.52,ctx.currentTime,.23);
  ctx.resume().catch(()=>{});
  INTRO_SCORE.timer=setInterval(v51ScheduleMusic,80);
  v51ScheduleMusic();
  document.getElementById('ttMusicToggle').textContent='♫ 音樂：開';
 }catch(err){INTRO_SCORE.enabled=false;document.getElementById('ttMusicToggle').textContent='♫ 音樂無法啟用';}
}
function v51MusicStop(){
 const q=INTRO_SCORE;if(!q.enabled)return;
 q.enabled=false;clearInterval(q.timer);q.timer=null;
 if(q.ctx){
  const closing=q.ctx;
  try{q.master.gain.setTargetAtTime(.0001,closing.currentTime,.12);}catch(_){}
  setTimeout(()=>{closing.close().catch(()=>{});},450);
 }
 q.ctx=null;q.master=null;
 document.getElementById('ttMusicToggle').textContent='♫ 音樂：關';
}
const V51_FILM={active:false,handles:[]};
function v51EndFilm(){
 if(!V51_FILM.active)return;
 V51_FILM.active=false;V51_FILM.handles.forEach(clearTimeout);V51_FILM.handles.length=0;
 const intro=document.getElementById('intro'),cap=document.getElementById('ttFilmCaption');
 intro.classList.remove('filmPlaying');cap.classList.remove('on');cap.textContent='';
 if(window.TTL){TTL.film=false;TTL.t=0;}
}
function v51PlayFilm(){
 if(!window.TTL||!TTL.on)return;
 v51EndFilm();v51MusicStart();
 V51_FILM.active=true;TTL.film=true;TTL.t=0;
 const intro=document.getElementById('intro'),cap=document.getElementById('ttFilmCaption');
 intro.classList.add('filmPlaying');
 const captions=[
  [450,'這裡，是我們的城市'],
  [3200,'仁義街・每個街角都有故事'],
  [6050,'五華國小・每天都有新冒險'],
  [8750,'三重漫遊  V56']];
 for(const [delay,title] of captions){
  V51_FILM.handles.push(setTimeout(()=>{
   if(!V51_FILM.active)return;
   cap.classList.remove('on');
   V51_FILM.handles.push(setTimeout(()=>{if(V51_FILM.active){cap.textContent=title;cap.classList.add('on');}},220));
  },delay));
 }
 V51_FILM.handles.push(setTimeout(v51EndFilm,11800));
}
document.getElementById('ttFilmPlay').addEventListener('click',v51PlayFilm);
document.getElementById('ttSkip').addEventListener('click',v51EndFilm);
document.getElementById('ttMusicToggle').addEventListener('click',()=>{
 if(INTRO_SCORE.enabled)v51MusicStop();else v51MusicStart();
});
document.addEventListener('visibilitychange',()=>{
 const ctx=INTRO_SCORE.ctx;if(!ctx)return;
 if(document.hidden)ctx.suspend().catch(()=>{});
 else if(INTRO_SCORE.enabled)ctx.resume().catch(()=>{});
});

// ===== 主畫面：三重漫遊（V51 開場電影空拍） =====
{const TIPS=['仁義街走到底就是五華國小的仁義門','進安公園裡有七夕走鵲橋，可以去找找','騎機車記得戴安全帽，晚上路燈下比較安全','六藝樓圓形穿堂的樓梯可以走上二樓教室','上課時間在校園亂晃，小心被學務主任抓到','下雨天路面濕滑，騎車慢一點','圓形穿堂的白鹿壁畫是五華國小的招牌'];
 const tp=document.getElementById('ttTip');let ti=0;const nextTip=()=>{tp.textContent=TIPS[ti++%TIPS.length];};nextTip();setInterval(nextTip,5200);
 window.TTL={on:true,t:0};document.body.classList.add('titleOn');v50Clock();v50WeatherFetch();
 const close=(fn)=>{v51EndFilm();v51MusicStop();TTL.on=false;document.body.classList.remove('titleOn');FREECAM=null;document.getElementById('intro').classList.add('gone');setTimeout(()=>document.getElementById('intro').style.display='none',600);started=true;if(fn)fn();else cv.focus();};
 document.getElementById('ttStart').onclick=()=>close();
 document.getElementById('ttDesign').onclick=()=>close(()=>openDesigner());
 document.getElementById('ttHelp').onclick=()=>{const h=document.getElementById('ttHelpBox');h.style.display=h.style.display==='block'?'none':'block';};
 document.getElementById('ttDay').onclick=()=>{V50_REAL.auto=false;ST.tod='day';ST.rain=false;applyPreset();document.querySelectorAll('[data-tod]').forEach(b=>b.classList.toggle('on',b.dataset.tod==='day'));close();};}
function titleCam(dt){
 if(!window.TTL||!TTL.on)return;
 TTL.t+=dt;
 if(TTL.film){
  // Continuous 3D city-to-school tracking shots; no prerendered video.
  const frames=[
   {p:[16,12,171],l:[0,4,108]},
   {p:[-28,18,66],l:[0,5,7]},
   {p:[18,23,-100],l:[0,6,-177]},
   {p:[74,41,-220],l:[3,8,-274]},
   {p:[112,66,-265],l:[0,6,-254]}];
  const total=11.8,segment=total/(frames.length-1),index=Math.min(frames.length-2,Math.floor(TTL.t/segment));
  let f=Math.max(0,Math.min(1,(TTL.t-index*segment)/segment));f=f*f*(3-2*f);
  const a=frames[index],b=frames[index+1];
  const mix=(v,w)=>v+(w-v)*f;
  FREECAM=[[mix(a.p[0],b.p[0]),mix(a.p[1],b.p[1]),mix(a.p[2],b.p[2])],
           [mix(a.l[0],b.l[0]),mix(a.l[1],b.l[1]),mix(a.l[2],b.l[2])]];
 }else{
  const a=TTL.t*.045,cx=0,cz=-230,r=150;
  FREECAM=[[cx+Math.cos(a)*r,62+Math.sin(TTL.t*.1)*6,cz+Math.sin(a)*r],[cx,4,cz]];
 }
}

window.__v50={physics:V50_PHYS,weather:V50_REAL,refreshWeather:v50WeatherFetch};
window.__v52={assets:V52_ASSETS,sources:V52_ASSET_SOURCES,setup:v52SetupVehicle};
window.__v53={cars:V53_CAR_CLEAN,decorScooters:V53_DECOR_SCOOTERS,decorBikes:V53_DECOR_BIKES,ground:v53VehicleGrounding};
window.__v54={debug:V54_DEBUG,align:v54SnapVehicleToGround,terrain:v54TerrainUnderWheels};
window.__dbg={aim:()=>({startAim,aimStop,get AIM(){return AIM;},DIR,WALLET,SCHED}),battle:()=>({startBattle,get B(){return BATTLE;},PROF,leaveBattle,openSkills}),v6:()=>({HOOPS,BIRDS,BB,peKids,DOGS,IDLE_DOGS,setCarry,get CARRY(){return CARRY;}}),design:()=>({openDesigner,closeDesigner,AV,DOGS,IDLE_DOGS,OSTAFF,SWINGS,zoomBy,get player(){return player;}}),life:()=>({SCHED,WALLET,INTERACT,allKids,classrooms,toggleVehicle,nearestInteract}),top:(x0,z0,x1,z1,W,H)=>{const oc=new THREE.OrthographicCamera(x0,x1,-z0,-z1,1,900);oc.position.set(0,600,0);oc.up.set(0,0,-1);oc.lookAt(0,0,0);oc.position.set(0,600,0);const f=scene.fog;scene.fog=null;sky.visible=false;rain.visible=false;const sc=sun.shadow.camera;const old=[sc.left,sc.right,sc.top,sc.bottom];sc.left=-260;sc.right=260;sc.top=320;sc.bottom=-320;sc.updateProjectionMatrix();sun.position.set(-70+(x0+x1)/2,300,60+(z0+z1)/2);sun.target.position.set((x0+x1)/2,0,(z0+z1)/2);for(const p of peds)p.c.g.visible=true;for(const m of MERGED)m.visible=true;renderer.setPixelRatio(1);renderer.setSize(W,H);renderer.render(scene,oc);const url=renderer.domElement.toDataURL('image/png');scene.fog=f;sky.visible=true;return url;},free:(a,b)=>{FREECAM=a?[a,b]:null;},teleport,PL,ST,applyPreset,info:()=>renderer.info.render,setCam:(y,p,d)=>{camYaw=y;camPitch=p;camDist=d;},start:()=>{document.getElementById('intro').style.display='none';started=true;if(window.TTL)TTL.on=false;},vehicles,ALLEYS,composer:()=>!!composer,counts:()=>({colliders:colliders.length,lights:LIGHTS.length,blockers:blockers.length,meshes:S.children.length})};
