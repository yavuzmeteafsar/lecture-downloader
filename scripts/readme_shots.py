import io
import sys
from pathlib import Path

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
POPUP = (ROOT / "extension" / "popup.html").as_uri()
OUT = ROOT / "docs" / "screenshots"

MOCK = r"""
(() => {
  const TH = [['#27413a','#4f8f6a'],['#2b3446','#5b7bb0'],['#3a2f45','#8a6fb0'],['#3d3a2a','#b09a5b'],['#3a2a2a','#b06b5b']];
  const thumb = i => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="${TH[i%5][0]}"/><rect x="40" y="28" width="240" height="124" rx="8" fill="${TH[i%5][1]}" opacity=".55"/><rect x="62" y="52" width="130" height="10" rx="5" fill="#fff" opacity=".8"/><rect x="62" y="74" width="190" height="7" rx="3.5" fill="#fff" opacity=".45"/><rect x="62" y="90" width="160" height="7" rx="3.5" fill="#fff" opacity=".45"/><rect x="62" y="106" width="175" height="7" rx="3.5" fill="#fff" opacity=".45"/></svg>`);
  const S = [
    ['Week 6 · Process Synchronization', 5412, '2026-11-05T09:30:00Z'],
    ['Lab 5 · Semaphores and Mutexes', 1845, '2026-11-05T13:25:00Z'],
    ['Week 5 · CPU Scheduling', 4980, '2026-10-29T09:30:00Z'],
    ['Lab 4 · Threads in C', 1790, '2026-10-29T13:25:00Z'],
    ['Week 4 · Processes and IPC', 5120, '2026-10-22T09:30:00Z']
  ].map((x, i) => ({ id: 'id' + i, name: x[0], duration: x[1], time: Date.parse(x[2]), folder: 'CS 301: Operating Systems', thumb: thumb(i) }));
  const OPT = { folder: S[0].folder, items: [
    { kind: 'lecture', url: 'x', size: 174883104, audio: true },
    { kind: 'camera', url: 'x', size: 126858008, audio: true, res: '800x450' },
    { kind: 'screen', url: 'x', size: 77387077, audio: false, res: '1920x1080' } ] };
  const params = new URLSearchParams(location.search);
  let hosts = params.get('hosts') === '0' ? [] : ['school.hosted.panopto.com'];
  const listeners = [];
  window.chrome = {
    i18n: { getUILanguage: () => params.get('lang') || 'en' },
    runtime: { lastError: null, sendMessage: (m, cb) => setTimeout(() => cb({ ok: true, hosts }), 10) },
    permissions: {
      onAdded: { addListener: f => listeners.push(f) },
      request: async ({ origins }) => { hosts = hosts.concat(origins.map(o => o.split('/')[2])); return true; },
      remove: async ({ origins }) => { hosts = hosts.filter(h => !origins.some(o => o.includes(h))); return true; }
    },
    tabs: {
      query: async () => [{ id: 1, active: true, url: 'https://school.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx' }],
      reload: async () => {},
      sendMessage: (id, msg, cb) => setTimeout(() => {
        if (msg.cmd === 'ping') cb({ ok: true, token: 't', ctx: { mode: 'folder' } });
        else if (msg.cmd === 'list') cb({ ok: true, result: { sessions: S } });
        else cb({ ok: true, result: OPT });
      }, 40)
    },
    downloads: { download: (o, cb) => setTimeout(() => cb(1), 350) }
  };
})();
"""


def page(browser, scheme, lang="en", hosts=True, height=600):
    ctx = browser.new_context(viewport={"width": 400, "height": height}, device_scale_factor=2, color_scheme=scheme)
    ctx.add_init_script(MOCK)
    try:
        ctx.add_init_script("try { localStorage.clear(); } catch (e) {}")
    except Exception:
        pass
    p = ctx.new_page()
    p.goto(f"{POPUP}?lang={lang}&hosts={'1' if hosts else '0'}")
    return ctx, p


def rounded(im, r=28):
    m = Image.new("L", im.size, 0)
    ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], radius=r, fill=255)
    return m


def pair(a, b, path, bg=(232, 238, 230)):
    pad = 48
    c = Image.new("RGB", (a.width + b.width + pad * 3, max(a.height, b.height) + pad * 2), bg)
    for i, im in enumerate((a, b)):
        c.paste(im, (pad + i * (a.width + pad), pad), rounded(im))
    c.save(path)


def shot(p):
    return Image.open(io.BytesIO(p.screenshot())).convert("RGB")


def open_first(p, pick=3):
    p.wait_for_selector(".row")
    p.wait_for_timeout(300)
    p.click(".row:nth-child(1) .head")
    p.wait_for_selector(".row:nth-child(1) .opt")
    p.wait_for_timeout(500)
    if pick:
        p.click(f".row:nth-child(1) .opt:nth-child({pick})")
        p.wait_for_timeout(700)
        p.evaluate("document.getElementById('foot').textContent=''")


def main(gif):
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        imgs = {}
        for scheme in ("dark", "light"):
            ctx, p = page(b, scheme)
            open_first(p)
            imgs[scheme] = shot(p)
            ctx.close()
        pair(imgs["dark"], imgs["light"], OUT / "popup.png")

        ctx, p = page(b, "dark", lang="tr")
        open_first(p)
        tr = shot(p)
        ctx.close()
        ctx, p = page(b, "dark", lang="tr")
        p.wait_for_selector(".row")
        p.click("#gear")
        p.wait_for_timeout(700)
        settings_tr = shot(p)
        ctx.close()
        pair(tr, settings_tr, OUT / "popup-tr.png")

        ctx, p = page(b, "dark", hosts=False)
        p.wait_for_selector(".msg")
        p.wait_for_timeout(300)
        setup = shot(p)
        p.click(".msg .mb")
        p.wait_for_timeout(700)
        p.fill("#hostIn", "school.hosted.panopto.com")
        p.click("#addBtn")
        p.wait_for_timeout(500)
        settings = shot(p)
        ctx.close()
        pair(setup, settings, OUT / "setup.png")

        if gif:
            frames, durs = [], []

            def grab(ms):
                frames.append(shot(p).resize((400, 600), Image.LANCZOS))
                durs.append(ms)

            ctx, p = page(b, "dark")
            p.wait_for_selector(".row")
            p.wait_for_timeout(400)
            grab(1400)
            p.click(".row:nth-child(1) .head")
            for _ in range(5):
                p.wait_for_timeout(80)
                grab(80)
            p.wait_for_timeout(400)
            grab(1100)
            p.click(".row:nth-child(1) .opt:nth-child(3)")
            p.wait_for_timeout(120)
            grab(400)
            p.wait_for_timeout(600)
            grab(1600)
            p.click("#gear")
            for _ in range(5):
                p.wait_for_timeout(80)
                grab(80)
            p.wait_for_timeout(300)
            grab(1800)
            p.click("#back")
            p.wait_for_timeout(600)
            grab(1200)
            ctx.close()
            pal = [f.quantize(colors=128, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE) for f in frames]
            pal[0].save(ROOT / "docs" / "demo.gif", save_all=True, append_images=pal[1:], duration=durs, loop=0, disposal=1)
        b.close()


if __name__ == "__main__":
    main("--gif" in sys.argv)
