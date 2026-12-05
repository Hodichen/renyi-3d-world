/* 三重漫遊 — 03-building-tools.js
 * 建築管理：addBox / tower / hollowBox 等建築工具
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  世界建構工具
// =====================================================================
const S=new THREE.Group();scene.add(S);
const colliders=[],walkRects=[],mapRects=[],LIGHTS=[];
function addCol(x1,z1,x2,z2){colliders.push([Math.min(x1,x2),Math.min(z1,z2),Math.max(x1,x2),Math.max(z1,z2)]);}
function groundY(x,z,lv){if(window.RINGS&&z<-331&&z>-341&&Math.abs(x)<10){const d=Math.hypot(x,z+331);for(const r of RINGS)if(d>=r[0]&&d<r[1])return r[2];}if(lv===2)for(const r of walkRects)if(r.lv===2&&x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3])return r[4];for(const r of walkRects)if(r.lv!==2&&x>=r[0]&&x<=r[2]&&z>=r[1]&&z<=r[3])return r[4];for(const o of walkOBB){const dx=x-o[0],dz=z-o[1];if(Math.abs(dx*o[2]+dz*o[3])<=o[4]&&Math.abs(dx*o[3]-dz*o[2])<=o[5])return o[6];}return 0;}
function scaleBoxUV(geo,w,h,d,tu,tv){const uv=geo.attributes.uv;const dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
 for(let f=0;f<6;f++){const[a,b]=dims[f];const sv=(f===2||f===3)?tu:tv;for(let i=0;i<4;i++){const k=f*4+i;uv.setXY(k,uv.getX(k)*a/tu,uv.getY(k)*b/sv);}}uv.needsUpdate=true;}
// ===== V62：每間店都放和店家有關的東西（後檯設備、桌上餐點、牆上商品）=====
const PROPC={};
function PM(c,e){const k=c+(e||'');return PROPC[k]||(PROPC[k]=e?new THREE.MeshLambertMaterial({color:c,emissive:e}):new THREE.MeshLambertMaterial({color:c}));}
function PG(k,f){return PROPC['g'+k]||(PROPC['g'+k]=f());}
function PMESH(geo,mat,x,y,z,ry,sx,sy,sz){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;if(sx)m.scale.set(sx,sy||sx,sz||sx);S.add(m);return m;}
function propsFor(name,kind){const n=name||'';
 if(/豆漿|早點|早餐|早午餐|美芝城|Morning|呷上寶/.test(n))return{st:['griddle','soymilk','toast'],tt:'breakfast'};
 if(/鍋貼|水餃/.test(n))return{st:['dumpling','steamer'],tt:'bowls'};
 if(/饅頭|包子/.test(n))return{st:['steamer','steamer'],tt:'bowls'};
 if(/火鍋|涮涮/.test(n))return{st:['fridge'],tt:'hotpot'};
 if(/麥當|漢堡|BURGER|大帥/.test(n))return{st:['fryer','griddle','cups'],tt:'trays'};
 if(/義大利|義麵|PESTO/.test(n))return{st:['wine','noodle'],tt:'pasta'};
 if(/咖啡|Something/.test(n))return{st:['coffee','cake'],tt:'cups'};
 if(/甜點|蛋糕/.test(n))return{st:['cake','coffee'],tt:'cake'};
 if(/粥/.test(n))return{st:['congee','bento'],tt:'bowls'};
 if(/蔥油餅/.test(n))return{st:['pancake','pancake'],tt:'breakfast'};
 if(/飯糰/.test(n))return{st:['riceball','soymilk'],tt:'breakfast'};
 if(/池上|飯包|便當|雞肉飯|小吃|飯/.test(n))return{st:['bento','riceball'],tt:'bento'};
 if(/麵|羹|拉麵/.test(n))return{st:['noodle','noodle'],tt:'bowls'};
 if(kind==='tea')return{st:['cups','cups'],tt:null};
 if(kind==='pet')return{st:['cages'],tt:null};
 if(kind==='lottery')return{st:['scratch'],tt:null};
 if(kind==='betel')return{st:['betelbox'],tt:null};
 if(kind==='kinder'||kind==='school')return{st:['toys'],tt:kind==='school'?'books':null};
 if(kind==='food')return{st:['noodle','bento'],tt:'bowls'};
 if(kind==='fast')return{st:['fryer','cups'],tt:'trays'};
 return null;}
// 桌上的東西
function TABLETOP(h,u,q,tt){if(!tt)return;const y=0.79,P=(du,dq)=>h.W(u+du,q+dq);const r=()=>rnd()*6.28;
 const bowl=PG('bowl',()=>new THREE.CylinderGeometry(0.085,0.055,0.07,12)),plate=PG('plate',()=>new THREE.CylinderGeometry(0.13,0.11,0.02,14)),box=PG('box',()=>new THREE.BoxGeometry(1,1,1)),cup=PG('cup',()=>new THREE.CylinderGeometry(0.04,0.03,0.12,10)),blob=PG('blob',()=>new THREE.SphereGeometry(0.07,8,6));
 for(const s of[-1,1]){const p=P(s*0.18,s*0.06);
  if(tt==='bowls'){PMESH(bowl,PM('#f2efe8'),p[0],y+0.035,p[1]);PMESH(blob,PM(pick(['#e8c070','#c8803a','#f2e6b0'])),p[0],y+0.06,p[1],0,0.9,0.25,0.9);PMESH(box,PM('#6a4a2a'),p[0]+0.11,y+0.01,p[1],r(),0.02,0.01,0.22);}
  if(tt==='trays'){PMESH(box,PM('#c8302a'),p[0],y+0.01,p[1],r(),0.36,0.02,0.27);PMESH(PG('bun',()=>new THREE.CylinderGeometry(0.06,0.065,0.06,12)),PM('#c98a3a'),p[0]-0.06,y+0.05,p[1]);PMESH(box,PM('#d42a2a'),p[0]+0.08,y+0.06,p[1],0,0.07,0.1,0.05);PMESH(box,PM('#f2c12e'),p[0]+0.08,y+0.12,p[1],0,0.06,0.04,0.04);PMESH(cup,PM('#f4f4f2'),p[0]+0.02,y+0.07,p[1]+0.09);}
  if(tt==='breakfast'){PMESH(plate,PM('#fafafa'),p[0],y+0.01,p[1]);PMESH(box,PM('#f2d8a0'),p[0],y+0.04,p[1],r(),0.14,0.05,0.1);PMESH(cup,PM(pick(['#c9a46a','#f4f4f2'])),p[0]+0.14,y+0.07,p[1]);}
  if(tt==='pasta'){PMESH(plate,PM('#fafafa'),p[0],y+0.01,p[1]);PMESH(blob,PM(pick(['#f2e0b0','#d9502a','#6a9a3a'])),p[0],y+0.04,p[1],0,1.3,0.35,1.3);PMESH(cup,PM('#e8f2f6'),p[0]+0.15,y+0.07,p[1]);}
  if(tt==='bento'){PMESH(box,PM('#b88a55'),p[0],y+0.03,p[1],r(),0.22,0.05,0.16);PMESH(box,PM('#f2efe8'),p[0],y+0.06,p[1],0,0.08,0.01,0.12);}
  if(tt==='cups'){PMESH(cup,PM('#f4f4f2'),p[0],y+0.07,p[1]);PMESH(plate,PM('#fafafa'),p[0]+0.12,y+0.01,p[1],0,0.6,1,0.6);}
  if(tt==='cake'){PMESH(plate,PM('#fafafa'),p[0],y+0.01,p[1]);PMESH(PG('cake',()=>new THREE.CylinderGeometry(0.06,0.06,0.07,3)),PM(pick(['#f6e0e8','#6a3a22','#f2e6b0'])),p[0],y+0.05,p[1]);}
  if(tt==='books'){PMESH(box,PM(pick(['#2a6ab0','#c0392b','#2a9d8f'])),p[0],y+0.015,p[1],r()*0.2,0.2,0.02,0.28);PMESH(box,PM('#f2f2ee'),p[0]+0.12,y+0.006,p[1],0,0.15,0.006,0.2);}}}
// 後檯設備（沿後牆）
function PROPS(h,list,o){if(!list||!list.length)return;const UL=h.UL,DL=h.DL,steel=PM('#b9bec2'),dark=PM('#2a2a2a');const n=list.length,seg=(UL-0.8)/n;
 list.forEach((k,i)=>{const u1=0.4+i*seg,u2=u1+seg-0.1,uc=(u1+u2)/2,d1=DL-0.72,d2=DL-0.06,dc=(d1+d2)/2,Y=0.9;const at=(du,dd)=>h.W(uc+du,dc+dd);
  const base=()=>h.B(u1,u2,d1,d2,0.16,0.74,steel,{col:1});
  if(k==='griddle'){base();h.B(u1+0.05,u2-0.05,d1+0.08,d2-0.08,Y,0.04,dark);for(let j=0;j<4;j++){const p=at((j-1.5)*0.22,0);PMESH(PG('egg',()=>new THREE.CylinderGeometry(0.06,0.06,0.01,10)),PM('#fafafa'),p[0],Y+0.05,p[1]);PMESH(PG('yolk',()=>new THREE.SphereGeometry(0.025,8,6)),PM('#f2b01e'),p[0],Y+0.06,p[1]);}}
  else if(k==='soymilk'){base();for(const du of[-0.25,0.25]){const p=at(du,0);cyl(p[0],Y,p[1],0.17,0.17,0.6,PM('#d8dcdf','#222'),14);cyl(p[0],Y+0.6,p[1],0.18,0.18,0.04,dark,14);}}
  else if(k==='toast'){base();for(let j=0;j<3;j++){const p=at((j-1)*0.25,0);PMESH(PG('bx',()=>new THREE.BoxGeometry(1,1,1)),PM('#e8c890'),p[0],Y+0.12,p[1],0,0.18,0.24,0.12);}}
  else if(k==='dumpling'){base();h.B(u1+0.05,u2-0.05,d1+0.06,d2-0.06,Y,0.05,dark);for(let a=0;a<4;a++)for(let b=0;b<3;b++){const p=at((a-1.5)*0.12,(b-1)*0.12);PMESH(PG('dp',()=>new THREE.SphereGeometry(0.04,8,6)),PM('#f2dca0'),p[0],Y+0.07,p[1],0,1.6,0.6,0.8);}}
  else if(k==='steamer'){base();for(const du of[-0.2,0.2]){const p=at(du,0);for(let j=0;j<4;j++)cyl(p[0],Y+j*0.13,p[1],0.2,0.2,0.12,PM(j===3?'#c9a46a':'#b88a55'),14);}}
  else if(k==='noodle'){base();for(const du of[-0.24,0.24]){const p=at(du,0);cyl(p[0],Y,p[1],0.22,0.2,0.32,PM('#c9ced2','#111'),14);const w=new THREE.Mesh(PG('wat',()=>new THREE.CircleGeometry(0.2,14)),PM('#e8dcc0','#333'));w.rotation.x=-Math.PI/2;w.position.set(p[0],Y+0.31,p[1]);S.add(w);
    const st=new THREE.Mesh(PG('steam',()=>new THREE.PlaneGeometry(0.4,0.7)),PROPC.steam||(PROPC.steam=new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.18,depthWrite:false,side:THREE.DoubleSide})));st.position.set(p[0],Y+0.75,p[1]);st.rotation.y=h.RO;S.add(st);}}
  else if(k==='fryer'){base();for(const du of[-0.18,0.18]){h.B(uc+du-0.15,uc+du+0.15,d1+0.1,d2-0.1,Y,0.05,PM('#c9a24a','#3a2a00'));h.B(uc+du-0.13,uc+du+0.13,d1+0.12,d2-0.12,Y+0.05,0.12,PM('#888'));}}
  else if(k==='cups'){base();h.B(uc-0.2,uc+0.2,d1+0.1,d2-0.1,Y,0.45,PM('#e8e8e4'));h.B(uc-0.15,uc+0.15,d1+0.08,d1+0.1,Y+0.15,0.15,PM('#2a2a2a'));for(let j=0;j<5;j++){const p=at(-0.38+j*0.04*0,(j-2)*0.08);cyl(p[0]-0.0,Y,p[1],0.045,0.035,0.35,PM('#f2f6f8'),10);}const p2=at(0.38,0);cyl(p2[0],Y,p2[1],0.1,0.1,0.25,PM('#3a2a1a'),10);}
  else if(k==='bento'){base();const gl=PROPC.gl||(PROPC.gl=new THREE.MeshLambertMaterial({color:'#e6f2f6',transparent:true,opacity:0.3,depthWrite:false}));h.B(u1+0.02,u2-0.02,d1,d2,Y,0.4,gl);for(let a=0;a<4;a++)for(let b=0;b<2;b++){const p=at((a-1.5)*((u2-u1)/4.5),(b-0.5)*0.3);PMESH(PG('bx',()=>new THREE.BoxGeometry(1,1,1)),PM(pick(['#c58a3a','#7ab648','#d9a24a','#b5562f','#e9d6a0'])),p[0],Y+0.04,p[1],0,0.18,0.05,0.13);}}
  else if(k==='riceball'){base();const p=at(-0.2,0);cyl(p[0],Y,p[1],0.22,0.2,0.3,PM('#a8743a'),14);const w=new THREE.Mesh(PG('wat',()=>new THREE.CircleGeometry(0.2,14)),PM('#f6f4ee'));w.rotation.x=-Math.PI/2;w.position.set(p[0],Y+0.29,p[1]);S.add(w);for(let j=0;j<3;j++){const q=at(0.15+j*0.12,0);PMESH(PG('bx',()=>new THREE.BoxGeometry(1,1,1)),PM(pick(['#f2c12e','#6a3a1a','#c8803a'])),q[0],Y+0.03,q[1],0,0.1,0.06,0.3);}}
  else if(k==='pancake'){base();const p=at(0,0);cyl(p[0],Y,p[1],0.3,0.3,0.04,dark,18);for(let j=0;j<3;j++){const q=at((j-1)*0.16,0.05);cyl(q[0],Y+0.04,q[1],0.09,0.09,0.015,PM('#e8b860'),12);}}
  else if(k==='congee'){base();for(const du of[-0.3,0,0.3]){const p=at(du,0);cyl(p[0],Y,p[1],0.14,0.13,0.25,PM('#c9ced2','#111'),12);const w=new THREE.Mesh(PG('wat2',()=>new THREE.CircleGeometry(0.13,12)),PM('#f6f0e0'));w.rotation.x=-Math.PI/2;w.position.set(p[0],Y+0.24,p[1]);S.add(w);}}
  else if(k==='coffee'){base();h.B(uc-0.25,uc+0.15,d1+0.08,d2-0.12,Y,0.42,PM('#c9ced2','#111'));h.B(uc-0.22,uc+0.12,d1+0.06,d1+0.08,Y+0.2,0.06,PM('#1d1d1f'));const p=at(0.3,0);cyl(p[0],Y,p[1],0.07,0.09,0.32,PM('#1d1d1f'),10);cyl(p[0],Y+0.32,p[1],0.09,0.05,0.12,PM('#e8e8e4'),10);}
  else if(k==='cake'){base();const gl=PROPC.gl||(PROPC.gl=new THREE.MeshLambertMaterial({color:'#e6f2f6',transparent:true,opacity:0.3,depthWrite:false}));h.B(u1+0.02,u2-0.02,d1,d2,Y,0.55,gl);for(const yy of[0,0.27])for(let a=0;a<3;a++){const p=at((a-1)*((u2-u1)/3.5),0);cyl(p[0],Y+yy+0.01,p[1],0.09,0.09,0.1,PM(pick(['#f6e0e8','#6a3a22','#f2e6b0','#e8a0a0','#fafafa'])),12);}}
  else if(k==='wine'){h.B(u1,u2,DL-0.3,DL-0.05,1.0,0.04,PM('#6a4a2a'));h.B(u1,u2,DL-0.3,DL-0.05,1.5,0.04,PM('#6a4a2a'));for(const yy of[1.04,1.54])for(let a=0;a<Math.floor((u2-u1)/0.14);a++){const p=h.W(u1+0.08+a*0.14,DL-0.18);cyl(p[0],yy,p[1],0.035,0.035,0.28,PM(pick(['#1f3a2a','#4a1a1a','#e8d8a0'])),8);}}
  else if(k==='fridge'){h.B(u1,u2,d1,d2,0.16,1.9,PM('#dfeef4','#1a2a30'),{col:1});for(let a=0;a<3;a++)h.B(u1+0.05,u2-0.05,d1-0.01,d1,0.5+a*0.5,0.02,PM('#9aa0a6'));for(let j=0;j<8;j++){const p=at((rnd()-0.5)*(u2-u1-0.2),-0.2);PMESH(PG('bx',()=>new THREE.BoxGeometry(1,1,1)),PM(pick(['#d9502a','#f2e6c8','#7ab648','#c8302a'])),p[0],0.55+RI(0,2)*0.5,p[1],0,0.14,0.08,0.14);}}
  else if(k==='cages'){for(let a=0;a<2;a++)for(let b=0;b<Math.max(1,Math.floor((u2-u1)/0.65));b++){const cu=u1+0.05+b*0.65,yy=0.16+a*0.7;h.B(cu,cu+0.6,d1-0.1,d2,yy,0.6,PROPC.cage||(PROPC.cage=new THREE.MeshLambertMaterial({color:'#c9ced2',transparent:true,opacity:0.35,depthWrite:false})));
    const p=h.W(cu+0.3,dc);const col=pick(['#f2e6c8','#c8803a','#2a2a2a','#fafafa','#9a6a3a']);PMESH(PG('dog',()=>new THREE.SphereGeometry(0.12,10,8)),PM(col),p[0],yy+0.12,p[1],0,1.3,0.9,1);PMESH(PG('dh',()=>new THREE.SphereGeometry(0.085,10,8)),PM(col),p[0],yy+0.25,p[1]-0.0);}}
  else if(k==='scratch'){const t=SH_IT(tex(256,128,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);for(let a=0;a<8;a++)for(let b=0;b<4;b++){g.fillStyle=pick(['#e63946','#f2c12e','#2a9d8f','#3a86ff','#f4a261','#8a5ab0','#2ab06a']);g.fillRect(4+a*31.5,4+b*31,28,27);g.fillStyle='#fff';g.font='800 9px sans-serif';g.textAlign='center';g.fillText('$'+pick([100,200,500,1000,2000]),18+a*31.5,22+b*31);}},false),0.4);
    h.P(uc,1.8,DL-0.04,u2-u1,1.1,t,h.RO+Math.PI);base();h.B(uc-0.2,uc+0.2,d1+0.1,d2-0.1,Y,0.3,PM('#2a2a2a'));}
  else if(k==='betelbox'){base();for(let j=0;j<6;j++){const p=at((j-2.5)*0.12,0);PMESH(PG('bx',()=>new THREE.BoxGeometry(1,1,1)),PM(pick(['#2a8a3a','#f2f2ee','#c8302a'])),p[0],Y+0.04,p[1],0,0.09,0.06,0.09);}const p=at(0.35,0);cyl(p[0],Y,p[1],0.08,0.08,0.22,PROPC.gl||(PROPC.gl=new THREE.MeshLambertMaterial({color:'#e6f2f6',transparent:true,opacity:0.3,depthWrite:false})),10);}
  else if(k==='toys'){h.B(u1,u2,d1,d2,0.16,1.4,PM('#f2e6c8'),{col:1});for(const yy of[0.6,1.0,1.56])for(let a=0;a<Math.floor((u2-u1)/0.22);a++){const p=h.W(u1+0.1+a*0.22,d1-0.05);PMESH(PG('bx',()=>new THREE.BoxGeometry(1,1,1)),PM(pick(['#e63946','#2a9d8f','#f4a261','#f2c12e','#3a86ff'])),p[0],yy-0.04,p[1],rnd(),0.16,0.16,0.16);}}
 });}
const PROP_KEY={yf:{st:['griddle','toast','soymilk'],tt:'breakfast'},jy:{st:['bento','riceball'],tt:'bowls'},mt:{st:['griddle','soymilk'],tt:'breakfast'},hb:{st:['fryer','griddle','cups'],tt:'trays'},yx:{st:['noodle','noodle'],tt:'bowls'},
 omy:{st:['griddle','fryer','coffee'],tt:'trays'},ym:{st:['noodle','wine'],tt:'pasta'},jsp:{st:['griddle','toast','soymilk'],tt:'breakfast'},sx:{st:['fridge'],tt:null},lot:{st:['scratch'],tt:null},xx:{st:['toys'],tt:'books'},dyd:{st:['toys'],tt:null}};
// V59: 每家店的室內各自不同（照使用者照片）：SHOP_STYLE[店家key] = {cf:覆寫設定, deco:室內擺設}
function STYLE(h,d,cf){const{B,P,C,UL,DL,RO,RU}=h,H=cf.H||3.4,mt=(c,k=0.22)=>SH_IE(c,k),blk=SH_IE('#1e1e1e',0.1);
 if(d.wains){const m=mt(d.wains[1]),hh=d.wains[0];B(0.3,UL-0.3,DL-0.04,DL-0.01,0.16,hh,m);B(0.01,0.04,0.3,DL,0.16,hh,m);B(UL-0.04,UL-0.01,0.3,DL,0.16,hh,m);if(d.wains[2])B(0,UL,DL-0.05,DL-0.01,0.16+hh,0.04,mt(d.wains[2]));}
 if(d.band){const m=mt(d.band,0.4);B(0,UL,DL-0.07,DL-0.01,H-0.3,0.24,m);B(0.01,0.07,0,DL,H-0.3,0.24,m);B(UL-0.07,UL-0.01,0,DL,H-0.3,0.24,m);}
 if(d.grid){const gm=mt('#b9b6ae');for(let u=0.6;u<UL;u+=0.6)B(u-0.012,u+0.012,0,DL,H-0.025,0.02,gm);for(let q=0.6;q<DL;q+=0.6)B(0,UL,q-0.012,q+0.012,H-0.025,0.02,gm);}
 if(d.track){for(const q of[1.4,DL*0.55]){B(0.5,UL-0.5,q-0.02,q+0.02,H-0.18,0.04,blk);for(let u=1;u<UL-0.8;u+=1.4)C(u,H-0.42,q,0.06,0.05,0.22,blk,8);}}
 if(d.fan){const p=d.fan;C(p[0],H-0.1,p[1],0.35,0.35,0.06,mt('#e8e6e0'),16);}
 for(const u of d.ac||[])B(u-0.5,u+0.5,DL-0.26,DL-0.02,H-0.72,0.3,mt('#f2f0ea',0.3));
 const seatM=mt(d.seat||'#5a3a2a',0.15),topM=mt(d.top||'#c9a46a',0.2),wood=mt('#b88a55',0.2);
 const chair=(cu,cd,du,dd,ty)=>{if(ty==='stool'){C(cu,0.16,cd,0.025,0.035,0.44,blk,5);C(cu,0.6,cd,0.17,0.17,0.04,wood,12);return;}
  if(ty==='high'){C(cu,0.16,cd,0.025,0.035,0.62,blk,5);C(cu,0.78,cd,0.18,0.18,0.05,seatM,12);B(cu-0.18+du*0.36,cu+0.18+du*0.36-(du?0.3:0),cd-0.18+dd*0.36,cd+0.18+dd*0.36-(dd?0.3:0),0.83,0.3,seatM);return;}
  const s=0.21;for(const[a,b]of[[-1,-1],[-1,1],[1,-1],[1,1]])B(cu+a*0.17-0.015,cu+a*0.17+0.015,cd+b*0.17-0.015,cd+b*0.17+0.015,0.16,0.3,ty==='eames'?wood:blk);
  if(ty==='eames'){C(cu,0.44,cd,0.23,0.19,0.07,seatM,14);}else B(cu-s,cu+s,cd-s,cd+s,0.44,0.08,seatM);
  const bu=cu+du*0.2,bd=cd+dd*0.2;if(du)B(bu-0.035,bu+0.035,cd-s,cd+s,0.52,ty==='eames'?0.36:0.5,seatM);else B(cu-s,cu+s,bd-0.035,bd+0.035,0.52,ty==='eames'?0.36:0.5,seatM);};
 const tw=d.tw||0.75,td=d.td||0.7;
 for(const t of d.tables||[]){const[u,q,n=2,ty]=t,cty=ty||d.chair||'back';B(u-tw/2,u+tw/2,q-td/2,q+td/2,0.74,0.05,topM,{col:1});B(u-0.05,u+0.05,q-0.05,q+0.05,0.16,0.58,blk);B(u-0.22,u+0.22,q-0.22,q+0.22,0.16,0.03,blk);
  const ps=[[-1,0],[1,0],[0,-1],[0,1]].slice(0,n);for(const[a,b]of ps){const cty2=Array.isArray(cty)?cty[(Math.abs(u*7+q*3+a+b*2)|0)%cty.length]:cty;chair(u+a*(tw/2+0.34),q+b*(td/2+0.34),a,b,cty2);}
  if(d.tt)TABLETOP(h,u,q,d.tt);
  if(d.pots)for(const k of[-1,1]){const pu=u+k*tw*0.25;C(pu,0.785,q,0.15,0.15,0.012,mt('#c9ced2',0.4),16);C(pu,0.79,q,0.11,0.11,0.012,mt('#2a2a2a',0.1),14);}}
 for(const t of d.stools||[])chair(t[0],t[1],0,0,'stool');
 if(d.bar){const[u1,u2,col]=d.bar;B(u1,u2,0.15,0.5,1.0,0.05,mt(col||'#b88a55'));B(u1,u2,0.42,0.46,0.16,0.84,blk);for(let u=u1+0.35;u<u2-0.2;u+=0.7)chair(u,0.85,0,1,'high');}
 const art=(wall,u,y,w,hh,draw,k=0.35)=>{const cw=Math.min(512,Math.max(64,Math.round(160*w))),ch=Math.max(32,Math.round(cw*hh/w));const m=SH_IT(tex(cw,ch,draw,false),k);
  if(wall==='B')P(u,y,DL-0.03,w,hh,m,RO);else if(wall==='L')P(0.06,y,u,w,hh,m,RU);else P(UL-0.06,y,u,w,hh,m,RU+Math.PI);};
 for(const a of d.art||[])art(...a);
 for(const f of d.freezers||[]){const[u,q,L,alongD]=f;const a=alongD?[u-0.4,u+0.4,q-L/2,q+L/2]:[u-L/2,u+L/2,q-0.4,q+0.4];B(a[0],a[1],a[2],a[3],0.16,0.8,mt('#f4f4f2',0.3),{col:1});B(a[0]+0.05,a[1]-0.05,a[2]+0.05,a[3]-0.05,0.96,0.04,new THREE.MeshLambertMaterial({color:'#bfe3f0',emissive:0x223a44}));}
 for(const c of d.cabinets||[]){const[u1,u2,q,col]=c;B(u1,u2,q-0.25,q+0.25,0.16,1.9,new THREE.MeshLambertMaterial({color:'#dff0f4',transparent:true,opacity:0.35,depthWrite:false}),{col:1});
  for(let s=0;s<3;s++){B(u1+0.03,u2-0.03,q-0.22,q+0.22,0.5+s*0.5,0.02,mt('#cfd3d6'));for(let u=u1+0.18;u<u2-0.1;u+=0.3){const p=h.W(u,q);const hm=new THREE.Mesh(new THREE.SphereGeometry(0.12,10,6,0,Math.PI*2,0,Math.PI/2),M(pick(col||['#c0392b','#1d1d1d','#f2f2ee','#2f6fd6','#e8b62e'])));hm.position.set(p[0],0.52+s*0.5,p[1]);S.add(hm);}}}
 if(d.curtain){const[u1,u2]=d.curtain;const t=tex(128,128,(g,Wd,Hh)=>{g.clearRect(0,0,Wd,Hh);for(let x=2;x<Wd;x+=6)for(let y=0;y<Hh;y+=5){g.fillStyle=pick(['#e8a0b4','#f2d070','#d8d8d8','#c48ab8']);g.fillRect(x,y,3,3);}},true);t.repeat.set((u2-u1)*2,1.5);
  P((u1+u2)/2,1.9,0.2,u2-u1,1.9,new THREE.MeshLambertMaterial({map:t,transparent:true,side:THREE.DoubleSide,emissive:0x221a1e}),RO);}
 if(d.lamps)for(const[u,q]of d.lamps){C(u,H-0.9,q,0.02,0.02,0.75,blk,4);C(u,H-1.05,q,0.08,0.2,0.18,mt(d.lampCol||'#6aa87a',0.3),12);}
 if(d.ext)d.ext(h,mt);}
const SDRAW={
 omy:(g,W,Hh)=>{g.fillStyle='#f3efe6';g.fillRect(0,0,W,Hh);g.fillStyle='#f2c49a';g.beginPath();g.arc(30,Hh,70,0,7);g.fill();g.fillStyle='#e8735a';g.beginPath();g.arc(W-20,Hh*0.5,60,0,7);g.fill();
  g.fillStyle='#f2c49a';g.beginPath();g.arc(W*0.24,Hh*0.46,30,Math.PI,0);g.fill();g.fillStyle='#3a9a48';g.fillRect(W*0.24-30,Hh*0.5,60,8);g.fillStyle='#2a2a2a';g.fillRect(W*0.24-30,Hh*0.62,60,6);g.fillStyle='#f2c49a';g.fillRect(W*0.24-28,Hh*0.7,56,12);
  SH_TXT(g,'OMG',W*0.38,Hh*0.32,40,'#2a2a2a','900','sans-serif');SH_TXT(g,'BURGER',W*0.4,Hh*0.72,32,'#2a2a2a','900','sans-serif');SH_TXT(g,'我的漢堡',W*0.6,Hh*0.72,32,'#2a2a2a');g.font='800 12px sans-serif';g.fillStyle='#2a2a2a';g.textAlign='left';['BURGER','BRUNCH','COFFEE'].forEach((s,i)=>g.fillText(s,W*0.47,Hh*0.2+i*14));},
 yf:(g,W,Hh)=>{g.fillStyle='#ef6a1c';g.fillRect(0,0,W,Hh);g.strokeStyle='#ddd';g.lineWidth=4;g.strokeRect(2,2,W-4,Hh-4);g.fillStyle='#fff';g.beginPath();g.ellipse(W*0.2,Hh/2,W*0.15,Hh*0.42,0,0,7);g.fill();g.beginPath();g.ellipse(W*0.88,Hh/2,W*0.1,Hh*0.42,0,0,7);g.fill();
  SH_TXT(g,'妘芳',W*0.15,Hh*0.5,52,'#5a3420');SH_TXT(g,'早午餐',W*0.28,Hh*0.56,22,'#5a3420');SH_TXT(g,'248',W*0.87,Hh*0.48,46,'#5a3420','900','sans-serif');SH_TXT(g,'愛發',W*0.95,Hh*0.28,18,'#ef6a1c');SH_TXT(g,'愛你一起發!',W*0.88,Hh*0.84,13,'#ef6a1c','700');SH_TXT(g,'訂餐專線：02-2989XXXX',W*0.66,Hh*0.8,16,'#5a2a10','800');},
 dyd:(g,W,Hh)=>{g.fillStyle='#bfe9ea';g.fillRect(0,0,W,Hh);g.fillStyle='#f4bcd0';g.beginPath();g.ellipse(W*0.1,Hh,W*0.22,Hh*0.6,0,0,7);g.fill();g.fillStyle='#f7d9a0';g.beginPath();g.ellipse(W*0.9,Hh,W*0.2,Hh*0.6,0,0,7);g.fill();
  g.strokeStyle='#3a3a3a';g.lineWidth=4;g.beginPath();g.arc(W*0.3,Hh*0.55,22,0,7);g.stroke();SH_TXT(g,'☝',W*0.3,Hh*0.5,30,'#3a3a3a','400','sans-serif');SH_TXT(g,'多一點團購',W*0.52,Hh*0.42,46,'#3a3a3a');SH_TXT(g,'EXTRA  Group  Buying',W*0.52,Hh*0.82,16,'#3a3a3a','800','sans-serif');
  [['生活百貨','#f4a7b9'],['冷凍食品','#f7c46a'],['各國零食','#8fd17a']].forEach(([s,c],i)=>{g.fillStyle=c;g.fillRect(W*0.82,8+i*27,W*0.16,22);SH_TXT(g,s,W*0.9,19+i*27,14,'#fff');});}};
window.SHOP_STYLE={
 yf:{cf:{kind:'none',wall:'#cfcac2',floor:'#a9a49c',counterU:[5.2,7.9],counterD:7.2,sign:SDRAW.yf,counterTop:'#c9a46a',counter:'#d8c39a'},
  deco:{grid:1,fan:[4,3.2],seat:'#9ab52e',top:'#b8a58a',tables:[[1.1,1.6,1,'back'],[1.1,3.2,1],[1.1,4.8,1],[1.1,6.4,1],[3.0,3.0,2]],
   art:[['L',3.6,2.2,4.2,1.4,(g,W,Hh)=>{const cs=['#d9c6a6','#c8302a','#e8e2d6','#1f8a4a','#e2d6bf','#8ab83a'];cs.forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*W/6,0,W/6,Hh);});['Fresh','Delicious','Fast','Healthy','Handmade','Natural'].forEach((s,i)=>SH_TXT(g,s,(i+0.5)*W/6,Hh*0.3+(i%2)*Hh*0.4,16,i%2?'#fff':'#c8302a','800','serif'));g.fillStyle='#e9a23b';g.beginPath();g.arc(W*0.08,Hh*0.65,18,0,7);g.fill();}],
    ['B',2.2,1.7,3.6,1.9,(g,W,Hh)=>{g.fillStyle='#f4f2ee';g.fillRect(0,0,W,Hh);g.fillStyle='#e9b44a';g.fillRect(0,Hh*0.7,W,Hh*0.3);g.fillStyle='#c8302a';g.fillRect(0,Hh*0.82,W*0.6,Hh*0.08);SH_TXT(g,'美味Morning Call',W*0.35,Hh*0.22,24,'#c8302a','800');g.fillStyle='#fff';g.beginPath();g.arc(W*0.62,Hh*0.5,26,0,7);g.fill();g.fillStyle='#f2e0c8';g.beginPath();g.arc(W*0.62,Hh*0.62,18,0,7);g.fill();g.fillStyle='#c8302a';g.fillRect(W*0.6,Hh*0.72,10,20);}]],
   ext:(h,mt)=>{const sh=SH_IT(tex(128,128,(g,W,Hh)=>{g.fillStyle='#3a5e8a';g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=5){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,y,W,2);}},false),0.15);h.P(1.6,1.5,-0.03,3.2,2.7,sh,h.RO);
    const aw=new THREE.MeshLambertMaterial({map:tex(256,32,(g,W,Hh)=>{g.fillStyle='#8a3a3a';g.fillRect(0,0,W,Hh*0.6);for(let x=0;x<W;x+=16){g.beginPath();g.arc(x+8,Hh*0.6,8,0,Math.PI);g.fill();}},false),transparent:true,side:THREE.DoubleSide});h.B(-0.3,h.UL+0.3,-1.1,-0.45,2.86,0.06,mt('#8a3a3a'));h.P(h.UL/2,2.7,-1.12,h.UL+0.6,0.35,aw,h.RO);
    const vs=SH_IT(tex(64,160,(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle='#ef6a1c';g.fillRect(0,Hh*0.6,W,Hh*0.4);SH_TXT(g,'妘',W/2,30,30,'#5a3420');SH_TXT(g,'芳',W/2,66,30,'#5a3420');SH_TXT(g,'248',W/2,Hh*0.8,22,'#fff','900','sans-serif');},false),0.5);h.P(h.UL-0.6,5.4,-0.6,0.7,1.6,vs,h.RO);}}},
 dyd:{cf:{kind:'none',sign:SDRAW.dyd,outer:M('#243046'),frame:'#f4f4f2',wall:'#f6f6f4',floor:'#d9d6cf',counterU:[0.4,2.8],counterD:4.4,counterTop:'#c9a46a',counter:'#c9a46a'},
  deco:{freezers:[[0.6,1.6,1.6,1]],cabinets:[],art:[['B',2.6,1.8,0.6,0.8,(g,W,Hh)=>{g.fillStyle='#bfe0ea';g.fillRect(0,0,W,Hh);SH_TXT(g,'徵才',W/2,Hh*0.3,18,'#2d3e68');SH_TXT(g,'啟示',W/2,Hh*0.6,18,'#2d3e68');}]],
   ext:(h,mt)=>{for(let i=0;i<5;i++)h.B(h.UL-0.7,h.UL-0.1,1.2+i*0.6,1.7+i*0.6,0.16,0.4+R(0,0.5),mt(pick(['#c9a46a','#b8935a','#e2c79a'])));h.B(2.0,2.9,1.0,1.6,0.16,1.9,mt('#e8e8e4'));}}},
 hb:{cf:{kind:'none',wall:'#efe9df',floor:'#d6cfc4',ceil:'#4a4d50'},
  deco:{track:1,ac:[2.0],seat:'#7fa6c8',top:'#d2b07a',tw:0.7,td:0.7,tables:[[1.3,1.6,2,'stool'],[1.3,3.4,2,'stool'],[3.4,1.6,2,['eames','stool']],[3.4,3.4,2,'stool'],[5.6,1.6,2,'eames'],[5.6,3.4,2,['stool','eames']],[7.8,1.6,2,'eames'],[7.8,3.4,2,'stool']],
   art:[['L',2.5,2.6,1.0,0.7,(g,W,Hh)=>{g.fillStyle='#6a4428';g.fillRect(0,0,W,Hh);}]],
   ext:(h,mt)=>{const band=SH_IT(tex(512,32,(g,W,Hh)=>{g.fillStyle='#b81a68';g.fillRect(0,0,W,Hh);for(let x=20;x<W;x+=110)SH_TXT(g,'漢堡大帥',x+40,Hh/2,16,'#fff');},false),0.4);h.P(h.UL/2,1.15,0.11,h.UL,0.16,band,h.RO+Math.PI);h.P(h.UL/2,1.15,0.0,h.UL,0.16,band,h.RO);
    for(const u of[1.0,h.UL-1.0]){h.C(u,0.16,0.6,0.16,0.12,0.3,mt('#c0392b'),10);const b=new THREE.Mesh(G_BLOB,pick(LEAFS));const p=h.W(u,0.6);b.scale.set(0.3,0.4,0.3);b.position.set(p[0],0.75,p[1]);S.add(b);}}}},
 sx:{cf:{kind:'none',wall:'#e2c48e',floor:'#5a3e2a',ceil:'#f2e6c4',seat:'#2a2420'},
  deco:{band:'#d42a2a',wains:[1.0,'#4a3424'],seat:'#2a2420',top:'#4a3a2c',tw:2.2,td:0.85,pots:1,tables:[[2.0,1.8,4],[2.0,4.2,4],[5.4,1.8,4],[5.4,4.2,4]],
   art:[['L',2.6,2.0,1.3,0.9,(g,W,Hh)=>{g.fillStyle='#f4efe6';g.fillRect(0,0,W,Hh);for(let i=0;i<6;i++){g.fillStyle=i%2?'#e8a0a0':'#c8303a';g.fillRect(14+i*16,20,12,Hh-40);}}],['L',4.4,1.9,1.3,1.2,(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.strokeStyle='#d42a2a';g.lineWidth=6;g.strokeRect(3,3,W-6,Hh-6);SH_TXT(g,'各湯底成份表',W/2,22,16,'#d42a2a');for(let i=0;i<7;i++){g.fillStyle='#888';g.fillRect(16,44+i*14,W-32,4);}}]],
   ext:(h,mt)=>{const rd=new THREE.MeshLambertMaterial({color:'#e8261e',emissive:0x8a0a06});const vt=t=>SH_IT(tex(64,256,(g,W,Hh)=>{g.fillStyle='#e8261e';g.fillRect(0,0,W,Hh);['上','鮮','嚴','選','涮','涮','鍋'].forEach((c,i)=>SH_TXT(g,c,W/2,20+i*34,28,i===2||i===3?'#f6e04a':'#fff'));},false),0.9);
    for(const u of[0.15,h.UL-0.15]){h.B(u-0.12,u+0.12,-0.45,-0.25,0.4,2.6,rd);h.P(u,1.7,-0.46,0.24,2.5,vt(),h.RO);}h.B(-0.3,h.UL+0.3,-1.6,-0.4,3.05,0.12,mt('#3a2a20'));for(let u=0.8;u<h.UL;u+=1.4)h.B(u-0.06,u+0.06,-1.3,-1.18,2.98,0.07,LAMP_WARM);}}},
 ym:{cf:{kind:'none',wall:'#f2d8e4',floor:'#d9c4a2',name:'義麵寶貝',counterTop:'#f2f0ea',counter:'#f6e7a8'},
  deco:{seat:'#f2d04a',top:'#f6f6f4',tables:[[2.6,2.6,4,['back']],[4.6,2.6,4,['back']],[4.6,4.6,2,['back']]],chair:'back',bar:[0.3,2.0,'#f2f0ea'],curtain:[0.3,2.2],lamps:[[6.0,4.0]],
   art:[['R',3.0,0.55,2.6,0.6,(g,W,Hh)=>{g.fillStyle='rgba(0,0,0,0)';g.clearRect(0,0,W,Hh);for(let i=0;i<10;i++){g.fillStyle=pick(['#e8735a','#f2c04a','#6ab0d0','#8ac06a']);g.fillRect(i*W/10+4,Hh*0.3,W/10-8,Hh*0.6);g.fillStyle='#2a2a2a';g.beginPath();g.arc(i*W/10+10,Hh*0.95,4,0,7);g.fill();}}],
    ['B',1.4,1.9,0.5,2.6,(g,W,Hh)=>{g.fillStyle='#f6e49a';g.fillRect(0,0,W,Hh);}]],
   ext:(h,mt)=>{const p=h.W(h.UL/2,-1.2);flat(p[0],p[1],h.PX?2.2:h.UL,h.PX?h.UL:2.2,new THREE.MeshLambertMaterial({color:'#4f9a3a'}),0.17);
    const bp=h.W(2.0,-0.6);const bg=new THREE.Group();bg.add(new THREE.Mesh(new THREE.BoxGeometry(1.3,0.05,0.4),M('#6a3a22')));bg.children[0].position.y=0.45;const bk=new THREE.Mesh(new THREE.BoxGeometry(1.3,0.4,0.04),M('#2a2a2a'));bk.position.set(0,0.7,-0.2);bg.add(bk);bg.position.set(bp[0],0.16,bp[1]);bg.rotation.y=h.RO;S.add(bg);
    const led=SH_IT(tex(128,160,(g,W,Hh)=>{g.fillStyle='#0a0a0a';g.fillRect(0,0,W,Hh);['慶520','主餐+20','可加購','濃湯'].forEach((s,i)=>SH_TXT(g,s,W/2,24+i*36,20,pick(['#3cff8a','#ff5ab0','#5ad8ff'])));},false),1.0);h.P(h.UL-1.0,0.75,-0.9,0.8,1.1,led,h.RO);
    for(let u=0.2;u<h.UL;u+=0.35)h.C(u,2.95,-0.2,0.03,0.03,0.05,new THREE.MeshBasicMaterial({color:pick(['#ff4a4a','#4aff7a','#4a8aff','#ffe04a'])}),4);}}},
 zh:{cf:{},deco:{cabinets:[[0.8,2.8,1.15,null],[7.2,9.2,1.15,null]]}},
 omy:{cf:{},deco:{}}};
function OMY_BUILD(za,zb){const XF=-9.6;window.EXTRA_ITEMS.omy=[['堡','經典牛肉堡',99,'雙層起司','food'],['豬','厚切豬排堡',89,'酥脆多汁','food'],['麵','辣味炒泡麵',79,'加蛋','food'],['餅','鬆餅',69,'淋蜂蜜','food'],['咖','美式咖啡',50,'跑步加速 90 秒・收進背包','run'],['奶','奶茶',35,'冰涼','food']];
 SHOPIN({x1:-19.6,x2:XF,z1:za,z2:zb,face:'px',door:[0.8,2.8],th:{key:'omy',name:'OMG BURGER 我的漢堡',hello:'「早安！A Fresh Start Of Beautiful Day～」',sub:'漢堡・早午餐・咖啡',c1:'#e8735a'},uni:'#2a2a2a',
  sign:SDRAW.omy,signSide:'#f3efe6',wall:'#e8541e',floor:'#8a7a6c',ceil:'#2a2f36',counterU:[0.5,4.6],counterD:1.8,counter:'#d9cfc0',counterTop:'#6a4a32',menu:1,menuBg:'#2a2a2a',outer:M('#c9b8a2'),verb:'點餐',
  extra:h=>STYLE(h,{wains:[1.1,'#c9b39a','#a08a72'],seat:'#4a2a22',top:'#efe9e0',tables:[[6.0,2.0,2],[6.0,4.0,2],[8.4,2.0,2],[8.4,4.0,2],[6.0,6.0,2],[8.4,6.0,2]],ac:[7.2],
   art:[['B',7.2,2.2,1.6,1.0,(g,W,Hh)=>{g.fillStyle='#111';g.fillRect(0,0,W,Hh);g.fillStyle='#2a5aa8';g.fillRect(8,8,W-16,Hh-16);g.fillStyle='#d8e4f2';g.fillRect(W*0.2,Hh*0.3,W*0.25,Hh*0.5);g.fillStyle='#f2d8c8';g.fillRect(W*0.55,Hh*0.25,W*0.25,Hh*0.55);}],
    ['B',5.6,2.2,0.7,0.9,(g,W,Hh)=>{g.fillStyle='#3a2a22';g.fillRect(0,0,W,Hh);SH_TXT(g,'BURGER',W/2,16,14,'#f2e0c8','900','sans-serif');g.fillStyle='#e9a23b';g.beginPath();g.ellipse(W/2,Hh*0.55,W*0.32,Hh*0.16,0,0,7);g.fill();g.fillStyle='#7a3a1a';g.fillRect(W*0.2,Hh*0.62,W*0.6,8);g.fillStyle='#c8302a';g.fillRect(W*0.25,Hh*0.8,W*0.5,12);}],
    ['B',8.9,2.3,0.8,0.9,(g,W,Hh)=>{g.fillStyle='#f2c04a';g.fillRect(0,0,W,Hh);g.fillStyle='#e8735a';g.fillRect(0,Hh*0.6,W,Hh*0.4);SH_TXT(g,'DRINKS',W/2,16,14,'#3a2a22','900','sans-serif');g.fillStyle='#fff';g.fillRect(W*0.35,Hh*0.4,W*0.3,Hh*0.25);}],
    ['L',2.4,2.3,3.4,0.9,(g,W,Hh)=>{g.fillStyle='#f6e8d8';g.fillRect(0,0,W,Hh);for(let i=0;i<5;i++){g.fillStyle=pick(['#e9a23b','#c8302a','#7ab648','#f2d070']);g.fillRect(i*W/5+6,10,W/5-12,Hh-34);g.fillStyle='#c8302a';g.fillRect(i*W/5+6,Hh-22,W/5-12,14);}}]]},{})});
 for(let i=0;i<2;i++)decorScooter(-9.4,za+3+i*1.0,Math.PI/2);}
// V57: 舊店面改成可以走進去 —— 登記店面範圍後，蓋到那棟樓時自動把一樓挖空（只留樓上和店面以外的一樓），店內由 SHOPIN 建
window.HOLLOW_REQ=[
 {id:'yf',face:'px',x1:-24.5,x2:-14.5,z1:-81.2,z2:-72.9},{id:'lot',face:'px',x1:-22.5,x2:-14.5,z1:-72.3,z2:-66.7},
 {id:'jy',face:'px',x1:-23.5,x2:-14.5,z1:-107.85,z2:-102.6},{id:'dyd',face:'px',x1:-22.5,x2:-14.5,z1:-101.8,z2:-98.6},{id:'mt',face:'px',x1:-22.5,x2:-14.5,z1:-97.8,z2:-94.8},
 {id:'hb',face:'nz',x1:-27,x2:-15.8,z1:-121,z2:-112},{id:'hs',face:'px',x1:-25,x2:-15,z1:-145.7,z2:-136.1},{id:'my',face:'px',x1:-19.6,x2:-9.6,z1:-172.5,z2:-158.3},
 {id:'yx',face:'pz',x1:-14.4,x2:-10.6,z1:-56.5,z2:-50.47},
 {id:'zy',face:'nx',x1:17,x2:26,z1:-95.7,z2:-91.15},{id:'hy',face:'nx',x1:17,x2:26,z1:-90.85,z2:-86.15},{id:'qd',face:'nx',x1:17,x2:26,z1:-85.85,z2:-81.15},{id:'s7r',face:'nx',x1:17,x2:26,z1:-80.85,z2:-76.3}];
Object.assign(window.SHOP_STYLE,{
 lot:{cf:{kind:'none',wall:'#f6efe4',floor:'#c9c2b6',counterU:[0.4,3.6],counterD:4.6,counter:'#d6281e',counterTop:'#f2f2ee'},
  deco:{wains:[0.9,'#c0392b'],tables:[[3.2,2.0,2,'high']],seat:'#d6281e',top:'#f2f2ee',tw:1.2,td:0.6,
   art:[['L',2.4,2.0,2.4,1.0,(g,W,H)=>{g.fillStyle='#111';g.fillRect(0,0,W,H);for(let i=0;i<6;i++){g.fillStyle='#f2c12e';g.beginPath();g.arc(20+i*W/6.5,H/2,14,0,7);g.fill();SH_TXT(g,String(RI(1,49)),20+i*W/6.5,H/2,14,'#111');}}],
    ['R',2.0,1.8,1.4,1.2,(g,W,H)=>{g.fillStyle='#d6281e';g.fillRect(0,0,W,H);SH_TXT(g,'頭獎',W/2,H*0.3,28,'#ffe14a');SH_TXT(g,'本店開出',W/2,H*0.6,18,'#fff');SH_TXT(g,'★★★',W/2,H*0.85,18,'#ffe14a');}]]}},
 jy:{cf:{kind:'none',wall:'#f4f2ee',floor:'#b9b3a8',counterU:[2.6,4.9],counterD:6.2},
  deco:{wains:[1.2,'#e8e4dc','#c0392b'],seat:'#c0392b',top:'#d9d6cf',tw:1.0,td:0.6,tables:[[1.2,1.6,4,'stool'],[1.2,3.6,4,'stool'],[3.6,1.6,2,'stool']],
   art:[['B',1.2,2.4,2.0,0.6,(g,W,H)=>{g.fillStyle='#f4d03f';g.fillRect(0,0,W,H);['雞肉飯','滷蛋','味噌湯','燙青菜'].forEach((s,i)=>SH_TXT(g,s,(i+0.5)*W/4,H/2,16,'#c0392b'));}]]}},
 mt:{cf:{kind:'none',wall:'#f4f7f0',floor:'#cfd6c4',counterU:[0.3,2.7],counterD:5.4},
  deco:{wains:[0.9,'#3a9a48'],seat:'#d8262c',top:'#f2f2ee',tw:0.9,td:0.6,tables:[[1.5,1.6,2,'stool'],[1.5,3.4,2,'stool']],grid:1,
   art:[['L',2.6,2.0,1.8,0.9,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#3a9a48';g.fillRect(0,0,W,16);['蛋餅','蛋堡','鐵板麵','奶茶'].forEach((s,i)=>SH_TXT(g,s,W/2,30+i*16,13,'#2e8a3e'));}]]}},
 yx:{cf:{kind:'none',wall:'#e8dccb',floor:'#8f8a80',counterU:[0.3,2.4],counterD:4.0},
  deco:{seat:'#d42a2a',top:'#c9ced2',tw:0.8,td:0.6,tables:[[2.8,1.4,2,'stool']],lamps:[[1.0,2.6],[2.6,2.6]],lampCol:'#d42a2a',
   art:[['L',2.4,2.0,1.6,0.6,(g,W,H)=>{g.fillStyle='#e7dcc8';g.fillRect(0,0,W,H);SH_TXT(g,'魷魚羹 55',W/2,H/2,18,'#2a2a2a');}]],
   ext:(h,mt)=>{const sh=SH_IT(tex(128,128,(g,W,H)=>{g.fillStyle='#2f5a9a';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=5){g.fillStyle='rgba(0,0,0,.28)';g.fillRect(0,y,W,2);}},false),0.15);h.P(0.55,1.3,-0.03,1.0,2.5,sh,h.RO);h.P(h.UL-0.55,1.3,-0.03,1.0,2.5,sh,h.RO);}}},
 jsp:{cf:{kind:'none',floor:'#c9c0b2'},deco:{wains:[1.0,'#1d1d1f','#f07a20'],seat:'#f07a20',top:'#e8e2d6',chair:'back',tables:[[1.6,1.6,2],[1.6,3.6,2],[3.8,1.6,2],[3.8,3.6,2],[6.0,1.6,2]]}},
 s7:{cf:{},deco:{bar:[0.3,1.3,'#b88a55'],freezers:[[2.2,3.4,1.6,1]]}},
 xx:{cf:{kind:'none',wall:'#f2e6a8',floor:'#e2dcd0',counterU:[0.4,2.8],counterD:1.8,counter:'#e7c06a',counterTop:'#2a9a96',frame:'#2a9a96',outer:M('#2a9a96')},
  deco:{wains:[1.0,'#2a9a96'],seat:'#2f6fd6',top:'#f2f2ee',tw:1.4,td:0.5,chair:'back',tables:[[5.0,4.0,2],[5.0,5.4,2],[5.0,6.8,2],[8.0,4.0,2],[8.0,5.4,2],[8.0,6.8,2],[11.0,4.0,2],[11.0,5.4,2],[11.0,6.8,2]],
   art:[['B',8.0,1.8,5.0,1.3,(g,W,H)=>{g.fillStyle='#f6f6f4';g.fillRect(0,0,W,H);g.strokeStyle='#9aa0a6';g.lineWidth=6;g.strokeRect(3,3,W-6,H-6);SH_TXT(g,'國語 第八課',W*0.25,H*0.3,20,'#1f5fa8');SH_TXT(g,'3x + 5 = 20',W*0.6,H*0.55,24,'#c0392b','800','sans-serif');}],
    ['L',2.0,1.6,2.4,1.4,(g,W,H)=>{g.fillStyle='#e7c06a';g.fillRect(0,0,W,H);for(let r=0;r<4;r++)for(let c=0;c<6;c++){g.fillStyle='#f6edd6';g.fillRect(8+c*W/6.2,8+r*H/4.2,W/6.2-8,H/4.2-8);}}]]}}});
window.EXTRA_ITEMS=Object.assign(window.EXTRA_ITEMS||{},{xx:[['國','國小作文班',1200,'每週一次','svc'],['數','國中數學班',2400,'小班教學','svc'],['英','英文單字班',1500,'背單字比賽','svc'],['安','課後安親',3500,'寫完作業再回家','svc']]});
window.HOLLOW_REQ.push({id:'xx',face:'px',x1:-19.6,x2:-9.6,z1:31.5,z2:44.3});
window.HOLLOW_HIT={};
function hollowBox(cx,y0,cz,w,h,d,mat,o,hits){const BX1=cx-w/2,BX2=cx+w/2,BZ1=cz-d/2,BZ2=cz+d/2,GH=3.54;let first=null;
 const part=(x1,x2,z1,z2,ya,hb,col)=>{if(x2-x1<0.02||z2-z1<0.02||hb<0.02)return;const geo=new THREE.BoxGeometry(x2-x1,hb,z2-z1),uv=geo.attributes.uv,ps=geo.attributes.position;const ox=(x1+x2)/2,oy=y0+ya+hb/2,oz=(z1+z2)/2;
  for(const f of[0,1,4,5])for(let k=0;k<4;k++){const i=f*4+k,x=ps.getX(i)+ox,y=ps.getY(i)+oy-y0,z=ps.getZ(i)+oz;let al,L;
   if(f===0){al=BZ2-z;L=d;}else if(f===1){al=z-BZ1;L=d;}else if(f===4){al=x-BX1;L=w;}else{al=BX2-x;L=w;}
   if(o.tu)uv.setXY(i,al/o.tu,y/(o.tv||o.tu));else uv.setXY(i,al/L,y/h);}
  if(o.tu){for(const f of[2,3])for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*(x2-x1)/o.tu,uv.getY(i)*(z2-z1)/o.tu);}}uv.needsUpdate=true;
  const m=new THREE.Mesh(geo,mat);m.position.set(ox,oy,oz);m.castShadow=o.cast!==false;m.receiveShadow=true;if(o.block)m.userData.block=true;if(o.seed!==undefined)m.userData.seed=o.seed;(o.parent||S).add(m);if(col&&o.col)addCol(x1,z1,x2,z2);if(!first)first=m;};
 if(h>GH+0.05)part(BX1,BX2,BZ1,BZ2,GH,h-GH,false);
 let rects=[[BX1,BX2,BZ1,BZ2]];
 for(const r of hits){HOLLOW_HIT[r.id]=(HOLLOW_HIT[r.id]||0)+1;let e;if(r.face==='px')e=[r.x1-0.3,r.x2+0.6,r.z1-0.3,r.z2+0.3];else if(r.face==='nx')e=[r.x1-0.6,r.x2+0.3,r.z1-0.3,r.z2+0.3];else if(r.face==='pz')e=[r.x1-0.3,r.x2+0.3,r.z1-0.3,r.z2+0.6];else e=[r.x1-0.3,r.x2+0.3,r.z1-0.6,r.z2+0.3];
  const out=[];for(const q of rects){if(q[1]<=e[0]||q[0]>=e[1]||q[3]<=e[2]||q[2]>=e[3]){out.push(q);continue;}
   if(q[2]<e[2])out.push([q[0],q[1],q[2],e[2]]);if(q[3]>e[3])out.push([q[0],q[1],e[3],q[3]]);const za=Math.max(q[2],e[2]),zb=Math.min(q[3],e[3]);
   if(q[0]<e[0])out.push([q[0],e[0],za,zb]);if(q[1]>e[1])out.push([e[1],q[1],za,zb]);}rects=out;}
 for(const q of rects)part(q[0],q[1],q[2],q[3],0,Math.min(h,GH),true);
 if(o.map)mapRects.push([BX1,BZ1,BX2,BZ2,o.map]);return first;}
function hollowHits(cx,y0,cz,w,h,d,o){if(!window.HOLLOW_REQ||y0>0.05||h<3.0||o.ry||o.rx||o.rz||o.noHollow||!(o.block||o.col))return null;const BX1=cx-w/2,BX2=cx+w/2,BZ1=cz-d/2,BZ2=cz+d/2;
 const hs=HOLLOW_REQ.filter(r=>r.x1>BX1-0.4&&r.x2<BX2+0.4&&r.z1>BZ1-0.4&&r.z2<BZ2+0.4&&(r.face==='px'?Math.abs(r.x2-BX2)<0.25:r.face==='nx'?Math.abs(r.x1-BX1)<0.25:r.face==='pz'?Math.abs(r.z2-BZ2)<0.25:Math.abs(r.z1-BZ1)<0.25));return hs.length?hs:null;}
const BOXG=new Map();
function addBox(cx,y0,cz,w,h,d,mat,o={}){{const hh=hollowHits(cx,y0,cz,w,h,d,o);if(hh)return hollowBox(cx,y0,cz,w,h,d,mat,o,hh);}const gk=w.toFixed(2)+','+h.toFixed(2)+','+d.toFixed(2)+','+(o.tu||0)+','+(o.tv||0)+','+(o.vcut||0);let geo=BOXG.get(gk);/*V88：同尺寸的方塊共用同一份 Geometry（以前每次都 new 一個）*/
 if(!geo){geo=new THREE.BoxGeometry(w,h,d);if(o.tu)scaleBoxUV(geo,w,h,d,o.tu,o.tv||o.tu);
 if(o.vcut){const uv=geo.attributes.uv;for(const f of[0,1,4,5])for(let k=0;k<4;k++){const i=f*4+k;uv.setY(i,o.vcut+uv.getY(i)*(1-o.vcut));}uv.needsUpdate=true;}BOXG.set(gk,geo);}
 const m=new THREE.Mesh(geo,mat);m.position.set(cx,y0+h/2,cz);if(o.ry)m.rotation.y=o.ry;if(o.rx)m.rotation.x=o.rx;if(o.rz)m.rotation.z=o.rz;m.castShadow=o.cast!==false;m.receiveShadow=true;
 if(o.block)m.userData.block=true;if(o.seed!==undefined)m.userData.seed=o.seed;(o.parent||S).add(m);if(o.col)addCol(cx-w/2,cz-d/2,cx+w/2,cz+d/2);if(o.map)mapRects.push([cx-w/2,cz-d/2,cx+w/2,cz+d/2,o.map]);return m;}
