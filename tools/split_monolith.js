const fs=require('fs');const acorn=require('acorn');const walk=require('acorn-walk');
const SRC=process.argv[2],OUT=process.argv[3],DRY=process.argv[4]==='dry';
const html=fs.readFileSync(SRC,'utf8');
// main inline script: the first <script> without src after three.js
const tagRe=/<script>([\s\S]*?)<\/script>/g;let m,main=null;
while((m=tagRe.exec(html))){if(m[1].includes('const renderer=new THREE.WebGLRenderer')){main={start:m.index,end:m.index+m[0].length,code:m[1],codeStart:m.index+8};break;}}
const code=main.code;
const ast=acorn.parse(code,{ecmaVersion:2022,sourceType:'script',locations:true});
const body=ast.body;
const lineOff=[0];for(let i=0;i<code.length;i++)if(code[i]==='\n')lineOff.push(i+1);
const markers=[
 ['01-engine.js','遊戲主程式：renderer、畫質設定、場景、太陽與天空',null],
 ['02-textures.js','貼圖與材質管理：tex()、材質快取、貼圖去重','//  材質與貼圖'],
 ['03-building-tools.js','建築管理：addBox / tower / hollowBox 等建築工具','//  世界建構工具'],
 ['04-map-roads.js','地圖管理：道路配置、街區常數','//  道路配置'],
 ['05-buildings-core.js','建築管理：仁義街兩側、集賢路、進安公園、五華國小、新北高中','//  左側：公寓與巷弄'],
 ['06-chunk-loader.js','動態資源載入：靜態網格合併、Chunk Loading、LOD、NPC/車輛距離剔除','//  合併靜態網格'],
 ['07-people-models.js','人物管理：Q 版人物模型','//  精細體素人物'],
 ['08-vehicles.js','車輛管理：車輛、GLB 車模、交通','//  車輛\n'],
 ['09-people.js','人物管理：行人、狗、老師','//  行人\n'],
 ['10-school-life.js','遊戲內容：互動系統、校園作息、操場、比賽','//  互動系統'],
 ['11-light-weather.js','光源與天氣系統：光暈、車燈、雨、時間與天氣','//  光源視覺'],
 ['12-player-input.js','玩家與輸入：玩家、鍵盤／觸控、上下車','//  玩家\n'],
 ['13-ui-hud.js','遊戲介面：HUD','//  HUD'],
 ['14-update.js','遊戲主程式：AI、行人、相機每幀更新','//  更新\n'],
 ['15-main-loop.js','遊戲主程式：主迴圈','//  主迴圈'],
 ['16-district-school.js','建築管理：學校周邊、店家室內','function louvers('],
 ['17-district-wuhua.js','建築管理：五華街（照街景）','// ===== V61：五華街'],
 ['18-district-renyi.js','建築管理：仁義街、通華街、進安街、自強路','{const cx=38.5,cz=-151.5'],
 ['19-district-osm.js','地圖管理＋建築管理：OSM 路網西側（三和路、溪尾街、仁愛街、五華街北段、捷運）','// ===== V78：照 OpenStreetMap'],
 ['20-performance.js','效能管理：畫質套用、自動調整、效能監控面板','/* ===== V88 效能管理：套用畫質'],
 ['21-boot.js','遊戲主程式：啟動、版本資訊',null],
];
// boundary offsets
const bounds=[0];
for(let i=1;i<markers.length;i++){let off;
 if(markers[i][2]===null){ // boot: last top-level 'requestAnimationFrame(loop);'
   off=code.lastIndexOf('\nrequestAnimationFrame(loop);')+1;}
 else{off=code.indexOf(markers[i][2]);if(off<0)throw 'marker '+markers[i][2];off=code.lastIndexOf('\n',off)+1;
   // include preceding comment header lines (// ===== line)
   const prevLineStart=code.lastIndexOf('\n',off-2)+1;if(code.slice(prevLineStart,off).startsWith('// ====='))off=prevLineStart;}
 // ensure no top-level statement spans the boundary
 for(const st of body){if(st.start<off&&st.end>off)throw 'boundary inside statement '+markers[i][0]+' line '+st.loc.start.line;}
 bounds.push(off);}
