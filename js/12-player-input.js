/* 三重漫遊 — 12-player-input.js
 * 玩家與輸入：玩家、鍵盤／觸控、上下車
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
/* （原本在 14-update.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function v50Clock(){
 const now=new Date();
 if(V50_REAL.auto){
  const hour=Number(v50HourTW.format(now));
  const tod=hour>=18||hour<5?'night':hour>=16?'dusk':hour<7?'dawn':'day';
  if(ST.tod!==tod){ST.tod=tod;applyPreset();}
 }
 v50WeatherHUD.textContent='📍 三重 '+v50TimeTW.format(now)+'｜'+V50_REAL.weather+(V50_REAL.auto?'（即時）':'（手動場景）');
}
// =====================================================================
//  玩家
// =====================================================================
const AV_DEF={body:'M',mhair:'M_short',uniform:null,skin:'#f6d2b4',face:0,eye:'#2a1d14',style:'cap',hair:'#2b2119',cap:'#e63946',shirt:'#ffbe0b',long:false,lower:'long',pants:'#3a5a8c',shoes:'#f2f2f2',bag:'#e63946',h:1};
let AV=Object.assign({},AV_DEF);try{const s=localStorage.getItem('sanchong_av');if(s)Object.assign(AV,JSON.parse(s));}catch(_){}
function avOpts(){return Object.assign({},AV,{umbrella:'#2d3142',scale:AV.h});}
let player=makeChibi(avOpts());let DESIGN=null;
scene.add(player.g);
const PL={pos:new THREE.Vector3(10.5,0.15,120),vy:0,rot:Math.PI,onGround:true,veh:null,run:false};
let camYaw=0,camPitch=0.28,camDist=6.5,camDistCar=10,lookTimer=0;
const camPos=new THREE.Vector3();
const TP=[[10.5,150,Math.PI],[-30,65,-Math.PI/2],[35,-160,Math.PI],[0,-172,Math.PI],[-3,-211,-Math.PI/2],[-18,-336,Math.PI],[LJ(-(JX_HW+2.2),-330)[0],-330,-Math.PI/2],[-72,-300,Math.PI],[26.8,-229,Math.PI/2],[14,-305.2,Math.PI],[0,-216.6,Math.PI],[-39.5,-371,-Math.PI/2],[40,-364,-Math.PI/2],[71,-249,Math.PI],[23,-322,Math.PI],[LJ(-17.4,-326)[0],-326,Math.atan2(JXN.x,JXN.z)],[-25.6,-235,-Math.PI/2],[-314,80,Math.PI],[-314,22,Math.PI],[-314,-220,Math.PI],[10,ZQ+22,Math.PI]];
function teleport(i){if(PL.veh)exitVehicle();const t=TP[i];PL.pos.set(t[0],groundY(t[0],t[1]),t[1]);PL.rot=t[2];camYaw=t[2]+Math.PI;PL.vy=0;}
// V61: 碰撞格子（16m）——碰撞箱變多（五華街）後不再每次掃全部
const CGRID={n:-1,m:new Map(),S:16};

/*V78：斜的建築碰撞（OBB），16m 格子*/const OGRID={n:-1,m:new Map()};


// =====================================================================
//  輸入
// =====================================================================
const keys={};
addEventListener('keydown',e=>{if(AIM&&(e.code==='Space'||e.code==='KeyE')){if(!e.repeat)aimStop();e.preventDefault();return;}if(BATTLE){battleKey(e,true);if(['Space','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();return;}if(DESIGN){if(e.code==='Escape'||e.code==='Enter')closeDesigner();return;}if(e.repeat&&e.code==='KeyE')return;if(e.code==='Equal'||e.code==='NumpadAdd')zoomBy(0.85);if(e.code==='Minus'||e.code==='NumpadSubtract')zoomBy(1.18);if(e.code==='KeyC'&&!e.repeat&&started)openDesigner();if(e.code==='KeyK'&&!e.repeat&&started)openSkills();keys[e.code]=true;if(e.code==='KeyE')toggleVehicle();if(e.code==='KeyH')toggleHelp();if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();});
addEventListener('keyup',e=>{keys[e.code]=false;if(BATTLE)battleKey(e,false);});addEventListener('blur',()=>{for(const k in keys)keys[k]=false;});
const cv=renderer.domElement;let lookId=null,lx=0,ly=0;const PTRS=new Map();let pinchD=0;
function zoomBy(f){if(DESIGN){DESIGN.z=clamp(DESIGN.z*f,0.55,1.7);return;}if(PL.veh)camDistCar=clamp(camDistCar*f,4,30);else camDist=clamp(camDist*f,1.8,22);}
cv.addEventListener('pointerdown',e=>{PTRS.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId);}catch(_){}if(PTRS.size>=2){const[a,b]=[...PTRS.values()];pinchD=Math.hypot(a[0]-b[0],a[1]-b[1]);lookId=null;return;}if(lookId!==null)return;lookId=e.pointerId;lx=e.clientX;ly=e.clientY;});
cv.addEventListener('pointermove',e=>{if(PTRS.has(e.pointerId))PTRS.set(e.pointerId,[e.clientX,e.clientY]);if(PTRS.size>=2){const[a,b]=[...PTRS.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinchD>10&&d>10)zoomBy(pinchD/d);pinchD=d;return;}
 if(e.pointerId!==lookId)return;const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;if(DESIGN){DESIGN.yaw+=dx*0.012;return;}camYaw-=dx*0.006;camPitch=clamp(camPitch+dy*0.004,-0.15,1.25);lookTimer=2;});
const endLook=e=>{PTRS.delete(e.pointerId);if(PTRS.size<2)pinchD=0;if(e.pointerId===lookId)lookId=null;};cv.addEventListener('pointerup',endLook);cv.addEventListener('pointercancel',endLook);
cv.addEventListener('wheel',e=>{e.preventDefault();zoomBy(Math.exp(e.deltaY*(e.ctrlKey?0.01:0.0012)));},{passive:false});
document.addEventListener('gesturestart',e=>e.preventDefault());document.addEventListener('gesturechange',e=>e.preventDefault());
const joy={x:0,y:0,id:null};
if(isTouch){document.getElementById('touch').style.display='block';
 const J=document.getElementById('joy'),K=document.getElementById('knob');
 const upd=e=>{const r=J.getBoundingClientRect();let dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);const R0=r.width/2-10;const l=Math.hypot(dx,dy);if(l>R0){dx*=R0/l;dy*=R0/l;}joy.x=dx/R0;joy.y=-dy/R0;K.style.transform=`translate(${dx}px,${dy}px)`;};
 J.addEventListener('pointerdown',e=>{joy.id=e.pointerId;J.setPointerCapture(e.pointerId);upd(e);e.preventDefault();});
 J.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)upd(e);});
 const end=e=>{if(e.pointerId!==joy.id)return;joy.id=null;joy.x=joy.y=0;K.style.transform='';};J.addEventListener('pointerup',end);J.addEventListener('pointercancel',end);
 const run=document.getElementById('tbRun');run.addEventListener('pointerdown',e=>{e.preventDefault();PL.run=!PL.run;run.classList.toggle('on',PL.run);});
 const jb=document.getElementById('tbJump');jb.addEventListener('pointerdown',e=>{e.preventDefault();keys.TouchJump=true;});jb.addEventListener('pointerup',()=>keys.TouchJump=false);jb.addEventListener('pointercancel',()=>keys.TouchJump=false);
 document.getElementById('tbVeh').addEventListener('pointerdown',e=>{e.preventDefault();toggleVehicle();});}
