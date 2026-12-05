/* 三重漫遊 — 16-district-school.js
 * 建築管理：學校周邊、店家室內
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
/* （原本在 18-district-renyi.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function closeShop(){SHOP=null;const el=document.getElementById('shop');if(el)el.style.display='none';}
/* （原本在 18-district-renyi.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function buy(n,p,k){if(WALLET.money<p){toast('零用錢不夠了…（賺錢的方法之後會加入）',2.6);return;}WALLET.money-=p;
 if(k==='food'){toast(`買了${n}（${p} 元），吃完精神變好了！`,2.4);if(typeof gainExp==='function')gainExp(2,'吃東西');}
 else if(k==='svc'){toast(`${n} 完成！（${p} 元）`,2.4);if(typeof gainExp==='function')gainExp(1,'服務');}
 else if(k==='news'){toast('今日頭條：三重仁義街新開一家早午餐，五華國小運動會即將登場。',3.6);}
 else{INV[n]=(INV[n]||0)+1;toast(`${n} 收進背包了（${p} 元）`,2.2);}}
/* （原本在 18-district-renyi.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function ITEMS_OF(k){return STORE_ITEMS[k]||(window.EXTRA_ITEMS||{})[k]||[];}
/* （原本在 18-district-renyi.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function openShop(st){const th=st.th;SHOP={th,title:`${th.name.split(' ')[0]} 櫃檯`,say:`店員：<em>${th.hello}</em>`,sub:th.sub,foot:'點商品購買・點 ✕ 離開',
  items:ITEMS_OF(th.key).map(([ic,n,p,d,k])=>({ic,n,p:`NT$${p}`,d,dis:WALLET.money<p,fn:()=>buy(n,p,k)}))};
 document.getElementById('shop').style.display='flex';shopRender();}
/* （原本在 18-district-renyi.js，因為載入時就會被前面的程式呼叫，所以移到這裡） */
function shopRender(){const el=document.getElementById('shop'),st=SHOP;if(!st)return;const th=st.th,list=st.items;
 el.style.setProperty('--sc',th.c1);
 el.innerHTML=`<div class="bar"></div><div class="hd"><b>${st.title}</b><button class="x">✕</button></div><div class="say">${st.say}</div><div class="sub">${st.sub}</div>
 <div class="list">${list.map((it,i)=>`<button class="it${it.dis?' no':''}" data-i="${i}"><div class="ic">${it.ic}</div><div class="nm"><b>${it.n}</b><span>${it.d}</span></div><div class="pr">${it.p}</div></button>`).join('')}</div>
 <div class="ft"><span>${st.foot}</span><span>零用錢 <b>NT$ ${WALLET.money}</b></span></div>`;
 el.querySelector('.x').onclick=closeShop;el.querySelectorAll('.it').forEach(b=>b.onclick=()=>{const it=list[+b.dataset.i];it.fn();shopRender();});}
// ===== 照片細節：百葉窗帶、綠色牆面、肯氏南洋杉、後門內停車場與灌木、幼兒園木樓梯 =====
function louvers(F,u1,u2,floors,col){const LV=M(col||'#9aa1a6');for(const f of floors){const y0=FL_Y[f]-0.05;for(let k=0;k<6;k++)fb(F,u1,u2,y0+k*0.15,0.05,0.04,0.26,LV,{cast:false});for(let u=u1;u<=u2+0.01;u+=3.3)fb(F,u-0.04,u+0.04,y0,0.9,0.02,0.28,LV,{cast:false});}}
{const GR=M('#8fb59a');const FF=FZ(BZ2,1);
 for(const[a,b]of[[-45,-15.6],[15.6,41]])fb(FF,a,b,3.62,TOPY-3.65,0,0.012,GR,{cast:false});
 louvers(FF,-45,-15.6,[1,2,3,4]);louvers(FF,15.6,41,[1,2,3,4]);louvers(FF,-15.6,15.6,[1,2,3]);
 const FW=FX(-45,-1);fb(FW,-331,-257,0.17,TOPY-0.2,0,0.012,GR,{cast:false});louvers(FW,-331,-257,[1,2,3,4],'#a9b0b4');}
