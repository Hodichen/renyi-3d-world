# 三重漫遊 遊戲架構（V88 起）

Three.js r128 寫的 3D 開放世界遊戲，地點是新北市三重（仁義街、五華街、溪尾街、仁愛街一帶），照 Google 街景／OpenStreetMap 重現。

## 兩個版本（V90 起）

- **`real.html`：真實地圖版**（試做）
  - 三重＋蘆洲 1:1 OpenStreetMap 路網，目前只有地面和道路。
  - 程式在 `js/real/`：
    - `r00-road-data.js`：道路資料。
    - `r01-engine.js`：renderer、畫質、天空、時段。
    - `r02-roads.js`：路面、標線、高架、街區載入。
    - `r03-player.js`：走路、開車、相機、觸控。
    - `r04-map.js`：小地圖、全螢幕地圖。
    - `r05-main.js`：主迴圈、路燈、效能面板。
  - 樣式：`css/real.css`。
  - 座標：公尺，x 向東、z 向南（北方 = -z），原點寫在 `REAL_ROADS.origin`（緯經度）。
  - 經緯度換遊戲座標：`x=(lon-lon0)*cos(lat0)*111320`、`z=-(lat-lat0)*110574`。
  - 重新產生道路：用 OSM API（`https://api.openstreetmap.org/api/0.6/map?bbox=...`）分塊下載 xml，再執行 `python3 tools/osm_to_real.py 資料夾`。
- **`index.html`：原本的城市（主線）**
  - V1～V89 的所有內容：店家、學校、人物、車輛。
  - 街道是變形過的，跟真實座標對不上。
  - 下面的說明（js/01～24）都是指這個版本。
  - 要把店家搬到真實地圖版時，用店家的經緯度換成新座標。

## 怎麼執行

- **GitHub Pages**：<https://hodichen.github.io/renyi-3d-world/>，push 到 `main` 就會更新。
- **本機**：在專案資料夾執行 `python3 -m http.server 8000`，再開 <http://localhost:8000/>。
  - 直接點兩下 `index.html` 也開得起來，城市、商店都正常；但 `people/` 的寫實人物和 `cars/` 的真車要用網頁伺服器才讀得到。
- 不需要建置步驟（build）。所有 JS 都是一般的 `<script src>`（不是 ES module），按 `index.html` 裡的順序載入，共用全域變數。

## 檔案結構

```
index.html            只剩 HTML 骨架＋依序載入 css/ 和 js/
css/game.css          主畫面、HUD、標題畫面
css/phone.css         手機介面（App、天氣、音樂、設定）
js/01-engine.js       遊戲主程式：renderer、畫質設定 QUALITY、場景、太陽、天空、貼圖失敗備援
js/02-textures.js     貼圖與材質管理：tex()（畫布貼圖＋內容相同自動共用）、材質
js/03-building-tools.js  建築管理：addBox（同尺寸共用 Geometry）、boxR、flat、vplane、tower、hollowBox…
js/03b-pbr-materials.js  貼圖與材質管理：半寫實 PBR 建築材質 PBRMAT()（磁磚／磚／洗石／水泥／浪板／鐵窗／玻璃／不鏽鋼），程式畫的，不會載入失敗
js/04-map-roads.js    地圖管理：道路配置、街區座標常數
js/05-buildings-core.js  建築管理：仁義街兩側、集賢路、進安公園、五華國小、新北高中
js/06-chunk-loader.js 動態資源載入：mergeStatic（合併靜態網格）、Chunk Loading、LOD、NPC／車輛距離剔除
js/07-people-models.js 人物管理：Q 版人物模型（makeChibi）
js/08-vehicles.js     車輛管理：車輛、GLB 車模、路邊機車 InstancedMesh
js/09-people.js       人物管理：行人、狗、老師
js/10-school-life.js  校園作息、互動系統、操場、比賽
js/11-light-weather.js 光源與天氣系統：光暈、車燈、雨、時間（日出／白天／黃昏／夜晚）
js/12-player-input.js 玩家、鍵盤／觸控輸入、上下車
js/13-ui-hud.js       遊戲介面：HUD
js/14-update.js       每幀更新：AI 車、行人、相機
js/15-main-loop.js    主迴圈 loop()
js/16-district-school.js  建築管理：學校周邊、可進入的店（SHOPIN、商店系統）
js/17-district-wuhua.js   建築管理：五華街
js/18-district-renyi.js   建築管理：仁義街、通華街、進安街、自強路
js/19-district-osm.js     地圖＋建築：OSM 路網西側（三和路、溪尾街、仁愛街、五華街北段、捷運）、真實店家清單 NSH、BLD／PBLD（PBR 建築）、ROOM（店內）
js/19b-district-tonghua.js 建築管理：通華街南側店面
js/20-performance.js  效能管理：畫質套用、自動調整、效能監控面板、「畫質」按鈕
js/21-boot.js         啟動、GAME_META 版本資訊
js/22-phone-ui.js     手機介面、標題畫面
js/23-music.js        背景音樂（WebAudio 即時合成）
js/24-taxi.js         Taxi App 動畫
people/  cars/        寫實人物、真車模型（GLB→base64），不要改
tools/split_monolith.js  V88 把單一 index.html 拆成模組用的工具（保留做紀錄）
```

