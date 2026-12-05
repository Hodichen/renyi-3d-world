/* 三重漫遊 — 08-vehicles.js
 * 車輛管理：車輛、GLB 車模、交通
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  車輛
// =====================================================================
const G_WHEEL=new THREE.CylinderGeometry(.33,.33,.24,14);G_WHEEL.rotateZ(Math.PI/2);
const G_SWHEEL=new THREE.CylinderGeometry(.25,.25,.12,12);G_SWHEEL.rotateZ(Math.PI/2);
const G_BWHEEL=new THREE.TorusGeometry(.33,.03,6,18);G_BWHEEL.rotateY(Math.PI/2);
const HEAD_M=new THREE.MeshBasicMaterial({color:0xd8d6cc}),TAIL_M=new THREE.MeshBasicMaterial({color:0x7a1a1e});
const CAR_COLS=['#f0f0ee','#c4c7cb','#1f2328','#7b8188','#8b1e24','#1f3b63','#f0f0ee','#3d4a3d','#b9a58a','#e2e2e2'];

function makeScooter(color){const g=new THREE.Group();const bm=M(color);
 const parts=[[.46,.42,1.1,0,.55,-.15,bm],[.38,.1,.6,0,.32,.2,M('#2a2a2a')],[.48,.85,.14,0,.72,.56,bm],[.4,.12,.72,0,.84,-.28,M('#202020')],[.7,.05,.05,0,1.18,.5,M('#333')],[.18,.12,.08,0,1.0,.64,HEAD_M],[.24,.08,.06,0,.75,-.72,TAIL_M]];
 for(const[w,h,d,x,y,z,m]of parts){const p=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);p.position.set(x,y,z);p.castShadow=true;g.add(p);}
 const wheels=[];for(const z of[.62,-.62]){const w=new THREE.Mesh(G_SWHEEL,M('#1b1b1b'));w.position.set(0,.25,z);g.add(w);wheels.push(w);}
 return {g,wheels,type:'scooter',hl:.95,hw:.35,max:12,wr:.25,seat:[0,.5,-.22],lf:.7,lh:1.0,_v52Fallback:[...g.children]};}
function makeBike(color){const g=new THREE.Group();const fm=new THREE.MeshStandardMaterial({color,roughness:.35,metalness:.4}),dk=M('#1b1b1b'),cr=new THREE.MeshStandardMaterial({color:'#c9ced2',roughness:.25,metalness:.8});
 const tube=(a,b,r,m)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),L=A.distanceTo(B);const t=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,8),m);t.position.copy(A).add(B).multiplyScalar(.5);t.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),B.clone().sub(A).normalize());t.castShadow=true;g.add(t);return t;};
 const BB=[0,.34,-.02],ST=[0,.86,-.2],HT=[0,.9,.36],HB=[0,.62,.42],RA=[0,.33,-.55],FA=[0,.33,.55];
 tube(BB,ST,.022,fm);tube(BB,HB,.026,fm);tube(ST,HT,.02,fm);tube(HB,[0,.98,.33],.02,fm);tube(BB,RA,.015,fm);tube(ST,RA,.014,fm);tube(HB,FA,.016,cr);
 tube([0,.86,-.2],[0,.96,-.23],.014,cr);const sd=new THREE.Mesh(new THREE.BoxGeometry(.13,.05,.26),dk);sd.position.set(0,.98,-.24);g.add(sd);
 tube([-.27,1.0,.3],[.27,1.0,.3],.014,cr);for(const s of[-1,1])tube([s*.2,1.0,.3],[s*.27,1.0,.3],.02,dk);
 const fr=new THREE.Mesh(new THREE.TorusGeometry(.36,.018,4,16,Math.PI*0.75),fm);fr.rotation.y=Math.PI/2;fr.rotation.x=Math.PI*0.12;fr.position.set(0,.33,-.55);g.add(fr);
 const ff=fr.clone();ff.rotation.x=Math.PI*0.13+0.2;ff.position.set(0,.33,.55);g.add(ff);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.1,.012,4,14),cr);ring.rotation.y=Math.PI/2;ring.position.set(.05,.34,-.02);g.add(ring);
 tube([.05,.34,-.02],[.05,.33,-.55],.006,dk);
 const basket=new THREE.Mesh(new THREE.BoxGeometry(.34,.22,.28),new THREE.MeshLambertMaterial({color:'#8a9096',wireframe:false}));basket.position.set(0,.88,.55);g.add(basket);
 const wheels=[];const TY=new THREE.TorusGeometry(.33,.028,6,24),RM=new THREE.TorusGeometry(.3,.012,4,24),SP=new THREE.BoxGeometry(.006,.6,.006);
 for(const z of[.55,-.55]){const w=new THREE.Group();const t=new THREE.Mesh(TY,dk);t.rotation.y=Math.PI/2;w.add(t);const r=new THREE.Mesh(RM,cr);r.rotation.y=Math.PI/2;w.add(r);for(let k=0;k<8;k++){const sp=new THREE.Mesh(SP,cr);sp.rotation.x=k*Math.PI/8;w.add(sp);}
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.08,8),cr);hub.rotation.z=Math.PI/2;w.add(hub);w.position.set(0,.33,z);g.add(w);wheels.push(w);}
 return {g,wheels,type:'bike',hl:.85,hw:.3,max:5.5,wr:.33,seat:[0,.62,-.3],lf:.6,lh:.9,_v52Fallback:[...g.children],_v52Variant:Math.random()<.5?0:1};}

/* V52: CC0 GLB vehicle visuals; native Three.js r128 GLTFLoader (no extra decoder).
 * Real motor scooter https://cdn.3dassets.dev/assets/15431/v1/model.glb
 * Japanese-city commuter bicycles 30073 + 30074, CC0 1.0.
 * Vehicle physics, RIG, carRigUpdate and E-key logic remain unchanged.
 * If asset CDN is unavailable, preserve original hand-built vehicle meshes.
 */