function boxR(x1,x2,z1,z2,y0,h,mat,o={}){return addBox((x1+x2)/2,y0,(z1+z2)/2,x2-x1,h,z2-z1,mat,o);}
const PLG=new Map();const plg=(w,h)=>{const k=w.toFixed(2)+','+h.toFixed(2);let g=PLG.get(k);if(!g){g=new THREE.PlaneGeometry(w,h);PLG.set(k,g);}return g;};
function flat(cx,cz,w,d,mat,y=0.03,ry=0,parent=S){const m=new THREE.Mesh(plg(w,d),mat);m.rotation.set(-Math.PI/2,0,ry);m.position.set(cx,y,cz);m.receiveShadow=true;parent.add(m);return m;}
function vplane(cx,cy,cz,w,h,mat,ry,parent=S){const m=new THREE.Mesh(plg(w,h),mat);m.position.set(cx,cy,cz);m.rotation.y=ry;parent.add(m);return m;}
function cyl(x,y0,z,rt,rb,h,mat,seg=10,parent=S){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),mat);m.position.set(x,y0+h/2,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function sidewalk(x1,z1,x2,z2,kind,h=0.15){boxR(x1,x2,z1,z2,0,h,SW[kind],{tu:2,cast:false});walkRects.push([x1,z1,x2,z2,h]);mapRects.push([x1,z1,x2,z2,'#a9a49a']);}
function prismRoof(x1,x2,z1,z2,y0,h,alongX,mat){const w=alongX?(z2-z1):(x2-x1),L=alongX?(x2-x1):(z2-z1);
 const s=new THREE.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.lineTo(-w/2,0);
 const g=new THREE.ExtrudeGeometry(s,{depth:L,bevelEnabled:false});g.translate(0,0,-L/2);if(alongX)g.rotateY(Math.PI/2);
 const m=new THREE.Mesh(g,mat);m.position.set((x1+x2)/2,y0,(z1+z2)/2);m.castShadow=true;m.receiveShadow=true;S.add(m);return m;}
function addLight(x,y,z,color,r=6,kind='lamp'){LIGHTS.push({x,y,z,c:new THREE.Color(color),r,kind});}
const LAMP_WARM=new THREE.MeshBasicMaterial({color:0xffd9a0}),LAMP_LED=new THREE.MeshBasicMaterial({color:0xeef3ff});

