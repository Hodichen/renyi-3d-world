/* 三重漫遊 — 23-music.js
 * 遊戲介面：背景音樂（WebAudio 合成）
 */

// V79：遊戲背景音樂（WebAudio 即時合成，5 首原創曲，依時間／天氣自動換，手機「音樂」App 可選歌）
(function(){
 const N=n=>440*Math.pow(2,(n-69)/12);
 const NM={C:0,'C#':1,Db:1,D:2,'D#':3,Eb:3,E:4,F:5,'F#':6,Gb:6,G:7,'G#':8,Ab:8,A:9,'A#':10,Bb:10,B:11};
 const Q={maj7:[0,4,7,11],m7:[0,3,7,10],'7':[0,4,7,10],maj:[0,4,7],m:[0,3,7],m9:[0,3,7,10,14],add9:[0,4,7,14],sus4:[0,5,7],'6':[0,4,7,9],m6:[0,3,7,9]};
 const CH=s=>{const m=s.match(/^([A-G][b#]?)(.*)$/);return{root:NM[m[1]],q:Q[m[2]||'maj']};};
 // 曲目
 const TR=[
  {name:'仁義街的午後',sub:'Lo-fi・白天',bpm:80,swing:0.18,key:0,ch:['Fmaj7','Em7','Dm7','Cmaj7','Fmaj7','Em7','Dm7','G7'],scale:[0,2,4,7,9],lead:'keys',drum:'lofi',bass:'soft',pad:'warm',seed:3},
  {name:'五華街小吃攤',sub:'台味・熱鬧',bpm:100,swing:0.0,key:0,ch:['C','Am','F','G','C','Am','Dm','G'],scale:[0,2,4,7,9],lead:'pluck',drum:'folk',bass:'walk',pad:'none',seed:11},
  {name:'黃昏的三和路',sub:'City Pop・黃昏',bpm:108,swing:0.08,key:-1,ch:['Dbmaj7','C7','Fm7','Ebm7','Dbmaj7','C7','Fm7','Bbm7'],scale:[0,2,3,5,7,10],lead:'bell',drum:'pop',bass:'funk',pad:'string',seed:7},
  {name:'下雨的巷子',sub:'鋼琴・雨天',bpm:68,swing:0.0,key:0,ch:['Am','F','C','G','Am','F','Dm','E'],scale:[0,2,3,5,7,8,10],lead:'piano',drum:'none',bass:'long',pad:'soft',seed:5},
  {name:'深夜的捷運站',sub:'Synthwave・夜晚',bpm:96,swing:0.0,key:-3,ch:['Am','F','C','G','Am','F','C','E'],scale:[0,2,3,5,7,8,10],lead:'saw',drum:'synth',bass:'pulse',pad:'saw',seed:19},
 ];
 const S={ctx:null,master:null,comp:null,rev:null,on:false,auto:true,cur:-1,want:-1,vol:0.5,step:0,next:0,timer:null,fade:null,mel:null,lastPick:0};
 window.BGM=S;S.tracks=TR;
 const rng=seed=>{let s=seed*9301+49297;return()=>{s=(s*9301+49297)%233280;return s/233280;};};
 function ensure(){if(S.ctx)return true;const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return false;
  const c=new Ctx();S.ctx=c;const m=c.createGain();m.gain.value=0;const comp=c.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=3;m.connect(comp);comp.connect(c.destination);S.master=m;S.comp=comp;
  // 殘響
  const len=c.sampleRate*2.2,buf=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6);}
  const cv=c.createConvolver();cv.buffer=buf;const rg=c.createGain();rg.gain.value=0.28;cv.connect(rg);rg.connect(m);S.rev=cv;
  const nb=c.createBuffer(1,c.sampleRate,c.sampleRate);const nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;S.noise=nb;return true;}
 // ---- 樂器 ----
 function voice(t,f,dur,o){const c=S.ctx;const g=c.createGain();const a=o.a||0.01,r=o.r||0.2,v=o.v||0.2;
  g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.dec)g.gain.exponentialRampToValueAtTime(Math.max(0.0002,v*o.dec),t+a+o.dt);g.gain.setValueAtTime(o.dec?Math.max(0.0002,v*o.dec):v,t+Math.max(a+(o.dt||0),dur));g.gain.exponentialRampToValueAtTime(0.0001,t+dur+r);
  let out=g;if(o.lp){const fl=c.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(o.lp,t);if(o.lpEnd)fl.frequency.exponentialRampToValueAtTime(o.lpEnd,t+dur+r);fl.Q.value=o.q||0.7;g.connect(fl);out=fl;}
  const dst=c.createGain();dst.gain.value=1;out.connect(dst);dst.connect(S.master);if(o.rev){const s=c.createGain();s.gain.value=o.rev;out.connect(s);s.connect(S.rev);}
  for(const[type,mul,det,vol]of o.osc){const os=c.createOscillator();os.type=type;os.frequency.setValueAtTime(f*mul,t);if(det)os.detune.value=det;if(o.vib){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=o.vib[0];lg.gain.value=o.vib[1];l.connect(lg);lg.connect(os.detune);l.start(t);l.stop(t+dur+r+0.05);}
   const og=c.createGain();og.gain.value=vol===undefined?1:vol;os.connect(og);og.connect(g);os.start(t);os.stop(t+dur+r+0.05);}}
 const INS={
  keys:(t,f,d,v)=>voice(t,f,d,{osc:[['sine',1,0,1],['triangle',2,4,0.18],['sine',3,-3,0.06]],a:0.006,r:0.5,v:v*0.32,dec:0.45,dt:0.6,lp:3200,rev:0.5,vib:[5,6]}),
  pluck:(t,f,d,v)=>voice(t,f,Math.min(d,0.25),{osc:[['triangle',1,0,1],['square',2,6,0.12]],a:0.003,r:0.35,v:v*0.3,dec:0.2,dt:0.12,lp:4200,lpEnd:900,rev:0.25}),
  bell:(t,f,d,v)=>voice(t,f,d,{osc:[['sine',1,0,1],['sine',2.01,0,0.4],['sine',3.98,0,0.15]],a:0.004,r:0.7,v:v*0.26,dec:0.3,dt:0.35,rev:0.6}),
  piano:(t,f,d,v)=>voice(t,f,d,{osc:[['triangle',1,0,1],['sine',2,3,0.3],['sine',0.5,0,0.2]],a:0.004,r:1.2,v:v*0.3,dec:0.25,dt:0.8,lp:2600,lpEnd:700,rev:0.7}),
  saw:(t,f,d,v)=>voice(t,f,d,{osc:[['sawtooth',1,-7,0.6],['sawtooth',1,7,0.6]],a:0.02,r:0.3,v:v*0.14,lp:2400,q:3,rev:0.45,vib:[5.5,8]}),
 };
 const PAD={warm:(t,f,d)=>voice(t,f,d,{osc:[['triangle',1,-5,1],['sine',1,5,1]],a:0.6,r:1.0,v:0.045,lp:1200,rev:0.6}),
  string:(t,f,d)=>voice(t,f,d,{osc:[['sawtooth',1,-8,0.5],['sawtooth',1,8,0.5]],a:0.4,r:0.8,v:0.03,lp:1600,rev:0.7}),
  soft:(t,f,d)=>voice(t,f,d,{osc:[['sine',1,0,1],['triangle',2,0,0.15]],a:1.0,r:1.6,v:0.04,rev:0.8}),
  saw:(t,f,d)=>voice(t,f,d,{osc:[['sawtooth',1,-10,0.5],['sawtooth',1,10,0.5],['square',0.5,0,0.2]],a:0.3,r:0.6,v:0.03,lp:900,q:2,rev:0.5}),none:()=>{}};
 const BASS=(t,f,d,kind)=>{const o={soft:{osc:[['sine',1,0,1],['triangle',2,0,0.12]],v:0.2,lp:500},walk:{osc:[['triangle',1,0,1]],v:0.22,lp:900},funk:{osc:[['square',1,0,0.5],['sine',1,0,1]],v:0.16,lp:700,lpEnd:240,q:4},long:{osc:[['sine',1,0,1]],v:0.16,lp:400},pulse:{osc:[['sawtooth',1,0,0.6],['square',0.5,0,0.4]],v:0.12,lp:600,q:5}}[kind];voice(t,f,d,Object.assign({a:0.008,r:0.12},o));};
 function noiseHit(t,dur,type,freq,v,q){const c=S.ctx;const s=c.createBufferSource();s.buffer=S.noise;const f=c.createBiquadFilter();f.type=type;f.frequency.value=freq;if(q)f.Q.value=q;const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);s.connect(f);f.connect(g);g.connect(S.master);s.start(t);s.stop(t+dur+0.02);}
 function kick(t,v=0.7){const c=S.ctx;const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+0.16);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(0.0001,t+0.32);o.connect(g);g.connect(S.master);o.start(t);o.stop(t+0.35);}
 const snare=(t,v=0.35)=>{noiseHit(t,0.18,'bandpass',1800,v,0.8);voice(t,190,0.05,{osc:[['triangle',1,0,1]],a:0.002,r:0.08,v:v*0.4});};
 const hat=(t,v=0.12,open)=>noiseHit(t,open?0.22:0.05,'highpass',7500,v);
 const wood=(t,f,v=0.25)=>voice(t,f,0.03,{osc:[['sine',1,0,1],['sine',2.7,0,0.3]],a:0.001,r:0.08,v});
 // ---- 旋律產生：每首有自己的 2 小節動機，依和弦變化 ----
 function makeMel(tr){const r=rng(tr.seed);const pat=[];for(let b=0;b<4;b++){const bar=[];for(let i=0;i<16;i++){const on=(i%4===0&&r()<0.75)||(i%2===0&&r()<0.35)||r()<0.08;bar.push(on?{deg:Math.floor(r()*5)-1,len:r()<0.3?4:r()<0.5?2:1}:null);}pat.push(bar);}return pat;}
 function step(n,t){const tr=TR[S.cur];if(!tr)return;const spb=60/tr.bpm/4;const bar=Math.floor(n/16),i=n%16;const ch=CH(tr.ch[bar%tr.ch.length]);const root=48+tr.key+ch.root;const sect=Math.floor(bar/8)%4;
  // 和弦墊音
  if(i===0){PAD[tr.pad](t,0,spb*16);for(const iv of ch.q.slice(0,4))PAD[tr.pad](t,N(root+12+iv),spb*15.5);
   if(tr.lead==='piano'||tr.lead==='keys'){for(const[k,iv]of ch.q.slice(0,4).entries())INS[tr.lead](t+k*0.018,N(root+12+iv),spb*6,0.55);}}
  if(tr.lead==='piano'&&(i===8)){for(const[k,iv]of ch.q.slice(0,3).entries())INS.piano(t+k*0.02,N(root+12+iv),spb*6,0.4);}
  if(tr.lead==='pluck'&&i%4===2){for(const iv of ch.q.slice(0,3))INS.pluck(t,N(root+12+iv),spb,0.35);}
  if(tr.lead==='saw'&&i%2===0){const arp=[0,1,2,1,3,2,1,2];const iv=ch.q[arp[(i/2)%8]%ch.q.length];INS.bell(t,N(root+24+iv),spb*1.5,0.35);}
  if(tr.lead==='bell'&&(i===6||i===14)){for(const iv of ch.q.slice(0,4))voice(t,N(root+12+iv),spb*1.5,{osc:[['sawtooth',1,0,0.4],['square',1,6,0.3]],a:0.005,r:0.1,v:0.035,lp:2200,rev:0.3});}
  // 貝斯
  const bp={soft:[0,10],walk:[0,4,8,12],funk:[0,3,6,10,11,14],long:[0],pulse:[0,2,4,6,8,10,12,14]}[tr.bass];
  if(bp.includes(i)){let iv=0;if(tr.bass==='walk')iv=[0,ch.q[1],ch.q[2],ch.q[1]][i/4];if(tr.bass==='funk')iv=[0,0,12,0,7,10][bp.indexOf(i)]||0;BASS(t,N(root-12+iv),tr.bass==='long'?spb*15:tr.bass==='pulse'?spb*1.2:spb*(tr.bass==='soft'?6:2),tr.bass);}
  // 鼓
  const sw=(i%2===1)?spb*tr.swing:0;const tt=t+sw;const fill=sect>0||bar%8>=1;
  if(tr.drum==='lofi'){if(i===0||i===10&&bar%2)kick(tt,0.55);if(i===4||i===12)snare(tt,0.22);if(i%2===0)hat(tt,0.06+(i%4?0:0.03));noiseHit(tt,0.04,'bandpass',3000,0.008);}
  else if(tr.drum==='folk'){if(i%4===0)kick(tt,0.4);if(i%4===2)wood(tt,820,0.18);if(i===12)wood(tt,620,0.2);if(i%2===1&&fill)hat(tt,0.04);}
  else if(tr.drum==='pop'){if(i===0||i===8||i===11)kick(tt,0.6);if(i===4||i===12)snare(tt,0.3);if(i%2===0)hat(tt,0.07);if(i===14)hat(tt,0.08,true);}
  else if(tr.drum==='synth'){if(i%4===0)kick(tt,0.65);if(i===4||i===12)snare(tt,0.28);hat(tt,i%2?0.05:0.08);}
  // 旋律（第 2、3 段才出來，聽起來有起伏）
  if(sect===1||sect===2||tr.lead==='pluck'){const pat=S.mel[bar%4];const nt=pat[i];if(nt){const sc=tr.scale;const base=root+24;let deg=((nt.deg+(bar%2?1:0))%sc.length+sc.length)%sc.length;const f=N(base+sc[deg]-(ch.root%12>6?12:0));const ins=tr.lead==='saw'?'saw':tr.lead==='piano'?'piano':tr.lead==='pluck'?'pluck':tr.lead==='bell'?'bell':'keys';INS[ins](tt,f,spb*nt.len*1.1,sect===2?0.8:0.6);}}}
 function sched(){if(!S.on||!S.ctx)return;const tr=TR[S.cur];const spb=60/tr.bpm/4;while(S.next<S.ctx.currentTime+0.25){step(S.step++,S.next);S.next+=spb;}}
 function setTrack(i){if(i===S.cur)return;const go=()=>{S.cur=i;S.step=0;S.mel=makeMel(TR[i]);S.next=S.ctx.currentTime+0.08;S.master.gain.cancelScheduledValues(S.ctx.currentTime);S.master.gain.setTargetAtTime(S.vol,S.ctx.currentTime,0.6);
   const el=document.getElementById('bgmNow');if(el){el.innerHTML='🎵 <b>'+TR[i].name+'</b> <small>'+TR[i].sub+'</small>';el.classList.add('on');clearTimeout(el.__t);el.__t=setTimeout(()=>el.classList.remove('on'),3500);}};
  if(S.cur<0){go();return;}S.master.gain.setTargetAtTime(0.0001,S.ctx.currentTime,0.4);clearTimeout(S.fade);const keep=S.cur;S.cur=keep;S.fade=setTimeout(go,1300);}
 function autoPick(){try{if(typeof ST==='undefined')return 0;if(ST.rain)return 3;if(ST.tod==='night')return 4;if(ST.tod==='dusk')return 2;const x=PL.pos.x;return x<-345||PL.pos.z<-398?1:0;}catch(e){return 0;}}
 S.start=function(i){if(!ensure())return;S.ctx.resume&&S.ctx.resume().catch(()=>{});S.on=true;if(i!==undefined&&i!==null){S.auto=false;setTrack(i);}else{S.auto=true;setTrack(autoPick());}
  if(!S.timer)S.timer=setInterval(()=>{sched();if(S.auto&&S.on&&performance.now()-S.lastPick>4000){S.lastPick=performance.now();const w=autoPick();if(w!==S.cur&&!S.fade_)setTrack(w);}},60);save();};
 S.stop=function(){if(!S.ctx)return;S.on=false;S.master.gain.setTargetAtTime(0.0001,S.ctx.currentTime,0.25);save();};
 S.toggle=function(){S.on?S.stop():S.start(S.auto?null:S.cur);};
 S.next_=function(){S.start((Math.max(0,S.cur)+1)%TR.length);};
 S.setVol=function(v){S.vol=Math.max(0,Math.min(1,v));if(S.ctx&&S.on)S.master.gain.setTargetAtTime(S.vol,S.ctx.currentTime,0.1);save();};
 function save(){try{localStorage.setItem('bgm',JSON.stringify({on:S.on,auto:S.auto,cur:S.cur,vol:S.vol}));}catch(e){}}
 try{const o=JSON.parse(localStorage.getItem('bgm')||'null');if(o){S.vol=o.vol??0.5;S.pref=o;}}catch(e){}
 // 背景分頁時暫停
 document.addEventListener('visibilitychange',()=>{if(!S.ctx)return;if(document.hidden)S.ctx.suspend&&S.ctx.suspend();else if(S.on)S.ctx.resume&&S.ctx.resume();});
 // 開始漫遊就播
 const st=document.getElementById('ttStart');if(st)st.addEventListener('click',()=>{const p=S.pref;if(p&&p.on===false)return;S.start(p&&!p.auto&&p.cur>=0?p.cur:null);});
 const dz=document.getElementById('ttDay');if(dz)dz.addEventListener('click',()=>{const p=S.pref;if(p&&p.on===false)return;S.start(null);});
})();