const V52_ASSET_SOURCES={
 scooter:'https://cdn.3dassets.dev/assets/15431/v1/model.glb',
 bicycleGreen:'https://cdn.3dassets.dev/assets/30073/v1/model.glb',
 bicycleRed:'https://cdn.3dassets.dev/assets/30074/v1/model.glb'
};
const V52_ASSETS={scooter:null,bicycleGreen:null,bicycleRed:null,ready:0,failed:0};
function v52TemplateFor(v){
 if(v.type==='scooter')return V52_ASSETS.scooter;
 if(v.type==='bike')return v._v52Variant?V52_ASSETS.bicycleRed:V52_ASSETS.bicycleGreen;
 return null;
}

/* V54 physics geometry correction: CC0 commuter-bicycle wheels were authored
 * in the YZ plane (axle X), although the frame runs along X. Spin wheel
 * geometry 90 degrees around local Y, then the existing frame rotation
 * orients both upright wheel planes along the street.
 */
const V54_GROUND_TOL=.025;
const V54_DEBUG={bikesCorrected:0,aligned:0,fallingLifted:0};
function v54TerrainUnderWheels(v){
 const half=v.type==='bike'?.54:v.type==='scooter'?.66:0;
 if(!half)return groundY(v.pos.x,v.pos.z);
 const dx=Math.sin(v.h||0)*half,dz=Math.cos(v.h||0)*half;
 // Both tire contact patches must clear the higher nearby curb/sidewalk.
 return Math.max(groundY(v.pos.x,v.pos.z),
  groundY(v.pos.x+dx,v.pos.z+dz),groundY(v.pos.x-dx,v.pos.z-dz));
}
function v54SnapVehicleToGround(v,bodyOnly=false){
 if(!v||!v._v52Installed||!v._v52Visual)return;
 v.g.updateMatrixWorld(true);
 const bb=new THREE.Box3().setFromObject(v._v52Visual);
 if(!Number.isFinite(bb.min.y))return;
 const surface=v54TerrainUnderWheels(v)+V54_GROUND_TOL;
 const delta=surface-bb.min.y;
 if(Math.abs(delta)<.007)return;
 if(bodyOnly){
  const scale=new THREE.Vector3();v.g.getWorldScale(scale);
  v._v52Visual.position.y+=delta/Math.max(.05,Math.abs(scale.y));
 }else{
  v.g.position.y+=delta;
  if(v._v50FallUntil>time)V54_DEBUG.fallingLifted++;
 }
 V54_DEBUG.aligned++;
}
function v54WheelGroundTick(frame){
 // Impact tilting can put tire bottoms under the pavement: correct only
 // nearby moving/fallen bikes, with sparse checks for parked bikes.
 const focus=PL.veh?PL.veh.pos:PL.pos;
 for(const v of vehicles){
  if(!v._v52Installed||!v.g.visible||
      Math.abs(v.pos.x-focus.x)>64||Math.abs(v.pos.z-focus.z)>64)continue;
  const fallen=v._v50FallUntil>time;
  if(!fallen&&Math.abs(v.speed)<.08&&frame%24!==0)continue;
  v54SnapVehicleToGround(v);
 }
}

