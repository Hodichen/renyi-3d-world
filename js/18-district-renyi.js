/* 三重漫遊 — 18-district-renyi.js
 * 建築管理：仁義街、通華街、進安街、自強路
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// ===== 進安公園：星座羅盤廣場（照影片）、垃圾桶 =====
{const cx=38.5,cz=-151.5,Rr=3.6;const t=tex(512,512,(g,W,H)=>{const c=W/2;g.fillStyle='#b9b6ae';g.fillRect(0,0,W,H);
  const cols=['#c8b48c','#6f93b8','#9a9a98','#b7a57e','#7f9fbf','#a8a69e'];for(let i=0;i<12;i++){const a0=i/12*Math.PI*2,a1=(i+1)/12*Math.PI*2;g.fillStyle=cols[i%6];g.beginPath();g.moveTo(c,c);g.arc(c,c,c*0.96,a0,a1);g.fill();}
  g.strokeStyle='#8a5a40';g.lineWidth=6;g.beginPath();g.arc(c,c,c*0.96,0,7);g.stroke();g.lineWidth=3;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;g.beginPath();g.moveTo(c+Math.cos(a)*c*0.3,c+Math.sin(a)*c*0.3);g.lineTo(c+Math.cos(a)*c*0.96,c+Math.sin(a)*c*0.96);g.stroke();}
  const Z=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];g.fillStyle='#2f2f33';g.font='bold 44px sans-serif';g.textAlign='center';g.textBaseline='middle';for(let i=0;i<12;i++){const a=(i+0.5)/12*Math.PI*2;g.save();g.translate(c+Math.cos(a)*c*0.68,c+Math.sin(a)*c*0.68);g.rotate(a+Math.PI/2);g.fillText(Z[i],0,0);g.restore();}
  g.fillStyle='#8e8b84';g.beginPath();g.arc(c,c,c*0.3,0,7);g.fill();g.fillStyle='#d9d4c8';g.beginPath();for(let k=0;k<10;k++){const a=k/10*Math.PI*2-Math.PI/2,r=k%2?c*0.11:c*0.27;g.lineTo(c+Math.cos(a)*r,c+Math.sin(a)*r);}g.fill();
  speckle(g,W,H,3000,['#555','#eee'],1.4,.08,.25);},false);
 const m=new THREE.Mesh(new THREE.CircleGeometry(Rr,48),PAINT('#fff',{map:t,polygonOffsetFactor:-4,polygonOffsetUnits:-8}));m.rotation.x=-Math.PI/2;m.position.set(cx,0.172,cz);m.receiveShadow=true;S.add(m);
 const BIN=M('#7c8085'),BINT=M('#5f6368');
 for(const[x,z]of[[16.6,-149],[30.5,-136.6],[45,-170.6],[33.8,-147]]){boxR(x-0.55,x+0.55,z-0.45,z+0.45,0.15,0.45,M('#a3a19b'),{col:1});cyl(x,0.6,z,0.24,0.22,0.62,BIN,14);cyl(x,1.22,z,0.26,0.26,0.05,BINT,14);boxR(x-0.12,x+0.12,z-0.25,z-0.2,0.95,0.15,M('#d9534f'),{cast:false});}}

// ===== 進安公園旁人行道：碎石拼花磚（照影片）=====
{const t=tex(512,512,(g,W,H)=>{g.fillStyle='#e9e8e3';g.fillRect(0,0,W,H);const pts=[];for(let i=0;i<70;i++)pts.push([R(0,W),R(0,H)]);
  for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2){let b=1e9,b2=1e9,bi=0;for(let i=0;i<pts.length;i++){for(const[ox,oy]of[[0,0],[W,0],[-W,0],[0,H],[0,-H]]){const d=(x-pts[i][0]-ox)**2+(y-pts[i][1]-oy)**2;if(d<b){b2=b;b=d;bi=i;}else if(d<b2)b2=d;}}
   if(Math.sqrt(b2)-Math.sqrt(b)<3){g.fillStyle='#f7f7f4';g.fillRect(x,y,2,2);}else{const v=['#5d6266','#6a6f73','#545a5e','#72777b'][bi%4];g.fillStyle=v;g.fillRect(x,y,2,2);}}
  speckle(g,W,H,2500,['#3d4044','#8a8f93'],1.2,.2,.5);},true);t.repeat.set(10/5,44/5);
 flat(10,-154,10,44,PAINT('#fff',{map:t}),0.157);}
// ===== V64：仁義街×通華街 轉角「FamilyMark 全佳」（照 Google 地圖：全家三重通華店 仁義街 317 號）＋進安街（照 Google 地圖店家：重揚官邸、巴黎莫內、國泰一品、萊爾富、永慶不動產、Yoogup!）=====
(window.__LATE=window.__LATE||[]).push(()=>{
 const SS=window.SHOP_STYLE,EI=window.EXTRA_ITEMS;
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const GLS=new THREE.MeshLambertMaterial({color:'#cfe8f2',transparent:true,opacity:0.25,depthWrite:false});
 const CONV=(c1,goods)=>({cf:{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6',lamp:'#f4fbff',lampCol:'#f2fbff',goodsCols:goods},deco:{bar:[0.3,2.6,'#b88a55'],freezers:[[5.5,9.6,9.8,0]],band:c1}});
 // ---------- 全佳（通華店）：仁義街東側、通華街南側轉角 ----------
 {const x1=16,x2=28,z1=189.3,z2=200.8,BL='#0a74c9',GR='#16a34a',key='fm_th';
  SS[key]=CONV(BL,['#0a74c9','#16a34a','#e5202e','#ffd23f','#ffffff']);EI[key]=STORE_ITEMS.fm;
  SHOPIN({x1,x2,z1,z2,face:'nx',door:[4.8,6.7],noW0:true,th:{key,name:'FamilyMark 全佳',hello:'「歡迎光臨～需要載具嗎？」',sub:'通華門市・24 小時',c1:BL},uni:'#1e88d8',verb:'購物',outer:M('#c9c4b8'),
   sign:(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle=GR;g.fillRect(0,0,W,16);g.fillStyle=BL;g.fillRect(0,Hh-8,W,8);g.fillStyle=BL;g.fillRect(W*0.36,24,22,10);g.fillStyle=GR;g.fillRect(W*0.36,36,22,10);
    g.font=`900 30px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=BL;g.fillText('FamilyMark',W*0.47,36);g.font=`900 20px ${FONT}`;g.fillStyle=GR;g.fillText('全佳便利商店 通華店',W*0.66,36);}});
  // 通華街那面：整片玻璃＋招牌帶
  boxR(x1,x2,z1-0.15,z1,0,0.45,M('#d8cfbe'),{col:1});boxR(x1,x2,z1-0.12,z1-0.05,0.45,2.55,GLS,{col:1});for(let x=x1;x<=x2;x+=2.4)boxR(x-0.06,x+0.06,z1-0.16,z1,0,3.0,M('#cfd0cc'),{});
  const bt=TXE(1024,96,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=GR;g.fillRect(0,0,W,22);g.fillStyle=BL;g.fillRect(0,H-12,W,12);g.font=`900 40px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=BL;g.fillText('FamilyMark',W*0.42,56);g.font=`900 30px ${FONT}`;g.fillStyle=GR;g.fillText('全佳',W*0.68,56);},0.6);
  boxR(x1-0.3,x2,z1-0.55,z1-0.1,3.0,0.85,[M('#ddd'),M('#ddd'),M('#ddd'),M('#ddd'),M('#ddd'),bt],{});
  // 立柱燈箱、機車、腳踏車
  cyl(9.0,0.15,187.6,0.1,0.1,6.6,M('#2b2b2e'),8);{const ps=TXE(256,256,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=GR;g.fillRect(0,0,W,70);g.fillStyle=BL;g.fillRect(0,H-30,W,30);SH_TXT(g,'FamilyMark',W/2,140,40,BL,'900','sans-serif');SH_TXT(g,'全佳',W/2,192,32,GR);},0.6);
   boxR(8.8,9.2,186.8,188.4,5.0,1.6,[ps,ps,M('#eee'),M('#eee'),ps,ps],{cast:false});addLight(9.8,5.6,187.6,'#f2fbff',5,'sign');}
  for(let i=0;i<5;i++)decorScooter(14.6,193.5+i*0.9,-Math.PI/2+R(-0.15,0.15));for(let i=0;i<2;i++)decorBike(13.2,198.5+i*0.7,-Math.PI/2+0.3,0.9);
  for(let i=0;i<2;i++)addPed([9.5,187,9.5,214]);idle(14.8,196,-Math.PI/2,{style:'pony'});}
 // ---------- 進安街西側（面向進安街，x=JA_X-9）----------
 const XF=JA_X-9;
 const plate=(z,y,w,h,name,sub,bg='#2a2622',fg='#e0c070')=>{vplane(XF+0.06,y,z,w,h,TXE(256,96,(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(5,5,W-10,H-10);SH_TXT(g,name,W/2,40,Math.min(44,(W-30)/name.length),fg,'900','serif');if(sub)SH_TXT(g,sub,W/2,76,16,fg);},0.4),Math.PI/2);};
 const lobby=(z,w)=>{boxR(XF-0.4,XF+0.02,z-w/2,z+w/2,0.15,3.2,GLS,{col:1});vplane(XF+0.04,1.7,z,w-0.2,3.0,TXE(128,96,(g,W,H)=>{g.fillStyle='#3a4248';g.fillRect(0,0,W,H);g.fillStyle='#ffe9b8';g.fillRect(W*0.1,H*0.2,W*0.8,H*0.6);g.strokeStyle='#c9b27a';g.lineWidth=3;for(let x=0;x<W;x+=W/4){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}},0.5),Math.PI/2);
  const ca=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.18,w+1),M('#2a2622'));ca.position.set(XF+1.0,3.4,z);S.add(ca);};
 // 重揚官第（碧華街口、面向進安公園）：石材外牆 12 樓
 tower(46,XF,BI_Z+9,BI_Z+36,12,0,false);plate(BI_Z+22,4.6,4.2,1.4,'重揚官第','進安街 190～198 號');lobby(BI_Z+26,3);
 vplane(56,4.6,BI_Z+8.94,4.2,1.4,TXE(256,96,(g,W,H)=>{g.fillStyle='#2a2622';g.fillRect(0,0,W,H);g.strokeStyle='#e0c070';g.lineWidth=4;g.strokeRect(5,5,W-10,H-10);SH_TXT(g,'重揚官第',W/2,48,44,'#e0c070','900','serif');},0.4),Math.PI);
 tower(46,XF,-82,-52,16,1,false,[[XF-10,XF,-80.6,-72.4],[XF-10,XF,-71.6,-62.4],[XF-10,XF,-61.6,-53.4]]);/*V77 三間店面*/
 // 巴黎莫內特（進安街 166 號）
 tower(46,XF,-42,-10,18,2,false);plate(-26,4.6,4.4,1.4,'巴黎莫內特','進安街 166 號','#f2ece0','#6a4a3a');lobby(-20,3);
 tower(46,XF,-2,30,15,3,false);
 // 國泰一晶（進安街 92 號）：兩棟＋前面林蔭步道、綠籬、警衛室
 for(const[a,b]of[[40,80],[88,128]])tower(44,XF-4,a,b,20,1,false);
 sidewalk(XF-4,38,XF+1,130,'paver');for(let z=42;z<128;z+=6.5){tree(XF-1.5,z,0.9,'street');}boxR(XF-0.6,XF+0.5,40,82,0.15,0.6,M('#3f7a3a'),{col:1});boxR(XF-0.6,XF+0.5,86,128,0.15,0.6,M('#3f7a3a'),{col:1});
 boxR(XF-3.4,XF-1.2,82.6,85.4,0.15,2.6,M('#e8e4dc'),{col:1});vplane(XF-1.16,1.6,84,2.0,1.0,GLS,Math.PI/2);plate(84,3.3,3.4,1.0,'國泰一晶','進安街 92 號');
 // 萊爾福＋永晴不動產（進安街 76、78 號，通華街北側）
 {const z1=137,z2=174;tower(46,XF,z1,z2,18,1,false,[[XF-10,XF,149,173.6],[XF-10,XF,138.4,148.8]]);
  const HR='#e60f1e',HB='#0a4aa0',key='hl_ja';SS[key]=CONV(HR,['#e60f1e','#0a4aa0','#f39800','#ffffff','#ffd23f']);
  EI[key]=[['蛋','茶葉蛋',13,'滷得入味','food'],['飯','排骨飯（便當）',89,'厚切排骨・飯很香','food'],['飯','御飯糰',35,'鮭魚口味','food'],['咖','Hi 咖啡（拿鐵）',45,'跑步加速 90 秒・收進背包','run'],['包','肉包',25,'熱熱的','food'],['乖','綠色乖乖',25,'收進背包','item']];
  SHOPIN({x1:XF-10,x2:XF,z1:158.4,z2:173.4,face:'px',door:[6.6,8.5],th:{key,name:'Hi-Lift 萊爾福',hello:'「歡迎光臨萊爾福～」',sub:'進安門市・24 小時',c1:HR},uni:'#e60f1e',verb:'購物',outer:M('#c9c4b8'),
   sign:(g,W,Hh)=>{g.fillStyle='#fff';g.fillRect(0,0,W,Hh);g.fillStyle=HR;g.fillRect(0,0,W,14);g.fillStyle='#f39800';g.fillRect(0,14,W,6);g.fillStyle=HB;g.fillRect(0,Hh-10,W,10);g.font=`italic 900 40px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=HR;g.fillText('Hi-Lift',W*0.4,52);g.font=`900 26px ${FONT}`;g.fillStyle=HB;g.fillText('萊爾福',W*0.62,52);}});
  const key2='yc_ja';SS[key2]={cf:{kind:'none',wall:'#fbf8ee',floor:'#d9d2c2',counterU:[0.4,2.2],counterD:2.0,counter:'#f6c31e',counterTop:'#2f6a3a'},deco:{band:'#f6c31e'}};
  EI[key2]=[['看','看房子',0,'帶你去看物件','svc'],['問','問房價',0,'實價登錄查詢','svc'],['租','找租屋',0,'套房・兩房','svc']];
  SHOPIN({x1:XF-10,x2:XF,z1:149.2,z2:158.0,face:'px',door:[3.4,5.3],th:{key:key2,name:'永晴不動產',hello:'「歡迎！想買房還是租房？」',sub:'重劃進安加盟店',c1:'#2f6a3a'},uni:'#2f6a3a',verb:'服務',outer:M('#c9c4b8'),
   sign:(g,W,Hh)=>{g.fillStyle='#f6c31e';g.fillRect(0,0,W,Hh);g.fillStyle='#2f6a3a';g.fillRect(0,Hh-12,W,12);g.font=`900 44px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1d3a1a';g.fillText('永晴不動產',W*0.45,44);g.font=`800 20px ${FONT}`;g.fillText('重劃進安加盟店',W*0.78,46);}});
  for(let z=150;z<157;z+=1.2)decorScooter(XF+1.6,z,Math.PI/2+R(-0.15,0.15));idle(XF+1.4,165,Math.PI/2,{});idle(XF+2.0,159,-Math.PI/2,{style:'pony'});}
 // Yoogap!（進安街 52 號，通華街南側轉角）＋大樓
 {tower(46,XF,186,233,16,2,false,[[XF-9,XF,186.4,195.6]]);
  const key='yg_ja';SS[key]={cf:{kind:'food',wall:'#fbfaf6',floor:'#e8e2d4',tables:[[1.4,2.2],[1.4,4.4],[3.6,2.2],[3.6,4.4]],seat:'#2a6ab0',counterU:[5.6,8.8],counterD:6.0,counter:'#f4f2ee',counterTop:'#c9a46a'},deco:{band:'#2a6ab0'}};
  EI[key]=[['優','手工希臘優格',150,'加蜂蜜・格蘭諾拉','food'],['貝','鮭魚貝果',180,'現烤','food'],['奶','鮮奶茶',80,'','food'],['咖','拿鐵',90,'跑步加速 90 秒・收進背包','run']];
  SHOPIN({x1:XF-9,x2:XF,z1:186.6,z2:195.4,face:'px',door:[2.6,4.5],th:{key,name:'Yoogap! 優格早午餐',hello:'「早安～今天的優格是手工做的喔！」',sub:'進安街 52 號・通華街口',c1:'#2a6ab0'},uni:'#2a6ab0',verb:'點餐',outer:M('#e8e4dc'),
   sign:(g,W,Hh)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,W,Hh);g.fillStyle='#2a6ab0';g.fillRect(0,Hh-8,W,8);g.font=`italic 900 52px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#2a6ab0';g.fillText('Yoogap!',W*0.42,44);g.font=`800 20px ${FONT}`;g.fillStyle='#5a5a5a';g.fillText('希臘優格・貝果・早午餐',W*0.72,46);}});
  boxR(XF-9,XF,186.25,186.4,0.15,2.6,GLS,{col:1});
  for(const z of[188.5,193.5]){boxR(XF+0.6,XF+1.3,z-0.35,z+0.35,0.15,0.72,M('#f4f2ee'),{col:1});for(const dz of[-0.6,0.6])cyl(XF+0.95,0.15,z+dz,0.18,0.18,0.42,M('#2a6ab0'),10);}
  idle(XF+0.95,189.1,Math.PI,{style:'pony'});idle(XF+0.95,192.9,0,{});}
 // 進安街多一點人
 for(let i=0;i<6;i++)addPed([JA_X-6,BI_Z+8,JA_X-6,ZE-4]);for(let i=0;i<4;i++)addPed([JA_X+6,BI_Z+8,JA_X+6,ZE-4]);
});
// ===== V74：進安街照 Google 街景（Claude 用 Chrome 看的）：兩側寬人行道＋行道樹＋綠籬花台、北段豪宅石材平台＋階梯＋拱門雕塑、中段汽車美容鐵皮棚、樂獅文教 =====
(window.__LATE=window.__LATE||[]).push(()=>{
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const SS=window.SHOP_STYLE,EI=window.EXTRA_ITEMS; const STONE=M('#b9ad9a'),STONE2=M('#a89c88'),HEDGE=M('#3f7a3a'),HEDGE2=M('#4f8a3a'),DK=M('#5a5650');
 const XE=JA_X+9,XW=JA_X-9;
 // 花台綠籬（人行道靠車道那邊，每 9m 一個）
 for(const[a,b]of[[BI_Z+8,TH_Z-8],[TH_Z+8,ZE-4]])for(let z=a+2;z<b-4;z+=9){for(const x of[JA_X-5.6,JA_X+5.6]){boxR(x-0.55,x+0.55,z,z+3.2,0.15,0.5,DK,{cast:false,col:1});boxR(x-0.45,x+0.45,z+0.1,z+3.1,0.65,0.35,rnd()<0.5?HEDGE:HEDGE2,{cast:false});}}
 // 西側寬人行道：長椅、車阻
 for(let z=BI_Z+14;z<TH_Z-10;z+=22){bench(JA_X-7.2,z,Math.PI/2);}
 for(let z=BI_Z+10;z<TH_Z-8;z+=6)cyl(JA_X-4.4,0.15,z,0.08,0.08,0.75,M('#2b2b2e'),8);
 // 東側路邊機車
 for(const[a,b]of[[-60,-40],[10,30],[100,120]])for(let z=a;z<b;z+=0.95)decorScooter(JA_X+3.0,z,-Math.PI/2+R(-0.12,0.12));
 // 東側大樓：石材平台＋綠籬＋中間階梯入口
 const SEGS=(a,b,sk)=>{let r=[[a,b]];for(const[c,d]of sk){const o=[];for(const[p,q]of r){if(d<=p||c>=q){o.push([p,q]);continue;}if(c-p>0.6)o.push([p,c]);if(q-d>0.6)o.push([d,q]);}r=o;}return r;};
 const podium=(z1,z2,gate,name,sk=[])=>{const zc=(z1+z2)/2;sk=sk.map(([a,b])=>[a-0.6,b+0.6]);
  for(const[a,b]of SEGS(z1,zc-2.2,sk))boxR(XE-1.6,XE,a,b,0.15,0.75,STONE,{col:1});for(const[a,b]of SEGS(zc+2.2,z2,sk))boxR(XE-1.6,XE,a,b,0.15,0.75,STONE,{col:1});
  for(const[a,b]of SEGS(z1+0.2,zc-2.4,sk))boxR(XE-1.4,XE-0.2,a,b,0.9,0.5,HEDGE,{cast:false});for(const[a,b]of SEGS(zc+2.4,z2-0.2,sk))boxR(XE-1.4,XE-0.2,a,b,0.9,0.5,HEDGE,{cast:false});
  for(let i=0;i<4;i++)boxR(XE-1.6+i*0.4,XE,zc-2.2,zc+2.2,0.15,0.19*(i+1),STONE2,{cast:false});
  for(const s of[-1,1]){const pz=zc+s*2.5;boxR(XE-1.9,XE-1.1,pz-0.4,pz+0.4,0.15,1.1,STONE2,{col:1});const u=new THREE.Mesh(new THREE.SphereGeometry(0.45,10,8),HEDGE2);u.position.set(XE-1.5,1.55,pz);S.add(u);}
  if(gate){for(const s of[-1,1])boxR(XE-2.7,XE-1.9,zc+s*3.2-0.4,zc+s*3.2+0.4,0.15,4.6,STONE,{col:1});
   const ar=new THREE.Mesh(new THREE.TorusGeometry(3.2,0.3,8,20,Math.PI),STONE);ar.rotation.y=Math.PI/2;ar.position.set(XE-2.3,4.75,zc);S.add(ar);
   const sc=new THREE.Mesh(new THREE.TorusKnotGeometry(0.45,0.14,48,8),M('#e8e4dc'));sc.position.set(XE-0.8,2.1,z1+3);S.add(sc);
   boxR(XE-0.35,XE-0.15,z1+1.2,z1+2.2,1.2,4.2,[M('#e8702a'),M('#e8702a'),M('#e8702a'),M('#e8702a'),TXE(64,256,(g,W,H)=>{g.fillStyle='#e8702a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.fillRect(6,6,W-12,H-12);for(let i=0;i<3;i++)SH_TXT(g,name[i],W/2,60+i*72,48,'#e8702a');},0.4),M('#e8702a')],{cast:false});}
  vplane(XE+0.02,1.9,zc,2.6,0.6,TXE(256,56,(g,W,H)=>{g.fillStyle='#3a342c';g.fillRect(0,0,W,H);SH_TXT(g,name,W/2,H/2+1,32,'#e0c070','900','serif');},0.3),-Math.PI/2);};
 const ET=[[-119,-86,22,2,'文藝堡'],[-78,-44,20,0,'永恆之星'],[-36,-2,18,3,'巴黎香榭'],[6,42,20,1,'臨江仙'],[86,122,16,2,'士林社區'],[130,166,18,0,'華固名鑄']];
 /*V77：照 Google 街景，大樓一樓的店面*/const ETS={'文藝堡':[[-115,-107.6]],'永恆之星':[[-76.4,-66.4]],'巴黎香榭':[[-34.4,-25],[-13,-3.6]],'臨江仙':[[31,40.6]]};window.JA_E_SHOPS=ETS;
 for(const[z1,z2,f,v,n]of ET){const zc=(z1+z2)/2;const sk=ETS[n]||[];tower(XE,XE+29,z1,z2,f,v,false,[[XE,XE+11,zc-3.2,zc+3.2],...sk.map(q=>[XE,XE+10,q[0]-0.2,q[1]+0.2])]);podium(z1+1,z2-1,n==='文藝堡',n,sk);
  /*V75：社區大廳可以走進去*/const key='lb_'+n;SS[key]={cf:{kind:'none',wall:'#efe6d6',floor:'#cfc2aa',counterU:[3.6,6.4],counterD:7.5,counter:'#5a4030',counterTop:'#d8c8a8'},deco:{band:'#c9a560'}};
  EI[key]=[['包','領包裹',0,'管理員：「您的包裹在這裡，請簽收」','svc'],['信','看信箱',0,'有一張水電費帳單','svc'],['問','問管理員',0,'管理員：「今天電梯保養，下午三點後才好喔」','svc']];
  SHOPIN({x1:XE,x2:XE+11,z1:zc-3.1,z2:zc+3.1,face:'nx',door:[2.2,4.0],th:{key,name:n+' 社區大廳',hello:'管理員：「您好，請問找哪一戶？」',sub:'24 小時管理',c1:'#c9a560'},uni:'#2a2e3a',verb:'服務',outer:M('#b9ad9a'),
   sign:(g,Wd,Hh)=>{g.fillStyle='#3a342c';g.fillRect(0,0,Wd,Hh);g.font=`900 40px serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e0c070';g.fillText(n,Wd/2,Hh/2);}});}
 // 汽車美容：鐵皮棚＋藍色雨遮＋停在裡面的車
 {const z1=50,z2=80,x1=XE,x2=XE+16;const GAL=M('#c9ccd0');
  for(const z of[z1,z1+10,z1+20,z2])for(const x of[x1+0.4,x2-0.4])boxR(x-0.12,x+0.12,z-0.12,z+0.12,0.15,3.2,M('#8a8e92'),{col:1});
  boxR(x1-0.4,x2,z1-0.4,z2+0.4,3.3,0.12,GAL,{});boxR(x2,x2+0.3,z1,z2,0.15,3.3,GAL,{col:1});
  {const aw=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.06,z2-z1+0.8),M('#1f5ad0'));aw.position.set(x1-0.9,3.0,(z1+z2)/2);aw.rotation.z=-0.25;S.add(aw);}
  vplane(x1-0.4,3.75,(z1+z2)/2,9,1.0,TXE(512,64,(g,W,H)=>{g.fillStyle='#f4f4f0';g.fillRect(0,0,W,H);g.fillStyle='#1f5ad0';g.fillRect(0,H-10,W,10);SH_TXT(g,'仁義汽車美容・洗車打蠟',W/2,28,34,'#1f3a8a');},0.4),-Math.PI/2);
  boxR(x1-0.4,x2,z1-0.4,z2+0.4,3.42,0.4,GAL,{});
  for(const z of[z1+4,z1+12,z1+21])decorCar(x1+6,z,0);
  for(const z of[z1+7,z1+16])idle(x1+3,z,-Math.PI/2,{});
  {const c=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.8,10),M('#2a6ad0'));c.position.set(x1+1,0.55,z2-2);S.add(c);}
  boxR(x2+0.3,XE+29,z1,z2,0.15,6.5,M('#d8dce0'),{block:1,col:1});}
 // 西側北段：樂獅文教（HappyLion）
 {const z=-112;vplane(XW+0.06,4.2,z,7,1.1,TXE(512,80,(g,W,H)=>{g.fillStyle='#c8202a';g.fillRect(0,0,W,H);g.fillStyle='#fff';g.beginPath();g.arc(50,40,30,0,7);g.fill();g.fillStyle='#c8202a';g.beginPath();g.arc(50,44,16,0,7);g.fill();SH_TXT(g,'HappyLion',190,40,36,'#fff','900','sans-serif');SH_TXT(g,'樂獅文教',380,40,40,'#fff');},0.5),Math.PI/2);}
 // 地上「慢」字
 const SLOW=new THREE.MeshLambertMaterial({map:tex(128,128,(g,W,H)=>{g.clearRect(0,0,W,H);SH_TXT(g,'慢',W/2,H/2,110,'#f4f4f2');},false),transparent:true,depthWrite:false});
 for(const z of[BI_Z+14,TH_Z-14,TH_Z+14])flat(JA_X+1.8,z,2.6,2.6,SLOW,0.04,Math.PI);
});
// ===== V75：樓上補習班／快樂瑪莉／晨光眼鏡可以走進去（上樓到教室）＋進安街社區大廳＋巷子生活感 =====
(window.__LATE=window.__LATE||[]).push(()=>{
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 // ---------- 樓上教室（一間共用房間，進去時換招牌與白板）----------
 const RX=640,RZ=0,W=16,D=12,x1=RX,x2=RX+W,z1=RZ-D/2,z2=RZ+D/2;const WALL=M('#f4f0e6'),FLOOR=M('#d9cdb5');
 boxR(x1-0.3,x2+0.3,z1-0.3,z2+0.3,-0.2,0.35,FLOOR,{cast:false});boxR(x1-0.3,x2+0.3,z1-0.3,z2+0.3,3.3,0.2,M('#f8f6f0'),{cast:false});
 boxR(x1-0.3,x1,z1,z2,0.15,3.2,WALL,{col:1});boxR(x2,x2+0.3,z1,z2,0.15,3.2,WALL,{col:1});boxR(x1,x2,z1-0.3,z1,0.15,3.2,WALL,{col:1});boxR(x1,x2,z2,z2+0.3,0.15,3.2,WALL,{col:1});
 const WIN=TXE(256,128,(g,Wd,H)=>{const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#9cc8ec');gr.addColorStop(1,'#dfeefa');g.fillStyle=gr;g.fillRect(0,0,Wd,H);g.fillStyle='#b8b0a4';for(let i=0;i<7;i++)g.fillRect(i*38,H-30-rnd()*50,30,80);g.strokeStyle='#8a8e92';g.lineWidth=6;g.strokeRect(3,3,Wd-6,H-6);g.beginPath();g.moveTo(Wd/2,0);g.lineTo(Wd/2,H);g.stroke();},0.2);
 for(let x=x1+2;x<x2-1;x+=4.5)vplane(x+1,1.9,z1+0.02,3.2,1.5,WIN,0);
 const bc=document.createElement('canvas');bc.width=512;bc.height=192;const BT=new THREE.CanvasTexture(bc);const BM=new THREE.MeshLambertMaterial({map:BT,emissive:0x444444,emissiveMap:BT});
 vplane(x2-0.04,1.75,RZ,6,1.9,BM,-Math.PI/2);boxR(x2-0.25,x2,RZ-3.2,RZ+3.2,0.8,0.06,M('#8a8e92'),{cast:false});
 const sc=document.createElement('canvas');sc.width=512;sc.height=96;const ST=new THREE.CanvasTexture(sc);vplane(x2-0.04,3.0,RZ,6,0.6,new THREE.MeshLambertMaterial({map:ST}),-Math.PI/2);
 const CLS=new THREE.Group(),OPT=new THREE.Group();scene.add(CLS);scene.add(OPT);
 const desk=new THREE.BoxGeometry(1.1,0.06,0.6),leg=new THREE.BoxGeometry(0.05,0.7,0.05),seat=new THREE.BoxGeometry(0.42,0.05,0.42);const DM=M('#c9a46a'),LM=M('#5a5e64'),CM=M('#2a6ab0');
 const kids=[];
 for(let r=0;r<4;r++)for(let c=0;c<4;c++){const dx=x1+3.5+r*2.4,dz=RZ-4+c*2.6;const d=new THREE.Mesh(desk,DM);d.position.set(dx,0.88,dz);CLS.add(d);for(const s of[-1,1]){const l=new THREE.Mesh(leg,LM);l.position.set(dx,0.5,dz+s*0.25);CLS.add(l);}const st=new THREE.Mesh(seat,CM);st.position.set(dx-0.55,0.55,dz);CLS.add(st);
  if(rnd()<0.75){const k=makeChibi({hair:pick(HAIRS.slice(0,5)),shirt:pick(['#f4f4f0','#9bc1bc','#f2c6b0','#6a8ab0','#e8e0a0']),pants:pick(['#2d3142','#3a4a6a']),scale:0.72,indoor:true,shadow:false,cls:true,...(rnd()<0.5?{style:pick(['long','bun','pony']),lower:'skirt'}:{style:'short',lower:'short'})});poseSit(k,false);k.arms[0].rotation.x=k.arms[1].rotation.x=-0.9;k.g.position.set(dx-0.55,0.4,dz);k.g.rotation.y=Math.PI/2;CLS.add(k.g);kids.push(k);}}
 addCol(x1+2.9,RZ-4.4,x1+11.6,RZ+3.9);
 {const t=makeChibi({shirt:'#6a4c93',pants:'#2d3142',indoor:true,shadow:false,cls:true,style:'long',long:true});t.g.position.set(x2-1.4,0.33,RZ+1.5);t.g.rotation.y=-Math.PI/2;CLS.add(t.g);}
 boxR(x1+0.6,x1+2.2,z2-2.2,z2-0.5,0.15,1.0,M('#e8e4dc'),{col:1});// 櫃台
 for(let i=0;i<3;i++)boxR(x1+0.3,x1+0.7,z1+1+i*1.3,z1+2.1+i*1.3,0.15,1.9,M('#a87a4a'),{col:1});
 // 眼鏡行擺設
 for(let i=0;i<5;i++){boxR(x1+3+i*2.2,x1+4.6+i*2.2,z1+0.3,z1+0.7,0.15,2.0,M('#f2f2ee'),{});for(let r=0;r<5;r++){const g=new THREE.Mesh(new THREE.TorusGeometry(0.06,0.012,4,10),M('#1d1d1f'));g.position.set(x1+3.4+i*2.2,0.6+r*0.32,z1+0.75);OPT.add(g);const g2=g.clone();g2.position.x+=0.16;OPT.add(g2);}}
 {const ct=new THREE.Mesh(new THREE.BoxGeometry(4,1,0.8),M('#1f6a4a'));ct.position.set(RX+8,0.65,RZ+1);OPT.add(ct);const st=makeChibi({shirt:'#f4f4f0',pants:'#2d3142',indoor:true,shadow:false});st.g.position.set(RX+8,0.16,RZ+2);st.g.rotation.y=Math.PI;OPT.add(st.g);}
 addLight(RX+5,3.0,RZ,'#fff8ea',9,'lamp');addLight(RX+11,3.0,RZ,'#fff8ea',9,'lamp');
 for(let i=0;i<3;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.05,0.3),new THREE.MeshBasicMaterial({color:'#ffffff'}));p.position.set(x1+3+i*4.5,3.28,RZ);scene.add(p);}
 let back=null;const CR={};window.CRAM_ROOM=CR;
 function draw(name,sub,col,style){const g=bc.getContext('2d');g.fillStyle=style==='opt'?'#f6f6f2':'#f4f6f4';g.fillRect(0,0,512,192);g.strokeStyle='#8a8e92';g.lineWidth=8;g.strokeRect(4,4,504,184);
  if(style==='opt'){SH_TXT(g,'視力檢查',256,60,46,'#1f6a4a');SH_TXT(g,'E   Ш   Ǝ   m',256,128,40,'#1d1d1f','900','sans-serif');}
  else{SH_TXT(g,'今日進度：'+pick(['分數加減','英文單字 Unit 5','國語第七課','雞兔同籠','自然：電路','作文：我的家']),256,56,32,'#1f4fa8');SH_TXT(g,pick(['3/4 + 1/8 = ?','apple / banana / cat','小考 8:00 開始','記得帶聯絡簿！']),256,120,36,'#c8302a');}
  BT.needsUpdate=true;const s=sc.getContext('2d');s.fillStyle=col||'#1f4fa8';s.fillRect(0,0,512,96);SH_TXT(s,name,256,40,40,'#fff');SH_TXT(s,sub||'',256,80,20,'#fff');ST.needsUpdate=true;}
 CR.enter=(name,sub,col,bx,bz,style)=>{back=[bx,bz];CLS.visible=style!=='opt';OPT.visible=style==='opt';draw(name,sub,col,style);if(PL.veh)exitVehicle();const x=x1+1.4,z=RZ-1;PL.pos.set(x,groundY(x,z),z);PL.rot=-Math.PI/2;camYaw=Math.PI/2;PL.vy=0;toast((style==='opt'?'走進 ':'上樓到 ')+name);CR.name=name;};
 addInteract(x1+0.8,RZ-1,1.8,'下樓離開',()=>{if(!back)return;PL.pos.set(back[0],groundY(back[0],back[1]),back[1]);PL.vy=0;toast('回到街上');});
 addInteract(x2-2,RZ+1.5,2.2,'跟老師打招呼',()=>toast(pick(['老師：「同學好！先把作業拿出來喔」','老師：「今天要小考，準備好了嗎？」','老師：「歡迎來試聽！」'])));
 window.CRAM_DOOR=(name,sub,col,bx,bz,style)=>{addInteract(bx,bz,1.8,(style==='opt'?'走進 ':'上樓 ')+name,()=>CR.enter(name,sub,col,bx,bz,style));};
 // 快樂瑪莉美語／晨光眼鏡（仁義街×碧華街 羅馬柱大樓）
 CRAM_DOOR('快樂瑪莉 小學美語','Happy Mary English','#1f5fa8',15.6,-112,'cls');
 CRAM_DOOR('晨光眼鏡','驗光配鏡','#1f6a4a',30,-122.4,'opt');
 // 進安街 樂獅文教
 CRAM_DOOR('樂獅文教 HappyLion','安親・課輔・美語','#c8202a',JA_X-8.2,-112,'cls'); // V75：五華街樓上補習班的一樓樓梯口（小立牌＋上樓）
 {const UP=[['50崗','學悟處 一對一補習班','#3a6a8a'],['寶到眼鏡','學悟處 富福分班','#3a6a8a'],['家樂褔','頂好文理補習班','#1f6a3a'],['麵包坊','皓葳文教 三重五華旗艦校','#1d1d1f'],['東樺文理','Miss Chang 全方位英文','#c8302a'],['7-TEN 七拾便利','心算教室','#2a9a5a'],['上頂文理','上頂文理補習班','#8ac83a'],['喬丹美語','喬丹美語 上頂國中文理','#f2b01e']];
  for(const[h,n,c]of UP){const s=WH2.shops.find(q=>q.n.includes(h));if(!s)continue;const sd=s.side||(s.x>WH2.X?1:-1);const FE=WH2.X+11,FW=WH2.X-11,fx=sd>0?FE:FW,bx=fx-sd*0.9,bz=s.z+(sd>0?-1.6:1.6);
   cyl(fx-sd*0.35,0.15,bz,0.04,0.04,1.6,M('#8a8e92'),6);vplane(fx-sd*0.35,1.75,bz,0.9,0.5,TXE(128,72,(g,Wd,H)=>{g.fillStyle=c;g.fillRect(0,0,Wd,H);SH_TXT(g,'2F ↑',Wd/2,22,22,'#fff','900','sans-serif');SH_TXT(g,n.slice(0,6),Wd/2,54,18,'#fff');},0.4),sd>0?-Math.PI/2:Math.PI/2);
   if(window.CRAM_DOOR)CRAM_DOOR(n,'五華街',c,bx,bz,'cls');}}

});
// ===== V75：仁義街↔五華街之間每條巷子加生活感（巷內小店招牌＋雨遮、盆栽、機車、土地公廟、熱水器瓦斯桶、曬衣架）=====
(window.__LATE=window.__LATE||[]).push(()=>{
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const SHOPS=[['阿婆麵店','#c8302a','#fff'],['自助餐','#f2c12e','#c8302a'],['雜貨店','#2a6ab0','#fff'],['自助洗衣','#1f9ad0','#fff'],['機車行','#1d1d1f','#f2c12e'],['家庭理髮','#e8e4dc','#c8302a'],['早餐店','#f6a02a','#fff'],['中藥行','#5a2a1a','#f2d070'],['水電行','#2a8a4a','#fff'],['鐵工廠','#6a6e72','#fff'],['冰果室','#e85a9a','#fff'],['便當','#c8302a','#f6e04a'],['裁縫修改','#7a4aa0','#fff'],['安親班','#3aa04a','#fff'],['滷味','#8a3a1a','#fff'],['水餃','#f4f0e6','#c8302a'],['刻印','#1f3a8a','#fff'],['腳底按摩','#2a5a3a','#f2d070'],['麵包','#d8a060','#3a1a0a'],['五金行','#c8a030','#1d1d1f']];
 const SM=SHOPS.map(([n,b,f])=>TXE(256,72,(g,W,H)=>{g.fillStyle=b;g.fillRect(0,0,W,H);g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=3;g.strokeRect(4,4,W-8,H-8);SH_TXT(g,n,W/2,H/2+2,Math.min(44,200/n.length*1.1),f);},0.45));
 const AW=['#c8302a','#1f5ad0','#2a8a4a','#f2a030','#e8e4dc','#6a4a8a'].map(c=>M(c));const AWG=new THREE.BoxGeometry(2.6,0.05,1.0);
 const POT=new THREE.CylinderGeometry(0.22,0.17,0.35,8),POTM=M('#8a4a2a'),LEAF=new THREE.SphereGeometry(0.35,7,5),LM=[M('#3f7a3a'),M('#4f8a3a'),M('#2f6a2a')];
 const HEAT=M('#e8e8e4'),GAS=M('#7a8a9a'),RED=M('#c8302a'),ROOFT=M('#d8a030');
 const inC=(x,z)=>{for(const c of cgNear(x,z))if(x>c[0]&&x<c[2]&&z>c[1]&&z<c[3])return true;return false;};
 const LANES=[[FR_Z,6.5],[5.5,4.2],[4,2.8],[40,2.8],[65,2.8],[92,3.2],[110.5,2.8],[117,2.8],[134,2.8],[153,3.2],[175,2.8],[216,2.8],[-250,3.2]];
 let temples=0,n=0;
 for(const[zc,hw]of LANES){for(let x=-288;x<-12;x+=6.5){if(inC(x,zc))continue;if(x>-183&&x<-74&&zc>66&&zc<96)continue;for(const sd of[-1,1]){if(rnd()<0.18)continue;let wz=null;for(let d=hw-1.2;d<hw+3.5;d+=0.35){if(inC(x,zc+sd*d)){wz=zc+sd*(d-0.02);break;}}if(wz===null)continue;
   const fz=wz-sd*0.04,ry=sd<0?0:Math.PI,out=-sd;const r=rnd();n++;
   if(r<0.5){const i=RI(0,SM.length-1);vplane(x,2.95,fz+out*0.18,2.6,0.72,SM[i],ry);const a=new THREE.Mesh(AWG,pick(AW));a.position.set(x,2.45,fz+out*0.5);a.rotation.x=out*0.28;S.add(a);addLight(x,2.3,fz+out*0.9,'#ffe6c0',3.5,'sign');
     if(rnd()<0.4){for(let k=0;k<2;k++){const p=new THREE.Mesh(POT,POTM);p.position.set(x-1+k*2,0.32,fz+out*0.3);S.add(p);const l=new THREE.Mesh(LEAF,pick(LM));l.position.set(x-1+k*2,0.75,fz+out*0.3);S.add(l);}}}
   else if(r<0.62){for(let k=0;k<3+RI(0,2);k++){const px=x-1.4+k*0.7,s=R(0.8,1.3);const p=new THREE.Mesh(POT,POTM);p.scale.setScalar(s);p.position.set(px,0.3*s,fz+out*0.28);S.add(p);const l=new THREE.Mesh(LEAF,pick(LM));l.scale.set(s,s*R(1,1.8),s);l.position.set(px,0.55*s+0.25,fz+out*0.28);S.add(l);}}
   else if(r<0.74){for(let k=0;k<2+RI(0,2);k++)decorScooter(x-1.2+k*0.9,fz+out*0.9,sd<0?Math.PI/2+R(-.2,.2):-Math.PI/2+R(-.2,.2));}
   else if(r<0.79&&temples<5){temples++;const tz=fz+out*0.6;boxR(x-0.9,x+0.9,Math.min(tz,tz+out*1.2),Math.max(tz,tz+out*1.2),0.15,1.5,RED,{col:1});const rf=new THREE.Mesh(new THREE.ConeGeometry(1.45,0.7,4),ROOFT);rf.rotation.y=Math.PI/4;rf.position.set(x,2.0,tz+out*0.6);S.add(rf);
     vplane(x,1.1,tz+out*1.22,1.2,0.7,TXE(128,72,(g,W,H)=>{g.fillStyle='#2a1a10';g.fillRect(0,0,W,H);SH_TXT(g,'福德宮',W/2,H/2+2,30,'#f2d070');},0.6),ry);for(const s of[-1,1]){const lt=new THREE.Mesh(new THREE.SphereGeometry(0.18,8,6),new THREE.MeshLambertMaterial({color:'#e83a2a',emissive:'#a01a10',emissiveIntensity:0.5}));lt.scale.y=1.3;lt.position.set(x+s*1.1,2.0,tz+out*1.25);S.add(lt);}addLight(x,1.6,tz+out*1.6,'#ff9a6a',4,'sign');}
   else if(r<0.88){boxR(x-0.3,x+0.3,Math.min(fz,fz+out*0.35),Math.max(fz,fz+out*0.35),1.6,0.9,HEAT,{cast:false});cyl(x+0.7,0.15,fz+out*0.3,0.18,0.18,0.9,GAS,10);boxR(x-1.1,x-0.5,Math.min(fz,fz+out*0.5),Math.max(fz,fz+out*0.5),2.8,0.5,HEAT,{cast:false});}
   else{cyl(x-1,0.15,fz+out*0.8,0.03,0.03,1.8,M('#9aa0a6'),5);cyl(x+1,0.15,fz+out*0.8,0.03,0.03,1.8,M('#9aa0a6'),5);boxR(x-1,x+1,fz+out*0.79,fz+out*0.81,1.9,0.03,M('#9aa0a6'),{cast:false});for(let k=0;k<5;k++){const cl=new THREE.Mesh(new THREE.PlaneGeometry(0.32,0.5),new THREE.MeshLambertMaterial({color:pick(['#f4f4f0','#6a8ab0','#e85a5a','#f2c12e','#3a3a3a']),side:THREE.DoubleSide}));cl.position.set(x-0.8+k*0.4,1.62,fz+out*0.8);S.add(cl);}}}}
 }
 // 巷子裡的人
 window.__LANE_ITEMS=n;
});