// ===== 照片：校內停車場（植草磚、椰子樹）、球場旁彩色鳥壁畫牆、矮樹籬、五華國小大招牌、五育樓北端彩色布條與圓弧陽台 =====
{// 停車場（綜合球場東邊）
 const X1=38.6,X2=54.6,Z1=-398,Z2=-344;const gp=tex(128,128,(g,W,H)=>{g.fillStyle='#6f9a4a';g.fillRect(0,0,W,H);g.fillStyle='#b9b6ae';for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){g.fillRect(x+3,y+3,26,26);g.fillStyle='#6f9a4a';g.fillRect(x+11,y+11,10,10);g.fillStyle='#b9b6ae';}});
 for(const[a,b]of[[X1,44.4],[48.8,X2]]){const t=gp.clone();t.needsUpdate=true;t.repeat.set((b-a)/1.2,(Z2-Z1)/1.2);flat((a+b)/2,(Z1+Z2)/2,b-a,Z2-Z1,PAINT('#fff',{map:t}),0.17);}
 flat(46.6,(Z1+Z2)/2,4.4,Z2-Z1,PAINT('#6b6e73'),0.17);const WL=PAINT('#f4f4ee');
 for(let z=Z1;z<=Z2+0.01;z+=2.6){flat((X1+44.4)/2,z,44.4-X1,0.1,WL,0.175);flat((48.8+X2)/2,z,X2-48.8,0.1,WL,0.175);}
 mapRects.push([X1,Z1,X2,Z2,'#7d9a62']);vplane(46.6,2.2,Z2+0.4,2.6,0.6,signMat('教職員停車場','#1f5fa8','#ffffff',false,0.3),0);cyl(46.6,0.15,Z2+0.42,0.05,0.05,1.9,M('#9aa0a6'),6);
 window.PARK_SPOTS=[];for(let z=Z1+1.3;z<Z2;z+=2.6){PARK_SPOTS.push([41.6,z,Math.PI/2]);PARK_SPOTS.push([51.8,z,-Math.PI/2]);}
 for(let z=-392;z<=-346;z+=6.5)tallTree(37.5,z,R(8,10),'palm');
 for(const[x,z]of[[46.6,-399.5],[55.6,-372],[55.6,-352],[55.6,-390]])tallTree(x,z,R(9,12),'broad');
 for(const[x,z,r]of PARK_SPOTS)if(rnd()<0.6){const car=makeCar(pick(['#cfd3d6','#3a3d42','#e9e9e6','#8a1f24','#2b3a55','#b9b2a2'])).g;car.position.set(x,0.15,z);car.rotation.y=r;scene.add(car);addCol(x-2.1,z-1,x+2.1,z+1);}
 // 矮樹籬（黃綠色）沿球場
 const HG=[M('#9fbf3a'),M('#b5cf4a'),M('#8db034')];for(const[x1,x2,z]of[[7,13,-338.9],[15,27,-338.9],[29,35,-338.9]])for(let x=x1;x<x2;x+=0.9){const h=new THREE.Mesh(G_BLOB,pick(HG));h.scale.set(0.6,0.45,0.5);h.position.set(x+0.45,0.55,z);h.castShadow=true;S.add(h);}
 for(let z=-388;z<-340;z+=1.0){const h=new THREE.Mesh(G_BLOB,pick(HG));h.scale.set(0.5,0.45,0.6);h.position.set(36.6,0.55,z);S.add(h);}
 // 彩色鳥壁畫牆＋籃球雕塑
 {const mt=tex(512,256,(g,W,H)=>{g.fillStyle='#d9d4c8';g.fillRect(0,0,W,H);speckle(g,W,H,800,['#bdb8ad','#e6e1d6'],1.5,.3,.6);const cs=['#3d8fd6','#2fa36b','#f2c12e','#f39c34','#e04a3a'];
   cs.forEach((c,i)=>{g.save();g.translate(120+i*70,90+(i%2)*14);g.rotate(0.35);g.fillStyle=c;g.beginPath();g.moveTo(0,-60);g.quadraticCurveTo(14,0,6,70);g.lineTo(-6,70);g.quadraticCurveTo(-14,0,0,-60);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(-30,-14);g.lineTo(-4,14);g.fill();g.beginPath();g.moveTo(0,0);g.lineTo(30,-14);g.lineTo(4,14);g.fill();g.restore();});
   g.fillStyle='#7a3a4a';for(const[x,h]of[[120,90],[160,120],[200,80]]){g.beginPath();g.moveTo(x-30,H-10);g.lineTo(x,H-10-h);g.lineTo(x+30,H-10);g.fill();}},false);
  boxR(36.1,36.5,-352,-345,0.15,2.7,[M('#d9d4c8'),TM(mt),M('#cfcac0'),M('#cfcac0'),M('#d9d4c8'),M('#d9d4c8')],{col:1});
  const bt=tex(128,64,(g,W,H)=>{g.fillStyle='#d9a25a';g.fillRect(0,0,W,H);g.strokeStyle='#5a3a1e';g.lineWidth=4;g.beginPath();g.moveTo(0,H/2);g.lineTo(W,H/2);g.moveTo(W/4,0);g.lineTo(W/4,H);g.moveTo(3*W/4,0);g.lineTo(3*W/4,H);g.stroke();},false);
  const ball=new THREE.Mesh(new THREE.SphereGeometry(0.55,20,14),new THREE.MeshLambertMaterial({map:bt}));ball.position.set(35.6,0.7,-345.6);ball.castShadow=true;S.add(ball);addCol(35.1,-346.1,36.1,-345.1);}
 // 五華國小大招牌（五育樓北端前面）：深綠石牆＋樹籬、藍色波浪底板、五個圓形徽章
 {const Z=-332.9;boxR(-44.5,-29.6,Z-0.5,Z+0.5,0.15,0.75,M('#3f5a4a'),{col:1});for(let x=-44.2;x<-29.8;x+=0.8){const h=new THREE.Mesh(G_BLOB,pick(HG));h.scale.set(0.5,0.35,0.45);h.position.set(x+0.4,1.0,Z-0.2);S.add(h);}
  const s=new THREE.Shape();s.moveTo(-6.2,0);s.lineTo(6.2,0);s.lineTo(6.2,0.85);for(let i=0;i<=24;i++){const x=6.2-12.4*i/24;s.lineTo(x,0.85+Math.sin(i/24*Math.PI*2)*0.18+i/24*0.25);}s.closePath();
  const wv=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.2,bevelEnabled:false}),M('#1f4fa8'));wv.position.set(-37,0.9,Z+0.1);wv.rotation.y=Math.PI;wv.castShadow=true;S.add(wv);
  const en=tex(512,64,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#ffffff';g.font=`700 40px Verdana,sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('Wu Hua Elementary School',W/2,H/2);},false);
  vplane(-37,1.15,Z-0.12,6.5,0.8,new THREE.MeshLambertMaterial({map:en,transparent:true,depthWrite:false}),Math.PI);
  const med=(ch,bg,ring)=>tex(128,128,(g,W,H)=>{g.fillStyle=ring;g.beginPath();g.arc(64,64,63,0,7);g.fill();g.fillStyle=bg;g.beginPath();g.arc(64,64,54,0,7);g.fill();if(ch){g.fillStyle='#f6c623';g.font=`900 78px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(ch,64,68);}
   else{g.fillStyle='#f6e7a8';g.beginPath();g.arc(64,54,40,0,7);g.fill();g.fillStyle='#d62828';g.beginPath();g.moveTo(20,74);g.quadraticCurveTo(64,40,108,74);g.lineTo(64,90);g.fill();g.fillStyle='#2f74d0';g.fillRect(28,92,72,12);g.fillStyle='#2fa36b';g.fillRect(60,60,8,50);g.fillStyle='#d62828';g.font='900 40px serif';g.textAlign='center';g.fillText('W',64,58);}},false);
  [['五','#d62828','#f6f1e4'],['華','#1f4fa8','#f6f1e4'],[null,'#f6f1e4','#f2c12e'],['國','#f39c34','#f6f1e4'],['小','#2f8f4a','#f6f1e4']].forEach(([c,bg,rg],i)=>{const d=new THREE.Mesh(new THREE.CylinderGeometry(0.95,0.95,0.18,28),[M(rg),new THREE.MeshLambertMaterial({map:med(c,bg,rg)}),M(rg)]);d.rotation.x=Math.PI/2;d.rotation.y=Math.PI;d.position.set(-37+(2-i)*2.05,2.55+(i===2?0.15:0),Z-0.05);d.castShadow=true;S.add(d);});
  // 北端牆上的四條彩色布條
  const bn=(t1,t2,c1,c2)=>tex(512,192,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fillRect(0,0,W,H);for(let i=0;i<14;i++){g.fillStyle=pick(['#fff','#f2c12e','#2fa36b','#e04a3a','#3d8fd6']);g.beginPath();g.arc(R(0,W),R(0,H),R(10,34),0,7);g.globalAlpha=0.5;g.fill();g.globalAlpha=1;}
   for(let i=0;i<6;i++){const x=R(220,470),y=R(40,150);g.fillStyle='#f3c9a8';g.beginPath();g.arc(x,y,14,0,7);g.fill();g.fillStyle=pick(['#fff','#3d8fd6']);g.fillRect(x-12,y+14,24,26);}
   g.fillStyle='#fff';g.strokeStyle='#1f3b7a';g.lineWidth=6;g.font=`900 44px ${FONT}`;g.strokeText(t1,20,70);g.fillText(t1,20,70);g.font=`italic 700 28px Georgia,serif`;g.fillStyle='#ffe066';g.fillText(t2,24,112);},false);
  [['五華國小 歡迎您','Welcome','#3d5fd6','#e0457b'],['樂觀進取','Optimism','#2fa36b','#f39c34'],['健康成長','Healthy Growth','#e04a3a','#3d8fd6'],['豐富學習','Rich Learning','#e0457b','#2fa36b']].forEach(([a,b,c1,c2],i)=>vplane(-41.2,FL_Y[4-i]+1.5,-331.06,6.4,2.4,new THREE.MeshLambertMaterial({map:bn(a,b,c1,c2)}),Math.PI));
  // 圓弧陽台（五育樓北端東側，一層一層的半圓）
  const BW=M('#e8e2cf'),BS=M('#d9d2bd');for(let f=0;f<5;f++){const y=(f?FL_Y[f]:0.15)+LIFT;const s=new THREE.Shape();s.absarc(0,0,2.8,0,Math.PI,false);s.lineTo(-2.8,0);const sl=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.18,bevelEnabled:false,curveSegments:20}),BS);sl.rotation.x=-Math.PI/2;sl.position.set(-33,y,-331);S.add(sl);
   const w=new THREE.Shape();w.absarc(0,0,2.8,0,Math.PI,false);w.absarc(0,0,2.62,Math.PI,0,true);const wm=new THREE.Mesh(new THREE.ExtrudeGeometry(w,{depth:1.0,bevelEnabled:false,curveSegments:20}),BW);wm.rotation.x=-Math.PI/2;wm.position.set(-33,y,-331);wm.castShadow=true;S.add(wm);}
  for(const x of[-35.2,-30.8])boxR(x-0.2,x+0.2,-332.6,-332.2,0.15+LIFT,FL_Y[4]+1.0,BW,{cast:false});}}

// 北中庭：穿淺藍色運動服的同學拿掃把在打掃
window.SWEEP=[];{const pts=[[-18,-276],[-8,-300],[4,-277],[14,-299],[-21,-292],[17,-283]];
 pts.forEach(([x,z],i)=>{const c=makeChibi({shirt:'#8fbbe3',pants:'#8fbbe3',lower:'long',scale:0.74,style:pick(['pony','short','long','bun']),shoes:'#f2f2f2'});c.g.position.set(x,0.17,z);scene.add(c.g);
  const br=new THREE.Group();const st=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,1.15,6),M('#c9a46a'));st.position.set(0,0.55,-0.22);st.rotation.x=0.42;br.add(st);
  const bh=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.3,0.32,4,1),M('#d9b25a'));bh.scale.z=0.35;bh.rotation.y=Math.PI/4;bh.position.set(0,0.12,0.02);br.add(bh);const bd=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.05,0.1),M('#b5452a'));bd.position.set(0,0.26,0.02);br.add(bd);
  br.position.set(0.12,0,0.42);c.g.add(br);
  SWEEP.push({c,x,z,tx:x,tz:z,t:R(0,4),ph:R(0,6),br});});}

// 圓廳外緣：白色小磁磚花台矮牆＋紅色火鶴
{const WT=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#efeae0';g.fillRect(0,0,W,H);g.fillStyle='#cfc9bc';for(let i=0;i<=W;i+=12){g.fillRect(i,0,1.2,H);g.fillRect(0,i,W,1.2);}},true));
 for(let a=0.12;a<Math.PI-0.1;a+=0.16){const x=Math.cos(a)*6.15,z=-331-Math.sin(a)*6.15;if(a>0.45&&a<Math.PI-0.45)continue;const m=addBox(x,0.15,z,1.05,1.0,0.45,WT,{ry:Math.PI/2-a});
  for(let k=0;k<3;k++){const l=new THREE.Mesh(new THREE.SphereGeometry(0.14,6,4),M('#2f7a3a'));l.scale.set(1.2,0.5,1);l.position.set(x+R(-0.3,0.3),1.25,z+R(-0.15,0.15));S.add(l);const f=new THREE.Mesh(new THREE.SphereGeometry(0.07,6,4),M('#d6283a'));f.scale.set(1.3,0.4,1.3);f.position.set(x+R(-0.3,0.3),1.38,z+R(-0.1,0.1));S.add(f);}}}
// 踩高蹺的小朋友（紅藍高蹺、拉繩）
window.STILT_KIDS=[];
{const uni=[{shirt:'#f6f6f2',pants:'#b9b6d6',lower:'long',long:true},{shirt:'#b9b6d6',pants:'#b9b6d6',lower:'long',long:true},{shirt:'#efe6c6',pants:'#1f5a3a',lower:'long',long:true},{shirt:'#e04a3a',pants:'#222',lower:'long',long:true}];
 [[-3.5,-334.2],[3.2,-333.6],[0.8,-335.6],[-1.6,-333]].forEach(([x,z],i)=>{const c=makeChibi(Object.assign({scale:0.72,style:pick(['pony','short','long'])},uni[i]));scene.add(c.g);
  const col=i%2?'#e04a3a':'#2fa3d6';const st=[];for(const s of[-0.13,0.13]){const b=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.26,12,1,false,0,Math.PI),M(col));b.rotation.z=Math.PI/2;b.rotation.y=Math.PI/2;b.position.set(s,-0.24,0);c.g.add(b);st.push(b);
   const rope=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.75,4),M('#222'));rope.position.set(s,0.12,0.05);c.g.add(rope);}
  STILT_KIDS.push({c,x,z,dir:1,ph:i});});}

// 北中庭（照片）：灰色方磚地、三球路燈、橘邊花台、三角錐；穿藍色「體育股長」背心的同學在轉呼拉圈、跳繩
{const X1=-26.6,X2=22.6,Z1=-304.6,Z2=-271.4;
 const pt=tex(128,128,(g,W,H)=>{g.fillStyle='#8c8a86';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){g.fillStyle=pick(['#94918c','#8a8783','#9a9792','#86837f']);g.fillRect(x+1,y+1,30,30);}speckle(g,W,H,400,['#6d6b67','#a8a5a0'],1,.2,.5);});pt.repeat.set((X2-X1)/2.4,(Z2-Z1)/2.4);
 flat((X1+X2)/2,(Z1+Z2)/2,X2-X1,Z2-Z1,PAINT('#fff',{map:pt}),0.168);
 const lamp3=(x,z)=>{cyl(x,0.15,z,0.07,0.09,3.4,M('#6b6e72'),8);for(const[dx,dz,dy]of[[0,0,3.75],[0.35,0,3.45],[-0.35,0,3.45]]){const b=new THREE.Mesh(new THREE.SphereGeometry(0.22,12,8),new THREE.MeshBasicMaterial({color:0xf3eee0}));b.position.set(x+dx,dy,z+dz);S.add(b);}boxR(x-0.4,x+0.4,z-0.03,z+0.03,3.25,0.05,M('#6b6e72'),{cast:false});addCol(x-0.15,z-0.15,x+0.15,z+0.15);};
 for(const[x,z]of[[-20,-277],[14,-277],[-20,-298],[14,-298]])lamp3(x,z);
 for(const[x1,x2,z]of[[-24,-14,-302.6],[8,20,-302.6]]){boxR(x1,x2,z-0.6,z+0.6,0.15,0.35,M('#3a3f3a'),{col:1});boxR(x1,x2,z+0.55,z+0.65,0.15,0.4,M('#e8862e'),{cast:false});boxR(x1,x2,z-0.65,z-0.55,0.15,0.4,M('#e8862e'),{cast:false});
  for(let x=x1+0.4;x<x2;x+=0.8){const b=new THREE.Mesh(G_BLOB,M(pick(['#3f7a30','#5b9a3f','#c0392b','#e8862e'])));b.scale.set(0.45,0.4,0.45);b.position.set(x,0.85,z);S.add(b);}}
 for(const[x,z]of[[-8,-276],[-6,-276],[6,-276],[8,-276]]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.42,10),M('#f06a2a'));c.position.set(x,0.38,z);S.add(c);}}
window.NC_KIDS=[];
{const VT=tex(128,128,(g,W,H)=>{g.fillStyle='#2a3a8f';g.fillRect(0,0,W,H);g.fillStyle='#e8c84a';g.fillRect(0,0,10,H);g.fillRect(W-10,0,10,H);g.fillStyle='#f2d24a';g.font=`900 30px ${FONT}`;g.textAlign='center';g.textBaseline='middle';[['體',40,38],['育',40,88],['股',88,38],['長',88,88]].forEach(([ch,x,y])=>g.fillText(ch,x,y));},false);const VM=new THREE.MeshLambertMaterial({map:VT}),VB=M('#2a3a8f');
 const vest=(c)=>{const v=new THREE.Mesh(new THREE.BoxGeometry(0.48,0.42,0.3),[VB,VB,VB,VB,VM,VB]);v.scale.set(0.85,1.25,0.8);v.position.set(0,1.18,0.0);c.g.add(v);};
 const a=makeChibi({shirt:'#2f8f4a',pants:'#2f8f4a',lower:'short',scale:0.74,style:'short'});vest(a);a.g.position.set(-10,0.17,-288);scene.add(a.g);
 const hoop=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.025,6,28),M('#2f8f4a'));a.g.add(hoop);hoop.rotation.x=Math.PI/2;hoop.position.y=-0.25;NC_KIDS.push({c:a,hoop,kind:'hoop'});
 const b=makeChibi({shirt:'#f6f6f2',pants:'#1d2a5c',lower:'short',scale:0.74,style:'short'});vest(b);b.g.position.set(6,0.17,-292);scene.add(b.g);
 const rope=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.02,4,32),M('#f6f6f2'));rope.scale.set(1,1.35,1);const rg=new THREE.Group();rg.position.y=0.78;rg.add(rope);rope.rotation.y=Math.PI/2;b.g.add(rg);NC_KIDS.push({c:b,rope,kind:'rope'});}

// ===== 穿堂：聖誕點燈（照片）：紅白拐杖糖充氣拱門、聖誕樹、雪人、大鼓、禮物；白襯衫銀色領結綠長褲的表演小朋友 =====
{const Z=-207.3,cx=0;
 // 充氣拱門（紅白相間）
 {const N=26,R0=2.4;for(let i=0;i<N;i++){const a=Math.PI*i/(N-1);const s=new THREE.Mesh(new THREE.SphereGeometry(0.42,12,8),M(Math.floor(i/2)%2?'#f4f4f0':'#d62828'));s.position.set(cx+Math.cos(a)*R0,0.15+Math.sin(a)*R0*1.15,Z);s.scale.set(1,1,0.9);s.castShadow=true;S.add(s);}
  const bow=new THREE.Mesh(new THREE.SphereGeometry(0.35,10,8),M('#2f9a4a'));bow.scale.set(2.2,0.9,0.6);bow.position.set(cx,0.15+R0*1.15+0.45,Z);S.add(bow);
  for(const s of[-1,1])addCol(cx+s*R0-0.45,Z-0.45,cx+s*R0+0.45,Z+0.45);}
 // 聖誕樹（拱門裡面）
 {for(let k=0;k<4;k++){const c=new THREE.Mesh(new THREE.ConeGeometry(1.3-k*0.28,1.1,10),M('#2f6b3a'));c.position.set(cx,0.75+k*0.6,Z-0.4);c.castShadow=true;S.add(c);}
  for(let i=0;i<30;i++){const a=R(0,6.3),h=R(0.4,2.6),r=(1.25-h*0.4)*1.0;const b=new THREE.Mesh(new THREE.SphereGeometry(0.06,6,4),new THREE.MeshBasicMaterial({color:pick(['#ffd23f','#ff5a5a','#5ab4ff','#ffffff','#ff9ad5'])}));b.position.set(cx+Math.cos(a)*r,0.35+h,Z-0.4+Math.sin(a)*r);S.add(b);}
  const st=new THREE.Mesh(new THREE.OctahedronGeometry(0.22),new THREE.MeshBasicMaterial({color:'#ffd23f'}));st.position.set(cx,3.25,Z-0.4);S.add(st);
  for(let i=0;i<6;i++){const g=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.32,0.4),M(pick(['#d62828','#2f9a4a','#2f74d0','#f2c12e'])));g.position.set(cx+R(-1.4,1.4),0.31,Z+R(-0.2,0.6));g.rotation.y=R(0,1);S.add(g);}
  addCol(cx-1.3,Z-1.6,cx+1.3,Z+0.6);}
 // 雪人
 {const sx=cx-2.6,sz=Z+0.9;for(const[y,r]of[[0.55,0.45],[1.15,0.32]]){const b=new THREE.Mesh(new THREE.SphereGeometry(r,14,10),M('#f6f6f2'));b.position.set(sx,y,sz);b.castShadow=true;S.add(b);}
  cyl(sx,1.42,sz,0.26,0.26,0.05,M('#111'),12);cyl(sx,1.46,sz,0.17,0.17,0.32,M('#111'),12);const n=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.22,6),M('#f39c34'));n.rotation.x=Math.PI/2;n.position.set(sx,1.17,sz+0.32);S.add(n);addCol(sx-0.45,sz-0.45,sx+0.45,sz+0.45);}
 // 大鼓
 {const dx=cx+4.2,dz=Z+1.2;const d=new THREE.Mesh(new THREE.CylinderGeometry(0.55,0.55,0.4,20),[M('#e9e9e6'),M('#f6f6f2'),M('#f6f6f2')]);d.rotation.z=Math.PI/2;d.rotation.y=0.6;d.position.set(dx,1.1,dz);d.castShadow=true;S.add(d);
  for(const s of[-1,1])limb(dx+s*0.4,0.15,dz+0.3,dx,0.8,dz,0.02,0.02,M('#222'));addCol(dx-0.5,dz-0.5,dx+0.5,dz+0.5);}
 // 紅色紅龍柱圍線
 for(const x of[-5.5,-3.4,3.2,5.6])cyl(x,0.15,Z+0.6,0.04,0.04,0.95,M('#c0c4c8'),6);boxR(-5.5,5.6,Z+0.58,Z+0.62,0.95,0.04,M('#d62828'),{cast:false});
}
// 表演的小朋友（白襯衫、銀色大領結、綠長褲），兩排面向南（仁義門方向）
window.XMAS_KIDS=[];
{for(let i=0;i<16;i++){const row=i<8?0:1,k=i%8;const c=makeChibi({shirt:'#f4f1e4',pants:'#1f5a3a',lower:'long',long:true,scale:0.74,style:pick(['short','pony','bun','short']),shoes:'#222'});
  const bw=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.08,0.04),M('#c9ccd0'));bw.position.set(0,1.40,0.12);bw.scale.set(0.55,0.7,1);c.g.add(bw);
  const x=-5.6+k*1.6+(row?0.8:0),z=-204.6+row*1.4;c.g.position.set(x,0.17,z);c.g.rotation.y=0;scene.add(c.g);XMAS_KIDS.push({c,x,z,ph:i*0.4});}}

function pathAt2(P,s){s=((s%P.L)+P.L)%P.L;for(const g of P.segs)if(s<=g.s+g.l){const t=(s-g.s)/g.l;return[g.a[0]+(g.b[0]-g.a[0])*t,g.a[1]+(g.b[1]-g.a[1])*t,Math.atan2(g.b[0]-g.a[0],g.b[1]-g.a[1])];}const g=P.segs[P.segs.length-1];return[g.b[0],g.b[1],0];}

// ===== 圓形穿堂（照片）：前面半圓階梯、格子天花板、白鹿壁畫＋電視、樓梯兩側三角白磁磚牆＋四幅人物畫、二樓欄杆前的班級人像拼貼 =====
{const DZ=-331,RR=6.5,HF=1.35;
 // 半圓階梯（5 階，一圈一圈往外）
 const STP=TM((()=>{const t=T_TERRAZZO.clone();t.needsUpdate=true;t.repeat.set(0.4,0.4);return t;})(),{}),NOSE=M('#e8e2d2');
 window.RINGS=[];for(let k=0;k<5;k++){const r1=RR+k*0.55,r2=r1+0.55,top=HF-0.24*(k+1);const sh=new THREE.Shape();sh.absarc(0,0,r2,0,Math.PI,false);sh.absarc(0,0,r1,Math.PI,0,true);
  const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:top-0.02,bevelEnabled:false,curveSegments:48}),STP);m.rotation.x=-Math.PI/2;m.position.set(0,0.02,DZ);m.receiveShadow=true;m.castShadow=true;S.add(m);
  const n=new THREE.Mesh(new THREE.TorusGeometry(r2-0.03,0.03,4,48,Math.PI),NOSE);n.rotation.x=-Math.PI/2;n.position.set(0,top,DZ);S.add(n);RINGS.push([r1,r2,top]);}
 // 圓弧格子天花板（中間一圈、花瓣放射）
 const cw=tex(512,512,(g,W,H)=>{g.fillStyle='#d9b0aa';g.fillRect(0,0,W,H);const c=W/2;g.strokeStyle='#f4f2ec';g.lineWidth=16;for(const r of[60,130,200,250]){g.beginPath();g.arc(c,c,r,0,7);g.stroke();}
   for(let i=0;i<16;i++){const a=i/16*Math.PI*2;g.beginPath();g.moveTo(c+Math.cos(a)*60,c+Math.sin(a)*60);g.lineTo(c+Math.cos(a)*256,c+Math.sin(a)*256);g.stroke();}
   for(let i=0;i<8;i++){const a=i/8*Math.PI*2+Math.PI/8;g.beginPath();g.arc(c+Math.cos(a)*95,c+Math.sin(a)*95,34,0,7);g.stroke();}},false);
 const cc=new THREE.Mesh(new THREE.CircleGeometry(RR+0.2,48,0,Math.PI),new THREE.MeshLambertMaterial({map:cw,side:THREE.DoubleSide}));cc.rotation.x=-Math.PI/2;cc.position.set(0,4.78,DZ);S.add(cc);
}

// 操場四周是草地（空拍照）
{const gt=tex(256,256,(g,W,H)=>{g.fillStyle='#5f9a3e';g.fillRect(0,0,W,H);for(let i=0;i<6000;i++){g.fillStyle=pick(['#6aa648','#558f36','#73ad50','#4f8530']);g.fillRect(R(0,W),R(0,H),1,R(2,5));}});gt.repeat.set(14,20);
 gt.repeat.set(1/4,1/4);const sh=new THREE.Shape();sh.moveTo(-52,334);sh.lineTo(5,334);sh.lineTo(5,411);sh.lineTo(-52,411);sh.closePath();const hl=new THREE.Path();hl.absellipse(-18,371,21.1,32.1,0,Math.PI*2,true);sh.holes.push(hl);
 const gm=new THREE.Mesh(new THREE.ShapeGeometry(sh,64),new THREE.MeshLambertMaterial({map:gt}));gm.rotation.x=-Math.PI/2;gm.position.y=0.159;gm.receiveShadow=true;S.add(gm);}
// ===== 操場北邊：單槓（綠色）＋往操場的「五」字步道 =====
{const G=M('#3f8a5a'),STL=M('#c9ccd0');const bars=[[-34,1.1],[-31.6,1.4],[-29.2,1.7],[-26.8,2.0]];
 for(let i=0;i<bars.length;i++){const[x,h]=bars[i];cyl(x,0.15,-407.6,0.07,0.07,h+0.1,G,8);if(i===bars.length-1)cyl(x+2.4,0.15,-407.6,0.07,0.07,h+0.1,G,8);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,2.4,8),STL);b.rotation.z=Math.PI/2;b.position.set(x+1.2,0.15+h,-407.6);S.add(b);addCol(x-0.1,-407.7,x+0.1,-407.5);}
 addCol(-24.5,-407.7,-24.3,-407.5);vplane(-30,0.6,-406.9,1.4,0.32,signMat('單槓','#ffffff','#3f8a5a',false,0.25),0);
 const t=tex(256,512,(g,W,H)=>{g.fillStyle='#bdb9b2';g.fillRect(0,0,W,H);g.strokeStyle='#a9a59e';g.lineWidth=2;for(let y=0;y<H;y+=24){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}for(let x=0;x<W;x+=24){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}
   g.fillStyle='#c8574a';const r=(x,y,w,h)=>g.fillRect(x,y,w,h);r(40,80,176,26);r(110,80,26,170);r(60,170,140,26);r(170,170,26,200);r(30,350,196,26);},false);
 flat(-12,-337,5,10,new THREE.MeshLambertMaterial({map:t}),0.169);mapRects.push([-14.5,-342,-9.5,-332,'#bdb9b2']);}
// ===== 幼兒園遊戲區（照片）：彩色數字跳格子、木頭圍籬、樹幹藍色護墊、遊戲塔＋鞦韆 =====
{const C=['#d62828','#2f74d0','#2fa36b','#d62828','#f2c12e','#d62828','#2fa36b','#f2c12e'];
 for(let i=0;i<8;i++){const z=-292-i*0.75,col=i%3===1?0:(i%3===0?-0.4:0.4);const t=tex(64,64,(g,W,H)=>{g.fillStyle=C[i];g.fillRect(0,0,W,H);g.fillStyle='#ffffff';g.font='900 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),32,35);},false);
  const xs=(i===1||i===4||i===6)?[-48.3,-47.5]:[-47.9];xs.forEach((x,k)=>flat(x,z,0.72,0.7,new THREE.MeshLambertMaterial({map:k?tex(64,64,(g,W,H)=>{g.fillStyle=C[(i+3)%8];g.fillRect(0,0,W,H);g.fillStyle='#fff';g.font='900 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+2),32,35);},false):t}),0.18));}
 const WD=M('#8a6a4a'),WD2=M('#7a5a3c');for(let z=-331;z<-258;z+=0.22)boxR(-52.35,-52.2,z,z+0.18,0.15,1.5,z%0.44<0.22?WD:WD2,{cast:false});boxR(-52.4,-52.15,-331,-258,1.2,0.08,WD2,{cast:false});addCol(-52.5,-331,-52.1,-258);
 // 鞦韆（遊戲塔旁）
 const RD=M('#d9b25a'),x0=-51,x1=-46.6,z=-322.8,H=2.4;for(const x of[x0,x1])for(const dz of[-0.6,0.6]){const p=addBox(x,0.15,z+dz*0.5,0.09,H,0.09,RD,{});p.rotation.x=-dz*0.45;}
 const bar=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,x1-x0,8),RD);bar.rotation.z=Math.PI/2;bar.position.set((x0+x1)/2,H+0.15,z);S.add(bar);
 for(const sx of[-49.8,-47.8]){for(const dx of[-0.2,0.2]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,1.9,4),M('#aaa'));c.position.set(sx+dx,H+0.15-0.95,z);S.add(c);}boxR(sx-0.25,sx+0.25,z-0.12,z+0.12,0.55,0.05,M('#d62828'),{cast:false});}
 addCol(x0-0.1,z-0.4,x0+0.1,z+0.4);addCol(x1-0.1,z-0.4,x1+0.1,z+0.4);}

// ===== 圓形穿堂（照片 1:1）：雙層挑高大廳＋格子天花板；中間直樓梯上平台，再左右分上二樓；白鹿壁畫、電視、三角磁磚牆與四幅人物畫；兩側鐵捲門通往走廊；二樓陽台掛班級人像；二樓綠色鐵門 =====
{const X=12.5,ZF=-331,ZB=-320.8,ZS=-322.6,Y1=1.85,Y2=3.6,TOP=7.0;
 const c2=(x1,z1,x2,z2)=>colliders.push([Math.min(x1,x2),Math.min(z1,z2),Math.max(x1,x2),Math.max(z1,z2),2]);
 const w2=(x1,z1,x2,z2)=>{const r=[x1,z1,x2,z2,Y2];r.lv=2;walkRects.unshift(r);};
 const TER=TM((()=>{const t=T_TERRAZZO.clone();t.needsUpdate=true;t.repeat.set(0.35,0.35);return t;})(),{});
 const WT=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#ece6da';g.fillRect(0,0,W,H);g.fillStyle='#d6cfc2';for(let i=0;i<=W;i+=8){g.fillRect(i,0,1,H);g.fillRect(0,i,W,1);}},true));
 const STP=M('#d6d0c4'),RL=M('#9aa0a6'),GRN=M('#2f8a4a');
 // 地板
 flat(0,(ZF-319)/2,2*X,12,TER,0.16);
 // 格子天花板（挑高）
 const wf=tex(256,256,(g,W,H)=>{g.fillStyle='#c9a49c';g.fillRect(0,0,W,H);g.fillStyle='#f4f2ec';for(let i=0;i<=W;i+=64){g.fillRect(i-7,0,14,H);g.fillRect(0,i-7,W,14);}g.fillStyle='rgba(255,255,255,.35)';for(let y=0;y<H;y+=64)g.fillRect(0,y+7,W,6);},true);wf.repeat.set(2*X/1.6,12/1.6);
 const cp=new THREE.Mesh(new THREE.PlaneGeometry(2*X,12),new THREE.MeshLambertMaterial({map:wf}));cp.rotation.x=Math.PI/2;cp.position.set(0,TOP-0.05,(ZF-319)/2);S.add(cp);
 for(const x of[-8,0,8])for(const z of[-328,-324])boxR(x-0.25,x+0.25,z-0.25,z+0.25,TOP-0.25,0.2,M('#222'),{cast:false});
 // 二樓正面外牆（從外面看是教室樓層）
 boxR(-X,X,ZF,ZF+0.3,Y2-0.15,TOP-Y2+0.15,[WT,WT,WT,WT,WT,WT],{});
 // 綠色帶（二樓高度，照片上方的綠色）
 boxR(-X,X,-319.25,-319,Y2+2.3,TOP-Y2-2.3,GRN,{cast:false});
 // ---- 中間直樓梯（寬）
 const n1=8,ZA=-326.4;for(let i=0;i<n1;i++){const za=ZA+(ZS-ZA)*i/n1,zb=ZA+(ZS-ZA)*(i+1)/n1,h=0.15+(Y1-0.15)*(i+1)/n1;boxR(-1.8,1.8,za,zb,0.15,h-0.15,STP,{});boxR(-1.8,1.8,za,za+0.04,h-0.03,0.03,M('#f4f2ec'),{cast:false});walkRects.unshift([-1.8,za,1.8,zb,h]);}
 for(const s of[-1,1]){const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(ZS-ZA,0);sh.lineTo(ZS-ZA,Y1+0.85);sh.lineTo(0,0.85);sh.closePath();const w=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.3,bevelEnabled:false}),M('#cfc9bc'));w.rotation.y=-Math.PI/2;w.position.set(s*1.95-0.15,0.15,ZA);w.castShadow=true;S.add(w);addCol(s*1.95-0.16,ZA,s*1.95+0.16,ZS);
  const L=Math.hypot(ZS-ZA,Y1),r=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,L,6),RL);r.rotation.x=Math.PI/2-Math.atan2(Y1,ZS-ZA);r.position.set(s*1.72,0.15+Y1/2+0.95,(ZA+ZS)/2);S.add(r);}
 // ---- 平台
 boxR(-6.2,6.2,ZS,ZB,0.15,Y1-0.15,STP,{});walkRects.unshift([-1.8,ZS,1.8,ZB,Y1]);
 // ---- 左右往上的樓梯（平台→二樓），下面是實心的三角磁磚牆
 for(const s of[-1,1]){const n2=10;for(let i=0;i<n2;i++){const xa=s*(1.8+4.4*i/n2),xb=s*(1.8+4.4*(i+1)/n2),h=Y1+(Y2-Y1)*(i+1)/n2;boxR(Math.min(xa,xb),Math.max(xa,xb),ZS,ZB,0.15,h-0.15,STP,{});walkRects.unshift([Math.min(xa,xb),ZS,Math.max(xa,xb),ZB,h]);}
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(4.6,0);sh.lineTo(4.6,Y2+0.95-0.15);sh.lineTo(0,Y1+0.95-0.15);sh.closePath();const w=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:0.2,bevelEnabled:false}),WT);
  if(s>0)w.position.set(1.8,0.15,ZS-0.2);else{w.scale.x=-1;w.position.set(-1.8,0.15,ZS-0.2);}w.castShadow=true;S.add(w);addCol(Math.min(s*1.8,s*6.4),ZS-0.25,Math.max(s*1.8,s*6.4),ZS);
  const L=Math.hypot(4.4,Y2-Y1),ang=Math.atan2(Y2-Y1,4.4);const r=new THREE.Mesh(new THREE.BoxGeometry(L,0.05,0.05),RL);r.position.set(s*4.0,(Y1+Y2)/2+0.95,ZB+0.08);r.rotation.z=s*ang;S.add(r);}
 // 人物畫＋小方塊畫（三角牆正面）
 const fig=(c1,c2,skin)=>tex(128,256,(g,W,H)=>{g.fillStyle='#d9cfa8';g.fillRect(0,0,W,H);for(let i=0;i<500;i++){g.fillStyle=pick(['#cfc49a','#e2d8b8','#b9ae8a']);g.fillRect(R(0,W),R(0,H),4,4);}
   g.fillStyle=c1;g.beginPath();g.ellipse(64,170,46,80,0,0,7);g.fill();g.fillStyle=skin;g.beginPath();g.arc(64,72,26,0,7);g.fill();g.fillStyle=c2;g.fillRect(30,40,68,18);g.fillStyle='#222';g.fillRect(54,68,5,5);g.fillRect(70,68,5,5);g.strokeStyle='#6a4a2a';g.lineWidth=8;g.strokeRect(4,4,W-8,H-8);},false);
 const FIG=[['#d2603a','#e8a23a','#e9b88a'],['#2a3a6a','#e8e0c0','#5a3a2a'],['#3a6ac8','#f2f2ee','#e9b88a'],['#c0392b','#2f8a3a','#c88a5a']];
 for(const s of[-1,1]){for(let k=0;k<2;k++){const f=FIG[(s<0?0:2)+k];vplane(s*(3.1+k*1.75),1.45,ZS-0.215,1.3,2.1,new THREE.MeshLambertMaterial({map:fig(f[0],f[1],f[2])}),Math.PI);}
  for(let k=0;k<4;k++)vplane(s*(2.7+k*0.85),3.05,ZS-0.215,0.45,0.45,M(['#f2c12e','#2f5a4a','#c0395a','#7fa8d8'][k]),Math.PI);}
 // ---- 平台後面的牆：白鹿壁畫＋彩色框電視
 boxR(-6.2,6.2,ZB,ZB+0.2,0.15,TOP-0.15,WT,{});addCol(-6.2,ZB,6.2,ZB+0.2);c2(-6.2,ZB,6.2,ZB+0.2);
 boxR(-1.8,1.8,ZB-0.05,ZB,Y1,0.9,M('#d6d0c4'),{cast:false});
 const deer=tex(1024,288,(g,W,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#d9b04a');gr.addColorStop(0.45,'#9aa84a');gr.addColorStop(1,'#3f7a30');g.fillStyle=gr;g.fillRect(0,0,W,H);
   for(let i=0;i<3500;i++){g.fillStyle=pick(['#4c8a3a','#5b9a3f','#7fae4a','#c9d86a','#2f6a2a']);g.fillRect(R(0,W),R(H*0.4,H),R(2,6),R(2,5));}
   g.strokeStyle='#5a4a2a';g.lineWidth=10;g.beginPath();g.moveTo(140,H);g.quadraticCurveTo(170,130,120,40);g.stroke();
   const d=(x,y,s,up)=>{g.fillStyle='#f4f2ec';g.beginPath();g.ellipse(x,y,46*s,22*s,0,0,7);g.fill();for(const dx of[-36,-14,16,34])g.fillRect(x+dx*s,y,8*s,52*s);
    g.beginPath();g.moveTo(x+30*s,y-10*s);g.lineTo(x+54*s,y-(up?80:50)*s);g.lineTo(x+66*s,y-(up?78:46)*s);g.lineTo(x+44*s,y);g.fill();g.beginPath();g.ellipse(x+62*s,y-(up?84:52)*s,16*s,9*s,-0.4,0,7);g.fill();};
   d(380,150,1.0,false);d(520,120,1.3,true);d(660,175,0.7,false);d(760,180,0.65,false);d(440,200,0.55,false);g.strokeStyle='#111';g.lineWidth=16;g.strokeRect(8,8,W-16,H-16);},false);
 vplane(0,5.3,ZB-0.01,10.4,2.9,new THREE.MeshLambertMaterial({map:deer,emissive:0x1e1e1e}),Math.PI);
 const tvf=tex(256,192,(g,W,H)=>{g.fillStyle='#8fd0e8';g.fillRect(0,0,W,H);for(let i=0;i<12;i++){g.fillStyle=pick(['#f2c12e','#ff7aa2','#7fd36a','#ffffff']);g.beginPath();g.arc(R(0,W),R(0,H),R(10,24),0,7);g.fill();}g.fillStyle='#7fd36a';g.fillRect(0,H-40,W,40);g.fillStyle='#3a1a24';g.fillRect(56,40,144,92);},false);
 vplane(0,3.15,ZB-0.02,2.0,1.45,new THREE.MeshLambertMaterial({map:tvf,emissive:0x1a1a1a}),Math.PI);
 // ---- 兩側：鐵捲門（中間拉起來可以進去，通往後面的走廊）
 const sht=tex(128,128,(g,W,H)=>{g.fillStyle='#8f969c';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=8){g.fillStyle='#6f767c';g.fillRect(0,y,W,2);g.fillStyle='#b4bbc0';g.fillRect(0,y+3,W,1);}},true);
 for(const s of[-1,1]){const a=Math.min(s*6.4,s*X),b=Math.max(s*6.4,s*X),oa=Math.min(s*7.6,s*11.4),ob=Math.max(s*7.6,s*11.4);
  boxR(a,oa,ZB-0.2,ZB,0.15,3.3,WT,{});boxR(ob,b,ZB-0.2,ZB,0.15,3.3,WT,{});addCol(a,ZB-0.2,oa,ZB);addCol(ob,ZB-0.2,b,ZB);
  const st=sht.clone();st.needsUpdate=true;st.repeat.set(2,0.6);boxR(oa,ob,ZB-0.15,ZB-0.05,2.75,0.7,new THREE.MeshLambertMaterial({map:st}),{cast:false});
  boxR(oa-0.08,oa,ZB-0.2,ZB,0.15,3.3,RL,{cast:false});boxR(ob,ob+0.08,ZB-0.2,ZB,0.15,3.3,RL,{cast:false});
  vplane(s*9.5,3.15,ZB-0.22,2.6,0.3,signMat(s>0?'往學務處 ・ 北中庭':'往北中庭 ・ 走廊','#ffffff','#2f6b4a',false,0.25),Math.PI);}
 // 後面的走廊（鐵門進去）＋天花板
 flat(0,(ZB+0.2-319)/2,2*X,1.6,TER,0.161);boxR(-X,X,ZB+0.2,-319,3.3,0.15,M('#f4f2ec'),{cast:false});
 vplane(5.2,2.0,-319.05,1.4,0.36,signMat('← 學務處','#2f6b4a','#ffffff',false,0.25),Math.PI);
 // ---- 二樓：陽台（左右）＋後面走道、班級人像拼貼掛在陽台欄杆上
 for(const[a,b,c,d]of[[-X,ZS,-6.2,-319],[6.2,ZS,X,-319],[-6.2,ZB+0.2,6.2,-319]]){boxR(a,c,b,d,Y2-0.15,0.15,TER,{cast:false});w2(a,b,c,d);}
 boxR(-X,X,ZB+0.2,-319,TOP-0.05,0.05,M('#f4f2ec'),{cast:false});
 const faces=tex(512,256,(g,W,H)=>{g.fillStyle='#2a2a2a';g.fillRect(0,0,W,H);for(let y=0;y<4;y++)for(let x=0;x<10;x++){const px=6+x*50,py=6+y*62;g.fillStyle=pick(['#e8c84a','#7fb8e8','#7fc86a','#f2a0b8','#f4f2ec','#3a6ac8']);g.fillRect(px,py,46,58);g.fillStyle='#f3c9a8';g.beginPath();g.arc(px+23,py+30,14,0,7);g.fill();g.fillStyle='#222';g.fillRect(px+9,py+12,28,10);}},false);
 for(const s of[-1,1]){const a=Math.min(s*6.2,s*X),b=Math.max(s*6.2,s*X);boxR(a,b,ZS-0.12,ZS,Y2-0.35,1.35,[WT,WT,WT,WT,WT,WT],{cast:false});c2(a,ZS-0.15,b,ZS+0.05);
  vplane(s*9.35,Y2+1.6,ZS-0.14,5.6,2.4,new THREE.MeshLambertMaterial({map:faces,emissive:0x1a1a1a}),Math.PI);boxR(a,b,ZS-0.16,ZS-0.12,Y2-0.4,0.25,GRN,{cast:false});}
 // ---- 二樓教室（綠色鐵門進去）
 const DOOR=M('#2f8a4a'),WALL=M('#efeae0');
 for(const s of[-1,1]){const oa=Math.min(s*7.4,s*8.8),ob=Math.max(s*7.4,s*8.8);const a=Math.min(s*0.12,s*X),b=Math.max(s*0.12,s*X);
  const segs=s>0?[[0.12,7.4],[8.8,X]]:[[-X,-8.8],[-7.4,-0.12]];for(const[p,q]of segs){boxR(p,q,-319,-318.8,Y2,TOP-Y2,WALL,{cast:false});c2(p,-319.02,q,-318.78);}
  boxR(oa,ob,-319,-318.8,Y2+2.3,TOP-Y2-2.3,WALL,{cast:false});
  const dg=tex(64,128,(g,W,H)=>{g.fillStyle='#2f8a4a';g.fillRect(0,0,W,H);g.strokeStyle='#1f6a34';g.lineWidth=3;for(let x=6;x<W;x+=8){g.beginPath();g.moveTo(x,4);g.lineTo(x,H-4);g.stroke();}g.strokeRect(2,2,W-4,H-4);},false);
  const dm=new THREE.MeshLambertMaterial({map:dg});const lf=new THREE.Mesh(new THREE.BoxGeometry(0.7,2.25,0.06),dm);lf.position.set(oa-0.35*s*0+(s>0?oa-0.05:ob+0.05)-oa+ (s>0?-0.3:0.3)+oa,Y2+1.13,-319.4);lf.rotation.y=s>0?0.9:-0.9;S.add(lf);
  vplane((oa+ob)/2,Y2+2.55,-319.03,1.4,0.32,signMat(s<0?'二年一班':'二年二班','#ffffff','#2f74d0',false,0.25),Math.PI);
  // 教室內
  w2(a,-319,b,-307.3);boxR(a,b,-319,-307.3,Y2-0.15,0.15,TER,{cast:false});boxR(a,b,-319,-307.3,TOP-0.12,0.12,M('#f4f2ec'),{cast:false});
  boxR(a,b,-307.3,-307,Y2,TOP-Y2,WALL,{cast:false});c2(a,-307.35,b,-306.95);boxR(s*X-0.15,s*X+0.15,-319,-307,Y2,TOP-Y2,WALL,{cast:false});c2(s*X-0.2,-319,s*X+0.2,-307);
  if(s>0){boxR(-0.12,0.12,-319,-307.3,Y2,TOP-Y2,WALL,{cast:false});c2(-0.15,-319,0.15,-307.3);}
  for(const x of[s*4,s*9])boxR(x-0.6,x+0.6,-313.2,-313,TOP-0.17,0.04,LAMP_LED,{cast:false});
  const cx=s*6.3,name=s<0?'二年一班':'二年二班';
  const bb=tex(512,192,(g,W,H)=>{g.fillStyle='#2f4a3a';g.fillRect(0,0,W,H);g.strokeStyle='#8a6a4a';g.lineWidth=10;g.strokeRect(5,5,W-10,H-10);g.fillStyle='#f4f2ec';g.font=`700 30px ${FONT}`;g.fillText(name+'  數學',24,48);g.fillText('5 × 6 = 30',24,96);g.fillText('7 × 8 = ？',24,140);},false);
  vplane(cx,Y2+1.7,-307.32,4.2,1.6,new THREE.MeshLambertMaterial({map:bb}),Math.PI);boxR(cx-1,cx+1,-309.2,-308.6,Y2,0.95,M('#8a5a3c'),{cast:false});c2(cx-1,-309.2,cx+1,-308.6);
  for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=s*(2.2+k*2.6),z=-317+r*2.2;boxR(x-0.4,x+0.4,z-0.25,z+0.25,Y2+0.62,0.05,M('#c49a5a'),{cast:false});for(const dx of[-0.35,0.35])boxR(x+dx-0.03,x+dx+0.03,z-0.03,z+0.03,Y2,0.62,M('#5b6770'),{cast:false});boxR(x-0.2,x+0.2,z+0.45,z+0.65,Y2+0.4,0.04,M('#2f74d0'),{cast:false});c2(x-0.42,z-0.27,x+0.42,z+0.27);}}
 mapRects.push([-X,ZF,X,-319,'#ddd2b4']);}

// ===== 仁義街 × 碧華街 路口（街景照片：往五華國小校門口）=====
{const GP=M('#7e8a93'),YB=tex(32,128,(g,W,H)=>{for(let y=0;y<H;y+=16){g.fillStyle=(y/16)%2?'#111':'#f2c12e';g.save();g.translate(0,y);g.fillRect(0,0,W,16);g.restore();}},false),YBM=new THREE.MeshLambertMaterial({map:YB});
 const CX=5.7,CZ=-133.0;
 // 彎臂路燈＋仁義街路名牌
 cyl(CX,0.15,CZ,0.09,0.12,8.2,GP,10);const arm=new THREE.Mesh(new THREE.TorusGeometry(1.4,0.06,6,16,Math.PI/2),GP);arm.position.set(CX-1.4,8.3,CZ);arm.rotation.y=0;S.add(arm);
 const hd=new THREE.Mesh(new THREE.SphereGeometry(0.22,10,6),M('#c9ccd0'));hd.scale.set(2.2,0.6,1);hd.position.set(CX-1.4-1.2,9.6,CZ);S.add(hd);cyl(CX,8.3,CZ,0.05,0.05,0.9,GP,6);
 const nm=(h)=>tex(96,320,(g,W,H)=>{g.fillStyle='#1f7a5a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(4,4,W-8,H-8);g.fillStyle='#fff';g.font=`900 44px ${FONT}`;g.textAlign='center';['仁','義','街'].forEach((c,i)=>g.fillText(c,W/2,70+i*58));g.font='700 18px sans-serif';g.fillText('Renyi',W/2,H-56);g.fillText('St.',W/2,H-34);g.beginPath();g.moveTo(W/2,12);g.lineTo(W/2-12,30);g.lineTo(W/2+12,30);g.fill();},false);
 vplane(CX-0.12,3.6,CZ,0.55,1.85,new THREE.MeshLambertMaterial({map:nm(),side:THREE.DoubleSide}),-Math.PI/2);
 const nm2=tex(320,96,(g,W,H)=>{g.fillStyle='#1f7a5a';g.fillRect(0,0,W,H);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(4,4,W-8,H-8);g.fillStyle='#fff';g.font=`900 40px ${FONT}`;g.textAlign='center';g.fillText('◀ 仁 義 街 ▶',W/2,48);g.font='700 18px sans-serif';g.fillText('Renyi St.   256~280',W/2,80);},false);
 const sg=vplane(CX,6.4,CZ+0.05,1.9,0.58,new THREE.MeshLambertMaterial({map:nm2,side:THREE.DoubleSide}),0);sg.rotation.z=0.0;
 addCol(CX-0.15,CZ-0.15,CX+0.15,CZ+0.15);
 // 號誌桿（黃黑斜紋護套）＋紅綠燈＋禁止汽車進入
 const SX=8.4,SZ=-133.3;cyl(SX,0.15,SZ,0.11,0.13,6.2,GP,10);const sl=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,1.6,10,1,true),YBM);sl.position.set(SX,1.3,SZ);S.add(sl);addCol(SX-0.18,SZ-0.18,SX+0.18,SZ+0.18);
 const head=(x,y,z,ry)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(0.42,1.15,0.32),M('#2f7a5a'));g.add(b);for(const[k,c]of[[0.33,'#5a1d1d'],[0,'#5a4a1d'],[-0.33,'#1d5a2a']]){const l=new THREE.Mesh(new THREE.CircleGeometry(0.12,14),new THREE.MeshBasicMaterial({color:c}));l.position.set(0,k,0.17);g.add(l);}g.position.set(x,y,z);g.rotation.y=ry;S.add(g);};
 head(SX+0.3,3.4,SZ,Math.PI);head(SX,3.4,SZ+0.3,0);head(-5.6,3.4,-123.4,0);cyl(-5.8,0.15,-123.2,0.11,0.13,4.2,GP,10);
 {const t=tex(128,128,(g,W,H)=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#d62828';g.lineWidth=12;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.fillStyle='#111';g.fillRect(36,56,56,22);g.fillRect(44,44,40,14);g.beginPath();g.arc(46,80,7,0,7);g.arc(82,80,7,0,7);g.fill();g.strokeStyle='#d62828';g.lineWidth=11;g.beginPath();g.moveTo(24,24);g.lineTo(104,104);g.stroke();},false);
  vplane(SX-0.6,3.0,SZ+0.18,0.9,0.9,new THREE.MeshLambertMaterial({map:t,transparent:true,alphaTest:0.4,side:THREE.DoubleSide}),Math.PI);
  vplane(SX-0.6,2.3,SZ+0.18,0.75,0.42,signMat('07:00-08:00 禁止汽車進入','#ffffff','#111111',false,0.2),Math.PI);cyl(SX-0.6,0.15,SZ+0.12,0.035,0.035,3.3,GP,6);}
 // 電箱、三角錐
 boxR(6.0,6.9,-136.2,-135.4,0.15,1.4,M('#c9cfc6'),{col:1});{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(7.6,0.5,-134.4);S.add(c);}
 // YouBike（人行道靠車道那側，一整排）
 {const DK=tex(64,128,(g,W,H)=>{g.fillStyle='#f2f2ee';g.fillRect(0,0,W,H);const gr=g.createLinearGradient(0,H,W,H*0.3);gr.addColorStop(0,'#f26a1f');gr.addColorStop(1,'#f5c21c');g.fillStyle=gr;g.beginPath();g.moveTo(0,H);g.lineTo(W,H*0.25);g.lineTo(W,H);g.fill();g.fillStyle='#f5c21c';g.fillRect(8,10,W-16,24);},false),DKM=new THREE.MeshLambertMaterial({map:DK}),WH=M('#f0efea');
 for(let i=0;i<14;i++){const z=-137.0-i*0.8;boxR(5.5,6.9,z-0.12,z+0.12,0.15,0.06,WH,{cast:false});addBox(5.72,0.15,z,0.14,1.0,0.26,[DKM,DKM,WH,WH,WH,WH],{cast:false});
  if([0,1,3,4,6,7,9,12].includes(i)){const g=new THREE.Group(),FR=M(i===4?'#f26a1f':'#eceae4');for(const dx of[-0.42,0.42]){const w=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.035,6,16),M('#222'));w.position.set(dx,0.34,0);g.add(w);}
   const fr=new THREE.Mesh(new THREE.BoxGeometry(0.85,0.08,0.07),FR);fr.position.y=0.56;fr.rotation.z=0.12;g.add(fr);const dn=new THREE.Mesh(new THREE.BoxGeometry(0.07,0.5,0.07),FR);dn.position.set(-0.05,0.5,0);dn.rotation.z=0.5;g.add(dn);
   const fd=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,6,0,6.28,0,Math.PI/2),M('#f5b81c'));fd.scale.set(1,0.6,0.35);fd.position.set(-0.42,0.5,0);g.add(fd);
   const bk=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.24,0.32),M('#9a9da0'));bk.position.set(0.52,0.86,0);g.add(bk);const sd=new THREE.Mesh(new THREE.BoxGeometry(0.24,0.06,0.12),M('#1a1a1a'));sd.position.set(-0.22,0.98,0);g.add(sd);
   const st=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.4,0.05),FR);st.position.set(-0.22,0.76,0);g.add(st);const hb=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.05,0.5),M('#333'));hb.position.set(0.42,1.0,0);g.add(hb);
   g.position.set(6.25,0.15,z);S.add(g);}}
 addCol(5.6,-147.6,6.9,-136.6);}
 // 路面：慢、箭頭、30
 const txt=(s,w,h)=>tex(128,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#f2f2ee';g.font=`900 ${w}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,W/2,H/2);},false);
 const SLOW=new THREE.MeshLambertMaterial({map:txt('慢',120),transparent:true,depthWrite:false});
 const ar=tex(64,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#f2f2ee';g.fillRect(W/2-6,60,12,H-60);g.beginPath();g.moveTo(W/2,4);g.lineTo(W-8,70);g.lineTo(8,70);g.fill();},false);
 flat(2.5,-113.5,0.8,3.6,new THREE.MeshLambertMaterial({map:ar,transparent:true,depthWrite:false}),0.031);
 const T30=tex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#e8b62e';g.font='900 90px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('30',W/2,H/2);},false);
 flat(2.5,-142,1.6,2.4,new THREE.MeshLambertMaterial({map:T30,transparent:true,depthWrite:false}),0.031);}

// ===== 仁義街街景（照 Google 街景：248/282/288 仁義街）：左側老公寓前停車騎樓、右側羅馬柱大樓、灰白陽台大樓、粉色莫內特大樓廣場、YouBike =====
{const FX=(w,h,draw,k=0.42,rep=false)=>{const[m,e]=tex2(w,h,draw,rep);return nightEmi(TM(m,{emissiveMap:e}),k);};
 const win=(g,e,x,y,w,h,lit)=>{glassFill(g,x,y,w,h);if(lit){e.fillStyle=pick(['#ffd9a0','#fff1d0','#ffe2b8','#e9f0ff']);e.fillRect(x+2,y+2,w-4,h-4);}};
 const grille=(g,x,y,w,h,col='#d8d6d0')=>{g.strokeStyle=col;g.lineWidth=2;for(let i=x+4;i<x+w;i+=7){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke();}g.lineWidth=3;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x,y+h*0.45);g.lineTo(x+w,y+h*0.45);g.stroke();};
 const txt=(g,s,x,y,size,col,font=FONT,wt='900')=>{g.fillStyle=col;g.font=`${wt} ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y);};
 const shutter=(g,x,y,w,h,c='#5d6873')=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=y;i<y+h;i+=6){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,i,w,2);}};
 const SIDEP=M('#b3ab9c'),ROOFC=M('#77736b'),STONE=M('#ddd5c4'),STONE2=M('#cfc6b3');
 const car=(x,z,ry,col,suv)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,suv?1.0:0.8,4.3),M(col));b.position.y=suv?0.75:0.6;b.castShadow=true;g.add(b);
  const t=new THREE.Mesh(new THREE.BoxGeometry(1.62,suv?0.75:0.62,suv?2.9:2.3),M('#26323b'));t.position.set(0,suv?1.6:1.3,-0.2);g.add(t);const r=new THREE.Mesh(new THREE.BoxGeometry(1.64,0.08,suv?2.9:2.3),M(col));r.position.set(0,suv?1.99:1.62,-0.2);g.add(r);
  for(const[dx,dz]of[[-0.85,1.3],[0.85,1.3],[-0.85,-1.3],[0.85,-1.3]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.25,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.34,dz);g.add(w);}
  const hl=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.14,0.05),M('#f4f1e0'));hl.position.set(0,suv?0.95:0.75,2.16);g.add(hl);g.position.set(x,0.15,z);g.rotation.y=ry;scene.add(g);regCar(g,col);
  const sx=Math.abs(Math.sin(ry))>.5;addCol(x-(sx?2.15:.9),z-(sx?.9:2.15),x+(sx?2.15:.9),z+(sx?.9:2.15));};
 const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(x,0.5,z);c.castShadow=true;S.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.15,0.1,12),M('#f4f4f0'));b.position.set(x,0.6,z);S.add(b);boxR(x-0.25,x+0.25,z-0.25,z+0.25,0.15,0.05,M('#222'),{cast:false});};
 const flag=(x,z,text,bg,fg)=>{cyl(x,0.15,z,0.025,0.025,2.9,M('#ddd'),5);const m=signMat(text,bg,fg,true,0.4);vplane(x+0.03,1.95,z+0.3,0.5,1.8,m,Math.PI/2);vplane(x-0.03,1.95,z+0.3,0.5,1.8,m,-Math.PI/2);};
 const hedgeTop=(x1,z1,x2,z2,y)=>{for(let x=x1+0.35;x<x2;x+=0.7)for(let z=z1+0.35;z<z2;z+=0.7){const b=new THREE.Mesh(G_BLOB,pick(LEAFS));b.scale.set(0.45,0.32,0.45);b.position.set(x,y+0.2,z);S.add(b);}};
 const shopLit=(e,x,y,w,h)=>{e.fillStyle='#ffe6bf';e.fillRect(x,y,w,h);};

 // ---------- 左側 1：仁義街×碧華街 西南角（照片 282 仁義街）：四層樓，左半咖啡色條紋磚、右半淺灰磁磚，門口停車＋雞肉飯 ----------
 {const x1=-30,x2=-15.5,z1=-121,z2=-108.15,H=13.2,W=z2-z1;sidewalk(x2,z1,-9,z2,'conc');
  const F=FX(512,528,(g,e,Wp,Hp)=>{const s=Hp/H,split=Wp*0.46;
   g.fillStyle='#6e5446';g.fillRect(0,0,split,Hp);for(let y=0;y<Hp;y+=9){g.fillStyle=y%18?'#7d6150':'#5e463a';g.fillRect(0,y,split,3);}
   g.fillStyle='#d3d0c8';g.fillRect(split,0,Wp-split,Hp);g.strokeStyle='rgba(120,118,110,.35)';g.lineWidth=1;for(let y=0;y<Hp;y+=8){g.beginPath();g.moveTo(split,y);g.lineTo(Wp,y);g.stroke();}for(let x=split;x<Wp;x+=8){g.beginPath();g.moveTo(x,0);g.lineTo(x,Hp);g.stroke();}
   for(const px of[split,split+(Wp-split)/3,split+(Wp-split)*2/3,Wp-10]){g.fillStyle='#e9e7e1';g.fillRect(px,0,10,Hp-3.6*s);}
   g.fillStyle='#3b3330';g.fillRect(0,0,Wp,14);
   for(let f=0;f<3;f++){const y=14+f*3.2*s+26;
    for(const x of[20,split*0.55]){win(g,e,x,y,split*0.36,64,rnd()<0.45);g.strokeStyle='#cfcac0';g.lineWidth=4;g.strokeRect(x,y,split*0.36,64);if(rnd()<0.6){boxR;g.fillStyle='#bfb8aa';g.fillRect(x+split*0.36-28,y+66,26,16);}}
    for(let k=0;k<3;k++){const x=split+14+k*(Wp-split)/3;win(g,e,x,y,(Wp-split)/3-30,62,rnd()<0.45);if(rnd()<0.6)grille(g,x-2,y-4,(Wp-split)/3-26,70,'#d9d9d3');}}
   const gy=Hp-3.6*s;g.fillStyle='#2b2522';g.fillRect(0,gy,Wp,Hp-gy);shopLit(e,30,gy+60,Wp-60,Hp-gy-62);
   g.fillStyle='#4a3a30';g.fillRect(30,gy+60,Wp-60,Hp-gy-62);g.fillStyle='rgba(255,226,180,.35)';g.fillRect(40,gy+70,Wp-80,Hp-gy-80);
   for(const x of[0,split-8,Wp-16]){g.fillStyle='#8a7a6c';g.fillRect(x,gy,16,Hp-gy);}
   
   stains(g,Wp,Hp,10,.08);});
  const NF=FX(512,528,(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#d3d0c8';g.fillRect(0,0,Wp,Hp);for(let f=0;f<3;f++){const y=40+f*3.2*s;for(let k=0;k<4;k++){const x=20+k*124;win(g,e,x,y,90,62,rnd()<0.4);if(rnd()<0.5)grille(g,x-2,y-4,94,70);}}
   const gy=Hp-3.6*s;g.fillStyle='#2b2522';g.fillRect(0,gy,Wp,Hp-gy);shutter(g,40,gy+50,200,Hp-gy-50,'#6b737a');g.fillStyle='#4a3a30';g.fillRect(280,gy+50,200,Hp-gy-50);shopLit(e,280,gy+50,200,Hp-gy-50);stains(g,Wp,Hp,8,.08);});
  boxR(x1,x2,z1,z2,0,H,[F,SIDEP,ROOFC,MAT_CEIL,SIDEP,NF],{col:1,block:1,map:'#9b8f80'});
  boxR(x1+0.6,x2-0.8,z1+0.6,z2-0.6,H,2.4,TM(T_CORR,{color:'#9a9f9b'}),{});boxR(x1+0.3,x2-0.5,z1+0.3,z2-0.3,H+2.4,0.12,M('#6f7470'),{cast:false});
  addBox(x2+0.6,3.1,-117.5,1.2,0.08,6.2,M('#2f5a4e'),{rz:-0.22,cast:false});
  car(-12.3,-115.2,-Math.PI/2,'#b5a27f',true);car(-12.3,-112.6,-Math.PI/2,'#1b1d20',false);
  for(let i=0;i<4;i++)decorScooter(-12.6,-110.8+i*0.7,Math.PI/2);

  
  cone(-9.5,-116.6);for(const z of[-108.6,-109.3])cyl(-14.9,0.15,z,0.28,0.22,0.45,MAT_POT,8);
}

 // ---------- 左側 2：仁義街×富福街 西南角（照片 248 仁義街）：五層老公寓「弘伯漢堡」＋三層鐵皮加蓋「公益彩券」 ----------
 {const x1=-30,x2=-14.5;sidewalk(x2,-81.5,-9,-66.4,'conc');
  const oldFac=(sign,seedLit)=>FX(384,704,(g,e,Wp,Hp)=>{const H=16.4,s=Hp/H;g.fillStyle='#cdc4b0';g.fillRect(0,0,Wp,Hp);speckle(g,Wp,Hp,1500,['#8a8070','#e4dccb'],2,.05,.2);
   for(let f=1;f<5;f++){const y=Hp-3.6*s-f*3.2*s;g.fillStyle='#b5ab96';g.fillRect(0,y+3.2*s-10,Wp,10);
    const n=RI(2,3);for(let k=0;k<n;k++){const w=Wp/n-40,x=20+k*Wp/n;win(g,e,x,y+26,w,70,rnd()<seedLit);if(rnd()<0.7)grille(g,x-6,y+20,w+12,82,'#e2e0d8');}}
   const gy=Hp-3.6*s;shutter(g,10,gy+60,Wp-20,Hp-gy-60,'#3d4a57');g.fillStyle='#2a2f35';g.fillRect(Wp*0.55,gy+60,Wp*0.4,Hp-gy-60);shopLit(e,Wp*0.55,gy+60,Wp*0.4,Hp-gy-60);
   if(sign){g.fillStyle='#e8692c';g.fillRect(14,gy+6,Wp-28,50);g.fillStyle='#fff7ef';g.beginPath();g.ellipse(86,gy+31,64,20,0,0,7);g.fill();txt(g,'妘芳',70,gy+31,26,'#3a2a20');txt(g,'早午餐',124,gy+33,13,'#3a2a20');txt(g,'248',Wp-70,gy+29,30,'#fff','sans-serif');txt(g,sign,Wp-70,gy+49,9,'#ffe2cc');e.fillStyle='#fff';e.fillRect(14,gy+6,Wp-28,50);}
   stains(g,Wp,Hp,14,.12);});
  const A=oldFac('Love is getting rich',0.4),A2=oldFac('訂餐專線 歡迎光臨',0.35);
  boxR(x1,x2,-81.5,-72.6,0,16.4,[A,SIDEP,ROOFC,MAT_CEIL,SIDEP,A2],{col:1,block:1,map:'#a39782'});
  boxR(x1+1,x2-0.4,-81.2,-72.9,16.4,2.4,TM(T_CORR,{color:'#a5aaa6'}),{});boxR(x1+0.6,x2-0.2,-81.4,-72.7,18.8,0.12,M('#6f7470'),{cast:false});
  for(const[f,z]of[[1,-79.5],[2,-75.2],[3,-79.2],[2,-79.6],[3,-75.6]])boxR(x2,x2+0.5,z-1,z+1,3.6+(f-1)*3.2+0.6,1.7,MAT_CAGE,{cast:false});
  for(const[f,x]of[[1,-20],[3,-25],[2,-17]])boxR(x-1,x+1,-82,-81.5,3.6+(f-1)*3.2+0.6,1.7,MAT_CAGE,{cast:false});
  addBox(x2+0.55,3.0,-77,1.1,0.08,7.6,M('#7a3328'),{rz:-0.22,cast:false});
  const B=FX(256,256,(g,e,Wp,Hp)=>{g.fillStyle='#8f8a80';g.fillRect(0,0,Wp,Hp);speckle(g,Wp,Hp,900,['#5f5a52','#b0aa9e'],2,.1,.3);stains(g,Wp,Hp,14,.18);
   win(g,e,30,40,80,46,rnd()<0.4);win(g,e,150,40,70,46,rnd()<0.4);grille(g,26,34,88,58);
   const gy=Hp*0.48;g.fillStyle='#2b2724';g.fillRect(0,gy,Wp,Hp-gy);g.fillStyle='#4a3a30';g.fillRect(20,gy+44,Wp-40,Hp-gy-44);shopLit(e,20,gy+44,Wp-40,Hp-gy-44);
   g.fillStyle='#fff';g.fillRect(8,gy+4,Wp-16,36);g.fillStyle='#e0342c';g.beginPath();g.arc(30,gy+22,11,0,7);g.fill();txt(g,'公益彩券',Wp/2+14,gy+22,24,'#d6281e');e.fillStyle='#fff';e.fillRect(8,gy+4,Wp-16,36);
   g.fillStyle='#d6281e';g.fillRect(40,gy+48,60,22);txt(g,'刮刮樂',70,gy+59,14,'#ffe14a');});
  const TEAL=TM(T_CORR,{color:'#5f9a95'});
  boxR(x1,x2,-72.6,-66.4,0,6.8,[B,SIDEP,ROOFC,MAT_CEIL,SIDEP,SIDEP],{col:1,block:1,map:'#8f8a80'});boxR(x1,x2-0.3,-72.5,-66.5,6.8,3.0,TEAL,{});prismRoof(x1-0.2,x2,-72.7,-66.3,9.8,0.9,false,TEAL);
  for(let i=0;i<7;i++)decorScooter(-12.0,-71.6+i*0.8,Math.PI/2);for(let i=0;i<=8;i++)flat(-11.8,-72+i*0.8,3.2,0.05,PAINT('#f2f2ee'),0.158);
  for(let i=0;i<9;i++)decorScooter(-12.2,-80.8+i*0.8,Math.PI/2);for(let i=0;i<=10;i++)flat(-11.8,-81.2+i*0.8,3.2,0.05,PAINT('#f2f2ee'),0.158);
  flag(-14.25,-73.4,'刮刮樂','#d6281e','#ffe14a');flag(-14.25,-72.3,'彩券','#d6281e','#fff');
  cone(-9.5,-72.9);cone(-9.5,-73.8);
  // 轉角反光鏡＋黃黑柱
  {cyl(-9.4,0.15,-82.2,0.05,0.05,3.2,M('#8d9296'),6);const rim=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.06,8,20),M('#e8642a'));rim.position.set(-9.4,3.0,-82.2);rim.rotation.y=Math.PI/4;S.add(rim);
   const mr=new THREE.Mesh(new THREE.CircleGeometry(0.4,20),new THREE.MeshLambertMaterial({color:'#c8d4dc',emissive:'#20262a'}));mr.position.copy(rim.position);mr.rotation.y=Math.PI/4;S.add(mr);
   const yb=tex(32,128,(g,W,H)=>{for(let y=-W;y<H;y+=16){g.fillStyle=(Math.floor(y/16)%2)?'#111':'#f2c12e';g.beginPath();g.moveTo(0,y);g.lineTo(W,y+W/2);g.lineTo(W,y+W/2+16);g.lineTo(0,y+16);g.fill();}},false);
   cyl(-10.0,0.15,-81.3,0.09,0.09,1.6,new THREE.MeshLambertMaterial({map:yb}),10);addCol(-10.1,-81.4,-9.9,-81.2);}}



 // ---------- 右側 C：仁義街×碧華街 東南角 羅馬柱大樓（照片 282 仁義街，一樓「快樂瑪莉 小學美語」） ----------
 sidewalk(15,-121,17,-72,'paver');
 {const x1=17,x2=40,z1=-121,z2=-99;
  const pod=(signTxt)=>FX(1024,400,(g,e,Wp,Hp)=>{const s=Hp/8.6;g.fillStyle='#ddd6c8';g.fillRect(0,0,Wp,Hp);for(let y=0;y<Hp;y+=22){g.fillStyle='rgba(120,110,95,.18)';g.fillRect(0,y,Wp,2);}
   const n=5,bw=Wp/n;for(let i=0;i<n;i++){const x=i*bw+18,w=bw-36;
    const gy=Hp-3.4*s;g.fillStyle='#2c343a';g.fillRect(x,gy,w,Hp-gy);g.fillStyle='rgba(255,236,200,.25)';g.fillRect(x+6,gy+6,w-12,Hp-gy-6);shopLit(e,x+4,gy+4,w-8,Hp-gy-4);
    g.fillStyle='#e9e3d6';g.fillRect(x+w/2-3,gy,6,Hp-gy);
    const ay=24,ah=3.0*s;g.fillStyle='#38444b';g.beginPath();g.moveTo(x+14,ay+ah);g.lineTo(x+14,ay+w*0.35);g.arc(x+w/2,ay+w*0.35,w/2-14,Math.PI,0);g.lineTo(x+w-14,ay+ah);g.fill();
    if(rnd()<0.6){e.fillStyle='#ffe2b0';e.fillRect(x+16,ay+w*0.3,w-32,ah-w*0.3);}
    g.strokeStyle='#c9c0ae';g.lineWidth=6;g.beginPath();g.arc(x+w/2,ay+w*0.35,w/2-14,Math.PI,0);g.stroke();g.fillStyle='#cfc4ae';g.fillRect(x+w/2-10,ay-4,20,26);}
   g.fillStyle='#cbc2b0';g.fillRect(0,Hp-3.4*s-26,Wp,14);
   if(signTxt){const sy=Hp-3.4*s-56,sx=bw*0.15,sw=bw*2.7;g.fillStyle='#f3d36b';g.fillRect(sx,sy,sw,44);g.fillStyle='#1f5fa8';g.beginPath();g.arc(sx+30,sy+22,18,0,7);g.fill();txt(g,'☺',sx+30,sy+23,24,'#fff','sans-serif');
    txt(g,signTxt,sx+sw/2+20,sy+23,32,'#1f4f9a');e.fillStyle='#fff';e.fillRect(sx,sy,sw,44);}
   stains(g,Wp,Hp,10,.05);});
  const PF=pod('快樂瑪莉  小學美語'),PN=pod('晨光眼鏡・快樂瑪莉美語');
  boxR(x1,x2,z1,z2,0,8.6,[SIDEP,PF,STONE2,MAT_CEIL,SIDEP,PN],{col:1,block:1,map:'#d8d0c0'});
  const FL=tex(64,64,(g,W,H)=>{for(let x=0;x<W;x+=8){g.fillStyle='#e6e0d3';g.fillRect(x,0,5,H);g.fillStyle='#bdb4a2';g.fillRect(x+5,0,3,H);}},true);FL.repeat.set(3,1);const FLM=TM(FL);
  const column=(x,z)=>{boxR(x-0.55,x+0.55,z-0.55,z+0.55,0.15,0.7,STONE2,{});cyl(x,0.85,z,0.4,0.44,6.3,FLM,16);boxR(x-0.6,x+0.6,z-0.6,z+0.6,7.15,0.35,STONE,{});boxR(x-0.5,x+0.5,z-0.5,z+0.5,6.95,0.2,STONE2,{cast:false});addCol(x-0.5,z-0.5,x+0.5,z+0.5);};
  for(const z of[-120.5,-116.1,-111.7,-107.3,-102.9,-99.5])column(16.5,z);for(const x of[21,25.6,30.2,34.8,39.4])column(x,-121.55);
  boxR(15.8,17,-121.3,-98.8,7.5,0.9,STONE,{});boxR(16,x2,-122.3,-121,7.5,0.9,STONE,{});boxR(15.5,x2+0.3,-122.6,-98.6,8.4,0.3,STONE2,{cast:false});
  const T=FX(256,112,(g,e,Wp,Hp)=>{g.fillStyle='#e3dccd';g.fillRect(0,0,Wp,Hp);g.fillStyle='#d2c9b6';g.fillRect(0,Hp-10,Wp,10);
   for(const x of[14,134]){g.fillStyle='#5a5550';g.fillRect(x,10,108,Hp-22);win(g,e,x+14,14,80,Hp-34,rnd()<0.45);g.fillStyle='#e9e3d6';g.fillRect(x-8,0,8,Hp);
    g.strokeStyle='#1d1d1d';g.lineWidth=2;g.beginPath();g.moveTo(x,Hp-46);g.lineTo(x+108,Hp-46);g.stroke();for(let i=x+3;i<x+108;i+=6){g.beginPath();g.moveTo(i,Hp-46);g.lineTo(i,Hp-12);g.stroke();}
    g.beginPath();for(let i=x+10;i<x+108;i+=18){g.moveTo(i+8,Hp-30);g.arc(i,Hp-30,8,0,7);}g.stroke();}},0.42,true);
  const TH=15*3.2;boxR(17.6,39.4,-120.4,-99.6,8.7,TH,[T,T,STONE2,MAT_CEIL,T,T],{tu:7.3,tv:3.2,block:1});
  for(const y of[8.7+5*3.2,8.7+10*3.2])boxR(17.3,39.7,-120.7,-99.3,y,0.3,STONE,{cast:false});
  const top=8.7+TH;boxR(17.2,39.8,-120.8,-99.2,top,0.6,STONE,{});boxR(19,38,-119,-101,top+0.6,3.2,STONE2,{});
  for(const[cx,cz]of[[21,-117],[36,-117],[21,-103],[36,-103]]){boxR(cx-1.4,cx+1.4,cz-1.4,cz+1.4,top+3.8,2.6,STONE,{});const r=new THREE.Mesh(new THREE.ConeGeometry(2.1,1.8,4),M('#5d6266'));r.rotation.y=Math.PI/4;r.position.set(cx,top+7.3,cz);S.add(r);}
  for(const[sx,sz,ry,sw]of[[16.96,-109.5,-Math.PI/2,0]]){}
  addLight(15.6,3.9,-111,'#fff1cc',5,'sign');addLight(28,3.9,-122.6,'#fff1cc',5,'sign');
  // 修剪過的行道樹（只剩枝幹和一點葉子）
  const pruned=(x,z)=>{limb(x,0.55,z,x+0.1,4.6,z,0.17,0.13,TRUNK2);for(let i=0;i<4;i++){const a=i*1.57+R(-0.4,0.4),y=R(3.0,4.4),L=R(0.9,1.5);const ex=x+Math.cos(a)*L,ez=z+Math.sin(a)*L,ey=y+R(1.0,1.7);limb(x,y,z,ex,ey,ez,0.08,0.045,TRUNK2);
    if(rnd()<0.75)blob(ex,ey+0.15,ez,R(0.3,0.5),0.8,LEAFS[3]);for(let k=0;k<2;k++)limb(ex,ey,ez,ex+R(-0.5,0.5),ey+R(0.4,0.9),ez+R(-0.5,0.5),0.035,0.02,TRUNK2);}
   addCol(x-0.25,z-0.25,x+0.25,z+0.25);};
  for(const z of[-118,-109.5,-101])pruned(6.6,z);
  for(const z of[-114,-105.5])for(let k=0;k<3;k++)blob(6.0+k*0.6,0.8,z+R(-1,1),0.45,0.7,pick(LEAFS));
  for(let i=0;i<3;i++)decorScooter(15.7,-113.5+i*0.85,-Math.PI/2);}

 // ---------- 右側 D：灰框白陽台大樓（一樓 7-TEN、理髮店、中醫） ----------
 {const x1=17,x2=38,z1=-96,z2=-76;
  const GF=FX(1024,240,(g,e,Wp,Hp)=>{g.fillStyle='#4a4d50';g.fillRect(0,0,Wp,Hp);const shops=[['葉隆中醫','#7a2a1e','#f6e7c1'],['好宇剪髮','#f2ead6','#7a3b22'],['琴弟理髮','#c0392b','#fff'],null];const bw=Wp/4;
   shops.forEach((sh,i)=>{const x=i*bw+14,w=bw-28;g.fillStyle='#22282c';g.fillRect(x,70,w,Hp-70);g.fillStyle='rgba(255,236,205,.3)';g.fillRect(x+8,80,w-16,Hp-84);shopLit(e,x+6,76,w-12,Hp-76);
    if(sh){g.fillStyle=sh[1];g.fillRect(x,14,w,46);txt(g,sh[0],x+w/2,38,32,sh[2]);e.fillStyle='#fff';e.fillRect(x,14,w,46);}
    else{g.fillStyle='#fff';g.fillRect(x,10,w,54);g.fillStyle='#f58220';g.fillRect(x,46,w,6);g.fillStyle='#008061';g.fillRect(x,52,w,6);g.fillStyle='#e5202e';g.fillRect(x,58,w,6);
     txt(g,'7',x+40,30,40,'#008061','sans-serif');txt(g,'-TEN',x+96,30,30,'#e5202e','sans-serif');txt(g,'七拾便利',x+w-70,30,22,'#008061');e.fillStyle='#fff';e.fillRect(x,10,w,54);
     e.fillStyle='#f4fbff';e.fillRect(x+6,76,w-12,Hp-76);}});});
  boxR(x1,x2,z1,z2,0,4.8,[SIDEP,GF,M('#5a5d60'),MAT_CEIL,SIDEP,GF],{col:1,block:1,map:'#c9c9c4'});
  const T=FX(192,102,(g,e,Wp,Hp)=>{g.fillStyle='#e8e2d6';g.fillRect(0,0,Wp,Hp);g.fillStyle='#55585b';g.fillRect(0,0,14,Hp);g.fillRect(Wp-14,0,14,Hp);
   g.fillStyle='#3a3f44';g.fillRect(30,14,Wp-60,Hp-34);win(g,e,40,18,Wp-80,Hp-46,rnd()<0.45);g.fillStyle='#f2eee6';g.fillRect(14,Hp-20,Wp-28,12);
   g.strokeStyle='#2a2d30';g.lineWidth=2;g.beginPath();g.moveTo(14,Hp-44);g.lineTo(Wp-14,Hp-44);g.stroke();for(let x=18;x<Wp-14;x+=8){g.beginPath();g.moveTo(x,Hp-44);g.lineTo(x,Hp-20);g.stroke();}},0.42,true);
  const TH=12*3.2;boxR(17.5,37.5,-95.5,-76.5,4.8,TH,[T,T,M('#5a5d60'),MAT_CEIL,T,T],{tu:6,tv:3.2,block:1});
  const DG=M('#55585b');for(const[a,b]of[[17.2,-95.8],[17.2,-77.6],[36.4,-95.8],[36.4,-77.6]])boxR(a,a+1.4,b,b+1.4,4.8,TH+1.2,DG,{});
  for(let y=4.8+3.2;y<4.8+TH;y+=3.2)boxR(16.9,17.5,-94.4,-77.6,y-0.1,0.18,M('#f0ece4'),{cast:false});
  const top=4.8+TH;for(let z=-95;z<-76;z+=1.6)boxR(17.5,37.5,z,z+0.25,top+1.2,0.3,DG,{cast:false});for(let x=19;x<37;x+=3)boxR(x,x+0.3,-95.5,-76.5,top,1.6,M('#9a4a32'),{cast:false});
  addLight(15.8,3.6,-80,'#f2fbff',6,'shop');addLight(15.8,3.6,-88,'#fff1cc',5,'sign');}

 // ---------- 右側 E：粉色「莫內特」大樓（照片 248 仁義街）：車道柵欄、斜格紋廣場、花台 ----------
 {const D=tex(256,256,(g,W,H)=>{g.fillStyle='#b9b6ae';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=32){g.fillStyle=pick(['#bfbcb4','#b4b1a9','#c5c2ba']);g.fillRect(x+1,y+1,30,30);}
   g.strokeStyle='#5d5a55';g.lineWidth=5;for(let i=-W;i<W*2;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i+H,H);g.stroke();g.beginPath();g.moveTo(i,H);g.lineTo(i+H,0);g.stroke();}speckle(g,W,H,900,['#8e8c86','#d6d3cc'],1,.2,.5);});
  D.repeat.set(15.2/8,28/8);sidewalk(15,-72,23,-38,'conc');flat(15.4,-52,15.2,28,PAINT('#fff',{map:D}),0.158);
  flat(14,-69,18,6,PAINT('#a9a6a0'),0.158);
  const PF=FX(1024,240,(g,e,Wp,Hp)=>{const s=Hp/7.4;g.fillStyle='#d8d0c0';g.fillRect(0,0,Wp,Hp);for(let y=0;y<Hp;y+=20){g.fillStyle='rgba(110,100,85,.16)';g.fillRect(0,y,Wp,2);}
   const gx=Wp*0.4/32,gw=Wp*5.6/32;g.fillStyle='#16191c';g.fillRect(gx,Hp-3.6*s,gw,3.6*s);g.fillStyle='#1d1d1d';g.fillRect(gx-6,Hp-3.6*s-34,gw+12,30);
   txt(g,'莫內特大樓',gx+70,Hp-3.6*s-19,16,'#e8b62e');txt(g,'出口',gx+gw*0.45,Hp-3.6*s-19,17,'#e8392e');g.fillStyle='#d6281e';g.beginPath();g.arc(gx+gw*0.6,Hp-3.6*s-19,11,0,7);g.fill();txt(g,'限高1.9M',gx+gw*0.75,Hp-3.6*s-19,16,'#fff');txt(g,'入口',gx+gw*0.93,Hp-3.6*s-19,17,'#e8392e');
   e.fillStyle='#fff';e.fillRect(gx-6,Hp-3.6*s-34,gw+12,30);
   const ax=Wp*0.62,aw=Wp*0.1;g.fillStyle='#e9e3d6';g.fillRect(ax-24,Hp-5.6*s,aw+48,5.6*s);g.fillStyle='#2c343a';g.beginPath();g.moveTo(ax,Hp);g.lineTo(ax,Hp-3.4*s);g.arc(ax+aw/2,Hp-3.4*s,aw/2,Math.PI,0);g.lineTo(ax+aw,Hp);g.fill();shopLit(e,ax+4,Hp-3.6*s,aw-8,3.6*s);
   g.strokeStyle='#c2b69c';g.lineWidth=6;g.beginPath();g.arc(ax+aw/2,Hp-3.4*s,aw/2+8,Math.PI,0);g.stroke();
   for(let x=Wp*0.25;x<Wp*0.55;x+=120){g.fillStyle='#2c343a';g.fillRect(x,Hp-3.4*s,96,3.4*s);shopLit(e,x+4,Hp-3.3*s,88,3.3*s);g.fillStyle='#2a4f8a';g.fillRect(x-4,Hp-3.4*s-14,104,16);}
   for(let x=30;x<Wp-30;x+=96){g.fillStyle='#38444b';g.fillRect(x,22,60,2.2*s);if(rnd()<0.5){e.fillStyle='#ffe2b0';e.fillRect(x+3,25,54,2.2*s-6);}}
   g.fillStyle='#c7bda8';g.fillRect(0,Hp-3.8*s-6,Wp,10);stains(g,Wp,Hp,8,.05);});
  boxR(23,44,-71,-39,0,7.4,[SIDEP,PF,STONE2,MAT_CEIL,PF,PF],{col:1,block:1,map:'#c9a58f'});boxR(22.6,44.4,-71.4,-38.6,7.4,0.4,STONE,{});
  const T=FX(256,102,(g,e,Wp,Hp)=>{g.fillStyle='#c49c88';g.fillRect(0,0,Wp,Hp);for(let y=0;y<Hp;y+=6){g.fillStyle='rgba(90,60,50,.12)';g.fillRect(0,y,Wp,1);}
   for(const x of[10,136]){g.fillStyle='#4d3e38';g.fillRect(x,8,110,Hp-16);win(g,e,x+10,12,90,Hp-32,rnd()<0.45);g.strokeStyle='#f2efe8';g.lineWidth=4;g.strokeRect(x+10,12,90,Hp-32);g.beginPath();g.moveTo(x+55,12);g.lineTo(x+55,Hp-20);g.stroke();
    g.fillStyle='#e6dfd2';g.fillRect(x-4,Hp-10,118,8);g.strokeStyle='#1a1a1a';g.lineWidth=2;g.beginPath();g.moveTo(x,Hp-36);g.lineTo(x+110,Hp-36);g.stroke();for(let i=x+3;i<x+110;i+=6){g.beginPath();g.moveTo(i,Hp-36);g.lineTo(i,Hp-10);g.stroke();}
    if(rnd()<0.5){g.fillStyle=pick(['#5f8f4a','#e8e2d0','#4a77b4','#c95c5c']);g.fillRect(x+R(10,80),Hp-34,R(8,20),18);}}
   g.fillStyle='#d4b4a2';g.fillRect(0,0,8,Hp);g.fillRect(Wp-8,0,8,Hp);},0.42,true);
  const TH=16*3.2;boxR(24,43,-70,-40,7.8,TH,[T,T,M('#a88672'),MAT_CEIL,T,T],{tu:8,tv:3.2,block:1});
  for(const z of[-62,-48])boxR(23.4,24,z,z+1.6,7.8,TH,M('#d8c8b8'),{});
  const top=7.8+TH;boxR(23.6,43.4,-70.4,-39.6,top,0.6,STONE,{});boxR(25,42,-69,-41,top+0.6,1.2,M('#c49c88'),{});
  for(const cz of[-67,-55,-43]){boxR(24.6,28.6,cz-2,cz+2,top+1.8,3.6,M('#d8c8b8'),{});const r=new THREE.Mesh(new THREE.ConeGeometry(3.0,2.2,4),M('#4f5458'));r.rotation.y=Math.PI/4;r.position.set(26.6,top+6.5,cz);S.add(r);}
  // 柵欄（紅白）＋票口機
  const STR=tex(128,16,(g,W,H)=>{for(let x=0;x<W;x+=32){g.fillStyle='#e8e6e0';g.fillRect(x,0,16,H);g.fillStyle='#d6281e';g.fillRect(x+16,0,16,H);}},false);const STRM=new THREE.MeshLambertMaterial({map:STR});
  for(const[pz,dir]of[[-71.5,1],[-66.5,-1]]){boxR(18.3,18.7,pz-0.2,pz+0.2,0.15,1.05,M('#e2e0d8'),{col:1});addBox(18.5,1.0,pz+dir*1.35,0.08,0.08,2.5,STRM,{cast:false});}
  boxR(18.1,18.6,-69.4,-68.6,0.15,1.3,M('#e0a43a'),{col:1});
  // 莫內特 石牌
  {const t=tex(256,128,(g,W,H)=>{g.fillStyle='#1d1d1d';g.fillRect(0,0,W,H);g.strokeStyle='#c9a24a';g.lineWidth=4;g.strokeRect(6,6,W-12,H-12);txt(g,'莫內特',W/2,52,52,'#e0c070');txt(g,'仁義街 407~417 號',W/2,100,20,'#e0c070');},false);
   boxR(16.4,18.6,-65.2,-64.6,0.15,1.0,STONE2,{col:1});vplane(17.5,1.0,-64.58,1.6,0.8,new THREE.MeshLambertMaterial({map:t}),0);}
  // 花台（石材＋綠籬＋小樹）、紅陶長花槽
  for(const z of[-61,-52,-43]){boxR(17.6,20.6,z-1.4,z+1.4,0.15,0.55,STONE2,{col:1});hedgeTop(17.6,z-1.4,20.6,z+1.4,0.7);tallTree(19.1,z,6.5,'slender');}
  for(const z of[-57,-47.5,-40.5]){boxR(9.4,12.4,z-0.45,z+0.45,0.15,0.5,M('#9a4a32'),{col:1});hedgeTop(9.4,z-0.45,12.4,z+0.45,0.65);}
  cone(12.5,-66.8);}

 // ---------- 路燈上的直式布旗（右側人行道） ----------
 for(const[z,a,b]of[[-112,['琴弟理髮','#c0392b','#fff'],['好宇剪髮','#f2ead6','#7a3b22']],[-82,['晉安藥局','#1f5fa8','#fff'],['葉隆中醫','#7a2a1e','#f6e7c1']],[-52,['莫內特社區','#2e7d4f','#fff'],['仁義街商圈','#e67e22','#fff']]]){
  for(const[k,s]of[[-1,a],[1,b]]){const m=signMat(s[0],s[1],s[2],true,0.6);boxR(5.25,5.35,z+k*0.15-0.02+(k>0?0:-0.9),z+k*0.15+0.02+(k>0?0.9:0),6.1,0.05,M('#5d6266'),{cast:false});
   vplane(5.33,4.7,z+k*0.62,0.8,2.6,m,Math.PI/2);vplane(5.27,4.7,z+k*0.62,0.8,2.6,m,-Math.PI/2);}}

 // ---------- 路面：30 速限、直行箭頭 ----------
 {const T30=tex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#e8b62e';g.font='900 90px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('30',W/2,H/2);},false);
  const ar=tex(64,256,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#f2f2ee';g.fillRect(W/2-6,60,12,H-60);g.beginPath();g.moveTo(W/2,4);g.lineTo(W-8,70);g.lineTo(8,70);g.fill();},false);
  flat(2.5,-100,1.6,2.4,new THREE.MeshLambertMaterial({map:T30,transparent:true,depthWrite:false}),0.031);flat(2.5,-62,1.6,2.4,new THREE.MeshLambertMaterial({map:T30,transparent:true,depthWrite:false}),0.031);
  flat(2.5,-92,0.8,3.6,new THREE.MeshLambertMaterial({map:ar,transparent:true,depthWrite:false}),0.031);flat(-2.5,-100,0.8,3.6,new THREE.MeshLambertMaterial({map:ar,transparent:true,depthWrite:false}),0.031,Math.PI);}

 // ---------- 進安公園靠仁義街：石材矮牆座椅、樹下泥土 ----------
 {const GRN=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#a3a19b';g.fillRect(0,0,W,H);speckle(g,W,H,900,['#6e6c68','#c9c7c1','#55534f'],1.5,.3,.7);}));
  const DIRT=PAINT('#7a6a52',{polygonOffsetFactor:-4,polygonOffsetUnits:-8});flat(18.6,-142,4.6,10,DIRT,0.17);
  for(const[a,b]of[[-137.4,-141.2],[-142.8,-147.2]])boxR(16.1,16.6,a>b?b:a,a>b?a:b,0.15,0.45,GRN,{col:1});boxR(16.6,21,-147.6,-147.1,0.15,0.45,GRN,{col:1});
  tallTree(18.4,-139.2,10,'broad');tallTree(19.2,-145,11,'broad');}
}

// ===== 進安公園（照片 1:1）：花崗石鋪面、魚造型遊具、蘑菇屋頂遊戲塔、彈簧鴨/馬、健身區、大樹圓木花台、花架與綠涼亭、七夕走鵲橋、樹葉蝴蝶廁所、圓球路燈 =====
{const X1=15,X2=60,Z1=-173,Z2=-135;
 const gp=tex(256,256,(g,W,H)=>{g.fillStyle='#b8b6b0';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=32)for(let x=0;x<W;x+=64){g.fillStyle=pick(['#bfbdb7','#b3b1ab','#c4c2bc','#adaba5']);g.fillRect(x+(y/32%2)*32+1,y+1,62,30);}speckle(g,W,H,1500,['#8e8c86','#d2d0ca'],1,.2,.5);});gp.repeat.set((X2-X1)/6,(Z2-Z1)/6);
 flat((X1+X2)/2,(Z1+Z2)/2,X2-X1,Z2-Z1,PAINT('#fff',{map:gp}),0.162);
 const GR=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#9a9892';g.fillRect(0,0,W,H);speckle(g,W,H,900,['#6e6c68','#c9c7c1','#55534f'],1.5,.3,.7);}));
 const HG=[M('#3f7a30'),M('#4c8a3a'),M('#5b9a3f')];
 const HLEAF=TM(tex(128,128,(g,W,H)=>{g.fillStyle='#2f5a2a';g.fillRect(0,0,W,H);speckle(g,W,H,2600,['#4f8a3a','#3d7030','#244a20','#6a9e48','#1c3a18'],2.6,.5,1);},true));
 const hedgeWall=(x1,z1,x2,z2)=>{const a=Math.min(x1,x2),b=Math.max(x1,x2),c=Math.min(z1,z2),d=Math.max(z1,z2);boxR(a,b,c,d,0.15,0.5,GR,{col:1});boxR(a+(b-a>1?0:-0.1),b+(b-a>1?0:0.1),c+(d-c>1?0:-0.1),d+(d-c>1?0:0.1),0.65,0.55,HLEAF,{tu:1.2,tv:1.2});const L=Math.hypot(x2-x1,z2-z1);for(let t=0.3;t<L;t+=R(0.5,0.9)){const u=t/L,bl=new THREE.Mesh(G_BLOB,pick(HG));const k=R(0.22,0.4);bl.scale.set(k*1.2,k*0.7,k);bl.position.set(x1+(x2-x1)*u+R(-.15,.15),1.2+R(-.05,.08),z1+(z2-z1)*u+R(-.15,.15));S.add(bl);}};
 // 外圍花台（留入口）
 hedgeWall(16,-135.6,24,-135.6);hedgeWall(30,-135.6,44,-135.6);hedgeWall(50,-135.6,59.4,-135.6);hedgeWall(59.4,-136,59.4,-152);hedgeWall(59.4,-158,59.4,-172.4);
 hedgeWall(16,-172.4,26,-172.4);hedgeWall(32,-172.4,48,-172.4);hedgeWall(15.6,-160,15.6,-172);
 // 草地＋七夕走鵲橋
 {const gt=T_GRASS.clone();gt.needsUpdate=true;gt.repeat.set(3,2);flat(31,-165,12,10,PAINT('#fff',{map:gt,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),0.172);
  const arch=(cx,cz,len,ry,txt)=>{const sh=new THREE.Shape();sh.moveTo(-len/2,0);sh.quadraticCurveTo(0,1.6,len/2,0);sh.lineTo(len/2-0.5,0);sh.quadraticCurveTo(0,1.1,-len/2+0.5,0);sh.closePath();
   const m=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:1.4,bevelEnabled:false,curveSegments:20}),GR);m.position.set(cx,0.15,cz);m.rotation.y=ry;m.translateZ(-0.7);m.castShadow=true;S.add(m);
   if(txt)txt.split('').forEach((c,i)=>{const t=tex(64,64,(g,W,H)=>{g.fillStyle='#1a1a1a';g.fillRect(0,0,W,H);g.fillStyle='#e8b62e';g.font=`900 46px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText(c,W/2,H/2+3);},false);
    const x=-len/2+0.9+(len-1.8)*(i+0.5)/txt.length,u=(x+len/2)/len,y=0.15+3.2*u*(1-u)-0.28;const p=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.34),new THREE.MeshLambertMaterial({map:t}));const g=new THREE.Group();g.position.set(cx,0,cz);g.rotation.y=ry;p.position.set(x,y,0.72);g.add(p);S.add(g);});
   addCol(cx-len/2*Math.abs(Math.cos(ry))-0.7,cz-len/2*Math.abs(Math.sin(ry))-0.7,cx+len/2*Math.abs(Math.cos(ry))+0.7,cz+len/2*Math.abs(Math.sin(ry))+0.7);};
  arch(29,-166,5.2,0.15,'七夕走鵲橋');arch(35,-167.5,4.4,-0.25,'');}
 // 大樹圓木花台＋石材圓座椅
 {const cx=24.5,cz=-150;const ring=(r1,r2,h,y,mat)=>{const s=new THREE.Shape();s.absarc(0,0,r2,0,Math.PI*2,false);const p=new THREE.Path();p.absarc(0,0,r1,0,Math.PI*2,true);s.holes.push(p);const m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:32}),mat);m.rotation.x=-Math.PI/2;m.position.set(cx,y,cz);m.castShadow=true;S.add(m);};
  ring(0,3.4,0.45,0.15,GR);const wd=tex(256,64,(g,W,H)=>{g.fillStyle='#4a3a26';g.fillRect(0,0,W,H);for(let x=0;x<W;x+=10){g.fillStyle=pick(['#5a4630','#3e3020','#6a5236']);g.fillRect(x,0,8,H);}},true);wd.repeat.set(4,1);
  ring(2.1,2.4,1.1,0.6,new THREE.MeshLambertMaterial({map:wd}));for(let i=0;i<18;i++){const a=i/18*6.28,b=new THREE.Mesh(G_BLOB,pick(HG));b.scale.set(0.6,0.45,0.6);b.position.set(cx+Math.cos(a)*1.6,1.85,cz+Math.sin(a)*1.6);S.add(b);}
  tallTree(cx,cz,13,'broad');for(const a of[0.5,2.6,4.4])limb(cx+Math.cos(a)*2.6,0.6,cz+Math.sin(a)*2.6,cx+Math.cos(a)*0.6,4.2,cz+Math.sin(a)*0.6,0.05,0.05,M('#7a6a4a'));
  walkRects.unshift([cx-3.4,cz-3.4,cx+3.4,cz+3.4,0.6]);addCol(cx-2.4,cz-2.4,cx+2.4,cz+2.4);}
 // 花架（木頭、爬藤）＋綠色涼亭
 {const W=M('#6a3a22');for(const x of[19,23,27])for(const z of[-161,-158])boxR(x-0.12,x+0.12,z-0.12,z+0.12,0.15,2.7,W,{col:1});
  for(const z of[-161,-158])boxR(18.6,27.4,z-0.1,z+0.1,2.7,0.18,W,{});for(let x=18.8;x<27.4;x+=0.5)boxR(x-0.04,x+0.04,-161.4,-157.6,2.88,0.08,W,{cast:false});
  for(let i=0;i<26;i++){const b=new THREE.Mesh(G_BLOB,pick([HG[0],HG[2],M('#7aa84a')]));b.scale.set(R(0.6,1),0.3,R(0.6,1));b.position.set(R(18.8,27.2),3.0,R(-161.4,-157.6));S.add(b);}
  boxR(19.5,26.5,-160.1,-159.1,0.45,0.08,TM(T_WOOD),{col:1});
  const px=21.5,pz=-168,G=M('#2f6a5a');for(let i=0;i<6;i++){const a=i/6*6.28;boxR(px+Math.cos(a)*2-0.1,px+Math.cos(a)*2+0.1,pz+Math.sin(a)*2-0.1,pz+Math.sin(a)*2+0.1,0.15,2.5,M('#6a3a22'),{col:1});}
  const rf=new THREE.Mesh(new THREE.ConeGeometry(2.8,1.1,6),G);rf.position.set(px,3.2,pz);rf.castShadow=true;S.add(rf);const rf2=new THREE.Mesh(new THREE.ConeGeometry(0.9,0.6,6),G);rf2.position.set(px,3.9,pz);S.add(rf2);
  for(let i=0;i<6;i++){const a=i/6*6.28+0.52;const b=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.08,0.35),TM(T_WOOD));b.position.set(px+Math.cos(a)*1.6,0.55,pz+Math.sin(a)*1.6);b.rotation.y=-a+Math.PI/2;S.add(b);}}
 // 兒童遊戲區 A（東北）：紅綠相間的橡膠地墊、蘑菇屋頂遊戲塔＋紅色溜滑梯、彈簧鴨與彈簧馬、黃色躺椅
 {const t=tex(256,256,(g,W,H)=>{for(let y=0;y<8;y++)for(let x=0;x<8;x++){g.fillStyle=(x+y)%2?pick(['#7a4458','#844a5e']):pick(['#3f7a78','#467f7c']);g.fillRect(x*32,y*32,32,32);g.strokeStyle='rgba(0,0,0,.15)';g.strokeRect(x*32,y*32,32,32);}speckle(g,W,H,4000,['#000','#fff','#2a2a2a'],1.3,.08,.22);},true);t.repeat.set(4,3);
  flat(49,-143,17,13,PAINT('#fff',{map:t}),0.17);boxR(40.4,57.6,-149.7,-149.4,0.15,0.4,GR,{col:1});
  const tx=53,tz=-140.5,BL=M('#1f4fb8'),YE=M('#f2c12e');for(const dx of[-1,1])for(const dz of[-1,1])cyl(tx+dx,0.15,tz+dz,0.08,0.08,3.4,BL,8);
  boxR(tx-1.1,tx+1.1,tz-1.1,tz+1.1,1.4,0.12,YE,{});const mush=(x,z,r,c,y)=>{const d=new THREE.Mesh(new THREE.SphereGeometry(r,16,8,0,6.28,0,Math.PI/2),M(c));d.scale.y=0.45;d.position.set(x,y,z);d.castShadow=true;S.add(d);};
  mush(tx+0.3,tz,1.7,'#c62a7a',3.5);mush(tx-1.6,tz+0.5,1.2,'#f2c12e',3.1);for(const dx of[-2.4,-0.9])for(const dz of[-0.3,1.1])cyl(tx+dx,0.15,tz+dz,0.07,0.07,3.0,BL,8);
  const pan=tex(128,128,(g,W,H)=>{g.fillStyle='#d62828';g.fillRect(0,0,W,H);g.fillStyle='#f2c12e';g.beginPath();g.arc(64,64,34,0,7);g.fill();g.fillStyle='#d62828';g.beginPath();g.arc(64,64,22,0,7);g.fill();},false);vplane(tx,2.1,tz-1.12,1.8,1.3,new THREE.MeshLambertMaterial({map:pan}),Math.PI);
  slideChannel([[tx,1.55,tz+1.1],[tx+0.2,1.1,tz+2.2],[tx+0.4,0.5,tz+3.4],[tx+0.5,0.32,tz+4.2]],0.75,'#d62828','#b71c1c');
  for(let i=0;i<6;i++){const y=0.15+0.22*(i+1);boxR(tx-1.1-0.4*(i+1),tx-0.7-0.4*(i+1),tz-0.6,tz+0.6,y-0.05,0.05,M('#333'),{cast:false});}for(const s of[-0.65,0.65])limb(tx-3.5,0.15,tz+s,tx-1.1,1.6,tz+s,0.04,0.04,YE);
  addCol(tx-3.6,tz-1.2,tx+1.2,tz+1.2);
  const duck=(x,z,c)=>{const g=new THREE.Group();const sp=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.4,10),M('#222'));sp.position.y=0.35;g.add(sp);const b=new THREE.Mesh(new THREE.SphereGeometry(0.42,14,10),M(c));b.scale.set(1.3,0.75,0.75);b.position.y=0.8;g.add(b);
   const h=new THREE.Mesh(new THREE.SphereGeometry(0.24,12,10),M(c));h.position.set(0.42,1.18,0);g.add(h);const bk=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.24,8),M('#f2c12e'));bk.rotation.z=-Math.PI/2;bk.position.set(0.72,1.15,0);g.add(bk);g.position.set(x,0.15,z);S.add(g);addCol(x-0.5,z-0.4,x+0.5,z+0.4);};
  duck(45,-142,'#1f5fd1');duck(45.5,-146,'#d62a5a');
  const lc=new THREE.Mesh(new THREE.BoxGeometry(2,0.12,0.9),M('#f2c12e'));lc.position.set(42.5,0.75,-147.5);lc.rotation.z=0.25;S.add(lc);cyl(42,0.15,-147.5,0.05,0.05,0.6,M('#f2c12e'),6);addCol(41.5,-148,43.5,-147);}
 // 兒童遊戲區 B（東南）：黑色地墊、魚造型遊具（綠柱、黃色圓頂、藍色魚、紅樓梯、橘色溜滑梯、藍色彎滑梯）
 {const EP=tex(256,256,(g,W,H)=>{g.fillStyle='#34363a';g.fillRect(0,0,W,H);speckle(g,W,H,5200,['#4a4d52','#1f2023','#5a6d8a','#3f6b52','#7a5a3a','#6a6d72'],1.6,.4,.9);},true);EP.repeat.set(5,4);flat(49,-162,16,12,PAINT('#fff',{map:EP}),0.17);const GP=M('#2f6a3a'),fx=49,fz=-162;
  for(const[dx,dz]of[[-1.2,-1.2],[1.2,-1.2],[-1.2,1.2],[1.2,1.2],[-4,-0.8],[-4,0.8]])cyl(fx+dx,0.15,fz+dz,0.1,0.1,3.6,GP,10);
  boxR(fx-1.3,fx+1.3,fz-1.3,fz+1.3,1.5,0.12,M('#f2c12e'),{});boxR(fx-4.1,fx-1.3,fz-0.9,fz+0.9,1.2,0.12,M('#2f74d0'),{});
  const dome=new THREE.Mesh(new THREE.SphereGeometry(1.9,18,8,0,6.28,0,Math.PI/2),M('#f5a623'));dome.scale.y=0.4;dome.position.set(fx,3.75,fz);dome.castShadow=true;S.add(dome);
  const fish=tex(256,128,(g,W,H)=>{g.clearRect(0,0,W,H);g.fillStyle='#1f6fd8';g.beginPath();g.ellipse(120,64,92,46,0,0,7);g.fill();g.beginPath();g.moveTo(28,64);g.lineTo(2,20);g.lineTo(2,108);g.fill();g.beginPath();g.moveTo(80,22);g.lineTo(140,6);g.lineTo(150,26);g.fill();
   g.strokeStyle='#4a90f0';g.lineWidth=3;for(let i=0;i<12;i++){g.beginPath();g.arc(90+(i%4)*24,44+Math.floor(i/4)*20,10,Math.PI*0.2,Math.PI*0.8);g.stroke();}g.fillStyle='#4a90f0';g.beginPath();g.arc(186,48,10,0,7);g.fill();for(let i=0;i<3;i++)g.fillRect(124+i*10,48,5,32);},false);
  const FM=new THREE.MeshLambertMaterial({map:fish,transparent:true,alphaTest:0.4,side:THREE.DoubleSide});for(const dz of[-0.92,0.92])vplane(fx-2.7,2.0,fz+dz,3.2,1.6,FM,0);
  for(let i=0;i<6;i++){const y=0.15+0.25*(i+1);boxR(fx-0.6,fx+0.6,fz+1.3+0.35*i,fz+1.65+0.35*i,0.15,y-0.15,M('#d62828'),{cast:false});}
  for(const s of[-0.62,0.62])limb(fx+s,0.15,fz+3.4,fx+s,2.5,fz+1.3,0.03,0.03,M('#f4f4f0'));
  slideChannel([[fx+1.3,1.62,fz],[fx+2.6,1.1,fz],[fx+4.0,0.5,fz],[fx+5.0,0.32,fz]],0.95,'#f39c34','#f5a623');
  slideChannel([[fx-4.1,1.3,fz],[fx-5.0,0.9,fz+0.6],[fx-5.8,0.45,fz+1.4],[fx-6.2,0.3,fz+2.2]],0.7,'#1f5fd1','#1f4fb8');
  addCol(fx-4.2,fz-1.3,fx+1.3,fz+1.3);}
 // 健身區（西北）：不鏽鋼單槓、藍色健身器材、黃色蹺蹺板
 {const SS=M('#c9ccd0'),BL=M('#2f8fd6');for(const[x,h]of[[19,2.0],[21.5,2.3]]){cyl(x,0.15,-139,0.05,0.05,h,SS,8);cyl(x+2.2,0.15,-139,0.05,0.05,h,SS,8);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,2.2,6),SS);b.rotation.z=Math.PI/2;b.position.set(x+1.1,0.15+h,-139);S.add(b);}
  for(const x of[27,30.5]){cyl(x,0.15,-139.5,0.08,0.08,1.6,BL,8);boxR(x-0.7,x+0.7,-139.7,-139.3,0.15,0.08,BL,{cast:false});for(const s of[-1,1])limb(x,1.5,-139.5,x+s*0.6,0.5,-139.5,0.04,0.04,BL);addCol(x-0.7,-139.8,x+0.7,-139.2);}
  boxR(33,37,-139.7,-139.3,0.55,0.12,M('#f2c12e'),{});cyl(35,0.15,-139.5,0.15,0.15,0.4,M('#1f4fb8'),8);
  const sg=signMat('此為成人用健身器材 兒童請勿使用','#d62828','#ffffff',false,0.2);cyl(17.5,0.15,-137,0.04,0.04,2.4,SS,6);vplane(17.5,2.1,-136.95,0.5,0.9,sg,0);}
 // 廁所（樹葉、蝴蝶裝飾）
 {const x1=50,x2=58.8,z1=-172,z2=-167.6,WL=M('#e6e2da');boxR(x1,x2,z1,z2,0.15,2.8,WL,{col:1,block:1});boxR(x1-0.4,x2+0.4,z1-0.4,z2+0.6,2.95,0.18,M('#d9d5cc'),{});
  const dc=tex(512,192,(g,W,H)=>{g.fillStyle='#e6e2da';g.fillRect(0,0,W,H);g.fillStyle='#7a4a2a';g.fillRect(20,30,190,36);g.fillRect(260,30,190,36);g.fillStyle='#3a3020';for(let i=0;i<9;i++){g.fillRect(28+i*20,36,12,24);g.fillRect(268+i*20,36,12,24);}
   g.fillStyle='#c8b896';g.fillRect(100,80,42,112);g.fillStyle='#1e2228';g.fillRect(146,80,52,112);g.fillStyle='#d0d0cc';g.fillRect(210,80,60,70);g.fillStyle='#1e2a40';g.fillRect(330,96,70,96);
   g.strokeStyle='#7a3a22';g.lineWidth=10;g.beginPath();g.moveTo(90,192);g.quadraticCurveTo(70,40,180,20);g.stroke();g.beginPath();g.moveTo(320,192);g.quadraticCurveTo(300,110,330,80);g.stroke();
   g.fillStyle='#2fa040';for(const[x,y,r]of[[80,50,-0.6],[300,150,0.5],[320,90,-0.4],[290,120,0.8]]){g.save();g.translate(x,y);g.rotate(r);g.beginPath();g.ellipse(0,0,12,22,0,0,7);g.fill();g.restore();}
   g.fillStyle='#f2d24a';g.beginPath();g.ellipse(150,16,10,8,0,0,7);g.fill();g.fillStyle='#c8a8e8';g.beginPath();g.ellipse(200,16,10,8,0,0,7);g.fill();
   g.fillStyle='#f2c12e';g.beginPath();g.arc(36,140,26,0,7);g.fill();g.fillStyle='#9ad0e8';g.beginPath();g.arc(36,140,16,0,7);g.fill();},false);
  vplane((x1+x2)/2,1.55,z2+0.01,x2-x1,2.8,new THREE.MeshLambertMaterial({map:dc}),0);boxR(x1+0.2,x1+1.2,z2,z2+0.5,0.15,0.75,M('#d6d6d0'),{col:1});}
 // 圓球路燈
 for(const[x,z]of[[22,-142],[37,-150],[46,-153],[30,-160],[56,-165],[42,-170]]){cyl(x,0.15,z,0.06,0.08,3.6,M('#9aa0a6'),8);const b=new THREE.Mesh(new THREE.SphereGeometry(0.3,14,10),LAMP_WARM);b.position.set(x,4.0,z);S.add(b);addLight(x,3.8,z,'#ffd9a0',3.5,'lamp');addCol(x-0.1,z-0.1,x+0.1,z+0.1);}
 bench(36,-145,Math.PI);bench(36,-155,0);bench(40,-160,Math.PI/2);
 for(const[x,z]of[[18,-147],[18,-155],[33,-138],[40,-138],[57,-139],[57,-152],[38,-153],[44,-167],[27,-172],[47,-172],[34,-161],[20,-170]])tallTree(x,z,R(10,13),'broad');}


