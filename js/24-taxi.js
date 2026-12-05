/* 三重漫遊 — 24-taxi.js
 * 遊戲介面：Taxi App 計程車動畫
 */

// V78：Taxi App 的計程車動畫：計程車開到你面前→上車→開走→（車內畫面）→到目的地下車→計程車開走
(function(){
 const fx=document.getElementById('taxiFx'),to=document.getElementById('taxiTo');
 const ease=t=>1-(1-t)*(1-t),acc=t=>t*t;
 const ROOF=(()=>{const cv=document.createElement('canvas');cv.width=128;cv.height=40;const g=cv.getContext('2d');g.fillStyle='#fffbe8';g.fillRect(0,0,128,40);g.fillStyle='#1d1d1f';g.font='900 26px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('TAXI',64,21);const t=new THREE.CanvasTexture(cv);return new THREE.MeshBasicMaterial({map:t});})();
 const mk=()=>{const c=makeCar('#f2c200',true);{const r=new THREE.Mesh(new THREE.BoxGeometry(0.75,0.24,0.32),[ROOF,ROOF,ROOF,ROOF,ROOF,ROOF]);r.position.set(0,1.6,-0.15);c.g.add(r);}const L=window.CARLIST||[];const e=L.find(q=>q.g===c.g);if(e)L.splice(L.indexOf(e),1);scene.add(c.g);return{c,e:e||{g:c.g,col:'#f2c200',taxi:true,box:[...c.g.children]}};};
 const show=T=>{const e=T.e;if(!e.G&&e.G!==false){try{carBuild(e);}catch(_){e.G=false;}}if(e.G){e.G.visible=true;for(const b of e.box)b.visible=false;}else for(const b of e.box)b.visible=true;
  for(const w of T.c.wheels)w.rotation.x+=T.spd*0.05;};
 const camF=()=>[-Math.sin(camYaw),-Math.cos(camYaw)];
 const indoor=()=>PL.pos.x>XMAX+20||PL.pos.x<XWEST||(typeof INDOOR_WS!=='undefined'&&INDOOR_WS.some(r=>PL.pos.x>r.x1&&PL.pos.x<r.x2&&PL.pos.z>r.z1&&PL.pos.z<r.z2));
 const place=(T,x,z,ang)=>{T.c.g.position.set(x,0.16,z);T.c.g.rotation.set(0,ang,0);};
 const setup=T=>{const f=camF(),r=[-f[1],f[0]];const S=[PL.pos.x+f[0]*3.4,PL.pos.z+f[1]*3.4];T.S=S;T.r=r;T.ang=Math.atan2(r[0],r[1]);};
 window.callTaxi=function(i,name){if(window.__TAXI)return;try{if(PL.veh)exitVehicle();}catch(_){ }
  const T={i,name,t:0,ph:0,spd:0,lock:PL.pos.clone(),skip:indoor()};window.__TAXI=T;to.textContent='前往 '+name;
  if(!T.skip){Object.assign(T,mk());setup(T);place(T,T.S[0]-T.r[0]*40,T.S[1]-T.r[1]*40,T.ang);}
  const toast=document.getElementById('toast');if(toast){toast.textContent='🚕 已叫車：'+name+(T.skip?'':'，計程車快到了');toast.style.display='block';clearTimeout(toast.__t);toast.__t=setTimeout(()=>toast.style.display='none',2600);}};
 const NOIN=new Set([4,7,8,9,13,14]);
 (window.__TICKS=window.__TICKS||[]).push(dt=>{const T=window.__TAXI;if(!T)return;T.t+=dt;
  if(T.ph<5)PL.pos.copy(T.lock);
  const nx=d=>{T.ph++;T.t=0;};
  if(T.ph===0){if(T.skip){T.ph=2;T.t=0;return;}const k=Math.min(1,T.t/2.6);const d=40*(1-ease(k));place(T,T.S[0]-T.r[0]*d,T.S[1]-T.r[1]*d,T.ang);T.spd=(1-k)*14;show(T);if(k>=1)nx();}
  else if(T.ph===1){T.spd=0;show(T);if(T.t>0.5)player.g.visible=false;if(T.t>1.0)nx();}
  else if(T.ph===2){if(!T.skip){const k=Math.min(1,T.t/1.8);const d=45*acc(k);place(T,T.S[0]+T.r[0]*d,T.S[1]+T.r[1]*d,T.ang);T.spd=k*16;show(T);}player.g.visible=false;if(T.t>0.5)fx.classList.add('on');if(T.t>1.6){try{teleport(T.i);}catch(_){ }T.lock=PL.pos.clone();nx();}}
  else if(T.ph===3){player.g.visible=false;if(T.t>2.4){T.arrSkip=NOIN.has(T.i);if(!T.arrSkip){if(!T.c)Object.assign(T,mk());setup(T);place(T,T.S[0],T.S[1],T.ang);T.spd=0;show(T);}fx.classList.remove('on');nx();}}
  else if(T.ph===4){if(T.c&&!T.arrSkip)show(T);if(T.t>0.9){player.g.visible=true;nx();}}
  else if(T.ph===5){if(T.arrSkip||!T.c){T.ph=7;return;}if(T.t>0.5){T.ph=6;T.t=0;}}
  else if(T.ph===6){const k=Math.min(1,T.t/2.2);const d=45*acc(k);place(T,T.S[0]+T.r[0]*d,T.S[1]+T.r[1]*d,T.ang);T.spd=k*16;show(T);if(k>=1)T.ph=7;}
  if(T.ph===7){player.g.visible=true;if(T.c){scene.remove(T.c.g);}window.__TAXI=null;}});
})();
