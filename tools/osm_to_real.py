# 把 OpenStreetMap API 抓下來的 t_*.xml（tools 外另存）轉成 js/real/r00-road-data.js 用的 real_roads.json
# 先用 proc.py 的 SC/POLY 定義範圍；需要 shapely
import json,math,pickle
from shapely.geometry import Polygon,LineString,MultiLineString
SC=[(880,205),(1180,260),(1330,350),(1440,440),(1540,540),(1620,600),(1700,660),(1760,740),(1790,860),(1830,960),(1880,1060),(1950,1150),(1985,1245),(1960,1255),(1700,1290),(1450,1320),(1300,1380),(1150,1440),(950,1455),(800,1420),(650,1340),(500,1250),(330,1130),(200,1030),(125,900),(120,800),(170,680),(280,575),(390,465),(470,355),(560,285),(700,228)]
POLY=[(25.08796-(y-280)/94920,121.48655+(x-700)/85150) for x,y in SC]
import xml.etree.ElementTree as ET,glob,sys
# 用法：python3 tools/osm_to_real.py 資料夾（裡面放 https://api.openstreetmap.org/api/0.6/map?bbox=... 抓下來的 t_*.xml）
D=sys.argv[1] if len(sys.argv)>1 else '.'
nodes={};ways={}
for f in sorted(glob.glob(D+'/t_*.xml')):
  for ev,el in ET.iterparse(f,events=('end',)):
    if el.tag=='node':nodes[el.get('id')]=(float(el.get('lat')),float(el.get('lon')));el.clear()
    elif el.tag=='way':
      tags={t.get('k'):t.get('v') for t in el.findall('tag')}
      if 'highway' in tags:ways[el.get('id')]=([n.get('ref') for n in el.findall('nd')],tags)
      el.clear()
lat0=sum(p[0] for p in POLY)/len(POLY);lon0=sum(p[1] for p in POLY)/len(POLY)
KX=math.cos(math.radians(lat0))*111320;KZ=110574
P=lambda la,lo:((lo-lon0)*KX,-(la-lat0)*KZ)
poly=Polygon([P(*q) for q in POLY]);buf=poly.buffer(35)
KEEP={'motorway','trunk','primary','secondary','tertiary','unclassified','residential','living_street','motorway_link','trunk_link','primary_link','secondary_link','tertiary_link','service'}
out=[];stat={}
for wid,(nds,t) in ways.items():
  h=t['highway']
  if h not in KEEP or t.get('area')=='yes':continue
  if h=='service' and not t.get('name') and (t.get('service') in('parking_aisle','driveway','drive-through','emergency_access') or t.get('access') in('private','no')):continue
  pts=[P(*nodes[n]) for n in nds if n in nodes]
  if len(pts)<2:continue
  g=LineString(pts).intersection(buf)
  if g.is_empty:continue
  parts=[g] if g.geom_type=='LineString' else [x for x in getattr(g,'geoms',[]) if x.geom_type=='LineString']
  for ln in parts:
    if ln.length<3:continue
    if not ln.intersects(poly) and ln.length<120:continue   # 範圍外的短支線不要
    if ln.intersection(poly).length<0.15*ln.length and ln.length<60:continue
    try:ly=int(t.get('layer') or 0)
    except:ly=0
    br=max(ly,1) if t.get('bridge') in('yes','viaduct') else (ly if ly>0 else 0)
    lanes=t.get('lanes')
    try:lanes=int(float(lanes.split(';')[0])) if lanes else 0
    except:lanes=0
    c=[round(v,1) for q in ln.coords for v in q]
    out.append([h,t.get('name',''),lanes,1 if t.get('oneway')=='yes' else 0,br,c]);stat[h]=stat.get(h,0)+1
print(stat,len(out))
json.dump({'origin':[lat0,lon0],'poly':[round(v,1) for q in poly.exterior.coords for v in q],'roads':out},open('real_roads.json','w'),ensure_ascii=False,separators=(',',':'))
import os;print(os.path.getsize('real_roads.json'))
