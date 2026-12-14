// Default arcade effects. All state is local to one play session.
const Arcade=(()=>{
 const wand=new THREE.Group();
 const glow=new THREE.MeshBasicMaterial({color:0xffffff});
 const handle=new THREE.Mesh(new THREE.CylinderGeometry(.028,.036,.34,10),new THREE.MeshStandardMaterial({color:0x24304b}));
 handle.position.y=.06;wand.add(handle);
 const jewel=new THREE.Mesh(new THREE.OctahedronGeometry(.076),glow);
 jewel.position.y=.295;wand.add(jewel);
 const loops=[1,2,3].map((i)=>{
   const part=new THREE.Mesh(new THREE.TorusGeometry(.138,.013,6,30),glow);
   part.position.y=.295;part.rotation.y=i*1.047;wand.add(part);return part;
 });
 function equip(){
   const hand=player.rig?.RH||player.fore[1];
   if(wand.parent!==hand)hand.add(wand);
   wand.position.set(0,player.rig?.RH?0:-.25,0);
   jewel.rotation.y=clock*3;
   for(let i=0;i<3;i++){loops[i].visible=i<=slot;loops[i].rotation.y=clock*2+i*1.047;}
 }
 const items=[
   {name:'衝擊波',color:0xff9260,delay:1.1,power:1,radius:8,tip:'施放震倒路人、震裂牆面｜1–3 切換'},
   {name:'泡泡棒',color:0x52e7ff,delay:1.6,power:0,radius:12,tip:'泡泡困住附近路人 3 秒'},
   {name:'重力球',color:0xc197ff,delay:3.2,power:2,radius:10,tip:'碎片先浮起再落下，建築損傷加倍'}
 ];
 const panel=document.createElement('div');
 panel.id='arcade';panel.hidden=true;
 panel.innerHTML='<div id="arcGear"></div><button id="arcFire"></button><button id="arcUndo">復原</button><button id="arcOff">收起</button>';
 document.body.append(panel);
 const style=document.createElement('style');
 style.textContent=`
 body:has(#arcade:not([hidden])) #v50WeatherHUD{display:none}
 #arcade{position:fixed;z-index:12;bottom:85px;left:50%;transform:translateX(-50%);white-space:nowrap;padding:6px;border-radius:16px;background:#141525ee;box-shadow:0 4px 18px #0004}
 #arcade button{background:#34364a;color:white;border:1px solid #ffffff29;font:bold 14px system-ui;border-radius:10px;min-height:38px;padding:5px 10px;margin:2px;cursor:pointer}
 #arcade #arcFire{min-width:105px;color:#121621;background:var(--arc)}
 #arcade button[aria-pressed=true]{border-color:var(--arc);color:var(--arc)}
 #arcade button:disabled{opacity:.58}
 @media(pointer:coarse),(max-width:760px){#arcade{bottom:154px}}
 @media(max-width:540px){#arcade{white-space:normal;width:260px;text-align:center}#arcGear{display:block}}
 @media(max-width:390px){#arcade button{font-size:13px;padding:4px 7px}}
 @media(max-height:500px){#arcade{bottom:57px}#arcade button{min-height:32px;padding:4px 6px;font-size:12px}}
 `;
 document.head.append(style);
 const fire=panel.querySelector('#arcFire'),gear=panel.querySelector('#arcGear');
 let autoEquip=true,active=false,slot=0,clock=0,elapsed=0;
 const ready=[0,0,0],effects=[],marked=new Map(),marks=[];
 const random=mulberry32(962),cube=new THREE.BoxGeometry(1,1,1);
 const bubble=new THREE.SphereGeometry(1,16,10),ring=new THREE.RingGeometry(.91,1,48);
 const dust=new THREE.InstancedMesh(cube,new THREE.MeshLambertMaterial({color:0xffffff}),144);
 dust.count=0;dust.frustumCulled=false;dust.userData.noLift=true;scene.add(dust);
 const frag=[],dummy=new THREE.Object3D(),accent=new THREE.Color();
 const crack=document.createElement('canvas');crack.width=crack.height=256;
 const ctx=crack.getContext('2d');
 for(let i=0;i<14;i++){
   const ang=i*2.4;ctx.beginPath();ctx.moveTo(128,128);
   for(let j=1;j<8;j++){
     const rad=j*(9+random()*7),a=ang+(random()-.5)*.23;
     ctx.lineTo(128+rad*Math.cos(a),128+rad*Math.sin(a));
   }
   ctx.strokeStyle='#231f21';ctx.lineWidth=1+random()*2;ctx.stroke();
 }
 const fracture=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(crack),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});
 function debris(x,y,z,amount,float){
   for(let i=0;i<amount;i++){
     if(frag.length>=144)frag.shift();
     frag.push({x,y,z,vx:(random()-.5)*7,vz:(random()-.5)*7,vy:2+random()*5,
       size:.07+random()*.24,age:0,float,color:random()<.35?0x7896a3:0xd8c6ae,floor:groundY(x,z)});
   }
 }
 function burst(shape,pos,color,duration,radius,kind){
   const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:.5,depthWrite:false,side:THREE.DoubleSide});
   const mesh=new THREE.Mesh(shape,mat);mesh.position.copy(pos);mesh.userData.noLift=true;
   if(shape===ring)mesh.rotation.x=-Math.PI/2;
   scene.add(mesh);effects.push({mesh,duration,radius,kind,t:0});
 }
 function removeFx(f){scene.remove(f.mesh);f.mesh.material.dispose();}
 function restorePed(p,e){
   if(p._v50Injury===e.hit){p._v50Injury=null;p.c.g.rotation.z=0;}
   if(!p._v50Injury){p.sp=e.speed;p.pause=e.pause;}
   marked.delete(p);
 }
 function reset(){
   for(const [p,e] of marked)restorePed(p,e);
   for(const tower of Avenue.towers){
     tower.hp=3;tower.drop=0;tower.root.position.y=0;tower.root.visible=true;
     for(const m of tower.occluders)if(!blockers.includes(m))blockers.push(m);
   }
   effects.forEach(removeFx);effects.length=frag.length=dust.count=0;
   marks.forEach(m=>scene.remove(m));marks.length=0;ready.fill(0);elapsed=0;
 }
 function available(){
   return started&&!DESIGN&&!BATTLE&&!AIM&&!PL.veh&&!PL.sit&&!window.__TAXI&&
     !document.querySelector('dialog[open],#phone.on')&&helpEl.style.display!=='flex'&&
     document.getElementById('skills').style.display!=='flex';
 }
 function select(i){
   slot=i;glow.color.setHex(items[i].color);equip();panel.style.setProperty('--arc','#'+items[i].color.toString(16).padStart(6,'0'));
   [...gear.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   refresh();toast(items[i].tip,2);
 }
 function refresh(){
   const wait=ready[slot]-clock;
   fire.disabled=wait>0;
   fire.textContent=wait>0?wait.toFixed(1)+' 秒':'施放　F';
 }
 function enter(jump){
   if(!available())return;
   if(jump){
     PL.pos.set(10.5,groundY(10.5,124),124);PL.rot=Math.PI/2;camYaw=-Math.PI/2;
     camPitch=.04;PL.vy=0;PL.vel={x:0,z:0};PL.onGround=true;
   }
   autoEquip=true;active=true;panel.hidden=false;select(0);
 }
 function exit(){autoEquip=false;if(wand.parent)wand.parent.remove(wand);reset();active=false;panel.hidden=true;}
 function wallDamage(origin,dir,item){
   const ray=new THREE.Raycaster(origin,dir,0,20);
   const hit=ray.intersectObjects(blockers.filter(o=>o.visible),false).find(h=>Math.abs(h.face.normal.y)<.45);
   if(!hit)return false;
   const mark=new THREE.Mesh(G_PLANE,fracture);
   mark.position.copy(hit.point).addScaledVector(dir,-.035);
   mark.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),hit.face.normal);
   mark.scale.setScalar(item.power===2?3:1.9);mark.userData.noLift=true;
   if(marks.length>=18)scene.remove(marks.shift());
   marks.push(mark);scene.add(mark);
   debris(mark.position.x,mark.position.y,mark.position.z,13,item.power===2);
   return true;
 }
 function cast(){
   if(!active||!available()||clock<ready[slot])return;
   const item=items[slot],p0=PL.pos.clone(),dir=new THREE.Vector3(-Math.sin(camYaw),0,-Math.cos(camYaw));
   ready[slot]=clock+item.delay;refresh();
   p0.y+=.1;burst(ring,p0,item.color,.55,item.radius,'wave');
   if(slot===2)burst(bubble,p0.clone().addScaledVector(dir,2).add(new THREE.Vector3(0,1,0)),item.color,.75,1.8,'orb');
   let hits=0;
   for(const p of peds){
     const g=p.c.g;
     if(!g.visible||p._v50Injury||marked.has(p)||p0.distanceTo(g.position)>item.radius)continue;
     const dur=slot===1?3:2.25;
     const state={speed:p.sp,pause:p.pause,end:clock+dur,hit:null};
     marked.set(p,state);p.pause=dur+.1;hits++;
     if(slot===1){
       burst(bubble,g.position.clone().add(new THREE.Vector3(0,.92,0)),item.color,dur,1.08,'bubble');
     }else{
       const {x,z}=g.position;
       state.hit=p._v50Injury={start:time,until:time+dur,x,z,angle:(random()<.5?-1:1)*1.22,normal:p.sp};
     }
   }
   let status='';
   if(item.power){
     const o=p0.clone();o.y+=1.24;
     const hit=wallDamage(o,dir,item);
     const tower=Avenue.towers.find(t=>{
       if(t.hp<=0||dir.x<.15)return false;
       const d=(27-o.x)/dir.x,z=o.z+dir.z*d;
       return d>0&&d<20&&z>t.a&&z<t.b;
     });
     if(tower){
       tower.hp=Math.max(0,tower.hp-item.power);
       debris(26.5,5,clamp(o.z,tower.a+1,tower.b-1),22,slot===2);
       status=tower.hp?'大樓耐久 '+tower.hp+' / 3':'上層崩落！可按復原';
       if(!tower.hp)for(const m of tower.occluders){const i=blockers.indexOf(m);if(i>=0)blockers.splice(i,1);}
     }else if(hit)status='牆面破裂';
   }
   toast([status,hits?'影響 '+hits+' 位路人':''].filter(Boolean).join('　')||item.tip,1.45);
 }
 function tick(dt){
   if(!active&&autoEquip&&available())enter(false);
   if(!active)return;
   if(PL.veh||BATTLE||AIM||window.__TAXI||PL.sit){if(wand.parent)wand.parent.remove(wand);panel.hidden=true;return;}
   panel.hidden=!available();
   equip();clock+=dt;elapsed+=dt;if(elapsed>.08){refresh();elapsed=0;}
   for(const [p,e] of marked)if(clock>=e.end)restorePed(p,e);
   for(const t of Avenue.towers)if(!t.hp&&t.root.visible){
     t.drop+=dt;const d=Math.min(1,t.drop/2.2);
     t.root.position.y=-t.height*d*d;
     if(random()<.55)debris(26.6,4.4,t.a+random()*(t.b-t.a),3,false);
     if(d>=1)t.root.visible=false;
   }
   for(let i=effects.length-1;i>=0;i--){
     const f=effects[i];f.t+=dt;
     const q=f.t/f.duration;
     if(q>=1){removeFx(f);effects.splice(i,1);continue;}
     f.mesh.scale.setScalar(f.radius*(f.kind==='bubble'?Math.min(1,q*9):1-(1-q)**2));
     f.mesh.material.opacity=f.kind==='bubble' ? .29*(1-q*q*q):.76*(1-q);
   }
   dust.count=0;
   for(let i=frag.length-1;i>=0;i--){
     const f=frag[i];f.age+=dt;
     if(f.age>2.3){frag.splice(i,1);continue;}
     f.vy-=(f.float&&f.age<.6?3:18)*dt;f.y+=f.vy*dt;f.x+=f.vx*dt;f.z+=f.vz*dt;
     if(f.y<f.floor+.07){f.y=f.floor+.07;f.vy=Math.abs(f.vy)*.28;f.vx*=.67;f.vz*=.67;}
     dummy.position.set(f.x,f.y,f.z);dummy.rotation.set(f.age*4,i,f.age*3);
     dummy.scale.setScalar(f.size*Math.min(1,(2.3-f.age)*2));dummy.scale.y*=.48;dummy.updateMatrix();
     dust.setMatrixAt(dust.count,dummy.matrix);dust.setColorAt(dust.count++,accent.setHex(f.color));
   }
   if(dust.count){dust.instanceMatrix.needsUpdate=true;dust.instanceColor.needsUpdate=true;}
 }
 items.forEach((item,i)=>{const b=document.createElement('button');b.textContent=(i+1)+' '+item.name;b.onclick=()=>select(i);gear.append(b);});
 fire.onclick=cast;panel.querySelector('#arcUndo').onclick=reset;panel.querySelector('#arcOff').onclick=exit;
 window.addEventListener('keydown',e=>{
   if(!active&&e.code==='KeyF'&&!e.repeat&&available()){enter(false);return;}
   if(!active||e.repeat||e.ctrlKey||e.altKey||e.metaKey||!available())return;
   if(e.code==='Escape')exit();
   if(e.code==='KeyF')cast();
   if(/^Digit[123]$/.test(e.code))select(+e.code.slice(-1)-1);
 });
 window.__TICKS.push(Portrait.tick,tick);
 return {enter,exit,get active(){return active;}};
})();