## 載入流程

1. `01`～`05`：建立 renderer、場景，蓋出主要街區（數萬個小物件）。
2. `16`～`19`：各區域的建築和店家；有些區塊放進 `window.__LATE` 晚一點執行。
3. 啟動段（在 `21-boot.js` 開頭）會依序執行：`__LATE` 的工作 → `liftSchool()` → **`mergeStatic(S)`** → 光源特效 → 後製 → `applyPreset()`。
4. `mergeStatic` 把場景 `S` 裡的靜態物件依「128m 街區 × 材質」合併：
   - 沒有貼圖的單色材質改成頂點顏色，同一街區共用一個材質。
   - 用兩趟、固定大小的 `Float32Array` 合併，處理完的原始物件立刻放掉。
5. `15-main-loop.js` 的 `loop()` 每幀更新；`cullMerged()`（在 06）每 0.25 秒管理街區。

## 動態分區載入（Chunk Loading）與 LOD

- 街區大小 128m，每個合併後的網格記在 `MERGED`，`userData.chunk` 是街區編號。
- 以相機位置計算；開車時再加上「前方約 3 秒」的預測點，前面的街區會先載入。
- **顯示**：距離小於視距 `QUALITY.view` 才畫。
- **LOD**：小零件（招牌、冷氣、窗框等平均三角形很小的網格，`userData.cls==='detail'`）只在 `QUALITY.lod` 以內顯示。遠處只畫建築外殼，走近自動恢復完整細節。
- **卸載**：超過視距再 90m，就對該網格 `geometry.dispose()`，把顯示卡記憶體還回去；走近時 three.js 會自動重新上傳。
  - 只 dispose 合併後各自獨立的 Geometry；材質、貼圖是共用的，不動。
- **NPC、車輛、路邊人物**：離太遠就用 layer 1 隱藏，數量依 `QUALITY.npc`／`QUALITY.car`。

## 畫質與效能（js/01-engine.js、js/20-performance.js）

| 等級 | 視距 | 細節距離 | 陰影 | 貼圖 | 渲染解析度上限 | NPC／車輛 |
|---|---|---|---|---|---|---|
| 低 | 170m | 70m | 關 | 0.5 | 0.75 | 35% |
| 中 | 260m | 110m | 1024 | 0.75（平板）／1 | 1.0 | 65% |
| 高 | 380m | 170m | 2048 | 1 | 1.4 | 100% |
| 超高 | 560m | 280m | 4096 | 1 | 2.0 | 100% |

- **自動**（預設）：手機、平板從「中」開始，目標 30 FPS；電腦從「高」開始，目標 60 FPS。
  - 每 3 秒量一次：低於目標的 85% 就降一級；連續 3 次高於目標的 112% 才升一級。
- 畫面上方中間的「畫質」按鈕可以選等級、開關效能面板；電腦按 **F3** 也可以開關。
- 選擇存在 `localStorage`（`sc_quality`、`sc_perf`）。
- 貼圖解析度是載入時決定的，改等級後要重新載入才會套用。
- 效能面板顯示 FPS、Draw Calls、三角形、貼圖數、模型數、已載入街區數。

## 半寫實建築（PBR，V89 試做）

- `PBLD(cx,cz,ry,w,d,floors,o)`（在 19-district-osm.js）和 `BLD` 用法相同；`BLD` 收到 `o.pbr=true` 就改用 PBR 版。
  - 目前只套用在 `PBR_PILOT` 名單（溪尾街三棟）；確認後把名單換成「全部」即可推到整張地圖。
- 材質由 `PBRMAT()` 一次建立、全城共用。平板貼圖 512、電腦 1024，低畫質再減半。
  - AO 烘進 Base Color，建築底部另加接地陰影片。
- 網址加 `?pbr=0` 就會用舊外觀，方便比較。

## 穩定性重點（不要改壞）

- **iPad 記憶體**：合併時不要再用 JS 陣列 `push` 大量數字；新增大量物件時用 `addBox`（自動共用 Geometry）。
- **貼圖**：用 `tex()` 畫，內容相同會自動共用。載入外部貼圖失敗會換成灰色備援，不會變黑。
- **Apple WebKit**：`createImageBitmap` 被關掉（V60，避免 GLB 貼圖變黑）。
- **WebGL context lost**：被系統收走時會顯示提示，點一下重新載入。
- **頂點格式**：合併網格的法線維持 Float32。V86 曾在平板改用 Int8，Metal 對齊有疑慮，V88 已改回。

## 測試

- 冒煙測試：`python3 tools/smoke_test.py http://127.0.0.1:8000/`。
  - 用 Playwright 開遊戲，檢查有沒有 JS 錯誤，並印出店家數、合併網格數、Draw Calls 等數字。


## 真實地圖版的 GLB 地圖（12/13）
- `js/real/r06-glb-map.js`：讀 `maps/manifest.json`，載入 Blender＋Blosm 匯出的 GLB。用法見 `maps/README.md`。
- 玩家／車子碰撞：`r03-player.js` 移動後呼叫 `GLBMAP.solve()`；`r05-main.js` 每幀呼叫 `GLBMAP.tick()`。
- 新 GLB 先跑 `python3 tools/glb_check.py <檔案>` 檢查。
