/* 三重漫遊（真實地圖版）— r06-glb-map.js
 * Blender＋Blosm 匯出的 GLB 地圖載入器。可重複使用：擴大地圖只要在 maps/manifest.json 加一行、放一個 GLB。
 *  - 依玩家距離自動載入／卸載（iPad 省記憶體）
 *  - 照物件／材質名稱自動分類：建築(building)、屋頂(roof)、道路(road)、地面(ground)、水(water)、樹(tree)、其他(other)
 *  - 自動材質：可「保留 GLB 原本顏色／貼圖」或「換成遊戲材質」，都轉成便宜的 Lambert 材質
 *  - 建築碰撞：把牆面投影到 0.5 m 格子（不用整個模型做射線，手機不卡）
 *  - 新舊道路銜接：預設藏起 GLB 的道路，用遊戲既有的 OSM 道路（全區一致、不會閃爍）
 * 座標：遊戲 x=東、z=南（公尺），原點是 REAL_ROADS.origin。Blender 匯出 glTF（+Y 朝上）時，Blender 的 X 東／Y 北 → glTF 的 X 東／Z 南，剛好對上。
 * 依賴：three.js r128、GLTFLoader、（可選）DRACOLoader、MeshoptDecoder。沒有 manifest 或清單是空的就什麼都不做。
 */