// ===== V76：自強路五段（東西向大馬路，仁義街穿過、五華街和進安街到這裡為止）=====
(window.__LATE=window.__LATE||[]).push(()=>{
 const ASP=M('#4a4c50'),HW=9.5;flat(((-345)+XMAX)/2,ZQ,XMAX-(-345),2*HW,ASP,0.012);mapRects.push([(-345),ZQ-HW,XMAX,ZQ+HW,'#55595f']);
 const segN=[[(-345),WH2.X-7],[WH2.X+7,-9],[15,JA_X-4],[JA_X+4,XMAX]],segS=[[(-345),-9],[15,XMAX]];
 for(const[a,b]of segN)sidewalk(a,ZQ-13,b,ZQ-HW,'paver');for(const[a,b]of segS)sidewalk(a,ZQ+HW,b,ZQ+13,'paver');
 const iX=[[WH2.X-7,WH2.X+7],[-9,15],[JA_X-4,JA_X+4]];const inI=x=>iX.some(([a,b])=>x>a-6&&x<b+6);
 const GR=[CURB,CURB,grassMat(),CURB,CURB,CURB];
 for(let x=(-345)+4;x<XMAX-4;x+=1){if(inI(x))continue;let e=x;while(e<XMAX-4&&!inI(e+1))e++;if(e-x>6){boxR(x,e,ZQ-0.8,ZQ+0.8,0.012,0.28,GR,{cast:false,col:1});for(let t=x+4;t<e-2;t+=9)tree(t,ZQ,0.9,'street');}x=e+1;}
 for(const[a,b]of[[(-345),XMAX]]){for(const s of[-1,1]){for(let x=a+2;x<b-4;x+=8){if(inI(x))continue;flat(x+2,ZQ+s*4.6,4,0.13,P_WHITE,0.03);}lineX(ZQ+s*(HW-0.4),a,b,0.12,P_RED);}}
 for(const[a,b]of[[-9,15],[WH2.X-7,WH2.X+7]])for(const s of[-1,1])for(let x=a+0.6;x<b;x+=1.2)flat(x,ZQ+s*(HW+2),0.6,2.6,P_WHITE,0.03);
 for(const cx of[-11.5,17.5])for(let z=ZQ-HW+0.6;z<ZQ+HW;z+=1.2)flat(cx,z,2.6,0.6,P_WHITE,0.03);
 for(let x=(-345)+6;x<XMAX;x+=14){if(inI(x))continue;tree(x,ZQ-11.3,1,'street');tree(x+7,ZQ+11.3,1,'street');}
 for(let x=(-345)+20;x<XMAX;x+=40){lamp(x,ZQ-HW-1.2,1,LAMP_LED,'#e8f0ff',2.2,'z');}
 const TL=(x,z,ry)=>{cyl(x,0.15,z,0.12,0.14,5.6,M('#7a7e82'),8);const g=new THREE.Group();const arm=new THREE.Mesh(new THREE.BoxGeometry(4,0.14,0.14),M('#7a7e82'));arm.position.x=2;g.add(arm);const hd=new THREE.Mesh(new THREE.BoxGeometry(1.1,0.4,0.36),M('#1d1d1f'));hd.position.set(3.6,-0.3,0);g.add(hd);
  ['#d8302a','#f2b01e','#2ad86a'].forEach((c,i)=>{const l=new THREE.Mesh(new THREE.CircleGeometry(0.12,10),new THREE.MeshBasicMaterial({color:i===2?c:'#333'}));l.position.set(3.25+i*0.35,-0.3,0.19);g.add(l);});g.position.set(x,5.6,z);g.rotation.y=ry;S.add(g);};
 TL(-10,ZQ-11,0);TL(16,ZQ+11,Math.PI);TL(16,ZQ-11,Math.PI/2);TL(-10,ZQ+11,-Math.PI/2);
 streetPlate(-10.5,ZQ-10.6,'自強路五段','#1f4f8a',0);streetPlate(16.5,ZQ+10.6,'自強路五段','#1f4f8a',Math.PI);streetPlate(WH2.X+7.5,ZQ-10.6,'自強路五段','#1f4f8a',0);
 for(let i=0;i<6;i++)addPed([(-345)+20,ZQ-11.3,XMAX-20,ZQ-11.3]);for(let i=0;i<6;i++)addPed([(-345)+20,ZQ+11.3,XMAX-20,ZQ+11.3]);
 for(let i=0;i<6;i++)addPed([-7,ZQ+14,-7,ZMAX-4]);for(let i=0;i<6;i++)addPed([10,ZQ+14,10,ZMAX-4]);
});
// ===== 可以走進去的便利商店（FamilyMark 全佳、7-TEN）＋購物系統（錢包 WALLET.money、背包 INV、加速 BUFF） =====
window.INV=window.INV||{};window.BUFF={run:0};
const STORES=[];
{const IE=(c,k=0x5a5a55)=>new THREE.MeshLambertMaterial({color:c,emissive:new THREE.Color(k).multiplyScalar(0.5)});
 const IT=(t,k=0x4a4a46)=>new THREE.MeshLambertMaterial({map:t,emissive:new THREE.Color(k).multiplyScalar(0.55),emissiveMap:t});
 const txt=(g,s,x,y,size,col,font=FONT,wt='900',al='center')=>{g.fillStyle=col;g.font=`${wt} ${size}px ${font}`;g.textAlign=al;g.textBaseline='middle';g.fillText(s,x,y);};
 const shelfTex=(seed)=>tex(256,256,(g,W,H)=>{g.fillStyle='#e9ecef';g.fillRect(0,0,W,H);const cols=['#e63946','#f4a261','#2a9d8f','#264653','#e9c46a','#457b9d','#ffffff','#8ab17d','#d62828','#f77f00','#6a4c93','#90be6d','#c9184a','#3a86ff'];
  for(let r=0;r<4;r++){const y0=r*64;g.fillStyle='#b9c0c6';g.fillRect(0,y0+58,W,6);g.fillStyle='#ffd166';g.fillRect(0,y0+54,W,4);
   let x=3;while(x<W-6){const w=8+((x*7+r*13+seed)%14),h=24+((x*3+r*5+seed)%26),c=cols[(x+r*3+seed)%cols.length];g.fillStyle=c;g.fillRect(x,y0+54-h,w,h);g.fillStyle='rgba(255,255,255,.55)';g.fillRect(x+2,y0+54-h+4,w-4,4);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(x+w-2,y0+54-h,2,h);x+=w+2;}}});
 const fridgeTex=tex(256,256,(g,W,H)=>{g.fillStyle='#dfe9ef';g.fillRect(0,0,W,H);const cols=['#e63946','#2a9d8f','#f4a261','#ffffff','#3a86ff','#90be6d','#8b5e34','#f1faee'];
  for(let r=0;r<5;r++){const y0=12+r*48;g.fillStyle='#9aa7b0';g.fillRect(0,y0+40,W,3);for(let x=6;x<W-10;x+=16){g.fillStyle=cols[(x/16+r)%cols.length|0];g.fillRect(x,y0+6,11,34);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(x+2,y0+8,3,30);}}
  g.strokeStyle='#7d8a94';g.lineWidth=6;for(let x=0;x<=W;x+=W/3){g.beginPath();g.moveTo(x,0);g.lineTo(x,H);g.stroke();}g.fillStyle='rgba(200,230,255,.18)';g.fillRect(0,0,W,H);});
 const floorTex=tex(256,256,(g,W,H)=>{g.fillStyle='#e7ddd0';g.fillRect(0,0,W,H);for(let y=0;y<H;y+=64)for(let x=0;x<W;x+=64){g.fillStyle=((x+y)/64)%2?'#e2d7c9':'#ebe2d6';g.fillRect(x+1,y+1,62,62);}speckle(g,W,H,500,['#c9bba8','#f6efe6'],1.2,.2,.5);},true);floorTex.repeat.set(3,3);
 function build(ox,oz,th){const W=14,D=11,Hh=3.3,x2=ox+W,z2=oz+D,cx=ox+W/2;
  flat(cx,oz+D/2,W,D,new THREE.MeshLambertMaterial({map:floorTex,color:'#cbbfae',emissive:0x1c1a16}),0.02);
  const WALL=IE('#e9e4dc',0x4a4844);
  boxR(ox-0.3,ox,oz,z2,0,Hh,WALL,{col:1,block:1,cast:false});boxR(x2,x2+0.3,oz,z2,0,Hh,WALL,{col:1,block:1,cast:false});boxR(ox-0.3,x2+0.3,oz-0.3,oz,0,Hh,WALL,{col:1,block:1,cast:false});
  boxR(ox-0.3,cx-1.3,z2,z2+0.3,0,Hh,WALL,{col:1,block:1,cast:false});boxR(cx+1.3,x2+0.3,z2,z2+0.3,0,Hh,WALL,{col:1,block:1,cast:false});boxR(cx-1.3,cx+1.3,z2,z2+0.3,2.4,Hh-2.4,WALL,{block:1,cast:false});
  boxR(cx-1.3,cx+1.3,z2+0.1,z2+0.2,0,2.4,new THREE.MeshLambertMaterial({color:'#bfe3f2',emissive:0x2a3a40,transparent:true,opacity:0.35}),{cast:false});
  boxR(ox-0.3,x2+0.3,oz-0.3,z2+0.3,Hh,0.15,IE('#fbfaf7',0x7a7a78),{block:1,cast:false});
  // 上方品牌色帶
  const band=tex(512,32,(g,W2,H2)=>{for(let i=0;i<th.band.length;i++){g.fillStyle=th.band[i];g.fillRect(0,i*H2/th.band.length,W2,H2/th.band.length);}},true);
  for(const[x,z,w,ry]of[[cx,oz+0.02,W,0],[ox+0.02,oz+D/2,D,Math.PI/2],[x2-0.02,oz+D/2,D,-Math.PI/2],[cx,z2-0.02,W,Math.PI]])vplane(x,2.85,z,w,0.32,IT(band,0x666666),ry);
  // 天花板燈
  for(const x of[ox+2.5,cx,x2-2.5])for(const z of[oz+2.5,oz+6,oz+9]){boxR(x-0.9,x+0.9,z-0.15,z+0.15,Hh-0.06,0.05,new THREE.MeshBasicMaterial({color:'#fffdf4'}),{cast:false});}
  addLight(cx,3,oz+3,'#fff6e6',9,'shop');addLight(cx,3,oz+8,'#fff6e6',9,'shop');
  // 後牆冷藏櫃（亮）
  boxR(ox+0.3,x2-4.5,oz,oz+0.8,0,2.4,[IE('#cfd8dc'),IE('#cfd8dc'),IE('#cfd8dc'),IE('#cfd8dc'),IT(fridgeTex,0x9a9a9a),IE('#cfd8dc')],{col:1,cast:false});
  vplane((ox+0.3+x2-4.5)/2,2.55,oz+0.82,x2-4.8-ox,0.28,signMat(th.fridge,th.c1,'#fff',false,0.2),0);
  // 貨架三排
  for(const[i,x]of[ox+3.0,ox+5.6,ox+8.2].entries()){const ST=IT(shelfTex(i*7+th.seed),0x555555);boxR(x-0.45,x+0.45,oz+2.6,oz+6.8,0,1.6,[ST,ST,IE('#cfd6db'),IE('#cfd6db'),IE('#cfd6db'),IE('#cfd6db')],{col:1,cast:false,tu:1,tv:1});
   vplane(x,1.85,oz+6.82,0.9,0.22,signMat(['零食・餅乾','泡麵・調味','日用品'][i],'#fff',th.c1,false,0.08),0);}
  // 雜誌架（窗邊）
  boxR(ox+0.3,ox+0.9,oz+7.5,z2-0.6,0,1.1,IT(shelfTex(31+th.seed),0x555555),{col:1,cast:false});
  // 櫃檯（右側）＋收銀機＋咖啡機＋熱食
  const CT=IE('#f2f2ee',0x555555);const cx1=x2-3.6;boxR(cx1,cx1+0.8,oz+2.2,oz+8.8,0,1.05,[CT,CT,IE('#d9c9b0'),CT,CT,CT],{col:1,cast:false});
  vplane(cx1-0.01,0.55,oz+5.5,6.5,0.2,IT(tex(256,16,(g,W2,H2)=>{g.fillStyle=th.c1;g.fillRect(0,0,W2,H2/2);g.fillStyle=th.c2;g.fillRect(0,H2/2,W2,H2/2);}),0x666666),-Math.PI/2);
  boxR(cx1+0.15,cx1+0.6,oz+4.0,oz+4.5,1.05,0.28,IE('#222',0x111111),{cast:false});boxR(cx1+0.2,cx1+0.55,oz+4.1,oz+4.4,1.33,0.25,IE('#3a4a55',0x223344),{cast:false});
  const cm=tex(128,160,(g,W2,H2)=>{g.fillStyle=th.cafeBg;g.fillRect(0,0,W2,H2);txt(g,th.cafe[0],W2/2,30,22,'#ffe9a8');txt(g,th.cafe[1],W2/2,56,13,'#ffe9a8','sans-serif','700');g.fillStyle='#7fd3e6';g.fillRect(24,76,80,24);g.fillStyle='#222';g.fillRect(20,108,88,48);});
  boxR(cx1+0.1,cx1+0.7,oz+2.4,oz+3.1,1.05,0.95,[IE('#111'),IT(cm,0x777777),IE('#111'),IE('#111'),IE('#111'),IE('#111')],{cast:false});
  {const p=cyl(cx1+0.4,1.05,oz+6.2,0.22,0.2,0.22,IE('#9aa0a6'),16);const eg=cyl(cx1+0.4,1.27,oz+6.2,0.2,0.2,0.02,IE('#6b3e1e',0x3a2010),16);}
  boxR(cx1+0.1,cx1+0.7,oz+6.8,oz+7.9,1.05,0.25,IE('#c0c4c8'),{cast:false});for(let k=0;k<5;k++)cyl(cx1+0.25+(k%2)*0.25,1.3,oz+6.95+k*0.2,0.05,0.05,0.04,IE(pick(['#f4d6a0','#e8c17a','#fff2d0']),0x443322),8);
  vplane(cx1+0.4,1.62,oz+7.35,0.9,0.24,signMat('關東煮・茶葉蛋','#fff',th.c1,false,0.06),-Math.PI/2);
  // 櫃檯後香菸/商品牆＋招牌
  boxR(x2-0.5,x2,oz+2.2,oz+8.8,0,2.5,[IE('#ddd'),IT(shelfTex(55+th.seed),0x5a5a5a),IE('#ddd'),IE('#ddd'),IE('#ddd'),IE('#ddd')],{col:1,cast:false});
  const logo=tex(512,96,(g,W2,H2)=>{g.fillStyle='#fffdf6';g.fillRect(0,0,W2,H2);for(let i=0;i<th.band.length;i++){g.fillStyle=th.band[i];g.fillRect(0,H2-18+i*18/th.band.length,W2,18/th.band.length+0.5);}txt(g,th.name,W2/2,38,40,th.c1,th.font||FONT);});
  vplane(x2-0.52,2.85,oz+5.5,4.2,0.8,IT(logo,0x888888),-Math.PI/2);
  // ATM、冰淇淋機、垃圾桶、購物籃
  boxR(ox+0.3,ox+1.1,z2-1.9,z2-1.2,0,1.7,[IE('#2d3e50'),IE('#2d3e50'),IE('#2d3e50'),IE('#2d3e50'),IT(tex(64,128,(g,W2,H2)=>{g.fillStyle='#2d3e50';g.fillRect(0,0,W2,H2);g.fillStyle='#7fd3e6';g.fillRect(10,20,44,30);txt(g,'ATM',32,80,18,'#fff','sans-serif');}),0x666666),IE('#2d3e50')],{col:1,cast:false});
  boxR(x2-4.4,x2-3.8,oz+0.9,oz+1.5,0,1.5,IE('#f4f4f4'),{col:1,cast:false});boxR(x2-4.35,x2-3.85,oz+1.45,oz+1.52,1.0,0.35,IE('#ffd6e0',0x664455),{cast:false});
  for(const[k,c]of[[0,'#2f6fd6'],[1,'#e8b51e'],[2,'#2e9a4f']])boxR(cx+1.6+k*0.5,cx+2.0+k*0.5,z2-0.8,z2-0.4,0,0.8,IE(c),{cast:false});
  for(let k=0;k<3;k++)boxR(cx-2.6,cx-2.0,z2-0.9,z2-0.5,0.02+k*0.12,0.12,IE(th.c1),{cast:false});
  // 店員
  const clerk=makeChibi({indoor:true,shirt:th.uni,pants:'#2d3142',lower:'long',style:pick(['short','pony']),hair:'#1d1712',shadow:false});clerk.g.position.set(x2-1.6,0,oz+5.0);clerk.g.rotation.y=-Math.PI/2;scene.add(clerk.g);
  const col=new THREE.Mesh(new THREE.BoxGeometry(0.16,0.06,0.14),M(th.c2));col.position.set(0,1.42,0.05);clerk.g.add(col);
  return{ox,oz,W,D,cx,z2,cx1,clerk};}
 const THEMES=[
  {key:'fm',name:'FamilyMark 全佳',font:"italic 900 40px sans-serif",c1:'#0a74c9',c2:'#16a34a',band:['#0a74c9','#ffffff','#16a34a'],fridge:'冷藏飲料 Cold Drinks',uni:'#1e88d8',cafe:['嗨咖啡','Hi Café'],cafeBg:'#0f5132',seed:3,
   hello:'「歡迎光臨～需要載具嗎？」',sub:'熱食、飯糰、咖啡・24 小時為您服務',out:[-6.4,-31,Math.PI/2],door:[-7.4,-31],ox:300,oz:300},
  {key:'s7',name:'7-TEN 七拾便利',c1:'#008061',c2:'#f58220',band:['#f58220','#008061','#e5202e'],fridge:'冰涼飲料',uni:'#e9e5dc',cafe:['城市咖啡館','CITY CAFÉ'],cafeBg:'#4a2c1a',seed:9,
   hello:'「歡迎光臨！要加購嗎？」',sub:'思樂冰、大亨堡・7-TEN 好鄰居',out:[14.0,-78.5,-Math.PI/2],door:[15.2,-78.5],ox:340,oz:300}];
 const ITEMS={fm:[['蛋','茶葉蛋',13,'滷得入味・吃了心情好','food'],['飯','御飯糰',35,'鮪魚口味・填飽肚子','food'],['雞','全佳脆雞',55,'現炸酥脆','food'],['煮','關東煮',60,'熱湯暖胃','food'],['咖','嗨咖啡（拿鐵）',45,'喝了跑步加速 90 秒','run'],['霜','霜淇淋',39,'牛奶口味','food'],['乖','綠色乖乖',25,'收進背包・放在車上就不會壞','item'],['麵','點心麵',15,'捏碎乾吃・收進背包','food']],
  s7:[['冰','思樂冰',35,'冰涼消暑・跑步加速 60 秒','run60'],['堡','大亨堡',45,'經典熱狗','food'],['飯','三角飯糰',30,'鮭魚口味','food'],['咖','城市咖啡（美式）',45,'喝了跑步加速 90 秒','run'],['蛋','茶葉蛋',13,'滷得入味','food'],['糖','棒棒糖',10,'收進背包','item'],['水','礦泉水',20,'收進背包・解渴','item'],['報','今日報紙',15,'看看三重新聞','item']]};
 for(const th of THEMES){const b=build(th.ox,th.oz,th);const st=Object.assign(b,{th});STORES.push(st);
  addInteract(b.cx,b.z2-0.9,1.6,'離開商店',()=>leaveStore(st));
  addInteract(b.cx1-0.7,th.oz+5,1.9,`${th.name} 櫃檯（買東西）`,()=>openShop(st));}
}
function inStore(){return PL.pos.x>290;}
function enterStore(st){if(PL.veh)exitVehicle();PL.pos.set(st.cx,0.02,st.z2-1.6);PL.rot=Math.PI;camYaw=0;PL.vy=0;if(PL.vel){PL.vel.x=PL.vel.z=0;}toast(`店員：${st.th.hello}`,2.6);}
function leaveStore(st){const o=st.th.out;PL.pos.set(o[0],groundY(o[0],o[1]),o[1]);PL.rot=o[2];camYaw=o[2]+Math.PI;PL.vy=0;closeShop();}
// ---- 商店介面 ----
{const css=document.createElement('style');css.textContent=`
#shop{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));top:calc(64px + env(safe-area-inset-top,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));width:min(420px,92vw);background:rgba(22,24,28,.94);color:#f4f1ea;border-radius:20px;display:none;flex-direction:column;z-index:40;box-shadow:0 10px 40px rgba(0,0,0,.5);overflow:hidden;font-family:${JSON.stringify(FONT).slice(1,-1)}}
#shop .bar{height:5px;background:var(--sc,#0a74c9)}#shop .hd{padding:14px 18px 6px;display:flex;align-items:center;justify-content:space-between}#shop .hd b{font-size:22px;letter-spacing:.03em}
#shop .x{width:40px;height:40px;border-radius:12px;border:0;background:#2c3036;color:#fff;font-size:20px;cursor:pointer}
#shop .say{padding:0 18px;font-size:15px}#shop .say em{font-style:normal;color:#f5c451}#shop .sub{padding:4px 18px 10px;font-size:12px;opacity:.65}
#shop .list{flex:1;overflow:auto;padding:0 12px}#shop .it{display:flex;align-items:center;gap:12px;background:#262a30;border-radius:14px;padding:10px 12px;margin:0 0 8px;cursor:pointer;border:0;width:100%;color:inherit;text-align:left}
#shop .it:active{transform:scale(.98)}#shop .ic{width:40px;height:40px;border-radius:50%;background:#f4f1ea;color:#16181c;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:18px;flex:none}
#shop .nm{flex:1}#shop .nm b{display:block;font-size:16px}#shop .nm span{font-size:12px;opacity:.65}#shop .pr{color:#f5c451;font-weight:800;font-size:16px}
#shop .it.no{opacity:.45}#shop .ft{display:flex;justify-content:space-between;padding:10px 18px 14px;font-size:13px;opacity:.9}#shop .ft b{color:#f5c451}
#bagBtn{top:calc(206px + env(safe-area-inset-top,0px));left:calc(12px + env(safe-area-inset-left,0px));cursor:pointer;font-size:13px;border:0}
body.titleOn #bagBtn{display:none}`;document.head.appendChild(css);
 const el=document.createElement('div');el.id='shop';document.body.appendChild(el);
 const bb=document.createElement('button');bb.id='bagBtn';bb.className='chip';bb.textContent='背包';document.body.appendChild(bb);bb.onclick=()=>openBag();}