// ===== 仁義街 413 號前（學校門口西側）：地瓜店公寓（左）、灰白窄公寓（學校旁）＝ 照 Google 街景 =====
{const FX=(w,h,draw,k=0.42)=>{const[m,e]=tex2(w,h,draw,false);return nightEmi(TM(m,{emissiveMap:e}),k);};
 const txt=(g,s,x,y,size,col,wt='900',stroke)=>{g.font=`${wt} ${size}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';if(stroke){g.lineWidth=stroke[1];g.strokeStyle=stroke[0];g.strokeText(s,x,y);}g.fillStyle=col;g.fillText(s,x,y);};
 const win=(g,e,x,y,w,h,lit)=>{glassFill(g,x,y,w,h);if(lit){e.fillStyle=pick(['#ffd9a0','#fff1d0','#ffe2b8']);e.fillRect(x+2,y+2,w-4,h-4);}};
 const cage=(g,x,y,w,h,col='#d9d7d0')=>{g.fillStyle='rgba(40,40,40,.25)';g.fillRect(x+3,y+3,w,h);g.strokeStyle=col;g.lineWidth=2;for(let i=x+4;i<x+w;i+=6){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke();}g.lineWidth=3;g.strokeRect(x,y,w,h);for(const f of[.33,.66]){g.beginPath();g.moveTo(x,y+h*f);g.lineTo(x+w,y+h*f);g.stroke();}};
 const shutter=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=y;i<y+h;i+=5){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,i,w,2);}};
 const SIDEG=M('#a9a69e'),ROOF=M('#6f6d68');
 const car=(x,z,ry,col,suv)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,suv?1.0:0.85,4.4),M(col));b.position.y=suv?0.75:0.62;b.castShadow=true;g.add(b);
  const t=new THREE.Mesh(new THREE.BoxGeometry(1.64,suv?0.78:0.75,suv?2.9:3.2),M('#26323b'));t.position.set(0,suv?1.6:1.42,-0.15);g.add(t);const r=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.07,suv?2.9:3.2),M(col));r.position.set(0,suv?2.0:1.8,-0.15);g.add(r);
  for(const[dx,dz]of[[-0.85,1.35],[0.85,1.35],[-0.85,-1.35],[0.85,-1.35]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,0.26,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.36,dz);g.add(w);}
  g.position.set(x,0.15,z);g.rotation.y=ry;scene.add(g);regCar(g,col);const sx=Math.abs(Math.sin(ry))>.5;addCol(x-(sx?2.2:.9),z-(sx?.9:2.2),x+(sx?2.2:.9),z+(sx?.9:2.2));};
 const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(x,0.5,z);S.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.15,0.1,12),M('#f4f4f0'));b.position.set(x,0.6,z);S.add(b);boxR(x-0.25,x+0.25,z-0.25,z+0.25,0.15,0.05,M('#222'),{cast:false});};
 // ---------- 地瓜店公寓（西南角，面向仁義街與巷口）----------
 {const x1=-28,x2=-9.6,z1=-172.8,z2=-158,H=16.0;
  const face=(W_m,sign)=>FX(512,Math.round(512*H/W_m),(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#a7a49c';g.fillRect(0,0,Wp,Hp);speckle(g,Wp,Hp,2200,['#6e6b64','#c8c5bd'],2,.08,.28);stains(g,Wp,Hp,22,.2);
   for(let f=1;f<5;f++){const y=Hp-3.6*s-f*3.1*s;g.fillStyle='#8f8c85';g.fillRect(0,y+3.1*s-8,Wp,8);
    const n=Math.max(2,Math.round(W_m/4.5));for(let k=0;k<n;k++){const w=Wp/n-34,x=17+k*Wp/n;win(g,e,x,y+20,w,3.1*s-46,rnd()<0.4);if(rnd()<0.75)cage(g,x-6,y+14,w+12,3.1*s-36);
     if(rnd()<0.35){g.fillStyle='#3f8a5a';g.fillRect(x-8,y+8,w+16,10);}if(rnd()<0.4){g.fillStyle='#d6d4ce';g.fillRect(x+w-30,y+3.1*s-34,26,18);}}}
   const gy=Hp-3.6*s;g.fillStyle='#2b2a27';g.fillRect(0,gy,Wp,Hp-gy);shutter(g,8,gy+56,Wp*0.45,Hp-gy-56,'#6b737a');g.fillStyle='#3a2e24';g.fillRect(Wp*0.5,gy+56,Wp*0.46,Hp-gy-56);e.fillStyle='#ffe0b0';e.fillRect(Wp*0.5,gy+56,Wp*0.46,Hp-gy-56);
   if(sign){g.fillStyle='#1f8a4a';g.fillRect(4,gy+2,Wp-8,52);g.strokeStyle='#f4f1e6';g.lineWidth=3;g.strokeRect(7,gy+5,Wp-14,46);txt(g,'茂源地瓜農產行',Wp/2,gy+24,34,'#d8262c','900',['#fff',6]);
    g.fillStyle='#d8262c';g.fillRect(Wp*0.6,gy+42,Wp*0.36,10);txt(g,'TEL.(02)2985-XXXX',Wp*0.78,gy+47,9,'#fff','700');g.fillStyle='#f4f1e6';g.font=`700 10px ${FONT}`;g.textAlign='left';g.fillText('台農57號・紅地瓜・地瓜葉・烤地瓜',14,gy+46);e.fillStyle='#fff';e.fillRect(4,gy+2,Wp-8,52);}});
  const FE=face(z2-z1,true),FN=face(x2-x1,false);
  boxR(x1,x2,z1,z2,0,H,[FE,SIDEG,ROOF,MAT_CEIL,SIDEG,FN],{col:1,block:1,map:'#a39f96'});
  boxR(x1+1,x2-0.5,z1+0.4,z2-1,H,2.4,TM(T_CORR,{color:'#9aa3a0'}),{});boxR(x1+0.6,x2-0.2,z1+0.2,z2-0.6,H+2.4,0.12,M('#6f7470'),{cast:false});
  for(const[f,z]of[[1,-170],[2,-166.5],[3,-170.4],[2,-162],[4,-165]])boxR(x2,x2+0.45,z-1,z+1,3.6+(f-1)*3.1+0.5,1.7,MAT_CAGE,{cast:false});
  for(const[f,x]of[[1,-12],[2,-16.5],[3,-21],[4,-13]])boxR(x-1,x+1,z1-0.45,z1,3.6+(f-1)*3.1+0.5,1.7,MAT_CAGE,{cast:false});
  addBox(x2+0.6,3.05,(z1+z2)/2,1.2,0.08,z2-z1-0.6,M('#b23a2e'),{rz:-0.22,cast:false});
  {const v=signMat('地瓜批發零售',[ '#1f8a4a'][0],'#ffe9a8',true,0.5);boxR(x2+0.9,x2+1.0,-171.8,-171.2,3.6,3.2,M('#ccc'),{cast:false});vplane(x2+0.95,5.4,-171.5,0.7,2.6,v,Math.PI/2);vplane(x2+0.95,5.4,-171.5,0.7,2.6,v,-Math.PI/2);addLight(x2+1.4,5,-171.5,'#bfffd0',4,'sign');}
  addLight(x2+1.2,3.2,-166,'#fff0d0',5,'shop');
  // 地瓜攤：竹籃
  for(let i=0;i<4;i++){const z=-169+i*1.0;cyl(x2+0.6,0.15,z,0.32,0.26,0.32,M('#b08a4a'),10);for(let k=0;k<4;k++){const sp=new THREE.Mesh(new THREE.SphereGeometry(0.09,6,5),M(pick(['#8a3b4a','#9b4a3a','#7a3040'])));sp.scale.set(1.6,0.9,0.9);sp.position.set(x2+0.6+R(-.12,.12),0.52,z+R(-.12,.12));sp.rotation.y=R(0,3);S.add(sp);}}
  // 南側紅磚陽台老公寓
  const FO=FX(256,256,(g,e,Wp,Hp)=>{g.fillStyle='#c9c3b6';g.fillRect(0,0,Wp,Hp);for(let f=0;f<4;f++){const y=30+f*52;g.fillStyle='#b5553e';g.fillRect(0,y+30,Wp,14);g.fillStyle='#d27a5e';for(let x=0;x<Wp;x+=8)g.fillRect(x,y+31,6,5);win(g,e,30,y,80,28,rnd()<.4);win(g,e,150,y,80,28,rnd()<.4);}
   g.fillStyle='#2b2a27';g.fillRect(0,Hp-48,Wp,48);g.fillStyle='#5e8a52';g.fillRect(10,Hp-44,Wp-20,40);stains(g,Wp,Hp,10,.15);});
  boxR(-28,-9.6,-158,-154.6,0,13,[FO,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#b8b0a2'});
  car(-7.4,-167.5,Math.PI,'#b5a27f',true);for(let i=0;i<3;i++)decorScooter(-8.2,-161+i*0.9,Math.PI/2);
  {decorBike(-8.4,-157.6,Math.PI/2,.85);}
  cone(-5.6,-172.5);cone(-5.6,-171.2);}
 // ---------- 學校旁灰白窄公寓（西北角，巷子北側）＋綠色鐵皮小屋 ----------
 {const x1=-26.5,x2=-16.2,z1=-198,z2=-186.4,H=16.4;
  const F=FX(384,Math.round(384*H/(x2-x1)),(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#c7cbcf';g.fillRect(0,0,Wp,Hp);speckle(g,Wp,Hp,1600,['#9a9ea2','#e1e4e6'],2,.08,.25);stains(g,Wp,Hp,18,.18);
   for(let f=0;f<5;f++){const y=18+f*3.2*s;for(const x of[Wp*0.12,Wp*0.58]){const w=Wp*0.3,h=3.2*s-44;win(g,e,x,y+10,w,h,rnd()<.4);g.strokeStyle='#9da3a8';g.lineWidth=5;g.strokeRect(x-4,y+6,w+8,h+8);if(f<4)cage(g,x-8,y+2,w+16,h+16,'#e6e8ea');g.fillStyle='#b2b7bb';g.fillRect(x-10,y+h+18,w+20,6);}}
   g.fillStyle='#8e9398';g.fillRect(0,Hp-3.2*s,Wp,6);});
  const SG=FX(256,Math.round(256*H/(z2-z1)),(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#c3c7cb';g.fillRect(0,0,Wp,Hp);stains(g,Wp,Hp,14,.2);for(let f=0;f<5;f++){const y=26+f*3.2*s;win(g,e,Wp*0.35,y,Wp*0.3,3.2*s-60,rnd()<.4);cage(g,Wp*0.33,y-4,Wp*0.34,3.2*s-50,'#e6e8ea');}});
  boxR(x1,x2,z1,z2,0,H,[SG,SIDEG,ROOF,MAT_CEIL,F,SIDEG],{col:1,block:1,map:'#c3c7cb'});
  boxR(x1+0.6,x2-1.5,z1+1,z2-2.5,H,2.2,TM(T_CORR,{color:'#a9b1b5'}),{});boxR(x1+0.3,x2-1.2,z1+0.6,z2-2.2,H+2.2,0.12,M('#7b8286'),{cast:false});
  for(const f of[0,1,2,3])boxR(x1+1.2,x1+4.2,z2,z2+0.45,0.9+f*3.2,1.6,MAT_CAGE,{cast:false});
  // 綠色鐵皮小屋（轉角）
  const TC=TM(T_CORR,{color:'#7fb3a0'});boxR(-16.1,-15.1,-190,-186.6,0,2.6,TC,{col:1});boxR(-16.3,-14.9,-190.2,-186.4,2.6,0.12,M('#6a8a80'),{cast:false});
  // 黃黑箭頭標誌（警衛室轉角）
  {const t=tex(256,96,(g,W,H)=>{g.fillStyle='#f2c12e';g.fillRect(0,0,W,H);g.fillStyle='#111';for(let i=0;i<3;i++){const x=28+i*72;g.beginPath();g.moveTo(x+40,10);g.lineTo(x,H/2);g.lineTo(x+40,H-10);g.lineTo(x+60,H-10);g.lineTo(x+20,H/2);g.lineTo(x+60,10);g.fill();}},false);
   cyl(-7.4,0.15,-186.1,0.04,0.04,1.8,M('#8d9296'),6);vplane(-7.4,1.8,-186.05,1.4,0.5,new THREE.MeshLambertMaterial({map:t}),0);}
  car(-19,-184.3,Math.PI/2,'#f2f2f0',true);
  for(const x of[-14,-11.5,-9])cone(x,-184.6);}
 // 號誌桿上的路名牌：仁義街、五華街141巷
 {const p=signMat('五華街141巷','#1f7a3a','#fff',true,0.3);boxR(-8.9,-8.75,-176.2,-176.05,0.15,4.2,M('#7d8388'),{col:1});vplane(-8.7,3.4,-176.12,0.38,1.5,p,Math.PI/2);vplane(-8.95,3.4,-176.12,0.38,1.5,p,-Math.PI/2);}
}

// ===== 仁義街×碧華街 西北角（288 仁義街，照 Google 街景）：紅磚帶四層樓＋機車行「泓陞機車」、北側灰色老公寓直立招牌 =====
{const FX=(w,h,draw,k=0.42)=>{const[m,e]=tex2(w,h,draw,false);return nightEmi(TM(m,{emissiveMap:e}),k);};
 const txt=(g,s,x,y,size,col,wt='900',font=FONT)=>{g.font=`${wt} ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
 const win=(g,e,x,y,w,h,lit)=>{glassFill(g,x,y,w,h);g.strokeStyle='#e9e6df';g.lineWidth=3;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y+h);g.stroke();if(lit){e.fillStyle=pick(['#ffd9a0','#fff1d0']);e.fillRect(x+2,y+2,w-4,h-4);}};
 const lattice=(g,x,y,w,h)=>{g.fillStyle='rgba(60,55,50,.55)';g.fillRect(x,y,w,h);g.strokeStyle='#d8d2c6';g.lineWidth=2;for(let i=x;i<=x+w;i+=10){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke();}for(const f of[.3,.6]){g.beginPath();g.moveTo(x,y+h*f);g.lineTo(x+w,y+h*f);g.stroke();}
  g.beginPath();for(let i=x;i<x+w;i+=20){g.moveTo(i,y+h*.3);g.lineTo(i+10,y);g.lineTo(i+20,y+h*.3);}g.stroke();};
 const shutter=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=y;i<y+h;i+=5){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,i,w,2);}};
 const SIDEG=M('#a8a49b'),ROOF=M('#6f6d68');
 const car=(x,z,ry,col,suv)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,suv?1.05:0.8,suv?4.6:4.4),M(col));b.position.y=suv?0.78:0.6;b.castShadow=true;g.add(b);
  const t=new THREE.Mesh(new THREE.BoxGeometry(1.64,suv?0.85:0.62,suv?3.6:2.3),M('#26323b'));t.position.set(0,suv?1.7:1.3,suv?-0.3:-0.15);g.add(t);const r=new THREE.Mesh(new THREE.BoxGeometry(1.66,0.07,suv?3.6:2.3),M(col));r.position.set(0,suv?2.14:1.64,suv?-0.3:-0.15);g.add(r);
  for(const[dx,dz]of[[-0.85,1.4],[0.85,1.4],[-0.85,-1.4],[0.85,-1.4]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.25,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.34,dz);g.add(w);}
  g.position.set(x,0.15,z);g.rotation.y=ry;scene.add(g);regCar(g,col);const sx=Math.abs(Math.sin(ry))>.5;addCol(x-(sx?2.3:.9),z-(sx?.9:2.3),x+(sx?2.3:.9),z+(sx?.9:2.3));};
 const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(x,0.5,z);S.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.15,0.1,12),M('#f4f4f0'));b.position.set(x,0.6,z);S.add(b);};
 const logo=(g,x,y,h)=>{const cs=['#d8262c','#f2c12e','#ffffff','#1f5fa8'];cs.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.moveTo(x+i*h*0.35,y+h);g.lineTo(x+h*0.5+i*h*0.35,y);g.lineTo(x+h*0.75+i*h*0.35,y);g.lineTo(x+h*0.25+i*h*0.35,y+h);g.fill();});};
 // ---------- A：轉角四層樓（紅磚帶＋藍灰帶），一樓機車行 ----------
 {const x1=-27,x2=-15,z1=-146,z2=-135.8,H=12.6,W=z2-z1;sidewalk(x2,z1,-9,z2,'conc');
  const F=FX(512,Math.round(512*H/W),(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#cfc8b8';g.fillRect(0,0,Wp,Hp);speckle(g,Wp,Hp,1500,['#8f897c','#e6e0d2'],2,.06,.2);
   const fl=(f)=>Hp-3.6*s-f*3.0*s;
   // 4F 紅磚帶＋窗
   for(const f of[3,2,1]){const y=fl(f);const brick=f===2?'#4f5f78':'#b9553f';g.fillStyle=brick;g.fillRect(0,y+3.0*s-30,Wp,30);g.fillRect(0,y,Wp,14);
    if(f!==2){g.fillStyle='rgba(255,255,255,.12)';for(let x=0;x<Wp;x+=9)g.fillRect(x,y+3.0*s-28,6,4);}
    for(let k=0;k<4;k++){const x=14+k*Wp/4;const w=Wp/4-28;if(f===1){lattice(g,x-4,y+16,w+8,3.0*s-50);}else win(g,e,x,y+18,w,3.0*s-52,rnd()<.4);
     if(f>1&&rnd()<.5){g.fillStyle='#e9e7e2';g.fillRect(x+w-34,y+3.0*s-58,30,20);}}
    for(const px of[0,Wp/4,Wp/2,Wp*0.75,Wp-8]){g.fillStyle=f===2?'#3f4d63':'#d9d3c5';g.fillRect(px,y,8,3.0*s);}}
   g.fillStyle='#e6e1d6';g.fillRect(0,0,Wp,fl(3)+2);
   const gy=Hp-3.6*s;g.fillStyle='#3a3732';g.fillRect(0,gy,Wp,Hp-gy);
   // 左半：鐵皮雨遮下的店面（鐵捲門）
   g.fillStyle='#8a8f8e';g.fillRect(0,gy,Wp*0.46,14);shutter(g,8,gy+22,Wp*0.42,Hp-gy-22,'#55616a');
   // 右半：機車行
   const sx=Wp*0.5,sw=Wp*0.48;g.fillStyle='#1b1b1d';g.fillRect(sx,gy+4,sw,48);logo(g,sx+8,gy+10,34);txt(g,'泓陞',sx+sw*0.38,gy+28,30,'#fff');txt(g,'機 車',sx+sw*0.62,gy+28,26,'#fff');
   g.fillStyle='#fff';g.font=`700 9px ${FONT}`;g.textAlign='left';['引擎保養','電池更換','輪胎維修'].forEach((t,i)=>g.fillText(t,sx+sw*0.8,gy+14+i*12));txt(g,'威利石化  服務電話 0932-XXX-XXX',sx+sw*0.35,gy+47,9,'#ddd','700');
   e.fillStyle='#fff';e.fillRect(sx,gy+4,sw,48);
   g.fillStyle='#2a2723';g.fillRect(sx,gy+56,sw,Hp-gy-56);e.fillStyle='#ffe0b0';e.fillRect(sx+6,gy+60,sw-12,Hp-gy-62);g.fillStyle='rgba(255,225,180,.25)';g.fillRect(sx+6,gy+60,sw-12,Hp-gy-62);
   for(let i=0;i<5;i++){g.fillStyle=pick(['#c0392b','#2d3142','#e9e5dc','#4a4f55']);g.fillRect(sx+20+i*40,Hp-40,30,26);}
   g.fillStyle='#4a4f55';g.fillRect(sx+sw-60,gy+70,50,60);stains(g,Wp,Hp,12,.12);});
  const FS=FX(512,Math.round(512*H/(x2-x1)),(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#cfc8b8';g.fillRect(0,0,Wp,Hp);for(const f of[3,2,1]){const y=Hp-3.6*s-f*3.0*s;g.fillStyle=f===2?'#4f5f78':'#b9553f';g.fillRect(0,y+3.0*s-30,Wp,30);for(let k=0;k<3;k++)win(g,e,24+k*Wp/3,y+18,Wp/3-48,3.0*s-52,rnd()<.4);}
   const gy=Hp-3.6*s;g.fillStyle='#3a3732';g.fillRect(0,gy,Wp,Hp-gy);shutter(g,10,gy+20,Wp-20,Hp-gy-20,'#5d6a73');stains(g,Wp,Hp,10,.12);});
  boxR(x1,x2,z1,z2,0,H,[F,SIDEG,ROOF,MAT_CEIL,FS,SIDEG],{col:1,block:1,map:'#b8ad9c'});
  boxR(x1+0.5,x2-0.3,z1+0.3,z2-0.3,H,2.6,TM(T_CORR,{color:'#a9c2a8'}),{});prismRoof(x1+0.3,x2-0.1,z1+0.1,z2-0.1,H+2.6,0.8,false,TM(T_CORR,{color:'#8fb79a'}));
  addBox(x2+0.7,3.3,-143.5,1.4,0.06,5,TM(T_CORR,{color:'#9aa09f'}),{rz:-0.15,cast:false});
  // 門口矮水泥牆、機車、汽車
  boxR(-10.4,-9.8,-144.5,-139,0.15,0.85,M('#a3a097'),{col:1});boxR(-14.6,-10.4,-144.5,-143.9,0.15,0.85,M('#a3a097'),{col:1});
  const SC=[[-9.3,-143.6],[-9.3,-142.6],[-9.3,-141.5],[-9.3,-140.4]];SC.forEach(([x,z],i)=>decorScooter(x,z,Math.PI/2+R(-0.15,0.15)));
  {const bx=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.4,0.42),M('#2fae5a'));bx.position.set(-9.6,1.35,-140.4);S.add(bx);}
  // V57: 門口兩台車移走，讓出機車行入口
  for(let i=0;i<3;i++)decorScooter(-14.2,-145.4+i*0.9,-Math.PI/2+R(-0.2,0.2));
  addLight(-14.2,3.2,-140,'#fff0d0',6,'shop');
  cone(-9.6,-136.5);cone(-9.6,-137.4);}
 // ---------- B：北側灰色老公寓＋直立黑色招牌 ----------
 {const x1=-27,x2=-12,z1=-153.6,z2=-146.4,H=12.4,W=z2-z1;sidewalk(x2,z1,-9,z2,'conc');
  const F=FX(256,Math.round(256*H/W),(g,e,Wp,Hp)=>{const s=Hp/H;g.fillStyle='#7d7a73';g.fillRect(0,0,Wp,Hp);speckle(g,Wp,Hp,1600,['#4f4c46','#a19d94'],2,.1,.3);stains(g,Wp,Hp,26,.3);
   for(let f=0;f<3;f++){const y=Hp-3.6*s-(f+1)*2.95*s+14;for(let k=0;k<2;k++){const x=20+k*Wp/2;glassFill(g,x,y,Wp/2-40,2.95*s-40);if(rnd()<.4){e.fillStyle='#ffd9a0';e.fillRect(x+3,y+3,Wp/2-46,2.95*s-46);}g.strokeStyle='#cfccc4';g.lineWidth=2;for(let i=x;i<x+Wp/2-40;i+=6){g.beginPath();g.moveTo(i,y-6);g.lineTo(i,y+2.95*s-34);g.stroke();}}}
   const gy=Hp-3.6*s;g.fillStyle='#2a2825';g.fillRect(0,gy,Wp,Hp-gy);g.fillStyle='#6b7a86';g.fillRect(Wp*0.55,gy+24,Wp*0.4,Hp-gy-24);g.fillStyle='#8c9aa4';for(let i=gy+30;i<Hp;i+=8)g.fillRect(Wp*0.55,i,Wp*0.4,2);});
  boxR(x1,x2,z1,z2,0,H,[F,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#7d7a73'});boxR(x1+1,x2-0.5,z1+0.3,z2-0.3,H,2.2,TM(T_CORR,{color:'#8a908e'}),{});
  for(const f of[1,2])boxR(x2,x2+0.45,-152.8,-150.6,3.6+(f-1)*2.95+0.4,1.7,MAT_CAGE,{cast:false});
  {const t=tex(128,256,(g,W,Hh)=>{g.fillStyle='#111214';g.fillRect(0,0,W,Hh);g.strokeStyle='#ddd';g.lineWidth=3;g.strokeRect(5,5,W-10,Hh-10);const cs=['#d8262c','#f2c12e','#1f5fa8'];cs.forEach((c,i)=>{g.fillStyle=c;g.fillRect(14,18+i*7,W-28,5);});
    g.fillStyle='#fff';g.font=`900 34px ${FONT}`;g.textAlign='center';g.fillText('泓陞',W/2,90);g.fillText('機車',W/2,132);g.font=`700 13px ${FONT}`;g.fillText('維修・保養',W/2,170);g.fillText('0932-XXX-XXX',W/2,196);g.fillText('0937-XXX-XXX',W/2,216);},false);
   const m=new THREE.MeshLambertMaterial({map:t,emissive:0x222222});boxR(-11.95,-11.6,-147.4,-146.2,4.2,2.7,[m,m,M('#111'),M('#111'),M('#111'),M('#111')],{cast:false});boxR(-11.85,-11.7,-147,-146.6,0.15,4.1,M('#5d6266'),{col:1});addLight(-11,5.4,-146.8,'#ffffff',4,'sign');}
  for(let i=0;i<3;i++)decorScooter(-10.8,-152.6+i*0.95,Math.PI/2+R(-0.2,0.2));cone(-9.8,-149.6);cone(-9.6,-148.8);cone(-10.1,-148.2);}
}

// ===== 456 碧華街：轉角漢堡早午餐店「漢堡大帥」（照 Google 街景，店名已改）：粉紅招牌、玻璃店面、轉角戶外座位區、立牌 =====
{const PK='#d81b74',PK2='#e85a9c';
 const txt=(g,s,x,y,size,col,wt='900',font=FONT)=>{g.font=`${wt} ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
 const logo=(g,cx,cy,r)=>{g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle=PK;g.lineWidth=r*0.08;g.beginPath();g.arc(cx,cy,r*0.86,0,7);g.stroke();
  g.fillStyle='#e9a23b';g.beginPath();g.ellipse(cx,cy-r*0.12,r*0.42,r*0.22,0,Math.PI,0);g.fill();g.fillStyle='#6b3a1f';g.fillRect(cx-r*0.42,cy-r*0.1,r*0.84,r*0.12);g.fillStyle='#7ab648';g.fillRect(cx-r*0.44,cy+r*0.02,r*0.88,r*0.06);g.fillStyle='#e9a23b';g.fillRect(cx-r*0.4,cy+r*0.08,r*0.8,r*0.12);
  txt(g,'漢堡大帥',cx,cy+r*0.45,r*0.3,PK);txt(g,'HAMBUDS',cx,cy-r*0.55,r*0.18,PK,'800','sans-serif');};
 // 一樓店面（面向碧華街，貼在雞肉飯那棟北面 z=-121）
 const[m,e]=tex2(1024,256,(g,e,W,H)=>{g.fillStyle='#f5f2ee';g.fillRect(0,0,W,H);
  g.fillStyle=PK;g.fillRect(0,0,W,62);txt(g,'漢堡大帥',W*0.5,32,44,'#fff');g.fillStyle='#fff';g.font=`700 16px ${FONT}`;g.textAlign='left';g.fillText('美味漢堡早午餐',W*0.5+110,22);g.font='italic 700 18px sans-serif';g.fillText('Brunch Chain',W*0.5+110,44);
  e.fillStyle='#fff';e.fillRect(0,0,W,62);g.fillStyle='#2f6fb0';g.fillRect(0,62,W,6);
  for(let i=0;i<4;i++){const x=10+i*250,w=232;g.fillStyle='#2b2f33';g.fillRect(x,72,w,110);e.fillStyle='#ffe6c8';e.fillRect(x+4,76,w-8,102);g.fillStyle='rgba(255,236,210,.35)';g.fillRect(x+4,76,w-8,102);
   if(i<3){g.fillStyle='#fff';g.fillRect(x+30+i*20,90,46,60);g.fillStyle=PK;g.fillRect(x+34+i*20,94,38,12);g.fillStyle='#f5d36a';g.fillRect(x+96,96,40,50);}
   g.fillStyle=PK;g.fillRect(x,186,w,H-186);g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(x+8,192,w-16,H-198);txt(g,'漢堡大帥',x+w/2,204,14,'#fff');
   g.fillStyle='#fff';if(i%2===0){g.beginPath();g.ellipse(x+w/2,232,34,12,0,Math.PI,0);g.fill();g.fillRect(x+w/2-34,234,68,6);g.beginPath();g.ellipse(x+w/2,242,34,8,0,0,Math.PI);g.fill();}
   else{txt(g,'French fries',x+w/2,224,13,'#fff','600','sans-serif');for(let k=0;k<6;k++)g.fillRect(x+w/2-15+k*6,232-(k%2)*4,4,18);g.fillRect(x+w/2-20,246,40,8);}}
  g.fillStyle='#e9e7e2';for(const x of[0,250,500,750,1014])g.fillRect(x,62,10,H-62);});
 const SF=nightEmi(TM(m,{emissiveMap:e}),0.2);addLight(-21,2.6,-122.4,'#ffd8e6',7,'shop');
 // 牆上冷氣、圓形立牌、遮雨鐵皮
 for(const x of[-18,-22.5]){boxR(x-0.45,x+0.45,-121.5,-121,3.9,0.7,M('#ecebe7'),{cast:false});const f=new THREE.Mesh(new THREE.CircleGeometry(0.22,16),M('#555'));f.position.set(x-0.1,4.25,-121.51);f.rotation.y=Math.PI;S.add(f);}
 addBox(-21.25,3.75,-121.55,11.6,0.08,1.0,M('#9fa6a8'),{rx:0.2,cast:false});
 {const t=tex(256,256,(g,W,H)=>{g.fillStyle=PK;g.beginPath();g.arc(W/2,H/2,126,0,7);g.fill();logo(g,W/2,H/2,104);},false);const lm=new THREE.MeshLambertMaterial({map:t,transparent:true,emissive:0x331122});
  boxR(-15.62,-15.55,-121.9,-121.8,3.0,1.8,M('#888'),{cast:false});vplane(-15.58,3.9,-122.3,0.9,0.9,lm,Math.PI/2);vplane(-15.6,3.9,-122.3,0.9,0.9,lm,-Math.PI/2);}
 // 轉角戶外座位區（x -15.5~-9.8，z -121~-117）
 {const tile=PAINT('#c97a5a',{map:tex(128,128,(g,W,H)=>{g.fillStyle='#c97a5a';g.fillRect(0,0,W,H);g.strokeStyle='#e8cdb8';g.lineWidth=2;for(let i=0;i<=W;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,H);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(W,i);g.stroke();}speckle(g,W,H,300,['#8a4a32','#e3a27e'],1.5,.2,.5);},true)});
  tile.map.repeat.set(3,2);flat(-12.65,-119,5.7,4,tile,0.158);
  const WL=M('#ecebe6');boxR(-15.5,-11.6,-121.15,-120.85,0.15,0.9,WL,{col:1});boxR(-10.4,-9.8,-121.15,-118.4,0.15,0.9,WL,{col:1});
  const wood=M('#a8723f'),blk=M('#2a2a2a');
  for(const[x,z]of[[-13.8,-119.8],[-12.0,-118.3],[-13.9,-117.7]]){boxR(x-0.6,x+0.6,z-0.4,z+0.4,0.86,0.06,wood,{});boxR(x-0.04,x+0.04,z-0.04,z+0.04,0.15,0.71,blk,{cast:false});boxR(x-0.3,x+0.3,z-0.04,z+0.04,0.16,0.04,blk,{cast:false});
   for(const[dx,dz]of[[-0.75,0],[0.75,0],[0,0.62]]){cyl(x+dx,0.15,z+dz,0.16,0.16,0.04,wood,10);cyl(x+dx,0.6,z+dz,0.18,0.18,0.05,wood,10);cyl(x+dx,0.15,z+dz,0.02,0.02,0.45,blk,4);}addCol(x-0.6,z-0.4,x+0.6,z+0.4);}
  // 橘色條紋帆布雨遮＋綠色鐵皮
  const aw=tex(128,32,(g,W,H)=>{for(let x=0;x<W;x+=16){g.fillStyle=(x/16)%2?'#e0662f':'#c4512a';g.fillRect(x,0,16,H);}},true);aw.repeat.set(3,1);
  addBox(-12.6,2.75,-119.5,5.8,0.06,3.4,new THREE.MeshLambertMaterial({map:aw,side:THREE.DoubleSide}),{rx:-0.18,cast:true});addBox(-12.6,3.35,-118.2,5.8,0.06,2.0,TM(T_CORR,{color:'#7fa98e'}),{rx:-0.12,cast:false});
  for(const[x,z]of[[-9.95,-121],[-15.4,-121],[-9.95,-117.2]])cyl(x,0.15,z,0.04,0.04,2.6,M('#8a8f94'),6);
  // 白色立牌箱（有圓形標誌）＋高立柱招牌
  const bx=tex(256,256,(g,W,H)=>{g.fillStyle='#f6f4f1';g.fillRect(0,0,W,H);logo(g,W/2,H/2-8,90);},false);const BM=new THREE.MeshLambertMaterial({map:bx,emissive:0x2a2a2a});
  boxR(-10.3,-9.6,-122.6,-121.9,0.15,1.3,[BM,BM,M('#f2f0ec'),M('#ddd'),BM,BM],{col:1});
  const pt=tex(256,256,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=PK;g.fillRect(0,H*0.55,W,H*0.45);logo(g,W/2,H*0.46,84);g.fillStyle='#fff';g.font=`700 11px ${FONT}`;g.textAlign='center';g.fillText('訂餐專線 02-29XX-XXXX',W/2,H-18);},false);const PM=new THREE.MeshLambertMaterial({map:pt,emissive:0x333333});
  cyl(-9.4,0.15,-122.3,0.07,0.07,6.6,M('#9aa0a6'),8);boxR(-9.47,-9.33,-123.4,-121.2,5.2,1.9,[PM,PM,M('#eee'),M('#eee'),M('#eee'),M('#eee')],{cast:false});addLight(-8.8,5.8,-122.3,'#ffe0ee',5,'sign');
  // 盆栽、機車、三角錐、請勿停車架
  for(const[x,z,s]of[[-11.2,-121.6,1],[-12.5,-121.7,0.8],[-13.6,-121.65,0.9],[-16,-121.7,1.1],[-9.3,-120.2,0.8]]){cyl(x,0.15,z,0.2*s,0.15*s,0.3*s,M('#b5562f'),10);const b=new THREE.Mesh(G_BLOB,pick(LEAFS));b.scale.set(0.35*s,0.45*s,0.35*s);b.position.set(x,0.75*s,z);S.add(b);}
  for(let i=0;i<2;i++)decorScooter(-18.6+i*1.0,-122.3,0.05);decorScooter(-14.8,-122.4,-0.1);
  const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(x,0.5,z);S.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.15,0.1,12),M('#f4f4f0'));b.position.set(x,0.6,z);S.add(b);};
  cone(-16.6,-122.5);cone(-23.5,-122.4);cone(-25,-122.5);
  {const ns=signMat('出入口 請勿停車','#f7d046','#c0392b',true,0.35);const a=new THREE.Group();const p1=new THREE.Mesh(new THREE.PlaneGeometry(0.7,1.0),ns);p1.position.set(0,0.65,0.18);p1.rotation.x=-0.3;a.add(p1);const p2=p1.clone();p2.position.z=-0.18;p2.rotation.x=0.3;p2.rotation.y=Math.PI;a.add(p2);a.position.set(-20.2,0.15,-122.5);S.add(a);}}
}

// ===== 250 仁義街（碧華街口往南）：嘉義雞肉飯（咖啡＋灰兩色四樓）、多一點團購（米色六樓）、咪啼早餐（奶油色六樓），照 Google 街景 =====
{const FX=(w,h,draw,k=0.42)=>{const[m,e]=tex2(w,h,draw,false);return nightEmi(TM(m,{emissiveMap:e}),k);};
 const txt=(g,s,x,y,size,col,wt='900')=>{g.font=`${wt} ${size}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
 const win=(g,e,x,y,w,h,lit)=>{glassFill(g,x,y,w,h);g.strokeStyle='#ddd8cc';g.lineWidth=3;g.strokeRect(x,y,w,h);if(lit){e.fillStyle=pick(['#ffd9a0','#fff1d0']);e.fillRect(x+2,y+2,w-4,h-4);}};
 const cage=(g,x,y,w,h,col='#d9d6cc')=>{g.strokeStyle=col;g.lineWidth=2;for(let i=x+4;i<x+w;i+=7){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke();}g.lineWidth=3;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x,y+h*.5);g.lineTo(x+w,y+h*.5);g.stroke();};
 const arches=(g,x,y,w,h)=>{g.strokeStyle='#e6e2d8';g.lineWidth=2;g.strokeRect(x,y,w,h);for(let i=x;i<x+w;i+=18){g.beginPath();g.arc(i+9,y+h*0.35,8,Math.PI,0);g.stroke();g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke();}};
 const shutter=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=y;i<y+h;i+=5){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,i,w,2);}};
 const SIDEG=M('#a8a49b'),ROOF=M('#6f6d68'),X1=-27,X2=-14.5;
 const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(x,0.5,z);S.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.15,0.1,12),M('#f4f4f0'));b.position.set(x,0.6,z);S.add(b);};
 const car=(x,z,col)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.8,4.5),M(col));b.position.y=0.6;b.castShadow=true;g.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(1.62,0.62,2.4),M('#26323b'));t.position.set(0,1.3,-0.2);g.add(t);
  for(const[dx,dz]of[[-0.85,1.4],[0.85,1.4],[-0.85,-1.4],[0.85,-1.4]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.25,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.34,dz);g.add(w);}
  g.position.set(x,0.15,z);g.rotation.y=Math.PI/2;scene.add(g);regCar(g,col);addCol(x-2.3,z-0.9,x+2.3,z+0.9);};
 const flag=(x,z,s,bg,fg)=>{cyl(x,0.15,z,0.025,0.025,2.9,M('#ddd'),5);const m=signMat(s,bg,fg,true,0.4);vplane(x+0.03,1.95,z+0.3,0.5,1.8,m,Math.PI/2);vplane(x-0.03,1.95,z+0.3,0.5,1.8,m,-Math.PI/2);};
 // ---------- 嘉義雞肉飯：四層，北半灰白磁磚、南半咖啡色磁磚 ----------
 {const z1=-108.15,z2=-102.3,H=12.4;sidewalk(X2,z1,-9,z2,'conc');
  const F=FX(512,Math.round(512*H/(z2-z1)),(g,e,W,Hp)=>{const s=Hp/H,half=W*0.5;
   g.fillStyle='#7a5a4c';g.fillRect(0,0,half,Hp);for(let y=0;y<Hp;y+=6){g.fillStyle=(y/6)%2?'#6c4f42':'#86675a';g.fillRect(0,y,half,3);}
   g.fillStyle='#c9c6bf';g.fillRect(half,0,W-half,Hp);g.strokeStyle='rgba(120,118,110,.3)';for(let y=0;y<Hp;y+=8){g.beginPath();g.moveTo(half,y);g.lineTo(W,y);g.stroke();}
   for(let f=1;f<4;f++){const y=Hp-3.6*s-f*2.9*s;g.fillStyle='#5f463a';g.fillRect(0,y+2.9*s-18,half,18);
    win(g,e,14,y+16,half-28,2.9*s-44,rnd()<.4);g.fillStyle='rgba(120,190,170,.35)';g.fillRect(16,y+18,half-32,14);
    for(let k=0;k<2;k++){const x=half+14+k*(W-half)/2,w=(W-half)/2-26;win(g,e,x,y+16,w,2.9*s-44,rnd()<.4);if(f===1||rnd()<.5)cage(g,x-4,y+10,w+8,2.9*s-32);}}
   const gy=Hp-3.6*s;g.fillStyle='#2b2724';g.fillRect(0,gy,W,Hp-gy);shutter(g,8,gy+40,half-16,Hp-gy-40,'#4b5258');
   g.fillStyle='#3a2e24';g.fillRect(half+6,gy+60,W-half-12,Hp-gy-60);e.fillStyle='#ffe0b0';e.fillRect(half+6,gy+60,W-half-12,Hp-gy-60);
   g.fillStyle='#f4d03f';g.fillRect(W-200,gy+8,180,44);g.strokeStyle='#c0392b';g.lineWidth=3;g.strokeRect(W-197,gy+11,174,38);txt(g,'嘉義雞肉飯',W-110,gy+31,30,'#c0392b');e.fillStyle='#fff';e.fillRect(W-200,gy+8,180,44);
   stains(g,W,Hp,14,.12);});
  boxR(X1,X2,z1,z2,0,H,[F,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#9b8a7c'});boxR(X1+1,X2-0.5,z1+0.3,z2-0.3,H,2.4,TM(T_CORR,{color:'#a0a6a4'}),{});
  addBox(X2+0.8,3.0,-106,1.6,0.08,4.2,M('#2b2b2e'),{rz:-0.2,cast:false});addLight(X2+1,3,-105.5,'#fff0d0',5,'shop');
  car(-12.2,-105.4,'#1c1f24');for(let i=0;i<4;i++)decorScooter(-9.8,-107.6+i*0.8,Math.PI/2+R(-.15,.15));
  flag(-9.4,-103.3,'冬瓜茶','#f4d03f','#c0392b');flag(-9.4,-102.6,'加滷蛋','#f4d03f','#c0392b');cone(-10.6,-102.9);cone(-11.2,-102.6);}
 // ---------- 多一點團購：六層米色 ----------
 {const z1=-102.1,z2=-98.3,H=18.4;sidewalk(X2,z1,-9,z2,'conc');
  const F=FX(256,Math.round(256*H/(z2-z1)),(g,e,W,Hp)=>{const s=Hp/H;g.fillStyle='#cdbf9f';g.fillRect(0,0,W,Hp);speckle(g,W,Hp,1500,['#a39578','#e2d6bb'],2,.08,.25);stains(g,W,Hp,16,.15);
   for(let f=1;f<6;f++){const y=Hp-3.6*s-f*2.95*s;win(g,e,24,y+14,W-48,2.95*s-40,rnd()<.4);if(f===2||f===4)arches(g,18,y+8,W-36,2.95*s-26);else if(rnd()<.6)cage(g,20,y+8,W-40,2.95*s-28);g.fillStyle='#b6a884';g.fillRect(0,y+2.95*s-8,W,8);}
   const gy=Hp-3.6*s;g.fillStyle='#2b2724';g.fillRect(0,gy,W,Hp-gy);
   g.fillStyle='#bfe0ea';g.fillRect(8,gy+6,W-16,40);g.fillStyle='#f4a7a0';g.fillRect(W-62,gy+10,50,10);g.fillStyle='#a6d58b';g.fillRect(W-62,gy+22,50,10);g.fillStyle='#f7d36a';g.fillRect(W-62,gy+34,50,8);
   txt(g,'✌ 多一點團購',W/2-24,gy+24,20,'#2d3e68');txt(g,'EXTRA Group Buying',W/2-24,gy+40,8,'#2d3e68','600');e.fillStyle='#fff';e.fillRect(8,gy+6,W-16,40);
   g.fillStyle='#e8e4dc';g.fillRect(16,gy+52,W-32,Hp-gy-52);for(let k=0;k<4;k++){const x=22+k*(W-44)/4;glassFill(g,x,gy+58,(W-44)/4-6,Hp-gy-62);e.fillStyle='#fff4dc';e.fillRect(x+2,gy+60,(W-44)/4-10,Hp-gy-66);}});
  boxR(X1,X2,z1,z2,0,H,[F,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#cdbf9f'});addLight(X2+1,3,-100.2,'#eef8ff',5,'shop');
  for(const z of[-101.6,-98.7])cyl(-13.8,0.15,z,0.25,0.2,0.35,M('#b5562f'),10);decorScooter(-13.2,-101.4,Math.PI/2);}
 // ---------- 咪啼早餐：六層奶油色，綠色招牌＋紅色帆布雨遮 ----------
 {const z1=-98.1,z2=-94.5,H=18.0;sidewalk(X2,z1,-9,z2,'conc');
  const F=FX(256,Math.round(256*H/(z2-z1)),(g,e,W,Hp)=>{const s=Hp/H;g.fillStyle='#e2dac4';g.fillRect(0,0,W,Hp);speckle(g,W,Hp,1300,['#b8af98','#f2ecdc'],2,.08,.25);stains(g,W,Hp,20,.2);
   for(let f=1;f<6;f++){const y=Hp-3.6*s-f*2.95*s;win(g,e,30,y+16,W-60,2.95*s-44,rnd()<.4);cage(g,24,y+10,W-48,2.95*s-30,'#cfcabb');g.fillStyle='#cdc4ac';g.fillRect(20,y+2.95*s-18,W-40,8);}
   const gy=Hp-3.6*s;g.fillStyle='#2b2724';g.fillRect(0,gy,W,Hp-gy);
   g.fillStyle='#f5f7f2';g.fillRect(4,gy+4,W-8,40);g.fillStyle='#3a9a48';g.fillRect(4,gy+4,W-8,8);g.fillStyle='#d8262c';g.beginPath();g.arc(30,gy+28,12,0,7);g.fill();txt(g,'咪啼早餐',W/2+10,gy+28,22,'#2e8a3e');e.fillStyle='#fff';e.fillRect(4,gy+4,W-8,40);
   g.fillStyle='#3a2e24';g.fillRect(10,gy+56,W-20,Hp-gy-56);e.fillStyle='#ffe0b0';e.fillRect(14,gy+60,W-28,Hp-gy-64);});
  boxR(X1,X2,z1,z2,0,H,[F,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#e2dac4'});
  const aw=tex(64,16,(g,W,Hh)=>{g.fillStyle='#d65a4a';g.fillRect(0,0,W,Hh);g.fillStyle='#f2e8dc';for(let x=0;x<W;x+=16)g.fillRect(x,Hh-4,8,4);},true);aw.repeat.set(2,1);
  addBox(X2+0.9,3.0,-96.3,1.8,0.06,3.6,new THREE.MeshLambertMaterial({map:aw}),{rz:-0.22,cast:false});addLight(X2+1,3,-96.3,'#fff0d0',5,'shop');
  for(let i=0;i<4;i++)decorScooter(-11.5+(i%2)*1.2,-97.8+Math.floor(i/2)*1.3,Math.PI/2+R(-.2,.2));
  {const tb=M('#c9a46a');boxR(-14.2,-13.4,-97,-96,0.6,0.05,tb,{});boxR(-13.85,-13.75,-96.55,-96.45,0.15,0.45,M('#444'),{cast:false});}
  car(-12.2,-94.9,'#2e3a52');}
}

// ===== 可直接走進去的便利商店（共用）：WS() 建店內＋自動門；INDOOR_WS 讓鏡頭在店內壓低、不下雨 =====
const INDOOR_WS=[],AUTODOORS=[];
function inFM(){for(const r of INDOOR_WS)if(PL.pos.x>r.x1&&PL.pos.x<r.x2+0.2&&PL.pos.z>r.z1&&PL.pos.z<r.z2&&PL.pos.y<3)return true;return false;}
// V58: 自動門只算玩家附近 40 公尺內的門；路人靠近的檢查每 0.25 秒做一次（原本每格每扇門掃全部角色，iPad 會卡）
let _adT=0;function autoDoorTick(dt){_adT-=dt;const scan=_adT<=0;if(scan)_adT=0.25;const L=window.ALLCH||[];
 for(const d of AUTODOORS){const dx=PL.pos.x-d.x,dz=PL.pos.z-d.z,dp=dx*dx+dz*dz;if(dp>1600){if(d.o>0.001){d.o=0;d._n=false;}else continue;}
  if(scan){d._n=false;if(dp<900)for(const c of L){if(c===player||!c.g.visible||c.g.parent!==scene)continue;const ex=c.g.position.x-d.x,ez=c.g.position.z-d.z;if(ex*ex+ez*ez<4){d._n=true;break;}}}
  const near=dp<10.24||d._n;const o0=d.o;d.o+=((near?1:0)-d.o)*Math.min(1,dt*5);if(Math.abs(d.o-o0)<1e-4&&d._set)continue;d._set=1;
  const w=d.w/2;if(d.ax==='x'){d.a.position.x=d.x-w/2-d.o*w*0.95;d.b.position.x=d.x+w/2+d.o*w*0.95;}else{d.a.position.z=d.z-w/2-d.o*w*0.95;d.b.position.z=d.z+w/2+d.o*w*0.95;}}}
function WS(cf){const{x1,x2,z1,z2,th}=cf,H=3.4,X=a=>x2-a,Z=b=>z1+b,W=z2-z1;INDOOR_WS.push({x1,x2,z1,z2});
 const IE=(c,k=0.18)=>new THREE.MeshLambertMaterial({color:c,emissive:new THREE.Color(c).multiplyScalar(k)});
 const IT=(t,k=0.25)=>new THREE.MeshLambertMaterial({map:t,emissive:new THREE.Color(k,k,k),emissiveMap:t});
 const txt=(g,s,x,y,size,col,wt='900',font=FONT)=>{g.font=`${wt} ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
 const goods=(seed,rows=4,bg='#f2f2ef')=>tex(256,256,(g,Wd,Hh)=>{g.fillStyle=bg;g.fillRect(0,0,Wd,Hh);const cs=['#e63946','#f4a261','#2a9d8f','#264653','#e9c46a','#457b9d','#ffffff','#8ab17d','#d62828','#f77f00','#6a4c93','#90be6d','#3a86ff','#ffbe0b'];
  const rh=Hh/rows;for(let r=0;r<rows;r++){const y0=r*rh;g.fillStyle='#c9ced2';g.fillRect(0,y0+rh-6,Wd,6);g.fillStyle='#ffd166';g.fillRect(0,y0+rh-9,Wd,3);let x=3;while(x<Wd-6){const w=7+((x*7+r*13+seed)%12),h=rh*0.45+((x*3+r*5+seed)%Math.floor(rh*0.35));g.fillStyle=cs[(x+r*3+seed)%cs.length];g.fillRect(x,y0+rh-9-h,w,h);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+1,y0+rh-9-h+3,w-2,3);x+=w+2;}}});
 const fl=tex(128,128,(g,Wd,Hh)=>{g.fillStyle='#e9e4da';g.fillRect(0,0,Wd,Hh);g.strokeStyle='#d3ccbe';g.lineWidth=2;for(let i=0;i<=Wd;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,Hh);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(Wd,i);g.stroke();}speckle(g,Wd,Hh,300,['#c9bfae','#f6f2ea'],1.2,.2,.5);},true);fl.repeat.set(7,6);
 boxR(x1,x2,z1,z2,0,0.16,new THREE.MeshLambertMaterial({map:fl,emissive:0x2a2824}),{cast:false});walkRects.unshift([x1,z1,x2+0.1,z2,0.16]);
 const WALL=IE('#f3efe8',0.25);
 boxR(x1-0.3,x1,z1,z2,0,H,WALL,{col:1,block:1,cast:false});boxR(x1-0.3,x2,z1-0.3,z1,0,H,WALL,{col:1,block:1,cast:false});boxR(x1-0.3,x2,z2,z2+0.3,0,H,WALL,{col:1,block:1,cast:false});
 boxR(x1,x2+0.2,z1-0.3,z2+0.3,H,0.12,IE('#fbfaf7',0.4),{block:1,cast:false});if(cf.xb<x1-0.3)boxR(cf.xb,x1-0.3,z1-0.3,z2+0.3,0,H,M('#a8a49b'),{col:1,block:1});
 const band=tex(256,16,(g,Wd,Hh)=>{g.fillStyle=th.c2;g.fillRect(0,0,Wd,8);g.fillStyle=th.c1;g.fillRect(0,8,Wd,8);},true);
 for(const[x,z,w,ry]of[[x1+0.02,(z1+z2)/2,W,Math.PI/2],[(x1+x2)/2,z1+0.02,x2-x1,0],[(x1+x2)/2,z2-0.02,x2-x1,Math.PI]])vplane(x,2.95,z,w,0.22,IT(band,0.45),ry);
 for(const x of[x1+2.2,x1+6,x1+10])for(const z of[z1+2.5,(z1+z2)/2,z2-2.5])boxR(x-0.6,x+0.6,z-0.3,z+0.3,H-0.04,0.03,new THREE.MeshBasicMaterial({color:'#fffdf4'}),{cast:false});
 addLight(x1+5,3,(z1+z2)/2,'#fff6e6',10,'shop');addLight(x2-3,3,(z1+z2)/2,'#fff6e6',8,'shop');
 // 正面：低牆＋玻璃＋自動門
 const DZ1=Z(cf.door[0]),DZ2=Z(cf.door[1]),GL=new THREE.MeshLambertMaterial({color:'#cfe8f2',transparent:true,opacity:0.22,depthWrite:false}),FR=IE('#dcdcd8',0.2),TL=M(cf.tile||'#e2d8c4');
 for(const[a,b]of[[z1,DZ1],[DZ2,z2]]){boxR(x2-0.15,x2,a,b,0,0.45,TL,{col:1,cast:false});boxR(x2-0.08,x2-0.04,a,b,0.45,2.55,GL,{col:1,cast:false});}
 boxR(x2-0.08,x2-0.04,DZ1,DZ2,2.5,0.5,GL,{cast:false});
 for(const z of[z1,Z(2.8),Z(5.2),DZ1,DZ2,Z(10.4),z2])boxR(x2-0.12,x2,z-0.07,z+0.07,0,3.0,FR,{cast:false});boxR(x2-0.12,x2,z1,z2,2.95,0.08,FR,{cast:false});
 {const dw=DZ2-DZ1,DM=new THREE.MeshLambertMaterial({color:'#d6ecf4',transparent:true,opacity:0.3,depthWrite:false});const mk=()=>{const g=new THREE.Group();const p=new THREE.Mesh(new THREE.BoxGeometry(0.03,2.3,dw/2),DM);g.add(p);const f=new THREE.Mesh(new THREE.BoxGeometry(0.05,2.34,0.05),FR);f.position.z=dw/4;g.add(f);const f2=f.clone();f2.position.z=-dw/4;g.add(f2);g.position.set(x2-0.06,1.32,0);scene.add(g);return g;};
  const a=mk(),b=mk();AUTODOORS.push({a,b,x:x2,z:(DZ1+DZ2)/2,w:dw,o:0});boxR(x2-0.14,x2-0.02,DZ1,DZ2,2.47,0.12,IE('#9aa0a6'),{cast:false});}
 {const mt=tex(128,64,(g,Wd,Hh)=>{g.fillStyle='#2b2b2e';g.fillRect(0,0,Wd,Hh);g.strokeStyle='#555';g.strokeRect(4,4,Wd-8,Hh-8);txt(g,'WELCOME',Wd/2,Hh/2,18,'#cfcfcf','800','sans-serif');},false);flat(X(0.8),(DZ1+DZ2)/2,1.4,1.8,PAINT('#fff',{map:mt,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),0.165,Math.PI/2);}
 for(const p of cf.posters||[]){const[zo,y,w,h,bg,t1,t2,fg='#fff']=p;const t=tex(128,Math.round(128*h/w),(g,Wd,Hh)=>{g.fillStyle=bg;g.fillRect(0,0,Wd,Hh);txt(g,t1,Wd/2,Hh*0.32,Math.min(30,Wd/t1.length*1.1),fg);g.font=`700 12px ${FONT}`;g.fillStyle=fg;g.textAlign='center';g.fillText(t2,Wd/2,Hh*0.7);},false);
  vplane(x2+0.01,y,Z(zo),w,h,IT(t,0.5),Math.PI/2);vplane(x2-0.13,y,Z(zo),w,h,IT(t,0.5),-Math.PI/2);}
 // 櫃檯
 const CT=IE('#f4f4f1',0.3);boxR(X(6.8),X(1.6),Z(1.8),Z(2.6),0.16,0.95,[CT,CT,IE('#d8c8ae'),CT,CT,CT],{col:1,cast:false});vplane(X(4.2),0.5,Z(2.62),5.2,0.18,IT(band,0.45),0);
 {const q=tex(256,32,(g,Wd,Hh)=>{g.fillStyle='#f4f4f1';g.fillRect(0,0,Wd,Hh);txt(g,'請在此排隊 PLEASE QUEUE HERE',Wd/2,Hh/2,15,'#5a6b78','700');},false);flat(X(2.6),Z(3.6),2.6,0.4,PAINT('#fff',{map:q,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),0.165,0);}
 boxR(X(3.6),X(3.0),Z(2.0),Z(2.4),1.11,0.08,IE('#222'),{cast:false});boxR(X(3.55),X(3.05),Z(2.05),Z(2.15),1.19,0.32,IE('#1c2a33',0.6),{cast:false});
 {const cm=tex(128,160,(g,Wd,Hh)=>{g.fillStyle=th.cafe[2];g.fillRect(0,0,Wd,Hh);txt(g,th.cafe[0],Wd/2,28,22,'#ffe9a8');txt(g,th.cafe[1],Wd/2,54,13,'#ffe9a8','700','sans-serif');g.fillStyle='#7fd3e6';g.fillRect(24,72,80,22);txt(g,'美式 / 拿鐵',Wd/2,83,11,th.cafe[2],'800');g.fillStyle='#1a1a1a';g.fillRect(20,104,88,52);},false);
  const cb=IE(th.cafe[2]);boxR(X(6.3),X(5.5),Z(1.9),Z(2.5),1.11,1.0,[cb,cb,cb,cb,IT(cm,0.5),cb],{cast:false});}
 cyl(X(4.7),1.11,Z(2.2),0.24,0.22,0.22,IE('#9aa0a6'),16);cyl(X(4.7),1.33,Z(2.2),0.22,0.22,0.02,IE('#6b3e1e',0.3),16);cyl(X(2.2),1.11,Z(2.2),0.18,0.16,0.2,IE('#7a5a3a'),14);
 {const p=tex(128,96,(g,Wd,Hh)=>{g.fillStyle='#7a2a1e';g.fillRect(0,0,Wd,Hh);txt(g,'茶葉蛋',Wd/2,34,26,'#fff');txt(g,'一顆13元',Wd/2,70,14,'#ffe9a8','700');},false);vplane(X(2.2),1.75,Z(2.25),0.6,0.45,IT(p,0.4),0);}
 boxR(X(7.4),X(0.6),z1,z1+0.5,0.16,2.6,[IE('#2a2a2c'),IE('#2a2a2c'),IE('#222'),IE('#222'),IT(goods(55+(cf.seed||0),5,'#2a2a2c'),0.4),IE('#222')],{col:1,cast:false});
 const clerk=makeChibi({indoor:true,shirt:th.uni,pants:'#2d3142',lower:'long',style:'short',hair:'#1d1712',shadow:false});clerk.g.position.set(X(4.0),0.16,Z(1.1));clerk.g.rotation.y=0;scene.add(clerk.g);
 // 冷藏飲料牆
 const fridge=tex(256,256,(g,Wd,Hh)=>{g.fillStyle='#dfe9ef';g.fillRect(0,0,Wd,Hh);const cs=['#e63946','#2a9d8f','#f4a261','#ffffff','#3a86ff','#90be6d','#8b5e34','#f1faee'];for(let r=0;r<5;r++){const y0=12+r*48;g.fillStyle='#9aa7b0';g.fillRect(0,y0+40,Wd,3);for(let x=6;x<Wd-10;x+=16){g.fillStyle=cs[(x/16+r+(cf.seed||0))%cs.length|0];g.fillRect(x,y0+6,11,34);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+2,y0+8,3,30);}}g.strokeStyle='#2b2b2e';g.lineWidth=6;for(let x=0;x<=Wd;x+=Wd/3){g.beginPath();g.moveTo(x,0);g.lineTo(x,Hh);g.stroke();}},true);fridge.repeat.set(3,1);
 boxR(x1,x1+0.8,z1+0.6,z2-0.6,0.16,2.3,[IT(fridge,0.6),IE('#2b2b2e'),IE('#2b2b2e'),IE('#2b2b2e'),IE('#2b2b2e'),IE('#2b2b2e')],{col:1,cast:false,tu:1,tv:1});
 {const s=tex(512,48,(g,Wd,Hh)=>{g.fillStyle=th.c1;g.fillRect(0,0,Wd,Hh);txt(g,th.fridge,Wd/2,Hh/2,28,'#fff');},false);vplane(x1+0.82,2.65,(z1+z2)/2,W-1.4,0.36,IT(s,0.6),Math.PI/2);}
 // 貨架、吊牌
 for(const[zo,seed]of[[4.8,3],[8.2,9]]){const G=IT(goods(seed+(cf.seed||0)),0.35);boxR(X(11),X(5),Z(zo)-0.4,Z(zo)+0.4,0.16,1.55,[IE('#e8e8e4'),IE('#e8e8e4'),IE('#dcdcd8'),IE('#ccc'),G,G],{col:1,cast:false,tu:1,tv:1});}
 {const s=tex(256,96,(g,Wd,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,Wd,Hh);g.strokeStyle=th.c1;g.lineWidth=6;g.strokeRect(3,3,Wd-6,Hh-6);txt(g,'日用品',Wd/2-30,Hh/2,40,th.c1);txt(g,'DAILY',Wd/2+80,Hh/2+4,18,th.c1,'800','sans-serif');},false);const m=IT(s,0.5);
  boxR(X(8.02),X(7.98),Z(8.15),Z(8.25),2.5,0.9,M('#999'),{cast:false});vplane(X(8),2.35,Z(8.25),1.4,0.52,m,0);vplane(X(8),2.35,Z(8.15),1.4,0.52,m,Math.PI);}
 // 窗邊座位、ATM、機台、霜淇淋機
 boxR(X(0.75),X(0.2),Z(9.8),z2-0.4,0.98,0.06,IE('#f2f0ec',0.3),{cast:false});boxR(X(0.4),X(0.3),Z(9.8),z2-0.4,0.16,0.82,IE('#d8d6d0'),{cast:false});
 for(const zo of[10.2,11.0])cyl(X(1.15),0.16,Z(zo),0.04,0.04,0.55,IE('#888'),6),cyl(X(1.15),0.71,Z(zo),0.2,0.2,0.06,IE(th.stool||'#2f74c9',0.3),12);
 const atm=tex(64,128,(g,Wd,Hh)=>{g.fillStyle='#2d3e50';g.fillRect(0,0,Wd,Hh);g.fillStyle='#7fd3e6';g.fillRect(10,20,44,30);txt(g,'ATM',32,74,16,'#fff','800','sans-serif');txt(g,'提款機',32,96,11,'#fff','700');},false);
 boxR(x1+0.8,x1+1.6,z2-0.8,z2,0.16,1.7,[IE('#2d3e50'),IE('#2d3e50'),IE('#2d3e50'),IE('#2d3e50'),IE('#2d3e50'),IT(atm,0.5)],{col:1,cast:false});
 const kp=tex(64,128,(g,Wd,Hh)=>{g.fillStyle='#f2f2ef';g.fillRect(0,0,Wd,Hh);g.fillStyle=th.c1;g.fillRect(0,0,Wd,22);txt(g,th.kiosk,32,11,11,'#fff','800','sans-serif');g.fillStyle='#bfe6f4';g.fillRect(10,30,44,34);},false);
 boxR(x1+2,x1+2.7,z2-0.7,z2,0.16,1.45,[IE('#f2f2ef'),IE('#f2f2ef'),IE('#f2f2ef'),IE('#f2f2ef'),IE('#f2f2ef'),IT(kp,0.5)],{col:1,cast:false});
 boxR(x1+3.8,x1+4.5,z2-0.7,z2,0.16,1.4,IE('#f4f4f4'),{col:1,cast:false});{const t=tex(64,64,(g,Wd,Hh)=>{g.fillStyle='#ffd6e0';g.fillRect(0,0,Wd,Hh);txt(g,'霜淇淋',Wd/2,Hh/2,14,'#c2185b');},false);vplane(x1+4.15,1.2,z2-0.71,0.6,0.5,IT(t,0.5),Math.PI);}
 // 外招牌
 const SG=tex(1024,64,cf.sign,false);boxR(x2-0.1,x2+0.35,z1-0.3,z2+0.3,cf.signY||3.0,cf.signH||0.85,[IT(SG,0.7),IE('#fff'),IE('#e8e8e8'),IE('#ccc'),IE('#fff'),IE('#fff')],{cast:true});
 // 互動
 addInteract(X(4.2),Z(3.4),1.6,`${th.short} 櫃檯（買東西）`,()=>openShop(cf.st||STORES[cf.store]));
 for(const[x,z,lab,n,p]of[[x1+1.4,(z1+z2)/2,...cf.picks[0]],[X(8),Z(6.5),...cf.picks[1]],[X(8),Z(9.9),...cf.picks[2]]])addInteract(x,z,1.4,`拿 ${lab} NT$${p}`,()=>buy(n,p,'item'));
 return{IE,IT,txt};}
// V65：門朝 -x（往西）的 WS 便利商店：用鏡像蓋（文字不會反過來）
function WSM(cf){const m=(cf.x1+cf.x2)/2,MX=x=>2*m-x;const o={boxR,vplane,flat,cyl,addLight,addInteract};
 const nS=scene.children.length,nA=AUTODOORS.length,nI=INDOOR_WS.length;
 boxR=(x1,x2,z1,z2,y,hh,mat,op={})=>{if(Array.isArray(mat)){mat=mat.slice();const t=mat[0];mat[0]=mat[1];mat[1]=t;}return o.boxR(MX(x2),MX(x1),z1,z2,y,hh,mat,op);};
 vplane=(x,y,z,w,hh,mat,ry,pa)=>o.vplane(MX(x),y,z,w,hh,mat,-ry,pa);flat=(cx,cz,w,d,mat,y,ry=0,pa)=>o.flat(MX(cx),cz,w,d,mat,y,-ry,pa);
 cyl=(x,...a)=>o.cyl(MX(x),...a);addLight=(x,...a)=>o.addLight(MX(x),...a);addInteract=(x,...a)=>o.addInteract(MX(x),...a);
 let r;try{r=WS(cf);}finally{boxR=o.boxR;vplane=o.vplane;flat=o.flat;cyl=o.cyl;addLight=o.addLight;addInteract=o.addInteract;}
 for(let i=nS;i<scene.children.length;i++){const g=scene.children[i];g.position.x=MX(g.position.x);g.rotation.y=-g.rotation.y;}
 for(let i=nA;i<AUTODOORS.length;i++)AUTODOORS[i].x=MX(AUTODOORS[i].x);
 for(let i=nI;i<INDOOR_WS.length;i++){const q=INDOOR_WS[i],a=MX(q.x2)-0.2,b=MX(q.x1)-0.2;q.x1=a;q.x2=b;}
 const wr=walkRects.find(w=>w[0]===cf.x1&&w[1]===cf.z1&&w[4]===0.16);if(wr){const a=MX(wr[2]),b=MX(wr[0]);wr[0]=a;wr[2]=b;}
 return r;}
// ===== 407 仁義街「FamilyMark 全佳」（富華街口）=====
{const x1=-23.6,x2=-9.6,z1=-37.2,z2=-25.2,BL='#0a74c9',GR='#16a34a',H=3.4;
 const U=WS({x1,x2,z1,z2,xb:-27,door:[7,9],store:0,seed:0,th:{c1:BL,c2:GR,uni:'#1e88d8',short:'FamilyMark',fridge:'冷藏飲料  COLD DRINKS',cafe:['來杯咖啡',"Let's Kafe",'#0f5132'],kiosk:'FamiPod'},
  posters:[[1.6,1.6,0.9,1.3,'#2f7fd1','霜淇淋','北海道牛奶'],[4.0,2.1,0.8,0.8,'#1e6fb8','集點送','滿100元送1點'],[10.0,2.0,0.8,1.0,'#178a46','第2杯半價',"Let's Kafe"]],
  picks:[['冰麥茶','冰麥茶',25],['洋芋片','洋芋片',35],['鮮豆漿','鮮豆漿',22]],
  sign:(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle=GR;g.fillRect(0,0,W,16);g.fillStyle=BL;g.fillRect(0,Hh-8,W,8);g.fillStyle=BL;g.fillRect(W*0.36,24,22,10);g.fillStyle=GR;g.fillRect(W*0.36,36,22,10);
   g.font=`900 30px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=BL;g.fillText('FamilyMark',W*0.47,36);g.font=`900 20px ${FONT}`;g.fillStyle=GR;g.fillText('全佳便利商店',W*0.63,36);}});
 const{IE,txt}=U;
 const up=(W_m,H_m,kind)=>{const[m,e]=tex2(512,Math.round(512*H_m/W_m),(g,e,W,Hh)=>{const s=Hh/H_m;g.fillStyle=kind?'#d8ccb4':'#cfc3aa';g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=7){g.fillStyle='rgba(120,105,85,.18)';g.fillRect(0,y,W,1);}
  for(let f=0;f<Math.round(H_m/3.1);f++){const y=Hh-(f+1)*3.1*s;const n=kind?2:3;for(let k=0;k<n;k++){const ww=W/n-50,x=25+k*W/n;glassFill(g,x,y+20,ww,3.1*s-56);if(rnd()<.4){e.fillStyle='#ffd9a0';e.fillRect(x+3,y+23,ww-6,3.1*s-62);}
   g.strokeStyle='#e8e2d4';g.lineWidth=2;for(let i=x;i<x+ww;i+=7){g.beginPath();g.moveTo(i,y+14);g.lineTo(i,y+3.1*s-30);g.stroke();}if(rnd()<.5){g.fillStyle='#ecebe6';g.fillRect(x+ww-34,y+3.1*s-44,30,20);}}
   g.fillStyle='#bdb19a';g.fillRect(0,y+3.1*s-12,W,10);}stains(g,W,Hh,12,.12);});return nightEmi(TM(m,{emissiveMap:e}),0.42);};
 const UA=up(5.8,9.3,0),UB=up(6.2,6.2,1),SIDE=M('#bfb6a2');
 boxR(-27,x2,z2-5.8+0.3,z2+0.3,H+0.1,9.3,[UA,SIDE,M('#6f6d68'),MAT_CEIL,SIDE,SIDE],{col:0,block:1});
 boxR(-27,x2,z1-0.3,z1+5.6,H+0.1,6.2,[UB,SIDE,M('#6f6d68'),MAT_CEIL,SIDE,UB],{block:1});prismRoof(-27,x2+0.3,z1-0.4,z1+5.7,H+6.3,1.6,false,M('#7a6a5a'));
 for(const z of[-27,-29.5])boxR(x2,x2+0.55,z-1,z+1,H+0.6,1.8,MAT_CAGE,{cast:false});
 {cyl(-8.4,0.15,-38.4,0.1,0.1,7.4,M('#2b2b2e'),8);const ps=tex(256,256,(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle=GR;g.fillRect(0,0,W,70);g.fillStyle=BL;g.fillRect(0,Hh-30,W,30);txt(g,'FamilyMark',W/2,140,40,BL,'900','sans-serif');txt(g,'全佳',W/2,190,30,GR);},false);
  const pm=new THREE.MeshLambertMaterial({map:ps,emissive:0x444444});boxR(-8.6,-8.2,-39.2,-37.6,5.4,1.6,[pm,pm,IE('#eee'),IE('#eee'),pm,pm],{cast:false});addLight(-7.6,6,-38.4,'#f2fbff',5,'sign');}
 sidewalk(x2,z1-0.3,-9,z2+0.3,'paver');
 for(let i=0;i<4;i++)decorScooter(-9.6,-24.4+i*0.9,Math.PI/2+R(-0.15,0.15));
 for(let i=0;i<3;i++)decorBike(-8.4+i*.15,-36.2+i*.6,Math.PI/2+.3,.9);
 for(const z of[-31.4,-27.2]){const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(-8.9,0.5,z);S.add(c);}
 {const gm=tex(64,96,(g,W,Hh)=>{g.fillStyle='#7ccf3a';g.fillRect(0,0,W,Hh);for(let r=0;r<3;r++)for(let k=0;k<2;k++){g.fillStyle='#e9f7d8';g.fillRect(6+k*30,8+r*30,22,22);g.fillStyle=pick(['#e63946','#3a86ff','#ffbe0b']);g.beginPath();g.arc(17+k*30,19+r*30,7,0,7);g.fill();}},false);
  const gmM=new THREE.MeshLambertMaterial({map:gm,emissive:0x222222});boxR(-9.3,-8.7,-33.9,-32.6,0.15,1.05,[gmM,IE('#7ccf3a'),IE('#7ccf3a'),IE('#7ccf3a'),IE('#7ccf3a'),IE('#7ccf3a')],{col:1,cast:false});}
}

// ===== 真實車款（沿用元鈦科技樹林廠 cars/real/*.b64.txt）：鏡頭 48m 內最近 14 台換成真車模型，其餘保留方塊車 =====
const REAL_CARS={altis:{L:4.63,paint:/^body$/i},cross:{L:4.46,paint:/CarPai/i},rav4:{L:4.6,paint:null},modely:{L:4.75,paint:/carpaint/i},bmw330:{L:4.71,paint:/3erg20_paint/i,flip:1},x5:{L:4.92,paint:/carpaint/i}};
// V55: BMW 330 GLB shows damaged-looking faces on iPad; keep source
// for future repairs, but exclude it from randomized traffic for now.
const CARRIG={t:0,max:14,range:48,pool:['altis','cross','rav4','modely','x5','altis','cross','rav4'],scn:{},load:{},paint:{},flip:0};
// V57: 車模型簡化後車身凹凸破圖 → 把同位置頂點的法線平均（保留硬邊），讓車殼看起來平順
function carSmoothN(g){const p=g.attributes.position,n=g.attributes.normal;if(!n||g.userData.sm)return;g.userData.sm=1;const N=p.count,key=new Map(),acc=[],v=new THREE.Vector3(),o=new THREE.Vector3();
 const idx=new Int32Array(N);for(let i=0;i<N;i++){const k=Math.round(p.getX(i)*2e3)+','+Math.round(p.getY(i)*2e3)+','+Math.round(p.getZ(i)*2e3);let a=key.get(k);if(a===undefined){a=acc.length/3;key.set(k,a);acc.push(0,0,0);}idx[i]=a;}
 const I=g.index?g.index.array:null,T=I?I.length:N,A=new THREE.Vector3(),B=new THREE.Vector3(),C=new THREE.Vector3();
 for(let t=0;t<T;t+=3){const i0=I?I[t]:t,i1=I?I[t+1]:t+1,i2=I?I[t+2]:t+2;A.fromBufferAttribute(p,i0);B.fromBufferAttribute(p,i1);C.fromBufferAttribute(p,i2);C.sub(B);A.sub(B);C.cross(A);for(const i of[i0,i1,i2]){const k=idx[i]*3;acc[k]+=C.x;acc[k+1]+=C.y;acc[k+2]+=C.z;}}
 const out=new Float32Array(N*3);for(let i=0;i<N;i++){const k=idx[i]*3;o.fromBufferAttribute(n,i).normalize();v.set(acc[k],acc[k+1],acc[k+2]).normalize();if(v.dot(o)<0)v.negate();if(!(v.dot(o)>=0.7))v.copy(o);out[i*3]=v.x;out[i*3+1]=v.y;out[i*3+2]=v.z;}
 g.setAttribute('normal',new THREE.BufferAttribute(out,3));}
function carGet(n){if(CARRIG.scn[n])return CARRIG.scn[n];if(CARRIG.load[n])return null;
 if(!THREE.GLTFLoader||!window.MeshoptDecoder){CARRIG.load[n]='fail';return null;}
 CARRIG.load[n]=fetch('cars/real/'+n+'.b64.txt').then(r=>{if(!r.ok)throw r.status;return r.text();}).then(t=>new Promise((res,rej)=>{const b=atob(t.trim()),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);const L=new THREE.GLTFLoader();L.setMeshoptDecoder(MeshoptDecoder);L.parse(u.buffer,'',g=>res(g.scene),rej);}))
  .then(s=>{s.traverse(o=>{if(!o.isMesh)return;try{carSmoothN(o.geometry);}catch(_){}o.castShadow=true;const ms=Array.isArray(o.material)?o.material:[o.material];for(const m of ms){if(/light|lamp|lens|reflector|emiss|red_s|badge|logo|chrome|mirror/i.test(m.name||'')){m.polygonOffset=true;m.polygonOffsetFactor=-1;m.polygonOffsetUnits=-2;}if(m.metalness!==undefined)m.metalness=Math.min(m.metalness,0.35);if(m.roughness!==undefined)m.roughness=Math.max(m.roughness,0.3);}});CARRIG.scn[n]=s;})
  .catch(e=>{console.warn('car model',n,e);CARRIG.load[n]='fail';});return null;}
function carBuild(c){let h=0;const s=String(c.col)+(c.idx||0);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;
 const n=c.taxi?'altis':CARRIG.pool[Math.abs(h)%CARRIG.pool.length];const scn=carGet(n);if(!scn)return CARRIG.load[n]==='fail'?(c.G=false,false):false;
 const S=REAL_CARS[n],o=scn.clone(true),G=new THREE.Group();G.add(o);let bb=new THREE.Box3().setFromObject(o),sz=bb.getSize(new THREE.Vector3());if(sz.x>sz.z)o.rotation.y=Math.PI/2;if(S.flip)o.rotation.y+=Math.PI;if(CARRIG.flip)o.rotation.y+=Math.PI;
 bb=new THREE.Box3().setFromObject(G);sz=bb.getSize(new THREE.Vector3());G.scale.setScalar(S.L/sz.z);bb=new THREE.Box3().setFromObject(G);const ce=bb.getCenter(new THREE.Vector3());G.position.set(-ce.x,-bb.min.y,-ce.z);
 const hex=c.taxi?'#f2c200':c.col;if(S.paint&&hex){o.traverse(m=>{if(!m.isMesh)return;const mats=Array.isArray(m.material)?m.material:[m.material];const nm=mats.map(mt=>{if(!S.paint.test(mt.name||''))return mt;const k=n+mt.name+hex;if(!CARRIG.paint[k]){const c2=mt.clone();c2.map=null;c2.color.set(hex);c2.metalness=0.3;c2.roughness=0.35;CARRIG.paint[k]=c2;}return CARRIG.paint[k];});m.material=Array.isArray(m.material)?nm:nm[0];});}
 const W=new THREE.Group();W.add(G);W.visible=false;c.g.add(W);c.G=W;return true;}
function carRigUpdate(dt,camP){CARRIG.t-=dt;if(CARRIG.t>0)return;CARRIG.t=0.4;const L=window.CARLIST||[];const cand=[];
 L.forEach((c,i)=>{c.idx=i;if(c.G===false){c.d=1e9;return;}if(!chOnStage(c)){c.d=1e9;}else{c.g.getWorldPosition(_wp);const d=Math.hypot(_wp.x-camP.x,_wp.z-camP.z);c.d=isFinite(d)?d:1e9;}if(c.d<CARRIG.range)cand.push(c);});
 cand.sort((a,b)=>a.d-b.d);const want=new Set(cand.slice(0,CARRIG.max));let built=0;
 for(const c of L){const w=want.has(c);if(w&&!c.G&&c.G!==false&&built<1){if(carBuild(c))built++;}const on=w&&!!c.G;if(on!==!!c.on){c.on=on;if(c.G)c.G.visible=on;for(const b of c.box)b.visible=false;}}}


// ===== 可直接走進去的小店（通用）：SHOPIN(cf) 店內、玻璃門面、自動門、招牌、店員、櫃檯購物；face:'px' 門面朝仁義街（+x）、'pz' 門面朝巷子（+z）=====
window.EXTRA_ITEMS=window.EXTRA_ITEMS||{};
const SH_IE=(c,k=0.18)=>new THREE.MeshLambertMaterial({color:c,emissive:new THREE.Color(c).multiplyScalar(k)});
const SH_IT=(t,k=0.25)=>new THREE.MeshLambertMaterial({map:t,emissive:new THREE.Color(k,k,k),emissiveMap:t});
const SH_TXT=(g,s,x,y,size,col,wt='900',font=FONT)=>{g.font=`${wt} ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
function SH_GOODS(seed,rows=4,bg='#f2f2ef',cs){cs=cs||['#e63946','#f4a261','#2a9d8f','#264653','#e9c46a','#457b9d','#ffffff','#8ab17d','#d62828','#f77f00','#6a4c93','#90be6d','#3a86ff','#ffbe0b'];return tex(256,256,(g,Wd,Hh)=>{g.fillStyle=bg;g.fillRect(0,0,Wd,Hh);
 const rh=Hh/rows;for(let r=0;r<rows;r++){const y0=r*rh;g.fillStyle='#b9bec2';g.fillRect(0,y0+rh-6,Wd,6);let x=3;while(x<Wd-6){const w=7+((x*7+r*13+seed)%12),h=rh*0.45+((x*3+r*5+seed)%Math.floor(rh*0.35));g.fillStyle=cs[(x+r*3+seed)%cs.length];g.fillRect(x,y0+rh-6-h,w,h);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x+1,y0+rh-6-h+3,w-2,3);x+=w+2;}}});}
function SHOPIN(cf){const _ST=cf.th&&(window.SHOP_STYLE||{})[cf.th.key];if(_ST&&_ST.cf){Object.assign(cf,_ST.cf);if(_ST.cf.name)cf.th.name=_ST.cf.name;}const{x1,x2,z1,z2}=cf,H=cf.H||3.4,FC=cf.face||'px',PX=FC[1]==='x',NEG=FC[0]==='n';const FL=FC==='px'?x2:FC==='nx'?x1:FC==='pz'?z2:z1,FI={px:0,nx:1,pz:4,nz:5}[FC],U0=PX?z1:x1,UL=PX?z2-z1:x2-x1,DL=PX?x2-x1:z2-z1;
 const W=(u,d)=>{const dd=NEG?FL+d:FL-d;return PX?[dd,U0+u]:[U0+u,dd];};
 const B=(u1,u2,d1,d2,y,h,mat,o={})=>{const a=W(u1,d1),b=W(u2,d2);boxR(Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1]),y,h,mat,Object.assign({cast:false},o));};
 const RO={px:Math.PI/2,pz:0,nx:-Math.PI/2,nz:Math.PI}[FC],RU=PX?0:Math.PI/2;
 const P=(u,y,d,w,h,mat,ry)=>{const p=W(u,d);vplane(p[0],y,p[1],w,h,mat,ry);};
 const C=(u,y,d,rt,rb,h,mat,seg)=>{const p=W(u,d);return cyl(p[0],y,p[1],rt,rb,h,mat,seg||12);};
 INDOOR_WS.push({x1,x2,z1,z2});
 const wall=SH_IE(cf.wall||'#f3efe8',0.25),outer=cf.outer||M('#a8a49b');
 const fl=tex(128,128,cf.floorDraw||((g,Wd,Hh)=>{g.fillStyle=cf.floor||'#e9e4da';g.fillRect(0,0,Wd,Hh);g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=2;for(let i=0;i<=Wd;i+=64){g.beginPath();g.moveTo(i,0);g.lineTo(i,Hh);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(Wd,i);g.stroke();}speckle(g,Wd,Hh,300,['#00000022','#ffffff33'],1.2,.2,.5);}),true);fl.repeat.set(Math.max(1,(x2-x1)/2),Math.max(1,(z2-z1)/2));
 boxR(x1,x2,z1,z2,0,0.16,new THREE.MeshLambertMaterial({map:fl,emissive:0x2a2824}),{cast:false});walkRects.unshift([x1-0.05,z1-0.05,x2+0.05,z2+0.05,0.16]);
 const arr=(inner)=>{const a=[outer,outer,outer,outer,outer,outer];a[inner]=wall;return a;};
 if(!cf.noW0)B(-0.3,0,-0.1,DL+0.3,0,H,arr(PX?4:0),{col:1,block:1});if(!cf.noW1)B(UL,UL+0.3,-0.1,DL+0.3,0,H,arr(PX?5:1),{col:1,block:1});
 if(!cf.sign)B(-0.3,UL+0.3,-0.02,0.12,3.0,H+0.14-3.0,cf.headerMat||outer);B(0,UL,DL,DL+0.3,0,H,arr(FI),{col:1,block:1});
 B(-0.3,UL+0.3,-0.2,DL+0.3,H,0.14,SH_IE(cf.ceil||'#fbfaf7',0.35),{block:1});
 for(let u=1.6;u<UL-0.8;u+=2.6)for(let d=1.4;d<DL-0.6;d+=2.8)B(u-0.5,u+0.5,d-0.25,d+0.25,H-0.04,0.03,new THREE.MeshBasicMaterial({color:cf.lamp||'#fff6e4'}));
 {const p=W(UL/2,DL/2);addLight(p[0],3,p[1],cf.lampCol||'#fff1dc',Math.max(8,UL),'shop');}
 // 門面：矮牆＋玻璃＋自動門
 const D0=cf.door[0],D1=cf.door[1],GL=new THREE.MeshLambertMaterial({color:'#cfe8f2',transparent:true,opacity:0.2,depthWrite:false}),FR=SH_IE(cf.frame||'#cfd0cc',0.2),TL=M(cf.tile||'#d8cfbe');
 for(const[a,b]of[[0,D0],[D1,UL]]){if(b-a<0.05)continue;B(a,b,0,0.15,0,0.45,TL,{col:1});B(a,b,0.04,0.08,0.45,2.55,GL,{col:1});}
 B(D0,D1,0.04,0.08,2.5,0.5,GL);for(const u of[0,D0,D1,UL,...(cf.mull||[])])B(u-0.06,u+0.06,0,0.12,0,3.0,FR);B(0,UL,0,0.12,2.95,0.08,FR);
 {const dw=D1-D0,DM=new THREE.MeshLambertMaterial({color:'#d6ecf4',transparent:true,opacity:0.3,depthWrite:false});const c0=W((D0+D1)/2,0.06);
  const mk=()=>{const g=new THREE.Group();const p=new THREE.Mesh(PX?new THREE.BoxGeometry(0.03,2.3,dw/2):new THREE.BoxGeometry(dw/2,2.3,0.03),DM);g.add(p);for(const s of[-1,1]){const f=new THREE.Mesh(new THREE.BoxGeometry(0.05,2.34,0.05),FR);if(PX)f.position.z=s*dw/4;else f.position.x=s*dw/4;g.add(f);}g.position.set(c0[0],1.32,c0[1]);scene.add(g);return g;};
  AUTODOORS.push({a:mk(),b:mk(),x:c0[0],z:c0[1],w:dw,o:0,ax:PX?'z':'x'});B(D0,D1,0.02,0.14,2.47,0.12,SH_IE('#9aa0a6'));}
 // 招牌
 if(cf.sign){const t=tex(1024,96,cf.sign,false);const m=SH_IT(t,0.6),pl=SH_IE(cf.signSide||'#ddd');const a=[pl,pl,pl,pl,pl,pl];a[FI]=m;B(-0.3,UL+0.3,-0.45,0.1,3.0,0.85,a,{cast:true});}
 for(const p of cf.posters||[]){const[u,y,w,h,bg,t1,t2,fg='#fff']=p;const t=tex(128,Math.round(128*h/w),(g,Wd,Hh)=>{g.fillStyle=bg;g.fillRect(0,0,Wd,Hh);SH_TXT(g,t1,Wd/2,Hh*0.34,Math.min(30,Wd/t1.length*1.1),fg);g.font=`700 12px ${FONT}`;g.fillStyle=fg;g.textAlign='center';g.fillText(t2,Wd/2,Hh*0.72);},false);
  P(u,y,-0.01,w,h,SH_IT(t,0.5),RO);P(u,y,0.13,w,h,SH_IT(t,0.5),RO+Math.PI);}
 // 櫃檯、店員、價目表
 const cu=cf.counterU||[UL*0.5,UL-0.5],cd=cf.counterD||DL-2.2,CT=SH_IE(cf.counter||'#f4f2ee',0.3);B(cu[0],cu[1],cd,cd+0.7,0.16,0.95,CT,{col:1});B(cu[0]-0.03,cu[1]+0.03,cd-0.03,cd+0.73,1.11,0.05,SH_IE(cf.counterTop||'#c9a46a',0.2));
 const ccu=(cu[0]+cu[1])/2;B(ccu+0.4,ccu+0.8,cd+0.2,cd+0.5,1.16,0.08,SH_IE('#222'));B(ccu+0.42,ccu+0.78,cd+0.45,cd+0.5,1.24,0.3,SH_IE('#1c2a33',0.6));
 const clerk=makeChibi({indoor:true,shirt:cf.uni||'#ffffff',pants:'#2d3142',lower:'long',style:'short',hair:'#1d1712',shadow:false});const cp=W(ccu,cd+1.2);clerk.g.position.set(cp[0],0.16,cp[1]);clerk.g.rotation.y=RO;scene.add(clerk.g);
 if(cf.menu){const t=tex(512,192,(g,Wd,Hh)=>{g.fillStyle=cf.menuBg||'#2b2b2e';g.fillRect(0,0,Wd,Hh);g.strokeStyle=cf.th.c1;g.lineWidth=8;g.strokeRect(4,4,Wd-8,Hh-8);SH_TXT(g,cf.th.name,Wd/2,30,30,cf.menuFg||'#fff');
   (window.EXTRA_ITEMS[cf.th.key]||[]).slice(0,6).forEach((it,i)=>{const x=40+(i%2)*Wd/2,y=76+Math.floor(i/2)*40;g.font=`800 22px ${FONT}`;g.textAlign='left';g.fillStyle=cf.menuFg||'#fff';g.fillText(it[1],x,y);g.fillStyle='#f5c451';g.fillText('$'+it[2],x+170,y);});},false);
  P(ccu,2.3,DL-0.02,2.6,1.0,SH_IT(t,0.55),RO);}
 const st={th:cf.th};const ip=W(ccu,cd-0.9);addInteract(ip[0],ip[1],1.5,`${cf.th.name} 櫃檯（${cf.verb||'點餐／購物'}）`,()=>openShop(st));
 const H2={B,P,C,W,UL,DL,RO,RU,PX,NEG,FC,wall};
 // 店內擺設
 const wood=SH_IE(cf.wood||'#a8723f',0.2),blk=SH_IE('#2a2a2a',0.1);
 const table=(u,d,n=4,wd=1.0,dp=0.8)=>{B(u-wd/2,u+wd/2,d-dp/2,d+dp/2,0.86,0.06,wood,{col:1});B(u-0.05,u+0.05,d-0.05,d+0.05,0.16,0.7,blk);
  const seats=[[-wd/2-0.35,0],[wd/2+0.35,0],[0,-dp/2-0.35],[0,dp/2+0.35]].slice(0,n);for(const[du,dd]of seats){C(u+du,0.16,d+dd,0.03,0.03,0.42,blk,6);C(u+du,0.58,d+dd,0.19,0.19,0.05,SH_IE(cf.seat||'#c0392b',0.2));}
  if(cf.pot){C(u,0.92,d,0.2,0.16,0.14,SH_IE('#b9bec2',0.3),14);C(u,1.06,d,0.18,0.18,0.01,SH_IE('#d9a066',0.3),14);}};
 const shelf=(u1,u2,d1,d2,seed,h=1.8)=>{const G=SH_IT(SH_GOODS(seed,h>1.6?5:4,cf.shelfBg||'#f2f2ef',cf.goodsCols),0.35);B(u1,u2,d1,d2,0.16,h,G,{col:1,tu:1,tv:1});};
 if(cf.kind==='food'||cf.kind==='hotpot'||cf.kind==='breakfast'){const tp=cf.tables||[[1.6,2.4],[1.6,4.6],[3.8,2.4],[3.8,4.6]];for(const[u,d]of tp)if(u<UL-0.6&&d<cd-0.6)table(u,d,cf.kind==='hotpot'?4:2);}
 if(cf.kind==='grocery'){shelf(0,0.6,0.8,DL-0.4,3,2.2);shelf(UL-0.6,UL,0.8,cd-0.2,7,2.2);shelf(UL*0.3,UL*0.3+0.8,1.6,DL-3.2,11,1.5);for(let i=0;i<6;i++)B(0.8+R(0,UL*0.4),1.3+R(0,UL*0.4),0.3+R(0,1),0.8+R(0,1),0.16,0.3+R(0,0.3),M(pick(['#c9a46a','#b8935a','#e2c79a'])));}
 if(cf.kind==='pet'){B(1.0,2.4,1.6,2.4,0.9,0.08,SH_IE('#dfe4e8',0.3),{col:1});B(1.65,1.75,1.95,2.05,0.16,0.74,blk);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const u=0.1+i*0.85;B(u,u+0.75,DL-0.8,DL-0.05,0.16+j*0.8,0.7,new THREE.MeshLambertMaterial({color:'#c9ced2',wireframe:true}));}shelf(UL-0.6,UL,0.6,cd-0.3,21,1.6);}
 if(cf.kind==='chicken'){B(cu[0]-0.1,cu[1]+0.1,cd-1.0,cd-0.3,0.16,1.1,SH_IE('#d9d9d6',0.25),{col:1});B(cu[0],cu[1],cd-0.95,cd-0.35,1.26,0.45,new THREE.MeshLambertMaterial({color:'#e8f2f5',transparent:true,opacity:0.35}));
  for(let i=0;i<10;i++){const p=W(cu[0]+0.2+R(0,cu[1]-cu[0]-0.4),cd-0.65+R(-0.2,0.2));const b=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.05,0.12),M(pick(['#c58a3a','#d9a24a','#7ab648','#e9d6a0','#b5562f'])));b.position.set(p[0],1.3,p[1]);S.add(b);}
  B(cu[0]+0.2,cu[0]+1.0,cd+0.05,cd+0.65,1.11,0.25,SH_IE('#8a8f94',0.3));C(cu[0]+0.6,1.36,cd+0.35,0.3,0.3,0.02,SH_IE('#d9a24a',0.4),14);for(const u of[1.2,2.2])C(u,0.16,cd-1.6,0.03,0.03,0.6,blk,6),C(u,0.76,cd-1.6,0.18,0.18,0.05,SH_IE('#c0392b',0.2));}
 if(cf.kind==='breakfast'){B(cu[0],cu[0]+1.2,cd+0.05,cd+0.65,1.11,0.12,SH_IE('#5a5d60',0.2));C(cu[0]+2.0,1.11,cd+0.35,0.15,0.15,0.3,SH_IE('#b9bec2',0.3),12);}
 if(cf.extra)cf.extra(H2);
 {const pk=cf.props||PROP_KEY[cf.th&&cf.th.key];if(_ST&&_ST.deco&&pk&&pk.tt&&!_ST.deco.tt){_ST.deco.tt=pk.tt;}if(_ST&&_ST.deco)STYLE(H2,_ST.deco,cf);if(pk)PROPS(H2,pk.st,cf);}
 return H2;}

// ===== 全家以南到 230 巷（照 Google 街景）：240 號公寓、華廈安全帽、上鮮嚴選涮涮鍋｜93巷｜四間廢棄老房子、新學森文理補習班、7-TEN（可走進去）=====
{const FX=(w,h,draw,k=0.42)=>{const[m,e]=tex2(w,h,draw,false);return nightEmi(TM(m,{emissiveMap:e}),k);};
 const txt=(g,s,x,y,size,col,wt='900',font=FONT)=>{g.font=`${wt} ${size}px ${font}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
 const vtxt=(g,s,x,y0,size,col,step)=>{for(let i=0;i<s.length;i++)txt(g,s[i],x,y0+i*step,size,col);};
 const win=(g,e,x,y,w,h,lit,fr='#e3ddd0')=>{glassFill(g,x,y,w,h);g.strokeStyle=fr;g.lineWidth=3;g.strokeRect(x,y,w,h);if(lit){e.fillStyle=pick(['#ffd9a0','#fff1d0']);e.fillRect(x+2,y+2,w-4,h-4);}};
 const cage=(g,x,y,w,h,col='#d9d6cc')=>{g.strokeStyle=col;g.lineWidth=2;for(let i=x+4;i<x+w;i+=7){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke();}g.lineWidth=3;g.strokeRect(x,y,w,h);g.beginPath();g.moveTo(x,y+h*.5);g.lineTo(x+w,y+h*.5);g.stroke();};
 const shutter=(g,x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h);for(let i=y;i<y+h;i+=5){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x,i,w,2);}};
 const tile=(g,W,H,c1,c2)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.strokeStyle=c2;g.lineWidth=1;for(let y=0;y<H;y+=6){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}};
 const SIDEG=M('#a8a49b'),ROOF=M('#6f6d68'),XB=-27,XF=-9.6;
 const cone=(x,z)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.7,12),M('#f06a2a'));c.position.set(x,0.5,z);S.add(c);const b=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.15,0.1,12),M('#f4f4f0'));b.position.set(x,0.6,z);S.add(b);};
 const car=(x,z,col,suv,ry=Math.PI/2)=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,suv?1.0:0.8,4.5),M(col));b.position.y=suv?0.75:0.6;b.castShadow=true;g.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(1.62,suv?0.8:0.62,suv?3.2:2.4),M('#26323b'));t.position.set(0,suv?1.65:1.3,-0.2);g.add(t);
  for(const[dx,dz]of[[-0.85,1.4],[0.85,1.4],[-0.85,-1.4],[0.85,-1.4]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.25,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.34,dz);g.add(w);}
  g.position.set(x,0.15,z);g.rotation.y=ry;scene.add(g);regCar(g,col);addCol(x-2.3,z-0.9,x+2.3,z+0.9);};
 const bld=(z1,z2,H,F,side,opts={})=>{boxR(XB,XF,z1,z2,0,H,[F,SIDEG,ROOF,MAT_CEIL,side||SIDEG,side||SIDEG],{col:1,block:1,map:opts.map||'#a8a49b'});sidewalk(XF,z1,-9,z2,'paver');};
 // ---------- 240 號：米色磁磚五樓，一樓鐵門＋信箱 ----------
 {const z1=-24.9,z2=-20.5,H=15.6;const F=FX(256,Math.round(256*H/(z2-z1)),(g,e,W,Hh)=>{const s=Hh/H;tile(g,W,Hh,'#d9cfb8','rgba(150,135,110,.35)');stains(g,W,Hh,12,.12);
   for(let f=1;f<5;f++){const y=Hh-3.6*s-f*3.0*s;win(g,e,30,y+16,W-60,3.0*s-44,rnd()<.4);cage(g,24,y+10,W-48,3.0*s-30);g.fillStyle='#cbbf a4'.replace(' ','');g.fillRect(14,y+3.0*s-14,W-28,10);}
   const gy=Hh-3.6*s;g.fillStyle='#e8e2d6';g.fillRect(0,gy,W,Hh-gy);for(let x=0;x<W;x+=12)for(let y=gy;y<Hh;y+=12){g.strokeStyle='#cfc8ba';g.strokeRect(x,y,12,12);}
   g.fillStyle='#3a3632';g.fillRect(W*0.28,gy+24,W*0.44,Hh-gy-24);g.strokeStyle='#8a847a';g.lineWidth=3;for(let x=W*0.28+6;x<W*0.72;x+=11){g.beginPath();g.moveTo(x,gy+24);g.lineTo(x,Hh);g.stroke();}
   g.fillStyle='#3d8a52';for(let k=0;k<3;k++)g.fillRect(W*0.76+k*16,gy+60,12,16);g.fillStyle='#1f7a3a';g.fillRect(W*0.08,gy+30,30,16);txt(g,'240',W*0.08+15,gy+38,11,'#fff');});
  bld(z1,z2,H,F);for(let i=0;i<4;i++)decorScooter(-9.8,z1+0.6+i*0.9,Math.PI/2+R(-.2,.2));}
 const regCarBox=(x,z,col,suv,ry=Math.PI/2)=>car(x,z,col,suv,ry);
 // ===== v48：上層立面產生器（只畫二樓以上）=====
 const upF=(Wm,Hm,o={})=>FX(512,Math.round(512*Hm/Wm),(g,e,W,Hh)=>{const s=Hh/Hm,fh=3.0*s;
  if(o.brick){g.fillStyle=o.base;g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=7)for(let x=((y/7)%2)*9;x<W;x+=18){g.fillStyle=pick(o.brick);g.fillRect(x,y,16,5);}}else tile(g,W,Hh,o.base||'#cfc6ae',o.line||'rgba(140,128,100,.3)');
  if(o.dirty){for(let i=0;i<30;i++){const x=R(0,W),y=R(0,Hh*0.7),w=R(6,30),h=R(40,180);const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'rgba(20,20,18,.5)');gr.addColorStop(1,'rgba(20,20,18,0)');g.fillStyle=gr;g.fillRect(x,y,w,h);}}else stains(g,W,Hh,14,.15);
  const nf=Math.floor(Hm/3.0);for(let f=0;f<nf;f++){const y=Hh-(f+1)*fh;const n=o.n||Math.max(1,Math.round(Wm/4.5));for(let k=0;k<n;k++){const x=W/n*k+W/n*0.16,w=W/n*0.68,h=fh*0.6;
   if(o.arch){g.fillStyle='#3a3a36';g.beginPath();g.moveTo(x,y+fh*0.85);g.lineTo(x,y+fh*0.3);g.quadraticCurveTo(x+w/2,y+fh*0.12,x+w,y+fh*0.3);g.lineTo(x+w,y+fh*0.85);g.fill();if(rnd()<.4){e.fillStyle='#ffd9a0';e.fillRect(x+6,y+fh*0.32,w-12,fh*0.5);}}
   else win(g,e,x,y+fh*0.22,w,h,rnd()<.4,o.frame||'#e3ddd0');
   if(o.green&&rnd()<0.6){g.fillStyle='rgba(70,150,100,.55)';g.fillRect(x-6,y+fh*0.15,w+12,10);}
   if(rnd()<(o.cage??0.6))cage(g,x-6,y+fh*0.17,w+12,h+10,o.cageCol||'#d9d6cc');if(rnd()<.45){g.fillStyle='#e6e4de';g.fillRect(x+w+4,y+fh*0.7,26,18);}}}});
 const upper=(z1,z2,H,G0,F,SD,opt={})=>{boxR(XB,XF,z1,z2,G0,H-G0,[F,SIDEG,ROOF,MAT_CEIL,SD||SIDEG,opt.nz||SIDEG],{block:1,map:opt.map||'#a8a49b'});sidewalk(XF,z1,-9,z2,'paver');};
 const back=(z1,z2,xb)=>boxR(XB,xb,z1,z2,0,3.6,SIDEG,{col:1,block:1});
 const signDraw=(name,bg,fg,sub,deco)=>(g,W,Hh)=>{g.fillStyle=bg;g.fillRect(0,0,W,Hh);if(deco)deco(g,W,Hh);SH_TXT(g,name,W/2,Hh/2+2,52,fg);if(sub){g.font=`700 16px ${FONT}`;g.fillStyle=fg;g.textAlign='right';g.fillText(sub,W-24,Hh-14);}};
 const EI=window.EXTRA_ITEMS;
 // ---------- 240 號「華廈」大樓門口金字 ----------
 {const t=tex(256,64,(g,W,Hh)=>{g.fillStyle='#2b2723';g.fillRect(0,0,W,Hh);g.strokeStyle='#c9a24a';g.lineWidth=3;g.strokeRect(4,4,W-8,Hh-8);SH_TXT(g,'華  廈',W/2,Hh/2,34,'#e0c070');},false);vplane(XF+0.02,3.05,-22.7,1.6,0.4,new THREE.MeshLambertMaterial({map:t,emissive:0x221a08,emissiveMap:t}),Math.PI/2);}
 // ---------- 雜貨店（照片一：240 旁，紙箱、檳榔攤車、機車託運）----------
 {const z1=-20.3,z2=-9.0,H=15.6;EI.zh=[['汽','彈珠汽水',25,'冰涼透心','food'],['麵','王子麵',10,'捏碎乾吃・收進背包','item'],['乖','乖乖',20,'收進背包','item'],['紙','衛生紙',45,'收進背包','item'],['電','三號電池',40,'收進背包','item'],['糖','古早味糖果',15,'甜甜的','food']];
  upper(z1,z2,H,3.6,upF(z2-z1,H-3.6,{base:'#d6cdb7',arch:1,n:2}));back(z1,z2,-19.9);
  SHOPIN({x1:-19.6,x2:XF,z1:z1+0.3,z2:z2-0.3,face:'px',door:[4.6,6.6],kind:'grocery',th:{key:'zh',name:'金華雜貨店',hello:'「要買什麼自己拿喔～」',sub:'柑仔店・日用品・零食飲料',c1:'#c0392b'},
   sign:signDraw('金華雜貨店','#3a2e24','#f2d28a','日用百貨・零食飲料'),wall:'#efe6d6',floor:'#cfc6b6',counter:'#d8c8ae',uni:'#5a7a8c',menu:1,menuBg:'#3a2e24',verb:'買東西'});
  addBox(XF+0.8,3.2,(z1+z2)/2,1.6,0.06,z2-z1-0.4,TM(T_CORR,{color:'#8a8f8e'}),{rz:-0.12,cast:false});
  {const v=signMat('機車託運','#f4d03f','#c0392b',true,0.3);boxR(XF+0.2,XF+0.3,-10.8,-10.4,3.6,1.8,M('#ccc'),{cast:false});vplane(XF+0.25,4.5,-10.6,0.42,1.7,v,Math.PI/2);vplane(XF+0.25,4.5,-10.6,0.42,1.7,v,-Math.PI/2);}
  for(let k=0;k<5;k++)boxR(XF+0.3+R(0,.5),XF+0.8+R(0,.5),-19.6+k*0.55,-19.1+k*0.55,0.15,0.35+R(0,.3),M(pick(['#c9a46a','#b8935a','#e2c79a'])),{cast:false});
  {const cart=tex(256,128,(g,W,Hh)=>{g.fillStyle='#f4f1ea';g.fillRect(0,0,W,Hh);SH_TXT(g,'檳 榔',W/2,Hh*0.58,58,'#c0392b');},false);boxR(XF+0.3,XF+0.95,-13.6,-12.4,0.15,0.75,[new THREE.MeshLambertMaterial({map:cart}),M('#ddd'),M('#ddd'),M('#ddd'),M('#ddd'),M('#ddd')],{col:1});boxR(XF+0.3,XF+0.95,-13.6,-12.4,0.9,0.45,new THREE.MeshLambertMaterial({color:'#e8f2f5',transparent:true,opacity:0.4}),{});}
  {const g=new THREE.Mesh(new THREE.BoxGeometry(0.6,1.0,1.3),M('#bfcfc6'));g.position.set(XF+0.6,0.65,-11.2);S.add(g);}
  for(let i=0;i<4;i++)decorScooter(-9.4+(i%2)*0.5,-17.2+i*0.95,Math.PI/2+R(-.25,.25));}
 // ---------- 上鮮嚴選涮涮鍋（93 巷轉角，可以走進去）----------
 {const z1=-8.8,z2=1.5,H=15.6;EI.sx=[['豬','豬肉鍋',180,'一人份・吃飽飽','food'],['牛','牛肉鍋',220,'美國牛五花','food'],['海','海鮮鍋',260,'蝦・蛤蜊・魚片','food'],['菜','蔬菜盤',60,'加菜','food'],['冬','冬瓜茶',20,'冰的','food'],['冰','霜淇淋',0,'吃到飽免費','food']];
  const red=(g,W,Hh)=>{g.strokeStyle='#fff';g.lineWidth=3;g.strokeRect(4,4,W-8,Hh-8);};
  upper(z1,z2,H,3.6,upF(z2-z1,H-3.6,{base:'#cfc6ae',green:1,cageCol:'#8fc49a',n:2}),upF(XF-XB,H-3.6,{base:'#cfc6ae',green:1,cageCol:'#8fc49a'}));back(z1,z2,-19.9);
  SHOPIN({x1:-19.6,x2:XF,z1:z1+0.3,z2:z2-0.3,face:'px',door:[3.6,5.6],kind:'hotpot',pot:1,th:{key:'sx',name:'上鮮嚴選涮涮鍋',hello:'「歡迎光臨，幾位？」',sub:'一人一鍋・肉品現切',c1:'#d42a2a'},
   sign:(g,W,Hh)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,Hh);red(g,W,Hh);['上','鮮','嚴','選','涮','涮','鍋'].forEach((c,i)=>SH_TXT(g,c,W*(0.14+i*0.12),Hh/2+2,58,(i===2||i===3)?'#f7d046':'#fff'));},
   signSide:'#d42a2a',outer:M('#d42a2a'),wall:'#f2e6dc',floor:'#b9aa98',wood:'#5a3a2a',seat:'#3a3a3a',uni:'#2d3142',tables:[[1.4,1.8],[1.4,4.2],[3.6,1.8],[3.6,4.2],[5.8,1.8]],menu:1,menuBg:'#3a1a16',verb:'點餐'});
  {const t=tex(96,512,(g,W,Hh)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,Hh);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(5,5,W-10,Hh-10);vtxt(g,'上鮮嚴選涮涮鍋',W/2,46,52,'#fff',68);},false);const m=new THREE.MeshLambertMaterial({map:t,emissive:0x441010,emissiveMap:t});
   boxR(XF-0.1,XF+0.6,0.4,1.4,5.4,7.6,[m,m,M('#d42a2a'),M('#d42a2a'),m,m],{cast:false});addLight(XF+1.2,8,0.9,'#ff9a8a',5,'sign');}
  {const t=tex(512,64,(g,W,Hh)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,Hh);SH_TXT(g,'上鮮嚴選涮涮鍋',W/2,Hh/2,40,'#fff');},false);vplane(-15,3.4,z2+0.02,8,0.9,new THREE.MeshLambertMaterial({map:t,emissive:0x441010,emissiveMap:t}),0);}
  decorScooter(-9.4,-6.8,Math.PI/2);decorScooter(-9.4,-5.6,Math.PI/2+0.2);decorScooter(-9.4,-1.4,Math.PI/2-0.1);}
 // ---------- 230 巷以南：灰色髒公寓（照片二），南側一樓兩間店面朝 228 巷：義麵寶貝、朵朵寵物沙龍 ----------
 {const z1=67.5,z2=89.5,H=15.2;
  const gf=FX(512,Math.round(512*3.6/(80-z1)),(g,e,W,Hh)=>{g.fillStyle='#6f6a62';g.fillRect(0,0,W,Hh);g.fillStyle='#7fa392';g.fillRect(0,0,W,22);for(let x=0;x<W;x+=10){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,0,3,22);}
   for(const x of[W*0.1,W*0.55]){g.fillStyle='#3a3632';g.fillRect(x,34,W*0.22,Hh-34);g.strokeStyle='#8a847a';g.lineWidth=2;for(let i=x;i<x+W*0.22;i+=8){g.beginPath();g.moveTo(i,34);g.lineTo(i,Hh);g.stroke();}}g.fillStyle='#ddd';g.fillRect(W*0.38,40,60,30);g.fillRect(W*0.82,40,60,30);});
  boxR(XB,XF,z1,80,0,3.6,[gf,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#6f6a62'});
  upper(z1,z2,H,3.6,upF(z2-z1,H-3.6,{base:'#8a857c',dirty:1,n:4,cage:0.7,cageCol:'#cfcac0'}),upF(XF-XB,H-3.6,{base:'#8a857c',dirty:1,n:3}));
  addBox(XF+0.9,3.3,74,1.8,0.06,12,TM(T_CORR,{color:'#7fa392'}),{rz:-0.14,cast:false});
  for(const z of[70.6,72.2,73.8])boxR(XF,XF+0.5,z-0.4,z+0.4,2.4,0.55,M('#e6e4de'),{cast:false});
  regCarBox(-12.3,71.2,'#1c1f24',true);regCarBox(-12.3,77.6,'#cfd3d6',true);for(const z of[68.8,69.6,74.6,75.4,76.2])cone(-10.2,z);
  EI.ym=[['義','白醬培根義大利麵',130,'招牌・濃郁奶香','food'],['紅','番茄肉醬麵',120,'酸甜開胃','food'],['青','青醬雞肉麵',140,'羅勒香','food'],['燉','燉飯',130,'奶油蘑菇','food'],['湯','玉米濃湯',40,'套餐可加購','food'],['球','雞球',50,'酥脆','food']];
  SHOPIN({x1:-19.8,x2:-9.9,z1:80.3,z2:89.2,face:'pz',door:[6.2,8.2],kind:'food',th:{key:'ym',name:'義麵寶貝',hello:'「歡迎光臨～內用還是外帶？」',sub:'營業時間 11:00~14:30・16:30~20:45',c1:'#d0607a'},
   sign:(g,W,Hh)=>{g.fillStyle='#f2ece0';g.fillRect(0,0,W,Hh);for(const x of[W*0.22,W*0.78]){g.strokeStyle='#d0607a';g.lineWidth=4;g.beginPath();g.arc(x,Hh/2,30,0,7);g.stroke();SH_TXT(g,'☺',x,Hh/2+2,30,'#d0607a','400','sans-serif');}SH_TXT(g,'義麵寶貝',W/2,Hh/2+2,54,'#d0607a');},
   signSide:'#f2ece0',wall:'#f6e6e2',floor:'#d9c4a8',wood:'#c9a46a',seat:'#e8b0b8',uni:'#f4f1ea',tables:[[1.6,1.6],[1.6,3.8],[3.8,1.6],[3.8,3.8]],menu:1,menuBg:'#7a3a46',outer:M('#7fa392'),verb:'點餐',
   extra:(h)=>{const g=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.4),PAINT('#6aa84f'));const p=h.W(8.8,-0.8);g.rotation.x=-Math.PI/2;g.position.set(p[0],0.17,p[1]);S.add(g);}});
  addBox(-14.8,3.6,89.9,10.4,0.06,1.4,M('#ece6da'),{rx:0.25,cast:false});
  EI.pet=[['零','寵物零食',60,'收進背包','item'],['逗','逗貓棒',80,'收進背包','item'],['罐','貓罐頭',35,'收進背包','item'],['洗','洗澡美容',400,'幫狗狗洗香香','food']];
  SHOPIN({x1:-27.2,x2:-20.1,z1:80.3,z2:89.2,face:'pz',door:[1.0,3.0],kind:'pet',th:{key:'pet',name:'朵朵寵物沙龍',hello:'「歡迎～要幫毛孩洗澡嗎？」',sub:'寵物美容・用品',c1:'#8a6ab0'},
   sign:signDraw('朵朵寵物沙龍','#f2f0f6','#6a4c93','02-2857-XXXX'),signSide:'#f2f0f6',wall:'#f4f2f6',floor:'#e8e4dc',uni:'#b9a6d6',outer:M('#7fa392'),verb:'買用品'});
  {const t=tex(256,256,(g,W,Hh)=>{g.fillStyle='#eadff2';g.beginPath();g.arc(W/2,Hh/2,120,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=8;g.stroke();SH_TXT(g,'🐱🐶',W/2,Hh*0.42,60,'#000','400','sans-serif');SH_TXT(g,'朵朵寵物沙龍',W/2,Hh*0.72,28,'#6a4c93');},false);
   const m=new THREE.MeshLambertMaterial({map:t,transparent:true,emissive:0x221a2a,emissiveMap:t});boxR(-24.6,-24.5,89.4,90.6,4.4,0.05,M('#333'),{cast:false});vplane(-24.55,4.9,90.6,1.1,1.1,m,Math.PI/2);vplane(-24.55,4.9,90.6,1.1,1.1,m,-Math.PI/2);}
  for(const[x,c]of[[-22,'#c0c4c8'],[-18.6,'#3a86ff']])regCarBox(x,92,c,false,0);
  {const f=signMat('現場驗光','#f4d03f','#c0392b',true,0.4);cyl(-26.6,0.15,90.2,0.03,0.03,2.6,M('#ddd'),5);vplane(-26.6,1.8,90.5,0.5,1.8,f,0);}}
 // ---------- 228 巷以南：美連社（照片二粉紅色，可以走進去，用全家同款店內）----------
 {const z1=94.5,z2=107.5,H=12.6,PK='#e4157a';
  upper(z1,z2,H,3.6,upF(z2-z1,H-3.6,{base:'#9a4a3c',brick:['#a8563e','#8e4836','#b06048'],n:3,cage:0.5}),upF(XF-XB,H-3.6,{base:'#9a4a3c',brick:['#a8563e','#8e4836','#b06048']}),{nz:upF(XF-XB,H-3.6,{base:'#9a4a3c',brick:['#a8563e','#8e4836','#b06048']})});
  EI.ml=[['奶','鮮奶',85,'收進背包','item'],['蛋','雞蛋一盒',75,'收進背包','item'],['麵','泡麵',35,'收進背包','item'],['洋','洋芋片',39,'收進背包','item'],['水','礦泉水',15,'收進背包','item'],['冰','雪糕',45,'冰涼','food'],['米','一包白米',220,'收進背包','item'],['果','香蕉一串',49,'收進背包','item']];
  WS({x1:-23.6,x2:XF,z1:94.8,z2:107.2,xb:XB,door:[5.2,7.2],st:{th:{key:'ml',name:'美連社',hello:'「歡迎光臨美連社～」',sub:'社區超市・天天便宜',c1:PK}},seed:7,tile:'#e8d8dc',
   th:{c1:PK,c2:'#ffffff',uni:'#e98fb4',short:'美連社',fridge:'冷藏鮮食  FRESH',cafe:['現煮咖啡','Simple Café','#7a1a46'],kiosk:'自助結帳',stool:PK},
   posters:[[1.6,1.6,1.6,1.4,PK,'美連社','Simple Mart'],[10.2,1.7,1.2,1.0,'#f2efe6','天天低價','會員點數加倍',PK]],
   picks:[['鮮奶','鮮奶',85],['泡麵','泡麵',35],['礦泉水','礦泉水',15]],
   sign:(g,W,Hh)=>{g.fillStyle=PK;g.fillRect(0,0,W,Hh);g.fillStyle='#fff';g.fillRect(0,Hh-10,W,4);g.font=`900 34px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillText('美連社',W*0.42,Hh/2);g.font='italic 800 20px sans-serif';g.fillText('Simple Mart',W*0.6,Hh/2+4);}});
  {const t=tex(256,256,(g,W,Hh)=>{g.fillStyle='#fff';g.beginPath();g.arc(W/2,Hh/2,120,0,7);g.fill();g.strokeStyle=PK;g.lineWidth=10;g.stroke();SH_TXT(g,'美連社',W/2,Hh/2,52,PK);},false);const m=new THREE.MeshLambertMaterial({map:t,transparent:true,emissive:0x331122,emissiveMap:t});
   boxR(XF-0.05,XF+0.65,94.6,94.7,5.2,0.05,M('#333'),{cast:false});vplane(XF+0.4,5.6,94.62,1.2,1.2,m,0);vplane(XF+0.4,5.6,94.6,1.2,1.2,m,Math.PI);}
  {const t=tex(96,256,(g,W,Hh)=>{g.fillStyle=PK;g.fillRect(0,0,W,Hh);vtxt(g,'美連社',W/2,50,44,'#fff',60);},false);const m=new THREE.MeshLambertMaterial({map:t,emissive:0x331122,emissiveMap:t});boxR(XF,XF+0.5,101,101.9,3.9,2.8,[m,m,m,m,m,m],{cast:false});}
  for(let i=0;i<6;i++)decorScooter(-9.4,95.2+i*0.9,Math.PI/2+R(-.2,.2));}
 // ---------- V58 依街景影片重排：71 巷以北是 329 號老公寓（一樓鐵捲門）；71 巷以南轉角依序：炸不停（鹹酥雞）→ 煮婦救心 → 小巷（投幣淨水機）→ JSP 呷上寶（下一條巷子轉角）----------
 {const z1=113.5,z2=131.5,H=12.4;
  upper(z1,z2,H,3.6,upF(z2-z1,H-3.6,{base:'#8a857c',dirty:1,n:5,cage:0.7,cageCol:'#7a9ab8'}),upF(XF-XB,H-3.6,{base:'#8a857c',dirty:1,n:3}),{nz:upF(XF-XB,H-3.6,{base:'#e6e1d6',dirty:1,n:3})});back(z1,z2,-19.9);
  const G=FX(512,96,(g,e,W,Hh)=>{g.fillStyle='#4a4741';g.fillRect(0,0,W,Hh);const n=5;for(let k=0;k<n;k++){const x=k*W/n+6,w=W/n-12;g.fillStyle=pick(['#6b737a','#5d666d','#77706a']);g.fillRect(x,8,w,Hh-8);for(let y=10;y<Hh;y+=5){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(x,y,w,2);}if(rnd()<0.3){g.fillStyle='#2a2826';g.fillRect(x+w*0.3,30,w*0.4,Hh-30);e.fillStyle='#ffd9a0';e.fillRect(x+w*0.3+3,33,w*0.4-6,Hh-36);}}stains(g,W,Hh,8,.15);},0.3);
  boxR(-19.9,XF,124.0,z2,0,3.6,[G,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#8a857c'});
  addBox(XF+0.9,3.4,(z1+z2)/2,1.8,0.06,z2-z1-0.3,TM(T_CORR,{color:'#9ab0a4'}),{rz:-0.12,cast:true});
  for(let i=0;i<6;i++)decorScooter(-9.3,125+i*1.0+R(-.1,.1),Math.PI/2+R(-.2,.2));
  OMY_BUILD(z1+0.3,123.7);}
 {const z1=136.5,z2=154.1,H=12.2;
  upper(z1,z2,H,3.6,upF(z2-z1,H-3.6,{base:'#8a857c',dirty:1,n:4,cage:0.7,cageCol:'#7a9ab8'}),SIDEG,{nz:upF(XF-XB,H-3.6,{base:'#8a857c',dirty:1,n:3})});back(z1,149.9,-19.9);
  const TILEO=TM(tex(64,64,(g,W,Hh)=>{g.fillStyle='#e6dcc6';g.fillRect(0,0,W,Hh);g.strokeStyle='#b9ad94';g.lineWidth=1;for(let y=0;y<Hh;y+=8){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}for(let x=0;x<W;x+=16){g.beginPath();g.moveTo(x,0);g.lineTo(x,Hh);g.stroke();}},true));
  boxR(XB,XF,149.9,z2,0,3.6,[TILEO,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1});
  addBox(XF+0.9,3.4,(z1+z2)/2,1.8,0.06,z2-z1-0.3,TM(T_CORR,{color:'#9ab0a4'}),{rz:-0.12,cast:true});
  EI.zbf=[['鹹','鹹酥雞',70,'胡椒鹽加辣','food'],['甜','甜不辣',40,'Q彈','food'],['排','炸雞排',85,'比臉還大','food'],['豆','四季豆',35,'炸得香脆','food'],['魷','炸魷魚',80,'加九層塔','food'],['米','米血',30,'灑花生粉','food'],['腿','雞腿便當',100,'煮婦救心招牌','food'],['排','排骨便當',95,'炸得酥脆','food']];
  // V59：炸不停＋煮婦救心是同一個攤販（兩個招牌），一樓是白磁磚牆、鐵窗和藍色鐵捲門，攤車在騎樓下
  {const GW=FX(512,128,(g,e,W,Hh)=>{g.fillStyle='#e8e2d4';g.fillRect(0,0,W,Hh);g.strokeStyle='#c9c0ae';g.lineWidth=1;for(let y=0;y<Hh;y+=6){g.beginPath();g.moveTo(0,y);g.lineTo(W,y);g.stroke();}for(let x=0;x<W;x+=14){g.beginPath();g.moveTo(x,0);g.lineTo(x,Hh);g.stroke();}
    g.fillStyle='#2f5a8a';g.fillRect(W*0.08,Hh*0.2,W*0.34,Hh*0.8);for(let y=Hh*0.2;y<Hh;y+=4){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(W*0.08,y,W*0.34,1.5);}
    g.fillStyle='#3a3a3a';g.fillRect(W*0.6,Hh*0.15,W*0.16,Hh*0.5);g.strokeStyle='#9aa0a6';g.lineWidth=3;for(let x=W*0.6;x<W*0.76;x+=8){g.beginPath();g.moveTo(x,Hh*0.15);g.lineTo(x,Hh*0.65);g.stroke();}stains(g,W,Hh,10,.12);},0.2);
   boxR(-19.9,XF,136.5,149.9,0,3.6,[GW,SIDEG,ROOF,MAT_CEIL,SIDEG,TILEO],{col:1,block:1});
   const cz=144.2,cx=XF+0.75;boxR(cx-0.45,cx+0.45,cz-1.3,cz+1.3,0.15,0.85,M('#c9ced2'),{col:1});boxR(cx-0.47,cx+0.47,cz-1.32,cz+1.32,1.0,0.04,M('#e8e8e4'),{});
   boxR(cx-0.4,cx+0.4,cz-1.2,cz-0.1,1.04,0.4,new THREE.MeshLambertMaterial({color:'#e8f2f5',transparent:true,opacity:0.35}),{cast:false});
   for(let i=0;i<10;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(0.14,0.05,0.1),M(pick(['#c58a3a','#d9a24a','#7ab648','#e9d6a0','#b5562f'])));b.position.set(cx+R(-0.3,0.3),1.08,cz-1.1+R(0,0.95));S.add(b);}
   boxR(cx-0.45,cx+0.45,cz+0.1,cz+1.3,1.04,0.5,M('#f2f2ee'),{cast:false});boxR(cx-0.3,cx-0.1,cz-0.2,cz+0.0,1.04,0.5,M('#8a8f94'),{cast:false});
   for(const z of[cz-0.8,cz+0.6])boxR(cx-0.9,cx-0.5,z-0.25,z+0.25,0.15,0.5,M(pick(['#c0392b','#7a3a9a'])),{cast:false});
   const st={th:{key:'zbf',name:'炸不停・煮婦救心',hello:'「要不要辣？便當也有喔！」',sub:'鹹酥雞・炸物・便當',c1:'#e0782a'}};addInteract(cx+1.0,cz,1.8,'炸不停・煮婦救心 攤販（點炸物／便當）',()=>openShop(st));
   const clerk=makeChibi({indoor:true,shirt:'#f4f1ea',pants:'#2d3142',lower:'long',style:'short',hair:'#1d1712',shadow:false});clerk.g.position.set(cx-0.95,0.16,cz+0.2);clerk.g.rotation.y=Math.PI/2;scene.add(clerk.g);}
  EI.zb=[['鹹','鹹酥雞',70,'胡椒鹽加辣','food'],['甜','甜不辣',40,'Q彈','food'],['排','炸雞排',85,'比臉還大','food'],['豆','四季豆',35,'炸得香脆','food'],['魷','炸魷魚',80,'加九層塔','food'],['米','米血',30,'灑花生粉','food']];
  {const t=tex(256,256,(g,W,Hh)=>{g.fillStyle='#fff';g.beginPath();g.arc(W/2,Hh/2,122,0,7);g.fill();g.strokeStyle='#ccc';g.lineWidth=6;g.stroke();SH_TXT(g,'🐔',W/2,Hh*0.36,70,'#000','400','sans-serif');SH_TXT(g,'炸不停',W/2,Hh*0.7,46,'#c0392b');},false);
   const m=new THREE.MeshLambertMaterial({map:t,transparent:true,emissive:0x333333,emissiveMap:t});const c=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.7,0.3,24),[M('#eee'),m,m]);c.rotation.x=Math.PI/2;c.rotation.z=Math.PI/2;c.position.set(XF+0.7,5.2,136.6);S.add(c);addLight(XF+1.2,5,136.4,'#fff0d0',4,'sign');}
  {const v=signMat('加強拖吊區','#c0392b','#fff',true,0.3);boxR(XF+0.3,XF+0.4,137.0,137.4,1.6,1.8,M('#888'),{cast:false});vplane(XF+0.45,2.5,137.2,0.5,1.7,v,Math.PI/2);}
  {const s=signMat('五華街71巷','#1f7a3a','#fff',false,0.15);vplane(XF+0.02,2.0,137.9,1.1,0.5,s,Math.PI/2);}
  for(const z of[139.4,141.0]){boxR(XF+0.4,XF+0.45,z-0.55,z+0.55,0.15,0.9,M('#c0392b'),{cast:false});const sm=signMat('請勿停車','#c0392b','#fff',false,0.2);vplane(XF+0.47,0.75,z,1.05,0.4,sm,Math.PI/2);}
  EI.zf=[['腿','雞腿便當',100,'招牌便當','food'],['排','排骨便當',95,'炸得酥脆','food'],['滷','滷肉飯',35,'加蛋更好吃','food'],['湯','味噌湯',15,'暖胃','food'],['菜','燙青菜',35,'淋油蔥','food']];
  {const t=tex(256,128,(g,W,Hh)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,W,Hh);g.fillStyle='#e05a2a';g.beginPath();g.arc(W/2,44,30,0,7);g.fill();SH_TXT(g,'✊',W/2,46,30,'#fff','400','sans-serif');SH_TXT(g,'煮婦救心',W/2,100,30,'#3a3a3a');},false);
   const m=new THREE.MeshLambertMaterial({map:t,emissive:0x333333,emissiveMap:t});boxR(XF+0.1,XF+0.55,145.6,147.6,4.0,1.1,[m,m,M('#eee'),M('#eee'),m,m],{cast:false});}
  // 投幣淨水機（藍白機身＋生鏽鐵皮雨遮）
  {const t=tex(128,256,(g,W,Hh)=>{g.fillStyle='#f2f2ee';g.fillRect(0,0,W,Hh);g.fillStyle='#2f6fd6';g.fillRect(0,0,W,30);SH_TXT(g,'加水站',W/2,15,18,'#fff');g.fillStyle='#9fc6e8';g.fillRect(12,40,W-24,60);g.fillStyle='#2f6fd6';g.fillRect(12,108,W-24,16);for(const x of[24,84])g.fillRect(x,134,22,22);g.fillStyle='#ccd2d6';g.fillRect(14,176,44,60);g.fillRect(70,176,44,60);SH_TXT(g,'5',W/2,70,40,'#d42a2a');},false);
   const m=new THREE.MeshLambertMaterial({map:t,emissive:0x202428,emissiveMap:t});boxR(XF+0.1,XF+1.0,150.6,152.0,0.15,2.1,[m,M('#ddd'),M('#ddd'),M('#ddd'),M('#e8e8e8'),M('#e8e8e8')],{col:1});addBox(XF+0.6,2.6,151.3,1.4,0.05,2.0,TM(T_CORR,{color:'#a89a86'}),{rz:-0.25,cast:false});}
  for(let i=0;i<3;i++)decorScooter(-9.4,152.4+i*0.9,Math.PI/2+R(-.2,.2));}
 {const z1=154.9,z2=172.5,H=12.2;
  const F=upF(z2-z1,H-3.6,{base:'#dcdad4',dirty:1,n:4,cage:0.6});upper(z1,z2,H,3.6,F,upF(XF-XB,H-3.6,{base:'#dcdad4',dirty:1,n:3}),{map:'#dcdad4',nz:SIDEG,pz:upF(XF-XB,H-3.6,{base:'#dcdad4',dirty:1,n:3})});back(160.4,z2,-19.9);boxR(XB,XF,z1,160.4,0,3.6,SIDEG,{col:1,block:1});
  EI.jsp=[['蛋','起司蛋餅',40,'外酥內軟','food'],['堡','超人漢堡',55,'招牌','food'],['麵','鐵板麵',60,'黑胡椒','food'],['吐','肉鬆吐司',35,'烤得香','food'],['奶','大冰奶',30,'早餐店奶茶','food'],['蘿','蘿蔔糕',35,'加蛋','food']];
  SHOPIN({x1:-19.6,x2:XF,z1:160.7,z2:172.2,face:'px',door:[4.4,6.4],kind:'breakfast',th:{key:'jsp',name:'JSP呷上寶',hello:'「早安！今天吃什麼？」',sub:'早餐・早午餐',c1:'#f07a20'},
   sign:(g,W,Hh)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,Hh);g.fillStyle='#f07a20';g.fillRect(0,Hh-10,W,10);SH_TXT(g,'JSP 呷上寶',W*0.3,Hh/2,40,'#fff');g.fillStyle='#e8a23a';g.beginPath();g.arc(W*0.52,Hh/2,30,0,7);g.fill();SH_TXT(g,'☺',W*0.52,Hh/2+2,32,'#c0392b','400','sans-serif');SH_TXT(g,'加盟專線 0800-XXX-XXX',W*0.8,Hh/2,18,'#ddd','700');},
   signSide:'#1d1d1f',wall:'#f4ece2',floor:'#d8cdbd',uni:'#f07a20',outer:M('#dcdad4'),tables:[[1.6,1.6],[1.6,3.6],[3.8,1.6],[3.8,3.6]],menu:1,menuBg:'#1d1d1f',verb:'點早餐',
   extra:(h)=>{const t=tex(256,192,(g,W,Hh)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,Hh);g.fillStyle='#e8a23a';g.beginPath();g.arc(W*0.55,Hh*0.45,46,0,7);g.fill();g.fillStyle='#c0392b';g.beginPath();g.moveTo(W*0.35,Hh*0.5);g.lineTo(W*0.15,Hh*0.9);g.lineTo(W*0.45,Hh*0.7);g.fill();SH_TXT(g,'BANG!',W*0.25,Hh*0.2,26,'#555','900','sans-serif');},false);h.P(9.8,1.8,-0.02,2.2,1.6,new THREE.MeshLambertMaterial({map:t}),h.RO);}});
  {const t=tex(512,256,(g,W,Hh)=>{g.fillStyle='#e85a9a';g.fillRect(0,0,W*0.45,Hh);g.fillStyle='#2ab0a8';g.fillRect(W*0.45,0,W*0.55,Hh);g.fillStyle='#f6d6c8';g.beginPath();g.arc(W*0.25,Hh*0.5,56,0,7);g.fill();g.fillStyle='#2a1a14';g.beginPath();g.arc(W*0.25,Hh*0.4,60,Math.PI,0);g.fill();SH_TXT(g,'好宅專賣',W*0.72,Hh*0.4,56,'#fff');SH_TXT(g,'886-XXXX',W*0.72,Hh*0.72,40,'#fff');},false);
   vplane(XF+0.05,8.6,165,9,4.4,new THREE.MeshLambertMaterial({map:t,emissive:0x222222,emissiveMap:t}),Math.PI/2);}
  boxR(XF+0.3,XF+0.7,169.3,170.7,0.5,0.06,M('#8a6a4a'),{col:1});for(const z of[145.6,146.6])boxR(XF+0.45,XF+0.55,z-0.04,z+0.04,0.15,0.35,M('#222'),{cast:false});
  for(let i=0;i<4;i++)boxR(XF+0.2,XF+0.75,167.3,167.9,0.15+i*0.3,0.28,M(i%2?'#2f9a4a':'#d42a2a'),{cast:false});for(let i=0;i<3;i++)boxR(XF+0.3,XF+0.9,171.5,172.1,0.15+i*0.3,0.28,M('#2f6fd6'),{cast:false});
  cyl(XF+0.6,0.15,170.9,0.22,0.18,0.4,M('#e8e8e4'),12);{const b=new THREE.Mesh(G_BLOB,pick(LEAFS));b.scale.set(0.35,0.6,0.35);b.position.set(XF+0.6,0.95,170.9);S.add(b);}
  {cyl(-8.6,0.15,173.4,0.1,0.1,5.4,M('#7d8388'),8);boxR(-8.6,0.6,173.35,173.45,5.0,0.08,M('#7d8388'),{cast:false});const s=signMat('↑ 重陽橋引道','#1f7a3a','#fff',false,0.15);vplane(-3.6,4.6,173.5,2.6,0.6,s,0);vplane(-3.6,4.6,173.3,2.6,0.6,s,Math.PI);
   const ns=tex(128,128,(g,W,Hh)=>{g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.strokeStyle='#d42a2a';g.lineWidth=12;g.stroke();g.beginPath();g.moveTo(20,20);g.lineTo(108,108);g.stroke();SH_TXT(g,'🚚',64,66,44,'#000','400','sans-serif');},false);vplane(-8.5,3.4,173.5,0.8,0.8,new THREE.MeshLambertMaterial({map:ns,transparent:true}),0);}
  {decorBike(-9.2,156.2,Math.PI/2);}for(let i=0;i<4;i++)decorScooter(-9.4,157.2+i*0.9,Math.PI/2+R(-.2,.2));}

 // ---------- 93 巷以南：四間廢棄老房子（髒、黑水漬、鐵窗生鏽）----------
 const dirty=(W_m,H,seed)=>FX(256,Math.round(256*H/W_m),(g,e,W,Hh)=>{const s=Hh/H;g.fillStyle=pick(['#8a8478','#7d776c','#948d80','#6f6a60']);g.fillRect(0,0,W,Hh);speckle(g,W,Hh,2500,['#4a463f','#a49d90','#3a3833'],2,.15,.4);
  for(let i=0;i<26;i++){const x=R(0,W),y=R(0,Hh*0.7),w=R(6,30),h=R(40,160);const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,'rgba(20,20,18,.55)');gr.addColorStop(1,'rgba(20,20,18,0)');g.fillStyle=gr;g.fillRect(x,y,w,h);}
  for(let f=1;f<4;f++){const y=Hh-3.4*s-f*3.0*s;const n=W_m>6?2:1;for(let k=0;k<n;k++){const w=W/n*0.42,x=W/n*k+W/n*0.29;g.fillStyle='#2a2826';g.fillRect(x,y+20,w,3.0*s-50);if(rnd()<0.35){g.fillStyle='#6b5a44';g.fillRect(x,y+20,w,3.0*s-50);}else if(rnd()<.15){e.fillStyle='#ffd9a0';e.fillRect(x+3,y+23,w-6,3.0*s-56);}
   cage(g,x-4,y+16,w+8,3.0*s-42,'#7a5a3a');if(rnd()<.6){g.fillStyle='#e6e4de';g.fillRect(x+w+8,y+3.0*s-56,26,18);}}}
  const gy=Hh-3.4*s;g.fillStyle='#3a3632';g.fillRect(0,gy,W,Hh-gy);shutter(g,8,gy+14,W-16,Hh-gy-14,pick(['#5a4a3a','#4a4e52','#6a5440']));g.fillStyle='rgba(120,70,40,.5)';for(let i=0;i<6;i++)g.fillRect(R(8,W-30),R(gy+14,Hh-20),R(10,30),R(4,10));});
 const HZ=[[6.5,12.4,12.4],[12.6,18.5,12.4],[18.7,24.6,12.0],[24.8,30.8,12.6]];
 HZ.forEach(([a,b,H],i)=>{const F=dirty(b-a,H,i),SD=dirty(XF-XB,H,i+9);boxR(XB,XF,a,b,0,H,[F,SIDEG,ROOF,MAT_CEIL,i===0?SD:SIDEG,SIDEG],{col:1,block:1,map:'#7d776c'});sidewalk(XF,a,-9,b,'conc');
  boxR(XB+0.6,XF-0.4,a+0.3,b-0.3,H,1.6,TM(T_CORR,{color:pick(['#7a6a5a','#6a7a74','#8a7f72'])}),{});});
 car(-12.6,10.2,'#1c1f24',true);car(-12.6,16.0,'#b9bcc0',false);car(-12.6,21.6,'#a9a49a',true);car(-12.6,27.6,'#8e9196',false);
 for(const z of[7.6,13.4,19,24.4,29.6])cone(-10.2,z);
 {const f=signMat('可樂便當','#e05a6a','#fff',true,0.4);cyl(-9.8,0.15,7.2,0.03,0.03,3,M('#ddd'),5);vplane(-9.77,1.95,7.55,0.6,2,f,Math.PI/2);vplane(-9.83,1.95,7.55,0.6,2,f,-Math.PI/2);}
 // ---------- 紅磚六樓（綠色鐵窗陽台）：新學森文理補習班、住家大門、7-TEN ----------
 {const z1=31.2,z2=62.5,H=19.4,G0=3.6;
  const BR=FX(1024,Math.round(1024*(H-G0)/(z2-z1)),(g,e,W,Hh)=>{const s=Hh/(H-G0);g.fillStyle='#9a5a44';g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=7)for(let x=((y/7)%2)*9;x<W;x+=18){g.fillStyle=pick(['#a8634a','#8e5040','#b06a50','#9c5a44']);g.fillRect(x,y,16,5);}
   for(let f=0;f<5;f++){const y=Hh-(f+1)*3.15*s;for(let k=0;k<5;k++){const x=20+k*W/5,w=W/5-40,h=3.15*s-50;win(g,e,x,y+18,w,h,rnd()<.4,'#cfc6b6');
    if((k+f)%2===0){g.fillStyle='rgba(120,170,140,.55)';g.fillRect(x-10,y+6,w+20,12);g.strokeStyle='#8a8f80';g.lineWidth=2;g.strokeRect(x-8,y+h*0.45+18,w+16,h*0.55);for(let i=x-8;i<x+w+8;i+=10){g.beginPath();g.moveTo(i,y+h*0.45+18);g.lineTo(i+10,y+h+18);g.moveTo(i+10,y+h*0.45+18);g.lineTo(i,y+h+18);g.stroke();}}
    else if(rnd()<.5){g.fillStyle='#e6e4de';g.fillRect(x+w-30,y+h-6,28,18);}}}});
  boxR(XB,XF,z1,z2,G0,H-G0,[BR,SIDEG,ROOF,MAT_CEIL,M('#9a5a44'),M('#9a5a44')],{block:1,map:'#9a5a44'});
  for(let k=0;k<5;k+=2)boxR(XF,XF+0.7,z1+2+k*6.2,z1+5.4+k*6.2,G0+3.15*1+0.4,1.4,MAT_CAGE,{cast:false});
  // 新學森文理補習班（z 31.2~44.6）
  {const a=31.2,b=44.6;const F=FX(512,Math.round(512*G0/(b-a)),(g,e,W,Hh)=>{g.fillStyle='#1f8a86';g.fillRect(0,0,W,Hh*0.3);txt(g,'新學森文理補習班',W*0.45,Hh*0.15,40,'#f4e6c8');txt(g,'國中部',W*0.9,Hh*0.1,12,'#f4e6c8');txt(g,'國小部',W*0.9,Hh*0.21,12,'#f4e6c8');e.fillStyle='#fff';e.fillRect(0,0,W,Hh*0.3);
    g.fillStyle='#2a9a96';g.fillRect(0,Hh*0.3,W,Hh*0.7);for(const x of[W*0.04,W*0.6]){g.fillStyle='#e7c06a';g.fillRect(x+30,Hh*0.36,W*0.32,Hh*0.6);for(let r=0;r<5;r++)for(let c=0;c<7;c++){g.fillStyle='#f6edd6';g.fillRect(x+36+c*W*0.044,Hh*0.4+r*Hh*0.11,W*0.036,Hh*0.08);}}
    g.fillStyle='#dfe9ec';g.fillRect(W*0.4,Hh*0.36,W*0.18,Hh*0.64);e.fillStyle='#f4fbff';e.fillRect(W*0.4+4,Hh*0.38,W*0.18-8,Hh*0.6);g.fillStyle='#f2c94c';g.fillRect(W*0.4,Hh*0.72,W*0.18,8);});
   boxR(XB,XF,a,b,0,G0,[F,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#1f8a86'});sidewalk(XF,a,-9,b,'paver');addLight(XF+1,2.6,38,'#eafcff',5,'shop');
   const t=tex(96,512,(g,W,Hh)=>{g.fillStyle='#1f8a86';g.fillRect(0,0,W,Hh);g.strokeStyle='#f4e6c8';g.lineWidth=3;g.strokeRect(5,5,W-10,Hh-10);txt(g,'政府立案',W/2,24,13,'#f4e6c8');vtxt(g,'新學森文理補習班',W/2,64,44,'#f4e6c8',52);txt(g,'2988-XXXX',W/2,Hh-18,12,'#f4e6c8','800');},false);
   const m=new THREE.MeshLambertMaterial({map:t,emissive:0x0a2a28,emissiveMap:t});boxR(XF-0.1,XF+0.7,44.0,44.5,4.2,7.6,[m,m,M('#1f8a86'),M('#1f8a86'),m,m],{cast:false});
   decorScooter(-9.9,42.6,Math.PI/2);decorScooter(-9.9,43.6,Math.PI/2+0.2);}
  // 住家大門（z 44.6~49.2）
  {const a=44.6,b=49.2;const F=FX(256,Math.round(256*G0/(b-a)),(g,e,W,Hh)=>{g.fillStyle='#9a5a44';g.fillRect(0,0,W,Hh);g.fillStyle='#b9a58c';g.fillRect(W*0.18,Hh*0.15,W*0.5,Hh*0.85);g.fillStyle='#4a4e52';g.fillRect(W*0.22,Hh*0.2,W*0.42,Hh*0.8);g.strokeStyle='#9aa0a6';g.lineWidth=2;for(let x=W*0.22;x<W*0.64;x+=8){g.beginPath();g.moveTo(x,Hh*0.2);g.lineTo(x,Hh);g.stroke();}for(let y=Hh*0.2;y<Hh;y+=10){g.beginPath();g.moveTo(W*0.22,y);g.lineTo(W*0.64,y);g.stroke();}});
   boxR(XB,XF,a,b,0,G0,[F,SIDEG,ROOF,MAT_CEIL,SIDEG,SIDEG],{col:1,block:1,map:'#9a5a44'});sidewalk(XF,a,-9,b,'paver');}
  // 7-TEN（z 49.4~61.4 可走進去）
  {const sx1=-23.6,sx2=XF,sz1=49.6,sz2=61.6,OR='#f58220',GN='#008061',RD='#e5202e';
   const U=WS({x1:sx1,x2:sx2,z1:sz1,z2:sz2,xb:XB,door:[6,8],store:1,seed:5,tile:'#d8cfb8',th:{c1:GN,c2:OR,uni:'#cfd3d6',short:'7-TEN',fridge:'冰涼飲料  COLD DRINKS',cafe:['城市精品','CITY PRIMO','#1d2a4a'],kiosk:'ibox',stool:'#e5202e'},
    posters:[[1.6,2.1,1.6,0.8,'#1d3a6e','精品咖啡','為咖啡極致而生'],[3.6,2.1,1.6,0.8,'#f2efe6','花香耶加雪菲','探索莊園新滋味','#3a4a6a'],[9.9,1.4,1.0,1.0,'#e5202e','集點換好禮','7-TEN 好鄰居']],
    picks:[['冰紅茶','冰紅茶',25],['御飯糰','鮭魚飯糰',35],['牛奶糖','牛奶糖',20]],
    sign:(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);for(const[y,c]of[[12,OR],[28,GN],[44,RD]]){g.fillStyle=c;g.fillRect(0,y,W*0.44,9);g.fillRect(W*0.56,y,W*0.44,9);}
     g.font='900 44px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillStyle=OR;g.fillText('7',W*0.47,30);g.font='900 18px sans-serif';g.fillStyle=GN;g.fillText('-TEN',W*0.525,40);}});
   boxR(sx2+0.02,sx2+0.6,sz1-0.3,sz2+0.3,0.15,0.04,PAINT('#e8c23a'),{cast:false});
   for(const z of[sz1-0.2,sz2+0.2])boxR(sx2-0.05,sx2+0.35,z-0.35,z+0.35,0,3.0,M('#d8cfb8'),{col:1});
   {const t=tex(128,256,(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle=GN;g.fillRect(0,0,W,Hh*0.42);g.font='900 80px sans-serif';g.textAlign='center';g.fillStyle=OR;g.fillText('7',W/2,90);g.fillStyle='#1f4fa8';g.fillRect(0,Hh*0.45,W,Hh*0.55);g.fillStyle='#fff';g.font='900 22px sans-serif';g.fillText('ATM',W/2,Hh*0.62);g.fillText('☕  🍴',W/2,Hh*0.85);},false);
    const m=new THREE.MeshLambertMaterial({map:t,emissive:0x333333,emissiveMap:t});boxR(XF-0.05,XF+0.65,61.9,62.3,4.4,2.6,[m,m,M('#fff'),M('#fff'),m,m],{cast:false});addLight(XF+1,5.5,62,'#ffffff',4,'sign');}
   {const b=signMat('精品咖啡','#1d3a6e','#e8d6a8',true,0.4);cyl(-9.0,0.15,60.6,0.03,0.03,2.6,M('#ccc'),5);vplane(-8.97,1.6,60.9,0.6,2,b,Math.PI/2);vplane(-9.03,1.6,60.9,0.6,2,b,-Math.PI/2);}
   decorScooter(-9.9,51,Math.PI/2+0.3);}
 }
}

// ===== 富華街口西北角：魷魚攤（照 Google 街景 193 富華街，店名改「魷鮮攤」）＋「學生運動服」招牌 =====
{const ZF=-50.47,X0=-16.2,X1=-9.3;
 const txt=(g,s,x,y,size,col,wt='900')=>{g.font=`${wt} ${size}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=col;g.fillText(s,x,y);};
 const sh=tex(256,192,(g,W,Hh)=>{g.fillStyle='#2f6f9e';g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=6){g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,y,W,2);}g.fillStyle='rgba(255,255,255,.25)';g.fillRect(70,60,90,8);},false);
 const gate=tex(128,192,(g,W,Hh)=>{g.fillStyle='#3a3632';g.fillRect(0,0,W,Hh);g.strokeStyle='#8a847a';g.lineWidth=3;for(let x=6;x<W;x+=12){g.beginPath();g.moveTo(x,0);g.lineTo(x,Hh);g.stroke();}g.fillStyle='#3d8a52';for(let k=0;k<4;k++)g.fillRect(14+k*26,70,18,22);},false);
 vplane(-15.4,1.35,ZF,1.6,2.5,new THREE.MeshLambertMaterial({map:gate}),0);
 const bd=tex(512,96,(g,W,Hh)=>{g.fillStyle='#e7dcc8';g.fillRect(0,0,W,Hh);g.strokeStyle='#6b4a32';g.lineWidth=4;g.strokeRect(4,4,W-8,Hh-8);txt(g,'魷  鮮  攤',W/2,Hh/2+2,52,'#2a2a2a','900');txt(g,'好吃',W-40,30,18,'#2a2a2a');txt(g,'不貴',W-40,62,18,'#2a2a2a');txt(g,'材美',40,30,18,'#2a2a2a');txt(g,'味鮮',40,62,18,'#2a2a2a');},false);
 window.__YX_BD=bd;
 addBox(-13,3.55,-49.6,7.6,0.06,1.9,TM(T_CORR,{color:'#9ea4a2'}),{rx:0.12,cast:true});
 const LT=new THREE.MeshLambertMaterial({color:'#d42a2a',emissive:0x3a0808});
 for(const[x,s]of[[-14.6,1],[-13.7,0.85],[-10.9,0.85]]){const l=new THREE.Mesh(new THREE.SphereGeometry(0.28*s,12,10),LT);l.scale.set(1,1.35,1);l.position.set(x,2.65,-49.9);S.add(l);}
 {const t=tex(64,128,(g,W,Hh)=>{g.fillStyle='#d42a2a';g.fillRect(0,0,W,Hh);txt(g,'魷',W/2,30,30,'#fff');txt(g,'魚',W/2,66,30,'#fff');txt(g,'羹',W/2,102,30,'#fff');},false);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,1.05,16),new THREE.MeshLambertMaterial({map:t,emissive:0x3a0808,emissiveMap:t}));c.position.set(-9.9,2.6,-49.8);c.rotation.y=-Math.PI/2;S.add(c);addLight(-10.6,2.4,-49.2,'#ff8a70',4,'sign');}
 for(let i=0;i<6;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(0.16,8,6),i%2?LT:M('#f2efe8'));l.scale.set(1,1.3,1);l.position.set(-8.6-i*0.02,3.05,-49+i*1.05);S.add(l);}
 // V57: 欄杆移除（店可以走進去）
 decorScooter(-15.8,-49.3,0.1);decorScooter(-15.0,-49.4,-0.1);
 {const g=new THREE.Group(),C=M('#2d6fd6');const b=new THREE.Mesh(new THREE.BoxGeometry(1.75,0.95,4.3),C);b.position.y=0.72;g.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.6,2.2),M('#26323b'));t.position.set(0,1.45,-0.4);g.add(t);
  for(const[dx,dz]of[[-0.85,1.4],[0.85,1.4],[-0.85,-1.4],[0.85,-1.4]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.25,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.34,dz);g.add(w);}g.position.set(-18.6,0.15,-48.8);g.rotation.y=Math.PI/2;S.add(g);addCol(-20.8,-49.7,-16.4,-47.9);}
 {const g=new THREE.Group();const cab=new THREE.Mesh(new THREE.BoxGeometry(1.7,1.6,1.5),M('#2f62c8'));cab.position.set(0,1.1,1.6);g.add(cab);const bed=new THREE.Mesh(new THREE.BoxGeometry(1.75,1.9,3.1),M('#3c4a4e'));bed.position.set(0,1.35,-0.7);g.add(bed);
  for(const[dx,dz]of[[-0.8,1.5],[0.8,1.5],[-0.8,-1.3],[0.8,-1.3]]){const w=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.24,12),M('#1a1a1a'));w.rotation.z=Math.PI/2;w.position.set(dx,0.32,dz);g.add(w);}g.position.set(-7.4,0.05,-54.5);S.add(g);addCol(-8.3,-57,-6.5,-52.3);}
 vplane(-8.95,3.2,-58,2.6,0.6,signMat('學生運動服','#c0392b','#fff',false,0.15),Math.PI/2);
 {const p=signMat('通學時段 07-08 12-13 16-17','#fff','#222',true,0.2);cyl(-8.4,0.15,-51.2,0.04,0.04,3.2,M('#8d9296'),6);vplane(-8.38,2.2,-51.2,0.5,0.7,p,Math.PI/2);}}