function v52SetupVehicle(v){
 if(!v||v._v52Installed||!(v.type==='bike'||v.type==='scooter'))return;
 const prototype=v52TemplateFor(v);if(!prototype)return;
 const body=prototype.clone(true);
 if(v.type==='bike'){
  for(const key of ['wheel-rear','wheel-front']){
   const pivot=body.getObjectByName(key);
   if(!pivot)continue;
   // Source GLB wheel plane is YZ despite bike frame running along X.
   // Rotate the wheel mesh, NOT its pivot (which must remain at axle height).
   for(const wheelMesh of pivot.children)wheelMesh.rotation.y+=Math.PI/2;
  }
  V54_DEBUG.bikesCorrected++;
 }
 // GLBs use metres +Y; some bicycles are authored lengthwise on X.
 body.updateMatrixWorld(true);
 let bb=new THREE.Box3().setFromObject(body),sz=bb.getSize(new THREE.Vector3());
 const v53LengthOnX=sz.x>sz.z*1.3;
 // The CC0 bicycle's front axle is at +X; game forward is +Z.
 // Use -90 degrees: +X -> +Z. The previous +90 faced backwards.
 if(v53LengthOnX){body.rotation.y=-Math.PI/2;body.updateMatrixWorld(true);}
 bb.setFromObject(body);sz=bb.getSize(new THREE.Vector3());
 if(!(sz.z>0.2)||!Number.isFinite(sz.z))return;
 const nominal=v.type==='scooter'?1.82:1.72;
 const k=nominal/sz.z;
 body.scale.setScalar(k);body.updateMatrixWorld(true);
 bb.setFromObject(body);
 const cen=bb.getCenter(new THREE.Vector3());
 // Wheel/tire ground contact is more reliable than a low exhaust or stand.
 let groundContact=bb.min.y,lowestWheel=Infinity;
 body.traverse(o=>{if(!o.isMesh||!/wheel|tyre|tire/i.test(o.name))return;
  const wheelBox=new THREE.Box3().setFromObject(o);
  if(Number.isFinite(wheelBox.min.y))lowestWheel=Math.min(lowestWheel,wheelBox.min.y);
 });
 if(Number.isFinite(lowestWheel)&&lowestWheel>=bb.min.y-.05&&lowestWheel<=bb.min.y+.24)groundContact=lowestWheel;
 body.position.set(-cen.x,.018-groundContact,-cen.z);
 body.updateMatrixWorld(true);
 body.traverse(o=>{
  if(o.isMesh){o.castShadow=true;o.receiveShadow=false;}
 });
 // Save pivots on this particular clone; all mesh geometry is shared.
 const wheelNodes=[];
 for(const name of['wheel_F','wheel_R','wheel_front','wheel_rear','front_wheel','rear_wheel']){
  const node=body.getObjectByName(name);
  if(node&&!wheelNodes.includes(node))wheelNodes.push(node);
 }
 // Bikes may label their wheel pivots differently.
 if(wheelNodes.length<2){
  body.traverse(o=>{if(o.type==='Group'&&/^wheel/i.test(o.name)&&!wheelNodes.includes(o))wheelNodes.push(o);});
 }
 const wheelParts=wheelNodes.slice(0,2).map(o=>({node:o,rest:o.quaternion.clone()}));
 body.name='V52_'+v.type+'_CC0';
 v.g.add(body);
 (v._v52Fallback||[]).forEach(o=>o.visible=false);
 v._v52Installed=true;v._v52Visual=body;v._v52WheelParts=wheelParts;v._v52WheelAngle=0;
 // Ground once using the fully parented model in world coordinates.
 v54SnapVehicleToGround(v,true);
 // Original bicycles are authored lengthwise on X, so wheel axle is local Z.
 v._v52WheelAxis=new THREE.Vector3(0,0,v53LengthOnX?1:0);
 if(!v53LengthOnX)v._v52WheelAxis.set(1,0,0);
 // V55: poseSit shifts hips by 0.43 m. Seat is the character root
 // plus 0.12 m; this puts the pelvis on the actual saddle, not above it.
 if(v.type==='scooter'){v.seat=[0,.50,-.28];v.wr=.255;}
 else{v.seat=[0,.59,-.20];v.wr=.33;}
 // AI rider has already been attached; update seat position after loading.
 if(v.rider&&v.rider.g.parent===v.g){
  v.rider.g.position.set(v.seat[0],v.seat[1]-.12,v.seat[2]);
 }
 // The playable rider may already be seated during async download.
 if(PL.veh===v&&player.g.parent===v.g){
  player.g.position.set(v.seat[0],v.seat[1]-.12,v.seat[2]);
 }
}
function v52LoadBikeModels(){
 if(typeof THREE.GLTFLoader!=='function')return;
 const loader=new THREE.GLTFLoader();
 for(const [kind,url] of Object.entries(V52_ASSET_SOURCES)){
  loader.load(url,gltf=>{
   V52_ASSETS[kind]=gltf.scene;V52_ASSETS.ready++;
   for(const v of vehicles)v52SetupVehicle(v);
   if(kind==='scooter')for(const v of V53_DECOR_SCOOTERS)v52SetupVehicle(v);
   if(kind==='bicycleGreen'||kind==='bicycleRed')for(const v of V53_DECOR_BIKES)v52SetupVehicle(v);
   console.info('[三重漫遊 V53] CC0 GLB loaded:',kind);
  },undefined,err=>{
   V52_ASSETS.failed++;
   console.warn('[三重漫遊 V52] Model unavailable; original visual retained:',kind,err);
  });
 }
}
function v52WheelTick(dt){
 if(!dt)return;
 const far=PL.veh?PL.veh.pos:PL.pos;
 for(const v of vehicles){
  if(!v._v52Installed||!v.g.visible||v.ai&&!v.active)continue;
  if(Math.abs(v.pos.x-far.x)>110||Math.abs(v.pos.z-far.z)>110)continue;
  if(Math.abs(v.speed)<.01)continue;
  v._v52WheelAngle+=v.speed*dt/(v.wr||.3);
  for(const w of v._v52WheelParts){
   const spin=new THREE.Quaternion().setFromAxisAngle(v._v52WheelAxis||new THREE.Vector3(1,0,0),v._v52WheelAngle);
   w.node.quaternion.copy(w.rest).multiply(spin);
  }
 }
}


