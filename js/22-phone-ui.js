/* 三重漫遊 — 22-phone-ui.js
 * 遊戲介面：手機（App、設定）、標題畫面
 */

(function(){
 if(window.isTouch||('ontouchstart' in window)||navigator.maxTouchPoints>0)document.body.classList.add('isTouch');
 const $=id=>document.getElementById(id),ph=$('phone'),home=$('phHome'),view=$('phView'),body=$('phBody');
 // V78：傳送改成手機裡的 Taxi App（計程車開過來載你）
 const TPN=[[0,'仁義街南段'],[1,'巷子裡'],[2,'進安公園'],[3,'五華國小 仁義街側門'],[6,'集賢路 正門'],[7,'新北高中 體育館',1],[5,'五華國小 操場'],[12,'綜合球場'],[13,'風雨操場',1],[11,'司令台'],[10,'南中庭 農園'],[16,'教學農園'],[4,'教室走廊',1],[8,'五華 福利社',1],[9,'學務處',1],[14,'地下室 器材室',1],[15,'集賢路 捷運工地'],[17,'五華街 老瀨茶棧'],[18,'五華街 麥當樂'],[19,'五華街 碧華國小'],[23,'五華街 溪尾街口以北'],[24,'集智綠地'],[20,'仁義街 自強路口'],[21,'捷運三和國中站'],[25,'三和國中'],[26,'三和路 商店街'],[22,'仁愛街 自強路口']];
 let mapTimer=null;
 const open=(t,fn)=>{$('phTitle').textContent=t;body.innerHTML='';view.classList.add('on');fn(body);};
 const close=()=>{view.classList.remove('on');if(mapTimer){clearInterval(mapTimer);mapTimer=null;}};
 const btn=(txt,fn)=>{const b=document.createElement('button');b.className='row';b.textContent=txt;b.onclick=fn;body.appendChild(b);return b;};
 const APPS=[
  ['地圖','🗺️','#3aa860',()=>open('地圖',()=>{const c=document.createElement('canvas');c.width=320;c.height=320;body.appendChild(c);const m=$('map');const d=()=>{const g=c.getContext('2d');g.clearRect(0,0,320,320);if(m)g.drawImage(m,0,0,320,320);};d();mapTimer=setInterval(d,300);
    const p=document.createElement('p');p.textContent='目前位置：'+(($('loc')||{}).textContent||'');body.appendChild(p);})],
  ['Taxi','🚕','#f2b01e',()=>open('Taxi 叫車',()=>{const h=document.createElement('div');h.className='txHead';h.innerHTML='<div class="txCar"><svg viewBox="0 0 120 50"><rect x="8" y="18" width="104" height="20" rx="6" fill="#f2c200"/><path d="M28 18 L40 6 H82 L96 18 Z" fill="#f2c200"/><path d="M33 17 L42 9 H59 V17 Z M63 17 V9 H80 L90 17 Z" fill="#9fc6e0"/><rect x="50" y="1" width="20" height="6" rx="2" fill="#fff" stroke="#333" stroke-width="1"/><text x="60" y="6" font-size="5" text-anchor="middle" font-weight="900">TAXI</text><rect x="8" y="27" width="104" height="3" fill="#222"/><g class="w"><circle cx="30" cy="40" r="8" fill="#222"/><circle cx="30" cy="40" r="3" fill="#bbb"/></g><g class="w"><circle cx="90" cy="40" r="8" fill="#222"/><circle cx="90" cy="40" r="3" fill="#bbb"/></g></svg></div><b>要去哪裡？</b><small>選目的地，計程車會開過來載你</small>';body.appendChild(h);
    for(const[i,n]of TPN){let km='';try{const t=TP[i];km=' · 約 '+(Math.max(0.3,Math.hypot(t[0]-PL.pos.x,t[1]-PL.pos.z)/1000*1.3)).toFixed(1)+' 公里';}catch(e){}
     const b=btn('🚕 '+n,()=>{ph.classList.remove('on');close();window.callTaxi&&callTaxi(i,n);});const sm=document.createElement('small');sm.textContent=km;sm.style.cssText='display:block;color:#777;font-size:11px';b.appendChild(sm);}})],
  ['天氣','⛅','#4a90e2',()=>open('天氣與時間',()=>{for(const[k,n]of[['day','☀️ 白天'],['dusk','🌇 黃昏'],['night','🌙 夜晚']])btn(n,()=>{const b=document.querySelector('[data-tod="'+k+'"]');if(b)b.click();});btn('🌧️ 下雨／放晴',()=>$('bRain')&&$('bRain').click());})],
  ['相機','📷','#5a5a66',()=>open('相機',()=>{try{const cv=document.querySelector('canvas:not(#map)');if(typeof renderer!=='undefined'){if(typeof composer!=='undefined'&&composer)composer.render();else renderer.render(scene,camera);}
    const url=(typeof renderer!=='undefined'?renderer.domElement:cv).toDataURL('image/jpeg',0.9);const img=document.createElement('img');img.src=url;body.appendChild(img);const a=document.createElement('a');a.href=url;a.download='三重漫遊.jpg';a.textContent='⬇️ 存到相簿';a.className='row';body.appendChild(a);}catch(e){body.textContent='拍照失敗';}})],
  ['訊息','💬','#34c759',()=>open('訊息',()=>{for(const[w,t]of[['媽媽','回家順便去全佳買醬油喔'],['阿傑','等等五華街可不可？'],['小美','北投紅茶排好長 😂'],['補習班','今晚 7:00 上課，記得帶作業'],['里長','週六五華公園有活動，歡迎參加']]){const d=document.createElement('div');d.className='msg';d.innerHTML='<b>'+w+'</b>'+t;body.appendChild(d);}})],
  ['音樂','🎵','#ff375f',()=>open('音樂',()=>{const B=window.BGM;const h=document.createElement('div');h.className='bgmHead';const upd=()=>{h.innerHTML='<div class="bgmDisc'+(B.on?' spin':'')+'">🎵</div><b>'+(B.on&&B.cur>=0?B.tracks[B.cur].name:'沒有在播')+'</b><small>'+(B.on?(B.auto?'自動選歌（看時間和天氣）':B.tracks[B.cur].sub):'按下面的歌開始播')+'</small>';};upd();body.appendChild(h);
    const row=document.createElement('div');row.className='bgmCtl';const mk=(t,f)=>{const x=document.createElement('button');x.textContent=t;x.onclick=()=>{f();upd();};row.appendChild(x);return x;};
    mk(B.on?'⏸ 暫停':'▶ 播放',()=>{B.toggle();row.children[0].textContent=B.on?'⏸ 暫停':'▶ 播放';});mk('⏭ 下一首',()=>B.next_());mk('🔉',()=>B.setVol(B.vol-0.15));mk('🔊',()=>B.setVol(B.vol+0.15));body.appendChild(row);
    btn('🔀 自動（白天／黃昏／夜晚／下雨會換歌）',()=>{B.start(null);upd();});
    B.tracks.forEach((t,i)=>{const b=btn('♪ '+t.name,()=>{B.start(i);upd();});const sm=document.createElement('small');sm.textContent=t.sub;sm.style.cssText='display:block;color:#777;font-size:11px';b.appendChild(sm);});
    btn('🔊 開／關 街上的聲音（車聲、雨聲）',()=>{$('bSound')&&$('bSound').click();});})],
  ['時鐘','⏰','#1d1d1f',()=>open('時鐘',()=>{const p=document.createElement('div');p.style.cssText='font-size:52px;font-weight:800;text-align:center;margin-top:30px';body.appendChild(p);const t=()=>{p.textContent=new Date().toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});};t();mapTimer=setInterval(t,500);})],
  ['計算機','🧮','#ff9500',()=>open('計算機',()=>{const s=document.createElement('div');s.style.cssText='font-size:30px;text-align:right;padding:8px;background:#fff;border-radius:12px;margin-bottom:8px';s.textContent='0';body.appendChild(s);const g=document.createElement('div');g.className='phCalc';body.appendChild(g);let e='';
    for(const k of['7','8','9','÷','4','5','6','×','1','2','3','−','0','.','=','+','C']){const b=document.createElement('button');b.textContent=k;g.appendChild(b);b.onclick=()=>{if(k==='C')e='';else if(k==='='){try{e=String(Function('return ('+e.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-')+')')());}catch(_){e='';}}else e+=k;s.textContent=e||'0';};}})],
  ['外送','🛵','#06c167',()=>open('外送',()=>{for(const n of['八方雲聚 鍋貼','池上飯包','北投紅茶','陳季炸雞','麥當樂'])btn('🍱 '+n+'（送到你所在的位置）',e=>{e.target.textContent='✅ 已下單：'+n+'，外送員出發了！';});})],
  ['設定','⚙️','#8e8e93',()=>open('設定',()=>{btn('❔ 操作說明',()=>{const h=$('helpBtn');if(h)h.click();ph.classList.remove('on');});})],
 ];
 for(const[n,ic,c,fn]of APPS){const b=document.createElement('button');b.className='phApp';b.innerHTML='<i style="background:'+c+'">'+ic+'</i>'+n;b.onclick=fn;home.appendChild(b);}
 $('phBack').onclick=close;
 $('phBtn').onclick=e=>{e.stopPropagation();ph.classList.toggle('on');if(!ph.classList.contains('on'))close();};
 for(const el of[ph,$('phBtn')])for(const ev of['pointerdown','touchstart','mousedown','keydown'])el.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
 const ck=()=>{$('phTime').textContent=new Date().toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:false});};ck();setInterval(ck,10000);
})();
