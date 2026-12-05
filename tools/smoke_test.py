"""三重漫遊（舊版城市 legacy.html）冒煙測試：python3 tools/smoke_test.py http://127.0.0.1:8000/legacy.html
需要 pip install playwright（雲端環境已內建 Chromium）。印出店家數、合併網格數等，並列出 JS 錯誤。"""
import asyncio,sys,json
from playwright.async_api import async_playwright
url=sys.argv[1] if len(sys.argv)>1 else 'http://127.0.0.1:8000/legacy.html'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
    pg=await (await b.new_context(viewport={'width':1280,'height':720})).new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    pg.on('console',lambda m:errs.append('W '+m.text[:150]) if m.type in('error','warning') else None)
    await pg.goto(url,wait_until='commit')
    await pg.wait_for_function('()=>window.__dbg&&window.__dbg.free',timeout=280000)
    await pg.wait_for_timeout(8000)
    r=await pg.evaluate("()=>{let v=0,t=0;for(const m of MERGED)v+=m.geometry.attributes.position.count;return {v81:window.__V81_OK,v87:!!window.__V87F,nb:window.__V78_NB,merged:MERGED.length,verts:v,night:NIGHT_EMI.length,inter:(typeof INTERACT!=='undefined'?INTERACT.length:-1),veh:vehicles.length,peds:peds.length,idl:idlers.length,blk:blockers.length,meta:GAME_META.version}}")
    print(json.dumps(r));print(errs[:8])
    await b.close()
asyncio.run(main())
