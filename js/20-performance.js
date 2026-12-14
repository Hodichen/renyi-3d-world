/* 三重漫遊 — 20-performance.js
 * 效能管理：畫質套用、自動調整、效能監控面板
 * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。
 */
/* ===== V88 效能管理：套用畫質、自動調整、效能監控面板 ===== */
function applyQuality(level){const q=QPRESETS[level];if(!q)return;Object.assign(QUALITY,q,{level,tight:false});
 applyActorBudget(level);
 PR=Math.min(devicePixelRatio,q.pr);renderer.setPixelRatio(PR);if(composer)composer.setPixelRatio(PR);dispatchEvent(new Event('resize'));
 sun.castShadow=q.shadow>0;if(q.shadow>0&&sun.shadow.mapSize.x!==q.shadow){sun.shadow.mapSize.set(q.shadow,q.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}
 try{applyPreset();}catch(_){}CHUNK.next=0;qUI();}
function setQualityMode(mode){QUALITY.mode=mode;try{localStorage.setItem('sc_quality',mode);}catch(_){}const texChange=mode!=='auto'&&QPRESETS[mode].tex!==QUALITY.texScale;applyQuality(mode==='auto'?(isTouch?'medium':'high'):mode);if(texChange)qNote('貼圖解析度會在重新載入後套用');}
const PERF={acc:0,frames:0,fps:0,t:0,n:0,good:0,cool:isTouch?1.5:5};
function perfTick(rdt){if(!(rdt>0&&rdt<1))return;PERF.acc+=rdt;PERF.frames++;if(PERF.acc>=0.5){PERF.fps=PERF.frames/PERF.acc;PERF.acc=0;PERF.frames=0;perfPanel();}
 if(!started||QUALITY.mode!=='auto')return;PERF.t+=rdt;PERF.n++;PERF.cool-=rdt;if(PERF.t<(isTouch&&QUALITY.level==='medium'?1.5:3))return;const f=PERF.n/PERF.t;PERF.t=0;PERF.n=0;if(PERF.cool>0)return;
 const i=QORDER.indexOf(QUALITY.level),max=isTouch?2:3;
 // Keep a one-CSS-pixel floor. Adjust background range with hysteresis.
 if(isTouch&&i===0){
   if(f<23&&!QUALITY.tight){QUALITY.tight=true;CHUNK.next=0;PERF.cool=4;}
   else if(f>32&&QUALITY.tight){QUALITY.tight=false;CHUNK.next=0;PERF.cool=4;return;}
 }
 if(f<QUALITY.target*0.85&&i>0){applyQuality(QORDER[i-1]);PERF.cool=6;PERF.good=0;}
 else if(f>QUALITY.target*1.12&&i<max){if(++PERF.good>=3){applyQuality(QORDER[i+1]);PERF.cool=8;PERF.good=0;}}else PERF.good=0;}
const perfEl=document.createElement('div');perfEl.id='perfPanel';perfEl.style.cssText='position:fixed;top:70px;left:8px;z-index:9000;font:12px/1.45 ui-monospace,Menlo,monospace;background:rgba(0,0,0,.62);color:#b8f5b0;padding:6px 9px;border-radius:6px;white-space:pre;pointer-events:none;display:none';document.body.appendChild(perfEl);
function perfPanel(){if(perfEl.style.display==='none')return;const i=renderer.info;perfEl.textContent='FPS '+PERF.fps.toFixed(0)+'（目標 '+QUALITY.target+'）\nDraw Calls '+i.render.calls+'\n三角形 '+(i.render.triangles/1000).toFixed(0)+'k\n貼圖 '+i.memory.textures+'\n模型 '+i.memory.geometries+'\n已載入街區 '+CHUNK.loaded.size+'（顯示卡 '+CHUNK.up+' 塊）\n畫質 '+QUALITY.name+(QUALITY.mode==='auto'?'（自動）':'');}
function togglePerf(on){perfEl.style.display=(on===undefined?perfEl.style.display==='none':on)?'block':'none';try{localStorage.setItem('sc_perf',perfEl.style.display==='block'?'1':'0');}catch(_){}perfPanel();qUI();}
const qBtn=document.createElement('button');qBtn.id='qBtn';qBtn.textContent='畫質';qBtn.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9001;font:600 13px system-ui;padding:5px 12px;border-radius:14px;border:1px solid rgba(255,255,255,.35);background:rgba(20,20,28,.62);color:#fff';document.body.appendChild(qBtn);
const qMenu=document.createElement('div');qMenu.style.cssText='position:fixed;top:42px;left:50%;transform:translateX(-50%);z-index:9001;background:rgba(18,18,26,.92);color:#fff;border-radius:10px;padding:10px;display:none;font:14px system-ui;min-width:220px;text-align:center';document.body.appendChild(qMenu);
function qNote(t){const n=document.createElement('div');n.textContent=t;n.style.cssText='margin-top:8px;font-size:12px;color:#ffd27a';qMenu.appendChild(n);}
function qUI(){qBtn.textContent='畫質：'+QUALITY.name+(QUALITY.mode==='auto'?'（自動）':'');qMenu.innerHTML='';[['auto','自動'],['low','低'],['medium','中'],['high','高'],['ultra','超高']].forEach(([k,n])=>{const b=document.createElement('button');b.textContent=n;const on=QUALITY.mode===k;b.style.cssText='margin:3px;padding:7px 12px;border-radius:8px;border:1px solid #666;font:600 14px system-ui;background:'+(on?'#e8a33a':'#2a2a36')+';color:'+(on?'#111':'#fff');b.onclick=e=>{e.stopPropagation();setQualityMode(k);};qMenu.appendChild(b);});
 const t=document.createElement('button');t.textContent=(perfEl.style.display==='block'?'關閉':'開啟')+'效能面板';t.style.cssText='display:block;margin:8px auto 0;padding:6px 12px;border-radius:8px;border:1px solid #666;background:#2a2a36;color:#fff;font:13px system-ui';t.onclick=e=>{e.stopPropagation();togglePerf();};qMenu.appendChild(t);}
qBtn.onclick=e=>{e.stopPropagation();qMenu.style.display=qMenu.style.display==='none'?'block':'none';};
addEventListener('keydown',e=>{if(e.key==='F3'){e.preventDefault();togglePerf();}});
try{if(localStorage.getItem('sc_perf')==='1')perfEl.style.display='block';}catch(_){}qUI();
window.__perf={applyQuality,setQualityMode,togglePerf,CHUNK,PERF};

function applyActorBudget(level){
 if(isTouch){
   const low=level==='low', mid=level==='medium';
   NPC_RIG.max=low?5:mid?9:18;NPC_RIG.range=low?22:mid?30:42;
   CARRIG.max=low?6:mid?10:16;CARRIG.range=low?32:mid?44:62;
 }
}
