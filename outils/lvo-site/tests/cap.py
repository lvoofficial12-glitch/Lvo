import asyncio,threading,http.server,functools,sys
from playwright.async_api import async_playwright
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/lvo'));PORT=srv.server_port
threading.Thread(target=srv.serve_forever,daemon=True).start()
A=['--no-proxy-server','--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']
async def run(jobs):
    async with async_playwright() as p:
        for out,url,w,h,m,fn in jobs:
            b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=A)
            c=await b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5 if m else 1,is_mobile=m,has_touch=m)
            g=await c.new_page();er=[]
            g.on('pageerror',lambda e:er.append(str(e)[:200]));g.on('console',lambda x:x.type=='error' and er.append(x.text[:200]))
            try:
                await g.goto(f'http://127.0.0.1:{PORT}/{url}',wait_until='domcontentloaded',timeout=40000)
                await g.wait_for_timeout(5500)
                if fn: await fn(g)
                await g.screenshot(path=out,type='jpeg',quality=90,timeout=60000)
            except Exception as e: er.append('X '+str(e)[:200])
            print(out.split('/')[-1],er,flush=True);await b.close()
