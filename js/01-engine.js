/* 三重漫遊 — 01-engine.js
 * 遊戲主程式：renderer、畫質設定、場景、太陽與天空
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */

'use strict';
// =====================================================================
//  基本設定
// =====================================================================
const isTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
// V60: iPad／iPhone Safari 用 ImageBitmap 解 GLB 內嵌貼圖會變全黑（three r128 的 GLTFLoader 沒排除 Safari），改走一般 Image 載入
const IS_APPLE_WEBKIT=/Apple/.test(navigator.vendor||'')||/iPad|iPhone|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
if(IS_APPLE_WEBKIT){try{window.createImageBitmap=undefined;}catch(_){}}
/* V88：貼圖載入失敗時不要變黑：換成中性灰的 1×1 備援貼圖（材質本身的顏色照常顯示） */
(function(){const L=THREE.TextureLoader.prototype,orig=L.load;const fb=()=>{const c=document.createElement('canvas');c.width=c.height=2;const g=c.getContext('2d');g.fillStyle='#bdbab2';g.fillRect(0,0,2,2);return c;};
 L.load=function(url,onLoad,onProgress,onError){let t;t=orig.call(this,url,onLoad,onProgress,function(e){console.warn('[三重漫遊] 貼圖載入失敗，改用備援顏色：',url);try{t.image=fb();t.needsUpdate=true;}catch(_){}if(onError)onError(e);});return t;};
 THREE.DefaultLoadingManager.onError=u=>console.warn('[三重漫遊] 資源載入失敗：',u);})();
const renderer=new THREE.WebGLRenderer({antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:!!window.__TOPSHOT});
/* ===== V88 效能管理：畫質等級（低／中／高／超高／自動）===== */
const QPRESETS={low:{name:'低',view:170,lod:70,shadow:0,tex:isTouch?0.75:0.5,pr:1,npc:0.35,car:0.35},medium:{name:'中',view:260,lod:110,shadow:1024,tex:isTouch?0.75:1,pr:1,npc:0.65,car:0.65},high:{name:'高',view:380,lod:170,shadow:2048,tex:1,pr:1.4,npc:1,car:1},ultra:{name:'超高',view:560,lod:280,shadow:4096,tex:1,pr:2,npc:1,car:1,detailShadow:1}};
const QORDER=['low','medium','high','ultra'];
const ACTD={low:40,medium:58,high:85,ultra:115};const VEHD=()=>({low:28,medium:38,high:52,ultra:70})[QUALITY.level]||52;
const QUALITY=(()=>{let mode='auto';try{mode=localStorage.getItem('sc_quality')||'auto';}catch(_){}if(mode!=='auto'&&!QPRESETS[mode])mode='auto';const level=mode==='auto'?(isTouch?'medium':'high'):mode;const q=Object.assign({mode,level,target:isTouch?30:60},QPRESETS[level]);q.texScale=q.tex;return q;})();window.QUALITY=QUALITY;
let PR=Math.min(devicePixelRatio,QUALITY.pr);
renderer.setPixelRatio(PR);renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.info.autoReset=false;renderer.domElement.id='gl';document.body.prepend(renderer.domElement);
/*V86：平板記憶體不夠時 WebGL 會被系統收走，畫面變全黑；跳出提示，點一下重新載入*/
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();if(document.getElementById('ctxLost'))return;const d=document.createElement('div');d.id='ctxLost';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#111;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 20px system-ui;text-align:center;padding:24px';d.innerHTML='平板記憶體不夠，畫面被系統關掉了<br><br><span style="font-weight:400;font-size:16px;opacity:.8">先把其他分頁和 App 關掉，再點一下重新載入（進度會保留）</span>';d.onclick=()=>location.reload();document.body.appendChild(d);},false);
const ANISO=Math.min(4,renderer.capabilities.getMaxAnisotropy());
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x111111,60,300);scene.background=new THREE.Color(0x111111);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.2,isTouch?600:1400);
const hemi=new THREE.HemisphereLight(0xe6efff,0x8f877a,0.6);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1da,0.8);sun.castShadow=true;
{const s=QUALITY.shadow||1024;sun.shadow.mapSize.set(s,s);sun.castShadow=QUALITY.shadow>0;const c=sun.shadow.camera;c.left=-70;c.right=70;c.top=70;c.bottom=-70;c.near=1;c.far=380;sun.shadow.bias=-0.0006;sun.shadow.normalBias=0.03;}
scene.add(sun);scene.add(sun.target);
const SUN_OFF=new THREE.Vector3(-70,120,60);
const SKY_VS='varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
const sky=new THREE.Mesh(new THREE.SphereGeometry(1000,24,14),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 uniforms:{top:{value:new THREE.Color()},bot:{value:new THREE.Color()},glow:{value:new THREE.Color()}},vertexShader:SKY_VS,
 fragmentShader:'uniform vec3 top;uniform vec3 bot;uniform vec3 glow;varying vec3 vP;void main(){float h=clamp(vP.y*1.4+0.02,0.,1.);vec3 c=mix(bot,top,pow(h,0.6));c+=glow*exp(-max(vP.y,0.)*9.);gl_FragColor=vec4(c,1.);}'}));
sky.renderOrder=-1;scene.add(sky);

function mulberry32(a){const f=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};f.get=()=>a|0;f.set=v=>{a=v|0};return f}/*V93.1：可讀寫狀態，讓新增內容不影響既有街景的亂數*/
const rnd=mulberry32(20261107);
const R=(a,b)=>a+(b-a)*rnd(),RI=(a,b)=>Math.floor(a+(b-a+1)*rnd()),pick=a=>a[Math.floor(rnd()*a.length)];
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const FONT='"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei","Heiti TC",sans-serif';
function shade(hex,amt){const c=new THREE.Color(hex);const f=1+amt/100;c.r=clamp(c.r*f,0,1);c.g=clamp(c.g*f,0,1);c.b=clamp(c.b*f,0,1);return '#'+c.getHexString();}