const helpEl=document.getElementById('help');
function toggleHelp(force){const show=force!==undefined?force:helpEl.style.display!=='flex';helpEl.style.display=show?'flex':'none';}
document.getElementById('helpBtn').addEventListener('click',()=>toggleHelp(true));document.getElementById('helpClose').addEventListener('click',()=>toggleHelp(false));
helpEl.querySelectorAll('[data-tp]').forEach(b=>b.addEventListener('click',()=>{teleport(+b.dataset.tp);toggleHelp(false);}));
document.querySelectorAll('[data-tod]').forEach(b=>b.addEventListener('click',()=>{V50_REAL.auto=false;ST.tod=b.dataset.tod;applyPreset();v50Clock();}));
// ===== 角色設計 =====
const DOPTS=[
 {k:'body',l:'角色',v:['M','F','SUIT'],t:['男生','女生','西裝']},
 {k:'uniform',l:'服裝',v:[null,'summer','pe'],t:['自己的衣服','五華夏季制服','五華運動服'],when:a=>a.body!=='SUIT'},
 {k:'shirt',l:'上衣顏色',when:a=>!a.uniform&&a.body!=='SUIT',v:['#ffbe0b','#ffffff','#e63946','#3a86ff','#7cb026','#e98fb4','#6a4c93','#2d3142','#2a8d80','#f4a261']},
 {k:'pants',l:'褲子顏色',when:a=>!a.uniform&&a.body!=='SUIT',v:['#2d3142','#3a5a8c','#1d3557','#5c4d3c','#6d6875','#d9d5cc','#9b2c3a','#2f2f2f']},
 {k:'skin',l:'膚色',when:a=>a.body!=='SUIT',v:['#f2c9a8','#e8b48f','#d9a07a','#c48862','#a86b48','#7d4e33']},
 {k:'mhair',l:'髮型',when:a=>a.body==='M'||!a.body,v:['M_short','M_crew','M_part'],t:['短髮','平頭','旁分']},
 {k:'hair',l:'髮色',v:['#1d1712','#3a2a1e','#6b4a32','#a0703f','#d9b26a','#8a8a88','#b84a3a']},
 {k:'bag',l:'書包',v:[null,'#e63946','#1d3557','#2a9d8f','#f4a261','#ffbe0b']},
 {k:'h',l:'身高',v:[0.85,0.92,1,1.06],t:['國小','國中','標準','高一點']}];
