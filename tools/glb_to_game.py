#!/usr/bin/env python3
"""把 Blender＋Blosm 匯出的 GLB 建築，換算成主遊戲（index.html）座標的建築清單 js/19a-glb-data.js。
用法：
  python3 tools/glb_to_game.py maps/Sanchong_001.glb 25.085036 121.492491 [更多 glb 緯度 經度 ...]
  （緯度、經度＝Blosm 匯入的中心；不知道可以加 --auto 讓工具用 OpenStreetMap 建築自己對位，需要網路）
流程：GLB 牆面底部 → 真實公尺座標（REAL_ROADS.origin）→ 用「同名道路交叉口」做分段仿射換到遊戲座標
      （遊戲的五華街以西是照 OSM 但有拉直，不能直接平移）→ 每棟取最小外接矩形 → 輸出 [cx,cz,ry,w,d,高,名稱]。
只輸出在換算範圍內（OSM 區）的建築；仁義街、五華街、五華國小等手工區在遊戲裡由 inE() 擋掉，不會重疊。
"""
import json, struct, sys, math, re
from collections import defaultdict
import numpy as np
from shapely.geometry import LineString, MultiPoint, Polygon
from shapely.ops import unary_union
from scipy.interpolate import LinearNDInterpolator
from scipy.spatial import Delaunay

ROOT = __file__.rsplit('/tools/', 1)[0]

def load_js_json(path, key, end):
    s = open(path, encoding='utf8').read(); i = s.index(key) + len(key)
    j = s.index(end, i) + (1 if end == '};' else 0)
    return json.loads(s[i:j] if end == '};' else s[i:s.rindex(';')])

def control_points():
    W = load_js_json(ROOT + '/js/04-map-roads.js', 'window.OSMW=', '};')
    R = load_js_json(ROOT + '/js/real/r00-road-data.js', 'window.REAL_ROADS=', ';')
    def lines(rows, game):
        d = defaultdict(list)
        for row in rows:
            n = row[1]; c = row[3] if game else row[5]
            if n and len(c) >= 4: d[n].append(LineString(np.array(c).reshape(-1, 2)))
        return {k: unary_union(v) for k, v in d.items()}
    G = lines(W['roads'], 1); Rr = lines(R['roads'], 0); names = [n for n in G if n in Rr]
    P, Q = [], []
    for a in range(len(names)):
        for b in range(a + 1, len(names)):
            ga = G[names[a]].intersection(G[names[b]]); ra = Rr[names[a]].intersection(Rr[names[b]])
            gp = [g for g in getattr(ga, 'geoms', [ga]) if g.geom_type == 'Point']
            rp = [g for g in getattr(ra, 'geoms', [ra]) if g.geom_type == 'Point']
            if len(gp) == 1 and len(rp) == 1:
                P.append((rp[0].x, rp[0].y)); Q.append((gp[0].x, gp[0].y))
    return np.array(P), np.array(Q), R['origin']

def glb_buildings(path):
    b = open(path, 'rb').read(); jl = struct.unpack('<I', b[12:16])[0]
    g = json.loads(b[20:20 + jl]); acc = g['accessors']; bv = g['bufferViews']; b0 = 20 + jl + 8
    mats = g.get('materials', [])
    out = []
    for n in g['nodes']:
        if 'mesh' not in n: continue
        t = np.array(n.get('translation', [0, 0, 0]))
        V = []; wall = False
        for p in g['meshes'][n['mesh']]['primitives']:
            mn = mats[p['material']].get('name', '') if 'material' in p else ''
            if not re.search(r'wall|roof|build|facade', mn, re.I): continue
            wall = True
            a = acc[p['attributes']['POSITION']]; v = bv[a['bufferView']]
            o = b0 + v.get('byteOffset', 0) + a.get('byteOffset', 0)
            V.append(np.frombuffer(b, dtype='<f4', count=a['count'] * 3, offset=o).reshape(-1, 3) + t)
        if not wall: continue
        V = np.concatenate(V); h = float(V[:, 1].max())
        base = V[V[:, 1] < V[:, 1].min() + 0.5][:, [0, 2]]
        if len(base) < 3: continue
        nm = n.get('name', ''); nm = '' if nm.startswith('element') else nm.split('.')[0]
        out.append((base, h, nm))
    return out

def main(args):
    P, Q, O = control_points()
    tri = Delaunay(P); f = LinearNDInterpolator(tri, Q)
    KX = math.cos(math.radians(O[0])) * 111320; KZ = 110574
    rows = []; skipped = 0
    for i in range(0, len(args), 3):
        path, lat, lon = args[i], float(args[i + 1]), float(args[i + 2])
        ox, oz = (lon - O[1]) * KX, -(lat - O[0]) * KZ
        for base, h, nm in glb_buildings(path):
            real = base + np.array([ox, oz])
            game = f(real)
            if np.isnan(game).any(): skipped += 1; continue
            poly = MultiPoint([tuple(p) for p in game]).convex_hull
            if poly.geom_type != 'Polygon' or poly.area < 12: continue
            rect = poly.minimum_rotated_rectangle; c = list(rect.exterior.coords)[:4]
            e1 = np.subtract(c[1], c[0]); e2 = np.subtract(c[2], c[1])
            w, d = np.hypot(*e1), np.hypot(*e2)
            ang = math.atan2(e1[0], e1[1])  # 邊 e1 的方向
            cx, cz = rect.centroid.x, rect.centroid.y
            fill = poly.area / rect.area
            rows.append([round(cx, 1), round(cz, 1), round(ang, 3), round(w, 1), round(d, 1), round(h, 1), nm, round(fill, 2)])
    js = ('/* 自動產生：tools/glb_to_game.py（Blender＋Blosm GLB → 遊戲座標）。不要手改。\n'
          ' * 地圖資料 © OpenStreetMap 貢獻者（ODbL），經 Blosm 匯出。\n'
          ' * 每列 [中心x, 中心z, 方向(rad), 寬, 深, 高(m), 名稱, 填滿率] */\n'
          'window.GLB_BLD=' + json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + ';\n')
    open(ROOT + '/js/19a-glb-data.js', 'w', encoding='utf8').write(js)
    print(f'輸出 {len(rows)} 棟（換算範圍外略過 {skipped} 棟）→ js/19a-glb-data.js')

if __name__ == '__main__':
    main(sys.argv[1:])
