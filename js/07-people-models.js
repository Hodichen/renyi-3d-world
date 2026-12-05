/* 三重漫遊 — 07-people-models.js
 * 人物管理：Q 版人物模型
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  精細體素人物（方案 B）
// =====================================================================
const G={head:(()=>{const h=new THREE.SphereGeometry(.118,20,16);h.scale(1,1.2,1.08);return h;})(),umb:new THREE.ConeGeometry(.75,.3,12,1,true),stick:new THREE.CylinderGeometry(.012,.012,.95,4)};
function xg(g,x,y,z,sx,sy,sz){const c=g.clone();if(sx!==undefined)c.scale(sx,sy,sz);c.translate(x,y,z);return c;}
// 以頂點顏色合併：每個人物只需要少數幾個網格（效能較好，細節較多）
function vcMerge(parts){let n=0;const gs=parts.map(([g,c])=>{const q=g.index?g.toNonIndexed():g;n+=q.attributes.position.count;return[q,new THREE.Color(c)];});
 const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3);let o=0;
 for(const[q,c]of gs){const p=q.attributes.position,nr=q.attributes.normal;for(let i=0;i<p.count;i++,o++){P[o*3]=p.getX(i);P[o*3+1]=p.getY(i);P[o*3+2]=p.getZ(i);N[o*3]=nr.getX(i);N[o*3+1]=nr.getY(i);N[o*3+2]=nr.getZ(i);C[o*3]=c.r;C[o*3+1]=c.g;C[o*3+2]=c.b;}}
 const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(P,3));G2.setAttribute('normal',new THREE.BufferAttribute(N,3));G2.setAttribute('color',new THREE.BufferAttribute(C,3));G2.computeBoundingSphere();return G2;}
const CHIBI_M=new THREE.MeshLambertMaterial({vertexColors:true}),CHIBI_MI=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x333333});
function xr(g,rx,ry,rz,x,y,z){const c=g.clone();c.rotateX(rx);c.rotateY(ry);c.rotateZ(rz);c.translate(x,y,z);return c;}
// 寫實比例人物（方案 C）：身高約 1.70，頭身比約 1:7；骨架：髖 .88、肩 1.40、頭 1.57
const HIP=0.88;
const CP=(()=>{const C=(rt,rb,h,y,sz,seg)=>{const g=new THREE.CylinderGeometry(rt,rb,h,seg||10);g.scale(1,1,sz||1);g.translate(0,y,0);return g;};
 const Sp=(r,x,y,z,sx,sy,sz)=>{const g=new THREE.SphereGeometry(r,10,8);g.scale(sx||1,sy||1,sz||1);g.translate(x,y,z);return g;};
 const B=(a,b,c,x,y,z)=>xg(new THREE.BoxGeometry(a,b,c),x,y,z);
 const cap=(r,th,y,z,sy)=>{const g=new THREE.SphereGeometry(r,18,10,0,Math.PI*2,0,th);g.scale(1,sy||1.18,1.12);g.translate(0,y,z);return g;};
 return{torso:C(.195,.165,.52,1.15,.6,16),chest:Sp(.05,0,1.41,0,1,.3,1),hip:C(.17,.165,.16,.9,.66,12),shoulderL:Sp(.062,-.185,1.38,0,1,.75,.95),shoulderR:Sp(.062,.185,1.38,0,1,.75,.95),
  skirt:C(.18,.29,.36,.76,.8,14),
  bag:B(.28,.36,.13,0,1.2,-.19),bagFlap:B(.29,.14,.02,0,1.32,-.26),strapL:B(.04,.36,.02,-.1,1.24,.115),strapR:B(.04,.36,.02,.1,1.24,.115),
  legU:C(.078,.062,.44,-.22,1,10),legL:C(.058,.046,.42,-.64,1,10),shoe:B(.105,.075,.26,0,-.845,.045),sole:B(.11,.025,.27,0,-.872,.045),knee:Sp(.06,0,-.43,0),
  armU:C(.05,.044,.3,-.15,1,8),armL:C(.042,.034,.28,-.44,1,8),hand:Sp(.042,0,-.61,0.005,0.8,1.3,0.55),elbow:Sp(.044,0,-.3,0),
  hairTop:cap(.128,1.55,.012,-.006),hairBack:xg(new THREE.CylinderGeometry(.115,.11,.16,14,1,true,Math.PI*0.62,Math.PI*0.76),0,-.03,-.004,1,1,1.12),
  hairLong:xg(new THREE.CylinderGeometry(.12,.14,.36,14,1,false,Math.PI*0.6,Math.PI*0.8),0,-.12,-.01,1,1,1.12),bun:Sp(.06,0,.1,-.13),
  pony:C(.035,.02,.24,-.06,1,6).translate(0,0,-.14),tie:Sp(.03,0,.07,-.135),fringe:[B(.2,.04,.04,0,.095,.105)],
  ears:[Sp(.022,-.118,-.005,0,0.5,1,0.8),Sp(.022,.118,-.005,0,0.5,1,0.8)],
  brim:B(.2,.015,.12,0,.075,.15),capBtn:Sp(.015,0,.155,0),
  helmet:cap(.155,1.75,.01,0,1.12),
  neck:C(.048,.052,.12,-.17,1,8)};})();
Object.assign(CP,{collarRing:B2(.24,.04,.16,0,1.42,.01),flapL:xr(new THREE.BoxGeometry(.09,.012,.07),0.5,0,0.35,-.05,1.415,.1),flapR:xr(new THREE.BoxGeometry(.09,.012,.07),0.5,0,-0.35,.05,1.415,.1),
 placket:B2(.03,.14,.01,0,1.32,.115),emblem:B2(.04,.04,.01,.08,1.3,.112),
 vL:xr(new THREE.BoxGeometry(.02,.13,.01),0,0,0.45,-.03,1.36,.113),vR:xr(new THREE.BoxGeometry(.02,.13,.01),0,0,-0.45,.03,1.36,.113),
 stR1:B2(.02,.2,.01,-.09,1.25,.112),stR2:B2(.02,.2,.01,.09,1.25,.112),stN1:B2(.02,.2,.01,-.15,1.24,.105),stN2:B2(.02,.2,.01,.15,1.24,.105),
 legStL:B2(.012,.36,.03,-.072,-.2,0),legStR:B2(.012,.36,.03,.072,-.2,0),
 sock:xg(new THREE.CylinderGeometry(.05,.05,.12,8),0,-.78,0),sockBand:xg(new THREE.CylinderGeometry(.052,.052,.02,8),0,-.725,0),trim:B2(.26,.02,.16,0,1.41,0),
 shirtHem:xg(new THREE.CylinderGeometry(.175,.172,.05,12),0,.93,0,1,1,.64),collar:B2(.14,.03,.05,0,1.425,.085),
 pocket:B2(.07,.07,.01,-.08,1.22,.112),belt:xg(new THREE.CylinderGeometry(.172,.172,.035,12),0,.965,0,1,1,.65)});
function B2(a,b,c,x,y,z){return xg(new THREE.BoxGeometry(a,b,c),x,y,z);}
const UNI={summer:{shirt:'#dcefe3',pants:'#1f6b4a',lower:'short'},pe:{shirt:'#f7f7f5',pants:'#1d2a5c',lower:'short'},bball:{shirt:'#4b2a7b',pants:'#1b1b1f',lower:'short'}};
const VCG={};function vcGet(key,fn){return VCG[key]||(VCG[key]=fn());}
const FACE={};
function faceMat(skin,v,eye){eye=eye||'#2a1d14';const k=skin+v+eye;if(FACE[k])return FACE[k];
 const t=tex(256,128,(g,W,H)=>{g.fillStyle=skin;g.fillRect(0,0,W,H);const cx=W*0.25,cy=H*0.55;
  const gr=g.createRadialGradient(cx,cy,4,cx,cy,60);gr.addColorStop(0,'rgba(255,255,255,.07)');gr.addColorStop(1,'rgba(0,0,0,.06)');g.fillStyle=gr;g.fillRect(0,0,W,H);
  const br=shade(skin,-70);g.strokeStyle=br;g.lineWidth=2.4;g.lineCap='round';for(const s of[-1,1]){g.beginPath();g.moveTo(cx+s*5,cy-12);g.quadraticCurveTo(cx+s*11,cy-15,cx+s*17,cy-12);g.stroke();}
  for(const s of[-1,1]){const ex=cx+s*11,ey=cy-5;if(v===1){g.strokeStyle='#2a1d14';g.lineWidth=1.6;g.beginPath();g.moveTo(ex-4,ey);g.quadraticCurveTo(ex,ey+2,ex+4,ey);g.stroke();continue;}
   g.fillStyle='#f3efe8';g.beginPath();g.ellipse(ex,ey,4.6,2.4,0,0,7);g.fill();g.fillStyle=eye;g.beginPath();g.arc(ex+(v===3?-0.8:0.4),ey,2.1,0,7);g.fill();g.fillStyle='#000';g.beginPath();g.arc(ex+0.4,ey,1,0,7);g.fill();
   g.strokeStyle=shade(skin,-80);g.lineWidth=1.2;g.beginPath();g.ellipse(ex,ey,4.8,2.6,0,Math.PI*1.05,Math.PI*1.95);g.stroke();}
  g.strokeStyle=shade(skin,-28);g.lineWidth=1.4;g.beginPath();g.moveTo(cx-1,cy-2);g.lineTo(cx-2,cy+8);g.lineTo(cx+2,cy+9);g.stroke();
  g.fillStyle=shade(skin,-35);g.globalAlpha=.5;g.beginPath();g.ellipse(cx,cy+16,6.5,1.8,0,0,7);g.fill();g.globalAlpha=1;
  g.strokeStyle=v===2?'#7a2a24':'#9c5548';g.lineWidth=1.8;g.beginPath();g.moveTo(cx-6,cy+15);g.quadraticCurveTo(cx,cy+(v===2?20:17),cx+6,cy+15);g.stroke();
  g.fillStyle='rgba(220,120,110,.12)';for(const s of[-1,1]){g.beginPath();g.arc(cx+s*15,cy+7,6,0,7);g.fill();}},false);
 return FACE[k]=new THREE.MeshLambertMaterial({map:t});}
const SKINS=['#f6d2b4','#efc4a0','#e3b08b','#d39d78'];
const HAIRS=['#1d1712','#2b2119','#3a2a1e','#4a3526','#6b4a32','#8a8a88','#d9d9d6','#8b3a2e'];
const SHIRTS=['#ffffff','#c9483a','#3a76d6','#e2ad1a','#7cb026','#e98fb4','#6a4c93','#2d3142','#e09858','#2a8d80','#e1e5e8','#9bc1bc','#bda59f','#1f76b4','#555'];
const PANTS=['#2d3142','#3d405b','#22577a','#5c4d3c','#1b263b','#6d6875','#b5838d','#d9d5cc'];
const IMC=new Map();function indoorMat(m){if(!IMC.has(m))IMC.set(m,new THREE.MeshLambertMaterial({color:m.color,map:m.map||null,emissive:0x333333,side:m.side}));return IMC.get(m);}
function makeChibi(o={}){
 const g=new THREE.Group();const UN=o.uniform&&UNI[o.uniform]?o.uniform:'',U=UN?UNI[UN]:null;const skin=o.skin||pick(SKINS),shirt=U?U.shirt:(o.shirt||pick(SHIRTS)),pants=U?U.pants:(o.pants||pick(PANTS)),hair=o.hair||pick(HAIRS);
 const lower=(U&&UN!=='summer')?U.lower:(o.lower||(U?U.lower:(rnd()<0.16?'short':rnd()<0.12?'skirt':'long'))),shoes=o.shoes||pick(['#f2f2f2','#2a2a2a','#3d3d3d','#e8e8e8','#7a5a3c','#1f3b63']),bag=o.bag||null,lng=o.long?1:0;
 const VM=o.indoor?CHIBI_MI:CHIBI_M;
 const rt=new THREE.Group();g.add(rt);const body=new THREE.Mesh(vcGet(`B${shirt}${pants}${lower}${bag}${UN}`,()=>{const p=[[CP.torso,shirt],[CP.hip,pants],[CP.chest,shirt],[CP.shoulderL,shirt],[CP.shoulderR,shirt],[CP.shirtHem,shade(shirt,-12)],[CP.collar,shade(shirt,-22)],[CP.belt,shade(pants,-30)]];if(!U&&rnd()<0.4)p.push([CP.pocket,shade(shirt,-25)]);if(lower==='skirt')p.push([CP.skirt,pants]);if(UN==='summer')p.push([CP.collarRing,'#1f6b4a'],[CP.flapL,'#1f6b4a'],[CP.flapR,'#1f6b4a'],[CP.placket,'#1f6b4a'],[CP.emblem,'#c0392b']);if(UN==='pe')p.push([CP.vL,'#1d2a5c'],[CP.vR,'#1d2a5c'],[CP.stR1,'#c0392b'],[CP.stR2,'#c0392b'],[CP.stN1,'#1d2a5c'],[CP.stN2,'#1d2a5c']);if(UN==='bball')p.push([CP.trim,'#f2c12e']);if(bag)p.push([CP.bag,bag],[CP.bagFlap,bag],[CP.strapL,bag],[CP.strapR,bag]);return vcMerge(p);}),VM);rt.add(body);
 const lg=vcGet(`L${pants}${lower}${skin}${shoes}${UN}`,()=>{const p=[[CP.legU,lower==='skirt'?skin:pants],[CP.knee,lower==='long'?pants:skin],[CP.legL,lower==='long'?pants:skin],[CP.shoe,shoes],[CP.sole,'#e9e6df']];if(lower!=='long'&&(U||o.socks))p.push([CP.sock,'#f6f6f2']);if(UN==='summer')p.push([CP.sockBand,'#222222']);if(UN==='pe')p.push([CP.legStL,'#c0392b'],[CP.legStR,'#c0392b']);return vcMerge(p);});
 const legs=[];for(const sx of[-1,1]){const p=new THREE.Group();p.position.set(sx*.092,HIP,0);const l=new THREE.Mesh(lg,VM);p.add(l);rt.add(p);legs.push(p);}
 const ag=vcGet(`A${shirt}${UN}`,()=>vcMerge([[CP.armU,UN==='bball'?skin:shirt],[CP.elbow,lng?shirt:skin]]));
 const fg=vcGet(`F${shirt}${lng}${skin}`,()=>{const g2=vcMerge([[CP.armL,lng?shirt:skin],[CP.hand,skin]]);g2.translate(0,.3,0);return g2;});
 const arms=[],fore=[];for(const sx of[-1,1]){const p=new THREE.Group();p.position.set(sx*.215,1.385,0);p.rotation.z=sx*.08;p.add(new THREE.Mesh(ag,VM));const f=new THREE.Group();f.position.y=-.3;f.rotation.x=-0.12;f.add(new THREE.Mesh(fg,VM));p.add(f);rt.add(p);arms.push(p);fore.push(f);}
 const head=new THREE.Group();head.position.y=1.575;rt.add(head);
 const fm=faceMat(skin,o.face!=null?o.face:RI(0,2),o.eye);const hm=new THREE.Mesh(G.head,o.indoor?indoorMat(fm):fm);head.add(hm);
 const st=o.helmet?'helmet':(o.style||pick(['short','short','long','bun','cap','pony']));const cap=o.cap||pick(['#e63946','#1d3557','#f1c40f','#2a9d8f']);const tie=o.tie||'#e63946';
 const hg=vcGet(`H${st}${hair}${st==='cap'?cap:''}${o.helmet||''}${skin}${st==='pony'?tie:''}`,()=>{const p=CP.ears.map(e=>[e,skin]);p.push([CP.neck,skin]);
  if(st==='helmet'){p.push([CP.helmet,o.helmet]);}
  else{p.push([CP.hairTop,st==='cap'?cap:hair]);if(st==='cap')p.push([CP.brim,cap],[CP.capBtn,cap]);else for(const f of CP.fringe)p.push([f,hair]);
   p.push([st==='long'?CP.hairLong:CP.hairBack,hair]);if(st==='bun')p.push([CP.bun,hair]);if(st==='pony')p.push([CP.pony,hair],[CP.tie,tie]);}return vcMerge(p);});
 const hr=new THREE.Mesh(hg,VM);head.add(hr);
 let umb=null;if(o.umbrella){umb=new THREE.Group();umb.position.set(.19,1.08,.37);umb.rotation.x=-0.16;umb.rotation.z=0.12;const s=new THREE.Mesh(G.stick,M('#3a3a3a'));s.position.y=.45;umb.add(s);const hd=new THREE.Mesh(new THREE.TorusGeometry(.05,.014,6,10,Math.PI),M('#2a2a2a'));hd.position.set(0,-.02,.05);hd.rotation.y=Math.PI/2;hd.rotation.z=Math.PI;umb.add(hd);const u=new THREE.Mesh(G.umb,new THREE.MeshLambertMaterial({color:o.umbrella,side:THREE.DoubleSide}));u.position.y=1.0;umb.add(u);const tip=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.08,4),M('#3a3a3a'));tip.position.y=1.19;umb.add(tip);for(let k=0;k<8;k++){const a=k/8*Math.PI*2;const rb=new THREE.Mesh(new THREE.BoxGeometry(.01,.01,.74),M('#333'));rb.position.set(Math.sin(a)*.37,.86,Math.cos(a)*.37);rb.rotation.y=a;rb.rotation.x=0.38;umb.add(rb);}rt.add(umb);}
 if(o.shadow!==false){body.castShadow=true;hm.castShadow=true;hr.castShadow=true;}
 g.scale.setScalar(o.scale||1);
 const __c={g,rt,legs,arms,fore,head,umb,phase:rnd()*6,_o:o};(window.ALLCH||(window.ALLCH=[])).push(__c);return __c;}
function animWalk(c,speed,dt){if(c.rt&&c.rt.position.y)c.rt.position.y=0;c.phase+=dt*speed*2.1;const s=Math.sin(c.phase);const a=Math.min(1,speed/2);c.legs[0].rotation.x=s*0.5*a;c.legs[1].rotation.x=-s*0.5*a;c.arms[0].rotation.x=-s*0.42*a;const F=c.fore;if(F)F[0].rotation.x=-0.12-Math.max(0,s)*0.35*a;if(!(c.umb&&c.umb.visible)){c.arms[1].rotation.x=s*0.42*a;c.arms[1].rotation.z=.08;if(F)F[1].rotation.x=-0.12-Math.max(0,-s)*0.35*a;}else{c.arms[1].rotation.x=-0.22;c.arms[1].rotation.z=-0.06;if(F)F[1].rotation.x=-1.38;}}
function poseSit(c,ride){c._ride=!!ride;if(c.rt)c.rt.position.y=-(HIP-0.43)+0.02;c.legs[0].rotation.x=c.legs[1].rotation.x=-1.45;if(ride){c.arms[0].rotation.x=c.arms[1].rotation.x=-1.15;}}