const dEl=document.getElementById('designer'),dRows=document.getElementById('dRows'),zoomEl=document.getElementById('zoomBox');
function saveAV(){try{localStorage.setItem('sanchong_av',JSON.stringify(AV));}catch(_){}}
function rebuildPlayer(){const old=player;const par=old.g.parent||scene;const np=makeChibi(avOpts());np.g.position.copy(old.g.position);np.g.rotation.order=old.g.rotation.order;np.g.rotation.copy(old.g.rotation);np.g.scale.setScalar(AV.h);if(np.umb)np.umb.visible=false;par.remove(old.g);par.add(np.g);player=np;if(typeof rigOn==='function')rigOn(player,AV);}
// ===== 寫實人物（沿用元鈦樹林廠的 Mixamo 角色：people/worker・worker_f・suit + motions.json）：先套用在主角 =====
const RIG={kits:{},loading:{}};
(function(){
 if(!THREE.GLTFLoader||!window.MeshoptDecoder||!THREE.SkeletonUtils){console.warn('rig libs missing');return;}
 const ARM_RE=/(Shoulder|Arm|ForeArm|Hand)/;
 const MOT=fetch('people/motions.json').then(r=>r.ok?r.json():null).catch(()=>null);
 const MOT2=fetch('people/motions2.json').then(r=>r.ok?r.json():null).catch(()=>null);
 const loadB64=u=>fetch(u).then(r=>{if(!r.ok)throw r.status;return r.text();}).then(t=>new Promise((res,rej)=>{const s=atob(t.trim()),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);
  const L=new THREE.GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);L.parse(b.buffer,'',res,rej);}));
 function addMotions(K,M,LIST){let pre='';K.gl.scene.traverse(o=>{if(o.isBone&&/Hips$/.test(o.name))pre=o.name.slice(0,-4);});K.pre=pre;
  const ihp=K.clips.idle.tracks.find(k=>/Hips\.position/.test(k.name)),hs=ihp?ihp.values[1]/.978:1;
  const dec=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new Int16Array(u.buffer);};
  for(const k of(LIST||['umbwalk','lookback','thinking','shoulder'])){const c=M&&M.clips[k];if(!c){K.clips[k]=K.clips.idle;continue;}
   const n=c.n,times=new Float32Array(n);for(let i=0;i<n;i++)times[i]=Math.min(c.dur,i/M.fps);const rot=dec(c.rot),pos=dec(c.pos),nb=c.bones.length,tr=[];
   c.bones.forEach((bn,bi)=>{if(!K.gl.scene.getObjectByName(pre+bn))return;const v=new Float32Array(n*4);for(let i=0;i<n;i++)for(let j=0;j<4;j++)v[i*4+j]=rot[(i*nb+bi)*4+j]/32767;tr.push(new THREE.QuaternionKeyframeTrack(pre+bn+'.quaternion',times,v));});
   const pv=new Float32Array(n*3);for(let i=0;i<n*3;i++)pv[i]=pos[i]/1000*hs;if(ihp){const x0=ihp.values[0],z0=ihp.values[2];for(let i=0;i<n;i++){pv[i*3]+=x0;pv[i*3+2]+=z0;}}
   tr.push(new THREE.VectorKeyframeTrack(pre+'Hips.position',times,pv));K.clips[k]=new THREE.AnimationClip(k,c.dur,tr);}
  if(LIST)return;K.clips.umbhold=new THREE.AnimationClip('umbhold',-1,[...K.clips.idle.tracks.filter(t=>!ARM_RE.test(t.name)),...K.clips.umbwalk.tracks.filter(t=>ARM_RE.test(t.name))]);
  K.clips.rest=new THREE.AnimationClip('rest',-1,[...K.clips.typing.tracks.filter(k=>!ARM_RE.test(k.name)),...K.clips.idle.tracks.filter(k=>ARM_RE.test(k.name))]);
  K.clips.ride=K.clips.typing;}
 function kit(gl,mask){let base=null;gl.scene.traverse(o=>{if(o.isMesh){const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){for(const k of['map','emissiveMap'])if(m[k]){m[k].encoding=THREE.LinearEncoding;m[k].needsUpdate=true;}m.envMapIntensity=.5;}
   if(!base&&!o.name.startsWith('Hair_'))base=o.material;}});
  const K={gl,base,clips:{},tints:{},mask:null};if(mask){K.mask=new THREE.TextureLoader().load(mask);K.mask.flipY=false;}
  for(const c of gl.animations)K.clips[c.name]=c;return K;}
 RIG.tx={};RIG.tex=function(f){let e=RIG.tx[f];if(!e){const t=new THREE.TextureLoader().load('people/'+f,()=>{e.ok=1;},undefined,()=>{e.ok=1;});t.flipY=false;e=RIG.tx[f]={t,ok:0,p:null};e.p=new Promise(r=>{const iv=setInterval(()=>{if(e.ok){clearInterval(iv);r();}},60);});}return e;};
 const PRE={M:['mask_m.png','su_m.jpg','pe_m.jpg'],F:['mask_f.png','su_f.jpg','pe_f.jpg'],PE:['mask_pe.png','pe_m.jpg'],SUIT:[]};
 RIG.fail={};RIG.get=function(key){if(RIG.kits[key])return Promise.resolve(RIG.kits[key]);if(RIG.loading[key])return RIG.loading[key];if((RIG.fail[key]||0)>=3)return Promise.resolve(null);
  const F={M:['people/worker.b64.txt','people/shirtmask.png'],F:['people/worker_f.b64.txt','people/fshirtmask.png'],SUIT:['people/suit.b64.txt',null],PE:['people/worker_pe.b64.txt','people/shirtmask.png']}[key];
  return RIG.loading[key]=Promise.all([loadB64(F[0]),MOT,MOT2]).then(([gl,M,M2])=>{const K=kit(gl,F[1]);addMotions(K,M);if(M2)addMotions(K,M2,Object.keys(M2.clips));return Promise.all(PRE[key].map(f=>RIG.tex(f).p)).then(()=>{RIG.kits[key]=K;return K;});}).catch(e=>{console.warn('rig load',key,e);RIG.fail[key]=(RIG.fail[key]||0)+1;RIG.loading[key]=null;return null;});};
 RIG.mat=function(K,key,o){const id=JSON.stringify(o);if(K.tints[id])return K.tints[id];const m=K.base.clone();
  if(o.uni){m.map=RIG.tex(o.uni+'_'+(key==='F'?'f':'m')+'.jpg').t;}
  if(key!=='SUIT'){if(!K.mask3){K.mask3=RIG.tex('mask_'+(key==='PE'?'pe':key==='F'?'f':'m')+'.png').t;}
   const sc=new THREE.Color(o.shirt||'#ffffff'),pc=new THREE.Color(o.pants||'#2d3142'),sk=new THREE.Color(o.skin||'#e8b48f');const base=new THREE.Color('#e3a886');const mul=new THREE.Vector3(sk.r/base.r,sk.g/base.g,sk.b/base.b);
   const own=o.uni?0:1;
   m.onBeforeCompile=sh=>{sh.uniforms.mk3={value:K.mask3};sh.uniforms.sCol={value:sc};sh.uniforms.pCol={value:pc};sh.uniforms.skMul={value:mul};sh.uniforms.own={value:own};
    sh.fragmentShader='uniform sampler2D mk3;uniform vec3 sCol,pCol,skMul;uniform float own;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n vec3 mk=texture2D(mk3,vUv).rgb; float L=dot(diffuseColor.rgb,vec3(.3,.59,.11));\n diffuseColor.rgb=mix(diffuseColor.rgb,sCol*clamp(L/0.62,0.,1.25),mk.r*own);\n diffuseColor.rgb=mix(diffuseColor.rgb,pCol*clamp(L/0.22,0.35,1.6),mk.g*own);\n diffuseColor.rgb*=mix(vec3(1.),skMul,mk.b);');};
   m.customProgramCacheKey=()=>'rigmat3';}
  return K.tints[id]=m;};
 RIG.hair=function(K,o,col){const id='h'+o.name+col;if(K.tints[id])return K.tints[id];const m=o.material.clone();const c=new THREE.Color(col);
  m.onBeforeCompile=sh=>{sh.uniforms.hCol={value:c};sh.fragmentShader='uniform vec3 hCol;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n float hl=dot(diffuseColor.rgb,vec3(.3,.59,.11)); diffuseColor.rgb=hCol*(0.4+hl*1.5);');};m.customProgramCacheKey=()=>id;return K.tints[id]=m;};
})();
function rigKeyFor(av){return av.body==='SUIT'?'SUIT':av.body==='F'?'F':(av.uniform==='pe'?'PE':'M');}
/*V72：新雨傘——8 片傘布有圓弧下垂、傘骨沿著傘面、尖頂、J 型木柄；從手往上直直撐*/
const UMB_GEO=(()=>{const R=.56,H=.2,N=64,M=7,pos=[],idx=[];for(let i=0;i<=M;i++){const s=i/M;for(let j=0;j<=N;j++){const t=j/N*Math.PI*2,sc=Math.abs(Math.sin(4*t));const r=R*s*(1-.06*sc*s*s);pos.push(Math.cos(t)*r,H*(1-s*s)-.045*sc*s*s*s,Math.sin(t)*r);}}
 for(let i=0;i<M;i++)for(let j=0;j<N;j++){const a=i*(N+1)+j,b=a+N+1;idx.push(a,b,a+1,b,b+1,a+1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;})();
const UMB_COLS=['#2d3142','#c8323c','#1f5fa8','#e8b83a','#3a7a5a','#e8e4dc','#7a4aa0','#f28482','#1d1d1f','#84a59d'];
function mkUmb(col){const u=new THREE.Group(),blk=new THREE.MeshStandardMaterial({color:'#1a1a1c',roughness:.5}),met=new THREE.MeshStandardMaterial({color:'#a8aeb4',roughness:.3,metalness:.85}),wood=new THREE.MeshStandardMaterial({color:'#6a4426',roughness:.55});
 const L=.86;const st=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,L,8),met);st.position.y=L/2+.08;u.add(st);
 const gr=new THREE.Mesh(new THREE.CylinderGeometry(.017,.015,.13,10),wood);gr.position.y=.03;u.add(gr);
 const hk=new THREE.Mesh(new THREE.TorusGeometry(.035,.014,8,14,Math.PI),wood);hk.rotation.z=Math.PI;hk.position.set(.035,-.035,0);u.add(hk);
 const top=L+.08;const cl=new THREE.MeshStandardMaterial({color:col||pick(UMB_COLS),roughness:.65,side:THREE.DoubleSide});const c=new THREE.Mesh(UMB_GEO,cl);c.position.y=top-.2;c.castShadow=true;u.add(c);
 for(let k=0;k<8;k++){const a=(k+.5)/8*Math.PI*2;const pts=[];for(let i=0;i<=6;i++){const s=i/6;pts.push(new THREE.Vector3(Math.cos(a)*.56*s,top-.2+.2*(1-s*s)-.006,Math.sin(a)*.56*s));}
  const rb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),8,.004,4),blk);u.add(rb);const tip=new THREE.Mesh(new THREE.SphereGeometry(.009,6,4),blk);tip.position.copy(pts[6]);u.add(tip);
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(.003,.003,.3,4),met);sp.position.set(Math.cos(a)*.13,top-.12,Math.sin(a)*.13);sp.lookAt(Math.cos(a)*.27,top-.05,Math.sin(a)*.27);sp.rotateX(Math.PI/2);u.add(sp);}
 const rn=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.05,8),blk);rn.position.y=top-.26;u.add(rn);
 const tp=new THREE.Mesh(new THREE.CylinderGeometry(.006,.012,.09,6),blk);tp.position.y=top+.04;u.add(tp);u.visible=false;return u;}
