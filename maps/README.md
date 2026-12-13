# maps/ — Blosm GLB 地圖

真實地圖版（`real.html`）會讀 `maps/manifest.json`，照清單載入 GLB。

## 加一塊地圖

1. Blender 4.5 ＋ Blosm 2.9 匯入，記下 Blosm 的中心緯度、經度（Blosm 面板裡的 lat／lon）。
2. 匯出 glTF Binary（.glb）：+Y Up（預設）、勾「套用修改器」。可選 Draco 壓縮，或之後用 gltfpack 壓縮。
3. 檔案放進 `maps/`，例如 `maps/sanchong_01.glb`。建議一塊 ≤ 1 km²、≤ 10 MB，貼圖 1024。
4. 跑 `python3 tools/glb_check.py maps/sanchong_01.glb` 看分類、大小、範圍是否正常。
5. 在 `manifest.json` 的 `tiles` 加一行：

```json
{"name":"五華街一帶","file":"maps/sanchong_01.glb","center":[25.0815,121.4900],"radius":600}
```

## tiles 每一行可用的欄位

| 欄位 | 說明 | 預設 |
|---|---|---|
| file | GLB 路徑 | 必填 |
| center | Blosm 中心 [緯度, 經度] | 必填（或改用 x／z 公尺） |
| radius | 這塊地圖大約半徑（公尺），用來決定何時載入 | 600 |
| dx／dz／y | 微調位移（公尺） | 0 |
| rotY | 微調旋轉（度） | 0 |
| roads | `hide`＝藏起 GLB 的路、用遊戲道路；`keep`＝保留 GLB 的路 | hide |
| materials | `keep`＝保留 GLB 原色／貼圖；`game`＝換成遊戲統一顏色 | 跟著上層 |
| collide | `false`＝這塊不做建築碰撞 | true |
| enabled | `false`＝暫時不載入 | true |

上層的 `rules` 可以改分類規則，例如 `"rules":[["building","facade|wall"],["road","highway"]]`。

## 主遊戲（index.html）也要用這塊 GLB

```
python3 tools/glb_to_game.py maps/Sanchong_001.glb 25.0850359 121.4924909 [下一塊.glb 緯度 經度 ...]
```
會重新產生 `js/19a-glb-data.js`（所有 GLB 一起列）。只有五華街以西的 OSM 區會用到；手工區（仁義街、五華街、五華國小）不會被蓋。

地圖資料 © OpenStreetMap 貢獻者（ODbL）。