/* V53: all old cuboid car visuals are disabled, even when carRigUpdate
 * changes LOD visibility. Keeping CARLIST preserves real car streaming.
 */
const V53_CAR_CLEAN={blocked:0,realVisible:0};
function v53RefreshCarVisuals(){
 let blocked=0,real=0;
 for(const c of window.CARLIST||[]){
  for(const part of c.box||[]){
   if(part.visible){part.visible=false;blocked++;}
  }
  if(c.G&&c.G!==false&&c.G.visible)real++;
 }
 V53_CAR_CLEAN.blocked+=blocked;V53_CAR_CLEAN.realVisible=real;
}
function v53VehicleGrounding(){
 // Late-built shop sidewalks can alter the floor level after car spawn.
 for(const v of vehicles){
  if(v.ai&&(!v.active||!v.g.visible))continue;
  const y=groundY(v.pos.x,v.pos.z);
  v.pos.y=y;v.g.position.y=y;
 }
 for(const v of [...V53_DECOR_SCOOTERS,...V53_DECOR_BIKES]){
  v.pos.y=groundY(v.pos.x,v.pos.z);
  v.g.position.y=v.pos.y;
 }
 v53RefreshCarVisuals();
}
/* V88：路邊停的機車／腳踏車（幾百台一模一樣的 GLB）改用 InstancedMesh：
   同一個零件（同 Geometry + 同 Material）在同一塊 128m 街區只畫一次，Draw Calls 從「台數×零件數」變成「零件數」。 */