function rigApply(c,av,K,key){if(player!==c||c.rig)return;c.rig=rigBuild(c,av,K,key);}
function rigBuild(c,av,K,key){
 const m=THREE.SkeletonUtils.clone(K.gl.scene);const style=av.mhair||'M_short';
 const mat=RIG.mat(K,key,{uni:key==='SUIT'||!av.uniform||av.uniform==='bball'?null:(av.uniform==='summer'?'su':'pe'),shirt:av.shirt,pants:av.pants,skin:av.skin});
 m.traverse(o=>{if(!o.isMesh)return;o.castShadow=true;o.frustumCulled=false;
  if(o.name.startsWith('Hair_M_'))o.visible=o.name==='Hair_'+style;
  if(o.name.startsWith('Hair_')&&!/lash/.test(o.name)){if(av.hair&&o.visible)o.material=RIG.hair(K,o,av.hair);}else if(!o.name.startsWith('Hair_'))o.material=mat;});
 c.g.add(m);c.rt.visible=false;const mx=new THREE.AnimationMixer(m);const U=mkUmb((c._o&&c._o.umbrella)||(c===player?'#2d3142':null));c.g.add(U);
 const b=n=>m.getObjectByName(K.pre+n);
 if(av.bag){const sp=b('Spine2')||b('Spine1');if(sp){const bg=new THREE.Group(),bm=new THREE.MeshStandardMaterial({color:av.bag,roughness:.7});
   const bx=new THREE.Mesh(new THREE.BoxGeometry(.3,.36,.13),bm);bx.castShadow=true;bg.add(bx);const fl=new THREE.Mesh(new THREE.BoxGeometry(.31,.14,.03),new THREE.MeshStandardMaterial({color:new THREE.Color(av.bag).multiplyScalar(.75),roughness:.7}));fl.position.set(0,.1,-.075);bg.add(fl);
   for(const x of[-.1,.1]){const st=new THREE.Mesh(new THREE.BoxGeometry(.035,.34,.02),new THREE.MeshStandardMaterial({color:'#2b2b2b'}));st.position.set(x,.02,.19);bg.add(st);}
   bg.position.set(0,.0,-.2);sp.add(bg);}}
 // 先播一格待機，避免出現 T 字姿勢
 const ia=mx.clipAction(K.clips.idle);ia.play();mx.update(0.01);
 return {m,mx,K,acts:{idle:ia},cur:ia,curName:'idle',RH:b('RightHand'),SP:b('Spine1')||b('Spine'),U};}
