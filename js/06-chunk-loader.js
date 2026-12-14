/* 三重漫遊 — 06-chunk-loader.js
 * 動態資源載入：靜態網格合併、Chunk Loading、LOD、NPC/車輛距離剔除
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  合併靜態網格
// =====================================================================
const blockers=[];
/*V88：沒有貼圖、沒有特殊效果的單色材質，改成「頂點顏色」合成同一個材質，同一街區只要畫一次（Draw Calls 大減）*/
const VCM={};function vcMat(side){return VCM[side]||(VCM[side]=new THREE.MeshLambertMaterial({vertexColors:true,side}));}
let NIGHT_SET=null;
function plainMat(m){if(!NIGHT_SET)NIGHT_SET=new Set(NIGHT_EMI.map(e=>e.m));
 return m&&m.type==='MeshLambertMaterial'&&!m.map&&!m.emissiveMap&&!m.alphaMap&&!m.envMap&&!m.lightMap&&!m.aoMap&&!m.transparent&&m.opacity===1&&!m.vertexColors&&!m.wireframe&&!m.polygonOffset&&m.depthWrite&&m.depthTest&&m.visible&&!m.alphaTest&&!NIGHT_SET.has(m)&&m.onBeforeCompile===THREE.Material.prototype.onBeforeCompile&&(!m.emissive||(m.emissive.r+m.emissive.g+m.emissive.b)===0)&&!m.userData.keep;}