const DECOR_INST={done:false,list:[]};
function v53BuildDecorInstances(){const all=[...V53_DECOR_SCOOTERS,...V53_DECOR_BIKES];if(!all.length)return false;const ok=all.filter(v=>v._v52Installed).length;if(ok<all.length&&(ok<all.length*0.9||performance.now()<40000))return false;
 const G=new Map();for(const v of all){if(!v._v52Installed)continue;v.g.visible=true;v.g.updateMatrixWorld(true);v.g.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;const ck=Math.floor(v.pos.x/128)+','+Math.floor(v.pos.z/128);const mats=Array.isArray(o.material)?o.material:[o.material];const k=o.geometry.uuid+'|'+mats.map(m=>m.uuid).join(',')+'|'+ck;let e=G.get(k);if(!e){e={geo:o.geometry,mat:o.material,cast:o.castShadow,ms:[],cx:0,cz:0};G.set(k,e);}e.ms.push(o.matrixWorld.clone());e.cx+=v.pos.x;e.cz+=v.pos.z;});v.g.visible=false;v._inst=true;}
 for(const e of G.values()){const im=new THREE.InstancedMesh(e.geo,e.mat,e.ms.length);e.ms.forEach((m,i)=>im.setMatrixAt(i,m));im.instanceMatrix.needsUpdate=true;im.castShadow=e.cast;im.receiveShadow=true;im.frustumCulled=false;im.userData.cx=e.cx/e.ms.length;im.userData.cz=e.cz/e.ms.length;scene.add(im);DECOR_INST.list.push(im);}
 DECOR_INST.done=true;return true;}
function v53DecorScooterTick(frame){
 if(frame%15!==0)return;
 const x=PL.pos.x,z=PL.pos.z;
 if(DECOR_INST.done||v53BuildDecorInstances()){const L=VEHD()+70;for(const im of DECOR_INST.list)im.visible=Math.abs(im.userData.cx-x)<L&&Math.abs(im.userData.cz-z)<L;for(const v of [...V53_DECOR_SCOOTERS,...V53_DECOR_BIKES])if(!v._inst)v.g.visible=!!v._v52Installed&&Math.abs(v.pos.x-x)<VEHD()&&Math.abs(v.pos.z-z)<VEHD();return;}
 // Static GLB scooters should not cause huge iPad draw calls.
 for(const v of [...V53_DECOR_SCOOTERS,...V53_DECOR_BIKES]){
  v.g.visible=!!v._v52Installed&&Math.abs(v.pos.x-x)<VEHD()&&Math.abs(v.pos.z-z)<VEHD();
 }
}

const vehicles=[];
function addVehicle(v,x,z,h,ai){v.pos=new THREE.Vector3(x,groundY(x,z),z);v.h=h;v.speed=0;v.ai=ai;v.g.position.copy(v.pos);v.g.rotation.y=h;scene.add(v.g);vehicles.push(v);return v;}

