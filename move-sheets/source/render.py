import asyncio, base64, json, os, sys, time
from playwright.async_api import async_playwright
SIZES = {1: (656, 512), 2: (656, 820), 3: (1000, 840)}
FPS = 30
async def main():
    mode = sys.argv[1]
    only = sys.argv[2].split(',') if len(sys.argv) > 2 and sys.argv[2] != 'all' else None
    open('index.html', 'w').write('<body style="margin:0;background:#000"><script type="module" src="./scene.js"></script></body>')
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True,
            args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox'])
        pg = await b.new_page()
        pg.on('pageerror', lambda e: print('PAGEERROR:', e))
        pg.on('console', lambda m: print('console:', m.text) if m.type == 'error' else None)
        await pg.goto('http://127.0.0.1:8765/index.html')
        await pg.wait_for_function('window.ready === true', timeout=30000)
        clips = await pg.evaluate('window.clipList')
        json.dump(clips, open('clips.json', 'w'), indent=1)
        if mode == 'peaks':
            for c in clips:
                print(f"{c['id']:18s} sheet {c['sheet']} {c['tier']}  peak {await pg.evaluate('window.peakRate(%r)' % c['id'])} %/s  dur {c['dur']}")
        elif mode == 'preview':      # a few stills per clip at half size
            os.makedirs('preview', exist_ok=True)
            for c in clips:
                if only and c['id'] not in only: continue
                w, h = SIZES[c['sheet']]; w //= 2; h //= 2
                for k, fr in enumerate([0.05, 0.3, 0.5, 0.7, 0.95]):
                    d = await pg.evaluate(f"window.renderClip({c['id']!r}, {fr * c['dur']:.4f}, {w}, {h})")
                    open(f"preview/{c['id']}_{k}.jpg", 'wb').write(base64.b64decode(d.split(',')[1]))
                print('preview', c['id'], flush=True)
        elif mode == 'render':
            t0 = time.time()
            for c in clips:
                if only and c['id'] not in only: continue
                w, h = SIZES[c['sheet']]; n = int(round(c['dur'] * FPS)); os.makedirs(f"frames/{c['id']}", exist_ok=True)
                for i in range(n):
                    d = await pg.evaluate(f"window.renderClip({c['id']!r}, {i / FPS:.5f}, {w}, {h})")
                    open(f"frames/{c['id']}/{i:04d}.jpg", 'wb').write(base64.b64decode(d.split(',')[1]))
                print(f"rendered {c['id']} {n} frames  t={time.time() - t0:.0f}s", flush=True)
        await b.close()
asyncio.run(main())