bounds.push(code.length);
for(let i=1;i<bounds.length;i++)if(bounds[i]<bounds[i-1])throw 'order '+markers[i][0];
const modOf=pos=>{for(let i=0;i<markers.length;i++)if(pos>=bounds[i]&&pos<bounds[i+1])return i;};
// top-level function declarations
const fdecl={};for(const st of body)if(st.type==='FunctionDeclaration')fdecl[st.id.name]={st,mod:modOf(st.start)};
// identifiers used, per statement
const idsOf=node=>{const s=new Set();walk.full(node,n=>{if(n.type==='Identifier')s.add(n.name);});return s;};
let moved=[];
for(let iter=0;iter<20;iter++){let changed=false;
 // effective module of each function (may have been moved)
 for(const st of body){if(st.type==='FunctionDeclaration')continue;const mi=modOf(st.start);
   // closure: ids + bodies of called top-level functions
   const seen=new Set();const stack=[...idsOf(st)];
   while(stack.length){const id=stack.pop();if(seen.has(id))continue;seen.add(id);const f=fdecl[id];if(f){if(f.mod>mi){f.mod=mi;moved.push([id,mi]);changed=true;}for(const x of idsOf(f.st.body))stack.push(x);}}}
 if(!changed)break;}
const mv=new Set(Object.keys(fdecl).filter(k=>fdecl[k].mod!==modOf(fdecl[k].st.start)));
console.error('functions moved earlier:',mv.size,[...mv].slice(0,40).join(','));
if(DRY)process.exit(0);
// build module texts
const parts=markers.map(()=>[]);
let cur=0;
for(let i=0;i<markers.length;i++){let s=bounds[i],e=bounds[i+1];let txt='';let p=s;
 for(const st of body){if(st.start>=s&&st.end<=e&&st.type==='FunctionDeclaration'&&mv.has(st.id.name)){txt+=code.slice(p,st.start);p=st.end;}}
 txt+=code.slice(p,e);parts[i].push(txt);}
for(const k of mv){const f=fdecl[k];parts[f.mod].unshift('/* （原本在 '+markers[modOf(f.st.start)][0]+'，因為載入時就會被前面的程式呼叫，所以移到這裡） */\n'+code.slice(f.st.start,f.st.end)+'\n');}
fs.mkdirSync(OUT+'/js',{recursive:true});
const tags=[];
markers.forEach(([f,desc],i)=>{const t='/* 三重漫遊 — '+f+'\n * '+desc+'\n * 全部模組都是一般 <script>（不是 ES module），共用全域變數；載入順序寫在 index.html。\n */\n'+parts[i].join('');fs.writeFileSync(OUT+'/js/'+f,t);tags.push('<script src="js/'+f+'"></script>');});
let newHtml=html.slice(0,main.start)+tags.join('\n')+html.slice(main.end);
// 其他內嵌 script / style 也搬出去
const extra=[['22-phone-ui.js','遊戲介面：手機（App、設定）、標題畫面','isTouch'],['23-music.js','遊戲介面：背景音樂（WebAudio 合成）','V79：遊戲背景音樂'],['24-taxi.js','遊戲介面：Taxi App 計程車動畫','Taxi App']];
newHtml=newHtml.replace(/<script>([\s\S]*?)<\/script>/g,(all,c)=>{const e=extra.find(x=>c.includes(x[2]));if(!e){console.error('unmatched inline script kept');return all;}fs.writeFileSync(OUT+'/js/'+e[0],'/* 三重漫遊 — '+e[0]+'\n * '+e[1]+'\n */\n'+c);return '<script src="js/'+e[0]+'"></script>';});
fs.mkdirSync(OUT+'/css',{recursive:true});let si=0;const cssn=['game.css','phone.css'];
newHtml=newHtml.replace(/<style>([\s\S]*?)<\/style>/g,(all,c)=>{const n=cssn[si++]||('extra'+si+'.css');fs.writeFileSync(OUT+'/css/'+n,c);return '<link rel="stylesheet" href="css/'+n+'">';});
fs.writeFileSync(OUT+'/index.html',newHtml);
console.error('ok',markers.length,'modules');