// --- 車道路徑
const INTERS=[];
for(const c of[FR_Z,BI_Z,FU_Z,FH_Z,TH_Z])INTERS.push({x1:-5,z1:c-4,x2:5,z2:c+4,users:new Map()});
for(const c of[BI_Z,TH_Z])INTERS.push({x1:JA_X-4,z1:c-4,x2:JA_X+4,z2:c+4,users:new Map()});
for(const c of[FR_Z,BI_Z]){const x=jxC(c);INTERS.push({x1:x-18,z1:c-5,x2:x+18,z2:c+5,users:new Map()});}
const NB=2.2,SB=-2.2;const EB=c=>c+2.2,WB=c=>c-2.2;const JN_=JA_X+2.2,JS_=JA_X-2.2;
const PATH_DEFS=[],PATH_W=[];function P(w,...pts){PATH_DEFS.push(pts);PATH_W.push(w);}/*V78：照 OSM 路網的車流（靠右行駛）*/{const pl=r=>{const f=r[3],o=[];for(let i=0;i<f.length;i+=2)o.push([f[i],f[i+1]]);return o;};const offR=(pts,off)=>pts.map((p,i)=>{const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;return[p[0]+dz/L*off,p[1]-dx/L*off];});
 const two=(pts,off,w,tailF,headR)=>{if(pts.length<2)return;P(w,...offR(pts,off),...(tailF||[]));P(w,...(headR||[]),...offR(pts,-off).reverse());};
 for(const r of OSMW.roads){const n=r[1],pts=pl(r);if(n==='三和路四段'){two(pts,3.5,3);two(pts,8,2);}else if(n==='自強路四段'){two(pts,2.2,3,[[XMAX-5,ZQ+2.2]],[[XMAX-5,ZQ-2.2]]);}else if(['溪尾街','仁愛街','三信路','碧華街','集英路','三賢街','永安北路二段','重陽街','仁美街','慈愛街'].includes(n)&&pts.length>=2){let L=0;for(let i=1;i<pts.length;i++)L+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);if(L>80)two(pts,n==='溪尾街'||n==='三信路'?3:2.2,L>300?2:1);}}}
