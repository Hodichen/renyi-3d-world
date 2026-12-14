/* 三重漫遊 — 13-ui-hud.js
 * 遊戲介面：HUD
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
// =====================================================================
//  HUD
// =====================================================================
const locEl=document.getElementById('loc'),promptEl=document.getElementById('prompt'),speedEl=document.getElementById('speed');
function locationName(x,z){
 const dx=x-WH2.X;
 if(Math.abs(dx)<=7.1){
   if(Math.abs(z+388)<5)return ['五華街 × 溪尾街','往西接溪尾街'];
   if(Math.abs(z+398)<3)return ['五華街 × 241巷','往東進巷'];
   if(Math.abs(z-FR_Z)<4)return ['五華街 × 141巷','往東接仁義街'];
   if(Math.abs(z+250)<3)return ['五華街 × 163巷','碧華國小'];
 }
 if(z>=-412&&z<=JX_END&&Math.abs(x-jxC(z))*JXD.z<=JX_HW){
   if(Math.abs(z-BI_Z)<5)return ['集賢路 × 碧華街','進安公園方向'];
   if(Math.abs(z-FR_Z)<5)return ['集賢路 × 仁義街','五華國小方向'];
   if(!(Math.abs(x-jxC(z))<4.5&&z>MRT_Z1&&z<MRT_Z2))return ['集賢路','五華國小 ・ 重劃區'];
 }
 if(Math.abs(x-JA_X)<5&&Math.abs(z-BI_Z)<5)return ['進安街 × 碧華街','進安公園'];
 if(x<-150&&x>WH2.X&&Math.abs(z-FR_Z)<4)return ['五華街141巷','五華街方向'];
 const road=window.streetAt98?.(x,z);
 if(road&&road!=='五華街')return [road,'新北市三重區'];
 if(x>=-470&&x<WH2.FW&&(x<-343.5||z>-338)&&z>-376&&z<-138)return ['碧華國小','五華街 160 號'];
 if(road==='五華街'||(Math.abs(x-WH2.X)<=14&&z>=ZMIN&&z<ZE)){
   for(const [c,n] of [[BI_Z,'碧華街'],[FU_Z,'富福街'],[FH_Z,'富華街']])
     if(Math.abs(z-c)<5)return ['五華街 × '+n,'新北市三重區'];
   let label='新北市三重區',d=15;
   for(const sh of WH2.shops){const r=Math.hypot(x-sh.x,z-sh.z);if(r<d){label=sh.no?sh.n+' ・ '+sh.no+'號':sh.n;d=r;}}
   return ['五華街',label];
 }
 if(z<SCH.z1||x<-470)return ['三重區','新北市'];
 if(PL.pos.y<-1&&x>5&&x<25&&z<-307)return['五華國小 地下室','體育器材室 可以借器材'];
 if(x>5&&x<25&&z>-319&&z<-307)return['五華國小 學務處','老師們正在辦公'];
 if(x>-26.6&&x<22.6&&z<-215.4&&z>-254.6)return['五華國小 南中庭',z>-221.5?'前面的空地':x>16.4?'花園':x<-4.1?'遊樂區 大型溜滑梯':'五華小森林'];
 if(x>-26.6&&x<22.6&&z<-271.4&&z>-304.6)return['五華國小 北中庭','花台 ・ 花盆'];
 if(x>-52&&x<-29&&z<-213&&z>-257)return['五華國小 教學農園',x>-37&&z>-248&&z<-236?'生態池':'菜圃 ・ 生態池 ・ 樹林'];
 if(x>-52&&x<-45&&z<-258&&z>-331)return['五華國小 幼兒園遊樂場','附設幼兒園 ・ 交通公園'];
 if(x<-40&&x>-52&&z<-399)return['五華國小 校長宿舍','西北角'];
 if(x>-48&&x<-33&&z<-333&&z>-346)return['五華國小 遊樂場','鞦韆 ・ 蹺蹺板'];
 if(x>-15&&x<15&&z<BZ2&&z>BZ1)return['五華國小 穿堂','希望之牆 ・ 往中庭'];
 if((z<-331&&Math.hypot(x,z+331)<9.3)||(Math.abs(x)<12.5&&z>-331&&z<-319))return['五華國小 圓形穿堂','六藝樓 ・ 往操場'];
 if(x>7&&x<36&&z<-339&&z>-389)return['五華國小 綜合球場','籃球隊在練習'];
 if(x>55&&z<-186&&z>-412){if(z>-207)return['五華國小 家長接送區','集賢路側'];if(z>-251)return['五華國小 教職員停車場','集賢路側'];if(z>-304&&x<85)return['五華國小 風雨操場','籃球全場'];if(x<LJ(-20.6,z)[0])return['五華國小 集賢門','警衛室在門內'];}
 if(Math.abs(x-LJ(0,z)[0])<4.5&&z>MRT_Z1&&z<MRT_Z2)return['集賢路 捷運工地','環狀線北環段 高架工程'];
 for(const cr of classrooms){if(x>cr.x1&&x<cr.x2&&z>CZ&&z<BZ2)return[`五華國小 ${cr.r.name}`,`${cr.r.subj}課 上課中`];}
 if(x>28.5&&x<41&&z>-256&&z<-216)return z>-224?['五華國小 健康中心','護理師在這裡']:z>-236?['五華國小 福利社',SCHED.phase==='break'?'營業中':'下課才營業']:['五華國小 圖書室','請保持安靜'];
 if(x>25&&x<28.5&&z>-256&&z<-213)return['五華國小 東側走廊','福利社 ・ 圖書室 ・ 健康中心'];
 if(x>-29&&x<25&&z>BZ1&&z<BZ2)return Math.abs(x)<15?['五華國小 穿堂','往中庭 ／ 往仁義街側門']:['五華國小 一樓走廊','教室正在上課'];
 if(x>SCH.x1&&x<SCH.x2&&z<SCH.z2){if(z>BZ2)return['五華國小 前庭','仁義街側門'];if(z>-257)return['五華國小 南中庭',z>-229.5?'五華小農園':x<0?'遊樂區':'樹林步道'];if(z>-331)return['五華國小 北中庭','新北市三重區'];if(x<5)return['五華國小 操場','田徑隊在練習'];return['五華國小 籃球場','新北市三重區'];}
 if(x>=XOLD&&x<-52&&z<-224&&z>=-412){if(x>GYM.x1&&x<GYM.x2&&z>GYM.z1&&z<GYM.z2)return['新北高中 體育館','可以投籃'];if(Math.hypot((x-NB_TRACK.x)/NB_TRACK.rx,(z-NB_TRACK.z)/NB_TRACK.rz)<1.15)return['新北高中 操場','新北市三重區'];if(x<-126&&z>-323)return['新北高中 球場','籃球場 ・ 網球場'];return['新北高中','新北市立新北高級中學'];}
 if(Math.abs(x-jxC(z))<22)return['集賢路','五華國小 ・ 重劃區'];
 if(x>55&&z<-186){if(z>-250)return['五華國小旁 停車場','集賢路'];return['五華國小 正門廣場','集賢路 89 號'];}
 if(x>PARK[0]&&x<PARK[2]&&z>PARK[1]&&z<PARK[3])return['進安公園','仁義街 × 碧華街'];
 if(Math.abs(z-FR_Z)<6)return['仁義街','五華國小前'];
 if(Math.abs(x)<5.5){for(const[c,n]of[[BI_Z,'碧華街'],[FU_Z,'富福街'],[FH_Z,'富華街'],[TH_Z,'通華街']])if(Math.abs(z-c)<5)return[`仁義街 × ${n}`,'路口 注意來車'];}
 if(x>JA_X-8&&x<JA_X+8&&z>BI_Z)return['進安街','重劃區'];
 if(Math.abs(z-BI_Z)<8)return['碧華街','新北市三重區'];
 if(x<-5&&Math.abs(z-FU_Z)<7)return['富福街','新北市三重區'];if(x<-5&&Math.abs(z-FH_Z)<7)return['富華街','新北市三重區'];
 if(x>5&&Math.abs(z-TH_Z)<7)return['通華街','新北市三重區'];
 if(x<-276&&typeof WH2!=='undefined'){let best=null,bd=9;for(const sh of WH2.shops){const d=Math.hypot(x-sh.x,z-sh.z);if(d<bd){bd=d;best=sh;}}if(Math.abs(x-WH2.X)<9||best)return['五華街',best?best.n:'三重 老街區'];}
 if(x>WH_X-4&&x<WH_X+4&&z>60)return['巷弄','老社區'];if(x<-76&&x>-181&&z>67&&z<95)return['五華公園','仁義街228巷／五華街87巷'];if(x<-181&&x>-186&&z>37&&z<95)return['五華街87巷37弄','五華公園旁'];
 for(const a of ALLEYS)if(Math.abs(z-a.z)<3&&x<-8)return[a.name,'公寓巷弄'];
 if(Math.abs(x)<16)return['仁義街',x<0?'左側 老公寓':'右側 重劃區大樓'];
 return[x<0?'三重 老社區':'三重 重劃區','新北市三重區'];}
const MAP_PPM=2;const mapBg=document.createElement('canvas');mapBg.width=(XMAX-XWEST+60)*MAP_PPM;mapBg.height=(ZMAX2-ZMIN+40)*MAP_PPM;const mapOX=XWEST-20,mapOZ=ZMIN-20;
function drawMapBg(){const g=mapBg.getContext('2d');g.fillStyle='#3b3f45';g.fillRect(0,0,mapBg.width,mapBg.height);
 for(const r of mapRects){g.fillStyle=r[4];g.fillRect((r[0]-mapOX)*MAP_PPM,(r[1]-mapOZ)*MAP_PPM,(r[2]-r[0])*MAP_PPM,(r[3]-r[1])*MAP_PPM);}
 g.fillStyle='#ad4d3c';g.beginPath();g.ellipse((TRACK.x-mapOX)*2,(TRACK.z-mapOZ)*2,42,64,0,0,7);g.fill();g.fillStyle='#5f8f4a';g.beginPath();g.ellipse((TRACK.x-mapOX)*2,(TRACK.z-mapOZ)*2,29,51,0,0,7);g.fill();
 g.font=`900 20px ${FONT}`;g.textAlign='center';g.textBaseline='middle';
 const lab=(t,x,z,rot)=>{g.save();g.translate((x-mapOX)*2,(z-mapOZ)*2);if(rot)g.rotate(rot);g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(t,0,0);g.fillStyle='#fff';g.fillText(t,0,0);g.restore();};
 for(const[pts,col]of mapPolys){g.fillStyle=col;g.beginPath();pts.forEach((p,k)=>{const X=(p[0]-mapOX)*2,Y=(p[1]-mapOZ)*2;k?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();g.fill();}
 lab('溪尾街',-364,-381,-.14);lab('241巷',-291,-401,-.18);lab('141巷',-267,FR_Z);
 lab('碧華街',-258,BI_Z);lab('碧華街',110,BI_Z);lab('集賢路',jxC(-155),-155,Math.PI/2-JX_RY);
 lab('仁義街',0,60,-Math.PI/2);lab('仁義街',0,-60,-Math.PI/2);lab('仁義街',60,FR_Z);lab('碧華街',-40,BI_Z);lab('富福街',-40,FU_Z);lab('富華街',-40,FH_Z);lab('通華街',50,TH_Z);lab('進安街',JA_X,40,-Math.PI/2);for(const z of [-590,-370,-220,-50,120])lab('五華街',WH2.X,z,-Math.PI/2);lab('碧華國小',-400,-250);lab('五華公園',-128,81);lab('集賢路',jxC(-280),-280,Math.PI/2-JX_RY);lab('五華國小',0,-285);lab('新北高中',-100,-355);lab('進安公園',37,-154);
 g.font=`700 13px ${FONT}`;for(const a of ALLEYS){if(a.name==='巷弄')continue;g.fillStyle='rgba(255,255,255,.75)';g.fillText(a.name.replace('仁義街','').replace('五華街',''),(-40-mapOX)*2,(a.z-mapOZ)*2);}}
const mapCv=document.getElementById('map'),mapG=mapCv.getContext('2d');
function drawMap(){const W=mapCv.width,sc=1.1;const px=PL.pos.x,pz=PL.pos.z;
 mapG.save();mapG.fillStyle='#3b3f45';mapG.fillRect(0,0,W,W);mapG.translate(W/2,W/2);mapG.scale(sc,sc);mapG.drawImage(mapBg,-(px-mapOX)*MAP_PPM,-(pz-mapOZ)*MAP_PPM);
 for(const v of vehicles){if(!v.active&&v.ai)continue;const dx=(v.pos.x-px)*MAP_PPM,dz=(v.pos.z-pz)*MAP_PPM;if(Math.abs(dx)>160||Math.abs(dz)>160)continue;mapG.fillStyle=v.type==='car'?'#ffd166':'#9ad1ff';mapG.fillRect(dx-2,dz-2,4,4);}
 {const g=DIR.c.g.position,dx=(g.x-px)*MAP_PPM,dz=(g.z-pz)*MAP_PPM;if(Math.abs(dx)<160&&Math.abs(dz)<160){mapG.fillStyle='#ff3b3b';mapG.strokeStyle='#fff';mapG.lineWidth=2;mapG.beginPath();mapG.arc(dx,dz,5,0,7);mapG.fill();mapG.stroke();}}
 mapG.restore();mapG.save();mapG.translate(W/2,W/2);mapG.rotate(-PL.rot+Math.PI);mapG.fillStyle='#e63946';mapG.strokeStyle='#fff';mapG.lineWidth=3;mapG.beginPath();mapG.moveTo(0,-14);mapG.lineTo(10,10);mapG.lineTo(0,5);mapG.lineTo(-10,10);mapG.closePath();mapG.fill();mapG.stroke();mapG.restore();
 mapG.fillStyle='#fff';mapG.font=`900 20px ${FONT}`;mapG.textAlign='center';mapG.fillText('北',W/2,24);}