function rigOn(c,av){const key=rigKeyFor(av);if(RIG.kits[key]){rigApply(c,av,RIG.kits[key],key);return;}RIG.get(key).then(K=>{if(K)rigApply(c,av,K,key);});}
function rigPlay(R,name,fade){if(R.curName===name)return;const a=R.acts[name]||(R.acts[name]=R.mx.clipAction(R.K.clips[name]||R.K.clips.idle));a.reset();a.enabled=true;a.setEffectiveWeight(1);a.play();if(fade)a.fadeIn(fade);
 if(R.cur&&R.cur!==a){if(fade)R.cur.fadeOut(fade);else R.cur.stop();}R.cur=a;R.curName=name;}
const _rv=new THREE.Vector3(),_rd=new THREE.Vector3(),_ry=new THREE.Vector3(0,1,0),_rq=new THREE.Quaternion(),_rx=new THREE.Vector3(1,0,0);
const DLIGHT=new THREE.PointLight('#fff1dc',0,9,1.6);scene.add(DLIGHT);
function rigTick(dt){if(typeof npcRigUpdate==='function'){npcRigUpdate(dt,camera.position);allRigTick(dt);}try{bubbleTick(dt);}catch(e){}if(typeof autoDoorTick==='function')autoDoorTick(dt);if(typeof carRigUpdate==='function')carRigUpdate(dt,camera.position);const c=player,R=c&&c.rig;DLIGHT.intensity=DESIGN?1.6:0;if(DESIGN){DLIGHT.position.set(camera.position.x*0.6+PL.pos.x*0.4,PL.pos.y+2.2,camera.position.z*0.6+PL.pos.z*0.4);}if(!R)return;if(R.m.parent!==c.g){c.rig=null;return;}
 const lie=!!(PL.sit&&PL.sit.lie);R.m.visible=!lie;c.rt.visible=lie;
 const umb=!!(c.umb&&c.umb.visible)&&!PL.sit&&!PL.veh;let want='idle',ts=1;const sp=PL.vel?Math.hypot(PL.vel.x,PL.vel.z):0;
 const C=R.K.clips;if(PL.sit)want=C.sitIdle?'sitIdle':'rest';else if(PL.veh)want=C.drive?'drive':'ride';else if(PL.onGround===false&&C.jumpL&&Math.abs(PL.vy||0)>1.2)want='jumpL';else if(sp>0.35){if(umb){want='umbwalk';ts=Math.min(2.2,Math.max(.7,sp/1.3));}else if(sp>6.2&&C.sprint){want='sprint';ts=Math.max(.8,Math.min(1.5,sp/6.6));}else if(sp>3.6&&C.jog){want='jog';ts=Math.max(.8,Math.min(1.6,sp/3.8));}else{want='walk';ts=Math.min(2.1,Math.max(.7,sp/1.45));}}else want=umb?'umbhold':'idle';
 rigPlay(R,want,.22);R.cur.timeScale=ts;R.mx.update(Math.min(dt,.1));
 
 R.U.visible=umb;if(umb&&R.RH){c.g.updateMatrixWorld(true);R.RH.getWorldPosition(_rv);c.g.worldToLocal(_rv);_rd.set(-_rv.x*.12,1.0,-.06).normalize();R.U.quaternion.setFromUnitVectors(_ry,_rd);R.U.position.copy(_rv).addScaledVector(_rd,-.02);}}