/*V78 五華街北段*/P(2,[-321.2,-396],[-321.2,ZMIN+5]);P(2,[-314.8,ZMIN+5],[-314.8,-396]);
const JSo=[-5.4,-8.95,-12.5],JNo=[5.4,8.95,12.5];
P(2,[NB,ZMAX],[NB,EB(FR_Z)],LJ(JSo[0],EB(FR_Z)),LJ(JSo[0],JX_END));
P(2,[NB,ZMAX],[NB,WB(FR_Z)],[-318,WB(FR_Z)]);
P(2,LJ(JNo[0],JX_END),LJ(JNo[0],WB(FR_Z)),[SB,WB(FR_Z)],[SB,ZMAX]);
P(1,[-318,EB(FR_Z)],[SB,EB(FR_Z)],[SB,ZMAX]);
P(1,[-318,EB(FR_Z)],LJ(JNo[0],EB(FR_Z)),LJ(JNo[0],ZMIN));
P(1,[XMIN,EB(BI_Z)],LJ(JSo[0],EB(BI_Z)),LJ(JSo[0],JX_END));
P(1,LJ(JNo[0],JX_END),LJ(JNo[0],WB(BI_Z)),[XMIN,WB(BI_Z)]);
P(1,[NB,ZMAX],[NB,WB(BI_Z)],[XMIN,WB(BI_Z)]);
P(1,[NB,ZMAX],[NB,EB(BI_Z)],LJ(JSo[0],EB(BI_Z)),LJ(JSo[0],JX_END));
P(1,[XMIN,EB(BI_Z)],[SB,EB(BI_Z)],[SB,ZMAX]);
P(1,[NB,ZMAX],[NB,WB(FU_Z)],[XMIN,WB(FU_Z)]);P(1,[XMIN,EB(FU_Z)],[SB,EB(FU_Z)],[SB,ZMAX]);
P(1,[NB,ZMAX],[NB,WB(FH_Z)],[XMIN,WB(FH_Z)]);P(1,[XMIN,EB(FH_Z)],[SB,EB(FH_Z)],[SB,ZMAX]);
P(1,[JN_,ZE],[JN_,EB(BI_Z)],LJ(JSo[0],EB(BI_Z)),LJ(JSo[0],JX_END));
P(1,[JN_,ZE],[JN_,WB(BI_Z)],[XMIN,WB(BI_Z)]);
P(1,[XMIN,EB(BI_Z)],[JS_,EB(BI_Z)],[JS_,ZE]);
P(1,LJ(JNo[0],JX_END),LJ(JNo[0],WB(BI_Z)),[JS_,WB(BI_Z)],[JS_,ZE]);
P(1,[NB,ZMAX],[NB,EB(TH_Z)],[JS_,EB(TH_Z)],[JS_,ZE]);
P(1,[JN_,ZE],[JN_,WB(TH_Z)],[SB,WB(TH_Z)],[SB,ZMAX]);
for(const o of JSo)P(2,LJ(o,ZMIN),LJ(o,JX_END));for(const o of JNo)P(2,LJ(o,JX_END),LJ(o,ZMIN));
/*V68：五華街上也有車（往南走西側車道、往北走東側車道）*/P(4,[-320.2,-384],[-320.2,88]);P(4,[-315.8,88],[-315.8,-384]);P(1,[NB,ZMAX],[NB,WB(FU_Z)],[-315.8,WB(FU_Z)],[-315.8,-384]);P(1,[-320.2,-384],[-320.2,EB(FU_Z)],[SB,EB(FU_Z)],[SB,ZMAX]);
const STEP=0.5;
function buildPath(corners){const Pt=corners.map(c=>new THREE.Vector2(c[0],c[1]));const raw=[Pt[0]];
 for(let i=1;i<Pt.length-1;i++){const a=Pt[i-1],b=Pt[i],c=Pt[i+1];const d1=b.clone().sub(a),d2=c.clone().sub(b);const l1=d1.length(),l2=d2.length();d1.normalize();d2.normalize();const r=Math.min(6,l1/2,l2/2);
  const s=b.clone().addScaledVector(d1,-r),e=b.clone().addScaledVector(d2,r);raw.push(s);for(let t=1;t<12;t++){const u=t/12;raw.push(new THREE.Vector2((1-u)*(1-u)*s.x+2*(1-u)*u*b.x+u*u*e.x,(1-u)*(1-u)*s.y+2*(1-u)*u*b.y+u*u*e.y));}raw.push(e);}
 raw.push(Pt[Pt.length-1]);
 const pts=[raw[0].clone()];let carry=0;for(let i=1;i<raw.length;i++){const a=raw[i-1],b=raw[i];const L=a.distanceTo(b);if(L<1e-6)continue;let t=STEP-carry;while(t<=L){pts.push(a.clone().lerp(b,t/L));t+=STEP;}carry=L-(t-STEP);}
 const path={pts,len:(pts.length-1)*STEP,entries:[]};
 for(const I of INTERS){let i0=-1,i1=-1;for(let i=0;i<pts.length;i++){const p=pts[i];if(p.x>I.x1-0.5&&p.x<I.x2+0.5&&p.y>I.z1-0.5&&p.y<I.z2+0.5){if(i0<0)i0=i;i1=i;}}
  if(i0>=0){const hd=(i)=>{const a=pts[Math.max(0,i-2)],b=pts[Math.min(pts.length-1,i+2)];return(Math.round(Math.atan2(b.x-a.x,b.y-a.y)/(Math.PI/2))+4)%4;};path.entries.push({I,sIn:i0*STEP,sOut:i1*STEP+0.5,a:hd(i0),b:hd(i1)});}}
 path.entries.sort((a,b)=>a.sIn-b.sIn);return path;}
const PATHS=PATH_DEFS.map(buildPath);
function compat(e,o){if(e.a===o.a&&e.b===o.b)return true;if(e.a===e.b&&o.a===o.b&&(e.a+2)%4===o.a)return true;return false;}
function pathSample(path,s,out){const n=path.pts.length;const f=s/STEP;let i=Math.floor(f);if(i>=n-1)i=n-2;if(i<0)i=0;const t=clamp(f-i,0,1);const a=path.pts[i],b=path.pts[i+1];out.x=a.x+(b.x-a.x)*t;out.z=a.y+(b.y-a.y)*t;
 const c=path.pts[Math.max(0,i-1)],d=path.pts[Math.min(n-1,i+4)];out.h=Math.atan2(d.x-c.x,d.y-c.y);return out;}
