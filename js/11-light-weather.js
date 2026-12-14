/* 三重漫遊 — 11-light-weather.js
 * 光源與天氣系統：光暈、車燈、雨、時間與天氣
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  光源視覺：地面光暈、濕地倒影、車燈光束、雨
// =====================================================================
const G_PLANE=new THREE.PlaneGeometry(1,1);
const T_POOL=tex(128,128,(g,w,h)=>{const gr=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);gr.addColorStop(0,'rgba(255,255,255,0.9)');gr.addColorStop(.35,'rgba(255,255,255,0.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,w,h);},false);
const T_STREAK=tex(64,256,(g,w,h)=>{for(let y=0;y<h;y++){const t=y/h;const a=Math.pow(1-t,0.7)*(0.6+0.4*Math.sin(y*0.9)*Math.sin(y*0.37));const gr=g.createLinearGradient(0,0,w,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(255,255,255,${clamp(a,0,1)})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,h-1-y,w,1);}},false);
const T_BEAM=tex(64,128,(g,w,h)=>{for(let y=0;y<h;y++){const t=y/h;const half=w/2*(0.15+0.85*t);const gr=g.createLinearGradient(w/2-half,0,w/2+half,0);const a=0.55*(1-t)*(t<0.05?t/0.05:1);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(.5,`rgba(255,255,255,${a})`);gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,h-1-y,w,1);}},false);
const addMat=map=>new THREE.MeshBasicMaterial({map,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffffff,opacity:1});
const poolMat=addMat(T_POOL),streakMat=addMat(T_STREAK),beamMat=addMat(T_BEAM);
poolMat.polygonOffset=true;poolMat.polygonOffsetFactor=-3;poolMat.polygonOffsetUnits=-6;
const dummy=new THREE.Object3D();
let pools,streaks,beams;const MAXS=200,MAXB=60;
function buildLightFX(){
 pools=new THREE.InstancedMesh(G_PLANE,poolMat,LIGHTS.length);pools.frustumCulled=false;
 LIGHTS.forEach((L,i)=>{dummy.position.set(L.x,groundY(L.x,L.z)+0.05,L.z);dummy.rotation.set(-Math.PI/2,0,0);const s=L.r*(L.kind==='lamp'?2.2:1.8);dummy.scale.set(s,s,1);dummy.updateMatrix();pools.setMatrixAt(i,dummy.matrix);
  pools.setColorAt(i,L.c.clone().multiplyScalar(L.kind==='lamp'?0.55:L.kind==='wall'?0.45:0.35));});
 pools.instanceMatrix.needsUpdate=true;pools.instanceColor.needsUpdate=true;scene.add(pools);
 streaks=new THREE.InstancedMesh(G_PLANE,streakMat,MAXS);streaks.frustumCulled=false;streaks.setColorAt(0,new THREE.Color(1,1,1));streaks.count=0;scene.add(streaks);
 beams=new THREE.InstancedMesh(G_PLANE,beamMat,MAXB);beams.frustumCulled=false;beams.setColorAt(0,new THREE.Color(1,1,1));beams.count=0;scene.add(beams);}
const RAIN_N=isTouch?2600:4200;
const rainMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0},uC:{value:new THREE.Vector3()},uA:{value:0.35},uCol:{value:new THREE.Color(0xaab4c4)}},
 vertexShader:`attribute vec4 aO;uniform float uT;uniform vec3 uC;varying float vA;
 void main(){vec3 B=vec3(46.0,26.0,46.0);vec3 p=aO.xyz*B;p.y=mod(p.y-uT*(17.0+aO.w*6.0),B.y);
 p.xz=uC.xz-B.xz*0.5+mod(p.xz-uC.xz+B.xz*0.5,B.xz);vec3 w=vec3(p.x+p.y*0.08,uC.y-9.0+p.y,p.z);
 w.y+=position.y*0.65;w.x+=position.y*0.05;vA=1.0-position.y*0.6;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.0);}`,
 fragmentShader:`uniform float uA;uniform vec3 uCol;varying float vA;void main(){gl_FragColor=vec4(uCol,uA*vA);}`});
let rain;
{const pos=new Float32Array(RAIN_N*6),ao=new Float32Array(RAIN_N*8);for(let i=0;i<RAIN_N;i++){const o=[rnd(),rnd(),rnd(),rnd()];pos[i*6+4]=1;for(let k=0;k<2;k++)ao.set(o,i*8+k*4);}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('aO',new THREE.BufferAttribute(ao,4));rain=new THREE.LineSegments(g,rainMat);rain.frustumCulled=false;scene.add(rain);}
const PLIGHTS=[];for(let i=0;i<(isTouch?3:6);i++){const l=new THREE.PointLight(0xffd8a0,0,20,2);scene.add(l);PLIGHTS.push(l);}

// =====================================================================
//  時間與天氣
// =====================================================================
const PRESETS={
 day:{top:'#5b95d4',bot:'#d6e2ea',glow:'#000000',fog:'#cfdbe4',fogN:90,fogF:380,hs:'#e6efff',hg:'#8f877a',hemi:0.62,sun:'#fff1da',sunI:0.85,dir:[-70,120,60],night:0,lit:2,bloom:[0.18,0.35,0.9],lift:[0,0,0],gain:[1.02,1.0,0.98],gamma:1.0,sat:1.06,expo:1.0},
 dawn:{top:'#6f8fc0',bot:'#f2c7a6',glow:'#3a2010',fog:'#d8c2b4',fogN:70,fogF:340,hs:'#ffd9be',hg:'#6a6058',hemi:0.55,sun:'#ffc9a0',sunI:0.7,dir:[110,28,-30],night:0.25,lit:1.2,bloom:[0.3,0.4,0.8],lift:[0.01,0.0,0.01],gain:[1.05,0.99,0.94],gamma:1.0,sat:1.05,expo:1.0},/*V89：日出（色溫偏暖、太陽低、從東邊）*/
 dusk:{top:'#33466e',bot:'#e79a6b',glow:'#5a2a10',fog:'#a87b6c',fogN:50,fogF:300,hs:'#ffc6a0',hg:'#4f4040',hemi:0.5,sun:'#ffad72',sunI:0.72,dir:[-130,30,20],night:0.6,lit:0.62,bloom:[0.7,0.5,0.62],lift:[0.02,0.0,0.03],gain:[1.06,0.97,0.9],gamma:1.0,sat:1.1,expo:1.0},
 night:{top:'#141028',bot:'#4a3048',glow:'#6a3828',fog:'#2a2030',fogN:40,fogF:300,hs:'#7276a6',hg:'#2a2018',hemi:0.5,sun:'#a8b4e0',sunI:0.2,dir:[50,120,-40],night:1,lit:0.48,bloom:[1.05,0.6,0.5],lift:[0.0,0.012,0.03],gain:[1.1,0.99,0.88],gamma:1.0,sat:1.15,expo:1.15}};