function mergeStatic(root){
 /*V88：舊版用 JS 陣列一路 push，13 萬個物件合併時記憶體瞬間衝到 1.8GB，平板直接當掉（進不去、整個變黑）。
   改成兩趟：先數頂點數、再寫進固定大小的 Float32Array，處理完的原始物件立刻放掉。*/
 root.updateMatrixWorld(true);const buckets=new Map();const jobs=[];
 root.traverse(o=>{if(!o.isMesh)return;if(o.userData.v53CarPlaceholder){jobs.push({o,rm:1});return;}const g=o.geometry;const mats=Array.isArray(o.material)?o.material:[o.material];
  const pos=g.attributes.position,idx=g.index;const groups=g.groups.length?g.groups:[{start:0,count:idx?idx.count:pos.count,materialIndex:0}];
  const mw=o.matrixWorld;// Split only dense geometry. Unique signs stay in large batches.
  const cell=isTouch&&(!mats[0].map||mats[0].map===LEAF_TEX||mats[0].userData.twig)?48:128;
  const tk=Math.floor(mw.elements[12]/cell)+','+Math.floor(mw.elements[14]/cell);const ks=[];
  for(const gr of groups){const mat=mats[gr.materialIndex]||mats[0];const pl=plainMat(mat);const key=(pl?'PLAIN'+mat.side:mat.uuid)+'|'+(o.castShadow?1:0)+(o.userData.block?1:0)+'|'+tk;
   let b=buckets.get(key);if(!b){b={mat:pl?vcMat(mat.side):mat,plain:pl,n:0,cast:o.castShadow,block:!!o.userData.block,ck:tk};buckets.set(key,b);}b.n+=gr.count;ks.push({b,c:pl?mat.color:null});}
  jobs.push({o,ks,groups});});
 for(const b of buckets.values()){b.P=new Float32Array(b.n*3);b.N=new Float32Array(b.n*3);if(b.plain){b.C=new Uint8Array(b.n*4);/*單色：不需要 uv、seed，顏色用 4 bytes*/}else{b.U=new Float32Array(b.n*2);b.S=new Float32Array(b.n);}b.k=0;}
 const e=new Float32Array(16),nm=new THREE.Matrix3();
 for(let jx=0;jx<jobs.length;jx++){const J=jobs[jx];jobs[jx]=null;const o=J.o;if(o.parent)o.parent.remove(o);if(J.rm)continue;
  const g=o.geometry,pa=g.attributes.position,na=g.attributes.normal,ua=g.attributes.uv,idx=g.index;const P=pa.array,PS=pa.itemSize,NA=na?na.array:null,UA=ua?ua.array:null,IA=idx?idx.array:null;
  const me=o.matrixWorld.elements;nm.getNormalMatrix(o.matrixWorld);const q=nm.elements;const seed=o.userData.seed!==undefined?o.userData.seed:0;
  J.groups.forEach((gr,gi)=>{const b=J.ks[gi].b,col=J.ks[gi].c;for(let i=gr.start;i<gr.start+gr.count;i++){const vi=IA?IA[i]:i;const x=P[vi*PS],y=P[vi*PS+1],z=P[vi*PS+2];const k=b.k++;if(col){b.C[k*4]=col.r*255+0.5|0;b.C[k*4+1]=col.g*255+0.5|0;b.C[k*4+2]=col.b*255+0.5|0;b.C[k*4+3]=255;}
    b.P[k*3]=me[0]*x+me[4]*y+me[8]*z+me[12];b.P[k*3+1]=me[1]*x+me[5]*y+me[9]*z+me[13];b.P[k*3+2]=me[2]*x+me[6]*y+me[10]*z+me[14];
    if(NA){const a=NA[vi*3],c=NA[vi*3+1],d=NA[vi*3+2];let nx=q[0]*a+q[3]*c+q[6]*d,ny=q[1]*a+q[4]*c+q[7]*d,nz=q[2]*a+q[5]*c+q[8]*d;const l=Math.hypot(nx,ny,nz)||1;b.N[k*3]=nx/l;b.N[k*3+1]=ny/l;b.N[k*3+2]=nz/l;}else b.N[k*3+1]=1;
    if(b.U){if(UA){b.U[k*2]=UA[vi*2];b.U[k*2+1]=UA[vi*2+1];}b.S[k]=seed;}}});}
 jobs.length=0;
 for(const b of buckets.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(b.P,3));g.setAttribute('normal',new THREE.BufferAttribute(b.N,3));if(b.U){g.setAttribute('uv',new THREE.BufferAttribute(b.U,2));g.setAttribute('aSeed',new THREE.BufferAttribute(b.S,1));}if(b.C)g.setAttribute('color',new THREE.BufferAttribute(b.C,4,true));b.P=b.N=b.U=b.S=b.C=null;
  g.computeBoundingSphere();g.computeBoundingBox();const m=new THREE.Mesh(g,b.mat);m.castShadow=b.cast;m.receiveShadow=true;m.userData.chunk=b.ck;if(root===S)m.matrixAutoUpdate=false;root.add(m);if(b.block)blockers.push(m);MERGED.push(m);}}
const MERGED=[];let mergedT=0;
/* ===== V88 動態分區載入（Chunk Loading）＋ LOD =====
 每塊 128m×128m（mergeStatic 依此切塊）。離玩家（開車時加上前方預測點）超過視距就不畫，再遠一點就把顯示卡上的資料釋放（只釋放合併後各自獨立的 Geometry，材質和貼圖是共用的，不動）。
 遠處只畫建築外殼（大面），招牌、冷氣、窗框等小零件要靠近才出現。*/
const CHUNK={loaded:new Set(),up:0,last:null,vx:0,vz:0,cls:0,next:0,prev:0};
function classifyMerged(){const bs=new Set(blockers);for(const m of MERGED){const p=m.geometry.attributes.position.array;const n=(p.length/9)|0;let area=0,c=0;const step=Math.max(1,(n/48)|0);
 for(let t=0;t<n;t+=step){const i=t*9;const ax=p[i+3]-p[i],ay=p[i+4]-p[i+1],az=p[i+5]-p[i+2],bx=p[i+6]-p[i],by=p[i+7]-p[i+1],bz=p[i+8]-p[i+2];area+=0.5*Math.hypot(ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx);c++;}
 m.userData.cls=(bs.has(m)||(c&&area/c>2.5))?'shell':'detail';if(m.userData.cls==='detail'&&!QUALITY.detailShadow&&!LEAF.includes(m.material))m.castShadow=false;/*小零件不投影，陰影 Draw Calls 少一半*/}CHUNK.cls=1;}
