/* 三重漫遊 真實地圖版 — r01-engine.js
 * 遊戲主程式：renderer、場景、相機、天空、太陽、霧、畫質等級（低／中／高／超高／自動）
 * 全部都是一般 <script>，共用全域變數。
 */
const isTouch=matchMedia('(pointer:coarse)').matches||'ontouchstart' in window;
const QPRESETS={low:{name:'低',view:350,shadow:0,pr:0.75},medium:{name:'中',view:550,shadow:1024,pr:1},high:{name:'高',view:850,shadow:2048,pr:1.5},ultra:{name:'超高',view:1300,shadow:4096,pr:2}};
const QORDER=['low','medium','high','ultra'];
const QUALITY=(()=>{let mode='auto';try{mode=localStorage.getItem('scr_quality')||'auto';}catch(_){}if(mode!=='auto'&&!QPRESETS[mode])mode='auto';const level=mode==='auto'?(isTouch?'medium':'high'):mode;return Object.assign({mode,level,target:isTouch?30:60},QPRESETS[level]);})();

const renderer=new THREE.WebGLRenderer({antialias:!isTouch,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,QUALITY.pr));renderer.setSize(innerWidth,innerHeight);
renderer.outputEncoding=THREE.sRGBEncoding;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.info.autoReset=false;
renderer.domElement.id='gl';document.body.prepend(renderer.domElement);
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:99999;background:#111;color:#fff;display:flex;align-items:center;justify-content:center;font:600 20px system-ui;text-align:center;padding:24px';d.textContent='記憶體不夠，畫面被系統關掉了。點一下重新載入';d.onclick=()=>location.reload();document.body.appendChild(d);});

const scene=new THREE.Scene();
const SKY_TOP=new THREE.Color('#6fa3d8'),SKY_BOT=new THREE.Color('#dfe7ec');
scene.background=SKY_BOT.clone();scene.fog=new THREE.Fog(SKY_BOT.clone(),QUALITY.view*0.35,QUALITY.view);
const camera=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,0.3,QUALITY.view+300);
const hemi=new THREE.HemisphereLight('#e8f0ff','#8a8478',0.72);scene.add(hemi);
const sun=new THREE.DirectionalLight('#fff3df',0.9);sun.castShadow=QUALITY.shadow>0;sun.shadow.mapSize.set(QUALITY.shadow||1024,QUALITY.shadow||1024);
Object.assign(sun.shadow.camera,{left:-60,right:60,top:60,bottom:-60,near:1,far:400});sun.shadow.bias=-0.0006;scene.add(sun,sun.target);
const SUN_OFF=new THREE.Vector3(-90,160,70);
// 天空：上藍下淡的漸層球
const sky=new THREE.Mesh(new THREE.SphereGeometry(4000,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:SKY_TOP},bot:{value:SKY_BOT}},
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top;uniform vec3 bot;varying vec3 vP;void main(){float h=clamp(vP.y*1.6,0.,1.);gl_FragColor=vec4(mix(bot,top,pow(h,0.55)),1.);\n#include <encodings_fragment>\n}'}));
sky.renderOrder=-1;scene.add(sky);
const TOD={day:{top:'#6fa3d8',bot:'#dfe7ec',hemi:0.72,sun:'#fff3df',sunI:0.9,off:[-90,160,70],lamp:0},
 dawn:{top:'#7a95c4',bot:'#f2cdb0',hemi:0.55,sun:'#ffc59a',sunI:0.7,off:[180,45,-40],lamp:0.3},
 dusk:{top:'#3a4a78',bot:'#e7a074',hemi:0.5,sun:'#ffab70',sunI:0.6,off:[-200,40,40],lamp:0.7},
 night:{top:'#0e1230',bot:'#2c2440',hemi:0.32,sun:'#9fb0e0',sunI:0.15,off:[60,160,-50],lamp:1}};
let CUR_TOD='day';
function setTod(k){const t=TOD[k];if(!t)return;CUR_TOD=k;SKY_TOP.set(t.top);SKY_BOT.set(t.bot);scene.background.copy(SKY_BOT);scene.fog.color.copy(SKY_BOT);hemi.intensity=t.hemi;sun.color.set(t.sun);sun.intensity=t.sunI;SUN_OFF.set(...t.off);if(window.LAMPS)LAMPS.setNight(t.lamp);}
function applyQuality(level){const q=QPRESETS[level];if(!q)return;Object.assign(QUALITY,q,{level});renderer.setPixelRatio(Math.min(devicePixelRatio,q.pr));renderer.setSize(innerWidth,innerHeight);
 scene.fog.far=q.view;scene.fog.near=q.view*0.35;camera.far=q.view+300;camera.updateProjectionMatrix();sun.castShadow=q.shadow>0;if(q.shadow&&sun.shadow.mapSize.x!==q.shadow){sun.shadow.mapSize.set(q.shadow,q.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}
 if(window.qUI)qUI();}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
// 小工具
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const MATC=new Map();const M=(c,o={})=>{const k=c+JSON.stringify(o);let m=MATC.get(k);if(!m){m=new THREE.MeshLambertMaterial(Object.assign({color:c},o));MATC.set(k,m);}return m;};
function canvasTex(w,h,draw,rep=true){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);if(rep)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());t.encoding=THREE.sRGBEncoding;return t;}