// ===== V57：舊店面全部改成可以走進去（一樓由 hollowBox 挖空，這裡用 SHOPIN 建店內）=====
{const EI=window.EXTRA_ITEMS;
 Object.assign(EI,{
  yf:[['堡','妘芳豬排堡',55,'現煎豬排・加蛋','food'],['吐','起司蛋吐司',35,'早餐經典','food'],['蘿','蘿蔔糕',35,'煎得金黃','food'],['奶','鮮奶茶',30,'冰涼順口','food'],['咖','拿鐵咖啡',45,'跑步加速 90 秒・收進背包','run'],['薯','薯餅',20,'外酥內軟','food']],
  lot:[['刮','刮刮樂（小）',100,'試試手氣・收進背包','item'],['樂','大樂透',50,'電腦選號・收進背包','item'],['威','威力彩',100,'週一、四開獎・收進背包','item'],['報','今日報紙',15,'看看三重新聞','news']],
  jy:[['飯','雞肉飯',40,'嘉義口味・油蔥香','food'],['蛋','加滷蛋',15,'滷得入味','food'],['湯','味噌湯',20,'暖胃','food'],['菜','燙青菜',35,'地瓜葉','food'],['茶','冬瓜茶',20,'古早味','food'],['豆','滷豆腐',15,'吸飽滷汁','food']],
  dyd:[['餅','團購餅乾',60,'一盒好分享・收進背包','item'],['麵','泡麵',25,'收進背包','item'],['衛','衛生紙',99,'團購價・收進背包','item'],['果','果乾',80,'收進背包','item'],['水','礦泉水',15,'收進背包・解渴','item']],
  mt:[['蛋','火腿蛋餅',40,'酥皮蛋餅','food'],['堡','鮪魚蛋堡',40,'早餐店經典','food'],['麵','鐵板麵',50,'黑胡椒醬','food'],['奶','奶茶',25,'早餐店奶茶','food'],['熱','熱狗',20,'炸熱狗','food'],['豆','豆漿',20,'無糖','food']],
  hb:[['堡','大帥牛肉堡',85,'招牌漢堡','food'],['雞','卡拉雞腿堡',75,'酥脆多汁','food'],['薯','薯條',40,'現炸','food'],['塊','雞塊',45,'6 塊','food'],['奶','紅茶拿鐵',40,'冰涼','food'],['咖','美式咖啡',45,'跑步加速 90 秒・收進背包','run']],
  hs:[['油','換機油',250,'機車保養一下','svc'],['胎','補胎',150,'快速修好','svc'],['電','電池檢查',0,'免費檢查','svc'],['帽','安全帽',600,'收進背包','item'],['衣','雨衣',150,'下雨天必備・收進背包','item']],
  my:[['烤','烤地瓜',50,'熱呼呼又香甜','food'],['紅','台農57號地瓜（一斤）',40,'收進背包','item'],['葉','地瓜葉',30,'收進背包','item'],['球','地瓜球',35,'QQ 的','food'],['乾','地瓜乾',60,'收進背包','item']],
  yx:[['羹','魷魚羹',55,'招牌・湯頭鮮甜','food'],['麵','魷魚羹麵',65,'加麵','food'],['米','魷魚羹米粉',65,'加米粉','food'],['燙','燙魷魚',120,'沾五味醬','food'],['飯','滷肉飯',35,'小碗','food']],
  zy:[['診','中醫看診',150,'把脈看看身體','svc'],['湯','四物湯',80,'溫補','food'],['茶','青草茶',30,'消暑','food'],['膏','痠痛藥膏',120,'收進背包','item']],
  hy:[['剪','洗剪',300,'剪完變清爽','svc'],['洗','洗頭',150,'舒服','svc'],['染','染髮',800,'換個髮色','svc']],
  qd:[['剪','男生理髮',200,'剪短頭髮','svc'],['刮','修面',100,'刮鬍子','svc'],['平','平頭',150,'夏天好整理','svc']]});
 const SD=(bg,fg,t,sub,acc)=>(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);if(acc){g.fillStyle=acc;g.fillRect(0,H-12,W,12);}SH_TXT(g,t,W/2,H*0.46,Math.min(64,W*0.8/t.length),fg);if(sub){g.font=`700 18px ${FONT}`;g.fillStyle=fg;g.textAlign='right';g.fillText(sub,W-20,H-22);}};
 const G2=new THREE.MeshLambertMaterial({color:'#2a2d30'});
 SHOPIN({x1:-24.5,x2:-14.5,z1:-81.2,z2:-72.9,face:'px',door:[3.4,5.0],kind:'breakfast',th:{key:'yf',name:'妘芳早午餐',hello:'「早安！今天想吃什麼？」',sub:'早午餐・豬排堡・鮮奶茶',c1:'#e8692c'},uni:'#e8692c',
  sign:SD('#e8692c','#fff7ef','妘芳 早午餐','248',''),menu:1,wall:'#f6ede2',floor:'#d9c3a5',seat:'#e8692c',counterTop:'#8a5a3a'});
 SHOPIN({x1:-22.5,x2:-14.5,z1:-72.3,z2:-66.7,face:'px',door:[1.8,3.4],kind:'grocery',th:{key:'lot',name:'公益彩券行',hello:'「祝你中大獎！」',sub:'刮刮樂・大樂透・威力彩',c1:'#d6281e'},uni:'#d6281e',
  sign:SD('#ffffff','#d6281e','公益彩券','刮刮樂',''),menu:1,menuBg:'#7a1410',wall:'#f4efe6',floor:'#d8d2c6',goodsCols:['#d6281e','#ffe14a','#2a62b8','#ffffff'],
  posters:[[1.2,1.8,1.0,1.2,'#d6281e','刮刮樂','頭獎 2000 萬','#ffe14a']]});
 SHOPIN({x1:-23.5,x2:-14.5,z1:-107.85,z2:-102.6,face:'px',door:[0.3,1.5],kind:'food',th:{key:'jy',name:'嘉義雞肉飯',hello:'「內用還外帶？」',sub:'雞肉飯・滷蛋・味噌湯',c1:'#c0392b'},uni:'#f4f1ea',tables:[[2.6,2.2],[2.6,4.4]],
  sign:SD('#f4d03f','#c0392b','嘉義雞肉飯','',''),menu:1,menuBg:'#3a2a20',wall:'#efe6d6',floor:'#c9bca8',seat:'#d9a24a'});
 SHOPIN({x1:-22.5,x2:-14.5,z1:-101.8,z2:-98.6,face:'px',door:[0.9,2.3],kind:'grocery',th:{key:'dyd',name:'多一點團購',hello:'「團購到貨囉！」',sub:'團購取貨・零食・日用品',c1:'#2d3e68'},uni:'#bfe0ea',counterU:[0.4,2.8],
  sign:SD('#bfe0ea','#2d3e68','✌ 多一點團購','EXTRA',''),menu:1,menuBg:'#2d3e68',wall:'#f3f1ec',floor:'#e2ddd2'});
 SHOPIN({x1:-22.5,x2:-14.5,z1:-97.8,z2:-94.8,face:'px',door:[0.3,1.6],kind:'breakfast',th:{key:'mt',name:'咪啼早餐',hello:'「早安～帥哥美女要吃什麼？」',sub:'蛋餅・蛋堡・鐵板麵',c1:'#3a9a48'},uni:'#3a9a48',counterU:[0.3,2.7],tables:[[1.5,2.0]],
  sign:SD('#f5f7f2','#2e8a3e','咪啼早餐','',' #3a9a48'.trim()),menu:1,wall:'#f7f1e3',floor:'#d6cdb9',seat:'#d8262c'});
 SHOPIN({x1:-27,x2:-15.8,z1:-121,z2:-112,face:'nz',door:[3.0,4.6],kind:'food',th:{key:'hb',name:'漢堡大帥',hello:'「歡迎光臨漢堡大帥！」',sub:'美味漢堡早午餐',c1:'#d81b74'},uni:'#d81b74',
  sign:SD('#d81b74','#ffffff','漢堡大帥','Brunch Chain','#2f6fb0'),menu:1,menuBg:'#d81b74',wall:'#fbf3f6',floor:'#e9d8de',seat:'#d81b74',tables:[[1.6,2.2],[1.6,4.4],[4.0,2.2],[4.0,4.4],[6.4,2.2],[6.4,4.4]],
  posters:[[7.2,1.6,1.6,1.2,'#d81b74','大帥牛肉堡','套餐 $129'],[9.4,1.6,1.4,1.2,'#f5d36a','薯條','French fries','#d81b74']]});
 SHOPIN({x1:-25,x2:-15,z1:-145.7,z2:-136.1,face:'px',door:[5.0,7.0],th:{key:'hs',name:'泓陞機車行',hello:'「機車要保養嗎？」',sub:'引擎保養・電池更換・輪胎維修',c1:'#1b1b1d'},uni:'#3a3f44',verb:'保養／買東西',
  sign:SD('#1b1b1d','#ffffff','泓陞 機車','引擎保養・電池更換・輪胎維修',''),menu:1,wall:'#e6e3dc',floor:'#8f9196',counter:'#5a5d60',counterTop:'#3a3f44',
  extra:h=>{for(let i=0;i<4;i++){const p=h.W(1.2+i*1.2,2.4);decorScooter(p[0],p[1],(h.PX?0:Math.PI/2)+0.15);}const p2=h.W(1.8,5.5);decorScooter(p2[0],p2[1],h.PX?Math.PI/2:0);
   const ts=SH_IE('#2a2a2a',0.1);for(let k=0;k<5;k++){const q=h.W(0.2,1.0+k*0.75);cyl(q[0],0.16,q[1],0.32,0.32,0.22,ts,14);}h.B(h.UL-0.8,h.UL,0.8,h.DL-3.2,0.16,1.8,SH_IE('#b8bcc0',0.2),{col:1});}});
 SHOPIN({x1:-19.6,x2:-9.6,z1:-172.5,z2:-158.3,face:'px',door:[6.0,7.8],kind:'grocery',th:{key:'my',name:'茂源地瓜農產行',hello:'「地瓜剛烤好，很香喔！」',sub:'台農57號・紅地瓜・地瓜葉・烤地瓜',c1:'#1f8a4a'},uni:'#1f8a4a',
  sign:SD('#1f8a4a','#ffffff','茂源地瓜農產行','TEL.(02)2985-XXXX',''),menu:1,menuBg:'#1f4a2a',wall:'#efe8d8',floor:'#bfb3a0',goodsCols:['#8a3b4a','#9b4a3a','#c9a46a','#7ab648'],
  extra:h=>{for(let i=0;i<5;i++){const p=h.W(2.0+i*1.6,1.4);cyl(p[0],0.16,p[1],0.36,0.3,0.36,SH_IE('#b08a4a',0.2),10);for(let k=0;k<5;k++){const sp=new THREE.Mesh(new THREE.SphereGeometry(0.09,6,5),M(pick(['#8a3b4a','#9b4a3a','#7a3040'])));sp.scale.set(1.6,0.9,0.9);sp.position.set(p[0]+R(-.14,.14),0.58,p[1]+R(-.14,.14));S.add(sp);}}
   const ov=h.W(h.UL-1.2,h.DL-3.2);cyl(ov[0],0.16,ov[1],0.42,0.42,0.9,SH_IE('#3a3a3a',0.2),12);cyl(ov[0],1.06,ov[1],0.12,0.12,1.6,SH_IE('#555'),8);}});
 SHOPIN({x1:-14.4,x2:-10.6,z1:-56.5,z2:-50.47,face:'pz',door:[1.2,2.6],kind:'food',th:{key:'yx',name:'魷鮮攤',hello:'「魷魚羹一碗嗎？」',sub:'好吃・不貴・材美・味鮮',c1:'#d42a2a'},uni:'#f4f1ea',H:3.25,counterU:[0.3,2.4],tables:[[2.8,1.4]],
  sign:(g,W,H)=>{g.fillStyle='#e7dcc8';g.fillRect(0,0,W,H);g.strokeStyle='#6b4a32';g.lineWidth=6;g.strokeRect(4,4,W-8,H-8);SH_TXT(g,'魷  鮮  攤',W/2,H/2,56,'#2a2a2a');},menu:1,menuBg:'#7a1a1a',wall:'#eee6da',floor:'#c4c0b8',seat:'#d42a2a'});
 // 右側灰框大樓一樓四間：葉隆中醫、好宇剪髮、琴弟理髮、7-TEN（招牌在樓上原本的位置）
 const HD=M('#4a4d50');
 const barber=h=>{const mir=new THREE.MeshLambertMaterial({color:'#cfe3ea',emissive:0x1a2a30});for(const u of[1.1,h.UL-1.1]){h.P(u,1.65,h.DL-0.03,0.9,1.0,mir,h.RO);const p=h.W(u,h.DL-1.0);cyl(p[0],0.16,p[1],0.12,0.2,0.45,SH_IE('#888'),8);cyl(p[0],0.61,p[1],0.3,0.3,0.12,SH_IE('#7a1e1e',0.2),12);h.B(u-0.3,u+0.3,h.DL-0.8,h.DL-0.7,0.73,0.55,SH_IE('#7a1e1e',0.2));}
  const pole=new THREE.MeshLambertMaterial({map:tex(32,128,(g,W,Hh)=>{for(let y=-W;y<Hh;y+=24){g.fillStyle='#d42a2a';g.beginPath();g.moveTo(0,y);g.lineTo(W,y+W);g.lineTo(W,y+W+8);g.lineTo(0,y+8);g.fill();g.fillStyle='#2a5ab8';g.beginPath();g.moveTo(0,y+12);g.lineTo(W,y+W+12);g.lineTo(W,y+W+20);g.lineTo(0,y+20);g.fill();}},false),emissive:0x222222});const q=h.W(-0.2,-0.3);cyl(q[0],1.2,q[1],0.12,0.12,0.9,pole,12);};
 SHOPIN({outer:SH_IE('#efeae2',0.25),x1:17,x2:26,z1:-95.7,z2:-91.15,face:'nx',door:[1.4,3.0],th:{key:'zy',name:'葉隆中醫診所',hello:'「請坐，哪裡不舒服？」',sub:'中醫內科・針灸・傷科',c1:'#7a2a1e'},uni:'#ffffff',verb:'看診／買東西',menu:1,menuBg:'#7a2a1e',headerMat:HD,wall:'#f4efe4',floor:'#cbbfa8',counterTop:'#6b4a32',
  extra:h=>{const dr=SH_IT(tex(256,256,(g,W,Hh)=>{g.fillStyle='#8a5a32';g.fillRect(0,0,W,Hh);for(let y=0;y<Hh;y+=32)for(let x=0;x<W;x+=32){g.fillStyle='#a56d3c';g.fillRect(x+2,y+2,28,28);g.fillStyle='#e9d7a8';g.fillRect(x+10,y+8,12,6);g.fillStyle='#d9b36a';g.beginPath();g.arc(x+16,y+22,2,0,7);g.fill();}},false),0.2);h.B(0.2,h.UL-0.2,h.DL-0.45,h.DL,0.16,2.6,dr,{col:1});
   for(const u of[1.0,2.0])h.C(u,0.16,1.4,0.2,0.2,0.45,SH_IE('#6b4a32',0.2),10);}});
 SHOPIN({outer:SH_IE('#efeae2',0.25),x1:17,x2:26,z1:-90.85,z2:-86.15,face:'nx',noW0:1,door:[1.4,3.0],th:{key:'hy',name:'好宇剪髮',hello:'「要剪什麼髮型？」',sub:'洗剪燙染',c1:'#7a3b22'},uni:'#2d3142',verb:'剪頭髮',menu:1,menuBg:'#7a3b22',headerMat:HD,wall:'#f6f2ea',floor:'#e2dcd2',counterD:2.6,counterU:[0.3,1.6],extra:barber});
 SHOPIN({outer:SH_IE('#efeae2',0.25),x1:17,x2:26,z1:-85.85,z2:-81.15,face:'nx',noW0:1,door:[1.4,3.0],th:{key:'qd',name:'琴弟理髮',hello:'「同學，要剪短嗎？」',sub:'男士理髮・修面',c1:'#c0392b'},uni:'#ffffff',verb:'剪頭髮',menu:1,menuBg:'#c0392b',headerMat:HD,wall:'#eef2f4',floor:'#d5d9dc',counterD:2.6,counterU:[0.3,1.6],extra:barber});
 SHOPIN({x1:17,x2:26,z1:-80.85,z2:-76.3,face:'nx',noW0:1,door:[1.4,3.0],kind:'grocery',th:{key:'s7',name:'7-TEN 七拾便利',hello:'「歡迎光臨！要加購嗎？」',sub:'思樂冰、大亨堡・7-TEN 好鄰居',c1:'#008061'},uni:'#e9e5dc',headerMat:HD,wall:'#f7f7f5',floor:'#e9e9e6',lamp:'#f4fbff',lampCol:'#f2fbff',
  goodsCols:['#f58220','#008061','#e5202e','#ffd23f','#3a86ff'],extra:h=>{const fr=new THREE.MeshLambertMaterial({color:'#dfeef4',emissive:0x223038});h.B(0.4,h.UL-0.4,h.DL-0.6,h.DL,0.16,2.1,fr,{col:1});}});
}
// ===== V59：OMG BURGER 我的漢堡（照片：老公寓一樓、白底招牌、橘色室內）＋全家轉角細節＋手畫地圖：家長接送區、停機車、公廁、停車場、藍色美語三棟、樂獅 =====
(window.__LATE=window.__LATE||[]).push(()=>{
 const EI=window.EXTRA_ITEMS;EI.omy=[['堡','經典牛肉堡',99,'雙層起司','food'],['豬','厚切豬排堡',89,'酥脆多汁','food'],['麵','辣味炒泡麵',79,'加蛋','food'],['餅','鬆餅',69,'淋蜂蜜','food'],['咖','美式咖啡',50,'跑步加速 90 秒・收進背包','run'],['奶','奶茶',35,'冰涼','food']];
 // 全家：轉角往富華街那面也有招牌帶、方形燈箱立柱、黃色公用電話、紅白柱
 {const bt=SH_IT(tex(1024,96,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#16a34a';g.fillRect(0,0,W,26);g.fillStyle='#0a74c9';g.fillRect(0,H-14,W,14);SH_TXT(g,'全佳 FamilyMark',W*0.3,H*0.56,40,'#0a74c9','900','sans-serif');},false),0.6);
  boxR(-23.6,-9.2,-37.7,-37.2,3.0,0.85,[M('#fff'),M('#fff'),M('#eee'),M('#ddd'),M('#fff'),bt],{cast:true});
  cyl(-8.8,0.15,-38.4,0.1,0.1,5.6,M('#2a2a2a'),8);const lb=SH_IT(tex(128,128,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#16a34a';g.fillRect(0,0,W,H*0.32);g.fillStyle='#0a74c9';g.fillRect(0,H*0.84,W,H*0.16);SH_TXT(g,'FamilyMark',W/2,H*0.58,20,'#0a74c9','900','sans-serif');},false),0.8);
  boxR(-9.5,-8.1,-38.6,-38.2,4.6,1.4,[lb,lb,M('#ddd'),M('#ddd'),lb,lb],{cast:true});
  boxR(-9.9,-9.6,-34.2,-33.8,1.0,0.7,M('#f2c12e'),{cast:false});const sp=new THREE.MeshLambertMaterial({map:tex(32,128,(g,W,H)=>{for(let y=0;y<H;y+=16){g.fillStyle=(y/16)%2?'#f4f4f2':'#e8541e';g.fillRect(0,y,W,16);}},false)});cyl(-9.4,0.15,-27.4,0.12,0.12,3.0,sp,10);}
 // ---- 手畫地圖：學校前（FR_Z）家長接送區、停機車、公廁、路邊停車場、藍色美語三棟、樂獅 ----
 {const Y=PAINT('#f2c12e');const zA=FR_Z-4.6,zB=FR_Z-1.6;for(const x of[18,34])flat(x,(zA+zB)/2,0.15,zB-zA,Y,0.04);flat(26,zA,16,0.15,Y,0.04);flat(26,zB,16,0.15,Y,0.04);for(let x=18;x<34;x+=1.4)flat(x+0.7,(zA+zB)/2,0.12,2.6,Y,0.04,0.6);
  const tt=new THREE.MeshLambertMaterial({map:tex(512,64,(g,W,H)=>{g.clearRect(0,0,W,H);SH_TXT(g,'家 長 接 送 區',W/2,H/2,48,'#f2c12e');},false),transparent:true});flat(26,(zA+zB)/2-0.05,10,1.2,tt,0.05,Math.PI);
  cyl(17.4,0.15,FR_Z-5.2,0.05,0.05,2.6,M('#8d9296'),6);vplane(17.4,2.4,FR_Z-5.18,1.2,0.5,signMat('家長接送區','#1f5fa8','#fff',false,0.2),0);vplane(17.4,2.4,FR_Z-5.22,1.2,0.5,signMat('家長接送區','#1f5fa8','#fff',false,0.2),Math.PI);
  const W2=PAINT('#f2f2ee');flat(42,zA,14,0.12,W2,0.04);flat(42,zB,14,0.12,W2,0.04);for(let x=35;x<=49;x+=1)flat(x,(zA+zB)/2,0.1,3,W2,0.04);
  for(let x=35.5;x<49;x+=1)decorScooter(x,(zA+zB)/2,R(-.15,.15));const ms=signMat('機車停車區','#1f5fa8','#fff',false,0.2);cyl(49.8,0.15,FR_Z-5.2,0.05,0.05,2.6,M('#8d9296'),6);vplane(49.8,2.4,FR_Z-5.18,1.2,0.5,ms,0);vplane(49.8,2.4,FR_Z-5.22,1.2,0.5,ms,Math.PI);}
 {const x1=16.2,x2=20.2,z1=-172.7,z2=-169.2;boxR(x1,x2,z1,z2,0.15,2.8,[M('#cfc6b6'),M('#cfc6b6'),M('#7a8a7a'),M('#ddd'),M('#cfc6b6'),M('#cfc6b6')],{col:1,block:1});boxR(x1-0.3,x2+0.3,z1-0.3,z2+0.3,2.95,0.15,M('#5f7a64'),{});
  for(const[z,t,c]of[[-171.8,'男','#1f5fa8'],[-170.1,'女','#c0392b']]){vplane(x2+0.02,1.9,z,0.5,0.5,signMat(t,c,'#fff',false,0.3),Math.PI/2);vplane(x2+0.02,1.1,z,0.7,1.6,M('#5a6a72'),Math.PI/2);}
  vplane(x2+0.03,2.6,(z1+z2)/2,2.2,0.35,signMat('公共廁所','#2a6a4a','#fff',false,0.2),Math.PI/2);}
 {const X1=61,X2=77,Z1=-172.5,Z2=-158;boxR(X1,X2,Z1,Z2,0,0.15,[CURB,CURB,stdMat(T_ASPHALT,0.95,0.3),CURB,CURB,CURB],{cast:false});walkRects.push([X1,Z1,X2,Z2,0.15]);mapRects.push([X1,Z1,X2,Z2,'#6a6a6a']);
  const W3=PAINT('#f2f2ee');for(let x=X1+0.5;x<=X2;x+=2.6){flat(x,Z1+2.6,0.12,5,W3,0.16);}flat((X1+X2)/2,Z1+5.1,X2-X1-1,0.12,W3,0.16);
  vplane(X1+0.6,2.2,Z2+0.05,1.6,0.8,signMat('P 停車場','#1f5fa8','#fff',false,0.2),0);cyl(X1+0.6,0.15,Z2+0.1,0.05,0.05,1.8,M('#8d9296'),6);
  for(let x=X1+1.8,i=0;x<X2-1;x+=2.6,i++)if(i!==2){const c=makeCar(pick(CAR_COLS));c.g.position.set(x,0.15,Z1+2.6);c.g.rotation.y=i%2?0:Math.PI;scene.add(c.g);}}
 {const BL=(()=>{const[m,e]=tex2(256,256,(g,e,W,H)=>{g.fillStyle='#4a7ab8';g.fillRect(0,0,W,H);for(let f=0;f<2;f++){const y=f*128;g.fillStyle='#e8eef4';g.fillRect(20,y+24,W-40,70);g.fillStyle='#2a3a4a';g.fillRect(26,y+30,W-52,58);if(rnd()<0.5){e.fillStyle='#fff1d0';e.fillRect(26,y+30,W-52,58);}g.fillStyle='#e8eef4';g.fillRect(0,y+110,W,8);}},true);return nightEmi(TM(m,{emissiveMap:e}),0.4);})();
  for(let i=0;i<3;i++){const x1=78+i*7.6,x2=x1+7,z1=-172.5,z2=-156;boxR(x1,x2,z1,z2,0,13,[M('#c9d2dc'),M('#c9d2dc'),M('#7d8a96'),MAT_CEIL,M('#c9d2dc'),BL],{tu:7,tv:6.4,col:1,block:1,map:'#4a7ab8'});
   vplane((x1+x2)/2,3.7,z1-0.03,6,0.9,signMat(i===1?'弋菓美語 EGO English':'弋菓美語','#1f5fa8','#fff',false,0.25),Math.PI);vplane((x1+x2)/2,1.6,z1-0.03,3,2.4,new THREE.MeshLambertMaterial({color:'#bfe0f0',emissive:0x22303a}),Math.PI);addLight((x1+x2)/2,3.6,z1-1.2,'#eef6ff',5,'sign');}}
 {const t=signMat('樂獅 兒童體能館','#e8731e','#fff',false,0.25);vplane(56,4.2,-121.95,10,1.0,t,Math.PI);addLight(56,4,-123,'#fff0d8',5,'sign');}
});
// ===== V60：其餘店家室內各自不同、全家窗邊吧台、新學森補習班可進去、仁義街東側林蔭道＋葛拉芭朵藝術學苑、莫內特廣場路燈花台 =====
(window.__LATE=window.__LATE||[]).push(()=>{
 SHOPIN({x1:-19.6,x2:-9.6,z1:31.5,z2:44.3,face:'px',door:[7.8,9.6],th:{key:'xx',name:'新學森文理補習班',hello:'「同學，要報名嗎？」',sub:'國中部・國小部・課後安親',c1:'#1f8a86'},uni:'#2a9a96',verb:'報名課程',menu:1,menuBg:'#1f8a86',signSide:'#1f8a86',
  sign:(g,W,H)=>{g.fillStyle='#1f8a86';g.fillRect(0,0,W,H);SH_TXT(g,'新 學 森 文 理 補 習 班',W*0.45,H/2,54,'#f4e6c8');SH_TXT(g,'國中部',W*0.92,H*0.3,18,'#f4e6c8');SH_TXT(g,'國小部',W*0.92,H*0.7,18,'#f4e6c8');}});
 // 全家：窗邊吧台＋高腳椅、冰櫃、咖啡豆壁畫
 {const xF=-9.6;boxR(xF-0.95,xF-0.5,-36.8,-32.4,1.0,0.05,M('#b88a55'),{col:1});for(let z=-36.4;z<-32.6;z+=0.75){cyl(xF-1.3,0.16,z,0.025,0.035,0.62,M('#8a7a6a'),5);cyl(xF-1.3,0.78,z,0.18,0.18,0.05,M('#b07a4a'),12);}
  boxR(xF-3.4,xF-2.6,-36.6,-34.2,0.16,0.8,M('#f4f4f2'),{col:1});boxR(xF-3.35,xF-2.65,-36.55,-34.25,0.96,0.04,new THREE.MeshLambertMaterial({color:'#bfe3f0',emissive:0x223a44}));
  const art=SH_IT(tex(256,128,(g,W,H)=>{g.fillStyle='#e8ecef';g.fillRect(0,0,W,H);g.strokeStyle='#b9c2c8';for(let i=0;i<8;i++){g.beginPath();g.moveTo(R(0,W),R(0,H));g.lineTo(R(0,W),R(0,H));g.stroke();}g.fillStyle='#5a8a3a';g.beginPath();g.ellipse(W*0.6,H*0.3,30,12,0.4,0,7);g.fill();for(let i=0;i<5;i++){g.fillStyle='#c8302a';g.beginPath();g.arc(W*0.55+i*10,H*0.45+(i%2)*8,7,0,7);g.fill();}for(let i=0;i<9;i++){g.fillStyle='#6a4428';g.beginPath();g.ellipse(W*0.2+i*9,H*0.7+(i%3)*6,6,4,0.5,0,7);g.fill();}},false),0.3);
  vplane(-12.5,2.0,-37.0,3.0,1.5,art,0);}
 // 仁義街東側林蔭道（影片二 381~407 號）：建築側第二排大樹＋綠籬
 for(let z=-34;z<24;z+=7){if(Math.abs(z-(-5))<3)continue;tree(13.6,z,1.35,'big');boxR(12.6,14.6,z-1,z+1,0.15,0.35,[CURB,CURB,grassMat(),CURB,CURB,CURB],{cast:false,col:1});}
 for(let z=-36;z<24;z+=3.4){if(Math.abs(z-(-5))<4)continue;boxR(15.1,15.7,z,z+2.8,0.15,0.75,M('#3f7a35'),{cast:true});}
 // 葛拉芭朵藝術學苑（黃光玻璃店面＋黑色招牌）
 {const z0=-8.5,z1=-1.5;const sf=nightEmi(TM(tex(512,256,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H*0.28);SH_TXT(g,'葛拉芭朵藝術學苑',W*0.45,H*0.1,28,'#fff');SH_TXT(g,'GRABADO ART STUDIO',W*0.45,H*0.21,14,'#ddd','800','sans-serif');g.fillStyle='#e8392e';g.beginPath();g.arc(W*0.06,H*0.14,18,0,7);g.fill();
   g.fillStyle='#f2d84a';g.fillRect(10,H*0.32,W-20,H*0.66);for(let i=0;i<6;i++){g.fillStyle=pick(['#e8735a','#5a8ac8','#7ab648','#c86ab0']);g.fillRect(30+i*78,H*0.45,50,H*0.3);}g.strokeStyle='#2a2a2a';g.lineWidth=6;for(let x=10;x<W;x+=W/4){g.beginPath();g.moveTo(x,H*0.32);g.lineTo(x,H);g.stroke();}},false),{}),0.7);
  vplane(15.97,1.9,(z0+z1)/2,z1-z0,3.6,sf,-Math.PI/2);addLight(14.5,2.6,(z0+z1)/2,'#ffe8a0',6,'shop');}
 // 莫內特（248 號）廣場：黑色社區路燈、紅磚花台綠籬
 for(const z of[-62,-54,-46]){cyl(20.5,0.16,z,0.06,0.08,3.6,M('#232527'),8);boxR(20.3,20.7,z-0.2,z+0.2,3.76,0.45,LAMP_WARM,{cast:false});addLight(20.5,3.9,z,'#ffd9a0',5,'lamp');addCol(20.4,z-0.1,20.6,z+0.1);
  boxR(17.2,19.4,z+1.2,z+3.4,0.15,0.5,M('#b5563e'),{col:1,cast:false});boxR(17.35,19.25,z+1.35,z+3.25,0.65,0.4,M('#3f7a35'),{});for(let k=0;k<4;k++){const f=new THREE.Mesh(G_BLOB,M('#c8303a'));f.scale.setScalar(0.12);f.position.set(17.6+k*0.5,1.1,z+2.3+R(-.4,.4));S.add(f);}}
});