// ===== 路人換寫實人物：鏡頭 40 公尺內最近的 14 個路人用真人模型，遠的維持程式人物 =====

// ===== V69：路人會講話（頭上對話框）：鏡頭附近的人輪流冒出對話，每句約 4 秒 =====
const BUB={pool:[],t:0,N:isTouch?6:8,range:16,
 lines:['今天好熱喔～','欸你吃飯了沒？','等一下要去補習…','老闆，一份帶走！','這家很好吃耶！','機車停哪裡啊？','好想喝珍奶','明天要考試…','媽媽叫我買醬油','這條街好熱鬧','排隊的人好多喔','手機快沒電了','晚上去夜市嗎？','小心車子喔！','好久不見！最近好嗎？','我在減肥啦…','便當要買兩個','下午好像會下雨','要不要去吃滷味？','先去領個錢','公車怎麼還沒來','這邊停車好難','剛剛那家打折耶','我等一下去接小孩','好累喔，想睡覺','今天天氣不錯','走啦，去買飲料！','你看那隻狗好可愛','我快遲到了！','麥當樂買一送一欸'],
 kid:['老師好！','下課了耶！','我要玩溜滑梯','今天午餐吃什麼？','作業寫完了嗎？','我們來玩鬼抓人！','媽媽來接我了','我要買文具'],
 shop:['「%s」今天有特價耶','要不要去「%s」看看？','我剛從「%s」出來','「%s」排好長喔','聽說「%s」很不錯'],
 mk(){const cv=document.createElement('canvas');cv.width=256;cv.height=112;const t=new THREE.CanvasTexture(cv);const m=new THREE.SpriteMaterial({map:t,depthWrite:false,transparent:true});const s=new THREE.Sprite(m);s.scale.set(2.6,1.14,1);s.renderOrder=999;s.visible=false;scene.add(s);return{s,cv,t,who:null,until:0,h:1.9};},
 draw(b,txt){const g=b.cv.getContext('2d');g.clearRect(0,0,256,112);const r=(x,y,w,h,q)=>{g.beginPath();g.moveTo(x+q,y);g.lineTo(x+w-q,y);g.quadraticCurveTo(x+w,y,x+w,y+q);g.lineTo(x+w,y+h-q);g.quadraticCurveTo(x+w,y+h,x+w-q,y+h);g.lineTo(x+q,y+h);g.quadraticCurveTo(x,y+h,x,y+h-q);g.lineTo(x,y+q);g.quadraticCurveTo(x,y,x+q,y);g.closePath();};
  g.fillStyle='rgba(255,255,255,.96)';g.strokeStyle='#2a2a2a';g.lineWidth=4;r(6,6,244,74,20);g.fill();g.stroke();g.beginPath();g.moveTo(112,78);g.lineTo(126,104);g.lineTo(144,78);g.closePath();g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.96)';g.fillRect(110,72,38,9);
  const sz=Math.min(30,Math.floor(228/Math.max(1,txt.length)*1.05));g.font=`800 ${sz}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d1d1f';g.fillText(txt,128,44);b.t.needsUpdate=true;},
 say(c){const p=c.g.getWorldPosition(new THREE.Vector3());let s=null;
  if(c._o&&c._o.cls)return pick(this.kid);
  if(typeof WH2!=='undefined'&&rnd()<0.45){let bd=7;for(const q of WH2.shops){const d=Math.hypot(q.x-p.x,q.z-p.z);if(d<bd&&!/公寓|車道|車庫|號$/.test(q.n)){bd=d;s=q.n;}}}
  return s?pick(this.shop).replace('%s',s.replace(/\s.*$/,'')):pick(this.lines);}};
function bubbleTick(dt){if(!scene||!camera)return;if(!BUB.pool.length)for(let i=0;i<BUB.N;i++)BUB.pool.push(BUB.mk());
 const now=performance.now()/1000;let ref=camera.position;if(player&&player.g&&Math.hypot(player.g.position.x-ref.x,player.g.position.z-ref.z)<30)ref=player.g.position;
 BUB.t-=dt;if(BUB.t<=0){BUB.t=0.9;const L=window.ALLCH||[];const busy=new Set(BUB.pool.filter(b=>b.who).map(b=>b.who));const cand=[];
  for(const c of L){if(c===player||busy.has(c)||!chOnStage(c)||c.g.parent!==scene)continue;const d=Math.hypot(c.g.position.x-ref.x,c.g.position.z-ref.z);if(d<BUB.range)cand.push(c);}
  const free=BUB.pool.find(b=>!b.who);if(free&&cand.length){const c=pick(cand);free.who=c;free.until=now+R(3.2,4.8);const bx=new THREE.Box3().setFromObject(c.g);free.h=Math.min(2.6,Math.max(1.0,bx.max.y-c.g.position.y))+0.55;BUB.draw(free,BUB.say(c));free.s.visible=true;}}
 for(const b of BUB.pool){if(!b.who)continue;const c=b.who;if(now>b.until||!chOnStage(c)||Math.hypot(c.g.position.x-ref.x,c.g.position.z-ref.z)>BUB.range+4){b.who=null;b.s.visible=false;continue;}
  b.s.position.set(c.g.position.x,c.g.position.y+b.h,c.g.position.z);}}
const NPC_RIG={max:18,range:42,t:0};
const NPC_LOOK={shirt:['#ffffff','#2d3142','#e63946','#3a86ff','#7cb026','#e98fb4','#6a4c93','#f4a261','#2a8d80','#d9d5cc','#ffbe0b','#5c4d3c'],pants:['#2d3142','#3a5a8c','#1d3557','#5c4d3c','#6d6875','#d9d5cc','#2f2f2f'],skin:['#f2c9a8','#e8b48f','#d9a07a','#c48862','#a86b48'],hair:['#1d1712','#1d1712','#3a2a1e','#6b4a32','#8a8a88','#a0703f'],mhair:['M_short','M_crew','M_part']};
function npcLook(c){const L=NPC_LOOK,o=(c&&c._o)||{};const un=o.uniform==='pe'||o.uniform==='summer'?o.uniform:null;const fem=o.lower==='skirt'||/long|pony|bun/.test(o.style||'');
 return{body:fem?'F':(!un&&!o.indoor&&rnd()<0.12?'SUIT':'M'),uniform:un,shirt:o.shirt||pick(L.shirt),pants:o.pants||pick(L.pants),skin:pick(L.skin),hair:o.hair||pick(L.hair),mhair:pick(L.mhair),bag:o.bag||(rnd()<0.15?pick(['#e63946','#1d3557','#2a9d8f']):null)};}
function npcKey(look){return look.body==='F'?'F':look.uniform==='pe'?'PE':look.body==='SUIT'?'SUIT':'M';}
const _wp=new THREE.Vector3();
function chOnStage(c){let o=c.g;while(o){if(!o.visible)return false;if(o===scene)return true;o=o.parent;}return false;}
// 每格更新：所有掛真人模型的角色依移動速度／坐姿選動作
function allRigTick(dt){const L=window.ALLCH||[];for(const c of L){const R=c.rig;if(!R||c===player)continue;
 c.g.getWorldPosition(_wp);let sp=0;if(c._lp){sp=Math.hypot(_wp.x-c._lp.x,_wp.z-c._lp.z)/Math.max(dt,1e-3);}else c._lp=new THREE.Vector3();c._lp.copy(_wp);c._sp=(c._sp||0)*0.8+sp*0.2;sp=c._sp;
 const sit=c.rt&&c.rt.position.y<-0.1,umb=!!(c.umb&&c.umb.visible)&&!sit,C=R.K.clips;let want,ts=1;
 if(sit)want=c._ride?(C.drive?'drive':'ride'):(C.sitIdle?'sitIdle':'rest');
 else if(sp>5.5&&C.sprint){want='sprint';ts=Math.max(.8,Math.min(1.4,sp/6.6));}
 else if(sp>2.6&&C.jog&&!umb){want='jog';ts=Math.max(.8,Math.min(1.5,sp/3.8));}
 else if(sp>0.25){want=umb?'umbwalk':'walk';ts=Math.max(.6,Math.min(1.8,sp/1.35));}
 else want=umb?'umbhold':'idle';
 rigPlay(R,want,.3);R.cur.timeScale=ts;R.mx.update(Math.min(dt,.1));R.U.visible=umb;
 if(umb&&R.RH){c.g.updateMatrixWorld(true);R.RH.getWorldPosition(_rv);c.g.worldToLocal(_rv);_rd.set(-_rv.x*.12,1.0,-.06).normalize();R.U.quaternion.setFromUnitVectors(_ry,_rd);R.U.position.copy(_rv).addScaledVector(_rd,-.02);}}}
function npcTick(){}
// 每 0.5 秒：挑鏡頭附近最近的角色換成真人模型
function npcRigUpdate(dt,camP){NPC_RIG.t-=dt;if(NPC_RIG.t>0)return;NPC_RIG.t=0.5;
 if(!RIG.kits.M){if((RIG.fail.M||0)<3)RIG.get('M');return;}if(!RIG.kits.SUIT)RIG.get('SUIT');if(!RIG.kits.F)RIG.get('F');
 const L=window.ALLCH||[];const cand=[];
 for(const c of L){if(c===player)continue;if((c._o&&c._o.cls)||!chOnStage(c)){c._d=1e9;continue;}c.g.getWorldPosition(_wp);const d=Math.hypot(_wp.x-camP.x,_wp.z-camP.z);c._d=isFinite(d)?d:1e9;if(c._d<NPC_RIG.range)cand.push(c);}
 cand.sort((a,b)=>a._d-b._d);const want=new Set(cand.slice(0,NPC_RIG.max));let built=0;
 for(const c of L){if(c===player)continue;if(c.rig&&!want.has(c)){c.g.remove(c.rig.m);c.g.remove(c.rig.U);c.rt.visible=true;c._rigCache=c.rig;c.rig=null;c._lp=null;}}
 for(const c of want){if(c.rig)continue;
  if(c._rigCache){c.rig=c._rigCache;c.g.add(c.rig.m);c.g.add(c.rig.U);c.rt.visible=false;continue;}
  if(built>=1)continue;if(!c._look)c._look=npcLook(c);let key=npcKey(c._look);if(!RIG.kits[key]){RIG.get(key);if(key==='SUIT')key='M';else continue;}
  const r=rigBuild(c,c._look,RIG.kits[key],key);r.mx.update(rnd()*1.2);c.rig=r;built++;}}
rigOn(player,AV);
function buildDesigner(){const st=dRows.scrollTop;dRows.innerHTML='';for(const o of DOPTS){if(o.when&&!o.when(AV))continue;const row=document.createElement('div');row.className='drow';const lab=document.createElement('div');lab.className='dl';lab.textContent=o.l;row.appendChild(lab);const sw=document.createElement('div');sw.className='sw';
 o.v.forEach((v,i)=>{const b=document.createElement('button');b.type='button';if(o.t||v===null){b.className='txt';b.textContent=o.t?o.t[i]:'不背';}else{b.style.background=v;b.setAttribute('aria-label',`${o.l} ${i+1}`);}if(AV[o.k]===v)b.classList.add('on');
  b.addEventListener('click',()=>{AV[o.k]=v;if(o.k==='body')AV.style=v==='F'?'long':'short';saveAV();rebuildPlayer();buildDesigner();});sw.appendChild(b);});row.appendChild(sw);dRows.appendChild(row);}dRows.scrollTop=st;}
const HIDE_IN_DESIGN=['fx','mapWrap','helpBtn','designBtn','loc'];
function openDesigner(){if(DESIGN)return;if(PL.veh)exitVehicle();if(PL.sit)standUp();closeChoices();toggleHelp(false);DESIGN={yaw:0,z:1};buildDesigner();dEl.style.display='flex';zoomEl.style.display='none';
 for(const id of HIDE_IN_DESIGN)document.getElementById(id).style.visibility='hidden';if(isTouch)document.getElementById('touch').style.display='none';}

document.getElementById('designBtn').addEventListener('click',openDesigner);document.getElementById('dDone').addEventListener('click',closeDesigner);
document.getElementById('dRand').addEventListener('click',()=>{for(const o of DOPTS)AV[o.k]=o.v[Math.floor(Math.random()*o.v.length)];AV.style='short';saveAV();rebuildPlayer();buildDesigner();});
document.getElementById('dReset').addEventListener('click',()=>{AV=Object.assign({},AV_DEF);saveAV();rebuildPlayer();buildDesigner();});
{const hold=(el,f)=>{let t=null;const stop=()=>{if(t){clearInterval(t);t=null;}};el.addEventListener('pointerdown',e=>{e.preventDefault();zoomBy(f);stop();t=setInterval(()=>zoomBy(f),80);});el.addEventListener('pointerup',stop);el.addEventListener('pointerleave',stop);el.addEventListener('pointercancel',stop);};
 hold(document.getElementById('zIn'),0.9);hold(document.getElementById('zOut'),1.11);}
function designCam(dt){const h=AV.h;const t=tmpV.set(PL.pos.x,PL.pos.y+0.92*h,PL.pos.z);const fx=Math.sin(PL.rot),fz=Math.cos(PL.rot);const wide=innerWidth>760;const dist=(wide?2.9:3.7)*h*DESIGN.z;
 const dir=tmpV2.set(fx,0.14,fz).normalize();raycaster.set(t,dir);raycaster.far=dist+0.3;const hits=raycaster.intersectObjects(blockers,false);const d=hits.length?Math.max(1.0,hits[0].distance-0.3):dist;
 const want=t.clone().addScaledVector(dir,d);camPos.lerp(want,Math.min(1,dt*6));camera.position.copy(camPos);
 const look=t.clone();if(wide){look.x+=fz*0.8*h*DESIGN.z;look.z-=fx*0.8*h*DESIGN.z;}else look.y-=0.8*h*DESIGN.z;camera.lookAt(look);
 player.g.visible=true;sky.position.copy(camera.position);sun.position.copy(t).add(SUN_OFF);sun.target.position.copy(t);rainMat.uniforms.uC.value.copy(camera.position);}
bRain.addEventListener('click',()=>{V50_REAL.auto=false;ST.rain=!ST.rain;applyPreset();v50Clock();});bBloom.addEventListener('click',()=>{ST.bloom=!ST.bloom;applyPreset();});bFilm.addEventListener('click',()=>{ST.film=!ST.film;applyPreset();});
bSound.addEventListener('click',()=>{ST.sound=!ST.sound;initAudio();if(AC&&AC.state==='suspended')AC.resume();applyPreset();updateAudio(0);});

// =====================================================================
//  上下車
// =====================================================================
function nearestParked(){let best=null,bd=3.2;for(const v of vehicles){if(v.ai)continue;const d=Math.hypot(v.pos.x-PL.pos.x,v.pos.z-PL.pos.z)-v.hw*0.6;if(d<bd){bd=d;best=v;}}return best;}
function toggleVehicle(){if(AIM){aimStop();return;}if(PL.sit){standUp();return;}if(PL.veh){exitVehicle();return;}const it=nearestInteract();if(it){it.fn();return;}const v=nearestParked();if(!v)return;PL.veh=v;v.parked=false;v.moved=true;
 if(player.umb)player.umb.visible=false;
 if(v.type==='car'){player.g.visible=false;}else{scene.remove(player.g);v.g.add(player.g);player.g.position.set(v.seat[0],v.seat[1]-0.12,v.seat[2]);player.g.rotation.set(0,0,0);poseSit(player,true);}
 camYaw=v.h+Math.PI;}