function pickPath(){let tot=PATH_W.reduce((a,b)=>a+b,0),r=rnd()*tot;for(let i=0;i<PATHS.length;i++){r-=PATH_W[i];if(r<=0)return i;}return 0;}
const RIDER_HELMETS=['#ffffff','#e63946','#1d3557','#f1c40f','#2a9d8f','#555','#ff99c8'];
function spawnAI(type){let v;if(type==='car'){const taxi=rnd()<0.2;v=makeCar(taxi?'#efbe2a':pick(CAR_COLS),taxi);v.max=R(8,10);}
 else if(type==='scooter'){v=makeScooter(pick(['#e8e8e8','#c0392b','#2c3e50','#7f8c8d','#f1c40f','#1abc9c','#e67e22']));v.max=R(8.5,11);v.lat=0.6;}
 else{v=makeBike(pick(['#2a9d8f','#e9c46a','#e76f51','#264653','#ffffff']));v.max=R(4,5);v.lat=0.9;}
 if(type!=='car'){const c=makeChibi({helmet:type==='scooter'?pick(RIDER_HELMETS):null,shadow:false});poseSit(c,true);c.g.position.set(v.seat[0],v.seat[1]-0.12,v.seat[2]);v.g.add(c.g);v.rider=c;}
 addVehicle(v,0,0,0,true);v.lat=v.lat||0;v.wait=0;v.ghost=0;v.active=false;v.g.visible=false;return v;}
for(const[t,n]of[['car',24],['scooter',22],['bike',5]])for(let i=0;i<n;i++)spawnAI(t);
const tmpS={x:0,z:0,h:0};
function placeOnPath(v,pi,s){v.path=PATHS[pi];v.s=s;v.active=true;v.g.visible=true;v.speed=v.max*0.8;pathSample(v.path,s,tmpS);v.h=tmpS.h;v.pos.set(tmpS.x-Math.cos(v.h)*v.lat,0,tmpS.z+Math.sin(v.h)*v.lat);v.pos.y=groundY(v.pos.x,v.pos.z);v.g.position.copy(v.pos);v.g.rotation.y=v.h;}
for(const v of vehicles.filter(v=>v.ai)){for(let tries=0;tries<40;tries++){const pi=pickPath();const p=PATHS[pi];const s=R(5,p.len-10);pathSample(p,s,tmpS);
  if(p.entries.some(e=>s>e.sIn-3&&s<e.sOut+1))continue;if(vehicles.some(o=>o!==v&&o.active&&Math.hypot(o.pos.x-tmpS.x,o.pos.z-tmpS.z)<9))continue;placeOnPath(v,pi,s);break;}}
function parked(v,x,z,h){addVehicle(v,x,z,h,false);v.parked=true;return v;}
const MOUTHS=ALLEYS.map(a=>a.z);
for(const[a,b]of MAIN_L){for(let z=a+6;z<b-6;z+=R(14,26)){if(MOUTHS.some(m=>Math.abs(m-z)<5))continue;parked(makeCar(pick(CAR_COLS)),-4.3,z,0);}}
// V50: eight easy-to-find sedans on the east curb of Renyi St, away from intersections.
for(const z of[-163,-143,-103,-75,-27,35,77,108]){if([FR_Z,BI_Z,TH_Z].some(i=>Math.abs(z-i)<8))continue;parked(makeCar(pick(CAR_COLS)),4.35,z,Math.PI);}
for(const[a,b]of MAIN_L){for(let z=a+2;z<b-2;z+=R(3,10)){if(MOUTHS.some(m=>Math.abs(m-z)<4))continue;if(rnd()<0.45)parked(makeScooter(pick(SC_COLS)),-8.1,z,Math.PI/2+R(-.15,.15));}}
// V52: street bicycles available for E-key riding, including a bike close to spawn.
for(const z of[-153,-118,-72,28,102,159]){
 if(MOUTHS.some(m=>Math.abs(m-z)<5))continue;
 parked(makeBike(pick(['#2a9d8f','#bb4430'])),-7.6,z,Math.PI/2);
}
parked(makeBike('#2a9d8f'),8.0,120.3,0);
parked(makeScooter('#597a92'),7.3,116.8,0);
for(const[a,b]of MAIN_R.slice(1)){for(let z=a+4;z<b-4;z+=8.5){if(rnd()<0.4)parked(makeScooter(pick(SC_COLS)),8.8,z+R(-1,1),-Math.PI/2+R(-.2,.2));}}
for(let i=0;i<5;i++)parked(makeBike('#f2b705'),57.2,-171+i*1.9,-Math.PI/2);

