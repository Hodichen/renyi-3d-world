/* 三重漫遊 — 09-people.js
 * 人物管理：行人、狗、老師
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  行人
// =====================================================================
const PED_SEGS=[];
for(const[a,b]of MAIN_L)PED_SEGS.push([-6.2,a+0.5,-6.2,b-0.5]);for(const[a,b]of MAIN_R)PED_SEGS.push([10.8,a+0.5,10.8,b-0.5]);
for(const c of[BI_Z,FU_Z,FH_Z]){const o=c===BI_Z?5.5:5;PED_SEGS.push([-130,c-o,-10,c-o],[-130,c+o,-10,c+o]);}
PED_SEGS.push([16,BI_Z-5.5,jxW(BI_Z)-8,BI_Z-5.5],[16,BI_Z+5.5,83,BI_Z+5.5],[16,TH_Z-5.5,83,TH_Z-5.5],[16,TH_Z+5.5,83,TH_Z+5.5]);
PED_SEGS.push([-130,-174.5,-10,-174.5],[16,-174.5,jxW(-174)-8,-174.5],[-130,-185,jxW(-185)-8,-185]);
PED_SEGS.push([JA_X-6,BI_Z+6,JA_X-6,ZE-3],[JA_X+6,BI_Z+6,JA_X+6,ZE-3]);
{const W=-(JX_HW+2.2),E=JX_HW+2.2;for(const[o,a,b]of[[W,ZMIN+10,-190],[W,-120,40],[E,ZMIN+10,-60]]){const p=LJ(o,a),q=LJ(o,b);PED_SEGS.push([p[0],p[1],q[0],q[1]]);}}
for(const a of ALLEYS)PED_SEGS.push([-12,a.z+R(-0.6,0.6),-120,a.z+R(-0.6,0.6)]);
PED_SEGS.push([WH_X-2.8,66,WH_X-2.8,ZE-3],[20,-168,52,-168],[20,-142,52,-142],[20,-168,20,-142],[58,-308,68,-348]);
const peds=[];
function addPed(seg,opt){const c=makeChibi(Object.assign({bag:rnd()<0.2?pick(['#e63946','#1d3557','#2a9d8f','#f4a261']):null,umbrella:rnd()<0.75?pick(['#f28482','#84a59d','#f6bd60','#b8c0ff','#2d3142','#e8e8e8','#3a6ea5']):null},opt||{}));
 const L=Math.hypot(seg[2]-seg[0],seg[3]-seg[1]);const p={c,seg,L,t:rnd()*L,dir:rnd()<.5?1:-1,sp:R(1.0,1.5),pause:0,lat:0,latV:0,lat0:R(-0.5,0.5),umbRain:rnd()<0.8,umbDay:rnd()<0.12};
 scene.add(c.g);peds.push(p);return p;}
{const total=PED_SEGS.reduce((a,s)=>a+Math.hypot(s[2]-s[0],s[3]-s[1]),0);for(const s of PED_SEGS){const L=Math.hypot(s[2]-s[0],s[3]-s[1]);const n=Math.max(1,Math.round(L/total*72));for(let i=0;i<n;i++)addPed(s);}}
const idlers=[];
function idle(x,z,ry,opt){const c=makeChibi(opt);c.g.position.set(x,groundY(x,z),z);c.g.rotation.y=ry;scene.add(c.g);idlers.push(c);return c;}
idle(10,-160,0,{hair:'#d9d9d6',style:'bun'});idle(24.4,-149,Math.PI/2,{hair:'#8a8a88'});idle(24.4,-156,Math.PI/2,{});idle(8.2,-190.5,Math.PI,{shirt:'#1d3557',pants:'#1d3557',style:'cap',cap:'#1d3557'});
{const gp=window.GUARD_POS;idle(gp[0],gp[1],Math.atan2(JXN.x,JXN.z)+Math.PI,{shirt:'#1d3557',pants:'#1d3557',style:'cap',cap:'#1d3557',lower:'long'});}

// =====================================================================
//  狗狗（貴賓、柴犬、米克斯、柯基、黃金獵犬、雪納瑞…），每一隻都有主人用牽繩牽著
// =====================================================================
const DOG_COLS=[['#a8502e','#8f4124'],['#e0a46a','#c98c56'],['#f2eee6','#e0d8ca'],['#2a2624','#1c1918'],['#9a9590','#827d78'],['#c97b45','#ab6338'],['#efd9b4','#dcc296']];
function fluffGeo(r,k,sx=1,sy=1,sz=1,x=0,y=0,z=0){const g=new THREE.IcosahedronGeometry(r,1);const p=g.attributes.position;
 for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);const h=Math.sin(X*91.7+Y*47.3+Z*23.1+k*13.7)*43758.5453;const n=1+0.2*((h-Math.floor(h))-0.5);p.setXYZ(i,X*n*sx+x,Y*n*sy+y,Z*n*sz+z);}
 g.computeVertexNormals();return g;}
function mergeSame(list){const parts=list.map(g=>g.index?g.toNonIndexed():g);let n=0;for(const q of parts)n+=q.attributes.position.count;const P=new Float32Array(n*3),N=new Float32Array(n*3);let o=0;
 for(const q of parts){P.set(q.attributes.position.array,o*3);N.set(q.attributes.normal.array,o*3);o+=q.attributes.position.count;}const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(P,3));G2.setAttribute('normal',new THREE.BufferAttribute(N,3));G2.computeBoundingSphere();return G2;}
const DOGG={body:mergeSame([fluffGeo(.17,1,1,.92,1.45,0,.34,0),fluffGeo(.14,2,1.05,1,1,0,.41,.17),fluffGeo(.12,6,1,.9,1,0,.36,-.18)]),
 head:mergeSame([fluffGeo(.13,3,1,.95,1),fluffGeo(.095,4,1,.9,1,0,.12,-.02),fluffGeo(.065,8,.95,.8,1.25,0,-.045,.11)]),
 ears:mergeSame([fluffGeo(.075,5,.62,1.35,.85,-.125,-.07,-.01),fluffGeo(.075,7,.62,1.35,.85,.125,-.07,-.01)]),
 face:mergeSame([xg(new THREE.SphereGeometry(.026,8,6),0,-.03,.195),xg(new THREE.SphereGeometry(.018,6,5),-.052,.025,.105),xg(new THREE.SphereGeometry(.018,6,5),.052,.025,.105)]),
 leg:mergeSame([xg(new THREE.CylinderGeometry(.048,.042,.2,6),0,-.1,0),fluffGeo(.058,9,1,.8,1.1,0,-.215,.01)]),
 tail:mergeSame([xg(new THREE.CylinderGeometry(.02,.025,.14,5),0,.07,0),fluffGeo(.07,10,1,1,1,0,.17,0)]),
 collar:new THREE.TorusGeometry(.088,.014,5,14),tag:new THREE.SphereGeometry(.02,6,4)};
const DOGM={};function dogMat(c){return DOGM[c]||(DOGM[c]=new THREE.MeshPhongMaterial({color:c,flatShading:true,shininess:4,specular:0x111111}));}
const DOG_EYE=new THREE.MeshPhongMaterial({color:0x111111,shininess:90,specular:0x888888});
function makePoodle(ci){const[c1,c2]=DOG_COLS[ci%DOG_COLS.length];const F=dogMat(c1),F2=dogMat(c2);const g=new THREE.Group(),body=new THREE.Group();g.add(body);
 const add=(geo,mat,par,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;par.add(m);return m;};
 add(DOGG.body,F,body);const head=new THREE.Group();head.position.set(0,.54,.25);body.add(head);add(DOGG.head,F,head);add(DOGG.ears,F2,head);add(DOGG.face,DOG_EYE,head);
 const col=add(DOGG.collar,M(pick(['#e63946','#3a86ff','#ffbe0b','#2a9d8f','#e98fb4'])),body,0,.46,.2);col.rotation.x=Math.PI/2+0.55;add(DOGG.tag,GOLD,body,0,.385,.265);
 const legs=[];for(const[x,z]of[[-.085,.15],[.085,.15],[-.085,-.16],[.085,-.16]]){const p=new THREE.Group();p.position.set(x,.27,z);body.add(p);add(DOGG.leg,F,p);legs.push(p);}
 const tail=new THREE.Group();tail.position.set(0,.42,-.27);body.add(tail);add(DOGG.tail,F,tail);tail.rotation.x=-0.55;
 g.scale.setScalar(R(0.95,1.15));return{g,body,head,legs,tail,ph:rnd()*6,sit:0,x:0,z:0,h:0,ex:0,name:'貴賓狗',breed:'poodle'};}
// 短毛犬：依品種參數組合（以頂點顏色合併）
const BREEDS={
 shiba:{name:'柴犬',c1:'#d08a45',c2:'#f6ead6',ears:'up',tail:'curl',size:1.05,len:1.0,leg:1.0,snout:1.0},
 mix:{name:'米克斯',c1:'#c99a5a',c2:'#e8d2a8',ears:'semi',tail:'straight',size:1.15,len:1.1,leg:1.15,snout:1.1},
 mixblack:{name:'米克斯',c1:'#2a2622',c2:'#8a6a4a',ears:'up',tail:'straight',size:1.2,len:1.1,leg:1.2,snout:1.15},
 corgi:{name:'柯基',c1:'#d9893f',c2:'#f8f2e6',ears:'big',tail:'none',size:1.05,len:1.3,leg:0.55,snout:1.0},
 golden:{name:'黃金獵犬',c1:'#d9a75e',c2:'#e8c58a',ears:'flop',tail:'plume',size:1.45,len:1.15,leg:1.15,snout:1.2},
 schnauzer:{name:'雪納瑞',c1:'#7d7d79',c2:'#e3e3dd',ears:'flop',tail:'stub',size:1.0,len:1.0,leg:1.0,snout:1.15,beard:true}};
function makeDog(kind){if(kind==='poodle')return makePoodle(RI(0,6));const B=BREEDS[kind];const g=new THREE.Group(),body=new THREE.Group();g.add(body);const VM=CHIBI_M;
 const LL=0.2*B.leg,P=LL+0.045,len=B.len;const Sp=(r,w=12,h=8)=>new THREE.SphereGeometry(r,w,h);
 const bg=vcMerge([[xg(Sp(.15),0,P+.08,0,1,.88,1.55*len),B.c1],[xg(Sp(.12),0,P+.04,.02,.9,.7,1.3*len),B.c2],[xg(Sp(.12),0,P+.1,.17*len,1,1.05,1),B.c2],[xg(new THREE.CylinderGeometry(.08,.1,.18,10),0,P+.2,.24*len),B.c1]]);
 const bm=new THREE.Mesh(bg,VM);bm.castShadow=true;body.add(bm);
 const head=new THREE.Group();head.position.set(0,P+.31,.3*len);body.add(head);const sn=B.snout;
 const hp=[[Sp(.12),B.c1],[xr(new THREE.CylinderGeometry(.055,.07,.13*sn,10),Math.PI/2,0,0,0,-.035,.1+.065*sn),B.c2],[xg(Sp(.025,8,6),0,-.025,.16+.13*sn),'#151515'],[xg(Sp(.018,6,5),-.05,.03,.1),'#151515'],[xg(Sp(.018,6,5),.05,.03,.1),'#151515'],[xg(Sp(.05,8,6),0,-.08,.06,1.2,.6,1.2),B.c2]];
 if(B.beard)hp.push([xg(Sp(.06,8,6),0,-.09,.15+.06*sn,1,1.2,1.2),B.c2],[xg(new THREE.BoxGeometry(.13,.025,.04),0,.07,.1),B.c2]);
 for(const s of[-1,1]){if(B.ears==='up'||B.ears==='big'){const k=B.ears==='big'?1.5:1;hp.push([xr(new THREE.ConeGeometry(.045*k,.11*k,4),0,0,-s*0.25,s*.065,.12+.03*k,-.01),B.c1]);}
  else if(B.ears==='semi')hp.push([xr(new THREE.ConeGeometry(.045,.1,4),0.7,0,-s*0.3,s*.07,.12,.02),B.c1]);
  else hp.push([xg(Sp(.05,8,6),s*.11,-.03,-.01,.45,1.4,.9),B.c1]);}
 const hm=new THREE.Mesh(vcMerge(hp),VM);hm.castShadow=true;head.add(hm);
 const lgeo=vcMerge([[xg(new THREE.CylinderGeometry(.045,.04,LL,8),0,-LL/2,0),B.c1],[xg(Sp(.048,8,6),0,-LL,.012,1,.8,1.2),B.c2]]);
 const legs=[];for(const[x,z]of[[-.08,.17*len],[.08,.17*len],[-.08,-.17*len],[.08,-.17*len]]){const p=new THREE.Group();p.position.set(x,P,z);body.add(p);const m=new THREE.Mesh(lgeo,VM);m.castShadow=true;p.add(m);legs.push(p);}
 const tail=new THREE.Group();tail.position.set(0,P+.13,-.24*len);body.add(tail);
 if(B.tail==='curl'){const t=new THREE.Mesh(vcMerge([[xr(new THREE.TorusGeometry(.065,.03,6,12,Math.PI*1.6),0,Math.PI/2,0,0,.07,0),B.c1]]),VM);tail.add(t);}
 else if(B.tail==='plume'){const t=new THREE.Mesh(vcMerge([[xr(new THREE.ConeGeometry(.05,.3,8),-0.4,0,0,0,.1,-.08),B.c2]]),VM);tail.add(t);tail.rotation.x=0.6;}
 else if(B.tail==='straight'){const t=new THREE.Mesh(vcMerge([[xr(new THREE.ConeGeometry(.03,.22,6),-0.5,0,0,0,.08,-.05),B.c1]]),VM);tail.add(t);}
 else if(B.tail==='stub'){const t=new THREE.Mesh(vcMerge([[xg(Sp(.035,6,5),0,.02,0),B.c1]]),VM);tail.add(t);}
 const col=new THREE.Mesh(DOGG.collar,M(pick(['#e63946','#3a86ff','#ffbe0b','#2a9d8f'])));col.position.set(0,P+.2,.24*len);col.rotation.x=Math.PI/2+0.4;col.scale.setScalar(1.05);body.add(col);
 g.scale.setScalar(B.size*R(0.95,1.05));return{g,body,head,legs,tail,ph:rnd()*6,sit:0,x:0,z:0,h:0,ex:0,name:B.name,breed:kind,collarY:P+.2,collarZ:.24*len};}
function animDog(d,sp,dt,time){const s=Math.min(1,sp/1.2);d.ph+=dt*(4+sp*7);const a=Math.sin(d.ph)*0.62*s;
 d.sit+=((sp<0.08?1:0)-d.sit)*Math.min(1,dt*3);const si=d.sit;
 d.legs[0].rotation.x=a+0.38*si;d.legs[3].rotation.x=a-0.95*si;d.legs[1].rotation.x=-a+0.38*si;d.legs[2].rotation.x=-a-0.95*si;
 d.body.rotation.x=-0.38*si;d.body.position.y=Math.abs(Math.sin(d.ph))*0.025*s-0.05*si+(d.ex>0?Math.abs(Math.sin(time*11))*0.12:0);
 d.tail.rotation.z=Math.sin(time*(d.ex>0?22:12)+d.ph)*0.6;d.head.rotation.x=si>0.5?Math.sin(time*0.7+d.ph)*0.15:0.12;d.head.rotation.y=si>0.5?Math.sin(time*0.45+d.ph)*0.5:0;if(d.ex>0)d.ex-=dt;}
const DOGS=[];const LEASH_M=new THREE.LineBasicMaterial({color:0x8b1e24});
function newLeash(){const lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(30),3));const l=new THREE.Line(lg,LEASH_M);l.frustumCulled=false;scene.add(l);return l;}
{const order=['poodle','shiba','mix','corgi','poodle','golden','schnauzer','mixblack','poodle','shiba','mix'];
 const cand=peds.filter(p=>p.seg[1]>-186&&p.seg[3]>-186&&p.L>25).sort(()=>rnd()-0.5);const used=[];
 for(const p of cand){if(DOGS.length>=order.length)break;const mx=(p.seg[0]+p.seg[2])/2,mz=(p.seg[1]+p.seg[3])/2;if(used.some(([x,z])=>Math.hypot(x-mx,z-mz)<26))continue;used.push([mx,mz]);
  const d=makeDog(order[DOGS.length]);scene.add(d.g);p.dog=d;p.sp=Math.min(p.sp,1.15);d.owner=p;d.leash=newLeash();d.x=p.c.g.position.x;d.z=p.c.g.position.z;DOGS.push(d);}}
function leashTo(d,cc,hold){d.leash.visible=false;return;const c=cc.g;const th=c.rotation.y,fx=Math.sin(th),fz=Math.cos(th),lx=-Math.cos(th),lz=Math.sin(th);const sc=c.scale.y;
 const hx=c.position.x+(lx*0.33+fx*0.14)*sc,hy=c.position.y+0.56*sc,hz=c.position.z+(lz*0.33+fz*0.14)*sc;const s=d.g.scale.x;
 const cyY=d.collarY!==undefined?d.collarY:0.45,czO=d.collarZ!==undefined?d.collarZ:0.2;const cx=d.x+Math.sin(d.h)*czO*s,cy=d.g.position.y+(cyY+d.body.position.y)*s,cz=d.z+Math.cos(d.h)*czO*s;
 const L=Math.hypot(cx-hx,cy-hy,cz-hz),sag=Math.max(0,1.5-L)*0.35;const a=d.leash.geometry.attributes.position;
 for(let i=0;i<10;i++){const t=i/9;a.setXYZ(i,hx+(cx-hx)*t,hy+(cy-hy)*t-Math.sin(Math.PI*t)*sag,hz+(cz-hz)*t);}a.needsUpdate=true;if(hold)cc.arms[0].rotation.x=-0.45;}
function updateDog(p,sp,dt,time){const d=p.dog,c=p.c.g;const th=c.rotation.y,fx=Math.sin(th),fz=Math.cos(th),lx=-Math.cos(th),lz=Math.sin(th);
 if(frame%20===0||d.side===undefined){const px=c.position.x,pz=c.position.z,gl=groundY(px+lx*0.5,pz+lz*0.5),gr=groundY(px-lx*0.5,pz-lz*0.5),g0=groundY(px,pz);const okL=gl>=g0-0.02,okR=gr>=g0-0.02;d.side=okL&&!okR?1:(!okL&&okR?-1:(d.side||1));if(!okL&&!okR)d.side=0;}
 const sd=d.side*0.42,tx=c.position.x+lx*sd-fx*0.15,tz=c.position.z+lz*sd-fz*0.15;const dx=tx-d.x,dz=tz-d.z,dd=Math.hypot(dx,dz);let ds=0;
 if(dd>0.03){ds=Math.min(dd*3.5,Math.max(sp*1.3,0.6),3.5);const st=Math.min(dd,ds*dt);d.x+=dx/dd*st;d.z+=dz/dd*st;}
 if(ds>0.25)d.h=angLerp(d.h,Math.atan2(dx,dz),Math.min(1,dt*8));else d.h=angLerp(d.h,th,Math.min(1,dt*2));
 d.g.position.set(d.x,groundY(d.x,d.z),d.z);d.g.rotation.y=d.h;d.g.visible=true;d.leash.visible=false;animDog(d,ds>0.25?ds:0,dt,time);leashTo(d,p.c,true);}
// 站著聊天的主人＋牽著的狗（公園、巷口）
const IDLE_DOGS=[];
function idlePair(x,z,ry,kind,opt){const c=idle(x,z,ry,opt);const d=makeDog(kind);const lx=-Math.cos(ry),lz=Math.sin(ry);d.x=x+lx*0.7+Math.sin(ry)*0.3;d.z=z+lz*0.7+Math.cos(ry)*0.3;d.h=ry+R(-0.6,0.6);d.g.position.set(d.x,groundY(d.x,d.z),d.z);d.g.rotation.y=d.h;d.sit=1;scene.add(d.g);d.leash=newLeash();d.owner=c;IDLE_DOGS.push(d);return d;}
idlePair(36,-167.0,Math.PI*0.75,'shiba',{shirt:'#e98fb4',pants:'#3d405b',style:'bun',hair:'#4a3526'});
idlePair(-20.6,ALLEYS[1].z+0.2,Math.PI/2,'poodle',{shirt:'#9bc1bc',pants:'#5c4d3c',hair:'#8a8a88',style:'short'});
idlePair(24.6,-141.6,Math.PI*0.4,'corgi',{shirt:'#3a76d6',pants:'#2d3142',style:'cap',cap:'#ffffff'});
{const VEST={shirt:'#ff7a1a',pants:'#3d405b',lower:'long',long:true};for(const[o,z,ry]of[[0.6,-332,1],[-1.8,-340,-2],[1.4,-302,2.5],[-0.8,-284,0.4],[2.0,-372,-1.2]]){const p=LJ(o,z);idle(p[0],p[1],ry,Object.assign({helmet:pick(['#f2c12e','#ffffff','#f2c12e'])},VEST));}
 const fp=LJ(-(JX_HW+1.0),-262);const fm=idle(fp[0],fp[1],Math.atan2(JXN.x,JXN.z),Object.assign({helmet:'#ffffff'},VEST));fm.arms[1].rotation.x=-2.4;const fl=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.3,0.02),M('#e63946'));fl.position.set(0,-0.75,0.2);fm.arms[1].add(fl);}
// =====================================================================
//  學務處的老師們（十張隔板辦公桌、主任、走動的組長）＋地下室器材室老師
// =====================================================================
const OFFICE=new THREE.Group();scene.add(OFFICE);const OSTAFF=[];
{const outfits=[{shirt:'#f4f1ea',pants:'#2d3142',style:'short',hair:'#1d1712',long:true},{shirt:'#c9ada7',pants:'#3d405b',style:'long',hair:'#3a2a1e',long:true,lower:'skirt'},{shirt:'#9bc1bc',pants:'#22577a',style:'bun',hair:'#2b2119'},
  {shirt:'#e0c46c',pants:'#2d3142',style:'pony',hair:'#4a3526',lower:'long'},{shirt:'#7d8fb3',pants:'#2d3142',style:'short',hair:'#2b2119',long:true},{shirt:'#f4a261',pants:'#5c4d3c',style:'long',hair:'#1d1712'},{shirt:'#ffffff',pants:'#1b263b',style:'short',hair:'#8a8a88',long:true}];
 OFFICE_DESKS.forEach(([x,z,ry,boss],i)=>{if(i===3)return;const c=makeChibi(Object.assign({indoor:true,shadow:false,lower:'long'},boss?{shirt:'#ffffff',pants:'#1b263b',style:'short',hair:'#8a8a88',long:true}:outfits[i%outfits.length]));poseSit(c,false);c.arms[0].rotation.x=c.arms[1].rotation.x=-1.1;
  c.g.position.set(x,0.22,z-0.08);c.g.rotation.y=ry;OFFICE.add(c.g);c.mode=boss?'boss':i===6?'phone':'type';OSTAFF.push(c);
  if(c.mode==='phone'){const ph=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.2,0.05),M('#222'));ph.position.set(0,-0.6,0.05);c.arms[1].add(ph);}});
 const w=makeChibi({indoor:true,shadow:false,shirt:'#2a9d8f',pants:'#2d3142',style:'short',hair:'#1d1712',long:true,lower:'long'});w.g.position.set(14,0.16,-309.2);OFFICE.add(w.g);w.mode='walk';w.path=[[14,-309.2],[14,-317],[6.4,-317.6],[14,-317],[14,-308.8],[11,-308.6]];w.wi=1;w.wait=0;
 const papers=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.04,0.22),M('#fafafa'));papers.position.set(0,-0.6,0.12);w.arms[0].add(papers);OSTAFF.push(w);
 const eq=makeChibi({indoor:true,shadow:false,shirt:'#2f8f5b',pants:'#1d2a5c',style:'cap',cap:'#1d2a5c',long:false,lower:'long'});eq.g.position.set(21,STAIR.yBot,-324.1);eq.g.rotation.y=0;OFFICE.add(eq.g);eq.mode='idle';OSTAFF.push(eq);
 const wh=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.015,4,8),M('#c0c4c8'));wh.position.set(0,-0.6,0.08);eq.arms[1].add(wh);}
function updateOffice(dt,time,camP){const v=Math.hypot(camP.x-15,camP.z+316)<60;OFFICE.visible=v;if(!v)return;
 for(const c of OSTAFF){if(c.mode==='type'){c.arms[0].rotation.x=-1.12+Math.sin(time*17+c.phase*5)*0.07;c.arms[1].rotation.x=-1.12+Math.sin(time*15+c.phase*3+1)*0.07;c.head.rotation.x=0.1+Math.sin(time*0.6+c.phase)*0.04;c.head.rotation.y=Math.sin(time*0.25+c.phase*2)>0.92?0.5:0;}
  else if(c.mode==='phone'){c.arms[1].rotation.x=-2.6;c.arms[1].rotation.z=0.55;c.arms[0].rotation.x=-1.0+Math.sin(time*2)*0.2;c.head.rotation.y=Math.sin(time*0.8)*0.3;}
  else if(c.mode==='boss'){c.head.rotation.y=Math.sin(time*0.35)*0.6;c.arms[0].rotation.x=-1.0;c.arms[1].rotation.x=-1.25+Math.sin(time*1.3)*0.15;}
  else if(c.mode==='idle'){c.head.rotation.y=Math.sin(time*0.5)*0.5;}
  else if(c.mode==='walk'){if(c.wait>0){c.wait-=dt;c.legs[0].rotation.x*=.8;c.legs[1].rotation.x*=.8;continue;}const t=c.path[c.wi];const dx=t[0]-c.g.position.x,dz=t[1]-c.g.position.z,d=Math.hypot(dx,dz);
   if(d<0.05){c.wi=(c.wi+1)%c.path.length;c.wait=R(1,4);continue;}const st=Math.min(d,1.0*dt);c.g.position.x+=dx/d*st;c.g.position.z+=dz/d*st;c.g.rotation.y=Math.atan2(dx,dz);animWalk(c,1,dt);c.arms[0].rotation.x=-0.7;}}}

// =====================================================================
//  教室與操場
// =====================================================================
const UNIF=[{shirt:'#ffffff',pants:'#22577a'},{shirt:'#ffffff',pants:'#9b2c3a'}];
const schoolGroup=new THREE.Group();scene.add(schoolGroup);
for(const cr of classrooms){const u=pick(UNIF);
 for(const[si,[sx,sz]]of cr.seats.entries()){if(si===11){cr.empty=[sx,sz];continue;}const k=makeChibi({hair:pick(HAIRS.slice(0,5)),shirt:u.shirt,pants:u.pants,scale:0.72,indoor:true,shadow:false,cls:true,...(rnd()<0.5?{style:pick(['long','bun','pony']),lower:'skirt'}:{style:'short',lower:'short'}),uniform:'summer'});poseSit(k,false);k.arms[0].rotation.x=k.arms[1].rotation.x=-0.9;
  k.g.position.set(sx,0.2,sz);k.g.rotation.y=-Math.PI/2;schoolGroup.add(k.g);k.raise=0;k.next=R(2,12);cr.kids.push(k);k.seat=[sx,sz];k.state='seat';}
 const t=makeChibi({shirt:pick(['#f4a261','#9bc1bc','#c9ada7','#6a4c93']),pants:'#2d3142',indoor:true,shadow:false,cls:true,style:pick(['long','short','bun']),long:true});
 t.g.position.set(cr.x1+1.0,0.33,cr.zc);schoolGroup.add(t.g);t.tz=cr.zc;t.mode='walk';t.timer=3;cr.teacher=t;
 for(const dx of[3.5,7]){const f=new THREE.Group();f.add(new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.15,8),M('#ddd')));for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(1.1,.02,.16),M('#e8e8e8'));b.position.x=.55;const p=new THREE.Group();p.rotation.y=i*Math.PI*2/3;p.add(b);f.add(p);}
  f.position.set(cr.x1+dx,3.25,cr.zc);schoolGroup.add(f);cr.fans.push(f);}}
const peKids=[];
for(let i=0;i<10;i++){const k=makeChibi({hair:pick(HAIRS.slice(0,5)),shirt:'#ffffff',pants:'#22577a',scale:0.72,lower:'short',style:pick(['short','short','long','bun','pony'])});k.ang=i/10*Math.PI*2+R(-.1,.1);k.sp=R(0.12,0.16);k.g.position.y=0.17;scene.add(k.g);peKids.push(k);}
const peTeacher=makeChibi({shirt:'#2a9d8f',pants:'#1d3557',long:true,style:'cap',cap:'#ffffff'});peTeacher.g.position.set(TRACK.x,0.17,TRACK.z+8);scene.add(peTeacher.g);