const ST={tod:'day',rain:false,bloom:false,film:false,sound:false,night:1};/*V71：不要光暈和底片*/
const pmrem=new THREE.PMREMGenerator(renderer);let envRT=null;
function buildEnv(p){const es=new THREE.Scene();const sm=new THREE.ShaderMaterial({side:THREE.BackSide,uniforms:{top:{value:new THREE.Color(p.top)},bot:{value:new THREE.Color(p.bot)}},vertexShader:SKY_VS,
  fragmentShader:'uniform vec3 top;uniform vec3 bot;varying vec3 vP;void main(){float h=clamp(vP.y*1.4+0.02,0.,1.);gl_FragColor=vec4(mix(bot,top,pow(h,0.6)),1.);\n#include <encodings_fragment>\n}'});
 es.add(new THREE.Mesh(new THREE.SphereGeometry(10,24,12),sm));
 if(p.night>0.3){for(let i=0;i<40;i++){const a=rnd()*Math.PI*2;const m=new THREE.Mesh(new THREE.BoxGeometry(R(.3,1.2),R(.2,.6),.1),new THREE.MeshBasicMaterial({color:pick([0xffc27a,0xffe0b0,0xdde8ff,0xff6a4a])}));m.position.set(Math.cos(a)*9,R(-1,1.5),Math.sin(a)*9);m.lookAt(0,0,0);es.add(m);}}
 const rt=pmrem.fromScene(es,0.03);if(envRT)envRT.dispose();envRT=rt;for(const w of WET){w.m.envMap=rt.texture;w.m.needsUpdate=true;}for(const m of GLASSM){m.envMap=rt.texture;m.needsUpdate=true;}}