let SHOP=null;



const STORE_ITEMS={fm:[['蛋','茶葉蛋',13,'滷得入味・吃了心情好','food'],['飯','御飯糰',35,'鮪魚口味・填飽肚子','food'],['雞','全佳脆雞',55,'現炸酥脆','food'],['煮','關東煮',60,'熱湯暖胃','food'],['咖','嗨咖啡（拿鐵）',45,'跑步加速 90 秒・收進背包','run'],['霜','霜淇淋',39,'牛奶口味','food'],['乖','綠色乖乖',25,'收進背包','item'],['麵','點心麵',15,'捏碎乾吃・收進背包','item']],
 s7:[['冰','思樂冰',35,'冰涼消暑・跑步加速 60 秒・收進背包','run60'],['堡','大亨堡',45,'經典熱狗','food'],['飯','三角飯糰',30,'鮭魚口味','food'],['咖','城市咖啡（美式）',45,'跑步加速 90 秒・收進背包','run'],['蛋','茶葉蛋',13,'滷得入味','food'],['糖','棒棒糖',10,'收進背包','item'],['水','礦泉水',20,'收進背包・解渴','item'],['報','今日報紙',15,'看看三重新聞','news']]};

function useItem(n){if(!INV[n])return;INV[n]--;if(!INV[n])delete INV[n];
 if(/咖啡/.test(n)){BUFF.run=90;toast('喝了咖啡！90 秒內跑得更快',2.4);}else if(/思樂冰/.test(n)){BUFF.run=60;toast('好冰！60 秒內跑得更快',2.4);}else toast(`用掉了 ${n}`,2);}
function openBag(){const ks=Object.keys(INV);SHOP={th:{c1:'#f5c451'},title:'背包',say:`加速剩餘：<em>${BUFF.run>0?Math.ceil(BUFF.run)+' 秒':'沒有'}</em>`,sub:ks.length?'點物品使用':'背包是空的，去便利商店買點東西吧',foot:'點 ✕ 關閉',
  items:ks.map(n=>({ic:n[0],n,p:`× ${INV[n]}`,d:/咖啡|思樂冰/.test(n)?'使用：跑步加速':'使用',fn:()=>{useItem(n);openBag();}}))};document.getElementById('shop').style.display='flex';shopRender();}


