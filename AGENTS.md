# AGENTS.md — 給 Claude Code、ChatGPT Codex 等 AI 協作者

先讀 `GAME_ARCHITECTURE.md`，了解模組分工和載入流程。

**V90 起有兩個版本**
- 主線是原本的城市：`index.html` 加上 `js/01～24`。
- 真實地圖版（試做）：`real.html` 加上 `js/real/`，道路必須跟 OpenStreetMap 一致，不能自己加路。
- 每一段施工前先讀 `PROGRESS.md`。

## 工作方式

1. **只讀、只改相關模組**：例如改溪尾街的店 → 只動 `js/19-district-osm.js`；改畫質 → `js/01-engine.js`＋`js/20-performance.js`。不要重新產生整個遊戲，也不要把模組合回單一檔案。
2. **開工前**：`git pull`。
3. **收工時**：
   - 在 `CHANGELOG.md` 最上面加一行版本紀錄。
   - 改 `js/21-boot.js` 裡 `GAME_META` 的 `version`、`updated`。
   - 把 `index.html` 裡 js／css 後面的 `?v=` 數字改成新版號（避免手機讀到舊快取）。
   - commit 後 push 到 `main`（GitHub Pages 會自動更新）。
4. **全部是一般 `<script>`、共用全域變數**：
   - 新增檔案要在 `index.html` 依正確順序加 `<script src>`。
   - 如果新模組的頂層程式「一載入就呼叫」別的函式，那個函式必須在更前面的檔案裡（不同檔案之間沒有 function hoisting）。
5. **跑測試**：改完執行 `python3 tools/smoke_test.py <網址>`，確認沒有錯誤、店家數沒有變少。

## 內容規則（使用者要求）

- 照真實地圖、Google 街景做，不要自己發明奇怪的路。
- 有版權的店名改一個字、顏色不變（7-ELEVEN → 7-TEN、全家 → 全佳、中油 → 中由）。
- 店要能進去。招牌不能懸空。
- 不加 bloom、底片顆粒等濾鏡。
- 不畫真人肖像（例如選舉看板）。
- 不要刪掉既有建築、人物、車輛、道路、遊戲功能。

## 效能規則

- iPad 能不能進遊戲是第一優先：新增大量物件前先想記憶體。
  - 用 `addBox`／`tex()` 這些會自動共用的工具。
  - 不要在合併流程用 JS 陣列累積頂點。
- 會重複出現很多次的物件（例如路邊機車）用 `InstancedMesh`，或放進場景 `S` 讓 `mergeStatic` 合併。
- 會動的人物、車輛不要放進 `S`（會被合併成靜態）。
- 不要 dispose 共用的材質、貼圖；只能 dispose 自己獨有的 Geometry。
- 不要拿掉 `cullMerged`、`cullActors`、畫質系統。

## 不要動

- `people/`、`cars/` 的模型檔。
- 人物骨架系統：`RIG`、`rigBuild`、`npcRigUpdate`、`allRigTick`。
- 真車系統：`carRigUpdate`、`CARLIST`。