function cullMerged(dt){const cp=camera.position;const jump=CHUNK.last&&Math.hypot(cp.x-CHUNK.last.x,cp.z-CHUNK.last.z)>40;const now=performance.now();if(now<CHUNK.next&&!jump)return;const iv=Math.max(0.05,CHUNK.prev?(now-CHUNK.prev)/1000:0.25);CHUNK.prev=now;CHUNK.next=now+250;/*用真實時間，不受 dt 影響*/
 if(!CHUNK.cls)classifyMerged();
 if(CHUNK.last&&!jump){CHUNK.vx=CHUNK.vx*0.5+0.5*(cp.x-CHUNK.last.x)/iv;CHUNK.vz=CHUNK.vz*0.5+0.5*(cp.z-CHUNK.last.z)/iv;}else{CHUNK.vx=CHUNK.vz=0;}CHUNK.last={x:cp.x,z:cp.z};
 const sp=Math.hypot(CHUNK.vx,CHUNK.vz);const ah=sp>4?Math.min(3,90/sp):0;const ax=cp.x+CHUNK.vx*ah,az=cp.z+CHUNK.vz*ah;/*開車時預先載入前方約 3 秒的路*/
 const V=Math.min(QUALITY.view,(scene.fog?scene.fog.far:400))+(isTouch?8:30),LD=isTouch?({low:QUALITY.tight?30:42,medium:60}[QUALITY.level]||QUALITY.lod):QUALITY.lod;CHUNK.loaded.clear();let up=0;
 for(const m of MERGED){
  let d;
  if(isTouch){
    const bb=m.geometry.boundingBox;
    const x=Math.max(0,bb.min.x-cp.x,cp.x-bb.max.x),z=Math.max(0,bb.min.z-cp.z,cp.z-bb.max.z);
    const u=Math.max(0,bb.min.x-ax,ax-bb.max.x),v=Math.max(0,bb.min.z-az,az-bb.max.z);
    d=Math.sqrt(Math.min(x*x+z*z,u*u+v*v));
  }else{
    const b=m.geometry.boundingSphere;
    const x=b.center.x-cp.x,z=b.center.z-cp.z,u=b.center.x-ax,v=b.center.z-az;
    d=Math.sqrt(Math.min(x*x+z*z,u*u+v*v))-b.radius;
  }
  let vis=d<V;
  if(isTouch&&m.material.userData.twig)vis=d<Math.min(LD,34);
  else if(vis&&m.userData.cls==='detail'&&d>LD){
    // Keep crowns with their trunks, and retain large facade surfaces through the fog.
    const bb=m.geometry.boundingBox;
    vis=isTouch&&(m.material.map===LEAF_TEX||m.material===TRUNK||m.material===TRUNK2||
      (bb.max.y-bb.min.y>9&&m.geometry.attributes.position.count<600));
  }
  if(vis){m.userData.up=1;CHUNK.loaded.add(m.userData.chunk);}else if(m.userData.up&&d>V+90){m.geometry.dispose();m.userData.up=0;}
  if(m.userData.up)up++;m.visible=vis;}
 CHUNK.up=up;cullActors(cp);}
/*V88：路邊站著的 NPC、狗、學生等（以前全部一直在畫，一個人就好幾個 Draw Call）：離太遠就不畫，數量依畫質*/
let ACTORS=null;const _bx=new THREE.Box3(),_sz=new THREE.Vector3();