const GLBMAP=(()=>{
 const O=REAL_ROADS.origin,KX=Math.cos(O[0]*Math.PI/180)*111320,KZ=110574;
 const toXZ=(lat,lon)=>[(lon-O[1])*KX,-(lat-O[0])*KZ];
 // 名稱分類規則（manifest 的 rules 可以覆蓋；比對「物件名＋材質名」，不分大小寫，先中先贏）
 const RULES=[
  ['water',/water|river|sea|水/i],['tree',/tree|forest|wood(?!en)|樹/i],
  ['road',/road|highway|street|asphalt|footway|path|lane|sidewalk|pavement|道|路/i],
  ['roof',/roof|屋頂/i],
  ['building',/build|facade|wall|bldg|house|level|建築/i],
  ['ground',/terrain|ground|landuse|grass|area|plane|地/i]];
 // 換成遊戲材質時用的顏色（之後可改成貼圖）
 const GAME_COL={building:'#d9d2c4',roof:'#8f8a82',road:'#4a4c50',ground:'#a9a89a',water:'#5f8fae',tree:'#5d8a4e',other:'#bdbab2'};
 const S={man:null,tiles:[],grid:new Map(),cell:0.5,ready:false,loader:null,busy:0,next:0};
 function classOf(o){const mats=Array.isArray(o.material)?o.material:[o.material];const n=(o.name+' '+(o.parent&&o.parent.name||'')+' '+mats.map(m=>m&&m.name||'').join(' '));
  for(const[k,re]of (S.rules||RULES))if(re.test(n))return k;return 'other';}
 function lambert(src,cls,mode){
  if(mode==='game'||!src)return M(GAME_COL[cls]||GAME_COL.other);
  const key=src.uuid;S.mc=S.mc||new Map();let m=S.mc.get(key);if(m)return m;
  m=new THREE.MeshLambertMaterial({color:src.color?src.color.clone():new THREE.Color('#ccc'),map:src.map||null,side:src.side,transparent:!!src.transparent,opacity:src.opacity??1,alphaTest:src.alphaTest||0});
  if(m.map){m.map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());}
  S.mc.set(key,m);return m;}
 // ── 碰撞格子：只記牆（高度 0.3～2.6 m 之間的三角形邊）──
 const gk=(i,j)=>i+','+j;
 function mark(x0,z0,x1,z1,tile){const c=S.cell,n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/(c*0.5)));
  for(let t=0;t<=n;t++){const x=x0+(x1-x0)*t/n,z=z0+(z1-z0)*t/n;const k=gk(Math.floor(x/c),Math.floor(z/c));let v=S.grid.get(k);if(!v)S.grid.set(k,v=new Set());v.add(tile.id);}}
 function addCollision(mesh,tile){const g=mesh.geometry;if(!g||!g.attributes.position)return;mesh.updateWorldMatrix(true,false);
  const P=g.attributes.position,I=g.index,mw=mesh.matrixWorld,a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3();
  const n=I?I.count:P.count;const id=i=>I?I.getX(i):i;
  for(let i=0;i<n;i+=3){a.fromBufferAttribute(P,id(i)).applyMatrix4(mw);b.fromBufferAttribute(P,id(i+1)).applyMatrix4(mw);c.fromBufferAttribute(P,id(i+2)).applyMatrix4(mw);
   const lo=Math.min(a.y,b.y,c.y),hi=Math.max(a.y,b.y,c.y);if(hi<0.3||lo>2.6||hi-lo<0.5)continue;/*只要直立的牆*/
   mark(a.x,a.z,b.x,b.z,tile);mark(b.x,b.z,c.x,c.z,tile);mark(c.x,c.z,a.x,a.z,tile);}}
 function hit(x,z,r){const c=S.cell,i0=Math.floor((x-r)/c),i1=Math.floor((x+r)/c),j0=Math.floor((z-r)/c),j1=Math.floor((z+r)/c);
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const v=S.grid.get(gk(i,j));if(v&&v.size)return true;}return false;}
 // 給玩家／車子用：撞到就退回，並試著沿牆滑動
 function solve(p,ox,oz,r){if(!S.grid.size||!hit(p.x,p.z,r))return false;
  if(!hit(p.x,oz,r)){p.z=oz;return true;}if(!hit(ox,p.z,r)){p.x=ox;return true;}p.x=ox;p.z=oz;return true;}
 function dropCollision(tile){for(const[k,v]of S.grid){v.delete(tile.id);if(!v.size)S.grid.delete(k);}}
 // ── 載入／卸載 ──
 function loaderGet(){if(S.loader)return S.loader;const L=new THREE.GLTFLoader();
  if(THREE.DRACOLoader){const d=new THREE.DRACOLoader();d.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/libs/draco/gltf/');L.setDRACOLoader(d);}
  if(typeof MeshoptDecoder!=='undefined')L.setMeshoptDecoder(MeshoptDecoder);return S.loader=L;}
 function load(t){t.state='loading';S.busy++;
  loaderGet().load(t.file+(S.man.v?'?v='+S.man.v:''),gl=>{S.busy--;const root=gl.scene;const[x,z]=t.center?toXZ(t.center[0],t.center[1]):[t.x||0,t.z||0];
   root.position.set(x+(t.dx||0),(t.y||0),z+(t.dz||0));root.rotation.y=(t.rotY||0)*Math.PI/180;if(t.scale)root.scale.setScalar(t.scale);
   const cnt={};root.updateMatrixWorld(true);const hide=[];
   root.traverse(o=>{if(!o.isMesh)return;if(!o.geometry.attributes.normal)o.geometry.computeVertexNormals();const cls=classOf(o);cnt[cls]=(cnt[cls]||0)+1;o.userData.cls=cls;
    if(cls==='road'&&t.roads!=='keep'){hide.push(o);return;}
    {o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox;if(bb.max.x-bb.min.x>3000||bb.max.z-bb.min.z>3000){hide.push(o);return;}}/*Blosm 有時會帶整條河的超大多邊形，蓋住整片地面*/
    const mode=t.materials||S.man.materials||'keep';
    o.material=Array.isArray(o.material)?o.material.map(m=>lambert(m,cls,mode)):lambert(o.material,cls,mode);
    if(cls==='ground'){o.position.y-=0.06;o.receiveShadow=true;}/*地面略低於遊戲道路，避免閃爍*/
    else if(cls==='building'||cls==='roof'){o.castShadow=QUALITY.shadow>0;o.receiveShadow=true;if(cls==='building'&&t.collide!==false)addCollision(o,t);}
    o.matrixAutoUpdate=false;o.updateMatrix();});
   for(const o of hide)o.parent.remove(o);
   scene.add(root);t.root=root;t.state='ready';t.stats=cnt;console.log('[GLB] 載入',t.file,cnt);if(typeof toast==='function'&&t.say!==false)toast('地圖已載入：'+(t.name||t.file));},
  undefined,e=>{S.busy--;t.state='error';console.warn('[GLB] 讀不到',t.file,e);});}
 function unload(t){if(!t.root)return;scene.remove(t.root);t.root.traverse(o=>{if(o.isMesh)o.geometry.dispose();});/*材質可能共用，不 dispose*/
  dropCollision(t);t.root=null;t.state='idle';}
 function tick(px,pz){if(!S.ready)return;const now=performance.now();if(now<S.next)return;S.next=now+500;
  for(const t of S.tiles){const[x,z]=t.center?toXZ(t.center[0],t.center[1]):[t.x||0,t.z||0];const d=Math.hypot(px-x,pz-z)-(t.radius||600);const V=QUALITY.view;
   if(t.state==='idle'&&d<V&&S.busy<1)load(t);else if(t.state==='ready'&&d>V+300)unload(t);}}
 function init(){fetch('maps/manifest.json?'+Date.now()).then(r=>r.ok?r.json():null).then(m=>{if(!m||!m.tiles||!m.tiles.length){console.log('[GLB] 沒有 GLB 地圖（maps/manifest.json 是空的），用原本的道路地圖');return;}
   S.man=m;if(m.rules)S.rules=m.rules.map(([k,s])=>[k,new RegExp(s,'i')]);
   S.tiles=m.tiles.filter(t=>t.file&&t.enabled!==false).map((t,i)=>Object.assign({id:i,state:'idle'},t));S.ready=true;
   if(m.origin&&(Math.abs(m.origin[0]-O[0])>1e-6||Math.abs(m.origin[1]-O[1])>1e-6))console.warn('[GLB] manifest 的 origin 跟遊戲不同，以遊戲為準',O);}).catch(()=>{});}
 init();
 return {tick,solve,hit,toXZ,state:S,reload:()=>{for(const t of S.tiles)unload(t);S.ready=false;init();}};
})();
