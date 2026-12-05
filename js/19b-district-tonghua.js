/* 三重漫遊 — 19b-district-tonghua.js
 * 建築管理：通華街（仁義街口全佳 → 進安街口）南側店面，照使用者 12/5 街景影片（V89）
 * 依賴：tower 大樓已由 05-buildings-core（x16–41，北面 z=189）與 18-district-renyi（x46–67，北面 z=186）蓋好；
 *       window.__ROOM（19-district-osm 的可進入店內）。在 21-boot 的 __LATE 階段執行。
 */
(window.__LATE=window.__LATE||[]).push(()=>{
 const ROOMF=window.__ROOM,TPL=window.__V81TPL||{};if(!ROOMF)return;
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const GLS=new THREE.MeshLambertMaterial({color:'#9fb8c4',transparent:true,opacity:0.55});
 const FRAME=M('#2b2b2e'),STONE=M('#8d8a84');
 // 一間店面：貼在大樓北面（面向通華街），x1~x2，faceZ=牆面
 const SHOP=(x1,x2,faceZ,o)=>{const z=faceZ-0.04,xc=(x1+x2)/2,w=x2-x1;
  for(const x of[x1,x2-0.25])boxR(x,x+0.25,faceZ-0.2,faceZ,0,3.3,FRAME,{cast:false});  // 店面兩側框
  const gl=vplane(xc,1.55,faceZ-0.14,w-0.6,2.7,GLS,Math.PI);                          // 玻璃櫥窗（面向北）
  vplane(xc,1.5,faceZ-0.05,w-0.7,2.6,TXE(256,160,(g,W,H)=>{g.fillStyle=o.inside||'#efe6d6';g.fillRect(0,0,W,H);g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<5;i++)g.fillRect(10+i*50,H*0.55,36,H*0.4);g.fillStyle='#fff8e8';g.fillRect(0,0,W,10);},0.35),Math.PI);
  vplane(xc,3.75,faceZ-0.34,w-0.2,0.95,TXE(512,96,o.sign,0.6),Math.PI);                  // 招牌（貼牆，不懸空）
  boxR(x1,x2,faceZ-0.3,faceZ-0.12,3.25,1.0,STONE,{cast:false});
  const door={x:xc+(o.doorU||0),z:faceZ-0.2};const back={x:door.x,z:faceZ-1.8,rot:Math.PI,rd:'通華街'};
  const T=TPL[o.tpl]||TPL.shop||['none','「歡迎光臨」',[]];
  const enter=ROOMF('v89_'+o.key,o.name,o.sub,o.hello||T[1],o.c1,o.kind||T[0],o.items||T[2],back);
  addInteract(door.x,faceZ-0.9,2.0,'進去 '+o.name,enter);};
 const sg=(bg,fg,name,sub,deco)=>(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);if(deco)deco(g,W,H);g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.font=`900 ${Math.min(52,(W*0.8)/name.length)}px ${FONT}`;g.fillText(name,W/2,H*0.42);if(sub){g.font=`700 16px ${FONT}`;g.fillText(sub,W/2,H*0.83);}};
 // 1. 峰閤 接待中心（建案，白底水墨招牌）
 SHOP(29.4,35.6,189,{key:'fengge',name:'峰閤',sub:'建案接待中心・通華街',c1:'#ffffff',kind:'none',inside:'#e8e2d6',
  sign:sg('#f6f4ef','#2a2622','峰閤','正榕建設・接待中心',(g,W,H)=>{g.fillStyle='rgba(40,40,40,.25)';g.beginPath();g.moveTo(0,H);g.lineTo(70,20);g.lineTo(120,70);g.lineTo(170,30);g.lineTo(230,H);g.fill();}),
  hello:'接待小姐：「歡迎參觀樣品屋！這裡是通華街第一排喔」',items:[['屋','參觀樣品屋',0,'看看新大樓的格局','svc'],['茶','招待咖啡',0,'回復體力','food'],['冊','拿建案 DM',0,'收進背包','item']]});
 // 2. 豪宅大廳：金色格柵玻璃門＋雨遮
 {const x1=36.2,x2=40.6,fz=189;boxR(x1,x2,fz-0.2,fz,0,3.6,M('#3a3530'),{cast:false});
  vplane((x1+x2)/2,1.8,fz-0.22,x2-x1-0.5,3.2,TXE(128,128,(g,W,H)=>{g.fillStyle='#2a2420';g.fillRect(0,0,W,H);g.fillStyle='#ffe2a0';g.fillRect(10,8,W-20,H-16);g.strokeStyle='#b08a3e';g.lineWidth=4;for(let k=0;k<6;k++){g.beginPath();g.moveTo(10+k*22,8);g.lineTo(10+k*22,H-8);g.stroke();}for(let k=0;k<5;k++){g.beginPath();g.moveTo(10,20+k*24);g.lineTo(W-10,20+k*24);g.stroke();}},0.8),Math.PI);
  boxR(x1-0.6,x2+0.6,fz-2.6,fz,3.7,0.22,M('#4a443e'),{cast:true});for(const x of[x1-0.4,x2+0.4])cyl(x,0,fz-2.4,0.07,0.07,3.7,M('#b08a3e'),8);}
 // 3. 薇峰沙龍（白底紅楓葉招牌）
 SHOP(46.6,52.4,186,{key:'weifeng',name:'薇峰沙龍',sub:'Rosemaple Hair Salon',c1:'#ffffff',tpl:'hair',inside:'#f1e6dc',
  sign:sg('#fbf7f2','#2a2622','薇峰沙龍','Rosemaple Hair Salon',(g,W,H)=>{for(let i=0;i<14;i++){g.fillStyle=['#d8202a','#e8742a','#c8a23a'][i%3];const x=(i*37)%W,y=(i*23)%H;g.beginPath();for(let k=0;k<5;k++){const a=k/5*Math.PI*2;g.lineTo(x+Math.cos(a)*9,y+Math.sin(a)*9);}g.fill();}})});
 // 4. 咖啡店（藍色海報、外帶杯）
 SHOP(52.8,57.6,186,{key:'thcafe',name:'通華咖啡',sub:'COFFEE・外帶',c1:'#1f4fa8',tpl:'cafe',inside:'#e8edf4',
  sign:sg('#1f4fa8','#ffffff','通華咖啡','COFFEE・TAKE OUT',(g,W,H)=>{g.fillStyle='#fff';g.fillRect(W-60,18,30,52);g.fillStyle='#1f4fa8';g.fillRect(W-56,30,22,16);})});
});
