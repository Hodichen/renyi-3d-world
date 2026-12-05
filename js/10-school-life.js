/* 三重漫遊 — 10-school-life.js
 * 遊戲內容：互動系統、校園作息、操場、比賽
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
/* （原本在 15-main-loop.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function liftStatic(x,z){return inFoot(x,z)?LIFT:0;}
/* （原本在 14-update.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function angLerp(a,b,t){let d=b-a;while(d>Math.PI)d-=Math.PI*2;while(d<-Math.PI)d+=Math.PI*2;return a+d*t;}
/* （原本在 12-player-input.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function exitVehicle(){const v=PL.veh;if(!v)return;PL.veh=null;v.parked=true;v.speed=0;
 if(player.g.parent!==scene){v.g.remove(player.g);scene.add(player.g);}player.g.visible=true;player.arms[0].rotation.x=player.arms[1].rotation.x=0;player.legs[0].rotation.x=player.legs[1].rotation.x=0;
 const rx=-Math.cos(v.h),rz=Math.sin(v.h);PL.pos.set(v.pos.x+rx*(v.hw+0.7),0,v.pos.z+rz*(v.hw+0.7));resolveCircle(PL.pos,0.35);PL.pos.y=groundY(PL.pos.x,PL.pos.z);PL.rot=v.h;}
/* （原本在 12-player-input.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function closeDesigner(){if(!DESIGN)return;DESIGN=null;dEl.style.display='none';zoomEl.style.display='flex';for(const id of HIDE_IN_DESIGN)document.getElementById(id).style.visibility='';if(isTouch)document.getElementById('touch').style.display='block';camYaw=PL.rot+Math.PI;toast('造型已儲存，下次打開也會記得');}
/* （原本在 12-player-input.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function resolveCircle(p,r){let hit=false;const up=p.y>4.2&&p.x>-12.6&&p.x<12.6&&p.z>-323&&p.z<-306.9;for(const c of cgNear(p.x,p.z)){if((c[4]===2)!==up)continue;if(c[5]!==undefined&&p.y>c[5])continue;if(p.x+r<c[0]||p.x-r>c[2]||p.z+r<c[1]||p.z-r>c[3])continue;const cx=clamp(p.x,c[0],c[2]),cz=clamp(p.z,c[1],c[3]);const dx=p.x-cx,dz=p.z-cz;const d2=dx*dx+dz*dz;if(d2>=r*r)continue;
 if(d2<1e-9){const l=p.x-c[0],rr=c[2]-p.x,t=p.z-c[1],b=c[3]-p.z;const m=Math.min(l,rr,t,b);if(m===l)p.x=c[0]-r;else if(m===rr)p.x=c[2]+r;else if(m===t)p.z=c[1]-r;else p.z=c[3]+r;}
 else{const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r;}hit=true;}
 if(window.OBBC.length&&p.y<30){for(const o of obbNear(p.x,p.z)){const dx=p.x-o[0],dz=p.z-o[1];const a=dx*o[2]+dz*o[3],b=dx*o[3]-dz*o[2];if(Math.abs(a)>o[4]+r||Math.abs(b)>o[5]+r)continue;const ca=clamp(a,-o[4],o[4]),cb=clamp(b,-o[5],o[5]);const ea=a-ca,eb=b-cb;const d2=ea*ea+eb*eb;if(d2>=r*r)continue;let na,nb;
  if(d2<1e-9){const m=[o[4]-a,a+o[4],o[5]-b,b+o[5]];const mi=m.indexOf(Math.min(...m));na=a;nb=b;if(mi===0)na=o[4]+r;else if(mi===1)na=-o[4]-r;else if(mi===2)nb=o[5]+r;else nb=-o[5]-r;}else{const d=Math.sqrt(d2);na=ca+ea/d*r;nb=cb+eb/d*r;}
  p.x=o[0]+na*o[2]+nb*o[3];p.z=o[1]+na*o[3]-nb*o[2];hit=true;}}
 if(p.x<XMAX+60){p.x=clamp(p.x,XWEST+2,XMAX-1);p.z=clamp(p.z,ZMIN+2,ZMAX2-3);}return hit;}
/* （原本在 12-player-input.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function obbNear(x,z){const L=window.OBBC;if(OGRID.n!==L.length){OGRID.m.clear();for(const o of L){const R=Math.hypot(o[4],o[5]);for(let i=Math.floor((o[0]-R)/16);i<=Math.floor((o[0]+R)/16);i++)for(let j=Math.floor((o[1]-R)/16);j<=Math.floor((o[1]+R)/16);j++){const k=i*4096+j;let a=OGRID.m.get(k);if(!a)OGRID.m.set(k,a=[]);a.push(o);}}OGRID.n=L.length;}return OGRID.m.get(Math.floor(x/16)*4096+Math.floor(z/16))||[];}
/* （原本在 12-player-input.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function cgNear(x,z){if(CGRID.n!==colliders.length){CGRID.m.clear();for(const c of colliders)cgCells(c,k=>{let a=CGRID.m.get(k);if(!a)CGRID.m.set(k,a=[]);a.push(c);});CGRID.n=colliders.length;}const S=CGRID.S,i=Math.floor(x/S),j=Math.floor(z/S);const out=new Set();for(let di=-1;di<=1;di++)for(let dj=-1;dj<=1;dj++){const a=CGRID.m.get((i+di)*4096+(j+dj));if(a)for(const c of a)out.add(c);}return out;}
/* （原本在 12-player-input.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function cgCells(c,f){const S=CGRID.S;for(let i=Math.floor(c[0]/S);i<=Math.floor(c[2]/S);i++)for(let j=Math.floor(c[1]/S);j<=Math.floor(c[3]/S);j++)f(i*4096+j);}
// =====================================================================
//  互動系統（之後規劃學校內的互動時，在這裡加項目）
// =====================================================================
const INTERACT=[];function addInteract(x,z,r,label,fn){INTERACT.push({x,z,r,label,fn});}
function nearestInteract(){if(PL.veh)return null;let best=null,bd=1e9;for(const it of INTERACT){const d=Math.hypot(it.x-PL.pos.x,it.z-PL.pos.z);if(d<it.r&&d<bd){bd=d;best=it;}}return best;}
const toastEl=document.getElementById('toast');let toastT=0;function toast(msg,sec=3.2){toastEl.textContent=msg;toastEl.style.display='block';toastT=sec;}
const noteEl=document.getElementById('note');function showNote(title,lines){noteEl.querySelector('h1').textContent=title;noteEl.querySelector('.lines').innerHTML=lines.map(l=>`<p>${l}</p>`).join('');noteEl.style.display='flex';}
document.getElementById('noteClose').addEventListener('click',()=>noteEl.style.display='none');
addInteract(-14.2,-205,2.4,'看希望之牆',()=>showNote('希望之牆',['全校小朋友一人摺一隻紙鶴','一隻一隻貼起來，拼成一隻大鯨魚','象徵大家一起游向夢想']));
addInteract(-13.9,-202,1.4,'看小火車展示櫃',()=>toast('樂高小火車的車廂裡，放著小朋友的作品和獎狀'));
addInteract(0,-207,2.4,'看日出馬賽克牆',()=>showNote('穿堂的舞台',['日出的馬賽克牆是全校小朋友一片一片貼的','上面的電子看板會打出歡迎的字','耶誕點燈、合唱、直笛表演都在這裡']));
if(0)addInteract(0,0,0,'',()=>{const cr=classrooms[s<0?0:classrooms.length-1];const x=(cr.x1+cr.x2)/2;PL.pos.set(x,groundY(x,cr.zc),cr.zc);toast('進到二樓的'+(s<0?'二年一班':'二年二班')+'教室');});
addInteract(0,-330,2.2,'看圓形穿堂',()=>showNote('圓形穿堂',['六藝樓一樓的開放圓廳，粉紅磁磚圓柱','從操場那邊走樓梯上來','往裡面直走穿過走道就是北中庭','牆上有五華榮譽榜，上面是圓頂']));
addInteract(14.2,-205,2.4,'看馬賽克牆',()=>toast('馬賽克牆上兩個穿制服的小朋友，舉著「五華國小 歡迎你」'));
for(const cr of classrooms)addInteract(cr.x1+1.4,CZ-0.9,1.7,`看 ${cr.r.name} 上課`,()=>toast(`${cr.r.name}正在上${cr.r.subj}課，黑板寫著「${cr.r.board[1]}」`));
boxR(-28.2,-27.4,CZ-0.55,CZ,0.15,1.05,M('#c8ccd0'),{col:1});boxR(-28.2,-27.4,CZ-0.5,CZ-0.1,1.2,0.35,M('#8fa4b4'),{});
addInteract(-27.8,CZ-1,1.6,'喝水',()=>toast('在飲水機喝了一口水，好冰！'));
addInteract(-46.1,-371,1.5,'在講台上說話',()=>choose('司令台',[{label:'「各位同學早安！」',fn:()=>say('（麥克風）各位同學早安！今天天氣很好，大家要認真學習喔。',4)},{label:'「升旗典禮開始」',fn:()=>say('（麥克風）升旗典禮開始，全體肅立。',4)},{label:'「下課記得多喝水」',fn:()=>say('（麥克風）下課記得多喝水，不要在走廊奔跑！',4)}]));
addInteract(-94,-292,4.5,'站上新北高中司令台',()=>toast('新北高中的操場好大，可以跑直線衝刺'));
// 體育館投籃
const BALL=new THREE.Mesh(new THREE.SphereGeometry(0.12,14,10),M('#e8732f'));BALL.position.set(-72,0.29,-314);BALL.castShadow=true;scene.add(BALL);
let SHOT=null;
addInteract(-72,-314,30,'投籃',()=>{if(SHOT||AIM)return;const hoopZ=PL.pos.z<-314?GYM.z1+1.95:GYM.z2-1.95;startAim({x:-72,y:3.1,z:hoopZ},'gym');});
const SHOOT_IT=INTERACT[INTERACT.length-1];
function insideGym(){return PL.pos.x>GYM.x1&&PL.pos.x<GYM.x2&&PL.pos.z>GYM.z1&&PL.pos.z<GYM.z2;}
function updateInteract(dt){if(toastT>0){toastT-=dt;if(toastT<=0)toastEl.style.display='none';}
 if(SHOT){SHOT.t+=dt;const k=Math.min(1,SHOT.t/SHOT.T);BALL.position.lerpVectors(SHOT.from,SHOT.to,k);BALL.position.y+=Math.sin(k*Math.PI)*2.2;
  if(k>=1){toast(SHOT.make?'唰！進球了！':'可惜，沒進');const fall=SHOT.to.clone();SHOT=null;BALL.userData.fall={p:fall,vy:0};}}
 else if(BALL.userData.fall){const f=BALL.userData.fall;f.vy-=20*dt;f.p.y+=f.vy*dt;if(f.p.y<0.29){f.p.y=0.29;f.vy=-f.vy*0.55;if(Math.abs(f.vy)<1){BALL.userData.fall=null;}}BALL.position.copy(f.p);}
 // 投籃範圍只限體育館內
 SHOOT_IT.r=insideGym()?30:0;}
// 新北高中學生
const NB_UNI={shirt:'#f4f4f0',pants:'#1d2a44'};
for(const seg of[[-124,-302.5,-90,-302.5],[-95,-338,-95,-404],[-57,-226,-57,-405],[-130,-326,-110,-326],[-80,-375,-62,-375]])for(let i=0;i<3;i++){const p=addPed(seg,Object.assign({bag:pick(['#1d3557','#2d3142','#7b2d26']),umbrella:null},NB_UNI));p.c.g.scale.setScalar(0.95);}
const nbRunners=[];for(let i=0;i<6;i++){const k=makeChibi(Object.assign({hair:pick(HAIRS.slice(0,5)),style:pick(['short','long'])},NB_UNI,{shirt:pick(['#f4f4f0','#c9483a'])}));k.ang=i/6*Math.PI*2;k.sp=R(0.18,0.22);k.g.position.y=0.17;scene.add(k.g);nbRunners.push(k);}
const nbBaller=[];for(const[x,z]of[[-143.5,-249],[-141,-245],[-132.5,-269],[-134,-262]]){const c=idle(x,z,R(0,6),Object.assign({hair:pick(HAIRS.slice(0,5))},NB_UNI));nbBaller.push(c);}
function updateXinbei(dt,time,camP){const near=Math.hypot(camP.x-NB_TRACK.x,camP.z-NB_TRACK.z)<150&&ST.tod!=='night';
 for(const k of nbRunners){k.g.visible=near;if(!near)continue;k.ang+=k.sp*dt*0.6;const rx=NB_TRACK.rx-3.5,rz=NB_TRACK.rz-3.5;k.g.position.x=NB_TRACK.x+Math.cos(k.ang)*rx;k.g.position.z=NB_TRACK.z+Math.sin(k.ang)*rz;k.g.rotation.y=Math.atan2(-Math.sin(k.ang)*rx,Math.cos(k.ang)*rz);animWalk(k,5,dt);}
 for(const c of nbBaller){c.g.position.y=0.17+Math.abs(Math.sin(time*5+c.phase))*0.12;c.arms[1].rotation.x=-0.6+Math.sin(time*5+c.phase)*0.4;}}
// =====================================================================
//  校園作息：上課／下課鐘聲、起立敬禮、下課活動、上課問答、福利社、圖書室、健康中心、菜園
// =====================================================================
const CLASS_LEN=180,BREAK_LEN=100;
const SCHED={phase:'class',t:140,n:2,ready:true,rit:null};
const WALLET={money:300,cards:0,books:[]};
const schedEl=document.getElementById('sched'),subEl=document.getElementById('sub'),choiceEl=document.getElementById('choices');
let subT=0;function say(msg,sec=3.6){subEl.textContent=msg;subEl.style.display='block';subT=sec;}
function closeChoices(){choiceEl.style.display='none';}
function choose(title,opts){choiceEl.innerHTML=`<div class="ct">${title}</div>`+opts.map((o,i)=>`<button data-i="${i}">${o.label}</button>`).join('')+`<button data-i="-1" class="x">離開</button>`;choiceEl.style.display='flex';
 choiceEl.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const i=+b.dataset.i;if(i<0){closeChoices();return;}const o=opts[i];if(!o.keep)closeChoices();o.fn&&o.fn();}));}
function ringBell(){if(!AC||!ST.sound)return;const t0=AC.currentTime+0.05;[329.6,261.6,293.7,196.0,196.0,293.7,329.6,261.6].forEach((f,i)=>{const t=t0+i*0.62+(i>=4?0.5:0);
 for(const[h,a]of[[1,0.5],[2.76,0.16],[5.4,0.07]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(a*0.35,t+0.01);g.gain.exponentialRampToValueAtTime(0.001,t+2.2);o.connect(g);g.connect(AG.master);o.start(t);o.stop(t+2.3);}});}
const allKids=[];for(const cr of classrooms)for(const k of cr.kids){k.cr=cr;allKids.push(k);}
function kidSit(k){poseSit(k,false);k.arms[0].rotation.x=k.arms[1].rotation.x=-0.9;k.g.position.set(k.seat[0],0.2,k.seat[1]);k.g.rotation.set(0,-Math.PI/2,0);k.state='seat';}
function kidStand(k){k.legs[0].rotation.x=k.legs[1].rotation.x=0;k.arms[0].rotation.x=k.arms[1].rotation.x=0;k.g.position.y=0.16;k.g.rotation.x=0;}
function exitPath(k){const cr=k.cr,[sx,sz]=k.seat;return[[sx,sz-1.2],[cr.x1+2.75,sz-1.2],[cr.x1+2.75,CZ+0.6],[cr.x1+1.4,CZ+0.6],[cr.x1+1.4,CZ-1.3]];}
function rndCY(){for(let i=0;i<30;i++){const front=rnd()<0.45;const x=front?R(-25,15):R(-25.5,15.5),z=front?R(-221,-216.6):R(-253.8,-222.2);if(!front){if(x<-4.5&&x>-23.6&&z>-248.4&&z<-229.8)continue;if(Math.hypot(x+8.5,z+245.5)<2.4)continue;if(Math.hypot(x-8.6,z+238.4)<2.6&&Math.hypot(x-8.6,z+238.4)>1.7)continue;if(CY_TREES.some(([tx,tz])=>Math.hypot(x-tx,z-tz)<1.2))continue;if(Math.hypot(x-12.2,z+235.2)<1)continue;}if(Math.hypot(x-ROPE.x,z-ROPE.z)<3.2)continue;return[x,z];}return[0,-219];}
const EW_C=26.7;
const QUEUE=[[30.3,-229.8],[30.3,-228.8],[29.6,-227.8],[27.2,-230.6],[27.2,-231.6],[27.2,-232.6],[27.2,-233.6]];
const LIB_SEATS=[[30.5,-241.7,Math.PI/2],[32.7,-240.3,-Math.PI/2],[32.7,-241.7,-Math.PI/2],[30.5,-246.7,Math.PI/2],[32.7,-245.3,-Math.PI/2]];
const ROPE={x:-12,z:-218.4};
const rope=new THREE.Group();{const pts=[];for(let i=0;i<=24;i++){const x=-2.4+i*0.2;pts.push(new THREE.Vector3(x,-Math.sin(Math.PI*i/24)*1.0,0));}rope.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xe74c3c})));}
rope.position.set(ROPE.x,1.05,ROPE.z);rope.visible=false;schoolGroup.add(rope);
function startBreak(){let q=0,l=0,r=0;const kids=allKids.slice().sort(()=>rnd()-0.5);
 for(const k of kids){kidStand(k);let act,dest;const roll=rnd();
  if(r<3){act='rope';k.role=r;dest=[ROPE.x+[-2.5,2.5,0][r],ROPE.z];r++;}
  else if(q<QUEUE.length&&roll<0.13){act='queue';dest=QUEUE[q++];}
  else if(l<LIB_SEATS.length&&roll<0.2){act='read';dest=LIB_SEATS[l++];}
  else if(roll<0.36){act='stay';dest=[k.seat[0]+R(-0.4,0.4),k.seat[1]-1.2];}
  else if(roll<0.52){act='chat';dest=[R(k.cr.x1-1,k.cr.x2+1),R(-212.4,-210.2)];}
  else if(roll<0.7){act='tag';dest=rndCY();}else{act='wander';dest=rndCY();}
  let path=act==='stay'?[[k.seat[0],k.seat[1]-1.2]]:exitPath(k);
  if(act==='queue'||act==='read'){path.push([EW_C,-212.4]);path.push(act==='queue'?[EW_C,-231.5]:[EW_C,-239.4]);path.push(act==='queue'?[29.4,-231.5]:[29.6,-239.4]);}
  if(act==='rope'||act==='tag'||act==='wander'){const px=R(-1.2,1.0);path.push([px,-214.4],[px,-219]);}
  path.push([dest[0],dest[1]]);k.act=act;k.dest=dest;k.out=path;k.wp=path.map(p=>p.slice());k.state='move';k.delay=R(0,2.5);k.sp=act==='tag'?R(2.6,3.4):R(1.2,1.9);k.pt=null;k.pause=0;}}
function startClass(){SCHED.rit=null;for(const k of allKids){if(k.state==='seat')continue;if(!k.out){kidSit(k);continue;}kidStand(k);const back=k.out.slice(0,-1).reverse();k.wp=[...back,[k.seat[0],k.seat[1]-1.2],[k.seat[0],k.seat[1]]];k.state='return';k.delay=R(0,1.5);}rope.visible=false;}
function arrive(k){if(k.state==='return'){kidSit(k);return;}k.state='play';
 if(k.act==='read'){poseSit(k,false);k.arms[0].rotation.x=k.arms[1].rotation.x=-1.0;k.g.position.y=0.2;k.g.rotation.y=k.dest[2];}
 else if(k.act==='queue')k.g.rotation.y=Math.PI/2;else if(k.act==='rope')k.g.rotation.y=k.role===0?Math.PI/2:k.role===1?-Math.PI/2:0;}
function updateKids(dt,time){let ropeReady=0;
 for(const k of allKids){if(k.state==='seat'||k.state==='ritual')continue;if(k.delay>0){k.delay-=dt;continue;}
  if(k.state==='move'||k.state==='return'){const tgt=k.wp[0];if(!tgt){arrive(k);continue;}const dx=tgt[0]-k.g.position.x,dz=tgt[1]-k.g.position.z,d=Math.hypot(dx,dz);const sp=k.state==='return'?Math.max(k.sp,2.3):k.sp;
   if(d<0.12){k.wp.shift();continue;}const st=Math.min(d,sp*dt);k.g.position.x+=dx/d*st;k.g.position.z+=dz/d*st;k.g.rotation.y=Math.atan2(dx,dz);animWalk(k,sp,dt);continue;}
  // 遊玩中
  if(k.act==='wander'||k.act==='tag'){if(k.pause>0){k.pause-=dt;k.legs[0].rotation.x*=.85;k.legs[1].rotation.x*=.85;continue;}if(!k.pt)k.pt=rndCY();const dx=k.pt[0]-k.g.position.x,dz=k.pt[1]-k.g.position.z,d=Math.hypot(dx,dz);
   if(d<0.3){k.pt=null;k.pause=k.act==='tag'?R(0,0.4):R(1,4);continue;}const st=Math.min(d,k.sp*dt);k.g.position.x+=dx/d*st;k.g.position.z+=dz/d*st;k.g.rotation.y=Math.atan2(dx,dz);animWalk(k,k.sp,dt);}
  else if(k.act==='rope'){ropeReady++;if(k.role<2){k.arms[1].rotation.x=-1.2+Math.sin(time*6)*0.9;k.arms[1].rotation.z=Math.cos(time*6)*0.4;}else{const ph=Math.sin(time*6-0.6);k.g.position.y=0.16+Math.max(0,ph)*0.32;k.legs[0].rotation.x=k.legs[1].rotation.x=-Math.max(0,ph)*0.5;}}
  else if(k.act!=='read'){k.head.rotation.y=Math.sin(time*0.8+k.phase*3)*0.5;k.arms[0].rotation.x=Math.sin(time*2+k.phase)*0.25;}}
 rope.visible=ropeReady>=3;if(rope.visible)rope.rotation.x=time*6;}
// 起立、敬禮
function ritual(dt){const R0=SCHED.rit;if(!R0)return;R0.t+=dt;const inRoom=inClassArea();
 const stage=(s,fn)=>{if(R0.t>=s&&!R0.done[s]){R0.done[s]=1;fn();}};
 stage(0,()=>{for(const k of allKids){k.state='ritual';kidStand(k);k.g.position.set(k.seat[0],0.16,k.seat[1]);k.g.rotation.set(0,-Math.PI/2,0);}if(inRoom)say('班長：起立！',1.3);});
 stage(1.3,()=>{if(inRoom)say('班長：敬禮！',1.2);});stage(1.4,()=>{for(const k of allKids)k.g.rotation.x=0.45;});
 stage(2.5,()=>{for(const k of allKids)k.g.rotation.x=0;if(inRoom)say(R0.kind==='start'?'全班：老師好～':'全班：謝謝老師～',1.6);});
 stage(4.0,()=>{if(R0.kind==='start'){if(inRoom)say('老師：同學好，請坐。',2);for(const k of allKids)kidSit(k);SCHED.ready=true;}else startBreak();SCHED.rit=null;});}
for(const k of allKids)k.g.rotation.order='YXZ';
function inClassArea(){return(PL.pos.x>-29&&PL.pos.x<25&&PL.pos.z>BZ1-1&&PL.pos.z<BZ2)||!!PL.sit;}
function updateSched(dt){SCHED.t-=dt;if(SCHED.t<=0){if(SCHED.phase==='class'){SCHED.phase='break';SCHED.t=BREAK_LEN;ringBell();toast('噹～噹～噹～噹～ 下課了！');SCHED.ready=false;SCHED.rit={t:0,kind:'end',done:{}};if(PL.sit&&PL.sit.type==='class'){LESSON=null;closeChoices();}}
  else{SCHED.phase='class';SCHED.t=CLASS_LEN;SCHED.n=SCHED.n>=7?1:SCHED.n+1;ringBell();toast('上課鐘響了，快回教室！');startClass();SCHED.wait=0;}}
 if(SCHED.phase==='class'&&!SCHED.ready&&!SCHED.rit){SCHED.wait=(SCHED.wait||0)+dt;if(allKids.every(k=>k.state==='seat')||SCHED.wait>25){for(const k of allKids)if(k.state!=='seat')kidSit(k);SCHED.rit={t:0,kind:'start',done:{}};}}
 ritual(dt);}
// 上課問答
const LESSONS={
 '數學':[{s:'老師：今天繼續上乘法。先複習，3 乘以 4 等於 12。'},{s:'老師：那 6 乘以 7 等於多少？會的舉手。',q:['42','36','48'],a:0},{s:'老師：很好！再來，8 乘以 9 是多少？',q:['64','72','81'],a:1},{s:'老師：回家把課本第 52 頁的習題寫完，明天交。'}],
 '國語':[{s:'老師：我們來讀第八課〈秋天的樹葉〉，大家把課本翻開。'},{s:'老師：「飄」這個字，是什麼部首？',q:['示部','木部','風部'],a:2},{s:'老師：「楓葉」的「楓」，左邊是什麼？',q:['木','火','風'],a:0},{s:'老師：今天的生字回家每個寫一行。'}],
 '自然':[{s:'老師：今天上植物的構造，植物有根、莖、葉。'},{s:'老師：植物用哪個部位吸收水分？',q:['葉','根','花'],a:1},{s:'老師：葉子行光合作用，需要什麼？',q:['陽光、水和二氧化碳','只要土壤','只要月光'],a:0},{s:'老師：下禮拜我們去菜園觀察空心菜。'}],
 '英語':[{s:'Teacher: Good morning, class! 我們先複習 Unit 4 的單字。'},{s:'Teacher: Apple 是什麼意思？',q:['香蕉','蘋果','橘子'],a:1},{s:'Teacher: How are you? 要怎麼回答？',q:['I\'m ten.','Thank you.','I\'m fine, thank you.'],a:2},{s:'Teacher: Very good! 回家聽 CD 跟著念三遍。'}]};
const AMBIENT={'數學':['老師：大家看黑板，乘法就是把一樣的數加起來。','老師：12 號，你來黑板寫寫看。','老師：答錯沒關係，我們一起再算一次。'],'國語':['老師：大家跟老師念一遍，「落葉飄飄」。','老師：寫字要坐正，眼睛離課本一個拳頭。','老師：這課的作者在說什麼？誰想分享？'],'自然':['老師：根會往下長，莖會往上長。','老師：葉子背面有很多小孔，叫做氣孔。','老師：等一下分組，每組拿一盆植物觀察。'],'英語':['Teacher: Repeat after me, "apple".','Teacher: Banana, banana, 大聲一點！','Teacher: 3 號，How are you?']};
let LESSON=null,ambT=0;
function updateLesson(dt){if(LESSON&&SCHED.phase==='class'&&SCHED.ready){const L=LESSON,steps=LESSONS[L.cr.r.subj];if(L.wait)return;L.t-=dt;if(L.t>0)return;const st=steps[L.i];if(!st){if(!L.endSaid){say('老師：好，剩下的時間自己複習，等鐘響就下課。',4);L.endSaid=1;}return;}
  say(st.s,st.q?60:4.2);if(st.q){L.wait=true;const ask=()=>choose('舉手回答',st.q.map((t,i)=>({label:t,fn:()=>{if(i===st.a){WALLET.cards++;say('老師：答對了！很好，給你一張榮譽卡。',3.5);toast('獲得榮譽卡一張');gainExp(10,'答對了');L.wait=false;L.i++;L.t=3.6;}else{say('老師：嗯…再想想看喔。',2.5);setTimeout(ask,50);}}})));ask();}else{L.i++;L.t=4.6;}return;}
 ambT-=dt;if(ambT<=0&&!PL.sit&&SCHED.phase==='class'&&SCHED.ready){ambT=8;const cr=classrooms.find(c=>PL.pos.x>c.x1&&PL.pos.x<c.x2&&PL.pos.z>CZ&&PL.pos.z<BZ2);if(cr)say(pick(AMBIENT[cr.r.subj]),5);}}
// 坐下／站起來
function sitAt(o){if(o.y!==undefined&&!o.__l){o.__l=1;o.y+=liftStatic(o.x,o.z);}PL.sit=o;player.g.scale.setScalar(o.scale||AV.h);PL.pos.set(o.x,o.y,o.z);PL.rot=o.rot;player.g.position.set(o.x,o.y,o.z);player.g.rotation.order='YXZ';player.g.rotation.set(o.lie?-Math.PI/2:0,o.rot,0);
 if(o.lie){if(player.rt)player.rt.position.y=0;player.legs.forEach(l=>l.rotation.x=0);player.arms.forEach(a=>a.rotation.x=0);}else{poseSit(player,false);player.arms[0].rotation.x=player.arms[1].rotation.x=-0.9;}if(player.umb)player.umb.visible=false;camYaw=o.rot+Math.PI;camDist=Math.min(camDist,3.4);}
function standUp(){const s=PL.sit;if(!s)return;PL.sit=null;LESSON=null;closeChoices();player.g.scale.setScalar(AV.h);player.g.rotation.set(0,s.rot,0);player.legs.forEach(l=>l.rotation.x=0);player.arms.forEach(a=>a.rotation.x=0);PL.pos.set(s.sx,groundY(s.sx,s.sz),s.sz);}
for(const cr of classrooms){const[ex,ez]=cr.empty;addInteract(ex,ez-1.0,1.3,`坐下上課（${cr.r.name}）`,()=>{sitAt({type:'class',x:ex,y:0.2,z:ez,rot:-Math.PI/2,scale:0.72,sx:ex,sz:ez-1.1});
 if(SCHED.phase==='class'&&SCHED.ready){LESSON={cr,i:0,t:0.8};say('（你坐到空位上，拿出課本）',2);}else say('（現在是下課時間，等上課鐘響老師才會上課）',4);});}
const LIB_ME=[30.5,-240.3,Math.PI/2];
addInteract(LIB_ME[0],LIB_ME[1],1.2,'坐下看書',()=>{sitAt({type:'read',x:LIB_ME[0],y:0.2,z:LIB_ME[1],rot:LIB_ME[2],scale:0.72,sx:29.6,sz:-240.3});say(WALLET.books.length?`（安靜地讀著《${WALLET.books[WALLET.books.length-1]}》）`:'（翻了翻桌上的繪本）',4);});
addInteract(36.5,-248,3.2,'借書／還書',()=>{const all=['西遊記','伊索寓言','三國演義','昆蟲圖鑑','臺灣的鳥','恐龍百科'];const opts=all.filter(b=>!WALLET.books.includes(b)).map(b=>({label:`借《${b}》`,fn:()=>{if(WALLET.books.length>=3){toast('圖書館老師：一次最多借三本喔。');return;}WALLET.books.push(b);toast(`借了《${b}》，借期兩週，記得要還喔。`);}}));
 if(WALLET.books.length)opts.unshift({label:`還書（${WALLET.books.length} 本）`,fn:()=>{WALLET.books=[];toast('圖書館老師：謝謝，書都還好了。');}});choose('圖書室',opts);});
const SNACKS=[['乳酸飲料',12,'酸酸甜甜，一口就喝完了。'],['鋁箔包紅茶',15,'插上吸管，咕嚕咕嚕。'],['茶葉蛋',12,'熱熱的，有滷汁的香味。'],['布丁',18,'Q 彈的布丁，附一根小湯匙。'],['飯糰',30,'肉鬆飯糰，剛好填飽肚子。'],['小餅乾',20,'跟同學分著吃。']];
addInteract(30.2,-230.3,1.8,'買東西',()=>{if(SCHED.phase!=='break'){toast('阿姨：上課時間不能買東西喔，下課再來。');return;}
 choose(`福利社（零用錢 ${WALLET.money} 元）`,SNACKS.map(([n,p,d])=>({label:`${n}　${p} 元`,fn:()=>{if(WALLET.money<p){toast('零用錢不夠了…');return;}WALLET.money-=p;toast(`阿姨：${p} 元，謝謝。${d}`,4);}})));});
addInteract(33.2,-219.6,2.4,'找護理師',()=>choose('健康中心',[{label:'量身高體重',fn:()=>toast(`身高 ${R(128,140).toFixed(1)} 公分，體重 ${R(25,36).toFixed(1)} 公斤`)},{label:'測視力',fn:()=>toast(`左眼 ${pick(['1.0','0.9','1.2','0.8'])}，右眼 ${pick(['1.0','0.9','1.2','0.8'])}。護理師：看書記得休息喔。`,4)},
 {label:'擦藥',fn:()=>toast('護理師：膝蓋擦傷了，消毒會有點刺痛，忍耐一下喔。',4)},{label:'躺一下休息',fn:()=>{sitAt({type:'bed',x:38.6,y:0.95,z:-218.3,rot:Math.PI/2,lie:true,sx:36,sz:-218.3});say('（躺在床上休息，聽得到外面的鐘聲）',4);}}]));
// 菜園
const PLANTS=[];for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.IcosahedronGeometry(0.28,0),M('#6fae45'));p.position.set(-51.0+Math.floor(i/2)*1.2,0.7,-224+(i%2?0.28:-0.28));p.userData.s=0.6;p.scale.setScalar(0.6);scene.add(p);PLANTS.push(p);}
const can=new THREE.Mesh(new THREE.BoxGeometry(0.22,0.2,0.32),M('#2e9a4f'));can.visible=false;
const drops=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0x9ad1ff,transparent:true,opacity:.8}));drops.frustumCulled=false;scene.add(drops);let WATER=0;
addInteract(-46.6,-224,2.4,'幫教學農園澆水',()=>{WATER=2.4;player.arms[1].add(can);can.position.set(0,-0.64,0.12);can.visible=true;toast('拿起澆水壺，幫空心菜澆水');});
function chime(){if(!AC)return;const t0=AC.currentTime;[[784,0],[622,0.5]].forEach(([f,d])=>{for(const[h,a]of[[1,0.22],[2,0.05]]){const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=f*h;g.gain.setValueAtTime(0,t0+d);g.gain.linearRampToValueAtTime(a,t0+d+0.01);g.gain.exponentialRampToValueAtTime(0.001,t0+d+1.5);o.connect(g);g.connect(AG.master);o.start(t0+d);o.stop(t0+d+1.6);}});}
// 學務處
addInteract(14,-309.6,2.0,'跟學務處老師打招呼',()=>choose('學務處',[
 {label:'老師好！',fn:()=>say(pick(['生教組長：你好～下課不要在走廊奔跑喔。','老師：早安！今天有帶水壺嗎？','學務主任：很有禮貌，給你一個讚！','衛生組長：等一下打掃時間記得倒垃圾喔。']),3.5)},
 {label:'問最近有什麼活動',fn:()=>showNote('學務處公告',['週三第二節：防災演練','4/12–4/14 五華盃籃球賽（風雨操場）','11/14（六）校慶運動會','田徑隊每天早上 7:20 操場集合','籃球隊放學後在綜合球場練習'])},
 {label:'報告：我撿到十元',fn:()=>{WALLET.cards++;toast('組長：謝謝你拾金不昧！給你一張榮譽卡。',3.5);}},
 {label:'要借體育器材',fn:()=>toast('組長：器材室在地下室，進門右手邊的樓梯下去就是。',4)}]));
addInteract(9.8,-317.6,1.8,'看獎盃櫃',()=>showNote('榮譽榜',['新北市國小健康操比賽 第一名','三重區語文競賽 國語朗讀 優等','五華盃籃球賽 冠軍','新北市國小田徑錦標賽 4×100 接力 第二名','全國學生美展 甲等']));
addInteract(16.1,-308.9,1.3,'看遺失物招領',()=>{const it=['藍色水壺','紅色外套','鉛筆盒','運動帽','便當袋'];choose('遺失物招領',it.map(n=>({label:`這是我的${n}`,fn:()=>toast(rnd()<0.4?`老師：好，${n}拿回去，下次記得寫名字喔。`:`老師：這個${n}上面寫的是別人的名字喔。`,3.5)})));});
addInteract(6.9,-308.5,1.4,'用廣播系統',()=>choose('廣播',[
 {label:'廣播找人',fn:()=>{chime();say('（叮咚～）學務處報告，三年一班王小明同學，請到學務處，謝謝。',5);}},
 {label:'提醒喝水',fn:()=>{chime();say('（叮咚～）學務處報告，天氣炎熱，請同學們記得多喝水。',5);}},
 {label:'田徑隊集合',fn:()=>{chime();say('（叮咚～）田徑隊的同學，請到操場集合。',5);}}]));
// 地下室器材室：借器材（借了籃球就可以到綜合球場、風雨操場投籃）
let CARRY=null;const CARRY_M={籃球:()=>new THREE.Mesh(new THREE.SphereGeometry(0.12,14,10),M('#e8732f')),躲避球:()=>new THREE.Mesh(new THREE.SphereGeometry(0.12,14,10),M('#e04a3a')),
 跳繩:()=>{const g=new THREE.Group();for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.14,6),M('#2f74d0'));h.position.x=s*0.04;g.add(h);}return g;},飛盤:()=>{const d=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.025,16),M('#ffbe0b'));d.rotation.x=1.2;return d;}};
function setCarry(kind){if(CARRY){CARRY.mesh.parent&&CARRY.mesh.parent.remove(CARRY.mesh);CARRY=null;}if(!kind)return;const m=CARRY_M[kind]();m.position.set(0,-0.62,0.08);player.arms[1].add(m);CARRY={kind,mesh:m};}
addInteract(21,-322.1,1.7,'借體育器材',()=>choose('體育器材室（記得填借用登記簿）',[...['籃球','躲避球','跳繩','飛盤'].map(k=>({label:`借${k}`,fn:()=>{setCarry(k);toast(k==='籃球'?'借了一顆籃球！去綜合球場或風雨操場，靠近籃框就可以投籃。':`借了${k}，下課前記得還喔。`,4);}})),
 ...(CARRY?[{label:`歸還${CARRY.kind}`,fn:()=>{const k=CARRY.kind;setCarry(null);toast(`器材老師：${k}收到了，謝謝！`);}}]:[])]));
const PSHOOT={x:0,z:0,r:0,label:'投籃',fn:()=>{}};INTERACT.push(PSHOOT);let PSHOT=null;
PSHOOT.fn=()=>{if(AIM||!CARRY||CARRY.kind!=='籃球')return;startAim(PSHOOT.hoop,'carry');};
function updatePlayerBall(dt){if(CARRY&&!PSHOT&&!AIM&&CARRY.mesh.parent!==player.arms[1]){player.arms[1].add(CARRY.mesh);CARRY.mesh.position.set(0,-0.62,0.08);}
 PSHOOT.r=0;if(CARRY&&CARRY.kind==='籃球'&&!PSHOT&&!AIM&&!PL.veh&&!PL.sit&&!DESIGN){let best=null,bd=8.5;for(const h of HOOPS){const d=Math.hypot(h.x-PL.pos.x,h.z-PL.pos.z);if(d<bd){bd=d;best=h;}}if(best){PSHOOT.hoop=best;PSHOOT.x=PL.pos.x;PSHOOT.z=PL.pos.z;PSHOOT.r=0.6;PSHOOT.label=`投籃（${best.name}）`;}}
 if(PSHOT){const P=PSHOT,m=CARRY.mesh;P.t+=dt;if(P.ph==='fly'){const k=Math.min(1,P.t/P.T);m.position.lerpVectors(P.from,P.to,k);m.position.y+=Math.sin(k*Math.PI)*2.0;if(k>=1){toast(P.make?'唰！空心進球！':'噹～打到籃框，沒進');P.ph='fall';P.t=0;P.vy=0;P.p=P.to.clone();}}
  else if(P.ph==='fall'){P.vy-=20*dt;P.p.y+=P.vy*dt;if(P.p.y<0.3){P.p.y=0.3;P.vy=-P.vy*0.5;}m.position.copy(P.p);if(P.t>1.1){P.ph='back';P.t=0;P.from=P.p.clone();}}
  else{const k=Math.min(1,P.t/0.6);const hand=new THREE.Vector3(PL.pos.x,PL.pos.y+0.7,PL.pos.z);m.position.lerpVectors(P.from,hand,k);m.position.y+=Math.sin(k*Math.PI)*0.6;if(k>=1){PSHOT=null;player.arms[1].rotation.x=0;player.arms[0].rotation.x=0;}}}}
// 遊樂設施
for(const s of SWINGS)addInteract(s.x,s.z+0.5,1.2,'盪鞦韆',()=>{SW_T=0;sitAt({type:'swing',sw:s,x:s.x,y:0.3,z:s.z,rot:0,sx:s.x,sz:s.z+1.4});say('（抓緊鐵鍊，腳一蹬…）',2);});
addInteract(-6.8,-251.4,1.8,'溜大溜滑梯',()=>{sitAt({type:'slide',big:true,t:0,x:-6.6,y:0.15,z:-250.1,rot:Math.PI,sx:-1.0,sz:-235.4});});
addInteract(-2,-282.6,1.8,'站上頒獎台',()=>{toast('站上第一名的頒獎台！大家拍手～');gainExp&&gainExp(1,'頒獎台');});
addInteract(0,-252,2.4,'看重陽橋',()=>showNote('重陽橋',['仿照 1991 年通車的重陽大橋','紅色的 H 形橋塔、白色斜張鋼索','人稱「紅柱凌霄，虹橋跨天」','可以從橋面走過中廊']));
addInteract(-8.5,-231.4,1.3,'溜小溜滑梯',()=>{sitAt({type:'slide',big:false,t:0,x:-8.5,y:0.15,z:-231.5,rot:Math.PI,sx:-8.5,sz:-236.6});});
addInteract(-34.6,-340.6,1.5,'溜紅色溜滑梯',()=>{sitAt({type:'slide',kind:'wood',t:0,x:-34.6,y:0.15,z:-340.6,rot:-Math.PI/2,sx:-44.4,sz:-340.6});});
addInteract(-41.6,-335.6,1.6,'坐在圓形木頭椅上',()=>toast('坐在大樹旁的圓椅上，看田徑隊在操場跑步'));
addInteract(-46.2,-335.8,1.8,'看大樹',()=>toast('這棵大樹好老好大，夏天樹蔭下最涼快'));
addInteract(-35.6,-240.6,1.6,'餵生態池的魚',()=>{POND.feed=4;toast('撒了一點魚飼料，魚都游過來了！');});
addInteract(-35.9,-243.2,1.4,'看生態池',()=>showNote('生態池',['有錦鯉、大肚魚和小蝌蚪','池子裡種了睡蓮和水生植物','池邊的蘆葦是青蛙和蜻蜓的家','請不要把手伸進池子裡喔']));
addInteract(-46.4,-240.9,1.4,'看稻草人',()=>toast('稻草人戴著草帽，幫忙把麻雀趕走'));
addInteract(-46,-402.8,1.4,'敲校長宿舍的門',()=>toast('叩叩叩…校長好像去開會了，沒有人在家。'));
addInteract(13,-332.3,1.6,'看日晷',()=>{const d=new Date();toast(`影子指著大約 ${d.getHours()} 點 ${Math.round(d.getMinutes()/10)*10} 分的位置`);});
{const p=LJ(-17.4,-330);addInteract(p[0],p[1],3.5,'看捷運施工告示',()=>showNote('捷運環狀線北環段 高架工程',['工區：集賢路中央（五華國小前）','內容：橋墩、帽梁、箱型梁吊裝','夜間施工時段 22:00–06:00','施工期間造成不便，敬請見諒','經過工區請走行人穿越道，注意安全']));}
for(const d of IDLE_DOGS)addInteract(d.x,d.z,1.7,`摸摸${d.name}`,()=>{d.ex=2.5;toast(pick([`${d.name}搖著尾巴舔了你的手`,`主人：牠很親人喔，可以摸摸頭。`,`汪！${d.name}開心地跳了起來`,`主人：散步散到一半，牠就坐下來不想走了。`]),3);});
let SW_T=0;
function updateCourtyard(dt,time){const s0=PL.sit;updatePlayerBall(dt);if(window.POND){if(POND.feed>0)POND.feed-=dt;for(const f of POND.fish){const tgt=POND.feed>0?0.15:f.r;f.r+=(tgt-f.r)*Math.min(1,dt*0.8);f.a+=f.sp*dt*(POND.feed>0?2.2:1);const x=POND.cx-0.6+Math.cos(f.a)*f.r*POND.rx*0.8,z=POND.cz+Math.sin(f.a)*f.r*POND.rz*0.8;f.m.position.set(x,0.17,z);f.m.rotation.y=f.a+(f.sp>0?0:Math.PI);}}
 for(const s of SWINGS){const me=s0&&s0.sw===s;if(me){SW_T+=dt;s.a=Math.sin(SW_T*2.1)*Math.min(0.7,0.12+SW_T*0.12);}else s.a*=Math.pow(0.35,dt);s.g.rotation.x=s.a;
  if(me){const L=2.17;s0.y=s.top-L*Math.cos(s.a)-0.34*AV.h;s0.z=s.z-L*Math.sin(s.a);player.g.rotation.x=s.a;}}
 if(s0&&s0.type==='slide'){s0.t+=dt;const t=s0.t,P=player,big=s0.big,sit=0.38*AV.h;
  const walk=()=>{P.legs[0].rotation.x=Math.sin(t*12)*0.8;P.legs[1].rotation.x=-Math.sin(t*12)*0.8;};
  if(s0.kind==='wood'){if(t<1.0){const k=t/1.0;s0.x=-34.6-3.8*k;s0.z=-340.6;s0.y=0.15+1.15*clamp((k-0.15)/0.8,0,1);P.g.rotation.y=-Math.PI/2;walk();}else if(t<1.3){s0.x=-39.6;s0.y=1.3-sit;poseSit(P,false);P.g.rotation.y=-Math.PI/2;}
   else if(t<2.5){const k=Math.pow((t-1.3)/1.2,1.4);s0.x=-39.8-3.7*k;s0.y=1.25-0.95*k-sit;P.arms[0].rotation.x=P.arms[1].rotation.x=-2.6;}else{standUp();toast('咻～紅色溜滑梯！');}}
  else if(big){const B=BIGSLIDE;if(t<1.8){const k=t/1.8;s0.x=-6.6+1.2*k;s0.z=B.CZ-3.6+4.2*k;s0.y=0.15+B.H*k;P.g.rotation.y=0.3;walk();}
   else if(t<3.6){const k=(t-1.8)/1.8,a=Math.PI-k*(Math.PI/2-0.12);s0.x=B.CX+Math.cos(a)*5.4;s0.z=B.CZ+Math.sin(a)*5.4;s0.y=B.H+0.4;P.g.rotation.y=Math.atan2(-Math.sin(a),Math.cos(a));walk();}
   else if(t<4.0){const k=(t-3.6)/0.4;s0.x=-0.7;s0.z=B.CZ+5.6+0.6*k;s0.y=B.H+0.4-sit*k;P.g.rotation.y=0;poseSit(P,false);}
   else if(t<5.4){const k=Math.pow((t-4.0)/1.4,1.3);s0.x=-0.7-0.3*k;s0.z=B.CZ+6.2+3.6*k;s0.y=B.H+0.2-2.1*k-sit;P.arms[0].rotation.x=P.arms[1].rotation.x=-2.6;}
   else{standUp();toast('咻～大溜滑梯！');}}
  else{if(t<0.9){const k=t/0.9;s0.z=-231.5-1.9*k;s0.y=0.15+0.85*clamp((k-0.2)/0.7,0,1);walk();}
   else if(t<1.2){s0.z=-233.6;s0.y=1.0-sit;poseSit(P,false);}
   else if(t<2.2){const k=Math.pow((t-1.2)/1.0,1.4);s0.z=-234.1-1.8*k;s0.y=0.95-0.65*k-sit;P.arms[0].rotation.x=P.arms[1].rotation.x=-2.4;}
   else{standUp();toast('咻～');}}}}
// =====================================================================
//  操場：田徑隊、鳥；綜合球場：籃球隊練習
// =====================================================================
const BIRDS=[];
function makeBird(kind){const g=new THREE.Group();const body=new THREE.Group();g.add(body);const Sp=(r,w=10,h=7)=>new THREE.SphereGeometry(r,w,h);let parts,wc,ws;
 if(kind==='pigeon'){parts=[[xg(Sp(.11),0,.13,0,1,.9,1.5),'#8c95a3'],[xg(Sp(.065),0,.24,.12),'#6e7787'],[xg(Sp(.07),0,.19,.08,1,.8,1),'#5d8f6e'],[xr(new THREE.ConeGeometry(.015,.05,5),Math.PI/2,0,0,0,.23,.19),'#d9a7a7'],[xg(Sp(.012,6,4),-.04,.255,.16),'#e8752a'],[xg(Sp(.012,6,4),.04,.255,.16),'#e8752a'],[xr(new THREE.BoxGeometry(.12,.02,.16),0.2,0,0,0,.12,-.2),'#5f6672'],[xg(new THREE.CylinderGeometry(.01,.01,.07,4),-.04,.035,0),'#c86a6a'],[xg(new THREE.CylinderGeometry(.01,.01,.07,4),.04,.035,0),'#c86a6a']];wc='#7c8594';ws=[.24,.12];}
 else if(kind==='egret'){parts=[[xg(Sp(.13),0,.62,0,.9,.85,1.6),'#f6f6f2'],[xr(new THREE.CylinderGeometry(.035,.04,.36,6),-0.5,0,0,0,.82,.14),'#f6f6f2'],[xg(Sp(.06),0,.98,.24),'#f6f6f2'],[xr(new THREE.ConeGeometry(.018,.16,5),Math.PI/2,0,0,0,.97,.36),'#e8b51e'],[xg(new THREE.CylinderGeometry(.012,.012,.55,4),-.05,.27,0),'#2a2a2a'],[xg(new THREE.CylinderGeometry(.012,.012,.55,4),.05,.27,0),'#2a2a2a'],[xg(Sp(.012,6,4),-.03,1.0,.28),'#111'],[xg(Sp(.012,6,4),.03,1.0,.28),'#111']];wc='#f0f0ea';ws=[.4,.2];}
 else{parts=[[xg(Sp(.06),0,.07,0,1,.9,1.4),'#8a6a4a'],[xg(Sp(.04),0,.13,.07),'#6b4a32'],[xg(Sp(.03),0,.11,.1),'#f2efe6'],[xr(new THREE.ConeGeometry(.01,.03,4),Math.PI/2,0,0,0,.13,.115),'#333'],[xr(new THREE.BoxGeometry(.05,.01,.08),0.3,0,0,0,.08,-.1),'#5d4430']];wc='#7a5a3a';ws=[.12,.06];}
 const m=new THREE.Mesh(vcMerge(parts),CHIBI_M);m.castShadow=true;body.add(m);const head={rotation:{x:0}};
 const wings=[];for(const s of[-1,1]){const p=new THREE.Group();p.position.set(s*0.04,kind==='egret'?.68:kind==='pigeon'?.16:.09,0);const w=new THREE.Mesh(new THREE.BoxGeometry(ws[0],0.012,ws[1]),M(wc));w.position.x=s*ws[0]/2;p.add(w);p.rotation.z=s*0.25;body.add(p);wings.push(p);}
 scene.add(g);return{g,body,wings,kind,state:'ground',t:R(0,3),from:new THREE.Vector3(),to:new THREE.Vector3(),T:1,ph:R(0,6)};}
const FIELD_PT=()=>{const a=R(0,Math.PI*2),r=Math.sqrt(R(0.05,1));return[TRACK.x+Math.cos(a)*r*12.5,TRACK.z+Math.sin(a)*r*23];};
const GROVE_PT=()=>[R(3,16),R(-253,-222)];
for(let i=0;i<14;i++){const b=makeBird('pigeon');const p=FIELD_PT();b.g.position.set(p[0],0.17,p[1]);b.g.rotation.y=R(0,6);b.zone=FIELD_PT;BIRDS.push(b);}
for(let i=0;i<2;i++){const b=makeBird('egret');const p=FIELD_PT();b.g.position.set(p[0],0.17,p[1]);b.g.rotation.y=R(0,6);b.zone=FIELD_PT;b.g.scale.setScalar(1.1);BIRDS.push(b);}
for(let i=0;i<7;i++){const b=makeBird('sparrow');const p=GROVE_PT();b.g.position.set(p[0],0.17,p[1]);b.g.rotation.y=R(0,6);b.zone=GROVE_PT;BIRDS.push(b);}
const SKYB=[];for(let i=0;i<7;i++){const g=new THREE.Group();for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.02,0.14),M('#2b2b30'));w.position.x=s*0.25;const p=new THREE.Group();p.add(w);g.add(p);}const bd=new THREE.Mesh(new THREE.SphereGeometry(0.08,6,5),M('#2b2b30'));bd.scale.z=2.2;g.add(bd);scene.add(g);SKYB.push({g,a:R(0,6),r:R(30,70),y:R(18,30),sp:R(0.12,0.22)*(i%2?1:-1),cx:R(-20,20),cz:R(-330,-280)});}
// 田徑隊（約二十人，穿五華運動服，跑得比較快）
for(const k of peKids){scene.remove(k.g);}peKids.length=0;
for(let i=0;i<10;i++){const k=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'pe',scale:0.74,style:pick(['short','short','short','pony','long']),shoes:pick(['#f2f2f2','#e63946','#2f74d0','#222222'])});
 k.g.rotation.order='YXZ';const lane=i%2;k.rx=15.2+lane*1.45;k.rz=k.rx+11;k.ang=Math.floor(i/2)*1.26+R(-0.08,0.08);k.lin=R(5.8,7.4);k.g.position.y=0.17;scene.add(k.g);peKids.push(k);}
const COACH=peTeacher;COACH.g.position.set(TRACK.x+3,0.17,TRACK.z+16);
// 籃球隊（綜合球場中間那面：上籃練習＋罰球）
const BB={players:[],shooters:[],coach:null};
{const C={x:21,z:-364},rim=new THREE.Vector3(33.92,3.05,-364);const path=[[22.5,-359.4],[32.0,-362.8],[33.2,-367.2],[25,-369.2],[20.6,-366],[22.5,-359.4]];
 let L=0;const segs=[];for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1];const l=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,l,s:L});L+=l;}BB.path={segs,L,shootS:segs[1].s};BB.rim=rim;
 for(let i=0;i<8;i++){const c=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'bball',scale:0.78,style:pick(['short','short','short','pony']),shoes:pick(['#f2f2f2','#222222','#e63946'])});c.g.rotation.order='YXZ';scene.add(c.g);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,8),M('#e8732f'));ball.castShadow=true;scene.add(ball);BB.players.push({c,ball,s:i*L/8,shot:null});}
 for(const[x,z,rx]of[[12.8,-364,8.08],[12.6,-361.6,8.08]]){const c=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'bball',scale:0.78,style:'short'});c.g.position.set(x,0.17,z);c.g.rotation.y=Math.atan2(rx-x,-364-z);scene.add(c.g);const ball=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,8),M('#e8732f'));scene.add(ball);BB.shooters.push({c,ball,t:R(0,3),rim:new THREE.Vector3(rx,3.05,-364)});}
 for(const h of HOOPS.filter(h=>h.name==='風雨操場').slice(1,2)){const dx=71-h.x,dz=-278-h.z,l=Math.hypot(dx,dz);const x=h.x+dx/l*4.2,z=h.z+dz/l*4.2;const c=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'pe',scale:0.74,style:'short'});c.g.position.set(x,0.15,z);c.g.rotation.y=Math.atan2(h.x-x,h.z-z);scene.add(c.g);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,8),M('#e8732f'));scene.add(ball);BB.shooters.push({c,ball,t:R(0,3),rim:new THREE.Vector3(h.x,h.y,h.z)});}
 const co=makeChibi({shirt:'#1d2a5c',pants:'#1d2a5c',long:true,style:'cap',cap:'#4b2a7b',lower:'long'});co.g.position.set(21,0.17,-371.6);co.g.rotation.y=0;scene.add(co.g);BB.coach=co;}
function pathAt(P,s){s=((s%P.L)+P.L)%P.L;for(const g of P.segs){if(s<=g.s+g.l){const k=(s-g.s)/g.l;return[g.a[0]+(g.b[0]-g.a[0])*k,g.a[1]+(g.b[1]-g.a[1])*k,Math.atan2(g.b[0]-g.a[0],g.b[1]-g.a[1])];}}const g=P.segs[0];return[g.a[0],g.a[1],0];}
function updateSports(dt,time,camP){
 const nearF=Math.hypot(camP.x-TRACK.x,camP.z-TRACK.z)<150&&ST.tod!=='night';
 for(const k of peKids){k.g.visible=nearF&&!(BATTLE&&BATTLE.kind==='run');if(!nearF)continue;k.ang+=k.lin/((k.rx+k.rz)/2)*dt;const x=TRACK.x+Math.cos(k.ang)*k.rx,z=TRACK.z+Math.sin(k.ang)*k.rz;k.g.position.set(x,0.17+Math.abs(Math.sin(k.phase))*0.05,z);
  k.g.rotation.y=Math.atan2(-Math.sin(k.ang)*k.rx,Math.cos(k.ang)*k.rz);k.g.rotation.x=0.14;animWalk(k,k.lin,dt);k.arms[0].rotation.x*=1.6;k.arms[1].rotation.x*=1.6;k.legs[0].rotation.x*=1.25;k.legs[1].rotation.x*=1.25;}
 COACH.g.visible=nearF;if(nearF){const t=peKids[0];COACH.g.rotation.y=Math.atan2(t.g.position.x-COACH.g.position.x,t.g.position.z-COACH.g.position.z);COACH.arms[1].rotation.x=Math.sin(time*0.5)>0.6?-2.6:-0.4;}
 // 鳥
 for(const b of BIRDS){const p=b.g.position;b.g.visible=Math.hypot(p.x-camP.x,p.z-camP.z)<90;
  if(b.state==='ground'){b.t-=dt;b.body.rotation.x=Math.max(0,Math.sin(time*(b.kind==='egret'?1.2:5)+b.ph))*(b.kind==='egret'?0.15:0.5);for(const w of b.wings)w.rotation.z=(w.position.x<0?-1:1)*0.25;
   let scared=Math.hypot(p.x-PL.pos.x,p.z-PL.pos.z)<(b.kind==='egret'?5:3.2);if(!scared&&b.kind!=='sparrow')for(const k of peKids){if(Math.abs(k.g.position.x-p.x)<1.6&&Math.abs(k.g.position.z-p.z)<1.6){scared=true;break;}}
   if(b.t<0&&!scared){b.t=R(1.5,5);const q=[p.x+R(-0.8,0.8),p.z+R(-0.8,0.8)];b.from.copy(p);b.to.set(q[0],0.17,q[1]);b.state='hop';b.T=0.35;b.k=0;}
   if(scared){let q;for(let i=0;i<8;i++){q=b.zone();if(Math.hypot(q[0]-PL.pos.x,q[1]-PL.pos.z)>8)break;}b.from.copy(p);b.to.set(q[0],0.17,q[1]);b.state='fly';b.T=Math.max(1.2,Math.hypot(q[0]-p.x,q[1]-p.z)/7);b.k=0;b.H=R(2.5,5);}}
  else{b.k+=dt/b.T;const k=Math.min(1,b.k);p.lerpVectors(b.from,b.to,k);p.y=0.17+Math.sin(k*Math.PI)*(b.state==='fly'?b.H:0.12);b.g.rotation.y=Math.atan2(b.to.x-b.from.x,b.to.z-b.from.z);
   if(b.state==='fly')for(const w of b.wings)w.rotation.z=(w.position.x<0?-1:1)*Math.sin(time*(b.kind==='egret'?9:26))*0.9;if(k>=1){b.state='ground';b.t=R(1,4);}}}
 for(const s of SKYB){s.a+=s.sp*dt;s.g.position.set(s.cx+Math.cos(s.a)*s.r,s.y+Math.sin(s.a*3)*1.5,s.cz+Math.sin(s.a)*s.r);s.g.rotation.y=-s.a+(s.sp>0?0:Math.PI);s.g.children[0].rotation.z=Math.sin(time*7+s.a)*0.5;s.g.children[1].rotation.z=-Math.sin(time*7+s.a)*0.5;}
 // 籃球隊
 const nearB=Math.hypot(camP.x-21,camP.z+364)<120||Math.hypot(camP.x-71,camP.z+278)<80;
 for(const P of BB.players){P.c.g.visible=P.ball.visible=nearB;if(!nearB)continue;const prev=P.s;P.s+=3.4*dt;const ss=BB.path.shootS,L=BB.path.L;const cross=Math.floor((prev-ss)/L)!==Math.floor((P.s-ss)/L);
  const[x,z,h]=pathAt(BB.path,P.s);P.c.g.position.set(x,0.17,z);P.c.g.rotation.y=h;animWalk(P.c,3.4,dt);
  if(cross&&!P.shot){P.shot={t:0,from:new THREE.Vector3(x,1.5,z),make:rnd()<0.7};}
  if(P.shot){const S=P.shot;S.t+=dt;if(S.t<0.6){const k=S.t/0.6;P.ball.position.lerpVectors(S.from,BB.rim,k);P.ball.position.y+=Math.sin(k*Math.PI)*1.3;if(!S.make)P.ball.position.x-=k*0.3;P.c.arms[0].rotation.x=P.c.arms[1].rotation.x=-2.8;P.c.g.position.y=0.17+Math.sin(Math.min(1,S.t/0.4)*Math.PI)*0.35;}
   else if(S.t<1.3){const k=(S.t-0.6)/0.7;P.ball.position.set(BB.rim.x-(S.make?0:0.3)-k*0.6,Math.max(0.3,3.0-k*k*3.4+(k>0.8?Math.sin((k-0.8)*15)*0.3:0)),BB.rim.z-k*1.2);}
   else{const k=Math.min(1,(S.t-1.3)/0.5);const hp=new THREE.Vector3(x+Math.cos(h)*0.25,0.7,z-Math.sin(h)*0.25);P.ball.position.lerp(hp,k);if(k>=1)P.shot=null;}}
  else{P.ball.position.set(x+Math.cos(h)*0.28,0.3+Math.abs(Math.sin(time*7+P.s))*0.5,z-Math.sin(h)*0.28);}}
 for(const F of BB.shooters){F.c.g.visible=F.ball.visible=nearB;if(!nearB)continue;F.t+=dt;const c=F.c.g.position,T=F.t%3.2;
  if(T<1.6){F.ball.position.set(c.x+0.2,0.3+Math.abs(Math.sin(time*7))*0.45,c.z+0.15);F.c.arms[1].rotation.x=-0.6;F.c.arms[0].rotation.x=0;}
  else if(T<2.3){const k=(T-1.6)/0.7,from=new THREE.Vector3(c.x,1.5,c.z);F.ball.position.lerpVectors(from,F.rim,k);F.ball.position.y+=Math.sin(k*Math.PI)*1.4;F.c.arms[0].rotation.x=F.c.arms[1].rotation.x=-2.8;}
  else{const k=(T-2.3)/0.9;F.ball.position.set(F.rim.x+(c.x-F.rim.x)*k,Math.max(0.3,3.0-k*2.7+Math.abs(Math.sin(k*9))*0.4*(1-k)),F.rim.z+(c.z-F.rim.z)*k);F.c.arms[0].rotation.x=F.c.arms[1].rotation.x=-0.3;}}
 updateExtras(dt,time,camP);BB.coach.g.visible=nearB;if(nearB){BB.coach.head.rotation.y=Math.sin(time*0.6)*0.6;BB.coach.arms[1].rotation.x=Math.sin(time*0.4)>0.7?-2.4:0;}}
// 大隊接力（紅隊、藍隊各 6 人，外側兩個跑道）＋跨欄練習（操場內側草地）＋風雨操場籃球隊
const RELAY=[];
{const N=6,cols=[['#d62828','#ffffff'],['#1f5fd1','#ffffff']];
 [[18.1,0],[19.55,0.12]].forEach(([rx,a0],ti)=>{const T={rx,rz:rx+11,N,kids:[],act:0,ang:a0,a0,sp:R(6.2,6.8),laps:0};
  for(let k=0;k<N;k++){const c=makeChibi({shirt:cols[ti][0],pants:'#1d2a5c',lower:'short',scale:0.74,style:pick(['short','short','pony']),shoes:pick(['#f2f2f2','#222222']),socks:true});c.g.rotation.order='YXZ';scene.add(c.g);T.kids.push({c,st:k===0?'run':'wait',bt:0,from:0,to:0});}
  const bat=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.3,8),M(ti?'#f2c12e':'#ffffff'));bat.rotation.x=Math.PI/2;bat.position.set(0,-0.62,0.06);T.kids[0].c.arms[1].add(bat);T.bat=bat;RELAY.push(T);});
 for(let i=0;i<10;i++){const k=makeChibi({scale:0.62,uniform:'pe',style:pick(['short','pony','long'])});k.g.position.set(TRACK.x+R(-3,3),0.17,TRACK.z-24+R(-1,1)+(i%2)*0.8);k.g.rotation.y=Math.PI*0.95;scene.add(k.g);RELAY.cheer=(RELAY.cheer||[]).concat([k]);}
 const flagT=makeChibi({shirt:'#2a9d8f',pants:'#1d3557',long:true,lower:'long',style:'cap',cap:'#ffffff'});flagT.g.position.set(TRACK.x+13.2,0.17,TRACK.z);flagT.g.rotation.y=Math.PI/2;scene.add(flagT.g);const fl=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.28),new THREE.MeshLambertMaterial({color:'#d62828',side:THREE.DoubleSide}));fl.position.set(0.2,-0.75,0.15);flagT.arms[1].add(fl);RELAY.flag=flagT;}
const HURD=[],HURDLERS=[];
{const T=PAINT('#ad4d3c'),WL=PAINT('#f4f4ee');const XW=-41.5,XE=-37.7,Z1=-405,Z2=-348;
 {const sh=new THREE.Shape();sh.moveTo(XW,-Z1);sh.lineTo(XW,-Z2);const pts=[];for(let a=Math.PI/2+0.42;a<=1.5*Math.PI-0.42;a+=0.03)pts.push([TRACK.x+Math.cos(a)*21,TRACK.z+Math.sin(a)*32]);
  for(const[x,z]of pts.reverse())sh.lineTo(x,-z);sh.closePath();const m=new THREE.Mesh(new THREE.ShapeGeometry(sh,32),T);m.rotation.x=-Math.PI/2;m.position.y=0.166;m.receiveShadow=true;S.add(m);}
 for(let k=0;k<3;k++)flat(XW+(k+0.5)*(XE-XW)/3,(Z1+Z2)/2,(XE-XW)/3,Z2-Z1,PAINT(k%2?'#b4483a':'#3f86d6'),0.173);for(const x of[XW+0.02,XW+1.27,XW+2.53,XE])flat(x,(Z1+Z2)/2,0.07,Z2-Z1,WL,0.179);for(const z of[Z1+0.6,Z2-0.6])flat((XW+XE)/2,z,XE-XW,0.12,WL,0.179);mapRects.push([XW,Z1,XE,Z2,'#ad4d3c']);
 const HX=[-40.87,-39.6],HZ=[];for(let z=-398;z<=-354;z+=4)HZ.push(z);const W=M('#f6f6f2'),B=M('#222');
 for(const x of HX)for(const z of HZ){for(const s of[-1,1]){boxR(x+s*0.55-0.03,x+s*0.55+0.03,z-0.03,z+0.03,0.17,0.72,W,{cast:false});boxR(x+s*0.55-0.03,x+s*0.55+0.03,z-0.03,z+0.5,0.17,0.04,B,{cast:false});}
  for(let k=0;k<5;k++)boxR(x-0.55+k*0.22,x-0.33+k*0.22,z-0.03,z+0.03,0.8,0.12,k%2?B:W,{cast:false});}
 HX.forEach((x,i)=>{const c=makeChibi({uniform:'pe',scale:0.74,style:i?'pony':'short'});c.g.rotation.order='YXZ';scene.add(c.g);HURDLERS.push({c,x,z:-402+i*3,dir:1,HZ,wait:i*1.5});});}
// 風雨操場：籃球隊上籃練習＋運球過三角錐
const BB2={players:[],dribblers:[]};
{const hs=HOOPS.filter(h=>h.name==='風雨操場');const h0=hs[0],h1=hs[1];const dir=Math.sign(h1.z-h0.z);const P=(u,v)=>[h0.x+u,h0.z+dir*v];
 const path=[P(-5,7.5),P(-1.2,1.6),P(1.8,1.2),P(4.5,4.5),P(3,8.5),P(-5,7.5)];let L=0;const segs=[];for(let i=0;i<path.length-1;i++){const a=path[i],b=path[i+1];const l=Math.hypot(b[0]-a[0],b[1]-a[1]);segs.push({a,b,l,s:L});L+=l;}
 BB2.path={segs,L,shootS:segs[1].s};BB2.rim=new THREE.Vector3(h0.x,3.05,h0.z);BB2.c=[h0.x,h0.z];
 for(let i=0;i<6;i++){const c=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'bball',scale:0.78,style:pick(['short','short','pony'])});c.g.rotation.order='YXZ';scene.add(c.g);const ball=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,8),M('#e8732f'));scene.add(ball);BB2.players.push({c,ball,s:i*L/6,shot:null});}
 const vz=17;for(let k=0;k<5;k++){const[x,z]=P(-4+k*2,vz);const cn=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.42,10),M('#f39c34'));cn.position.set(x,0.36,z);S.add(cn);}
 for(let i=0;i<4;i++){const c=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'bball',scale:0.78,style:'short'});c.g.rotation.order='YXZ';scene.add(c.g);const ball=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,8),M('#e8732f'));scene.add(ball);BB2.dribblers.push({c,ball,t:i*1.6,P,vz});}
 const co=makeChibi({shirt:'#1d2a5c',pants:'#1d2a5c',long:true,style:'cap',cap:'#4b2a7b',lower:'long'});const[cx,cz]=P(-6.6,11);co.g.position.set(cx,0.17,cz);co.g.rotation.y=Math.PI/2;scene.add(co.g);BB2.coach=co;}
function updateExtras(dt,time,camP){
 const nearF=Math.hypot(camP.x-TRACK.x,camP.z-TRACK.z)<150&&ST.tod!=='night'&&!(BATTLE&&BATTLE.kind==='run');
 const E=(T,a,r)=>[TRACK.x+Math.cos(a)*(r||T.rx),TRACK.z+Math.sin(a)*(r?r*T.rz/T.rx:T.rz)];const HD=(T,a)=>Math.atan2(-Math.sin(a)*T.rx,Math.cos(a)*T.rz);
 for(const T of RELAY){for(const k of T.kids)k.c.g.visible=nearF;if(!nearF)continue;const step=2*Math.PI/T.N,R0=(T.rx+T.rz)/2;
  const runner=T.kids[T.act];T.ang+=T.sp/R0*dt;const target=T.a0+(T.act+1)*step+T.laps*2*Math.PI;
  if(T.ang>=target){const nx=(T.act+1)%T.N;runner.st='back';runner.bt=0;runner.from=target;runner.to=target-step;runner.dur=(T.N-1.6)*step*R0/T.sp;runner.c.arms[1].remove(T.bat);
   T.kids[nx].st='run';T.kids[nx].c.arms[1].add(T.bat);T.act=nx;if(nx===0)T.laps++;T.sp=R(6.0,7.0);}
  T.kids.forEach((k,i)=>{const g=k.c.g;if(k.st==='run'){const[x,z]=E(T,T.ang);g.position.set(x,0.17+Math.abs(Math.sin(k.c.phase))*0.06,z);g.rotation.y=HD(T,T.ang);g.rotation.x=0.16;animWalk(k.c,T.sp,dt);k.c.arms[0].rotation.x*=1.6;k.c.legs[0].rotation.x*=1.3;k.c.legs[1].rotation.x*=1.3;}
   else if(k.st==='back'){k.bt+=dt;const u=Math.min(1,k.bt/k.dur);const a=k.from+(k.to-k.from)*u;const[x,z]=E(T,a,T.rx-3.2-(T===RELAY[1]?0.9:0));g.position.set(x,0.17,z);g.rotation.y=HD(T,a)+Math.PI;g.rotation.x=0;animWalk(k.c,1.4,dt);if(u>=1)k.st='wait';}
   else{let a=T.a0+i*step;while(a<T.ang-0.01)a+=2*Math.PI;const[x,z]=E(T,a);const ready=a-T.ang<0.5;g.position.set(x,0.17+(ready?Math.abs(Math.sin(time*9+i))*0.06:0),z);g.rotation.y=HD(T,a)+(ready?Math.PI*0.85:0);g.rotation.x=ready?0.2:0;
    k.c.arms[0].rotation.x=ready?-0.6:-Math.abs(Math.sin(time*3+i))*0.3;k.c.legs.forEach(l=>l.rotation.x*=0.8);if(ready)k.c.arms[1].rotation.x=-1.2;}});}
 if(RELAY.cheer)for(const k of RELAY.cheer){k.g.visible=nearF;if(nearF){k.arms[0].rotation.x=k.arms[1].rotation.x=-2.6+Math.sin(time*6+k.g.position.x*3)*0.5;k.g.position.y=0.17+Math.max(0,Math.sin(time*5+k.g.position.z*7))*0.12;}}
 RELAY.flag.g.visible=nearF;if(nearF)RELAY.flag.arms[1].rotation.x=-2.4+Math.sin(time*4)*0.6;
 for(const H of HURDLERS){const g=H.c.g;g.visible=nearF;if(!nearF)continue;if(H.wait>0){H.wait-=dt;H.c.legs.forEach(l=>l.rotation.x*=0.8);g.position.set(H.x,0.17,H.z);continue;}
  H.z+=H.dir*5.4*dt;if(H.z<-402){H.z=-402;H.dir=1;H.wait=1.6;}if(H.z>-350){H.z=-350;H.dir=-1;H.wait=1.6;}let d=9;for(const z of H.HZ)d=Math.min(d,Math.abs(z-H.z));
  const jump=d<0.95?Math.cos(d/0.95*Math.PI/2)*0.55:0;g.position.set(H.x,0.17+jump,H.z);g.rotation.y=H.dir<0?Math.PI:0;g.rotation.x=0.12;animWalk(H.c,5.4,dt);if(jump>0.05){H.c.legs[0].rotation.x=-1.3;H.c.legs[1].rotation.x=0.9;H.c.arms[0].rotation.x=-1.6;}}
 // 風雨操場
 const nearC=Math.hypot(camP.x-BB2.c[0],camP.z-BB2.c[1])<90;
 for(const P of BB2.players){P.c.g.visible=P.ball.visible=nearC;if(!nearC)continue;const prev=P.s;P.s+=3.2*dt;const ss=BB2.path.shootS,L=BB2.path.L;const cross=Math.floor((prev-ss)/L)!==Math.floor((P.s-ss)/L);
  const[x,z,h]=pathAt(BB2.path,P.s);P.c.g.position.set(x,0.15,z);P.c.g.rotation.y=h;animWalk(P.c,3.2,dt);
  if(cross&&!P.shot)P.shot={t:0,from:new THREE.Vector3(x,1.5,z),make:rnd()<0.72};
  if(P.shot){const S=P.shot;S.t+=dt;if(S.t<0.6){const k=S.t/0.6;P.ball.position.lerpVectors(S.from,BB2.rim,k);P.ball.position.y+=Math.sin(k*Math.PI)*1.2;if(!S.make)P.ball.position.x+=k*0.3;P.c.arms[0].rotation.x=P.c.arms[1].rotation.x=-2.8;P.c.g.position.y=0.15+Math.sin(Math.min(1,S.t/0.4)*Math.PI)*0.35;}
   else if(S.t<1.3){const k=(S.t-0.6)/0.7;P.ball.position.set(BB2.rim.x+(S.make?0:0.3)+k*0.4,Math.max(0.3,3.0-k*k*3.4),BB2.rim.z+k*1.0);}
   else{const k=Math.min(1,(S.t-1.3)/0.5);P.ball.position.lerp(new THREE.Vector3(x,0.7,z),k);if(k>=1)P.shot=null;}}
  else P.ball.position.set(x+Math.cos(h)*0.28,0.3+Math.abs(Math.sin(time*7+P.s))*0.5,z-Math.sin(h)*0.28);}
 for(const D of BB2.dribblers){D.c.g.visible=D.ball.visible=nearC;if(!nearC)continue;D.t+=dt;const T=D.t%8,fw=T<4,k=fw?T/4:(8-T)/4;const u=-5+10*k,v=D.vz+Math.sin(k*Math.PI*5)*0.9-1.6+BB2.dribblers.indexOf(D)*0.0;
  const[x,z]=D.P(u,v+(BB2.dribblers.indexOf(D)-1.5)*0.0);const[x2,z2]=D.P(u+(fw?0.3:-0.3),D.vz+Math.sin((k+(fw?0.03:-0.03))*Math.PI*5)*0.9-1.6);
  if(D.t%16<8){D.c.g.position.set(x,0.15,z);D.c.g.rotation.y=Math.atan2(x2-x,z2-z);animWalk(D.c,2.6,dt);D.ball.position.set(x+Math.sin(D.c.g.rotation.y+0.6)*0.3,0.3+Math.abs(Math.sin(time*8+D.t))*0.45,z+Math.cos(D.c.g.rotation.y+0.6)*0.3);}
  else{const[qx,qz]=D.P(-6.2,D.vz-2.5+BB2.dribblers.indexOf(D)*0.8);D.c.g.position.set(qx,0.15,qz);D.c.g.rotation.y=Math.atan2(1,0);D.c.legs.forEach(l=>l.rotation.x*=0.8);D.ball.position.set(qx+0.25,0.3+Math.abs(Math.sin(time*7+D.t))*0.4,qz+0.2);}}
 BB2.coach.g.visible=nearC;if(nearC){BB2.coach.head.rotation.y=Math.sin(time*0.5)*0.7;BB2.coach.arms[1].rotation.x=Math.sin(time*0.35)>0.75?-2.4:0;}
 // 北中庭打掃
 if(window.SWEEP){const nearS=Math.hypot(camP.x+2,camP.z+288)<80;for(const W of SWEEP){W.c.g.visible=nearS;if(!nearS)continue;W.t+=dt;const g=W.c.g,dx=W.tx-W.x,dz=W.tz-W.z,d=Math.hypot(dx,dz);
  if(d<0.3){W.tx=clamp(W.x+R(-3,3),-23,19);W.tz=clamp(W.z+R(-3,3),-302,-274);}else{const v=0.45;W.x+=dx/d*v*dt;W.z+=dz/d*v*dt;g.rotation.y=angLerp(g.rotation.y,Math.atan2(dx,dz),dt*3);}
  g.position.set(W.x,0.17,W.z);const sw=Math.sin(time*4.5+W.ph);if(W.br){W.br.rotation.y=sw*0.55;W.br.position.x=0.12+sw*0.18;}W.c.arms[1].rotation.x=-1.0+sw*0.1;W.c.arms[1].rotation.z=sw*0.35;W.c.arms[0].rotation.x=-0.8+sw*0.1;W.c.arms[0].rotation.z=sw*0.35;W.c.legs[0].rotation.x=Math.sin(time*3+W.ph)*0.25;W.c.legs[1].rotation.x=-Math.sin(time*3+W.ph)*0.25;}}
 // 穿堂表演小朋友、踩高蹺、呼拉圈、跳繩
 if(window.XMAS_KIDS){const nh=Math.hypot(camP.x,camP.z+205)<70;for(const K of XMAS_KIDS){K.c.g.visible=nh;if(!nh)continue;const sw=Math.sin(time*3+K.ph);K.c.g.position.set(K.x+sw*0.12,0.17+Math.max(0,Math.sin(time*6+K.ph))*0.05,K.z);K.c.arms[0].rotation.x=-0.3+sw*0.5;K.c.arms[1].rotation.x=-0.3-sw*0.5;}}
 if(window.STILT_KIDS){const nh=Math.hypot(camP.x,camP.z+333)<70;for(const K of STILT_KIDS){K.c.g.visible=nh;if(!nh)continue;K.x+=K.dir*0.35*dt;if(Math.abs(K.x)>4){K.dir*=-1;}const st=Math.sin(time*4+K.ph);K.c.g.position.set(K.x,0.43+Math.abs(st)*0.05,K.z);K.c.g.rotation.y=K.dir>0?Math.PI/2:-Math.PI/2;K.c.legs[0].rotation.x=st*0.3;K.c.legs[1].rotation.x=-st*0.3;K.c.arms[0].rotation.x=-0.6+st*0.3;K.c.arms[1].rotation.x=-0.6-st*0.3;}}
 if(window.NC_KIDS){const nh=Math.hypot(camP.x+2,camP.z+288)<80;for(const K of NC_KIDS){K.c.g.visible=nh;if(!nh)continue;if(K.kind==='hoop'){K.hoop.position.x=Math.cos(time*9)*0.18;K.hoop.position.z=Math.sin(time*9)*0.18;K.c.g.rotation.y=Math.sin(time*9)*0.15;K.c.arms[0].rotation.z=0.9;K.c.arms[1].rotation.z=-0.9;}
  else{const a=time*7;K.rope.parent.rotation.x=a;K.c.g.position.y=0.17+Math.max(0,Math.sin(a))*0.28;K.c.arms[0].rotation.x=K.c.arms[1].rotation.x=-0.5;}}}
 // 幼兒園騎小汽車
 if(window.KCARS)for(const K of KCARS){K.z+=K.dir*K.sp*dt;if(K.z<-326){K.z=-326;K.dir=1;}if(K.z>-261){K.z=-261;K.dir=-1;}K.g.position.set(K.x,0.15,K.z);K.g.rotation.y=K.dir>0?0:Math.PI;K.kid.legs[0].rotation.x=-1.4+Math.sin(time*6)*0.3;K.kid.legs[1].rotation.x=-1.4-Math.sin(time*6)*0.3;}}
function updateGarden(dt,time){if(WATER<=0){drops.visible=false;return;}WATER-=dt;player.arms[1].rotation.x=-1.3;const hx=PL.pos.x+Math.sin(PL.rot)*0.7,hz=PL.pos.z+Math.cos(PL.rot)*0.7;const pts=[];for(let i=0;i<24;i++){const y=1.0-((time*3+i/24)%1)*0.8;const ox=R(-0.15,0.15),oz=R(-0.15,0.15);pts.push(hx+ox,y,hz+oz,hx+ox,y-0.08,hz+oz);}
 drops.geometry.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));drops.visible=true;
 for(const p of PLANTS)if(Math.hypot(p.position.x-hx,p.position.z-hz)<2.2){p.userData.s=Math.min(1.6,p.userData.s+dt*0.18);p.scale.setScalar(p.userData.s);}
 if(WATER<=0){can.visible=false;player.arms[1].remove(can);player.arms[1].rotation.x=0;toast(PLANTS.some(p=>p.userData.s>=1.6)?'空心菜長得好大了！':'澆好水了，菜看起來更有精神');}}
// 幼兒園遊樂場的小朋友與騎小汽車的孩子
{window.KCARS=[];for(const[x,z,dir,c]of[[-48.95,-300,-1,'#d62828'],[-46.75,-280,1,'#2f74d0']]){const g=toyCar(c);const kid=makeChibi({scale:0.5,style:pick(['pony','short','bun']),shirt:pick(['#ff9fc0','#ffd166','#9bd3ff']),lower:'short'});kid.g.position.set(0,0.12,-0.05);g.add(kid.g);kid.legs.forEach(l=>l.rotation.x=-1.4);
   g.position.set(x,0.15,z);scene.add(g);KCARS.push({g,kid,x,z,dir,sp:R(1.1,1.5)});}
  // 小朋友：排隊的幼兒園小朋友＋老師、玩車的
  const kidO=()=>({scale:0.52,style:pick(['pony','short','bun','long']),shirt:pick(['#ff9fc0','#ffd166','#9bd3ff','#b8e986','#ffffff']),pants:pick(['#3d5a80','#e07a5f','#2b2d42']),lower:pick(['short','skirt','long']),hat:'#f2c12e'});
  for(let i=0;i<8;i++)idle(-47.3+(i%2)*0.6,-318.5+Math.floor(i/2)*0.7,Math.PI,kidO());idle(-47.0,-320.6,0,{shirt:'#f4a6b8',pants:'#3d405b',long:true,style:'bun',lower:'long'});
  for(const[x,z,r]of[[-49.6,-297,0.6],[-47.6,-277.8,2.4],[-50.6,-268,1.6],[-49.8,-324,0.2],[-47.4,-322.6,-0.8]])idle(x,z,r,kidO());
}
// 工作人員
idle(33.4,-231,-Math.PI/2,{shirt:'#d96a8a',pants:'#3d405b',long:true,style:'bun',hair:'#3a2a1e',indoor:true});
idle(33,-236.9,-Math.PI/2,{shirt:'#7a9a6a',pants:'#3d405b',long:true,style:'long',indoor:true});
idle(33.3,-220.9,-Math.PI/2,{shirt:'#ffffff',pants:'#e8e8e8',long:true,style:'bun',hair:'#2b2119',indoor:true});
// =====================================================================
//  比賽模式：賽跑、投籃大賽、跳繩比賽 → 贏了拿經驗值、升等、分配技能點
// =====================================================================
const PROF_DEF={lv:1,exp:0,sp:0,sk:{speed:0,stamina:0,burst:0,shoot:0,focus:0,jump:0},beat:{run:-1,bball:-1,rope:-1},wins:0,games:0,best:{run:0,bball:0,rope:0}};
let PROF=JSON.parse(JSON.stringify(PROF_DEF));
try{const s=localStorage.getItem('sanchong_prof');if(s){const o=JSON.parse(s);PROF=Object.assign(PROF,o);PROF.sk=Object.assign({},PROF_DEF.sk,o.sk||{});PROF.beat=Object.assign({},PROF_DEF.beat,o.beat||{});PROF.best=Object.assign({},PROF_DEF.best,o.best||{});}}catch(_){}
function saveProf(){try{localStorage.setItem('sanchong_prof',JSON.stringify(PROF));}catch(_){}}
const SKILLS=[{k:'speed',n:'速度',ic:'⚡',d:'賽跑最高速度提高；平常奔跑也更快'},{k:'stamina',n:'耐力',ic:'❤️',d:'體力條更長、恢復更快'},{k:'burst',n:'爆發力',ic:'🔥',d:'起跑更快、「衝刺」技能更久、冷卻更短'},
 {k:'shoot',n:'投籃',ic:'🏀',d:'投籃計量條的綠色區域變大'},{k:'focus',n:'專注',ic:'🎯',d:'計量條和跳繩加速變慢，比較好掌握'},{k:'jump',n:'彈跳',ic:'⬆️',d:'跳得更高、跳繩判定更寬鬆'}];
const SK_MAX=10,needExp=lv=>40+lv*35;
const TITLE=lv=>lv>=15?'全校風雲人物':lv>=10?'校隊主力':lv>=6?'校隊候補':lv>=3?'運動新星':'新手';
const RUN_OPP=[{n:'田徑隊 阿哲',lv:1,o:{uniform:'pe',scale:0.74,style:'short'}},{n:'田徑隊 小芸',lv:3,o:{uniform:'pe',scale:0.74,style:'pony'}},{n:'田徑隊長 志明',lv:6,o:{uniform:'pe',scale:0.8,style:'short'}},{n:'體育老師 林老師',lv:10,o:{shirt:'#2a9d8f',pants:'#1d3557',long:true,lower:'long',style:'cap',cap:'#ffffff'}}];
const BB_OPP=[{n:'籃球隊 小胖',lv:1,o:{uniform:'bball',scale:0.8,style:'short'}},{n:'籃球隊 阿凱',lv:3,o:{uniform:'bball',scale:0.8,style:'short'}},{n:'籃球隊長 大偉',lv:6,o:{uniform:'bball',scale:0.86,style:'short'}},{n:'籃球教練',lv:10,o:{shirt:'#1d2a5c',pants:'#1d2a5c',long:true,lower:'long',style:'cap',cap:'#4b2a7b'}}];
const ROPE_OPP=[{n:'三年二班 小美',lv:1,o:{uniform:'summer',scale:0.72,style:'pony',lower:'skirt'}},{n:'跳繩高手 安安',lv:4,o:{uniform:'summer',scale:0.72,style:'bun',lower:'skirt'}},{n:'跳繩校隊 欣欣',lv:8,o:{uniform:'pe',scale:0.74,style:'long'}}];
const KIND={run:{n:'賽跑比賽',d:'一圈 150 公尺',L:RUN_OPP},bball:{n:'投籃大賽',d:'10 球．50 秒',L:BB_OPP},rope:{n:'跳繩比賽',d:'連續跳，比次數',L:ROPE_OPP}};
// ---- 介面 ----
document.body.insertAdjacentHTML('beforeend',`<button id="lvBtn" class="chip"></button>
<div id="battle"><div class="bvs"><div class="bme"><b>你</b><span id="bMeL"></span></div><div class="bmid" id="bInfo"></div><div class="bop"><b id="bOpN"></b><span id="bOpL"></span></div></div>
 <div id="bHud"></div><div id="bBig"></div><div id="bMeter"><div class="z"></div><div class="p"></div><div class="m"></div></div><div id="bRing"><i></i><b></b></div>
 <div id="bCtl"></div><button id="bQuit" class="chip">放棄比賽</button></div>
<div id="bRes"><div class="card"><h1 id="rT"></h1><div id="rL"></div><div class="xpw"><div class="xpl"><span id="rLv"></span><span id="rXp"></span></div><div class="bar xp"><i id="rBar"></i></div></div><div id="rUp"></div>
 <div class="rB"><button class="btn sec" id="rAgain">再挑戰一次</button><button class="btn sec" id="rSk">技能</button><button class="btn" id="rOk">離開</button></div></div></div>
<div id="skills"><div class="card"><h1>技能</h1><p id="skTop"></p><div id="skRows"></div><button class="btn" id="skOk">好了</button></div></div>`);
const $=id=>document.getElementById(id);
function updLv(){const n=needExp(PROF.lv);$('lvBtn').innerHTML=`<b>Lv.${PROF.lv}</b> ${TITLE(PROF.lv)}<span class="xpt">EXP ${PROF.exp} / ${n}</span>${PROF.sp?` <em>技能點 +${PROF.sp}</em>`:''}<i style="width:${Math.round(PROF.exp/n*100)}%"></i>`;}
function xpPop(t){const e=document.createElement('div');e.className='xpPop';e.textContent=t;document.body.appendChild(e);setTimeout(()=>e.remove(),1700);}
function gainExp(n,why){const old={lv:PROF.lv,exp:PROF.exp};let ups=0;PROF.exp+=n;while(PROF.exp>=needExp(PROF.lv)){PROF.exp-=needExp(PROF.lv);PROF.lv++;PROF.sp+=2;ups++;}saveProf();updLv();xpPop(`+${n} EXP${why?'　'+why:''}`);
 if(ups&&!BATTLE)setTimeout(()=>toast(`升級！Lv.${PROF.lv}（${TITLE(PROF.lv)}），獲得 ${ups*2} 個技能點，點左上「Lv」分配`,5),500);return{ups,old};}
updLv();
function buildSkills(){$('skTop').innerHTML=`Lv.${PROF.lv} ${TITLE(PROF.lv)}．勝場 ${PROF.wins}／${PROF.games}．<b>可用技能點：${PROF.sp}</b>（每升一級 +2）`;
 $('skRows').innerHTML=SKILLS.map(s=>{const v=PROF.sk[s.k];return`<div class="skr"><div class="ski">${s.ic}</div><div class="skt"><b>${s.n} <span>Lv.${v}</span></b><small>${s.d}</small><div class="pips">${Array.from({length:SK_MAX},(_,i)=>`<i class="${i<v?'on':''}"></i>`).join('')}</div></div><button class="skp" data-k="${s.k}" ${PROF.sp<1||v>=SK_MAX?'disabled':''}>＋</button></div>`;}).join('');
 $('skRows').querySelectorAll('.skp').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.k;if(PROF.sp<1||PROF.sk[k]>=SK_MAX)return;PROF.sp--;PROF.sk[k]++;saveProf();updLv();buildSkills();}));}
function openSkills(){buildSkills();$('skills').style.display='flex';}
$('lvBtn').addEventListener('click',openSkills);$('skOk').addEventListener('click',()=>{$('skills').style.display='none';});
// ---- 報名台 ----
function signupDesk(x,z,ry,title,col){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry;const tb=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.75,0.6),M('#f2f0ea'));tb.position.y=0.55;tb.castShadow=true;g.add(tb);
 const cl=new THREE.Mesh(new THREE.BoxGeometry(1.62,0.45,0.62),M(col));cl.position.y=0.6;g.add(cl);for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.1,6),M('#888'));p.position.set(s*0.75,1.2,-0.32);g.add(p);}
 const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,0.5),signMat(title,col,'#ffffff',false,0.35));sg.position.set(0,2.05,-0.31);g.add(sg);const sg2=sg.clone();sg2.rotation.y=Math.PI;sg2.position.z=-0.33;g.add(sg2);
 const tr=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.07,0.18,10),GOLD);tr.position.set(0.5,1.05,0);g.add(tr);S.add(g);addCol(x-0.85,z-0.4,x+0.85,z+0.4);}
signupDesk(9.4,-337.4,0,'田徑挑戰賽','#c0392b');signupDesk(21,-337.6,0,'投籃大賽','#4b2a7b');signupDesk(15.2,-219.8,0,'跳繩比賽','#2f8f5b');
function openSignup(kind){const K=KIND[kind];choose(`${K.n}（${K.d}）．你是 Lv.${PROF.lv}`,K.L.map((op,i)=>{const ok=i<=PROF.beat[kind]+1;return{label:ok?`挑戰 ${op.n}（Lv.${op.lv}）${i<=PROF.beat[kind]?'　✓已贏過':''}`:`🔒 ${op.n}（先打贏前一位）`,fn:()=>{if(!ok){toast('先打贏前一位對手才能挑戰喔');return;}startBattle(kind,i);}};}).concat([{label:'看我的技能',fn:openSkills}]));}
addInteract(9.4,-336.4,2.2,'報名田徑挑戰賽',()=>openSignup('run'));addInteract(21,-336.6,2.2,'報名投籃大賽',()=>openSignup('bball'));addInteract(15.2,-218.8,2.2,'報名跳繩比賽',()=>openSignup('rope'));
// ---- 比賽共用 ----
let BATTLE=null;const HIDE_IN_BATTLE=['fx','mapWrap','helpBtn','designBtn','lvBtn','zoomBox','sched'];
function big(t,dur=0.9,cls=''){const b=$('bBig');b.textContent=t;b.className=cls;b.style.opacity=1;b.style.transform='translate(-50%,-50%) scale(1.15)';requestAnimationFrame(()=>{b.style.transform='translate(-50%,-50%) scale(1)';});BATTLE&&(BATTLE.bigT=dur);}
function startBattle(kind,idx){if(PL.veh)exitVehicle();if(PL.sit)standUp();if(DESIGN)closeDesigner();closeChoices();setCarry(null);
 const op=KIND[kind].L[idx];const B={kind,idx,op,phase:'intro',t:0,bigT:0,keys:{}};BATTLE=B;
 B.oc=makeChibi(Object.assign({hair:pick(HAIRS.slice(0,5)),shadow:true},op.o));B.oc.g.rotation.order='YXZ';scene.add(B.oc.g);player.g.rotation.order='YXZ';
 B.back={x:PL.pos.x,z:PL.pos.z,rot:PL.rot,cd:camDist,cp:camPitch};
 $('battle').style.display='block';for(const id of HIDE_IN_BATTLE)$(id).style.visibility='hidden';if(isTouch)$('touch').style.display='none';
 $('bMeL').textContent=`Lv.${PROF.lv}．EXP ${PROF.exp}/${needExp(PROF.lv)}`;$('bOpN').textContent=op.n;$('bOpL').textContent=`Lv.${op.lv}`;$('bInfo').innerHTML=`${KIND[kind].n}<br><small>${KIND[kind].d}</small>`;
 $('bMeter').style.display='none';$('bRing').style.display='none';
 SETUP[kind](B);big('VS',1.4,'vs');}
function endBattle(result,lines){const B=BATTLE;if(!B||B.phase==='end')return;B.phase='end';const op=B.op;
 const gain=result==='win'?40+op.lv*14:result==='draw'?20+op.lv*4:12+op.lv*3;
 PROF.games++;if(result==='win'){PROF.wins++;PROF.beat[B.kind]=Math.max(PROF.beat[B.kind],B.idx);}const GX=gainExp(gain,'比賽'),old=GX.old,ups=GX.ups;SL.show(false);POV=null;
 big(result==='win'?'勝利！':result==='draw'?'平手':'輸了',1.6,result);
 setTimeout(()=>{$('rT').textContent=result==='win'?`🏆 勝利！打贏 ${op.n}`:result==='draw'?'平手！':`再接再厲！${op.n} 贏了`;$('rL').innerHTML=lines.map(l=>`<p>${l}</p>`).join('')+`<p><b>經驗值 +${gain}</b></p>`;
  $('rLv').textContent=`Lv.${PROF.lv} ${TITLE(PROF.lv)}`;$('rXp').textContent=`${PROF.exp} / ${needExp(PROF.lv)}`;const bar=$('rBar');bar.style.transition='none';bar.style.width=(ups?0:old.exp/needExp(old.lv)*100)+'%';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{bar.style.transition='width 1.2s ease';bar.style.width=(PROF.exp/needExp(PROF.lv)*100)+'%';}));
  $('rUp').innerHTML=ups?`<div class="lvup">升級！Lv.${old.lv} → Lv.${PROF.lv}<br><small>獲得 ${ups*2} 個技能點，到「技能」分配</small></div>`:'';$('bRes').style.display='flex';},1500);}
function leaveBattle(again){const B=BATTLE;if(!B)return;SL.show(false);POV=null;scene.remove(B.oc.g);if(B.clean)B.clean();$('bRes').style.display='none';$('battle').style.display='none';$('bCtl').innerHTML='';$('bHud').innerHTML='';
 for(const id of HIDE_IN_BATTLE)$(id).style.visibility='';if(isTouch)$('touch').style.display='block';player.g.rotation.x=0;player.legs.forEach(l=>l.rotation.x=0);player.arms.forEach(a=>{a.rotation.x=0;a.rotation.z=a===player.arms[0]?-0.14:0.14;});
 PL.pos.set(B.back.x,groundY(B.back.x,B.back.z),B.back.z);PL.rot=B.back.rot;PL.vy=0;camDist=B.back.cd;camPitch=B.back.cp;camYaw=PL.rot+Math.PI;const k=B.kind,i=B.idx;BATTLE=null;if(again)startBattle(k,i);}
$('rAgain').addEventListener('click',()=>leaveBattle(true));$('rOk').addEventListener('click',()=>leaveBattle(false));$('rSk').addEventListener('click',openSkills);
$('bQuit').addEventListener('click',()=>{if(BATTLE&&BATTLE.phase!=='end')endBattle('lose',['你放棄了這場比賽']);});
function ctlButtons(list){$('bCtl').innerHTML=list.map(b=>`<button class="bb ${b.sm?'sm':''}" id="${b.id}">${b.t}</button>`).join('');
 for(const b of list){const el=$(b.id);el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId);}catch(_){}el.classList.add('dn');b.down&&b.down();});const up=e=>{el.classList.remove('dn');b.up&&b.up();};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);}}
function battleKey(e,down){const B=BATTLE;if(!B)return;const c=e.code;if(e.repeat)return;
 if(c==='Space'||c==='KeyW'||c==='ArrowUp'||c==='Enter'){down?B.press&&B.press():B.release&&B.release();}
 if((c==='ShiftLeft'||c==='ShiftRight'||c==='KeyE')&&down)B.skill&&B.skill();
 if(c==='Escape'&&down&&B.phase!=='end')endBattle('lose',['你放棄了這場比賽']);}
function placeChar(c,x,y,z,ry){c.g.position.set(x,y,z);c.g.rotation.y=ry;}
function camFollow(dt,yaw,dist,pitch){camYaw=angLerp(camYaw,yaw,Math.min(1,dt*4));camDist+=(dist-camDist)*Math.min(1,dt*3);camPitch+=(pitch-camPitch)*Math.min(1,dt*3);}
// ---- 賽跑 ----
const RX=17.4,RZ=28.4,dsda=a=>Math.hypot(RX*Math.sin(a),RZ*Math.cos(a));let LAP=0;for(let i=0;i<720;i++)LAP+=dsda(i/720*Math.PI*2)*(Math.PI*2/720);
function ellP(a,off){let nx=Math.cos(a)/RX,nz=Math.sin(a)/RZ;const l=Math.hypot(nx,nz);nx/=l;nz/=l;return[TRACK.x+Math.cos(a)*RX+nx*off,TRACK.z+Math.sin(a)*RZ+nz*off,Math.atan2(-Math.sin(a)*RX,Math.cos(a)*RZ)];}
const SETUP={},UPD={};
SETUP.run=B=>{const sk=PROF.sk;B.me={a:0,v:0,vc:5.2+0.22*sk.speed,vmax:7.2+0.32*sk.speed,dist:0,S:100+15*sk.stamina,Smax:100+15*sk.stamina,ex:false,bt:0,cd:0,stun:0};B.o={a:0,v:0,dist:0,react:R(0.15,0.4),seed:R(0,6)};B.ready=false;B.go=false;B.goAt=0;B.rt=0;
 const p=ellP(0,0.9),q=ellP(0,-0.9);PL.pos.set(p[0],0.17,p[1]);PL.rot=p[2];placeChar(B.oc,q[0],0.17,q[1],q[2]);camYaw=PL.rot+Math.PI;camDist=6.5;camPitch=0.25;
 B.me.ph=0;B.me.m=0;B.press=()=>{const me=B.me;if(B.phase==='count'&&B.ready&&!B.go){if(me.stun<=0){me.stun=1.0;big('偷跑！',0.8,'lose');}return;}if(B.phase!=='play'||me.stun>0)return;if(B.rt-(me.lt||-1)<0.08)return;me.lt=B.rt;
  const d=Math.abs(me.m-0.5),hw=runHW();let add,cost,q;if(d<hw*0.4){add=1.1;cost=0.5;q='完美步伐';}else if(d<hw){add=0.6;cost=2;q='好';}else{add=0.15;cost=6;q='步伐亂了';}me.S=Math.max(0,me.S-cost);const cap=me.ex?me.vc*0.85:me.vmax;me.v=Math.min(cap+(me.bt>0?2.2:0),me.v+add);SL.flash(q,d<hw);};
 B.skill=()=>{if(B.phase!=='play'||B.me.cd>0)return;B.me.bt=1.2+0.15*PROF.sk.burst;B.me.cd=Math.max(4,9-0.45*PROF.sk.burst);B.me.v+=1.5;big('衝刺！',0.5,'sk');};
 ctlButtons([{id:'bSk',t:'衝刺',sm:true,down:()=>B.skill()},{id:'bTap',t:'衝！',down:()=>B.press()}]);
 $('bHud').innerHTML=`<div class="hl"><span>你</span><div class="bar"><i id="hMe" style="background:#ffd166"></i></div><span id="hMeD"></span></div><div class="hl"><span>對手</span><div class="bar"><i id="hOp" style="background:#8ecae6"></i></div><span id="hOpD"></span></div>
  <div class="hl"><span>體力</span><div class="bar"><i id="hSt" style="background:#7bd389"></i></div><span id="hSp"></span></div><div class="hs"><span id="hT">0.00 秒</span><span id="hCd"></span></div><div class="tip">白線左右滑動，<b>在中間按「衝！」</b>是完美步伐、加速最多；亂按會掉體力。超過巡航速度也會掉體力，最後再「衝刺」！（鍵盤：空白鍵／Shift）</div>`;};
UPD.run=(B,dt)=>{const sk=PROF.sk,me=B.me,o=B.o;if(B.phase==='count'||B.phase==='play'){me.ph+=dt*(1.5+0.24*Math.max(me.v,2.4));me.m=tri(me.ph);SL.show(true);SL.set(me.m,runHW());}else SL.show(false);me.vc=5.2+0.22*sk.speed;me.vmax=7.2+0.32*sk.speed;
 if(B.phase==='count'){B.t2=(B.t2||0)+dt;if(B.t2>0.2&&!B.s1){B.s1=1;big('各就各位',1.2);}if(B.t2>1.6&&!B.ready){B.ready=true;big('預備…',2.5);B.goAt=B.t2+R(0.9,2.0);}if(B.ready&&B.t2>=B.goAt&&!B.go){B.go=true;B.phase='play';big('砰！',0.7,'go');me.v=1.5+0.35*sk.burst;}}
 if(me.stun>0)me.stun-=dt;
 if(B.phase==='play'){B.rt+=dt;me.v=Math.max(me.stun>0?0:2.4,me.v-1.6*dt);if(me.bt>0){me.bt-=dt;}if(me.cd>0)me.cd-=dt;
  if(me.v>me.vc)me.S-=(me.v-me.vc)*5*dt;else me.S=Math.min(me.Smax,me.S+8*(1+0.1*sk.stamina)*dt);if(me.S<=0){me.S=0;me.ex=true;}if(me.ex&&me.S>me.Smax*0.25)me.ex=false;if(me.ex)me.v=Math.min(me.v,me.vc*0.85);
  me.dist+=me.v*dt;me.a+=me.v/dsda(me.a)*dt;
  if(o.react>0)o.react-=dt;else{const prog=o.dist/LAP;const tgt=(4.8+0.32*B.op.lv)*(1+0.04*Math.sin(B.rt*0.8+o.seed))+(prog>0.72?0.55+0.05*B.op.lv:0);o.v+=clamp(tgt-o.v,-3*dt,3*dt);o.dist+=o.v*dt;o.a+=o.v/dsda(o.a)*dt;}
  if(me.dist>=LAP||o.dist>=LAP){const win=me.dist>=LAP&&(me.dist-LAP)/Math.max(me.v,0.1)>=(o.dist-LAP)/Math.max(o.v,0.1);const t=B.rt-(win?(me.dist-LAP)/Math.max(me.v,0.1):0);
   if(win&&(!PROF.best.run||t<PROF.best.run))PROF.best.run=+t.toFixed(2);
   endBattle(win?'win':'lose',win?[`你的成績：${t.toFixed(2)} 秒`,`${B.op.n} 還差 ${Math.max(0,LAP-o.dist).toFixed(1)} 公尺`,`個人最佳：${PROF.best.run} 秒`]:[`${B.op.n}：${B.rt.toFixed(2)} 秒`,`你還差 ${Math.max(0,LAP-me.dist).toFixed(1)} 公尺`,'提示：升級「速度」「耐力」，最後一段再衝刺']);}}
 if(B.phase==='end'){me.a+=me.v/dsda(me.a)*dt;o.a+=o.v/dsda(o.a)*dt;}
 const p=ellP(me.a,0.9),q=ellP(o.a,-0.9);PL.pos.set(p[0],0.17,p[1]);PL.rot=p[2];player.g.position.copy(PL.pos);player.g.rotation.set(B.phase==='play'?0.12:0,PL.rot,0);
 placeChar(B.oc,q[0],0.17,q[1],q[2]);B.oc.g.rotation.x=B.phase==='play'?0.12:0;
 if(B.phase==='play'||B.phase==='end'){animWalk(player,Math.max(0.1,me.v),dt);player.arms[0].rotation.x*=1.6;player.arms[1].rotation.x*=1.6;animWalk(B.oc,Math.max(0.1,o.v),dt);B.oc.arms[0].rotation.x*=1.6;B.oc.arms[1].rotation.x*=1.6;if(B.phase==='end'){me.v*=Math.pow(0.3,dt);o.v*=Math.pow(0.3,dt);}}
 else{for(const c of[player,B.oc]){c.legs[0].rotation.x=-0.5;c.legs[1].rotation.x=0.4;c.arms[0].rotation.x=0.5;c.arms[1].rotation.x=-0.5;}if(B.ready){player.g.rotation.x=0.35;B.oc.g.rotation.x=0.35;}}
 camFollow(dt,PL.rot+Math.PI+0.25,6.2,0.22);
 if($('hMe')){$('hMe').style.width=Math.min(100,me.dist/LAP*100)+'%';$('hOp').style.width=Math.min(100,o.dist/LAP*100)+'%';$('hMeD').textContent=`${Math.min(LAP,me.dist).toFixed(0)}m`;$('hOpD').textContent=`${Math.min(LAP,o.dist).toFixed(0)}m`;
  $('hSt').style.width=(me.S/me.Smax*100)+'%';$('hSt').style.background=me.ex?'#e76f51':'#7bd389';$('hSp').textContent=`${(me.v*3.6).toFixed(0)} km/h`;$('hT').textContent=`${B.rt.toFixed(2)} 秒`;$('hCd').textContent=me.cd>0?`衝刺冷卻 ${me.cd.toFixed(1)}`:'衝刺可用';
  const bs=$('bSk');if(bs)bs.classList.toggle('off',me.cd>0);}};
const runHW=()=>0.11+0.008*PROF.sk.focus;
// ---- 投籃大賽 ----
const BBC={z:-346.5,E:new THREE.Vector3(33.92,3.05,-346.5),W:new THREE.Vector3(8.08,3.05,-346.5),TH:[-1.2,-0.6,0,0.6,1.2],D:[4.6,5.2,5.7,5.2,4.6]};
function bbSpot(i,east){const th=BBC.TH[i],d=BBC.D[i];const r=east?BBC.E:BBC.W;return[r.x+(east?-1:1)*Math.cos(th)*d,r.z+Math.sin(th)*d];}
SETUP.bball=B=>{const mk=c=>{const m=new THREE.Mesh(new THREE.SphereGeometry(0.12,14,10),M(c));m.castShadow=true;scene.add(m);return m;};
 B.me={shot:0,score:0,res:[],charging:false,mt:0,fly:null,wait:0};B.o={shot:0,score:0,next:R(1.5,3),fly:null,res:[]};B.time=50;B.bm=mk('#e8732f');B.bo=mk('#e8732f');B.clean=()=>{scene.remove(B.bm);scene.remove(B.bo);};
 const s=bbSpot(0,true);PL.pos.set(s[0],0.17,s[1]);PL.rot=Math.atan2(BBC.E.x-s[0],BBC.E.z-s[1]);const t=bbSpot(0,false);placeChar(B.oc,t[0],0.17,t[1],Math.atan2(BBC.W.x-t[0],BBC.W.z-t[1]));camYaw=PL.rot+Math.PI;camDist=5.2;camPitch=0.3;
 B.press=()=>{const me=B.me;if(B.phase!=='play'||me.fly||me.wait>0||me.shot>=10)return;const m=bbMeter(me.mt),hw=bbHW(me.shot),g=0.5,d=Math.abs(m-g);
  const[q,p]=d<hw*0.4?['完美！',1]:d<hw?['好球',0.85]:d<hw*2?[m<0.5?'偏左':'偏右',0.25]:[m<0.5?'太左了':'太右了',0.03];const make=rnd()<p;const money=me.shot%2===1;SL.flash(q,make);
  const from=B.bm.position.clone();const to=BBC.E.clone();if(!make){const dx=to.x-PL.pos.x,dz=to.z-PL.pos.z,l=Math.hypot(dx,dz),sg=m<0.5?-1:1;to.x+=(-dz/l)*sg*R(0.32,0.55);to.z+=(dx/l)*sg*R(0.32,0.55);}me.fly={t:0,from,to,make,money,q};big(q,0.6,make?'go':'lose');player.arms[0].rotation.x=player.arms[1].rotation.x=-2.8;};
 ctlButtons([{id:'bShot',t:'投！',down:()=>B.press()}]);
 $('bHud').innerHTML=`<div class="sc"><div><small>你</small><b id="sMe">0</b></div><div><small>剩餘時間</small><b id="sT">50</b></div><div><small>對手</small><b id="sOp">0</b></div></div><div class="dots" id="dMe"></div><div class="dots op" id="dOp"></div>
  <div class="tip">白線左右滑動，停在<b style="color:#7bd389">正中間</b>時按「投！」。偏左偏右球就會往那邊歪。每個點投兩球，第二顆紅球算 2 分。（鍵盤：空白鍵）</div>`;};
const bbMeter=t=>tri(t*Math.max(0.6,1.4-0.065*PROF.sk.focus));
const bbHW=shot=>Math.max(0.035,0.07+0.009*PROF.sk.shoot-(BBC.D[Math.min(4,Math.floor(shot/2))]-4.6)*0.012);
function bbFly(F,ball,dt,onDone){F.t+=dt;const T=0.75;if(F.t<T){const k=F.t/T;ball.position.lerpVectors(F.from,F.to,k);ball.position.y+=Math.sin(k*Math.PI)*1.6;}
 else if(F.t<T+0.8){const k=(F.t-T)/0.8;ball.position.set(F.to.x+(F.make?0:(F.to.x>20?-1:1)*k*1.2),Math.max(0.3,F.to.y-k*k*3.4+(k>0.75?Math.abs(Math.sin(k*20))*0.3*(1-k):0)),F.to.z+(F.make?0:k*0.8));if(!F.counted&&F.t>T){F.counted=true;onDone(true);}}
 else{onDone(false);return true;}return false;}
UPD.bball=(B,dt)=>{const me=B.me,o=B.o;if(B.phase==='count'){B.t2=(B.t2||0)+dt;for(const[k,s]of[[0.2,'3'],[1.0,'2'],[1.8,'1']])if(B.t2>k&&!B['c'+s]){B['c'+s]=1;big(s,0.7);}if(B.t2>2.6){B.phase='play';big('開始！',0.7,'go');}}
 if(B.phase==='play'){B.time=Math.max(0,B.time-dt);const rdy=!me.fly&&me.wait<=0&&me.shot<10;if(rdy)me.mt+=dt;SL.show(rdy);if(rdy)SL.set(bbMeter(me.mt),bbHW(me.shot));if(me.wait>0){me.wait-=dt;if(me.wait<=0){const s=bbSpot(Math.floor(me.shot/2),true);PL.pos.set(s[0],0.17,s[1]);PL.rot=Math.atan2(BBC.E.x-s[0],BBC.E.z-s[1]);}}
  if(me.fly){if(bbFly(me.fly,B.bm,dt,c=>{if(c){if(me.fly.make){me.score+=me.fly.money?2:1;}me.res.push(me.fly.make?(me.fly.money?2:1):0);}})){me.fly=null;me.shot++;player.arms[0].rotation.x=player.arms[1].rotation.x=0;if(me.shot<10&&me.shot%2===0)me.wait=0.5;}}
  else if(me.wait>0)B.bm.position.set(PL.pos.x+Math.sin(PL.rot)*0.4,0.3+Math.abs(Math.sin((B.rt||0)*7))*0.45,PL.pos.z+Math.cos(PL.rot)*0.4);else handBall(B.bm);B.rt=(B.rt||0)+dt;B.bm.material=me.shot%2===1?M('#e63946'):M('#e8732f');
  if(o.fly){if(bbFly(o.fly,B.bo,dt,c=>{if(c){if(o.fly.make)o.score+=o.fly.money?2:1;o.res.push(o.fly.make?(o.fly.money?2:1):0);}})){o.fly=null;o.shot++;B.oc.arms[0].rotation.x=B.oc.arms[1].rotation.x=0;if(o.shot<10&&o.shot%2===0){const t=bbSpot(o.shot/2,false);placeChar(B.oc,t[0],0.17,t[1],Math.atan2(BBC.W.x-t[0],BBC.W.z-t[1]));}}}
  else{const c=B.oc.g.position;B.bo.position.set(c.x+Math.sin(B.oc.g.rotation.y)*0.35,0.3+Math.abs(Math.sin(B.rt*6.5))*0.45,c.z+Math.cos(B.oc.g.rotation.y)*0.35);o.next-=dt;
   if(o.next<=0&&o.shot<10&&B.time>0){o.next=46/10*R(0.75,1.1)-1.55;const lv=B.op.lv;const make=rnd()<Math.min(0.92,0.3+0.06*lv);const to=BBC.W.clone();if(!make){to.x+=R(-0.4,0.4);to.z+=R(-0.45,0.45);}o.fly={t:0,from:new THREE.Vector3(c.x,1.5,c.z),to,make,money:o.shot%2===1};B.oc.arms[0].rotation.x=B.oc.arms[1].rotation.x=-2.8;}}
  if(rdy){player.arms[0].rotation.x=player.arms[1].rotation.x=-2.4;}
  if((me.shot>=10||B.time<=0)&&!me.fly&&(o.shot>=10||B.time<=0)&&!o.fly){const r=me.score>o.score?'win':me.score===o.score?'draw':'lose';if(me.score>PROF.best.bball)PROF.best.bball=me.score;endBattle(r,[`比數 ${me.score} : ${o.score}`,`你投進 ${me.res.filter(x=>x).length} 球（${me.shot} 次出手）`,`個人最佳：${PROF.best.bball} 分`].concat(r==='lose'?['提示：升級「投籃」「專注」，綠色區域會變大、白線變慢']:[]));}}
 placeChar(player,PL.pos.x,0.17,PL.pos.z,PL.rot);PL.pos.y=0.17;if(!me.charging&&!me.fly){player.legs[0].rotation.x*=0.8;player.legs[1].rotation.x*=0.8;}
 if(B.phase!=='intro')povTo(BBC.E);else camFollow(dt,PL.rot+Math.PI+0.35,5.4,0.3);
 if($('sMe')){$('sMe').textContent=me.score;$('sOp').textContent=o.score;$('sT').textContent=Math.ceil(B.time);const dots=(r,n)=>Array.from({length:10},(_,i)=>`<i class="${i<r.length?(r[i]?'in':'out'):i===n?'cur':''} ${i%2?'money':''}"></i>`).join('');$('dMe').innerHTML='你 '+dots(me.res,me.shot);$('dOp').innerHTML='對手 '+dots(o.res,o.shot);}};
// ---- 跳繩比賽 ----
SETUP.rope=B=>{const C={x:8.6,z:-218.4};B.C=C;B.me={n:0,jt:0,jT:0,phi:Math.PI*0.6,w:4.0,prev:0};B.rec=Math.round(10+B.op.lv*7+R(-3,4));
 PL.pos.set(C.x,0.17,C.z);PL.rot=Math.PI;placeChar(B.oc,C.x+3.4,0.17,C.z-2.2,-0.9);
 B.turn=[0,1].map(i=>{const c=makeChibi({hair:pick(HAIRS.slice(0,5)),uniform:'summer',scale:0.72,lower:pick(['short','skirt'])});placeChar(c,C.x+(i?2.7:-2.7),0.17,C.z,i?-Math.PI/2:Math.PI/2);scene.add(c.g);return c;});
 const pts=[];for(let i=0;i<=28;i++){const x=-2.5+i*5/28;pts.push(new THREE.Vector3(x,-Math.sin(Math.PI*i/28)*1.0,0));}B.rope=new THREE.Group();B.rope.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0xe74c3c})));
 const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),28,0.018,5,false),M('#e74c3c'));B.rope.add(tube);B.rope.position.set(C.x,1.05,C.z);scene.add(B.rope);
 B.clean=()=>{scene.remove(B.rope);for(const c of B.turn)scene.remove(c.g);};camYaw=Math.PI+0.35;camDist=6;camPitch=0.18;
 B.me.phi=Math.PI*1.1;B.me.done=0;
 B.press=()=>{const me=B.me;if(B.phase!=='play'||me.jt>0)return;me.jT=0.42+0.03*PROF.sk.jump;me.jt=me.jT;const s=ropeS(me.phi),dtc=s/me.w,win=ropeWin(),rev=Math.round(me.phi/(Math.PI*2));
  if(Math.abs(dtc)<win&&me.done!==rev){me.done=rev;me.n++;SL.flash(Math.abs(dtc)<win*0.4?'完美':'好',true);gainRopeFx(B);}else ropeFail(B,dtc<0?'跳太早了':'太晚了');};
 ctlButtons([{id:'bJump',t:'跳！',down:()=>B.press()}]);
 $('bHud').innerHTML=`<div class="sc"><div><small>你</small><b id="rN">0</b></div><div><small>${B.op.n} 的紀錄</small><b>${B.rec}</b></div><div><small>個人最佳</small><b>${PROF.best.rope}</b></div></div><div class="tip">白線跟著繩子走，<b>白線到正中間（繩子甩到腳下）</b>時按「跳！」，太早或太晚都會被絆到。超過對手紀錄就贏了，越後面繩子越快。（鍵盤：空白鍵）</div>`;};
UPD.rope=(B,dt)=>{const me=B.me;if(B.phase==='count'){B.t2=(B.t2||0)+dt;for(const[k,s]of[[0.2,'3'],[1.0,'2'],[1.8,'1']])if(B.t2>k&&!B['c'+s]){B['c'+s]=1;big(s,0.7);}if(B.t2>2.6){B.phase='play';big('開始！',0.7,'go');}}
 if(B.phase==='play'||B.phase==='count'){const w=B.phase==='play'?me.w:2.2;const prev=me.phi;me.phi+=w*dt;if(B.phase==='play'){me.w=Math.min(11,4.0+me.n*0.11*(1-0.05*PROF.sk.focus));
   const s=ropeS(me.phi),rev=Math.round(me.phi/(Math.PI*2));if(s>0&&s/me.w>ropeWin()&&me.done!==rev)ropeFail(B,'被繩子絆到了');}else me.done=Math.round(me.phi/(Math.PI*2));}
 if(B.phase==='count'||B.phase==='play'){SL.show(true);SL.set(0.5+ropeS(me.phi)/(Math.PI*2),ropeWin()*me.w/(Math.PI*2));}else SL.show(false);
 B.rope.rotation.x=me.phi;
 let y=0.17;if(me.jt>0){me.jt-=dt;const k=1-Math.max(0,me.jt)/me.jT;y+=4*(0.42+0.035*PROF.sk.jump)*k*(1-k);player.legs[0].rotation.x=player.legs[1].rotation.x=-0.35;}else if(B.phase!=='end'){player.legs[0].rotation.x*=0.7;player.legs[1].rotation.x*=0.7;}
 PL.pos.set(B.C.x,y,B.C.z);placeChar(player,B.C.x,y,B.C.z,Math.PI);for(const[i,c]of B.turn.entries()){c.arms[1].rotation.x=-1.2+Math.sin(me.phi)*0.9;c.arms[1].rotation.z=(i?1:-1)*Math.cos(me.phi)*0.4;}
 B.oc.head.rotation.y=Math.sin(B.t*0.8)*0.3;camFollow(dt,Math.PI+0.35,6,0.18);
 if($('rN'))$('rN').textContent=me.n;};
const ropeS=phi=>{const p=((phi%(Math.PI*2))+Math.PI*2)%(Math.PI*2);return p>Math.PI?p-Math.PI*2:p;};const ropeWin=()=>0.13+0.012*PROF.sk.jump;
function gainRopeFx(B){const me=B.me;if(me.n===B.rec+1)big('超越紀錄！',0.9,'go');else if(me.n%10===0)big(`${me.n}！`,0.5);}
function ropeFail(B,why){const me=B.me;if(B.phase!=='play')return;const win=me.n>B.rec;if(me.n>PROF.best.rope)PROF.best.rope=me.n;SL.flash(why,false);endBattle(win?'win':'lose',[`${why}！你連續跳了 ${me.n} 下`,`${B.op.n} 的紀錄是 ${B.rec} 下`,`個人最佳：${PROF.best.rope} 下`].concat(win?[]:['提示：升級「彈跳」「專注」，判定時間更寬、繩子加速變慢']));player.legs[0].rotation.x=-0.8;}
function updateBattle(dt){const B=BATTLE;if(!B)return;B.t+=dt;if(B.bigT>0){B.bigT-=dt;if(B.bigT<=0)$('bBig').style.opacity=0;}
 if(B.phase==='intro'){if(B.t>1.5){B.phase='count';}}UPD[B.kind](B,dt);
 player.g.visible=true;if(player.umb)player.umb.visible=false;}
// =====================================================================
//  共用「左右滑動、停在中間」計量條＋經驗值提示＋自由投籃（面向籃框的視角）
// =====================================================================
document.body.insertAdjacentHTML('beforeend',`<div id="slider"><div class="sz"></div><div class="sp"></div><div class="sc0"></div><div class="sm"></div><b id="slQ"></b></div>
<div id="aimCtl"><button class="chip" id="aimX">取消</button><button class="bb" id="aimGo">投！</button></div>`);
const SL={el:$('slider'),show(v){this.el.style.display=v?'block':'none';if(!v)$('slQ').style.opacity=0;},
 set(m,hw){const z=this.el.querySelector('.sz'),p=this.el.querySelector('.sp');z.style.left=((0.5-hw)*100)+'%';z.style.width=(hw*200)+'%';p.style.left=((0.5-hw*0.4)*100)+'%';p.style.width=(hw*80)+'%';this.el.querySelector('.sm').style.left=(clamp(m,0,1)*100)+'%';},
 flash(q,good){const e=$('slQ');e.textContent=q;e.className=good?'g':'b';e.style.opacity=1;clearTimeout(this.ft);this.ft=setTimeout(()=>{e.style.opacity=0;},700);}};
const tri=x=>{const p=((x%2)+2)%2;return p<1?p:2-p;};
let AIM=null,POV=null;
function povTo(target){const dx=target.x-PL.pos.x,dz=target.z-PL.pos.z,l=Math.hypot(dx,dz)||1,fx=dx/l,fz=dz/l;
 POV={from:new THREE.Vector3(PL.pos.x-fx*0.25,PL.pos.y+1.6*AV.h,PL.pos.z-fz*0.25),look:new THREE.Vector3(target.x,target.y-0.2,target.z)};}
function handBall(b){b.position.set(PL.pos.x+Math.sin(PL.rot)*0.6,PL.pos.y+1.25*AV.h,PL.pos.z+Math.cos(PL.rot)*0.6);}
function aimHW(d){return clamp(0.075+0.009*PROF.sk.shoot-Math.max(0,d-3)*0.006,0.03,0.2);}
function startAim(hoop,mode){if(AIM||PL.veh||PL.sit)return;const ball=mode==='gym'?BALL:(CARRY&&CARRY.mesh);if(!ball)return;
 AIM={hoop,mode,ph:R(0,2),fly:null,ball,d:Math.hypot(hoop.x-PL.pos.x,hoop.z-PL.pos.z)};if(mode==='carry'&&ball.parent===player.arms[1]){player.arms[1].remove(ball);scene.add(ball);}PL.rot=Math.atan2(hoop.x-PL.pos.x,hoop.z-PL.pos.z);if(mode==='gym')BALL.userData.fall=null;
 SL.show(true);$('aimCtl').style.display='flex';if(isTouch)$('touch').style.display='none';toast('白線左右滑動，停在正中間就會進！（點「投！」或按 E／空白鍵）',3.5);}
function endAim(){AIM=null;POV=null;SL.show(false);$('aimCtl').style.display='none';if(isTouch&&!BATTLE&&!DESIGN)$('touch').style.display='block';player.arms[0].rotation.x=player.arms[1].rotation.x=0;}
function aimStop(){const A=AIM;if(!A||A.fly)return;const m=tri(A.ph),hw=aimHW(A.d),d=Math.abs(m-0.5);
 const[q,p,xp]=d<hw*0.4?['完美！',1,5]:d<hw?['好球',0.85,3]:d<hw*2?[m<0.5?'偏左了':'偏右了',0.25,1]:[m<0.5?'太左了':'太右了',0.03,1];const make=rnd()<p;SL.flash(q,make);
 const from=A.ball.position.clone();
 const to=new THREE.Vector3(A.hoop.x,A.hoop.y,A.hoop.z);if(!make){const dx=to.x-PL.pos.x,dz=to.z-PL.pos.z,l=Math.hypot(dx,dz)||1,s=m<0.5?-1:1;to.x+=(-dz/l)*s*R(0.32,0.55);to.z+=(dx/l)*s*R(0.32,0.55);}
 A.fly={t:0,from,to,make,xp:make?xp:1,T:0.6+A.d*0.05};player.arms[0].rotation.x=player.arms[1].rotation.x=-2.8;}
$('aimGo').addEventListener('pointerdown',e=>{e.preventDefault();aimStop();});$('aimX').addEventListener('click',()=>{if(AIM&&!AIM.fly){if(AIM.mode==='carry'&&AIM.ball.parent!==player.arms[1]){player.arms[1].add(AIM.ball);AIM.ball.position.set(0,-0.62,0.08);}endAim();}});
function updateAim(dt){const A=AIM;player.g.position.copy(PL.pos);player.g.rotation.set(0,PL.rot,0);player.legs[0].rotation.x*=0.8;player.legs[1].rotation.x*=0.8;
 povTo(A.hoop);
 if(!A.fly){A.ph+=dt*Math.max(0.55,1.3-0.06*PROF.sk.focus);SL.set(tri(A.ph),aimHW(A.d));player.arms[0].rotation.x=player.arms[1].rotation.x=-2.5;
  handBall(A.ball);
  const[ix,iy]=inputVec();if(Math.hypot(ix,iy)>0.6){$('aimX').click();}return;}
 const F=A.fly;F.t+=dt;const b=A.ball;
 if(F.t<F.T){const k=F.t/F.T;b.position.lerpVectors(F.from,F.to,k);b.position.y+=Math.sin(k*Math.PI)*(1.4+A.d*0.08);}
 else if(F.t<F.T+0.9){const k=(F.t-F.T)/0.9;if(!F.said){F.said=1;toast(F.make?'唰！進球了！':'噹～沒進',1.6);gainExp(F.xp,F.make?'投進':'練習');if(F.make&&A.mode==='carry')WALLET.made=(WALLET.made||0)+1;}
  const dx=F.to.x-PL.pos.x,dz=F.to.z-PL.pos.z,l=Math.hypot(dx,dz)||1;b.position.set(F.to.x-dx/l*k*(F.make?0.4:1.6),Math.max(0.3,F.to.y-k*k*3.2+(k>0.7?Math.abs(Math.sin(k*18))*0.35*(1-k):0)),F.to.z-dz/l*k*(F.make?0.4:1.6));}
 else if(A.mode==='gym'){BALL.userData.fall={p:b.position.clone(),vy:0};endAim();}
 else{const k=Math.min(1,(F.t-F.T-0.9)/0.5);const hand=new THREE.Vector3(PL.pos.x,PL.pos.y+0.8,PL.pos.z);b.position.lerp(hand,k);if(k>=1){player.arms[1].add(b);b.position.set(0,-0.62,0.08);endAim();}}}
// =====================================================================
//  學務主任：上課時在校園巡邏，被看到沒待在教室就扣一張榮譽卡
// =====================================================================
const DIR={path:[[0,-200],[10.6,-203],[10.6,-211],[-24,-211],[0,-211],[24,-211],[26.7,-214],[26.7,-252],[22,-255.8],[0,-255.8],[0,-263],[0,-272],[-11,-281],[-11,-295],[8,-295],[8,-281],[0,-272],[0,-263],[0,-255.8],[-12.5,-252],[-12.5,-236],[0,-226],[0,-218],[0,-211],[10.6,-211],[10.6,-203]],wi:1,state:'walk',t:0,cd:0,pause:0,f:0};
{const c=makeChibi({shirt:'#ffffff',pants:'#1b263b',long:true,lower:'long',style:'short',hair:'#3a3a3a',skin:'#e3b08b',face:0});c.g.position.set(0,0.16,-200);scene.add(c.g);DIR.c=c;
 const tie=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.22,0.02),M('#c0392b'));tie.position.set(0,1.27,0.112);c.g.add(tie);const gl=new THREE.Mesh(new THREE.TorusGeometry(0.075,0.012,4,12),M('#222'));
 for(const s of[-1,1]){const g2=gl.clone();g2.position.set(s*0.045,1.6,0.13);g2.scale.setScalar(0.42);c.g.add(g2);}const wh=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.08,8),M('#c0c4c8'));wh.position.set(0,-0.6,0.06);c.arms[1].add(wh);
 const t=tex(64,64,(g,W,H)=>{g.fillStyle='#e63946';g.beginPath();g.arc(32,32,30,0,7);g.fill();g.fillStyle='#fff';g.font='900 46px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('!',32,35);},false);
 DIR.bang=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false}));DIR.bang.scale.set(0.6,0.6,1);DIR.bang.position.set(0,2.35,0);DIR.bang.visible=false;c.g.add(DIR.bang);}
const DIR_IT={x:0,z:-200,r:1.6,label:'跟學務主任打招呼',fn:()=>{if(SCHED.phase==='class')say('學務主任：上課時間了，還不快回教室！',3);else say(pick(['學務主任：同學好，下課記得多喝水。','學務主任：走廊不要奔跑喔！','學務主任：今天的榮譽卡拿到幾張啦？']),3);}};INTERACT.push(DIR_IT);
function dirSafe(){if(PL.sit||BATTLE)return true;const x=PL.pos.x,z=PL.pos.z;if(PL.pos.y<-1)return true;if(!(x>-52&&x<120&&z<-186&&z>-412))return true;
 for(const cr of classrooms)if(x>cr.x1&&x<cr.x2&&z>CZ&&z<BZ2)return true;if(x>28.5&&x<41&&z>-256&&z<-216)return true;if(x>5&&x<25&&z>-319&&z<-307)return true;return false;}
const DIR_RAY=new THREE.Raycaster();
function dirSees(){const c=DIR.c.g.position;const a=new THREE.Vector3(c.x,1.4+liftDyn(c.x,c.z),c.z),b=new THREE.Vector3(PL.pos.x,PL.pos.y+1.2,PL.pos.z);const d=a.distanceTo(b);if(d>9)return false;
 const dir=b.clone().sub(a).normalize();const fx=Math.sin(DIR.c.g.rotation.y),fz=Math.cos(DIR.c.g.rotation.y);if(DIR.state!=='alert'&&dir.x*fx+dir.z*fz<-0.2&&d>3)return false;
 DIR_RAY.set(a,dir);DIR_RAY.far=d;return DIR_RAY.intersectObjects(blockers,false).length===0;}
function updateDirector(dt,time){const D=DIR,c=D.c,g=c.g;D.f++;const cls=SCHED.phase==='class'&&(CLASS_LEN-SCHED.t)>15;if(D.cd>0)D.cd-=dt;
 DIR_IT.x=g.position.x;DIR_IT.z=g.position.z;
 if(D.state==='alert'){D.t+=dt;const dx=PL.pos.x-g.position.x,dz=PL.pos.z-g.position.z,d=Math.hypot(dx,dz);g.rotation.y=Math.atan2(dx,dz);
  if(d>1.4){const st=Math.min(d-1.4,2.3*dt);g.position.x+=dx/d*st;g.position.z+=dz/d*st;animWalk(c,2.3,dt);}c.arms[1].rotation.x=-2.5;
  if(dirSafe()){D.state='walk';D.bang.visible=false;D.cd=8;c.arms[1].rotation.x=0;toast('（呼…躲回教室了，學務主任沒抓到）',2.5);}
  else if(D.t>2.4){D.state='walk';D.bang.visible=false;D.cd=30;c.arms[1].rotation.x=0;
   if(WALLET.cards>0){WALLET.cards--;say('學務主任：上課時間怎麼在外面晃？扣一張榮譽卡！快回教室！',4);toast(`被學務主任抓到了，榮譽卡 -1（剩 ${WALLET.cards} 張）`,4);}
   else{WALLET.warn=(WALLET.warn||0)+1;say('學務主任：上課時間怎麼在外面？你沒有榮譽卡可以扣，先記一次警告！',4);toast(`被學務主任抓到了！記警告一次（共 ${WALLET.warn} 次）`,4);}}
  return;}
 const t=D.path[D.wi];const dx=t[0]-g.position.x,dz=t[1]-g.position.z,d=Math.hypot(dx,dz);
 if(D.pause>0){D.pause-=dt;c.legs[0].rotation.x*=0.8;c.legs[1].rotation.x*=0.8;c.head.rotation.y=Math.sin(time*1.2)*0.8;}
 else if(d<0.1){D.wi=(D.wi+1)%D.path.length;D.pause=rnd()<0.4?R(1,2.5):0;}
 else{const sp=1.3,st=Math.min(d,sp*dt);g.position.x+=dx/d*st;g.position.z+=dz/d*st;g.rotation.y=angLerp(g.rotation.y,Math.atan2(dx,dz),Math.min(1,dt*6));animWalk(c,sp,dt);c.head.rotation.y*=0.9;}
 c.arms[1].rotation.x=Math.sin(time*0.7)>0.95?-2.6:c.arms[1].rotation.x*0.9;
 if(cls&&D.cd<=0&&D.f%6===0&&!dirSafe()&&dirSees()){D.state='alert';D.t=0;D.bang.visible=true;say('學務主任：那邊那位同學！現在是上課時間！',2.4);}}
// 下課吵雜聲
function updateChatter(){if(!AC||!ST.sound)return;if(!AG.chat){const s=AC.createBufferSource();s.buffer=noiseBuf(false);s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1100;f.Q.value=1.4;const g=AC.createGain();g.gain.value=0;s.connect(f);f.connect(g);g.connect(AG.master);s.start();AG.chat=g;AG.chatF=f;}
 const d=Math.hypot(PL.pos.x,PL.pos.z+232);const v=SCHED.phase==='break'?0.16*clamp(1-d/70,0,1)*(0.6+0.4*Math.random()):0;AG.chat.gain.setTargetAtTime(v,AC.currentTime,0.25);AG.chatF.frequency.setTargetAtTime(900+Math.random()*700,AC.currentTime,0.1);}
function updateSchoolLife(dt,time){updateSched(dt);if(schoolGroup.visible)updateKids(dt,time);updateLesson(dt);updateGarden(dt,time);updateChatter();if(subT>0){subT-=dt;if(subT<=0)subEl.style.display='none';}
 const nearSch=PL.pos.x>-60&&PL.pos.x<60&&PL.pos.z<-170&&PL.pos.z>-420;
 if(nearSch){const m=Math.max(0,Math.ceil(SCHED.t)),mm=Math.floor(m/60),ss=String(m%60).padStart(2,'0');const ph=SCHED.phase==='class'?`第${SCHED.n}節 上課中`:`第${SCHED.n}節下課`;
  const txt=`${ph}　${mm}:${ss}｜零用錢 ${WALLET.money} 元｜榮譽卡 ${WALLET.cards}${WALLET.books.length?'｜借書 '+WALLET.books.length+' 本':''}`;if(schedEl.dataset.t!==txt){schedEl.dataset.t=txt;schedEl.textContent=txt;}schedEl.style.display='block';}else schedEl.style.display='none';}