let ACT_SKIP=null,ACT_T=0;
function buildActors(){if(!ACTORS)ACTORS=[];if(performance.now()<ACT_T)return;ACT_T=performance.now()+4000;
 /*人物、機車的 GLB 是後來才非同步載入的，所以每 4 秒補一次新加進來的*/
 if(!ACT_SKIP)ACT_SKIP=new Set([S,sky]);for(const v of vehicles)if(v.g)ACT_SKIP.add(v.g);for(const p of peds)if(p.c&&p.c.g)ACT_SKIP.add(p.c.g);
 if(!ACT_SKIP.__m){for(const m of MERGED)ACT_SKIP.add(m);ACT_SKIP.__m=1;}
 const con=(o,dep)=>{if(o===player.g||o.userData.__act||ACT_SKIP.has(o)||o.isLight||o.isCamera)return;if(o.isMesh){if(dep>0||o===sky||o.isInstancedMesh)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const sc=Math.max(o.scale.x,o.scale.y,o.scale.z);if(g.boundingSphere.radius*sc<6){o.userData.__act=1;ACTORS.push({o,q:Math.random(),on:true});}return;}let n=0;o.traverse(c=>{if(c.isMesh)n++;});if(!n)return;
  _bx.setFromObject(o);_bx.getSize(_sz);if(n<=150&&_sz.x<12&&_sz.z<12&&_sz.y<12){o.userData.__act=1;ACTORS.push({o,q:Math.random(),on:true});return;}
  if(dep<5)for(const c of o.children)con(c,dep+1);};
 for(const o of scene.children)con(o,0);}
// Density changes should only affect the background, never the player or nearby interactions.
function nearPlayer(x,z){return (x-PL.pos.x)**2+(z-PL.pos.z)**2<=18*18;}
function showPed(p,cp){
 const {x,z}=p.c.g.position;
 if(p.qi===undefined)p.qi=Math.random();
 const limit=(ACTD[QUALITY.level]||60)+25;
 return nearPlayer(x,z)||((x-cp.x)**2+(z-cp.z)**2<limit*limit&&p.qi<QUALITY.npc);
}
// Limit camera ray tests to solid geometry near the avatar. Keep the global
// blocker list intact for interactions and dynamically removed arcade towers.
const cameraSolids=[],solidAnchor=new THREE.Vector3();
let solidCount=-1,solidRadius=0;
function localSolids(origin,range){
 if(!isTouch)return blockers;
 if(solidCount===blockers.length&&Math.abs(origin.x-solidAnchor.x)+Math.abs(origin.z-solidAnchor.z)+range<=solidRadius)return cameraSolids;
 solidAnchor.copy(origin);solidCount=blockers.length;solidRadius=range+=6;
 cameraSolids.length=0;
 for(const o of blockers){
   const b=o.geometry?.boundingBox;
   if(o.parent===S && b && (b.min.x>origin.x+range||b.max.x<origin.x-range||
     b.min.z>origin.z+range||b.max.z<origin.z-range))continue;
   cameraSolids.push(o);
 }
 return cameraSolids;
}
function cullActors(cp){buildActors();const D=ACTD[QUALITY.level]||60,D2=D*D;
 for(const a of ACTORS){const e=a.o.matrixWorld.elements;const dx=e[12]-cp.x,dz=e[14]-cp.z;const on=nearPlayer(e[12],e[14])||(dx*dx+dz*dz<D2&&a.q<Math.max(0.45,QUALITY.npc));if(on!==a.on){a.on=on;a.o.traverse(c=>c.layers.set(on?0:1));}}
 for(const p of peds){const g=p.c&&p.c.g;if(!g)continue;const on=showPed(p,cp);g.visible=on;if(on!==p._qOn){p._qOn=on;g.traverse(c=>c.layers.set(on?0:1));if(p.dog){p.dog.g.traverse(c=>c.layers.set(on?0:1));if(p.dog.leash)p.dog.leash.layers.set(on?0:1);}}}
 const VD=VEHD();for(const v of vehicles){if(!v.g||v===PL.veh)continue;const dx=v.pos.x-cp.x,dz=v.pos.z-cp.z;const lim=v.ai?Math.max(90,VD*3):VD+10;const on=dx*dx+dz*dz<lim*lim;if(on!==v._qOn){v._qOn=on;v.g.traverse(c=>c.layers.set(on?0:1));}}}
const cx0=p=>p.x;

