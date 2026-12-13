#!/usr/bin/env python3
"""檢查 Blosm 匯出的 GLB：大小、壓縮、物件／材質名稱分類（跟 js/real/r06-glb-map.js 同一套規則）、範圍。
用法：python3 tools/glb_check.py maps/xxx.glb
只讀 GLB 的 JSON 區塊與座標範圍，不需要安裝 Blender 或 three.js。
"""
import json, re, struct, sys, os, collections

RULES = [
    ('water', r'water|river|sea|水'), ('tree', r'tree|forest|wood(?!en)|樹'),
    ('road', r'road|highway|street|asphalt|footway|path|lane|sidewalk|pavement|道|路'),
    ('roof', r'roof|屋頂'),
    ('building', r'build|facade|wall|bldg|house|level|建築'),
    ('ground', r'terrain|ground|landuse|grass|area|plane|地'),
]

def cls(name):
    for k, r in RULES:
        if re.search(r, name, re.I):
            return k
    return 'other'

def main(path):
    b = open(path, 'rb').read()
    magic, ver, total = struct.unpack('<4sII', b[:12])
    assert magic == b'glTF', '不是 GLB 檔'
    jl, jt = struct.unpack('<I4s', b[12:20])
    g = json.loads(b[20:20 + jl])
    print(f'檔案 {os.path.basename(path)}  {len(b)/1e6:.1f} MB  glTF {ver}')
    print('壓縮擴充：', g.get('extensionsUsed', []) or '無')
    mats = g.get('materials', [])
    nodes = g.get('nodes', [])
    meshes = g.get('meshes', [])
    acc = g.get('accessors', [])
    imgs = g.get('images', [])
    print(f'節點 {len(nodes)}、網格 {len(meshes)}、材質 {len(mats)}、貼圖 {len(imgs)}')
    cnt = collections.Counter(); ex = collections.defaultdict(list)
    lo = [1e18] * 3; hi = [-1e18] * 3; tris = 0
    for n in nodes:
        if 'mesh' not in n:
            continue
        m = meshes[n['mesh']]
        for p in m['primitives']:
            mn = mats[p['material']].get('name', '') if 'material' in p else ''
            k = cls(n.get('name', '') + ' ' + m.get('name', '') + ' ' + mn)
            cnt[k] += 1
            if len(ex[k]) < 4:
                ex[k].append(f"{n.get('name','')}/{mn}")
            a = acc[p['attributes']['POSITION']]
            t = n.get('translation', [0, 0, 0])
            if 'min' in a:
                for i in range(3):
                    lo[i] = min(lo[i], a['min'][i] + t[i]); hi[i] = max(hi[i], a['max'][i] + t[i])
            if 'indices' in p:
                tris += acc[p['indices']]['count'] // 3
    print('分類（遊戲會照這個處理）：')
    for k, v in cnt.most_common():
        print(f'  {k:9s} {v:5d}  例：{", ".join(ex[k])}')
    if lo[0] < 1e17:
        print(f'範圍 X {lo[0]:.0f}～{hi[0]:.0f} m（東西 {hi[0]-lo[0]:.0f}）  Z {lo[2]:.0f}～{hi[2]:.0f} m（南北 {hi[2]-lo[2]:.0f}）  高 {lo[1]:.0f}～{hi[1]:.0f} m')
    print(f'三角形約 {tris:,}')
    warn = []
    if len(b) > 15e6: warn.append('檔案超過 15 MB，iPad 可能吃不消，建議切小塊或用 gltfpack 壓縮')
    if tris > 1_500_000: warn.append('三角形太多，建議 Blender 減面或切塊')
    if cnt.get('building', 0) == 0: warn.append('找不到建築，碰撞不會生效；請確認物件名稱，或在 manifest 加 rules')
    if 'KHR_draco_mesh_compression' not in g.get('extensionsUsed', []) and 'EXT_meshopt_compression' not in g.get('extensionsUsed', []):
        warn.append('沒有壓縮（Draco／meshopt），可以更小')
    for w in warn:
        print('⚠', w)

if __name__ == '__main__':
    main(sys.argv[1])