const bRain=document.getElementById('bRain'),bBloom=document.getElementById('bBloom'),bFilm=document.getElementById('bFilm'),bSound=document.getElementById('bSound');
let composer=null,bloom=null,finalPass=null;
function applyPreset(){const p=PRESETS[ST.tod];ST.night=p.night;
 sky.material.uniforms.top.value.set(p.top);sky.material.uniforms.bot.value.set(p.bot);sky.material.uniforms.glow.value.set(p.glow);
 const fogC=new THREE.Color(p.fog);if(ST.rain)fogC.lerp(new THREE.Color(ST.tod==='day'?'#9aa4ad':'#20252e'),0.45);
 scene.fog.color.copy(fogC);scene.background.copy(fogC);scene.fog.far=Math.min(isTouch&&QUALITY.level==='low'?110:QUALITY.view,p.fogF*(ST.rain?0.7:1));scene.fog.near=Math.min(p.fogN*(ST.rain?0.6:1),scene.fog.far*0.45);camera.far=Math.min(1400,QUALITY.view+260);camera.updateProjectionMatrix();/*V88：看多遠由畫質決定*/
 if(ST.rain&&ST.tod==='day'){sky.material.uniforms.top.value.set('#7d8996');sky.material.uniforms.bot.value.set('#a9b2ba');}
 hemi.color.set(p.hs);hemi.groundColor.set(p.hg);hemi.intensity=p.hemi*(ST.rain&&ST.tod==='day'?0.92:1);
 sun.color.set(p.sun);sun.intensity=p.sunI*(ST.rain?0.35:1)*(1-((typeof V50_REAL!=='undefined'&&V50_REAL.auto)?V50_REAL.cloud:0)*.5);SUN_OFF.set(...p.dir);
 U_LIT.value=p.lit;
 for(const{m,k}of NIGHT_EMI)m.emissive.setScalar(k*Math.max(0,p.night-0.05));
 LAMP_WARM.color.set(p.night>0.3?'#ffd9a0':'#c9c3b5');LAMP_LED.color.set(p.night>0.3?'#f2f6ff':'#cfd3d6');
 HEAD_M.color.set(p.night>0.3?'#fff4dc':'#d8d6cc');TAIL_M.color.set(p.night>0.3?'#ff2a2a':'#7a1a1e');
 poolMat.opacity=p.night;
 for(const w of WET){w.m.roughness=ST.rain?w.wet:w.dry;w.m.envMapIntensity=ST.rain?(p.night>0.5?1.1:0.8):0.3;w.m.color.setScalar(ST.rain?0.72:1);}
 ROAD.roughnessMap=ST.rain?T_PUDDLE:null;ROAD.needsUpdate=true;
 if(isTouch)rain.geometry.setDrawRange(0,QUALITY.level==='low'?2200:5200);
 rain.visible=ST.rain;rainMat.uniforms.uA.value=p.night>0.5?0.32:0.4;rainMat.uniforms.uCol.value.set(p.night>0.5?'#8f9bb0':'#c3cad3');
 if(bloom){bloom.enabled=ST.bloom;bloom.strength=p.bloom[0];bloom.radius=p.bloom[1];bloom.threshold=p.bloom[2];}
 if(finalPass){const u=finalPass.uniforms;u.uLift.value.set(...p.lift);u.uGain.value.set(...p.gain);u.uGamma.value=p.gamma;u.uSat.value=p.sat*(ST.rain?0.9:1);u.uExpo.value=p.expo;const nt=p.night>0.5;u.uGrain.value=ST.film?(nt?0.085:0.05):0;u.uVig.value=ST.film?(nt?0.58:0.42):0;u.uBlur.value=ST.film?(nt?1:0.6):0;u.uAsp.value=innerWidth/innerHeight;}
 StreetLight.preset();
 buildEnv(p);
 document.querySelectorAll('[data-tod]').forEach(b=>b.classList.toggle('on',b.dataset.tod===ST.tod));
 bRain.classList.toggle('on',ST.rain);bBloom.classList.toggle('on',ST.bloom);bFilm.classList.toggle('on',ST.film);bSound.classList.toggle('on',ST.sound);
 for(const p2 of peds)if(p2.c.umb)p2.c.umb.visible=ST.rain?p2.umbRain:p2.umbDay;}

