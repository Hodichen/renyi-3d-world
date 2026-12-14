/* 三重漫遊 — 19-district-osm.js
 * 地圖管理＋建築管理：OSM 路網西側（三和路、溪尾街、仁愛街、五華街北段、捷運）
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// ===== V78：照 OpenStreetMap 路網重做五華街以西到三和路、溪尾街以北（斜的路照實際角度，巷子、公園、學校、捷運站、三和路店家）=====
(window.__LATE=window.__LATE||[]).push(()=>{
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const D=window.OSMW;const WX=WH2.X,FE=WX+11,FW=WX-11;
 const ASP=M('#4a4c50'),ASP2=M('#55575b'),GRASS=grassMat(),PAVM=M('#a6a196');
 const EDGE=z=>jxW(z)-5;
 const inE=(x,z)=>{if((z>ZQ+13&&z<=ZMAX&&x>-398&&x<-153)||(z>ZMAX&&x>XMIN+2&&x<XMAX-4&&z<ZMAX2-2))return false;return(x>-345&&z>-398)||(x>-160&&z>-440)||x>EDGE(z)||x<XWEST+3||z<ZMIN+2||z>ZMAX-2;};
 flat((XWEST-345)/2,(ZMIN+ZMAX)/2,-345-XWEST,ZMAX-ZMIN,M('#8f8a80'),0.004);flat((XMAX-345)/2,(ZMIN-398)/2,XMAX+345,-398-ZMIN,M('#8f8a80'),-0.02);flat((XMAX-345)/2,(390+ZMAX)/2,XMAX+345,ZMAX-390,M('#8f8a80'),-0.02);flat((XMIN+XMAX)/2,(ZMAX+ZMAX2)/2,XMAX-XMIN,ZMAX2-ZMAX,M('#8f8a80'),0.004);
 // ---- 佔用格子（1m）：0 空地、1 路＋人行道、2 建築、3 公園學校等保留地 ----
 const GX0=-1440,GZ0=-800,GW=1580,GH=2110;const OCC=new Uint8Array(GW*GH);
 const oi=(x,z)=>{const i=Math.floor(x-GX0),j=Math.floor(z-GZ0);return(i<0||j<0||i>=GW||j>=GH)?-1:j*GW+i;};
 const getO=(x,z)=>{const k=oi(x,z);return k<0?9:OCC[k];};const setO=(x,z,v)=>{const k=oi(x,z);if(k>=0)OCC[k]=v;};
 const CAR=new Uint8Array(GW*GH);/* 車道（不含人行道） */
 const segRast=(a,b,r,arr,v)=>{const x0=Math.floor(Math.min(a[0],b[0])-r),x1=Math.ceil(Math.max(a[0],b[0])+r),z0=Math.floor(Math.min(a[1],b[1])-r),z1=Math.ceil(Math.max(a[1],b[1])+r);
  const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1;for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const px=x+0.5,pz=z+0.5;let t=((px-a[0])*dx+(pz-a[1])*dz)/L2;t=t<0?0:t>1?1:t;const qx=a[0]+dx*t-px,qz=a[1]+dz*t-pz;if(qx*qx+qz*qz<=r*r){const k=oi(px,pz);if(k>=0&&arr[k]<v)arr[k]=v;}}};
 // ---- 路的寬度 ----
 const CLS={s:[11,4,'main'],u:[9.5,3.5,'main'],t:[6,2.5,'mid'],r:[4,1.5,'res'],v:[2.6,0,'lane'],p:[1.6,0,'lane'],l:[3,0,'lane']};
 const HWN={'仁義街':[7,3,'mid'],'五華街':[7,4,'mid'],'環河北路二段':[10,3.5,'main'],'三和路四段':[12,4.5,'main'],'集賢路':[9,3,'main'],'自強路四段':[9.5,3.5,'main'],'溪尾街':[6,2.6,'mid'],'仁愛街':[5,2.2,'mid'],'碧華街':[4.6,1.8,'res'],'三信路':[6.5,2.5,'mid'],'集英路':[5,2,'res'],'三賢街':[5,2,'res'],'永安北路二段':[5.5,2,'mid'],'重陽街':[5,2,'res'],'仁美街':[4.5,1.6,'res'],'慈愛街':[4.5,1.6,'res'],'仁華街':[4,1.5,'res'],'富福街':[3.5,1.4,'res'],'富華街':[3.5,1.4,'res'],'集智街':[4.5,1.6,'res'],'集勇街':[4.5,1.6,'res'],'信賢街':[4.5,1.6,'res'],'吉祥街':[4.5,1.6,'res']};
 const RD=[];
 for(const[c,n,f,flat8]of D.roads){const pts=[];for(let i=0;i<flat8.length;i+=2)pts.push([flat8[i],flat8[i+1]]);const w=HWN[n]||CLS[c]||CLS.r;RD.push({c,n,hw:w[0],sw:w[1],k:w[2],pts});}
 // V80：不要奇怪的路：沒名字的服務道路（停車場通道、斷頭小路）只留兩頭都接到別條路、夠長的
 {const sd=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1;let t=((p[0]-a[0])*dx+(p[1]-a[1])*dz)/L2;t=t<0?0:t>1?1:t;return Math.hypot(a[0]+dx*t-p[0],a[1]+dz*t-p[1]);};
  const con=(p,self)=>{for(const[dx,dz]of[[2,0],[-2,0],[0,2],[0,-2]])if(inE(p[0]+dx,p[1]+dz))return true;return RD.some(q=>q!==self&&q.pts.some((a,i)=>i+1<q.pts.length&&sd(p,a,q.pts[i+1])<q.hw+3));};
  let drop=0;for(let i=RD.length-1;i>=0;i--){const r=RD[i];if(r.n||!(r.c==='v'||r.c==='p'))continue;let L=0;for(let k=1;k<r.pts.length;k++)L+=Math.hypot(r.pts[k][0]-r.pts[k-1][0],r.pts[k][1]-r.pts[k-1][1]);
   const a=con(r.pts[0],r),b=con(r.pts[r.pts.length-1],r);if(r.c==='p'||L<30||!(a&&b)){RD.splice(i,1);drop++;}}window.__V80_DROP=drop;}
 // 自強路四段 接到 V76 的自強路（x=-345, z=ZQ）
 for(const r of RD)if(r.n==='自強路四段'){const e=r.pts[r.pts.length-1];if(e[0]>-350){e[0]=-345;e[1]=ZQ;}}
 // Connect clipped OSM endpoints to the hand-built carriageway.
 for(const r of RD){
   const [x,z]=r.pts[r.pts.length-1];
   if(r.n==='溪尾街'&&x===-345&&z===-384.2)r.pts.push([WX-6.8,-388]);
   if(r.n==='五華街241巷'&&x===-307&&z===-398)r.pts.push([WX+6.8,-398]);
 }
 // 五華街北段（溪尾街以北，直線 x=-318）
 RD.push({c:'t',n:'五華街',hw:7,sw:4,k:'mid',pts:[[WX,-392],[WX,ZMIN+1]],noBld:0,north:1});
 // ---- 先畫進格子 ----
 for(const r of RD)for(let i=0;i+1<r.pts.length;i++){segRast(r.pts[i],r.pts[i+1],r.hw+r.sw+0.3,OCC,1);segRast(r.pts[i],r.pts[i+1],r.hw,CAR,1);}
 const CID=new Uint16Array(GW*GH);{const ORD={main:0,mid:1,res:2,lane:3};RD.forEach((r,i)=>r.id=i+1);for(const r of [...RD].sort((a,b)=>ORD[a.k]-ORD[b.k]))for(let i=0;i+1<r.pts.length;i++){const a=r.pts[i],b=r.pts[i+1],R2=r.hw+0.2;const x0=Math.floor(Math.min(a[0],b[0])-R2),x1=Math.ceil(Math.max(a[0],b[0])+R2),z0=Math.floor(Math.min(a[1],b[1])-R2),z1=Math.ceil(Math.max(a[1],b[1])+R2);const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1;
  for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++){const px=x+0.5,pz=z+0.5;let t=((px-a[0])*dx+(pz-a[1])*dz)/L2;t=t<0?0:t>1?1:t;const qx=a[0]+dx*t-px,qz=a[1]+dz*t-pz;if(qx*qx+qz*qz<=R2*R2){const k=oi(px,pz);if(k>=0&&!CID[k])CID[k]=r.id;}}}}
 const roadNames=RD.map(r=>r.n);window.streetAt98=(x,z)=>roadNames[CID[oi(x,z)]-1]||'';
 // ---- 畫路面 ----
 const YK={main:0.019,mid:0.017,res:0.015,lane:0.013};
 const disc=(x,z,r,mat,y)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,14),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;S.add(m);};
 const segs=r=>{const o=[];for(let i=0;i+1<r.pts.length;i++){const a=r.pts[i],b=r.pts[i+1];const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);if(L<0.5)continue;o.push({a,b,L,ux:dx/L,uz:dz/L,ry:Math.atan2(dx,dz)});}return o;};
 for(const r of RD){if(r.north)continue;const y=YK[r.k];const mat=r.k==='lane'?ASP2:ASP;
  for(const s of segs(r)){flat((s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2,2*r.hw,s.L,mat,y,s.ry);
   const hw=r.hw;mapPolys.push([[[s.a[0]-s.uz*hw,s.a[1]+s.ux*hw],[s.a[0]+s.uz*hw,s.a[1]-s.ux*hw],[s.b[0]+s.uz*hw,s.b[1]-s.ux*hw],[s.b[0]-s.uz*hw,s.b[1]+s.ux*hw]],r.k==='lane'?'#6a6e74':'#55595f']);}
  for(let i=1;i+1<r.pts.length;i++)disc(r.pts[i][0],r.pts[i][1],r.hw,mat,y);}
 {const r=RD[RD.length-1];flat(WX,(r.pts[0][1]+r.pts[1][1])/2,14,r.pts[0][1]-r.pts[1][1],ASP,0.014);mapRects.push([WX-7,ZMIN,WX+7,-392,'#55595f']);lineZ(WX,ZMIN,-392,0.15,P_YEL);for(const s of[-1,1])lineZ(WX+s*6.6,ZMIN,-392,0.12,P_RED);}
 // ---- 標線：大路中間雙黃線、車道虛線；巷子兩邊紅／白線 ----
 const LINEW=new THREE.MeshBasicMaterial({color:'#eeeeea'}),LINEY=new THREE.MeshBasicMaterial({color:'#f2c230'}),LINER=new THREE.MeshBasicMaterial({color:'#c8302a'});
 for(const r of RD){if(r.north)continue;const y=YK[r.k]+0.006;
  for(const s of segs(r)){const nx=-s.uz,nz=s.ux;const cut=t=>{const px=s.a[0]+s.ux*t,pz=s.a[1]+s.uz*t;for(const q of RD){if(q===r||q.k==='lane'&&r.k!=='lane')continue;}return false;};
   const ln=(off,mat,w,dash)=>{if(!dash){let st=-1;const emit=(t0,t1)=>{if(t1-t0<1.2)return;const tm=(t0+t1)/2;flat(s.a[0]+s.ux*tm+nx*off,s.a[1]+s.uz*tm+nz*off,w,t1-t0,mat,y,s.ry);};
     for(let t=0;t<=s.L;t+=1){const px=s.a[0]+s.ux*t+nx*off,pz=s.a[1]+s.uz*t+nz*off;const k=oi(px,pz);const own=k>=0&&CID[k]===r.id;if(own&&st<0)st=t;if(!own&&st>=0){emit(st,t-1);st=-1;}}if(st>=0)emit(st,s.L);return;}
    for(let t=Math.min(r.hw,8)+1;t<s.L-Math.min(r.hw,8)-2;t+=dash*2){const px=s.a[0]+s.ux*(t+dash/2)+nx*off,pz=s.a[1]+s.uz*(t+dash/2)+nz*off;if(CID[oi(px,pz)]!==r.id)continue;flat(px,pz,w,dash,mat,y,s.ry);}};
   if(r.k==='main'){ln(-0.15,LINEY,0.15);ln(0.15,LINEY,0.15);for(const o of[-r.hw/2,r.hw/2])ln(o,LINEW,0.15,4);for(const o of[-r.hw+0.4,r.hw-0.4])ln(o,LINEW,0.15);}
   else if(r.k==='mid'){ln(0,LINEY,0.15);for(const o of[-r.hw+0.35,r.hw-0.35])ln(o,LINER,0.13);}
   else if(r.k==='res'){ln(0,LINEW,0.13,3);for(const o of[-r.hw+0.3,r.hw-0.3])ln(o,rnd()<0.5?LINER:LINEW,0.12);}
   else{for(const o of[-r.hw+0.25,r.hw-0.25])ln(o,(s.a[0]*7+s.a[1]*3)%2<1?LINER:LINEW,0.11);}}}
 // 三和路、自強路、集賢路的中央分隔島（綠籬＋行道樹）
 for(const r of RD)if(r.k==='main'){for(const s of segs(r)){if(s.L<20)continue;const c=[(s.a[0]+s.b[0])/2,(s.a[1]+s.b[1])/2];addBox(c[0],0.015,c[1],1.6,0.25,s.L-2*r.hw-6,[CURB,CURB,GRASS,CURB,CURB,CURB],{ry:s.ry,cast:false});
   addBox(c[0],0.25,c[1],1.0,0.75,s.L-2*r.hw-8,M('#3f6e34'),{ry:s.ry,cast:false});for(let t=r.hw+6;t<s.L-r.hw-6;t+=11)tree(s.a[0]+s.ux*t,s.a[1]+s.uz*t,0.85,'street');}}
 // ---- 人行道（有路口就斷開），合成一個網格 ----
 {const P=[],U=[],N=[];const tile=tex(128,128,(g,W,H)=>{g.fillStyle='#b5aa9a';g.fillRect(0,0,W,H);const cs=['#c9b8a4','#a99a8a','#d4c2ae','#b07a6a','#c4c0b8'];for(let y=0;y<H;y+=16)for(let x=0;x<W;x+=16){g.fillStyle=pick(cs);g.fillRect(x+1,y+1,14,14);}},true);tile.wrapS=tile.wrapT=THREE.RepeatWrapping;
  const quad=(p)=>{const ids=[0,1,2,0,2,3];for(const i of ids){P.push(p[i][0],p[i][1],p[i][2]);U.push(p[i][0]/2,p[i][2]/2);N.push(p[i][3]||0,p[i][4]===undefined?1:p[i][4],p[i][5]||0);}};
  const H=0.08;
  for(const r of RD){if(!r.sw)continue;for(const s of segs(r)){const nx=-s.uz,nz=s.ux;for(const side of[-1,1]){const o1=r.hw*side,o2=(r.hw+r.sw)*side;
   for(let t=0;t<s.L;t+=1.5){const t2=Math.min(s.L,t+1.5),tm=(t+t2)/2;const cx=s.a[0]+s.ux*tm+nx*(o1+o2)/2,cz=s.a[1]+s.uz*tm+nz*(o1+o2)/2;
    if(CAR[oi(cx,cz)]||inE(cx,cz))continue;const pA=[s.a[0]+s.ux*t,s.a[1]+s.uz*t],pB=[s.a[0]+s.ux*t2,s.a[1]+s.uz*t2];
    const v=(p,o)=>[p[0]+nx*o,H,p[1]+nz*o];const a=v(pA,o1),b=v(pB,o1),c=v(pB,o2),d=v(pA,o2);
    if(side>0)quad([a,b,c,d]);else quad([a,d,c,b]);
    const a0=[a[0],0,a[2],-nx*side,0,-nz*side],b0=[b[0],0,b[2],-nx*side,0,-nz*side];const a1=[a[0],H,a[2],-nx*side,0,-nz*side],b1=[b[0],H,b[2],-nx*side,0,-nz*side];
    if(side>0)quad([a0,a1,b1,b0]);else quad([a0,b0,b1,a1]);}}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:tile,side:THREE.DoubleSide}));m.receiveShadow=true;scene.add(m);}
 // ---- 保留地：公園、學校 ----
 const OBB=window.OBBC;const RES=[];
 const reserveRect=(cx,cz,w,d,ry,v=3)=>{const ux=Math.sin(ry),uz=Math.cos(ry),vx=Math.cos(ry),vz=-Math.sin(ry);for(let a=-w/2;a<=w/2;a+=0.7)for(let b=-d/2;b<=d/2;b+=0.7){const x=cx+vx*a+ux*b,z=cz+vz*a+uz*b;const k=oi(x,z);if(k>=0&&OCC[k]===0)OCC[k]=v;}};
 const freeRect=(cx,cz,w,d,ry)=>{const ux=Math.sin(ry),uz=Math.cos(ry),vx=Math.cos(ry),vz=-Math.sin(ry);for(let a=-w/2+0.3;a<=w/2-0.3;a+=1)for(let b=-d/2+0.3;b<=d/2-0.3;b+=1){const x=cx+vx*a+ux*b,z=cz+vz*a+uz*b;if(getO(x,z)!==0||inE(x,z))return false;}
  for(const[a,b]of[[-w/2+0.3,-d/2+0.3],[w/2-0.3,-d/2+0.3],[-w/2+0.3,d/2-0.3],[w/2-0.3,d/2-0.3]]){const x=cx+vx*a+ux*b,z=cz+vz*a+uz*b;if(getO(x,z)!==0||inE(x,z))return false;}return true;};
 // 公園：從中心往外長，碰到路就停
 const PARK=(name,cx,cz,maxR=26)=>{let x1=cx-3,x2=cx+3,z1=cz-3,z2=cz+3;const ok=(a,b,c,d)=>{for(let x=a;x<=b;x+=1)for(let z=c;z<=d;z+=1)if(getO(x,z)!==0||inE(x,z))return false;return true;};
  if(!ok(x1,x2,z1,z2))return null;let grow=true;while(grow){grow=false;if(cx-x1<maxR&&ok(x1-1,x1-1,z1,z2)){x1--;grow=true;}if(x2-cx<maxR&&ok(x2+1,x2+1,z1,z2)){x2++;grow=true;}if(cz-z1<maxR&&ok(x1,x2,z1-1,z1-1)){z1--;grow=true;}if(z2-cz<maxR&&ok(x1,x2,z2+1,z2+1)){z2++;grow=true;}}
  for(let x=x1;x<=x2;x++)for(let z=z1;z<=z2;z++)setO(x,z,3);
  boxR(x1,x2,z1,z2,0,0.1,GRASS,{cast:false});walkRects.push([x1,z1,x2,z2,0.1]);mapRects.push([x1,z1,x2,z2,'#7fae6a']);
  const W=x2-x1,Dd=z2-z1;boxR(x1+W*0.45,x1+W*0.55,z1,z2,0.1,0.03,PAVM,{cast:false});boxR(x1,x2,z1+Dd*0.45,z1+Dd*0.55,0.1,0.03,PAVM,{cast:false});
  for(let i=0;i<Math.max(4,W*Dd/90);i++){const tx=R(x1+2,x2-2),tz=R(z1+2,z2-2);if(Math.abs(tx-(x1+W/2))<3||Math.abs(tz-(z1+Dd/2))<3)continue;tree(tx,tz,R(0.9,1.3),'park');}
  if(W>14&&Dd>14){const px=x1+W*0.25,pz=z1+Dd*0.25;boxR(px-3,px+3,pz-3,pz+3,0.1,0.06,M('#d86a3a'),{cast:false});boxR(px-1,px+1,pz-1,pz+1,0.1,1.8,M('#e8c02a'),{col:1});const sl=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.12,3),M('#3a8ad8'));sl.position.set(px,1.0,pz+2.2);sl.rotation.x=0.55;S.add(sl);
   for(let i=0;i<3;i++){const x=x1+W*0.7+i*2,z=z1+Dd*0.7;cyl(x,0.1,z,0.07,0.07,1.5,M('#e8b02a'),6);boxR(x-0.5,x+0.5,z-0.08,z+0.08,1.45,0.08,M('#2a7ab0'),{cast:false});}
   for(let i=0;i<3;i++)boxR(x1+W*0.55+i*2.4,x1+W*0.55+i*2.4+1.6,z1+Dd*0.15,z1+Dd*0.15+0.5,0.1,0.45,M('#8a6a4a'),{col:1});}
  if(name){const sx=x1+W*0.45-0.6,sz=z2+0.2;vplane(sx,1.3,sz,2.6,0.8,TXE(256,80,(g,Wd,Hh)=>{g.fillStyle='#2a5a3a';g.fillRect(0,0,Wd,Hh);SH_TXT(g,name,Wd/2,Hh/2,Math.min(40,220/name.length),'#f4f0e0');},0.3),0);}
  for(let i=0;i<Math.min(5,Math.floor(W*Dd/250));i++)addPed([x1+2,R(z1+2,z2-2),x2-2,R(z1+2,z2-2)]);
  return[x1,x2,z1,z2];};
 // 碧華國小（往西延伸到碧華街294巷）：操場、跑道
 {const x1=-470,x2=-399,z1=-378,z2=-138;for(let x=x1;x<=x2;x++)for(let z=z1;z<=z2;z++)if(getO(x,z)===0)setO(x,z,3);
  boxR(x1,x2,z1,z2,0,0.1,M('#b8b2a4'),{cast:false});walkRects.push([x1,z1,x2,z2,0.1]);mapRects.push([x1,z1,x2,z2,'#b9c9a0']);
  boxR(x1+6,x2-6,z1+40,z1+150,0.1,0.04,M('#b8523a'),{cast:false});boxR(x1+12,x2-12,z1+48,z1+142,0.11,0.04,GRASS,{cast:false});
  building(x1+4,x2-4,z2-36,z2-6,'nzpz',{lite:1,floors:4,fac:APT_FAC[0],kind:'shop'});
  for(const[a,b,c,d]of[[x1,x1+0.25,z1,z2],[x1,x2,z1,z1+0.25],[x1,x2,z2-0.25,z2]])boxR(a,b,c,d,0.1,2.0,M('#d8d4c8'),{col:1});
  for(let z=z1+6;z<z2;z+=12)tree(x1+2,z,1,'park');for(let i=0;i<10;i++)addPed([x1+10+rnd()*40,z1+44,x1+10+rnd()*40,z1+146]);}
 for(const[c,n,x,z]of D.parks){if(c==='S')continue;let done=null;for(let rr=0;rr<=24&&!done;rr+=3)for(let k=0;k<8&&!done;k++){const a=k*Math.PI/4;const px=n==='集智綠地'?Math.min(x,FW-24):x;done=PARK(n,px+Math.cos(a)*rr,z+Math.sin(a)*rr,n==='集智綠地'?22:28);}}
 // 碧華國中（三信路北邊、信賢街西邊）
 {const cx=-195,cz=-600;const x1=cx-55,x2=cx+40,z1=cz-48,z2=cz+40;let ok=0;for(let x=x1;x<=x2;x++)for(let z=z1;z<=z2;z++)if(getO(x,z)===0&&!inE(x,z)){setO(x,z,3);ok++;}
  if(ok>2000){boxR(x1,x2,z1,z2,0,0.1,M('#b8b2a4'),{cast:false});walkRects.push([x1,z1,x2,z2,0.1]);mapRects.push([x1,z1,x2,z2,'#b9c9a0']);
   boxR(x1+30,x2-6,z1+8,z2-30,0.1,0.04,M('#b8523a'),{cast:false});boxR(x1+36,x2-12,z1+14,z2-36,0.11,0.04,GRASS,{cast:false});
   building(x1+2,x1+22,z1+4,z2-4,'pxnx',{lite:1,floors:5,fac:APT_FAC[0],kind:'shop'});building(x1+24,x2-4,z2-24,z2-4,'pznz',{lite:1,floors:4,kind:'shop'});
   vplane((x1+x2)/2,1.6,z2+0.05,6,1,TXE(384,64,(g,W,H)=>{g.fillStyle='#f4f0e4';g.fillRect(0,0,W,H);SH_TXT(g,'新北市立碧華國民中學',W/2,H/2,28,'#7a2a1a','900','serif');},0.3),0);
   for(let i=0;i<8;i++)addPed([x1+34+rnd()*40,z1+12,x1+34+rnd()*40,z2-34]);}}
 // ---- 三和路四段：兩側照 Google 街景的店（可走進去）＋三和國中、捷運站出口 ----
 const SH=RD.find(r=>r.n==='三和路四段');const SHS=segs(SH);const SHL=SHS.reduce((a,s)=>a+s.L,0);
 const atS=(s0)=>{let s=s0;for(const q of SHS){if(s<=q.L)return{x:q.a[0]+q.ux*s,z:q.a[1]+q.uz*s,ux:q.ux,uz:q.uz,ry:q.ry};s-=q.L;}const q=SHS[SHS.length-1];return{x:q.b[0],z:q.b[1],ux:q.ux,uz:q.uz,ry:q.ry};};
 const sideP=(s0,side,off)=>{const p=atS(s0);const nx=-p.uz*side,nz=p.ux*side;return{x:p.x+nx*off,z:p.z+nz*off,nx,nz,ry:Math.atan2(-nx,-nz),ux:p.ux,uz:p.uz};};
 // 三和國中（西側，自強路口往北約 130m）
 {const side=-1,s1=12,s2=128,dep=120;const SB=SH.hw+SH.sw+0.5;const pm=sideP((s1+s2)/2,side,SB+dep/2);const L=s2-s1;
  reserveRect(pm.x,pm.z,L,dep,pm.ry);flat(pm.x,pm.z,L,dep,M('#b8b2a4'),0.09,pm.ry);
  const loc=(a,b)=>({x:pm.x+Math.cos(pm.ry)*a+Math.sin(pm.ry)*b,z:pm.z-Math.sin(pm.ry)*a+Math.cos(pm.ry)*b});
  {const c=loc(0,10);flat(c.x,c.z,L-26,64,M('#b8523a'),0.1,pm.ry);flat(c.x,c.z,L-38,52,GRASS,0.11,pm.ry);}
  const B=(a,b,w,d,h,m)=>{const c=loc(a,b);const mats=[M('#d9a49a'),M('#d9a49a'),M('#cfc9be'),M('#cfc9be'),m,m];addBox(c.x,0,c.z,w,h,d,mats,{ry:pm.ry,block:1,tu:6,tv:3.2});OBB.push([c.x,c.z,Math.sin(pm.ry),Math.cos(pm.ry),d/2,w/2]);};
  const fac=APT_FAC[0];B(-L/2+14,-dep/2+12,22,18,9,fac);B(L/2-14,-dep/2+12,22,18,12,fac);B(0,dep/2-10,L-16,14,13,fac);
  // 圍牆＋校門
  for(const[a1,a2]of[[-L/2,-6],[6,L/2]]){const c=loc((a1+a2)/2,-dep/2+0.3);addBox(c.x,0,c.z,a2-a1,1.9,0.3,M('#c87a6a'),{ry:pm.ry});OBB.push([c.x,c.z,Math.sin(pm.ry),Math.cos(pm.ry),0.15,(a2-a1)/2]);}
  {const c=loc(0,-dep/2-0.2);vplane(c.x,3.2,c.z,7,1.0,TXE(384,56,(g,W,H)=>{g.fillStyle='#f4f0e4';g.fillRect(0,0,W,H);SH_TXT(g,'新北市立三和國民中學',W/2,H/2,28,'#7a2a1a','900','serif');},0.3),pm.ry+Math.PI);
   for(const s of[-1,1]){const q=loc(s*4.2,-dep/2);addBox(q.x,0,q.z,1,3.4,1,M('#b8523a'),{ry:pm.ry});}}
  for(let i=0;i<10;i++){const a=loc(R(-L/2+16,L/2-16),R(-20,30)),b=loc(R(-L/2+16,L/2-16),R(-20,30));addPed([a.x,a.z,b.x,b.z]);}
  for(let t=s1+4;t<s2;t+=9){const q=sideP(t,side,SB+1.5);tree(q.x,q.z,1.1,'street');}
  window.__SANHE_JH=[pm.x,pm.z];}
 // 捷運出口（照 OSM：出口 1 西側、出口 2 東側）
 const SB=SH.hw+SH.sw+0.3;
 const EXP={1:sideP(176,-1,SB+3),2:sideP(184,1,SB+3)};
 // 店家：s＝從自強路口沿三和路往北的距離，side：1 東側、-1 西側
 const SHOPS=[
  [1,30,8,'美莉飾品','飾品・髮飾・批發','shop','#c8202a','#fff','老闆娘：「髮夾一個 50，三個 120」',[['夾','髮夾',50,'收進背包','item'],['圈','髮圈一包',39,'收進背包','item']]],
  [1,46,8,'三和小館','合菜・便當','food','#7a2a1a','#f4e0b0','「今天的便當是排骨飯喔」',[['排','排骨便當',95,'','food'],['雞','雞腿便當',110,'','food']]],
  [1,62,9,'7-TEN 七拾便利','三和門市','conv','#ffffff','#008061','店員：「歡迎光臨～要加購嗎？」',[['飯','御飯糰',35,'收進背包','item'],['咖','City 咖啡',45,'跑步加速 90 秒・收進背包','run'],['茶','茶葉蛋',13,'','food']]],
  [1,98,8,'杏二醫療用品','輪椅・血壓計・護具','pharm','#1a8a8a','#fff','店員：「要量血壓可以坐這邊」',[['量','量血壓',0,'125/80，很正常','svc'],['護','護膝',350,'收進背包','item']]],
  [1,140,9,'すき屋','牛丼・咖哩','food','#d8202a','#fff','「いらっしゃいませ！牛丼一碗」',[['丼','牛丼',99,'','food'],['咖','咖哩飯',119,'','food']]],
  [1,196,9,'康適美','藥妝・保養品','pharm','#d8202a','#fff','店員：「今天面膜第二件 6 折」',[['膜','面膜',59,'收進背包','item'],['藥','OK 繃',45,'收進背包','item']]],
  [1,212,11,'國泰世樺銀行','三和分行','bank','#127a4a','#fff','行員：「請抽號碼牌稍等」',[['號','抽號碼牌',0,'你是 058 號','svc'],['存','存錢',0,'存好了','svc']]],
  [1,246,9,'7-TEN 七拾便利','三和二門市','conv','#ffffff','#008061','店員：「這邊有關東煮喔」',[['關','關東煮',60,'','food'],['飲','茶飲',25,'收進背包','item']]],
  [1,258,8,'八方雲聚','鍋貼・水餃','food','#e8b02a','#7a1a1a','「鍋貼十顆嗎？」',[['鍋','鍋貼 10 顆',60,'','food'],['湯','酸辣湯',35,'','food']]],
  [1,268,9,'桔客義式麵房','Pasta・燉飯','food','#f4f0e4','#c8302a','「歡迎光臨，今天推薦奶油培根」',[['麵','奶油培根麵',180,'','food'],['燉','青醬燉飯',190,'','food']]],
  [1,292,12,'中國信托','三和分行 CTBC BANK','bank','#ffffff','#12786a','行員：「需要辦什麼業務呢？」',[['號','抽號碼牌',0,'你是 103 號','svc'],['卡','辦信用卡',0,'送你一個購物袋','svc']]],
  [1,304,8,'茶聚典','手搖飲','tea','#4a2a1a','#f4e0b0','「甜度冰塊？」',[['奶','珍珠奶茶',60,'','food'],['綠','茉香綠茶',35,'','food']]],
  [1,318,9,'佛里斯特廚坊','早午餐・義大利麵','food','#2a4a3a','#f4f0e4','「內用還是外帶？」',[['早','早午餐盤',220,'','food'],['麵','番茄麵',180,'','food']]],
  [1,378,10,'臺灣企鋃','三和分行','bank','#1f4f8a','#fff','行員：「請到 3 號櫃台」',[['號','抽號碼牌',0,'你是 022 號','svc']]],
  [1,392,8,'豆角豬排咖啡小屋','豬排・咖啡','food','#3a2a1a','#f2c230','「豬排飯馬上好」',[['豬','厚切豬排飯',220,'','food'],['咖','拿鐵',90,'','food']]],
  [1,404,8,'爭先迴轉壽司','壽司 一盤 40','food','#d8202a','#fff','「歡迎光臨，請坐吧台」',[['壽','鮭魚握壽司',40,'','food'],['味','味噌湯',30,'','food']]],
  [-1,150,12,'全連福利中心','三和店','grocery','#1f5fa8','#fff','店員：「今天雞蛋特價」',[['蛋','雞蛋一盒',75,'收進背包','item'],['菜','高麗菜',45,'收進背包','item'],['奶','鮮奶',89,'收進背包','item']]],
  [-1,164,8,'櫻華廚具','SAKURA 熱水器・瓦斯爐','shop','#d8202a','#fff','店員：「熱水器要換新嗎？」',[['看','看熱水器',0,'有 12 公升跟 16 公升','svc']]],
  [-1,196,10,'台心銀行','三和分行','bank','#d8202a','#fff','行員：「歡迎光臨」',[['號','抽號碼牌',0,'你是 031 號','svc']]],
  [-1,206,8,'FamilyMark 全佳','三和捷運店','conv','#0a74c9','#fff','店員：「歡迎光臨全佳～」',[['飯','御飯糰',35,'收進背包','item'],['咖','全佳咖啡',45,'跑步加速 90 秒・收進背包','run']]],
  [-1,220,8,'東海茶坊','手搖飲','tea','#2a6a3a','#fff','「今天推薦冬瓜檸檬」',[['冬','冬瓜檸檬',40,'','food'],['奶','奶茶',45,'','food']]],
  [-1,252,9,'86度C','咖啡・蛋糕・麵包','cafe','#5a2a1a','#f4e0b0','「海岩咖啡今天第二杯半價」',[['咖','海岩咖啡',65,'','food'],['麵','麵包',35,'','food']]],
  [-1,272,9,'住尚不動產','房屋買賣・租屋','office','#1f6a3a','#fff','房仲：「想看哪一區的房子？」',[['看','看房子',0,'三和路兩房，總價 1680 萬','svc']]],
  [-1,300,16,'薇風馥麗飯館','VIA HOTEL','hotel','#3a3a3c','#e8d8a8','櫃台：「您好，請問有訂房嗎？」',[['住','休息 3 小時',990,'','svc'],['咖','大廳咖啡',120,'','food']]],
 ];
 // 店內（地圖外面的房間）
 const KCF={food:{kind:'food',wall:'#fbf6ec',floor:'#d8c4a4',tables:[[1.4,2.2],[1.4,4.4],[3.6,2.2],[3.6,4.4]],counterU:[5.4,7.4],counterD:6.0,counter:'#f4efe4',counterTop:'#c9a46a'},conv:{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6'},grocery:{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6'},pharm:{kind:'grocery',wall:'#f8fbfb',floor:'#e4ecec'},tea:{kind:'none',wall:'#fbf6ec',floor:'#d8c4a4'},cafe:{kind:'food',wall:'#f6efe4',floor:'#c8b090',tables:[[1.4,2.2],[1.4,4.4],[3.6,2.2]],counterU:[5.2,7.4],counterD:6.0},bank:{kind:'none',wall:'#f4f6f8',floor:'#d8dce0'},office:{kind:'none',wall:'#f2efe8',floor:'#c8bca8'},hotel:{kind:'none',wall:'#efe8dc',floor:'#b8a888'},shop:{kind:'grocery',wall:'#fbf6f8',floor:'#ddd6d0'}};
 const SS=window.SHOP_STYLE,EI=window.EXTRA_ITEMS;let IXn=0;const IX0=900,IZ0=200;
 const ROOM=(key,name,sub,hello,c1,kind,items,back)=>{const x1=IX0+(IXn%6)*16,z1=IZ0+Math.floor(IXn/6)*16;IXn++;const x2=x1+11,z2=z1+9;
 window.__ROOM=ROOM;/*V89：給其他區域模組也能做可進去的店*/
  SS[key]={cf:Object.assign({kind:'none',wall:'#f6f4ee',floor:'#d9d2c4',counterU:[0.6,2.4],counterD:2.2,counter:c1,counterTop:'#e8e4dc'},KCF[kind]||{}),deco:{band:c1}};EI[key]=items;
  SHOPIN({x1,x2,z1,z2,face:'pz',door:[4.5,6.5],th:{key,name,hello,sub,c1},uni:c1,verb:'服務',outer:M('#c9c4b8'),kind:(KCF[kind]||{}).kind,sign:(g,W,H)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);}});
  addCol(x1-1,z2+0.6,x2+1,z2+1.6);flat((x1+x2)/2,z2+8,30,14,M('#6a6e74'),0.01);
  const inX=(x1+x2)/2,inZ=z2-1.4;addInteract(inX,z2-0.6,1.8,back.gen?'離開 '+name+'（回到街上）':'離開 '+name+'（回到'+(back.rd||'三和路')+'）',()=>{PL.pos.set(back.x,groundY(back.x,back.z),back.z);PL.rot=back.rot;camYaw=PL.rot+Math.PI;PL.vy=0;});
  return()=>{PL.pos.set(inX,groundY(inX,inZ),inZ);PL.rot=Math.PI;camYaw=0;PL.vy=0;toast(name);};};

 window.__V81TPL={bfast:['food','「要吃什麼？蛋餅還是漢堡？」',[['蛋','火腿蛋餅',40,'','food'],['堡','豬排漢堡',55,'','food'],['奶','大冰奶',30,'','food']]],
   noodle:['food','「麵大碗還小碗？」',[['麵','切仔麵',50,'','food'],['餛','餛飩湯',50,'','food'],['菜','燙青菜',40,'','food']]],
   rice:['food','「內用還是外帶？」',[['便','便當',95,'','food'],['雞','雞腿飯',115,'','food']]],
   food:['food','「幾位？裡面坐」',[['套','招牌套餐',180,'','food'],['湯','例湯',40,'','food']]],
   pasta:['food','「今天推薦奶油培根」',[['麵','義大利麵',190,'','food'],['燉','燉飯',200,'','food']]],
   tea:['tea','「甜度冰塊？」',[['奶','珍珠奶茶',55,'','food'],['紅','紅茶',30,'','food'],['綠','四季春',35,'','food']]],
   conv:['conv','店員：「歡迎光臨～」',[['飯','御飯糰',35,'收進背包','item'],['咖','大杯美式',45,'跑步加速 90 秒・收進背包','run'],['茶','茶葉蛋',13,'','food']]],
   super:['grocery','店員：「今天雞蛋特價」',[['蛋','雞蛋一盒',75,'收進背包','item'],['菜','高麗菜',45,'收進背包','item'],['奶','鮮奶',89,'收進背包','item']]],
   market:['grocery','攤販：「來喔來喔，便宜賣！」',[['果','一袋芭樂',60,'收進背包','item'],['菜','一把青菜',30,'收進背包','item']]],
   pharm:['pharm','藥師：「哪裡不舒服？」',[['藥','感冒藥',150,'收進背包','item'],['繃','OK 繃',45,'收進背包','item'],['量','量血壓',0,'120/78，很正常','svc']]],
   clinic:['clinic','護理師：「健保卡給我，稍等叫號」',[['掛','掛號看診',150,'醫生：「多喝水、多休息」','svc'],['疫','打流感疫苗',0,'打好了，按壓五分鐘','svc']]],
   hair:['hair','設計師：「今天想剪什麼髮型？」',[['剪','洗剪',450,'清爽多了','svc'],['洗','洗頭',300,'好舒服','svc']]],
   moto:['moto','老闆：「機車要保養嗎？」',[['油','換機油',350,'機車跑起來順多了','svc'],['氣','打氣',0,'輪胎打好了','svc']]],
   hw:['grocery','老闆：「要找什麼零件？」',[['螺','一包螺絲',30,'收進背包','item'],['電','手電筒',180,'收進背包','item']]],
   cafe:['cafe','「麵包剛出爐喔」',[['麵','菠蘿麵包',35,'','food'],['咖','拿鐵',60,'','food']]],
   shop:['grocery','店員：「收納箱今天特價」',[['箱','收納箱',99,'收進背包','item'],['杯','保溫杯',199,'收進背包','item']]]};
 // V81：路邊一般店面也能進去（同一種店共用一間店內，出來回到你進去的門口）
 const GKIND=t=>/早餐/.test(t)?'bfast':/麵|水餃|鍋貼/.test(t)?'noodle':/自助餐|便當|滷肉飯|小吃|快炒/.test(t)?'rice':/手搖飲/.test(t)?'tea':/藥局/.test(t)?'pharm':/診所|牙醫/.test(t)?'clinic':/美髮/.test(t)?'hair':/機車/.test(t)?'moto':/五金|水電/.test(t)?'hw':/麵包/.test(t)?'cafe':'shop';
 const GROOM={};const GDOOR=(t,cx,cz,fu,fv,front,c1)=>{let g=GROOM[t];if(!g){const k=GKIND(t);const T=(window.__V81TPL||{})[k];if(!T)return;const bk={gen:1,x:0,z:0,rot:0};g=GROOM[t]={bk,enter:ROOM('gen_'+Object.keys(GROOM).length,t,'',T[1],c1,T[0],T[2],bk)};}
  const ox=cx+fu*(front+0.7),oz=cz+fv*(front+0.7);addInteract(ox,oz,1.6,'進去 '+t,()=>{Object.assign(g.bk,{x:cx+fu*(front+1.6),z:cz+fv*(front+1.6),rot:Math.atan2(fu,fv)});g.enter();});};
 // ---- 建築工具：斜的透天／大樓（含騎樓、招牌、鐵窗、冷氣、水塔）----
 let NB=0;
 /* ===== V89：半寫實 PBR 建築（試做）=====
   低多邊形＋程式畫的 PBR 貼圖：二丁掛磁磚／洗石外牆（Normal＋Roughness）、鋁窗框、反光玻璃、鐵窗、遮雨棚、冷氣、
   騎樓（水泥柱、紅磚地）、鐵捲門、女兒牆、不鏽鋼水塔、樓梯間、接地陰影。材質全城共用。網址加 ?pbr=0 可關掉比較。 */
 const PBR_ON=!/[?&]pbr=0/.test(location.search);let PBR_I=0;const PBR_PILOT=new Set(['好昧北平烤鴨','十分有形','青虹文理美語']);/*試做：溪尾街北側五華街口三棟*/
 const PBLD=(cx,cz,ry,w,d,floors,o)=>{const P=PBRMAT();if(!P)return null;const fu=Math.sin(ry),fv=Math.cos(ry),cr=Math.cos(ry),sr=Math.sin(ry);const gH=3.4,FH=3.2,H=Math.max(0,(floors-1)*FH),arc=3;
  const at=(a,f)=>({x:cx+cr*a+fu*f,z:cz-sr*a+fv*f});const B=(a,f,y,bw,bh,bd,mat,op={})=>{const q=at(a,f);return addBox(q.x,y,q.z,bw,bh,bd,mat,Object.assign({ry},op));};
  const T=P.tile[(o.var!==undefined?o.var:PBR_I++)%3];const C=P.conc;const gm=o.gm||groundMat(o.kind||'shop');
  // 一樓（騎樓後面的店）＋上面樓層
  B(0,-arc/2,0,w,gH,d-arc,[C,C,C,C,gm,C],{tu:2,tv:2,block:1});
  if(H>0)B(0,0,gH,w,H,d,[T,T,C,T,T,T],{tu:2,tv:2,block:1});
  // 騎樓：柱子、紅磚地、樑
  const n=Math.max(2,Math.round(w/4));for(let i=0;i<=n;i++){const a=-w/2+0.3+i*(w-0.6)/n;B(a,d/2-0.3,0,0.5,gH,0.5,C,{tu:1,tv:1,block:1});}
  B(0,d/2-arc/2,0,w,0.1,arc,P.floorTile,{tu:2,tv:2,cast:false});B(0,d/2-0.25,gH-0.45,w,0.45,0.5,C,{tu:2,tv:1});
  // 鐵捲門（收在店門上方）
  B(0,d/2-arc+0.12,gH-1.1,w-0.8,0.65,0.2,P.corrGrey,{tu:2,tv:1,cast:false});
  // 每層窗戶：鋁框＋玻璃（部分夜間亮燈）＋鐵窗／遮雨棚／冷氣
  const fl=floors-1,nw=Math.max(1,Math.floor((w-0.8)/2.6)),ww=1.6,wh=1.45;
  for(let k=0;k<fl;k++){const y0=gH+k*FH+0.95;for(let j=0;j<nw;j++){const a=-w/2+(j+0.5)*w/nw;const lit=rnd()<0.3;
    B(a,d/2+0.02,y0,ww,wh,0.04,lit?P.glassLit:P.glass,{cast:false});
    B(a,d/2+0.06,y0-0.06,ww+0.16,0.08,0.12,P.alu,{cast:false});B(a,d/2+0.06,y0+wh,ww+0.16,0.08,0.12,P.alu,{cast:false});for(const s of[-1,1])B(a+s*(ww/2+0.04),d/2+0.06,y0,0.08,wh,0.12,P.alu,{cast:false});
    B(a,d/2+0.08,y0-0.2,ww+0.4,0.12,0.22,C,{tu:1,tv:1,cast:false});/*窗台*/
    const r=rnd();if(r<0.5){/*鐵窗：前、左右、頂*/B(a,d/2+0.5,y0-0.1,ww+0.3,wh+0.25,0.02,P.cage,{cast:false});for(const s of[-1,1])B(a+s*(ww/2+0.15),d/2+0.27,y0-0.1,0.02,wh+0.25,0.46,P.cage,{cast:false});B(a,d/2+0.27,y0+wh+0.15,ww+0.34,0.05,0.5,P.corrGrey,{cast:false});}
    else if(r<0.75){B(a,d/2+0.4,y0+wh+0.12,ww+0.5,0.04,0.8,rnd()<0.5?P.corrBlue:P.corrGrey,{rx:0.22,cast:false});}/*遮雨棚*/
    if(rnd()<0.5){const s=j%2?1:-1;B(a+s*(ww/2+0.75),d/2+0.22,y0+0.1,0.82,0.56,0.36,P.acGrill,{cast:true});B(a+s*(ww/2+0.75),d/2+0.06,y0+0.05,0.8,0.04,0.42,P.alu,{cast:false});}}}
  // 頂樓：女兒牆、樓梯間、不鏽鋼水塔
  const top=gH+H;for(const[a,f,bw,bd]of[[0,d/2-0.1,w,0.2],[0,-d/2+0.1,w,0.2],[-w/2+0.1,0,0.2,d],[w/2-0.1,0,0.2,d]])B(a,f,top,bw,1.0,bd,C,{tu:2,tv:1});
  B(w*0.18,-d*0.15,top,Math.min(3,w*0.4),2.6,Math.min(3.4,d*0.35),C,{tu:2,tv:2});
  {const q=at(-w*0.22,-d*0.1);B(-w*0.22,-d*0.1,top,1.6,0.9,1.6,P.alu,{});const m=cyl(q.x,top+0.9,q.z,0.75,0.75,1.5,P.steel,14);m.castShadow=true;}
  // 接地陰影（避免漂浮感）
  {const q=at(0,0);const m=new THREE.Mesh(plg(w+2.2,d+2.2),P.contact);m.rotation.set(-Math.PI/2,0,ry);m.position.set(q.x,0.025,q.z);S.add(m);}
  // 碰撞（與 BLD 相同）
  const gc=at(0,-arc/2);OBB.push([gc.x,gc.z,fu,fv,(d-arc)/2,w/2]);for(const s of[-1,1]){const q=at(s*(w/2-0.25),d/2-0.3);OBB.push([q.x,q.z,fu,fv,0.25,0.25]);}
  if(o.sign){const q=at(0,d/2+0.06);vplane(q.x,3.95,q.z,Math.min(w-0.6,7),0.9,o.sign,ry);}
  NB++;return top;};
 const BLD=(cx,cz,ry,w,d,floors,o={})=>{if(o.pbr&&PBR_ON){const t=PBLD(cx,cz,ry,w,d,floors,o);if(t!==null)return t;}const fu=Math.sin(ry),fv=Math.cos(ry);/* 正面朝 (fu,fv) */const gH=3.4,H=Math.max(0,(floors-1)*3.2);
  const fac=o.fac||pick(APT_FAC);const kind=o.kind||pick(GROUND_KINDS);const gm=o.gm||groundMat(kind);const seed=rnd()*100;
  const arc=o.arcade?3:0;/* 騎樓深 3m */
  const gc={x:cx-fu*arc/2,z:cz-fv*arc/2};
  addBox(gc.x,0,gc.z,w,gH,d-arc,[MAT_SIDE,MAT_SIDE,MAT_SIDE,MAT_SIDE,gm,MAT_SIDE],{ry,tu:5,tv:3.4,block:1,seed});
  if(H>0)addBox(cx,gH,cz,w,H,d,[MAT_SIDE,MAT_SIDE,MAT_ROOF,MAT_SIDE,fac,fac],{ry,tu:6,tv:3.2,block:1,seed});
  if(arc){const L=w;const n=Math.max(2,Math.round(L/4));for(let i=0;i<=n;i++){const a=-L/2+0.3+i*(L-0.6)/n;const px=cx+Math.cos(ry)*a+fu*(d/2-0.3),pz=cz-Math.sin(ry)*a+fv*(d/2-0.3);addBox(px,0,pz,0.5,gH,0.5,MAT_SIDE,{ry,block:1});}
   const fl=addBox(cx+fu*(d/2-arc/2),0.0,cz+fv*(d/2-arc/2),w,0.1,arc,M('#bfb4a4'),{ry,cast:false});}
  OBB.push([gc.x,gc.z,fu,fv,(d-arc)/2,w/2]);if(arc)for(const s of[-1,1])OBB.push([cx+Math.cos(ry)*s*(w/2-0.25)+fu*(d/2-0.3),cz-Math.sin(ry)*s*(w/2-0.25)+fv*(d/2-0.3),fu,fv,0.25,0.25]);
  const top=gH+H;
  // 鐵窗、冷氣
  if(H>0&&!o.plain){const fl=floors-1;for(let k=0;k<fl;k++){if(rnd()<0.45){const a=R(-w/2+0.8,w/2-0.8),y=gH+k*3.2+R(0.3,0.6);addBox(cx+Math.cos(ry)*a+fu*(d/2+0.2),y,cz-Math.sin(ry)*a+fv*(d/2+0.2),0.8,0.55,0.42,MAT_AC,{ry});}
    if(rnd()<0.35){const a=R(-w/2+1.2,w/2-1.2),y=gH+k*3.2+0.8;addBox(cx+Math.cos(ry)*a+fu*(d/2+0.25),y,cz-Math.sin(ry)*a+fv*(d/2+0.25),2,1.55,0.5,MAT_CAGE,{ry,cast:false});}}}
  // 鐵皮加蓋／水塔
  if(rnd()<0.35){addBox(cx-fu*d*0.2,top,cz-fv*d*0.2,w*0.8,2.4,d*0.45,M(pick(['#3a6a9a','#4a7a5a','#8a8e92','#b84a3a'])),{ry});}
  if(rnd()<0.5)cyl(cx+R(-1,1),top,cz+R(-1,1),0.6,0.6,1.2,MAT_TANK,10);
  // 招牌
  if(o.sign){const sx=cx+fu*(d/2+0.06),sz=cz+fv*(d/2+0.06);vplane(sx,3.95,sz,Math.min(w-0.6,7),0.9,o.sign,ry);}
  else if((kind==='shop'||kind==='eatery'||kind==='motor')&&rnd()<0.85){const[bg,fg]=pick(SIGN_COLS);const t=kind==='motor'?'機車行':kind==='eatery'?pick(['自助餐','早餐店','牛肉麵','小吃部','便當','滷肉飯','鍋貼水餃','快炒','手搖飲']):SIGN_TEXTS[signIdx++%SIGN_TEXTS.length];vplane(cx+fu*(d/2+0.06),3.95,cz+fv*(d/2+0.06),Math.min(w-0.6,6),0.9,signMat(t,bg,fg,false),ry);GDOOR(t,cx,cz,fu,fv,d/2-arc,bg);
   if(rnd()<0.3){const m=signMat(pick(['補習班','牙醫','中醫','美語','當舖','KTV','旅社','診所']),pick(SIGN_COLS)[0],'#fff',true);const a=w/2-0.4;const px=cx+Math.cos(ry)*a+fu*(d/2+0.5),pz=cz-Math.sin(ry)*a+fv*(d/2+0.5);vplane(px,6.5,pz,0.9,3.4,m,ry+Math.PI/2);vplane(px,6.5,pz,0.9,3.4,m,ry-Math.PI/2);}}
  NB++;return top;};
 const KIND={main:()=>pick(['shop','shop','eatery','shop','motor',undefined]),mid:()=>rnd()<0.6?pick(['shop','eatery','motor']):undefined,res:()=>rnd()<0.2?pick(['shop','eatery']):undefined,lane:()=>undefined};
 const FLO={main:()=>pick([6,7,8,9,10,12,14]),mid:()=>pick([4,5,5,6,7,8]),res:()=>pick([4,4,5,5,6]),lane:()=>pick([3,4,4,4,5])};
 // ---- 五華街北段的真實店家（直的，可走進去）----
 const SHOPW=(side,za,zb,key,name,sub,hello,c1,cf,items,sign,o={})=>{SS[key]={cf:Object.assign({kind:'none',wall:'#f6f4ee',floor:'#d9d2c4',counterU:[0.6,2.4],counterD:2.2,counter:c1,counterTop:'#e8e4dc'},cf),deco:{band:c1}};EI[key]=items;
  const x1=side>0?FE:FW-10,x2=side>0?FE+10:FW;const L=zb-za;
  SHOPIN(Object.assign({x1,x2,z1:za,z2:zb,face:side>0?'nx':'px',door:[L/2-1,L/2+1],th:{key,name,hello,sub,c1},uni:c1,verb:'服務',outer:M('#c9c4b8'),sign},o));};
 const SG=(bg,fg,name,sub)=>(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);g.font=`900 ${Math.min(46,(W*0.8)/Math.max(4,name.length))}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText(name,W/2,sub?H*0.4:H/2);if(sub){g.font=`700 18px ${FONT}`;g.fillText(sub,W/2,H*0.8);}};
 const RSV=(x1,x2,z1,z2)=>{for(let x=Math.floor(x1);x<=x2;x++)for(let z=Math.floor(z1);z<=z2;z++)setO(x+0.5,z+0.5,2);};
 // 東側：全佳 新北店（五華街 255 號，溪尾街口以北）
 {const z1=-470,z2=-450;RSV(FE,FE+24,z1,z2);tower(FE,FE+24,z1,z2,7,1,false,[[FE,FE+11,z1+3.6,z2-1.6]]);
  SHOPW(1,z1+3.8,z2-1.8,'wh_fm','FamilyMark 全佳','新北店','店員：「歡迎光臨全佳～集點卡有帶嗎？」','#0a74c9',{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6',goodsCols:['#16a34a','#0a74c9','#ffffff','#f2b01e','#d8202a']},
   [['飯','御飯糰',35,'收進背包','item'],['咖','全佳咖啡',45,'跑步加速 90 秒・收進背包','run'],['包','寄包裹',60,'店到店，三天到','svc'],['冰','霜淇淋',55,'','food']],
   (g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#0a74c9';g.fillRect(0,0,W,H*0.3);g.fillStyle='#16a34a';g.fillRect(0,H*0.3,W,H*0.14);SH_TXT(g,'FamilyMark',W*0.5,H*0.16,22,'#fff','900','sans-serif');SH_TXT(g,'全佳便利商店',W*0.5,H*0.72,42,'#0a74c9');},{kind:'grocery'});
  idle(FE-1.6,z1+8,-Math.PI/2,{});}
 // 西側：陸汀當代（五華街 196~200 號，24 層）
 {const z1=-540,z2=-510;RSV(FW-30,FW,z1,z2);tower(FW-30,FW,z1,z2,24,2,false,[[FW-11,FW,z1+11,z2-11]]);
  SHOPW(-1,z1+11.2,z2-11.2,'wh_lj','陸汀當代 大廳','五華街 196 號','管理員：「訪客請登記，住戶刷卡上樓喔」','#3a3a3c',{wall:'#f2efe8',floor:'#b8ae9c',counter:'#3a3a3c',counterTop:'#c9b48a'},
   [['登','訪客登記',0,'管理員：「請問找幾樓？」','svc'],['包','領包裹',0,'你的網購到了','svc']],SG('#2a2a2c','#e8d8a8','陸汀當代','LU-TING CONTEMPORARY'));}
 // 西側：世屆健身俱樂部（五華街 282 號 4 樓，一樓大廳）
 {const z1=-744,z2=-720;RSV(FW-30,FW,z1,z2);tower(FW-30,FW,z1,z2,8,0,false,[[FW-11,FW,z1+5,z2-5]]);
  SHOPW(-1,z1+5.2,z2-5.2,'wh_gym','世屆健身俱樂部','五華店・4F','櫃台：「要不要參觀？今天加入送三堂教練課！」','#d8202a',{wall:'#1d1d1f',floor:'#3a3a3c',counter:'#d8202a',counterTop:'#1d1d1f'},
   [['參','參觀場館',0,'跑步機、重訓區都在 4 樓','svc'],['單','單次入場',350,'流汗之後跑步更有力','run'],['水','運動飲料',30,'收進背包','item']],
   (g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);g.fillStyle='#d8202a';g.beginPath();g.arc(50,H/2,32,0,7);g.fill();SH_TXT(g,'W',50,H/2+2,40,'#fff','900','sans-serif');SH_TXT(g,'WORLD GYN',W*0.6,H*0.38,36,'#fff','900','sans-serif');SH_TXT(g,'世屆健身俱樂部',W*0.6,H*0.76,22,'#d8202a');});
  vplane(FW+0.08,13,(z1+z2)/2,12,2.4,TXE(512,100,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);g.fillStyle='#d8202a';g.fillRect(0,0,110,H);SH_TXT(g,'W',55,H/2,64,'#fff','900','sans-serif');SH_TXT(g,'WORLD GYN 世屆健身',W*0.6,H/2,44,'#fff');},0.6),Math.PI/2);
  for(let i=0;i<3;i++)idle(FW+1.6,z1+3+i*8,Math.PI/2,{style:i?'':'pony'});}
 /* ===== V85：照使用者 12/2 街景影片（惠文 207 往北）===== */
 const SHE=(z1,z2,fl,key,name,sub,hello,c1,fg,items,cf={})=>{RSV(FE,FE+14,z1,z2);tower(FE,FE+14,z1,z2,fl,1,false,[[FE,FE+11,z1+0.6,z2-0.6]]);
  SHOPW(1,z1+0.8,z2-0.8,key,name,sub,hello,c1,Object.assign({kind:'grocery',goodsCols:[c1,'#ffffff','#f2b01e','#3a3a3c']},cf),items,SG(c1,fg,name,sub));idle(FE-1.6,(z1+z2)/2+2,-Math.PI/2,{});};
 // 東側：227~237 號（241 巷以南）
 SHE(-378,-366,5,'wh_kd','大聖輪胎行','五華街 227 號','老闆：「輪胎要換了喔，胎紋都磨平了」','#d8202a','#fff',[['胎','換輪胎',1200,'車子抓地更穩','svc'],['氣','打氣',0,'免費打氣','svc'],['定','四輪定位',800,'方向盤不會偏了','svc']],{kind:'none'});
 SHE(-393,-380,4,'wh_hz','阿榮麵線','五華街 237 號','老闆娘：「麵線要大碗小碗？加辣嗎？」','#f2c230','#c8202a',[['麵','大腸麵線',60,'回復體力','food'],['花','花枝燒',50,'回復體力','food'],['臭','臭豆腐',50,'回復體力','food']]);
 WH2.shops.push({n:'大聖輪胎行',no:227,x:FE,z:-372,side:1},{n:'阿榮麵線',no:237,x:FE,z:-386.5,side:1});
 // 東側：245 號（241 巷～253 巷）
 SHE(-430,-412,5,'wh_hj','黃金世嘉牛排','五華街 245 號','店員：「幾位？牛排要幾分熟？」','#eef4e4','#c8202a',[['牛','菲力牛排',290,'回復全部體力','food'],['雞','雞排',220,'回復體力','food'],['湯','玉米濃湯',0,'自助吧免費','food']]);
 // 東側：三信路以北 碧華國中（沿五華街是籃球場、操場，圍牆＋綠網＋行道樹）
 {const x1=FE+0.6,x2=FE+56,z1=-700,z2=-494;RSV(FE,x2+1,z1,z2);
  boxR(x1,x2,z1,z2,0,0.05,M('#b8b2a4'),{cast:false});mapRects.push([x1,z1,x2,z2,'#b9c9a0']);
  const CT=M('#3f7fbf'),LN=M('#f4f4f0');
  for(let k=0;k<5;k++){const za=z2-6-k*32,zb=za-28;boxR(x1+6,x1+22,zb,za,0.05,0.03,CT,{cast:false});boxR(x1+6.2,x1+21.8,(za+zb)/2-0.06,(za+zb)/2+0.06,0.085,0.01,LN,{cast:false});
   for(const zz of[za-1,zb+1]){cyl(x1+14,0,zz,0.08,0.08,3.05,M('#8a8e92'),6);addBox(x1+14,2.9,zz,1.8,1.05,0.06,LN);}}
  boxR(x1+28,x2-3,z1+10,z2-10,0.05,0.03,M('#b8523a'),{cast:false});boxR(x1+34,x2-9,z1+18,z2-18,0.08,0.03,GRASS,{cast:false});
  for(let z=z1;z<z2;z+=4){addBox(x1,0,z+2,0.3,0.9,4,M('#d8d4c8'));addBox(x1,0.9,z+2,0.05,2.2,4,new THREE.MeshLambertMaterial({color:'#2f8f5b',transparent:true,opacity:0.45}),{cast:false});}
  for(let z=z1+4;z<z2-2;z+=9)tree(x1-1.6,z,1.1,'street');
  vplane(x1-0.2,1.5,-497,6,0.9,TXE(384,64,(g,W,H)=>{g.fillStyle='#f4f0e4';g.fillRect(0,0,W,H);SH_TXT(g,'碧華國中 運動場',W/2,H/2,28,'#7a2a1a','900','serif');},0.3),-Math.PI/2);}
 // 西側（碧華國小這邊，偶數號）：照第二部影片
 const SHW=(z1,z2,fl,key,name,sub,hello,c1,fg,items,cf={})=>{RSV(FW-14,FW,z1,z2);tower(FW-14,FW,z1,z2,fl,1,false,[[FW-11,FW,z1+0.6,z2-0.6]]);
  SHOPW(-1,z1+0.8,z2-0.8,key,name,sub,hello,c1,Object.assign({kind:'grocery',goodsCols:[c1,'#ffffff','#f2b01e','#3a3a3c']},cf),items,SG(c1,fg,name,sub));idle(FW+1.6,(z1+z2)/2+2,Math.PI/2,{});};
 SHW(-352,-340,6,'wh_ya','好昧千燒鴨鵝','燒鴨・燒鵝・油雞','老闆：「燒鴨切半隻？要不要加鵝肉？」','#c8202a','#fff',[['鴨','燒鴨便當',100,'回復體力','food'],['鵝','燒鵝飯',120,'回復體力','food'],['雞','油雞腿',90,'回復體力','food']]);
 SHW(-366,-354,6,'wh_ks','康索食','素食自助餐','老闆娘：「素食秤重，一兩 25 元喔」','#f07a1a','#fff',[['素','素食便當',90,'回復體力','food'],['湯','味噌湯',20,'回復體力','food']]);
 SHW(-378,-369,5,'wh_hw','鑫漆五金行','掃把・鋁梯・油漆','老闆：「要什麼自己看，梯子在裡面」','#2f8f5b','#fff',[['梯','鋁梯',1200,'收進背包','item'],['掃','掃把',150,'收進背包','item'],['漆','油漆',380,'收進背包','item']],{kind:'none'});
 SHW(-438,-425,5,'wh_ky','光楊機車','KYMCU 五華店','師傅：「機油要換了，順便看一下煞車皮」','#1f4fa8','#fff',[['油','換機油',350,'機車跑得更順','svc'],['煞','換煞車皮',600,'','svc'],['胎','換輪胎',1400,'','svc']],{kind:'none'});
 SHW(-470,-456,5,'wh_bs','普利斯通輪胎','BRIDGESTON 五華店','師傅：「這組輪胎很耐跑喔」','#ffffff','#d8202a',[['胎','換輪胎',2400,'','svc'],['氣','打氣',0,'免費打氣','svc']],{kind:'none'});
 SHW(-506,-492,2,'wh_re','住尚不動產','五華加盟店','房仲：「要買房還是租房？最近碧華國中旁有新案喔」','#f2c230','#c8202a',[['看','看房',0,'帶你去看新大樓','svc'],['估','房屋估價',0,'','svc']],{kind:'none'});
 // 218 號：新大樓施工中（藍色防塵網）
 {const z1=-570,z2=-550;RSV(FW-24,FW,z1,z2);tower(FW-24,FW,z1,z2,14,2,false,[]);boxR(FW-24.4,FW+0.4,z1-0.4,z2+0.4,0,46,new THREE.MeshLambertMaterial({color:'#2a5ab8',transparent:true,opacity:0.55}),{cast:false});
  for(let z=z1;z<z2;z+=3)addBox(FW+1.2,0,z+1.5,0.08,2.4,2.96,M('#e8e8e4'),{cast:false});}
 // 226 號：大樓一樓診所
 SHW(-600,-584,16,'wh_cl','家醫科診所','五華街 226 號','護理師：「掛號請給我健保卡」','#b8202a','#fff',[['看','看診',150,'回復全部體力','food'],['藥','領藥',0,'','svc']],{kind:'none'});
 // 西側：五華街 282 號 家樂褔（紅白外牆、藍色招牌；4 樓是世屆健身）
 {const z1=-718,z2=-688;RSV(FW-34,FW,z1,z2);tower(FW-34,FW,z1,z2,8,0,false,[[FW-14,FW,z1+2,z2-2]]);
  SHOPW(-1,z1+2.2,z2-2.2,'wh_cf','家樂褔','蘆洲店 24h','店員：「歡迎光臨家樂褔！今天衛生紙買一送一」','#1f4fa8',{kind:'grocery',wall:'#f7f7f5',floor:'#e6e2da',goodsCols:['#1f4fa8','#d8202a','#ffffff','#f2b01e','#16a34a']},
   [['米','白米 3kg',199,'收進背包','item'],['衛','衛生紙',259,'收進背包','item'],['水','礦泉水 6 入',99,'跑步加速 90 秒','run'],['熟','熟食便當',89,'回復體力','food']],SG('#ffffff','#1f4fa8','家樂褔','Carrefour 蘆洲店'));
  for(const z of[z1+1,z2-1,(z1+z2)/2])addBox(FW+0.4,0,z,0.9,4.2,0.9,M('#d8202a'));
  boxR(FW+0.02,FW+0.12,z1,z2,8,22,M('#f4f4f0'),{cast:false});for(const y of[12,20])boxR(FW+0.13,FW+0.2,z1,z2,y,0.8,M('#d8202a'),{cast:false});vplane(FW+0.25,17,(z1+z2)/2,10,7,TXE(256,180,(g,W,H)=>{const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,'#f6c2c8');gr.addColorStop(1,'#d8202a');g.fillStyle=gr;g.fillRect(0,0,W,H);SH_TXT(g,'週年慶',W/2,H*0.4,46,'#fff');SH_TXT(g,'全館 5 折起',W/2,H*0.72,28,'#fff');},0.3),Math.PI/2);
  boxR(FW,FW+0.3,z1,z2,4.2,1.2,M('#d8202a'),{cast:false});
  vplane(FW+0.45,4.8,(z1+z2)/2,11,1.4,TXE(512,72,(g,W,H)=>{g.fillStyle='#1f4fa8';g.fillRect(0,0,W,H);SH_TXT(g,'家樂褔',W*0.42,H/2,48,'#fff','900','sans-serif');g.fillStyle='#d8202a';g.fillRect(W*0.72,H*0.2,40,H*0.6);g.fillStyle='#fff';g.fillRect(W*0.72+40,H*0.2,40,H*0.6);},0.3),Math.PI/2);
  for(let i=0;i<4;i++)idle(FW+1.8,z1+4+i*6,Math.PI/2,{style:pick(['short','long','pony','bun'])});}
 for(let i=0;i<8;i++)addPed([FE+1.6,-400,FE+1.6,ZMIN+20]);for(let i=0;i<8;i++)addPed([FW-1.6,-400,FW-1.6,ZMIN+20]);
 // 三和路沿街：先放真實店家（每間在 s 位置，寬 w），其餘照路網自動長
 const SHOPN=[];
 window.__SH_FAIL=[];for(const[side,s0,w0,name,sub,kind,c1,fg,hello,items]of SHOPS){let s=s0,w=w0,dep=16,p=null;outer:for(const dw of[0,-2,-3])for(const ds of[0,3,-3,6,-6,9,-9,12,-12,16,-16,20,-20,25,-25])for(const dd of[16,13,10]){const ww=Math.max(6,w0+dw);const q=sideP(s0+ds,side,SB+dd/2);if(freeRect(q.x,q.z,ww,dd,q.ry)){p=q;s=s0+ds;w=ww;dep=dd;break outer;}}if(!p){window.__SH_FAIL.push(name);continue;}
  reserveRect(p.x,p.z,w,dep,p.ry,2);const signM=TXE(256,56,(g,W,H)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.font=`900 ${Math.min(34,(W*0.9)/Math.max(3,name.length))}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText(name,W/2,H*0.42);g.font=`700 12px ${FONT}`;g.fillText(sub,W/2,H*0.84);},0.7);
  BLD(p.x,p.z,p.ry,w,dep,kind==='hotel'?16:pick([6,7,8,10,12]),{arcade:1,kind:'shop',sign:signM});
  const door=sideP(s,side,SB+3.6);const back={x:door.x-door.nx*1.2,z:door.z-door.nz*1.2,rot:Math.atan2(-door.nx,-door.nz)};
  const glass=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.6),new THREE.MeshLambertMaterial({color:'#9fc0d0',transparent:true,opacity:0.6}));glass.position.set(door.x+door.nx*0.02,1.3,door.z+door.nz*0.02);glass.rotation.y=door.ry;S.add(glass);
  {let o3=SB+dep+0.6;for(let k=0;k<4;k++){const d3=pick([10,12,14]);const q=sideP(s,side,o3+d3/2);if(!freeRect(q.x,q.z,w,d3,q.ry))break;reserveRect(q.x,q.z,w,d3,q.ry,2);BLD(q.x,q.z,q.ry,w,d3,pick([4,5,6,7]),{kind:'gate',plain:1});o3+=d3+0.6;}}
  const enter=ROOM('sh3_'+SHOPN.length,name,sub,hello,c1,kind,items,back);addInteract(door.x-door.nx*0.6,door.z-door.nz*0.6,2.0,'進去 '+name,enter);SHOPN.push(name);
  if(rnd()<0.6)idle(door.x-door.nx*1.6+door.ux*1.5,door.z-door.nz*1.6+door.uz*1.5,Math.atan2(door.nx,door.nz),{style:pick(['short','long','pony','bun'])});}

 // ===== V81：溪尾街、仁愛街照 Google 地圖的店家位置（每間都能進去）=====
 {const NSH=[["仁愛街",-1318.2,-390.1,"Atina時尚造形沙龍","仁愛街 751 號","hair",0,0],["仁愛街",-1320.9,-386.3,"徐匯藥房","仁愛街 755 號","pharm",0,0],["仁愛街",-1315.9,-386.2,"GR Clinik","家醫科診所","clinic",0,0],["仁愛街",-1258.4,-380.6,"立雄藥房","仁愛街 733 號","pharm",0,0],["仁愛街",-1276.8,-355.2,"家福藥房","處方箋領藥","pharm","#1f6a3a","#fff"],["仁愛街",-1295.7,-353.4,"卡莫早午食","Camel Brunch 仁愛店","bfast","#1f3a7a","#fff"],["仁愛街",-1135.1,-344.8,"尚品香精緻早點","仁愛店","bfast",0,0],["仁愛街",-1227.0,-342.2,"嘉義雞肉販","雞肉飯・滷肉飯","rice",0,0],["仁愛街",-1143.1,-338.6,"本由機車行","HONDO","moto","#d8202a","#fff"],["仁愛街",-1237.1,-334.4,"好昧古早麵","切仔麵・飯 30","noodle","#d8202a","#fff"],["仁愛街",-1118.4,-334.1,"7-TEN 七拾便利","天勝門市","conv","#ffffff","#008061"],["仁愛街",-1037.7,-311.1,"豐車号","Purple Lab 現萃茶飲","tea","#5a2a8a","#fff"],["仁愛街",-1037.1,-280.6,"宜得車業","SYN 三楊機車","moto","#d8202a","#fff"],["仁愛街",-1027.4,-277.8,"蔡媽媽小吃館","仁愛街 586 號","food",0,0],["仁愛街",-939.0,-265.5,"浣熊慢慢飲","手搖飲","tea",0,0],["仁愛街",-913.5,-260.6,"世晟車行","SYN 三楊機車","moto","#1f4f8a","#fff"],["仁愛街",-770.4,-227.2,"滿詠座髮形美容","仁愛街 522 號","hair",0,0],["仁愛街",-808.7,-224.9,"可師切仔麵","仁愛街 530 號","noodle",0,0],["仁愛街",-747.4,-220.1,"赫爾溪尾藥房","健保・處方箋","pharm","#f4f6f4","#2a4a7a"],["仁愛街",-531.6,-61.7,"裕鋒水電","水電材料","hw",0,0],["仁愛街",-562.3,-60.9,"出乎義料","義大利麵・仁愛店","pasta",0,0],["仁愛街",-600.5,-32.9,"味奕美早餐","碧華店","bfast",0,0],["仁愛街",-568.8,120.0,"晃業機車店","YAMAHO 山棄機車","moto","#c8202a","#fff"],["仁愛街",-578.2,175.4,"溪尾街市埸","傳統市場","market","#2a5a3a","#f4e0b0"],["仁愛街",-558.5,257.6,"哪次不喝","手搖飲","tea",0,0],["仁愛街",-580.9,293.0,"鮮將君食堂","台式家常菜","food",0,0],["仁愛街",-614.4,342.3,"全連福利中心","仁愛店","super","#1f5fa8","#fff"],["仁愛街",-618.9,386.5,"7-TEN 七拾便利","高仁門市","conv","#ffffff","#008061"],["溪尾街",-532.1,-390.2,"合品精緻早午餐館","溪尾街 310 號","bfast",0,0],["溪尾街",-495.6,-378.9,"7-TEN 七拾便利","重富門市","conv","#ffffff","#008061"],["溪尾街",-501.9,-375.0,"勇展車業店","溪尾街 319 號","moto",0,0],["溪尾街",-490.9,-374.8,"不務正宵","謀魚蝦也蠔・海鮮","food",0,0],["溪尾街",-560.4,-368.5,"翔紀港式燒臘","燒鴨・叉燒","rice","#c8202a","#f4e0b0"],["溪尾街",-609.0,-303.6,"溪尾餛鈍297號","餛飩・乾麵","noodle",0,0],["溪尾街",-653.6,-294.4,"達立早餐","Daily Breakfast","bfast",0,0],["溪尾街",-680.0,-225.5,"鴻寶車行","溪尾店","moto",0,0],["溪尾街",-682.4,-222.8,"Q Burgar","早午餐・仁愛店","bfast","#ffffff","#e8382a"],["溪尾街",-722.2,-196.5,"北投紅荼","溪尾店","tea","#7a1a1a","#f4e0b0"],["溪尾街",-729.7,-170.8,"美芝美早餐","溪尾街 238 號","bfast",0,0],["溪尾街",-712.8,-166.3,"溪尾牛肉麪","牛肉麵・小菜","noodle",0,0],["溪尾街",-729.9,-164.7,"茶詠夏","溪尾店","tea",0,0],["溪尾街",-748.8,-117.4,"序• Hair studia","溪尾街 222 號","hair",0,0],["溪尾街",-717.8,-113.9,"虹瑪特生活雜貨","百貨・家用品","shop",0,0],["溪尾街",-722.3,-93.2,"清心福泉","手搖飲","tea","#f39800","#fff"],["溪尾街",-724.1,-92.1,"鼎佳鴨香飯","溪尾店","rice",0,0],["溪尾街",-748.0,-61.5,"Chih Kao 餐館","台菜","food",0,0],["溪尾街",-731.9,-29.9,"泰陽五金店","五金・工具","hw",0,0],["溪尾街",-746.1,-19.6,"COMEBAY","溪尾店","tea","#d8202a","#fff"],["溪尾街",-764.3,-14.5,"Hi-Lite 萊爾福","溪尾店","conv","#ffffff","#d8202a"],["溪尾街",-765.2,-8.7,"憶味餃子店","水餃・酸辣湯","food",0,0],["溪尾街",-740.1,7.8,"福昌大藥房","溪尾街 205 號","pharm",0,0],["溪尾街",-764.3,23.2,"萊康健保藥房","處方調劑","pharm",0,0],["溪尾街",-750.1,44.4,"7-TEN 七拾便利","慈佑門市","conv","#ffffff","#008061"],["溪尾街",-779.4,58.7,"上越華爾滋","JOETSU Hair Salon","hair",0,0],["溪尾街",-781.6,66.1,"溪尾自助餐","午餐・晚餐","rice",0,0],["溪尾街",-758.5,80.6,"慈愛藥房","溪尾街 173 號","pharm",0,0],["溪尾街",-759.2,94.8,"建福診所","家醫・流感疫苗","clinic",0,0],["溪尾街",-796.6,95.7,"FamilyMark 全佳","溪尾店","conv","#0a74c9","#fff"],["溪尾街",-799.6,149.6,"7-TEN 七拾便利","三和尾門市","conv","#ffffff","#008061"],["溪尾街",-837.0,204.7,"美爾美早餐","溪尾街 1 號","bfast","#f2c230","#7a1a1a"],["溪尾街",-837.9,240.6,"皇室吉麗堡","溪尾店","bfast",0,0],["溪尾街",-837.7,240.6,"松峰機車行","KYMKO 光揚","moto","#1a8a4a","#fff"],["溪尾街",-841.9,252.7,"藍藝髮形美容","溪尾街 101 號","hair","#1f4f8a","#fff"],["溪尾街",-871.2,332.4,"魚村熱炒館","熱炒・啤酒","food",0,0],["溪尾街",-874.1,359.6,"FamilyMark 全佳","福溪店","conv","#0a74c9","#fff"],["溪尾街",-887.6,379.6,"幸福亨飽早午食","溪尾街 54 號","bfast",0,0],["溪尾街",-880.6,407.9,"自助餐館","溪尾街 46-1 號","rice",0,0],["溪尾街",-763.0,159.5,"家樂褔","Carrefour market 溪尾店 24h","super","#f06a2a","#fff"],["五華街",-338.5,361.6,"好客朵早餐","五華街 28 號","bfast",0,0],["五華街",-335.1,339.9,"街角巷親子小鋪","丼飯・定食・拉麵","food",0,0],["五華街",-336.4,346.7,"好意食","義大利麵","pasta",0,0],["五華街",-304.5,324.0,"正大藥房","五華街 41 號","pharm",0,0],["仁義街",11.1,455.3,"YT hause 早午餐","仁義店","bfast",0,0],["仁義街",-176.8,1098.1,"Hi-Lite 萊爾福","仁義店","conv","#ffffff","#d8202a"],["仁義街",-17.0,487.2,"FamilyMark 全佳","新仁義店","conv","#0a74c9","#fff"],["仁義街",-147.5,1126.1,"賀昌機車店","仁義街 17 號","moto",0,0],["仁義街",-13.8,661.1,"全連福利中心","仁義店","super","#1f5fa8","#fff"],["仁義街",-84.1,679.8,"7-TEN 七拾便利","元富門市","conv","#ffffff","#008061"],["仁義街",17.8,509.5,"新妤診所","家醫科","clinic",0,0],["五華街",-337.5,356.1,"老槽快炒","五華街 30 號","food",0,0],["五華街",-296.5,373.0,"品香涼麵","雞白湯粥・乾拌麵","noodle",0,0],["仁義街",20.6,458.9,"聊國咖啡舘","仁義店","cafe",0,0],["溪尾街",-354.3,-392.8,"好昧北平烤鴨","烤鴨・三吃","food","#c8202a","#f8e040"],["溪尾街",-361.2,-391.8,"十分有形","快速染髮 100 元起","hair","#1f3a8a","#fff"],["溪尾街",-368.2,-390.9,"青虹文理美語","補習班","shop","#ffffff","#c8202a"],["溪尾街",-390.0,-387.8,"阿誌電器維修","冷氣・家電","hw","#1f3a8a","#fff"],["溪尾街",-399.9,-386.4,"優絜洗衣","乾洗・水洗","shop","#1f4f8a","#f2c230"],["溪尾街",-407.8,-385.3,"鋐順鎖印舖","開鎖・刻印 24H","hw","#f2c230","#1a1a1a"],["溪尾街",-415.7,-384.2,"麗 髮型","美髮沙龍","hair","#ffffff","#555555"],["溪尾街",-429.6,-382.3,"時尚快翦","快剪 100 元","hair","#ffffff","#2f8f5b"],["溪尾街",-431.6,-382.0,"嘉綵","Grace Hair","hair","#2a2a2e","#fff"],["溪尾街",-439.5,-380.9,"佳逸車行","SYN 三楊機車","moto","#ffffff","#d8202a"],["溪尾街",-447.4,-379.8,"立琦髮廊","洗剪燙染","hair","#6a3a8a","#fff"],["溪尾街",-488.4,-373.2,"邦任幼兒園","雙語幼兒園","shop","#6a2a8a","#fff"],["溪尾街",-501.8,-369.2,"臻程牙醫診所","溪尾街","clinic","#ffffff","#1f4f8a"],["溪尾街",-515.2,-365.2,"延坪文理補習班","技藝短期補習班","shop","#6a2a8a","#fff"],["溪尾街",-548.8,-333.4,"安信輔導","安親・課輔","shop","#d8202a","#fff"],["溪尾街",-560.1,-329.3,"祭養坊","養生小舖","food","#4a2a6a","#fff"]];
  const TPL=window.__V81TPL;
  Object.assign(KCF,{clinic:{kind:'none',wall:'#f4f8f8',floor:'#dde6e6'},hair:{kind:'none',wall:'#f4efe8',floor:'#3a3a3c'},moto:{kind:'none',wall:'#dcdad4',floor:'#8a8a86'}});
  const PAL={bfast:[['#f2c230','#7a1a1a'],['#e8382a','#fff'],['#f4f0e4','#c8302a']],noodle:[['#f4e0b0','#7a1a1a'],['#7a1a1a','#f4e0b0']],rice:[['#c8202a','#f4e0b0'],['#f4e0b0','#c8202a']],food:[['#2a4a3a','#f4f0e4'],['#7a2a1a','#f4e0b0'],['#1f3a5a','#fff']],pasta:[['#2a5a3a','#fff']],tea:[['#2a6a3a','#fff'],['#4a2a1a','#f4e0b0']],pharm:[['#1a8a4a','#fff'],['#1a8a8a','#fff']],clinic:[['#ffffff','#1a6a9a']],hair:[['#1d1d1f','#f4e0b0'],['#f4f0e8','#3a3a3c']],moto:[['#d8202a','#fff']],hw:[['#f2c230','#1d1d1f']],shop:[['#d8207a','#fff']],super:[['#1f5fa8','#fff']],market:[['#2a5a3a','#f4e0b0']],conv:[['#fff','#008061']]};
  const NS={};for(const r of RD)if(r.n==='溪尾街'||r.n==='仁愛街'||((r.n==='五華街'||r.n==='仁義街')&&r.pts.some(q=>q[1]>ZQ)))for(const s of segs(r))(NS[r.n]=NS[r.n]||[]).push({s,r});
  const near=(n,x,z)=>{let b=null;for(const q of NS[n]||[]){const s=q.s;const t=Math.max(0,Math.min(s.L,(x-s.a[0])*s.ux+(z-s.a[1])*s.uz));const d=Math.hypot(x-s.a[0]-s.ux*t,z-s.a[1]-s.uz*t);if(!b||d<b.d)b={d,t,q,side:(s.ux*(z-s.a[1])-s.uz*(x-s.a[0]))>0?1:-1};}return b;};
  const at=(s,t,side,off)=>{const nx=-s.uz*side,nz=s.ux*side;return{x:s.a[0]+s.ux*t+nx*off,z:s.a[1]+s.uz*t+nz*off,nx,nz,ry:Math.atan2(-nx,-nz),ux:s.ux,uz:s.uz};};
  window.__V81_FAIL=[];let nOK=0;
  for(const[rd,x,z,name,sub,k,c0,f0]of NSH){const b=near(rd,x,z);if(!b){window.__V81_FAIL.push(name);continue;}const s=b.q.s,r=b.q.r;let side=b.side;const SBK=r.hw+r.sw+0.3;
   const w0=k==='super'?14:k==='market'?12:k==='conv'?9:7;let p=null,tt=0,w=w0,dep=14;
   outer:for(const sd of[b.side,-b.side])for(const dw of[0,-1,-2,-3])for(const ds of[0,3,-3,6,-6,9,-9,12,-12,16,-16,20,-20,25,-25,30,-30,35,-35,40,-40])for(const dd of[14,11,9,7,6]){const ww=Math.max(4.5,w0+dw);const t=b.t+ds;if(t<ww/2||t>s.L-ww/2)continue;const q=at(s,t,sd,SBK+dd/2);if(freeRect(q.x,q.z,ww,dd,q.ry)){p=q;side=sd;tt=t;w=ww;dep=dd;break outer;}}
   if(!p){window.__V81_FAIL.push(name);continue;}
   const[c1,fg]=c0?[c0,f0]:pick(PAL[k]||PAL.food);const T=TPL[k]||TPL.food;
   reserveRect(p.x,p.z,w,dep,p.ry,2);
   const signM=TXE(256,56,(g,W,H)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.font=`900 ${Math.min(34,(W*0.9)/Math.max(3,name.length))}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText(name,W/2,H*0.42);g.font=`700 12px ${FONT}`;g.fillText(sub,W/2,H*0.84);if(name.startsWith('7-TEN')){[['#f39800',0],['#00a040',3],['#e60012',6]].forEach(([c,o])=>{g.fillStyle=c;g.fillRect(0,H-9+o,W,3);});}},0.7);
   const flr=k==='super'?5:rd==='仁愛街'?pick([4,5,5,6]):pick([3,4,4,4,5]);const pbr=PBR_PILOT.has(name);BLD(p.x,p.z,p.ry,w,dep,pbr?Math.max(4,flr):flr,{arcade:1,kind:'shop',sign:signM,pbr});
   {/* 街景：直立招牌貼牆、冷氣機、鐵窗（PBR 試做的三棟自己有冷氣和鐵窗）*/const hs=Math.min(4.6,(flr-1)*3.2-0.6);if(hs>1.5){const vM=TXE(64,256,(g,W,H)=>{g.fillStyle=c1;g.fillRect(0,0,W,H);g.strokeStyle=fg;g.lineWidth=4;g.strokeRect(3,3,W-6,H-6);const ch=[...name.replace(/[ •\-]/g,'')].slice(0,6);const fs=Math.min(46,(H-16)/ch.length);g.font=`900 ${fs}px ${FONT}`;g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';ch.forEach((c,i)=>g.fillText(c,W/2,8+fs*(i+0.5)));},0.7);
    const vs=at(s,tt+(w/2-0.5)*(rnd()<0.5?1:-1),side,SBK-0.45);const vm=new THREE.Mesh(new THREE.BoxGeometry(0.16,hs,0.9),vM);vm.position.set(vs.x,3.5+hs/2,vs.z);vm.rotation.y=p.ry;S.add(vm);}
    const nA=pbr?0:1+(rnd()*2|0);for(let i=0;i<nA;i++){const f=1+(rnd()*(flr-1)|0);const q=at(s,tt+(rnd()-0.5)*(w-2),side,SBK-0.2);const ac=new THREE.Mesh(window.__ACG||(window.__ACG=new THREE.BoxGeometry(0.85,0.6,0.35)),window.__ACM||(window.__ACM=new THREE.MeshLambertMaterial({color:'#e4e2dc'})));ac.position.set(q.x,3.4+(f-1)*3.2+0.6,q.z);ac.rotation.y=p.ry;S.add(ac);}
    if(!pbr&&rnd()<0.6){const f=2+(rnd()*(flr-1)|0);if(f<=flr){const q=at(s,tt,side,SBK-0.25);const cg=new THREE.Mesh(window.__CGG||(window.__CGG=new THREE.BoxGeometry(2.6,1.6,0.5)),window.__CGM||(window.__CGM=new THREE.MeshLambertMaterial({color:'#5a5e60',wireframe:true})));cg.position.set(q.x,3.4+(f-2)*3.2+1.6,q.z);cg.rotation.y=p.ry;S.add(cg);}}}
   const door=at(s,tt,side,SBK+3.6);const back={x:door.x-door.nx*1.2,z:door.z-door.nz*1.2,rot:Math.atan2(-door.nx,-door.nz),rd};
   const glass=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.6),new THREE.MeshLambertMaterial({color:'#9fc0d0',transparent:true,opacity:0.6}));glass.position.set(door.x+door.nx*0.02,1.3,door.z+door.nz*0.02);glass.rotation.y=door.ry;S.add(glass);
   const enter=ROOM('v81_'+nOK,name,sub,T[1],c1,T[0],T[2],back);addInteract(door.x-door.nx*0.6,door.z-door.nz*0.6,2.0,'進去 '+name,enter);nOK++;
   if(rnd()<0.5)idle(door.x-door.nx*1.6+door.ux*1.5,door.z-door.nz*1.6+door.uz*1.5,Math.atan2(door.nx,door.nz),{style:pick(['short','long','pony','bun'])});}
  window.__V81_OK=nOK;
  /* ===== V87：溪尾街西口（接北65鄉道／分子尾街）：消防分隊、中油加油站（照使用者 12/2 影片 2025 年畫面）===== */
  {const PLC=(tx,tz,w,dd,front)=>{const b=near('溪尾街',tx,tz);if(!b)return null;const s=b.q.s,r=b.q.r;const SBK=r.hw+r.sw+0.3;
     for(const sd of[b.side,-b.side])for(const ds of[0,4,-4,8,-8,12,-12,16,-16,22,-22,28,-28,35,-35])for(const d of[dd,dd-2,dd-4]){const t=b.t+ds;if(t<w/2||t>s.L-w/2)continue;const q=at(s,t,sd,SBK+(d+front)/2);if(freeRect(q.x,q.z,w,d+front,q.ry)){reserveRect(q.x,q.z,w,d+front,q.ry,1);return{s,t,sd,SBK,d,q};}}return null;};
   const MB=(w,h,dp,col,x,y,z,ry,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dp),typeof col==='string'?new THREE.MeshLambertMaterial({color:col}):col);m.position.set(x,y,z);m.rotation.y=ry||0;(par||S).add(m);return m;};
   const truck=(x,z,ry)=>{const g=new THREE.Group();MB(2.4,2.5,5.2,'#d8202a',0,1.75,-0.6,0,g);MB(2.4,2.2,1.9,'#d8202a',0,1.6,2.6,0,g);MB(2.3,0.9,0.05,'#2a3a4a',0,2.2,3.56,0,g);MB(2.42,0.25,7.2,'#f4f4f0',0,1.25,0.3,0,g);MB(0.5,0.25,5.6,'#c8ccd0',0.5,3.1,-0.6,0,g);MB(0.5,0.25,5.6,'#c8ccd0',-0.5,3.1,-0.6,0,g);MB(1.2,0.18,0.3,'#3a7bd5',0,2.82,3.2,0,g);
     for(const[wx,wz]of[[1.15,2.3],[-1.15,2.3],[1.15,-1.6],[-1.15,-1.6],[1.15,-2.6],[-1.15,-2.6]]){const c=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.35,10),new THREE.MeshLambertMaterial({color:'#151515'}));c.rotation.z=Math.PI/2;c.position.set(wx,0.5,wz);g.add(c);}
     g.position.set(x,0,z);g.rotation.y=ry;S.add(g);};
   // 消防分隊：紅白四樓，一樓兩個車庫門打開，門口停兩台消防車
   const F=PLC(-640,-276,16,13,7);
   if(F){const{s,t,sd,SBK,d}=F;const B=at(s,t,sd,SBK+7+d/2);const signM=TXE(256,56,(g,W,H)=>{g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.fillStyle='#d8202a';g.fillRect(0,H-10,W,10);g.font=`900 30px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#d8202a';g.fillText('溪尾消防分隊',W/2,H*0.42);},0.7);
    BLD(B.x,B.z,B.ry,16,d,4,{kind:'office',sign:signM});{const q=at(s,t,sd,SBK+6.95);MB(16.2,0.6,0.12,'#d8202a',q.x,4.75,q.z,q.ry);}
    const fr=at(s,t,sd,SBK+7.05);for(const o of[-4,4]){const q=at(s,t+o,sd,SBK+7.06);const dm=new THREE.Mesh(new THREE.PlaneGeometry(5.2,4.2),new THREE.MeshLambertMaterial({color:'#1a1a1c'}));dm.position.set(q.x-q.nx*0.02,2.1,q.z-q.nz*0.02);dm.rotation.y=q.ry;S.add(dm);
      const tq=at(s,t+o,sd,SBK+3.6);truck(tq.x,tq.z,Math.atan2(-tq.nx,-tq.nz));}
    for(const o of[-7.6,0,7.6]){const q=at(s,t+o,sd,SBK+7.3);MB(0.8,4.6,0.8,'#d8202a',q.x,2.3,q.z,q.ry);}
    const door=at(s,t+7,sd,SBK+7);const back={x:door.x-door.nx*1.4,z:door.z-door.nz*1.4,rot:Math.atan2(-door.nx,-door.nz),rd:'溪尾街'};
    const enter=ROOM('v87_fire','溪尾消防分隊','消防局・救護','消防員：「這裡是溪尾分隊！要量血壓還是借廁所？」','#d8202a','none',[['水','開水',0,'回復體力','food'],['救','急救包',0,'回復全部體力','food'],['壓','量血壓',0,'血壓正常','svc']],back);
    addInteract(door.x-door.nx*0.8,door.z-door.nz*0.8,2.2,'進去 溪尾消防分隊',enter);
    idle(door.x-door.nx*2,door.z-door.nz*2,Math.atan2(door.nx,door.nz),{style:'short'});window.__V87F=[B.x,B.z,fr.nx,fr.nz];}
   // 中油加油站：白色雨棚（藍紅線）、兩排加油機、後面小便利店
   const G=PLC(-650,-322,22,6,12);
   if(G){const{s,t,sd,SBK,d}=G;const ry=at(s,t,sd,1).ry;const C=at(s,t,sd,SBK+6);
    MB(18,0.9,10,'#f6f6f4',C.x,5.6,C.z,ry);const band=at(s,t,sd,SBK+0.95);MB(18.05,0.32,0.1,'#1f4fa8',band.x,5.75,band.z,ry);MB(18.05,0.14,0.11,'#d8202a',band.x,5.4,band.z,ry);
    for(const[a,b]of[[-6,SBK+3],[6,SBK+3],[-6,SBK+9],[6,SBK+9]]){const q=at(s,t+a,sd,b);MB(0.5,5.2,0.5,'#e8e8e4',q.x,2.6,q.z,ry);}
    for(const a of[-4,4]){const q=at(s,t+a,sd,SBK+6);MB(1.2,0.25,5,'#c8ccd0',q.x,0.12,q.z,ry);for(const b of[-1.4,1.4]){const k=at(s,t+a,sd,SBK+6+b);MB(0.8,1.9,0.55,'#1f4fa8',k.x,1.2,k.z,ry);MB(0.82,0.5,0.57,'#f6f6f4',k.x,1.9,k.z,ry);}}
    const H=at(s,t,sd,SBK+12+d/2);MB(12,3.6,d,'#f2f2ee',H.x,1.8,H.z,ry);
    const shopSign=TXE(256,48,(g,W,H2)=>{g.fillStyle='#1f4fa8';g.fillRect(0,0,W,H2);g.fillStyle='#d8202a';g.fillRect(0,H2-8,W,8);g.font=`900 28px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText('台灣中由 溪尾站',W/2,H2*0.42);},0.6);
    const hs=at(s,t,sd,SBK+11.95);const sp=new THREE.Mesh(new THREE.PlaneGeometry(9,1.2),shopSign);sp.position.set(hs.x,3.1,hs.z);sp.rotation.y=ry;S.add(sp);
    const pole=at(s,t-10,sd,SBK+0.8);MB(0.35,7,0.35,'#c8ccd0',pole.x,3.5,pole.z,ry);const pm=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.2),TXE(128,112,(g,W,H2)=>{g.fillStyle='#ffffff';g.fillRect(0,0,W,H2);g.fillStyle='#1f4fa8';g.fillRect(0,0,W,34);g.fillStyle='#d8202a';g.beginPath();g.arc(W/2,72,26,0,7);g.fill();g.font=`900 22px ${FONT}`;g.textAlign='center';g.fillStyle='#fff';g.fillText('中由',W/2,25);g.fillText('95',W/2,80);},0.6));pm.position.set(pole.x-pole.nx*0.2,7.2,pole.z-pole.nz*0.2);pm.rotation.y=ry;S.add(pm);
    const door=at(s,t+3,sd,SBK+12);const back={x:door.x-door.nx*1.4,z:door.z-door.nz*1.4,rot:Math.atan2(-door.nx,-door.nz),rd:'溪尾街'};
    const gl=new THREE.Mesh(new THREE.PlaneGeometry(2.2,2.6),new THREE.MeshLambertMaterial({color:'#9fc0d0',transparent:true,opacity:0.6}));gl.position.set(door.x-door.nx*0.03,1.3,door.z-door.nz*0.03);gl.rotation.y=ry;S.add(gl);
    const enter=ROOM('v87_gas','台灣中由 溪尾站','加油・洗車・便利','店員：「加什麼油？95 加滿嗎？」','#1f4fa8','conv',[['油','95 無鉛加滿',0,'機車加滿油','svc'],['洗','洗車',150,'車子亮晶晶','svc'],['水','礦泉水',20,'跑步加速 90 秒','run'],['咖','咖啡',45,'回復體力','food']],back);
    addInteract(door.x-door.nx*0.8,door.z-door.nz*0.8,2.2,'進去 台灣中由 溪尾站',enter);
    idle(C.x,C.z,ry+Math.PI,{style:'pony'});window.__V87G=1;}
  }}
 // 捷運出口留空地
 for(const k of[1,2]){const e=EXP[k];reserveRect(e.x,e.z,9,6,e.ry,3);}
 // ===== V93：Blender＋Blosm 真實建築（js/19a-glb-data.js，地圖資料 © OpenStreetMap 貢獻者）=====
 // V93.1：放在一般沿街房子之前；三和路四段、溪尾街、仁愛街兩側留給原本的沿街房子（跟 V92 一樣），GLB 只蓋巷弄裡：真實位置優先，剩下的空地才補一般房子。手工區（inE）、路、公園學校保留地一律不蓋。
 {const GB=window.GLB_BLD||[];const S_ROWS=rnd.get();window.__RND_IN=S_ROWS;const st={ok:0,road:0,busy:0,hand:0};window.__GLB=st;
  const BRAND={'星巴克':'星巴客','藏壽司':'藏壽思'};const PUBS=/圖書館|消防|活動中心|幼兒園/;
  const scan=(cx,cz,ry,W,D)=>{const fx=Math.sin(ry),fz=Math.cos(ry),sx=Math.cos(ry),sz=-Math.sin(ry);let n=0,rd=0,bz=0;
   for(let a=-W/2+0.5;a<=W/2-0.5;a+=1)for(let b=-D/2+0.5;b<=D/2-0.5;b+=1){const x=cx+sx*a+fx*b,z=cz+sz*a+fz*b;const v=getO(x,z);n++;if(v===1)rd++;else if(v!==0||inE(x,z))bz++;}
   let front=0;for(let a=-W/2+1;a<=W/2-1;a+=1.5){const x=cx+sx*a+fx*(D/2+2.5),z=cz+sz*a+fz*(D/2+2.5);if(getO(x,z)===1)front++;}
   return{rd:rd/Math.max(1,n),bz:bz/Math.max(1,n),front};};
  /*V93.1：三和路四段、溪尾街、仁愛街沿街兩排維持原本的樣子（使用者要求），GLB 只蓋在巷弄裡面*/
  const KEEP=RD.filter(r=>/^(三和路四段|溪尾街|仁愛街)$/.test(r.n));
  const nearKeep=(x,z,pad)=>{for(const r of KEEP)for(let i=0;i+1<r.pts.length;i++){const a=r.pts[i],b=r.pts[i+1];const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1;let t=((x-a[0])*dx+(z-a[1])*dz)/L2;t=t<0?0:t>1?1:t;if(Math.hypot(a[0]+dx*t-x,a[1]+dz*t-z)<r.hw+r.sw+pad)return true;}return false;};
  st.keep=0;
  for(const[cx,cz,ang,w0,d0,h,nm0]of GB){if(/天橋/.test(nm0))continue;
   if(inE(cx,cz)){st.hand++;continue;}
   {const R2=Math.hypot(w0,d0)/2;if(nearKeep(cx,cz,R2+24)){st.keep++;continue;}}

   let best=null;for(const k of[0,1,2,3]){const ry=ang+k*Math.PI/2;const W=Math.max(4,(k%2?w0:d0)-0.8),D=Math.max(4,(k%2?d0:w0)-0.8);const r=scan(cx,cz,ry,W,D);if(!best||r.front>best.r.front)best={ry,W,D,r};}
   const{ry,W,D,r}=best;if(r.rd>0.12){st.road++;continue;}if(r.bz>0.1){st.busy++;continue;}
   reserveRect(cx,cz,W,D,ry,2);
   const fl=Math.max(2,Math.min(14,Math.round(h/3.2)));const nm=Object.keys(BRAND).reduce((t,k)=>t.replace(k,BRAND[k]),nm0||'');
   const o={};if(r.front>=2){o.kind=pick(['shop','eatery','shutter','shutter2','shop','gate']);o.arcade=W>=5&&D>=9&&fl>=3;}else{o.kind='gate';}
   if(nm&&PUBS.test(nm)){o.kind='gate';o.sign=signMat(nm,'#f4f0e4','#24406a',false);}else if(nm&&!/樓|教學|行政|警衛|宿舍|司令台|操場/.test(nm)){o.kind='shop';o.sign=signMat(nm,pick(SIGN_COLS)[0],'#fff',false);}
   if(/樓|教學|行政|警衛|宿舍/.test(nm0)){o.kind='gate';o.plain=1;}
   BLD(cx,cz,ry,W,D,fl,o);st.ok++;}
  rnd.set(S_ROWS);window.__GLB_SROWS=S_ROWS;}/*GLB 自己用掉的亂數還回去*/
 // ---- 全部的路：兩側沿街建築（第一排＋後面一排）----
 const ORDER={main:0,mid:1,res:2,lane:3};
 const RDs=[...RD].sort((a,b)=>ORDER[a.k]-ORDER[b.k]);
 for(const r of RDs){const kk=r.k;const SBK=r.hw+r.sw+0.3;
  for(const s of segs(r)){if(s.L<4)continue;const nx=-s.uz,nz=s.ux;
   for(const side of[-1,1]){let t=0;while(t<s.L-3){let w=kk==='main'?R(9,16):kk==='mid'?R(7,12):kk==='res'?R(5.5,10):R(4.5,8);w=Math.min(w,s.L-t);if(w<3.5)break;
     const n2x=nx*side,n2z=nz*side;const ry=Math.atan2(-n2x,-n2z);let placed=false;
     for(const dd of kk==='main'?[17,14,11,8]:kk==='mid'?[14,11,8,6]:[12,10,8,6]){const off=SBK+dd/2;const tm=t+w/2;const cx=s.a[0]+s.ux*tm+n2x*off,cz=s.a[1]+s.uz*tm+n2z*off;
      if(!freeRect(cx,cz,w,dd,ry))continue;reserveRect(cx,cz,w,dd,ry,2);
      const arcade=(kk==='main'||kk==='mid'&&rnd()<0.5)&&dd>=11;BLD(cx,cz,ry,w,dd,FLO[kk](),{kind:KIND[kk](),arcade});placed=true;
      // 後面一排
      const d2=pick([8,10,12]),off2=SBK+dd+0.6+d2/2;const bx=s.a[0]+s.ux*tm+n2x*off2,bz=s.a[1]+s.uz*tm+n2z*off2;
      if(freeRect(bx,bz,w,d2,ry)){reserveRect(bx,bz,w,d2,ry,2);BLD(bx,bz,ry,w,d2,pick([3,4,4,5,6]),{kind:'gate',plain:1});
       let off3=off2+d2/2+0.6;for(let k=0;k<3;k++){const d3=pick([9,11,13]);const o3=off3+d3/2;const qx=s.a[0]+s.ux*tm+n2x*o3,qz=s.a[1]+s.uz*tm+n2z*o3;if(!freeRect(qx,qz,w,d3,ry))break;reserveRect(qx,qz,w,d3,ry,2);BLD(qx,qz,ry,w,d3,pick([3,4,4,5]),{kind:'gate',plain:1});off3+=d3+0.6;}}
      break;}
     // 巷子：門口的機車、盆栽、雨遮
     if(placed&&(kk==='lane'||kk==='res')){const tm=t+w/2,o=r.hw-0.5;const px=s.a[0]+s.ux*tm+n2x*o,pz=s.a[1]+s.uz*tm+n2z*o;
      if(rnd()<0.45)for(let i=0;i<RI(1,3);i++)decorScooter(px+s.ux*(i*0.9-0.9),pz+s.uz*(i*0.9-0.9),Math.atan2(n2x,n2z));
      else if(rnd()<0.5){const q=r.hw+0.15;const qx=s.a[0]+s.ux*tm+n2x*q,qz=s.a[1]+s.uz*tm+n2z*q;for(let i=0;i<RI(2,4);i++){const a=i*0.6-0.9;cyl(qx+s.ux*a,0,qz+s.uz*a,0.22,0.16,0.4,MAT_POT,7);const pl=new THREE.Mesh(G_LEAF,pick(LEAF));pl.scale.setScalar(0.35);pl.position.set(qx+s.ux*a,0.7,qz+s.uz*a);S.add(pl);}}
      if(rnd()<0.35){const q=SBK-0.2;const ex=s.a[0]+s.ux*tm+n2x*(q+0.6),ez=s.a[1]+s.uz*tm+n2z*(q+0.6);addBox(ex,2.8,ez,Math.min(w-0.4,4),0.08,1.4,M(pick(['#3a6a9a','#4a8a5a','#c8c8c0','#b84a3a'])),{ry,rx:0.12,cast:false});}}
     t+=placed?w+(rnd()<0.08?1.5:0):2;}}}}
 // V80：街廓裡面的空地補房子（方向跟最近的路一樣）
 {const CS=8,CW=Math.ceil(GW/CS),CH=Math.ceil(GH/CS);const ANG=new Float32Array(CW*CH).fill(NaN);const Qx=[];
  for(const r of RD)for(const s of segs(r)){for(let t=0;t<=s.L;t+=4){const x=s.a[0]+s.ux*t,z=s.a[1]+s.uz*t;const i=Math.floor((x-GX0)/CS),j=Math.floor((z-GZ0)/CS);if(i<0||j<0||i>=CW||j>=CH)continue;const k=j*CW+i;if(isNaN(ANG[k])){ANG[k]=s.ry;Qx.push(k);}}}
  for(let h=0;h<Qx.length;h++){const k=Qx[h],i=k%CW,j=(k-i)/CW;for(const[di,dj]of[[1,0],[-1,0],[0,1],[0,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=CW||b>=CH)continue;const q=b*CW+a;if(isNaN(ANG[q])){ANG[q]=ANG[k];Qx.push(q);}}}
  let nf=0;for(let j=0;j<CH;j++)for(let i=0;i<CW;i++){const x=GX0+(i+0.5)*CS,z=GZ0+(j+0.5)*CS;if(getO(x,z)!==0||inE(x,z))continue;const a=ANG[j*CW+i];if(isNaN(a))continue;
   const ry=a+(rnd()<0.5?0:Math.PI/2);const w=R(6,9),d=R(8,11);if(!freeRect(x,z,w,d,ry))continue;reserveRect(x,z,w,d,ry,2);BLD(x,z,ry,w,d,pick([3,4,4,5]),{kind:'gate',plain:1});nf++;}
  window.__V80_FILL=nf;}
 window.__V78_NB=NB;
 // 電線桿＋電線（巷子）
 {const WIRE=new THREE.LineBasicMaterial({color:'#2a2a2a'});const pts=[];
  for(const r of RD){if(r.k!=='lane'&&r.k!=='res')continue;for(const s of segs(r)){let prev=null;for(let t=4;t<s.L-2;t+=22){const x=s.a[0]+s.ux*t-s.uz*(r.hw-0.3),z=s.a[1]+s.uz*t+s.ux*(r.hw-0.3);if(getO(x,z)!==1)continue;cyl(x,0,z,0.12,0.15,8.5,M('#9a968c'),7);if(prev)for(const h of[7.6,8.0,8.3])pts.push(prev[0],h,prev[1],x,h,z);prev=[x,z];}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));scene.add(new THREE.LineSegments(g,WIRE));}
 // 主要道路：行道樹、路燈、路名牌、人
 for(const r of RD){if(r.k!=='main'&&r.k!=='mid')continue;let acc=0,lampAcc=0,nameDone=0;
  for(const s of segs(r)){const nx=-s.uz,nz=s.ux;for(let t=5;t<s.L-5;t+=r.k==='main'?12:16){for(const side of[-1,1]){const o=(r.hw+r.sw-0.8)*side;const x=s.a[0]+s.ux*t+nx*o,z=s.a[1]+s.uz*t+nz*o;if(getO(x,z)!==1||CAR[oi(x,z)]||inE(x,z))continue;if(r.sw>=2)tree(x,z,0.9,'street');}}
   lampAcc+=s.L;if(lampAcc>45&&r.k==='main'){lampAcc=0;const t=s.L/2;const o=(r.hw+0.6);const x=s.a[0]+s.ux*t+nx*o,z=s.a[1]+s.uz*t+nz*o;if(!inE(x,z))lamp(x,z,Math.abs(nx)>Math.abs(nz)?(nx>0?-1:1):1,LAMP_LED,'#e8f0ff',1.8,Math.abs(nx)>Math.abs(nz)?'x':'z');}
   if(!nameDone&&s.L>30&&r.n){const o=r.hw+r.sw-0.4;const x=s.a[0]+s.ux*8+nx*o,z=s.a[1]+s.uz*8+nz*o;if(!inE(x,z)){streetPlate(x,z,r.n,'#1f4f8a',s.ry+Math.PI/2);nameDone=1;}}
   if(s.L>40&&r.sw>=2){const n=Math.min(5,Math.floor(s.L/40))*(r.k==='main'?2:1);for(let i=0;i<n;i++){const side=i%2?1:-1;const o=(r.hw+r.sw/2)*side;const a=[s.a[0]+nx*o,s.a[1]+nz*o],b=[s.b[0]+nx*o,s.b[1]+nz*o];if(inE(...a)||inE(...b))continue;addPed([a[0],a[1],b[0],b[1]]);}}}}
 // 巷子裡的人
 {let k=0;for(const r of RD){if(r.k!=='lane'&&r.k!=='res')continue;for(const s of segs(r)){if(s.L<30||rnd()<0.6)continue;if(inE(...s.a)||inE(...s.b))continue;addPed([s.a[0],s.a[1],s.b[0],s.b[1]]);if(++k>90)break;}}}
 // ---- 捷運出口 ----
 window.__MRT_EXITS=EXP;
 // 給 Taxi 用的位置
 TP[23]=[FE-2,-480,Math.PI];TP[24]=[FW+2,-686,Math.PI/2];
 {const g=sideP(70,-1,SB-1.5);TP[25]=[g.x,g.z,Math.atan2(-g.nx,-g.nz)];const h=sideP(262,1,SB-1.5);TP[26]=[h.x,h.z,Math.atan2(-h.nx,-h.nz)];}
 TP[21]=[EXP[2].x-EXP[2].nx*2.5,EXP[2].z-EXP[2].nz*2.5,Math.atan2(EXP[2].nx,EXP[2].nz)];
 {const r=RD.find(q=>q.n==='仁愛街'&&q.pts.some(p=>p[1]>240));const p=r?r.pts.reduce((a,b)=>Math.abs(b[1]-240)<Math.abs(a[1]-240)?b:a):[-590,240];TP[22]=[p[0]+7,p[1]-4,Math.PI];}
});

// ===== V78：捷運三和國中站（出口照 OSM 位置，斜的配合三和路）=====
(window.__LATE=window.__LATE||[]).push(()=>{
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const ORG='#e8902a',BLU='#1f4f8a';const GLS2=new THREE.MeshLambertMaterial({color:'#9fc0d0',transparent:true,opacity:0.45});
 const sign=TXE(512,96,(g,W,H)=>{g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.fillStyle=ORG;g.fillRect(0,0,W,14);g.fillStyle=BLU;g.beginPath();g.arc(52,H/2+6,30,0,7);g.fill();SH_TXT(g,'捷',52,H/2+6,30,'#fff');SH_TXT(g,'三和國中站',W*0.5,44,44,'#1d1d1f');SH_TXT(g,'Sanhe Jr. High School',W*0.5,80,18,'#555','700','sans-serif');SH_TXT(g,'中和新蘆線',W*0.86,52,20,ORG);},0.6);
 const exits=[];
 const EXIT=(e,no)=>{// e：出口位置（人行道內側），nx,nz 指向馬路；ry 面向馬路
  const ry=Math.atan2(e.nx,e.nz),fu=Math.sin(ry),fv=Math.cos(ry),vx=Math.cos(ry),vz=-Math.sin(ry);const L=(a,b)=>[e.x+vx*a+fu*b,e.z+vz*a+fv*b];
  const w=8,d=4;/* 沿人行道 8m、深 4m，開口朝馬路 */
  for(const[a,b,ww,dd]of[[-w/2,0,0.12,d],[w/2,0,0.12,d],[0,-d/2,w,0.12]]){const q=L(a,b);addBox(q[0],0.15,q[1],ww,3.0,dd,GLS2,{ry,cast:false});window.OBBC.push([q[0],q[1],fu,fv,dd/2,ww/2]);}
  {const q=L(0,0);addBox(q[0],3.15,q[1],w+0.8,0.25,d+0.8,M('#e8e8e4'),{ry});addBox(q[0],3.0,q[1],w+0.84,0.15,d+0.84,M(ORG),{ry,cast:false});addBox(q[0],0.12,q[1],w-1,0.06,d-1.2,M('#3a3a3c'),{ry,cast:false});}
  for(const[a,b]of[[-w/2,-d/2],[w/2,-d/2],[-w/2,d/2],[w/2,d/2]]){const q=L(a,b);cyl(q[0],0.15,q[1],0.08,0.08,3.0,M('#8a8e92'),8);}
  for(let i=0;i<6;i++){const q=L(-w/2+1+i*1.1,0);addBox(q[0],0.19,q[1],0.5,0.02,d-1.4,M('#e8902a'),{ry,cast:false});}
  {const q=L(0,d/2+0.43);vplane(q[0],3.4,q[1],3.6,0.68,sign,ry);}
  const pq=L(w/2+1.2,d/2+0.6);cyl(pq[0],0.15,pq[1],0.07,0.07,3.2,M('#5a5e64'),8);
  const nb=TXE(128,128,(g,W,H)=>{g.fillStyle=BLU;g.fillRect(0,0,W,H);SH_TXT(g,'出口',W/2,36,28,'#fff');SH_TXT(g,String(no),W/2,88,64,'#fff','900','sans-serif');},0.6);
  addBox(pq[0],2.6,pq[1],0.2,0.8,0.8,[M(BLU),M(BLU),M(BLU),M(BLU),nb,nb],{ry,cast:false});addLight(pq[0],3.2,pq[1],'#eaf4ff',5,'sign');
  const ent=L(0,d/2+0.8);addInteract(ent[0],ent[1],2.4,'進站 捷運三和國中站（出口 '+no+'）',()=>MRT.enter(no));const ou=L(0,d/2+1.8);exits[no]=[ou[0],ou[1],ry];
  for(let i=0;i<8;i++){const q=L(w/2+2.4+i*0.9,d/2-0.4);decorScooter(q[0],q[1],ry+Math.PI);}};
 EXIT(window.__MRT_EXITS[1],1);EXIT(window.__MRT_EXITS[2],2);
 // 站內：大廳＋月台（地圖外面的獨立房間）
 const MRT={};window.MRT=MRT;const HX=720,HZ=-220,HW=34,HD=26;
 {const x1=HX,x2=HX+HW,z1=HZ,z2=HZ+HD;const WALL=M('#eceae4'),FL=M('#cfccc4');
  boxR(x1-0.3,x2+0.3,z1-0.3,z2+0.3,-0.2,0.35,FL,{cast:false});boxR(x1-0.3,x2+0.3,z1-0.3,z2+0.3,4.2,0.2,M('#f4f4f2'),{cast:false});
  for(const[a,b,c,d]of[[x1-0.3,x1,z1,z2],[x2,x2+0.3,z1,z2],[x1,x2,z1-0.3,z1]])boxR(a,b,c,d,0.15,4.1,WALL,{col:1});
  // 閘門
  const GZ=z1+9;for(let i=0;i<8;i++){const gx=x1+6+i*2.2;boxR(gx,gx+0.5,GZ-0.6,GZ+0.6,0.15,1.0,M('#c8ccd0'),{col:1});const lt=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.04,0.3),new THREE.MeshBasicMaterial({color:i%3?'#3ad86a':'#f2b01e'}));lt.position.set(gx+0.25,1.17,GZ);S.add(lt);}
  boxR(x1,x1+6,GZ-0.15,GZ+0.15,0.15,1.0,M('#c8ccd0'),{col:1});boxR(x1+23.6,x2,GZ-0.15,GZ+0.15,0.15,1.0,M('#c8ccd0'),{col:1});
  // 售票機、詢問處、路線圖
  for(let i=0;i<4;i++)boxR(x1+0.3,x1+1.1,z1+1+i*1.4,z1+2.1+i*1.4,0.15,1.8,M('#2a5ab0'),{col:1});
  boxR(x2-5,x2-1,z1+1,z1+3,0.15,1.1,M('#e8e8e4'),{col:1});idle(x2-3,z1+0.6,0,{shirt:'#1f4f8a',pants:'#2d3142',indoor:true});
  vplane(HX+HW/2,2.8,z1+0.02,10,1.6,TXE(512,96,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=ORG;g.fillRect(20,H/2-6,W-40,12);const st=['迴龍','新莊','頭前庄','大橋頭','三重國小','三和國中','徐匯中學','三民高中','蘆洲'];st.forEach((n,i)=>{const x=40+i*(W-80)/(st.length-1);g.fillStyle=n==='三和國中'?'#d8302a':'#fff';g.strokeStyle=ORG;g.lineWidth=4;g.beginPath();g.arc(x,H/2,9,0,7);g.fill();g.stroke();SH_TXT(g,n,x,H/2+(i%2?-24:26),15,'#1d1d1f');});},0.4),0);
  vplane(HX+HW/2,3.6,z1+0.02,10,0.6,sign,0);
  // 月台＋月台門
  const PZ=z2-5.5;for(let x=x1+1;x<x2-1;x+=3.2){boxR(x,x+0.5,PZ-0.15,PZ+0.15,0.15,2.3,M('#c8ccd0'),{col:1});boxR(x+0.5,x+3.2,PZ-0.05,PZ+0.05,0.15,2.3,GLS2,{col:1,cast:false});}
  boxR(x1,x2,PZ-0.2,PZ+0.2,2.45,0.5,M(ORG),{cast:false});boxR(x1,x2,PZ+0.2,z2,-0.2,0.15,M('#5a5a5a'),{cast:false});
  boxR(x1,x2,z2,z2+0.3,0.15,4.1,WALL,{col:1});
  for(let x=x1+3;x<x2-2;x+=6)vplane(x,2.9,PZ-0.25,2.2,0.4,TXE(256,48,(g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);SH_TXT(g,'往 蘆洲 ▸ 2 分鐘',W/2,H/2,22,'#f2b01e');},0.6),Math.PI);
  // 列車
  const TR=new THREE.Group();const car=new THREE.Mesh(new THREE.BoxGeometry(60,3.0,2.8),M('#e8eaec'));car.position.y=1.65;TR.add(car);
  const st=new THREE.Mesh(new THREE.BoxGeometry(60.05,0.35,2.85),M(ORG));st.position.y=1.2;TR.add(st);
  const wm=new THREE.MeshBasicMaterial({color:'#3a4a5a'});for(let x=-28;x<29;x+=3.4){const w=new THREE.Mesh(new THREE.PlaneGeometry(2.2,1.0),wm);w.position.set(x,2.3,-1.42);w.rotation.y=Math.PI;TR.add(w);}
  TR.position.set(HX+HW/2,0,z2-2.6);scene.add(TR);
  let tt=0;(window.__TICKS=window.__TICKS||[]).push(dt=>{if(!MRT.in)return;tt+=dt;const c=tt%34;let x;if(c<6)x=HX+HW/2+120*(1-c/6)**2;else if(c<16)x=HX+HW/2;else if(c<22)x=HX+HW/2-120*((c-16)/6)**2;else x=99999;TR.position.x=x;TR.visible=x<9999;});
  for(let i=0;i<5;i++)addPed([x1+3,z1+4+i*0.6,x2-3,z1+4+i*0.6]);for(let i=0;i<5;i++)idle(x1+4+i*5,PZ-1.5,Math.PI,{style:pick(['short','long','pony'])});
  addLight(HX+8,3.9,HZ+6,'#f4fbff',10,'lamp');addLight(HX+24,3.9,HZ+6,'#f4fbff',10,'lamp');addLight(HX+16,3.9,PZ-3,'#f4fbff',10,'lamp');
  for(let x=x1+2;x<x2;x+=4){const p=new THREE.Mesh(new THREE.BoxGeometry(2.4,0.05,0.25),new THREE.MeshBasicMaterial({color:'#ffffff'}));p.position.set(x,4.18,HZ+6);scene.add(p);const q=p.clone();q.position.z=PZ-3;scene.add(q);}
  let back=1;MRT.enter=no=>{back=no;if(PL.veh)exitVehicle();const x=HX+HW/2,z=HZ+3;PL.pos.set(x,groundY(x,z),z);PL.rot=Math.PI;camYaw=0;PL.vy=0;MRT.in=true;tt=0;toast('捷運三和國中站・大廳（往下是月台）');};
  const out=(no)=>{const e=exits[no];if(!e)return;PL.pos.set(e[0],groundY(e[0],e[1]),e[1]);PL.rot=e[2];camYaw=PL.rot+Math.PI;PL.vy=0;MRT.in=false;toast('出站：三和路四段（出口 '+no+'）');};
  addInteract(HX+4,HZ+1.6,2.2,'出站（出口 1・三和路西側，三和國中）',()=>out(1));addInteract(HX+HW-7,HZ+1.6,2.2,'出站（出口 2・三和路東側）',()=>out(2));
  addInteract(HX+16,GZ-1.5,2.4,'刷卡進站',()=>toast('嗶！悠遊卡扣 20 元'));
  addInteract(HX+HW/2,PZ-1.2,3,'等車／搭車',()=>{const c=tt%34;toast(c>=6&&c<16?'列車停靠中，車門關閉中…請等下一班':'下一班往蘆洲列車即將進站');});}
});
// ===== V77：進安街照 Google 街景補店面（可走進去）＋地圖往西擴大到三和路／捷運三和國中站 =====
(window.__LATE=window.__LATE||[]).push(()=>{
 const TXE=(w,h,draw,k=0.5)=>{const t=tex(w,h,draw,false);const mk=t.uuid+'|'+k;let m=TXEM.get(mk);if(!m){m=nightEmi(new THREE.MeshLambertMaterial({map:t,emissive:0xffffff,emissiveMap:t}),k);TXEM.set(mk,m);}return m;};
 const SS=window.SHOP_STYLE,EI=window.EXTRA_ITEMS;const XE=JA_X+9,XF=JA_X-9;
 const SG=(bg,fg,name,sub,deco)=>(g,W,H)=>{g.fillStyle=bg;g.fillRect(0,0,W,H);if(deco)deco(g,W,H);g.font=`900 ${Math.min(46,(W*0.8)/Math.max(4,name.length))}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=fg;g.fillText(name,W/2,sub?H*0.4:H/2);if(sub){g.font=`700 18px ${FONT}`;g.fillText(sub,W/2,H*0.8);}};
 const SHOPJ=(side,za,zb,key,name,sub,hello,c1,cf,items,sign,o={})=>{SS[key]={cf:Object.assign({kind:'none',wall:'#f6f4ee',floor:'#d9d2c4',counterU:[0.6,2.4],counterD:2.2,counter:c1,counterTop:'#e8e4dc'},cf),deco:{band:c1}};EI[key]=items;
  const x1=side>0?XE:XF-10,x2=side>0?XE+10:XF;const L=zb-za;
  SHOPIN(Object.assign({x1,x2,z1:za,z2:zb,face:side>0?'nx':'px',door:[L/2-1,L/2+1],th:{key,name,hello,sub,c1},uni:c1,verb:'服務',outer:M('#c9c4b8'),sign},o));};
 // ---- 東側（面向進安街，x=XE）----
 SHOPJ(1,-115,-107.6,'ja_ins','英思特文理 INSTITUTE','國小・國中 文理補習','櫃台老師：「歡迎試聽！教室在樓上喔」','#1f3a6a',{},
  [['試','預約試聽',0,'老師：「這週六下午有空位」','svc'],['報','報名',0,'送一本講義','svc'],['問','問課表',0,'國中數學：一、三、五晚上','svc']],SG('#1f3a6a','#fff','INSTITUTE','英思特文理補習班'));
 if(window.CRAM_DOOR)CRAM_DOOR('英思特文理 INSTITUTE','進安街','#1f3a6a',XE+8.4,-108.6,'cls');
 SHOPJ(1,-76.4,-66.4,'ja_cli','艾樂寶診所','內科・兒科・家醫科・皮膚科','護理師：「請問有帶健保卡嗎？先掛號喔」','#1f8a8a',{wall:'#f8fbfb',floor:'#e4ecec',counter:'#f4f8f8',counterTop:'#1f8a8a'},
  [['掛','掛號',0,'目前看到 23 號','svc'],['看','看醫生',0,'醫生：「多喝水、多休息」','svc'],['藥','領藥',0,'三天份，飯後吃','svc']],
  SG('#ffffff','#1f6a8a','艾樂寶診所','內科｜兒科｜家醫科｜皮膚科',(g,W,H)=>{g.fillStyle='#1f8a8a';g.fillRect(0,0,W,10);g.fillRect(0,H-6,W,6);}));
 SHOPJ(1,-34.4,-25,'ja_des','馳景設計','室內設計・系統櫃','設計師：「想要什麼風格？我們可以先看作品集」','#2a3a32',{wall:'#f2efe8',floor:'#bfae94',counter:'#2a3a32'},
  [['看','看作品集',0,'北歐風・工業風・日式','svc'],['約','預約丈量',0,'免費到府丈量','svc']],
  SG('#22302a','#f0e2b0','馳景設計有限公司','CHI-JING DESIGN CO.',(g,W,H)=>{g.fillStyle='#6aa84a';g.fillRect(14,H/2-16,30,30);}));
 SHOPJ(1,-13,-3.6,'ja_care','三重家庭關懷中心','親子・長者・社區服務','社工：「您好，需要什麼協助嗎？」','#b0306a',{wall:'#fff8fa',floor:'#e8dcd8',counter:'#f4e8ec'},
  [['問','諮詢',0,'社工會幫你轉介','svc'],['活','看活動',0,'週三親子共讀、週五長者共餐','svc']],
  SG('#f8f2f6','#7a2a4a','三重家庭關懷中心','',(g,W,H)=>{g.fillStyle='#d0306a';g.beginPath();g.arc(40,H/2,14,0,7);g.fill();g.beginPath();g.arc(62,H/2,14,0,7);g.fill();}));
 SHOPJ(1,31,40.6,'ja_shock','SHOCK SHOKE 選物','日本零食・生活用品','店員：「今天零食買二送一！」','#f2b01e',{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6',goodsCols:['#f2b01e','#d8302a','#2a6ab0','#ffffff','#3a9a4a']},
  [['零','日本零食',59,'收進背包','item'],['泡','泡麵（箱）',299,'收進背包','item'],['飲','罐裝咖啡',35,'跑步加速 90 秒・收進背包','run']],
  (g,W,H)=>{g.fillStyle='#ffffff';g.fillRect(0,0,W,H);g.fillStyle='#f2b01e';g.beginPath();g.arc(52,H/2,30,0,7);g.fill();g.fillStyle='#1d1d1f';g.font=`900 18px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('SS',52,H/2);g.font=`900 50px sans-serif`;g.fillText('SHOCK SHOKE',W*0.56,H/2+2);},{kind:'grocery'});
 {const z1=30.6,z2=41;vplane(XE+10.1,7.6,(z1+z2)/2,1,1,M('#ccc'),0).visible=false;
  const bn=TXE(64,320,(g,W,H)=>{g.fillStyle='#d8202a';g.fillRect(0,0,W,H);'批發廣場'.split('').forEach((c,i)=>SH_TXT(g,c,W/2,40+i*72,46,'#fff'));},0.4);vplane(XE-0.05,7,z2-1,1.6,7.6,bn,-Math.PI/2);
  for(let z=z1+0.6;z<z1+4;z+=0.9)boxR(XE-1.3,XE-0.4,z,z+0.7,0.15,0.6,M(pick(['#e8e0d0','#d8c8a8'])),{cast:false});}
 // ---- 西側（面向進安街，x=XF）----
 SHOPJ(-1,-80.4,-72.6,'ja_wash','巧手洗衣','乾洗・修改衣服','老闆娘：「衣服放這邊，明天下午來拿喔」','#d0507a',{wall:'#fbf6f8',floor:'#ddd6d0'},
  [['洗','送洗襯衫',60,'明天下午好','svc'],['改','修改褲長',150,'三天後好','svc']],SG('#ffffff','#c8305a','巧手洗衣','乾洗・水洗・修改',(g,W,H)=>{g.fillStyle='#2a4ab0';g.fillRect(0,H-8,W,8);}));
 SHOPJ(-1,-71.4,-62.6,'ja_tech','仁曜科技','Bombex・電腦維修・網通','工程師：「電腦怪怪的嗎？放著我幫你檢查」','#1d1d1f',{wall:'#eef0f2',floor:'#c8ccd0',counter:'#1d1d1f'},
  [['修','電腦檢測',300,'中毒了，幫你重灌','svc'],['線','買網路線',120,'收進背包','item']],
  (g,W,H)=>{g.fillStyle='#1d1d1f';g.fillRect(0,0,W,H);g.font=`900 40px sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#e8302a';g.fillText('Bombex',W*0.3,H/2);g.fillStyle='#fff';g.font=`900 44px ${FONT}`;g.fillText('仁曜科技',W*0.7,H/2);});
 SHOPJ(-1,-61.4,-53.6,'ja_brunch','日光早午餐','進安街・手作早午餐','「早安！今天推薦鬆餅套餐」','#e8902a',{kind:'food',wall:'#fbf6ec',floor:'#d8c4a4',tables:[[1.4,2.2],[1.4,4.4],[3.6,2.2],[3.6,4.4]],seat:'#e8902a',counterU:[5.4,7.4],counterD:6.0,counter:'#f4efe4',counterTop:'#c9a46a'},
  [['鬆','鬆餅套餐',150,'','food'],['蛋','起司蛋餅',45,'','food'],['奶','奶茶',35,'','food']],SG('#f4efe4','#a8501a','日光早午餐','BRUNCH・咖啡',(g,W,H)=>{g.fillStyle='#e8902a';g.beginPath();g.arc(W-50,H/2,22,0,7);g.fill();}),{kind:'food'});
 SHOPJ(-1,138.6,148.6,'ja_pha','心安藥局','健保特約・藥妝','藥師：「哪裡不舒服？」','#d8202a',{kind:'grocery',wall:'#f7f7f5',floor:'#e9e9e6',goodsCols:['#ffffff','#d8202a','#2a5ab0','#f2f2f2','#7ac0e0']},
  [['藥','感冒藥',180,'藥師說飯後吃','item'],['罩','口罩一盒',99,'收進背包','item'],['維','維他命 C',250,'收進背包','item']],
  (g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle='#2a5ab0';g.fillRect(0,H-14,W,14);g.fillStyle='#d8202a';g.fillRect(0,0,W,12);g.beginPath();const x=46,y=H/2;g.moveTo(x,y+18);g.bezierCurveTo(x-34,y-6,x-12,y-30,x,y-12);g.bezierCurveTo(x+12,y-30,x+34,y-6,x,y+18);g.fill();SH_TXT(g,'心安藥局',W*0.55,H/2,46,'#d8202a');},{kind:'grocery'});
 // 西側 PARKING 招牌（萊爾福北邊車道）
 vplane(XF+0.06,4.0,136.2,4.4,1.0,TXE(256,64,(g,W,H)=>{g.fillStyle='#3a342c';g.fillRect(0,0,W,H);SH_TXT(g,'PARKING',W/2,26,32,'#f0ead8','700','serif');SH_TXT(g,'限高 2.1m',W/2,52,16,'#f0ead8');},0.3),Math.PI/2);
 // 東側空地大看板（士林社區與華固名鑄之間）
 {const z1=122.6,z2=129.6;for(const z of[z1+0.6,z2-0.6])cyl(XE+0.6,0.15,z,0.12,0.12,6.2,M('#d0702a'),8);
  vplane(XE+0.3,3.6,(z1+z2)/2,z2-z1,5.2,TXE(256,190,(g,W,H)=>{g.fillStyle='#fff';g.fillRect(0,0,W,H);SH_TXT(g,'一捷到台北',W*0.58,26,30,'#c8202a');SH_TXT(g,'近學區捷運站',W*0.58,60,22,'#1f3a8a');g.fillStyle='#1f3a8a';g.fillRect(36,82,W-48,48);SH_TXT(g,'金店面 59.5坪',W*0.58,106,32,'#fff');SH_TXT(g,'2855 9268',W*0.58,160,36,'#1d1d1f','900','sans-serif');g.fillStyle='#c8202a';g.fillRect(6,6,24,H-12);},0.35),-Math.PI/2);
  boxR(XE+0.8,XE+29,z1,z2,0.15,2.2,M('#9a9a92'),{col:1});}
 // 進安街多幾個在店門口的人
 idle(XE-1.6,-104,-Math.PI/2,{style:'pony'});idle(XE-1.8,-70,-Math.PI/2,{});idle(XF+1.8,-66,Math.PI/2,{style:'long'});idle(XF+1.6,-57,Math.PI/2,{});idle(XE-1.6,36,-Math.PI/2,{});idle(XF+1.6,143,Math.PI/2,{style:'bun'});
});

