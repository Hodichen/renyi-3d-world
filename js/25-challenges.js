// V94 • 街區挑戰。使用主迴圈的遊戲時間，背景分頁不另外計時。
(() => {
  const css = document.createElement('style');
  css.textContent = `
  #streetBtn,#streetBook{font-family:inherit;color:#fff;background:#171829f5;border:1px solid #ffffff29;box-shadow:0 6px 24px #08092540}
  #streetBtn{position:fixed;left:12px;top:calc(201px + env(safe-area-inset-top));z-index:10;cursor:pointer;border-radius:12px;text-align:left;padding:9px 13px;font-size:14px;font-weight:800;font-variant-numeric:tabular-nums;border-left:4px solid #ff83ad}
  #streetBtn b{color:#ffe087} #streetBtn small{display:block;margin-top:3px}
  #streetBtn i{display:inline-block;color:#5af2cf;font-style:normal;font-size:18px}
  #streetBtn progress{display:block;width:100%;height:6px;accent-color:#5af2cf;margin-top:5px}
  @media(max-width:760px){#streetBtn{top:calc(171px + env(safe-area-inset-top));font-size:12px;padding:7px 9px}}
  @media(max-height:520px){#streetBtn{top:auto;left:50%;transform:translateX(-50%);bottom:9px;font-size:12px}}
  #streetBook{margin:auto;padding:20px;width:min(410px,93vw);max-height:88dvh;border-radius:22px;box-sizing:border-box;touch-action:pan-y;overscroll-behavior:contain}
  #streetBook::backdrop{background:#0c0b21aa}
  #streetBook h2{margin:3px 0 12px;font-size:24px}
  #streetBook small{color:#ffa5c2;font-weight:800;letter-spacing:2px}
  #streetBook section{border:1px solid #ffffff22;border-radius:15px;padding:14px;margin-top:10px;background:#ffffff08}
  #streetBook strong{font-size:18px}
  #streetBook p{color:#d7d9ea;font-size:14px;line-height:1.6;margin:7px 0 12px}
  #streetBook button{cursor:pointer;border:none;border-radius:10px;background:#ff94b6;color:#20192b;font-family:inherit;font-size:15px;font-weight:800;padding:10px;width:100%}
  #streetBook section+section button{background:#66e5c8}
  #streetBook .back{background:transparent;color:#fff;margin-top:8px}
  #streetBook .stamp{display:inline-block;padding:4px 7px;margin:3px;border:1px dashed #85859b;border-radius:6px;font-size:13px}
  #streetBook .got{color:#62edca;border:1px solid;transform:rotate(-4deg)}
  `;
  document.head.append(css);
  const hud = document.createElement('button'), book = document.createElement('dialog');
  hud.id = 'streetBtn';
  hud.hidden = true;
  book.id = 'streetBook';
  book.setAttribute('aria-label','街區挑戰');
  document.body.append(hud,book);
  const stops = [[0,'仁義街南段'],[2,'進安公園'],[5,'五華國小操場'],[12,'綜合球場'],[17,'老瀨茶棧'],[19,'碧華國小']];
  const key = 'renyi.street.v1';
  let best = 0, stamps = 0, stored = true;
  try {
    const save = JSON.parse(localStorage.getItem(key) || '{}');
    if (Number.isFinite(save.best) && save.best > 0) best = save.best;
    stamps = save.stamps & 63;
  } catch { stored = false; }
  function persist() {
    try { localStorage.setItem(key,JSON.stringify({best,stamps})); }
    catch { stored = false; }
  }
  const count = () => stops.filter((_,i) => stamps & (1<<i)).length;
  const record = () => best ? best.toFixed(2)+' 秒' : '尚未完賽';
  let race = null, target = -1, refresh = 0, message = '', until = 0;
  const busy = () => !started || DESIGN || AIM || BATTLE || window.__TAXI || PL.sit;

  // 獨立的視覺標記，重用幾何與材質，不加入碰撞或車流。
  const lane = new THREE.Group(), beacon = new THREE.Group();
  scene.add(lane,beacon);
  lane.visible = beacon.visible = false;
  const mint = 0x57ffda, gold = 0xffd45b, pink = 0xff719e;
  function mesh(group,geometry,color,x,y,z) {
    const obj = new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({color}));
    obj.position.set(x,y,z);
    group.add(obj);
    return obj;
  }
  const ring = mesh(beacon,new THREE.RingGeometry(2.5,2.8,48),mint,0,.06,0);
  ring.rotation.x = -Math.PI/2;
  const gem = mesh(beacon,new THREE.OctahedronGeometry(.8),gold,0,3,0);
  const line = new THREE.BoxGeometry(3.6,.05,.32);
  const gates = [25,50,75,100].map(m => {
    const z = 150-m, y = groundY(10.5,z);
    const g = new THREE.Group();
    g.position.set(10.5,y,z);
    lane.add(g);
    mesh(g,line,m===100?mint:gold,0,.06,0);
    if(m!==100) mesh(g,line,mint,0,.06,2.3);
    if(m!==100) mesh(g,new THREE.BoxGeometry(3.6,.14,.12),pink,0,.46,0);
    for(const side of [-1,1]) mesh(g,new THREE.BoxGeometry(.1,m===100?6:1,.1),mint,1.8*side,m===100?3:.5,0);
    return g;
  });
  function clear() {
    race = null;
    target = -1;
    lane.visible = beacon.visible = false;
    refresh = until = 0;
  }
  function flash(text) {
    message = text;
    until = time+2;
    refresh = 0;
  }
  function startRace() {
    if(busy() || PL.veh) return flash('請先下車或結束互動');
    clear();
    teleport(0);
    PL.vel = {x:0,z:0};
    PL.onGround = true;
    lookTimer = 0;
    race = {elapsed:0, distance:0, next:0, jumps:0};
    lane.visible = true;
    gates.forEach(g => g.visible = true);
  }
  function track(i) {
    clear();
    target = i;
    const [x,z] = TP[stops[i][0]];
    beacon.position.set(x,groundY(x,z),z);
    beacon.visible = true;
  }
  function menu(result='') {
    if(book.open || busy()) return;
    const list = stops.map((s,i)=>`<span class="stamp ${stamps & (1<<i)?'got':''}">${stamps & (1<<i)?'✓ ':''}${s[1]}</span>`).join('');
    book.innerHTML = `<small>三重漫遊　/　街區挑戰</small><h2>${result || '今天想去哪裡？'}</h2>
      <section><strong>街機破壞模式</strong>
      <p>1～3 切換武器，F 施放，Esc 退出。面向大樓使用衝擊波或重力球，耐久歸零時上層會崩落。退出自動復原。</p>
      <button data-go="arena">前往仁義街體驗區 →</button>
      <button class="back" data-go="here">在原地開啟</button></section>
      <section><strong>仁義街　100 m 跨欄</strong>
      <p>個人最佳　${record()}<br>移至起點，向前就開始計時。按住 Shift 或點「跑」，踩到薄荷綠線就按空白鍵或「跳」，跨過粉紅欄。每漏一欄加 2 秒，完賽 10～25 EXP。</p>
      <button data-go="race">${PL.veh?'下車後才能參賽':race||result?'再跑一次':'前往起點'} →</button></section>
      <section><strong>三重集章　${count()} / 6</strong>
      <p>走路、搭 Taxi 或騎車都可以。靠近金色標記 6 公尺內自動蓋章。每站 10 EXP，集滿再加 40。</p>
      <div style="margin-bottom:10px">${list}</div>
      ${stamps===63?'<strong>全數達成！三重在地通</strong>':'<button data-go="tour">'+(target>=0?'改追蹤下一站':stamps?'繼續集章':'開始集章')+' →</button>'}</section>
      ${race||target>=0?'<button class="back" data-go="end">退出目前挑戰</button>':''}
      <button class="back" data-go="close">${race||target>=0?'繼續挑戰':'回到街上'}</button>
      ${stored?'':'<p>瀏覽器無法存檔，本次紀錄僅保留到離開。</p>'}`;
    book.querySelector('[data-go=race]').disabled = !!PL.veh;
    for(const k in keys) keys[k] = false;
    joy.x = joy.y = 0;
    if(race && PL.vel) PL.vel.x = PL.vel.z = 0;
    for(const btn of book.querySelectorAll('[data-go=arena],[data-go=here]'))btn.disabled=!!PL.veh;
    book.showModal();book.scrollTop=0;
  }
  book.onclick = e => {
    const action = e.target.dataset.go;
    if(!action) return;
    book.close();
    if(action==='here'||action==='arena'){
      clear();Arcade.enter(action==='arena');
    }
    if((action==='race'||action==='tour')&&Arcade.active)Arcade.exit();
    if(action==='race') startRace();
    if(action==='end') clear();
    if(action==='tour') {
      for(let n=1;n<=6;n++) {
        const i = (target+n)%6;
        if(!(stamps & (1<<i))) { track(i); break; }
      }
    }
    cv.focus();
  };
  hud.onclick = () => menu();
  window.addEventListener('keydown',e => {
    if(e.code==='KeyJ' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if(book.open) book.close(); else menu();
    }
    if(book.open) e.stopImmediatePropagation();
  },true);

  function run(dt) {
    const r = race, p = PL.pos, distance = 150-p.z;
    if(busy() || PL.veh || Math.abs(p.x-10.5)>1.8 || distance < -2 || Math.abs(distance-r.distance)>2) {
      clear();
      return flash('離開賽道，點此重跑');
    }
    if(distance>0 || r.elapsed) r.elapsed+=dt;
    r.distance=distance;
    if(distance < 25*(r.next+1)) return;
    gates[r.next++].visible=false;
    if(r.next<=3) {
      if(!PL.onGround && p.y-groundY(p.x,p.z)>.45) {
        r.jumps++;
        flash('漂亮！跨欄成功');
      } else flash('碰欄　+2 秒');
      return;
    }
    const penalty = 2*(3-r.jumps);
    const score = +(r.elapsed+penalty).toFixed(2);
    const pb = !best || score<best;
    if(pb) { best=score; persist(); }
    clear();
    gainExp(10+5*r.jumps,'百米跨欄');
    menu(`${pb?'新紀錄！':'完賽！'}${score.toFixed(2)} 秒<br><small>跨過 ${r.jumps} 欄　｜　含罰秒 +${penalty}</small>`);
  }
  function collect() {
    const name = stops[target][1];
    stamps |= 1<<target;
    persist();
    clear();
    gainExp(stamps===63?50:10,name);
    if(stamps===63) return menu('六站集滿！三重在地通');
    track(stops.findIndex((_,i)=>!(stamps & (1<<i))));
    flash('✓ '+name+'　已蓋章');
  }
  function label() {
    const tip = time<until ? message : '';
    if(race) {
      const left = 25*(race.next+1)-race.distance;
      const hint = !race.elapsed?'向前起跑 ↑':race.next===3?'終點':left<=2.7?'現在跳！':'下一欄';
      return `<b>${race.elapsed.toFixed(2)} 秒</b>　${race.jumps}/3 欄<small>${tip || hint+' '+Math.ceil(left)+' m'}</small><progress max="100" value="${Math.max(0,race.distance)}"></progress>`;
    }
    if(target>=0) {
      const dx = beacon.position.x-PL.pos.x, dz = beacon.position.z-PL.pos.z;
      const angle = Math.atan2(dx,-dz)+camYaw;
      return `<i style="transform:rotate(${angle}rad)">↑</i> ${stops[target][1]}<small>${tip || Math.ceil(Math.hypot(dx,dz))+' m　集章 '+count()+'/6'}</small>`;
    }
    return tip || '<b>◆</b> 街區挑戰　J';
  }
  let previous = '';
  window.__TICKS.push((dt,t) => {
    if(race && !book.open) run(dt);
    const hidden = !!busy() || book.open;
    if(hidden!==hud.hidden) hud.hidden = hidden;
    if(hud.hidden) return;
    if(target>=0) {
      gem.rotation.y+=dt*2;
      gem.position.y=3+Math.sin(t*3)*.3;
      const a=beacon.position, p=PL.pos;
      if(Math.abs(a.y-p.y)<3 && Math.hypot(a.x-p.x,a.z-p.z)<=6) collect();
    }
    if(t>=refresh) {
      const value = label();
      if(previous!==value) hud.innerHTML = previous = value;
      refresh=t+(race ? .05 : target>=0 ? .12 : .5);
    }
  });
})();