const FinalShader={uniforms:{tDiffuse:{value:null},uTime:{value:0},uGrain:{value:0.05},uVig:{value:0.4},uExpo:{value:1},uLift:{value:new THREE.Vector3()},uGain:{value:new THREE.Vector3(1,1,1)},uGamma:{value:1},uSat:{value:1},uBlur:{value:0},uAsp:{value:1}},
 vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tDiffuse;uniform float uTime,uGrain,uVig,uExpo,uGamma,uSat,uBlur,uAsp;uniform vec3 uLift,uGain;varying vec2 vUv;
 float rnd(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec3 c=texture2D(tDiffuse,vUv).rgb;float bl=uBlur*smoothstep(.2,.5,abs(vUv.y-.52));if(bl>0.01){vec3 a=c;float r=bl*.0045;for(int i=0;i<8;i++){float t=float(i)*.785;a+=texture2D(tDiffuse,vUv+vec2(cos(t)/uAsp,sin(t))*r).rgb+texture2D(tDiffuse,vUv+vec2(cos(t+.39)/uAsp,sin(t+.39))*r*2.).rgb;}c=a/17.;}c*=uExpo;c=c*uGain+uLift*(1.0-c);c=pow(max(c,0.0),vec3(1.0/uGamma));
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);float d=distance(vUv,vec2(.5));c*=1.0-uVig*smoothstep(.28,.85,d);
 c+=(rnd(vUv*vec2(1733.,977.)+fract(uTime*7.13))-.5)*uGrain;gl_FragColor=vec4(clamp(c,0.,1.),1.);}`};
function setupComposer(){if(!THREE.EffectComposer||!THREE.UnrealBloomPass||!THREE.ShaderPass||!THREE.RenderPass)return;
 try{const size=renderer.getDrawingBufferSize(new THREE.Vector2());let rt;
  if(!isTouch&&renderer.capabilities.isWebGL2&&THREE.WebGLMultisampleRenderTarget){rt=new THREE.WebGLMultisampleRenderTarget(size.x,size.y,{format:THREE.RGBAFormat});rt.samples=4;}else rt=new THREE.WebGLRenderTarget(size.x,size.y,{format:THREE.RGBAFormat});
  composer=new THREE.EffectComposer(renderer,rt);composer.addPass(new THREE.RenderPass(scene,camera));
  bloom=new THREE.UnrealBloomPass(new THREE.Vector2(size.x/2,size.y/2),0.9,0.55,0.5);composer.addPass(bloom);
  finalPass=new THREE.ShaderPass(FinalShader);composer.addPass(finalPass);composer.setPixelRatio(PR);composer.setSize(innerWidth,innerHeight);}catch(err){console.warn('composer off',err);composer=null;bloom=null;finalPass=null;}}
addEventListener('resize',()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();if(composer)composer.setSize(innerWidth,innerHeight);});

// --- 聲音（合成）
let AC=null;const AG={};
function noiseBuf(brown){const n=AC.sampleRate*3;const b=AC.createBuffer(1,n,AC.sampleRate);const d=b.getChannelData(0);let last=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){last=(last+0.02*w)/1.02;d[i]=last*3.5;}else d[i]=w;}return b;}
function initAudio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return;}
 const master=AC.createGain();master.gain.value=0;master.connect(AC.destination);AG.master=master;
 const mk=(buf,filters,gain)=>{const s=AC.createBufferSource();s.buffer=buf;s.loop=true;let node=s;for(const f of filters){node.connect(f);node=f;}const g=AC.createGain();g.gain.value=gain;node.connect(g);g.connect(master);s.start();return g;};
 const bq=(type,f,q)=>{const x=AC.createBiquadFilter();x.type=type;x.frequency.value=f;if(q)x.Q.value=q;return x;};
 AG.rain=mk(noiseBuf(false),[bq('highpass',500),bq('lowpass',5500)],0);
 AG.drip=mk(noiseBuf(false),[bq('bandpass',2600,3)],0);
 AG.hum=mk(noiseBuf(true),[bq('lowpass',260)],0.18);
 AG.traffic=mk(noiseBuf(true),[bq('bandpass',140,0.8)],0);}
function updateAudio(nearV){if(!AC)return;const t=AC.currentTime;
 AG.master.gain.setTargetAtTime(ST.sound?0.7:0,t,0.3);AG.rain.gain.setTargetAtTime(ST.rain?0.35:0,t,0.5);AG.drip.gain.setTargetAtTime(ST.rain?0.06:0,t,0.5);
 AG.traffic.gain.setTargetAtTime(clamp(nearV,0,1.2),t,0.15);}

