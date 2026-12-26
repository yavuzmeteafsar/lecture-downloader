import json
import re
import shutil
import struct
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
HOST = "https://panopto.example.org"
FOLDER = "6a3dc6f5-e58d-48b9-8850-b4cc0052d9bd"
DID = "11111111-2222-3333-4444-555555555555"


def box(kind, payload=b""):
    return struct.pack(">I", 8 + len(payload)) + kind.encode() + payload


def mp4(entry):
    stsd = box("stsd", b"\0" * 8 + box(entry, b"\0" * 78))
    return box("moov", box("trak", box("mdia", box("minf", box("stbl", stsd)))))


POD = box("ftyp", b"isom\0\0\0\0") + box("mdat", b"\x11" * 5000) + mp4("avc1")
FRAG = box("ftyp", b"isom\0\0\0\0") + mp4("avc1") + box("moof", b"\0" * 16) + box("mdat", b"\x22" * 3000)
LOCKED = box("ftyp", b"isom\0\0\0\0") + mp4("encv") + box("mdat", b"\x33" * 2000)
MASTER = '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=400000,CODECS="avc1.4d002a,mp4a.40.2",RESOLUTION=424x240\nlow/index.m3u8\n#EXT-X-STREAM-INF:BANDWIDTH=1700000,CODECS="avc1.4d002a,mp4a.40.2",RESOLUTION=800x450\nhigh/index.m3u8\n'
SCREEN = '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=900000,CODECS="avc1.4d002a",RESOLUTION=1920x1080\nhd/index.m3u8\n'
VARIANT = '#EXTM3U\n#EXT-X-VERSION:7\n#EXT-X-MAP:URI="fragmented.mp4",BYTERANGE="200@0"\n#EXTINF:9.0,\n#EXT-X-BYTERANGE:1000@200\nfragmented.mp4\n#EXT-X-ENDLIST\n'
SESSIONS = {"d": {"TotalNumber": 2, "Results": [
    {"DeliveryID": DID, "SessionName": "Lab 5 / Semaphores: 10:25", "FolderName": "CS 301: Operating Systems",
     "Duration": 1845, "StartTime": "/Date(1793874329716)/", "ThumbUrl": None},
    {"DeliveryID": "66666666-7777-8888-9999-000000000000", "SessionName": "Week 6 · Process Synchronization",
     "FolderName": "CS 301: Operating Systems", "Duration": 5412, "StartTime": "/Date(1793877504930)/", "ThumbUrl": None}]}}
DELIVERY = {"Delivery": {
    "SessionName": "Lab 5 / Semaphores: 10:25", "SessionGroupLongName": "CS 301: Operating Systems", "Duration": 1845,
    "PodcastStreams": [{"StreamUrl": HOST + "/Panopto/Content/x/pod.mp4?tid=1"}],
    "Streams": [
        {"Tag": "DV", "StreamType": 1, "StreamUrl": HOST + "/Panopto/Content/x/dv.hls/master.m3u8?tid=1"},
        {"Tag": "SCREEN", "StreamType": 2, "StreamUrl": HOST + "/Panopto/Content/x/screen.hls/master.m3u8?tid=1"},
        {"Tag": "OBJECT", "StreamType": 2, "StreamUrl": HOST + "/Panopto/Content/x/locked.mp4?tid=1"}]}}


def ranged(route, data):
    rng = route.request.headers.get("range")
    if not rng:
        return route.fulfill(status=200, headers={"content-type": "video/mp4"}, body=data)
    a, b = re.match(r"bytes=(\d+)-(\d*)", rng).groups()
    a, b = int(a), min(int(b) if b else len(data) - 1, len(data) - 1)
    route.fulfill(status=206, body=data[a:b + 1],
                  headers={"content-range": f"bytes {a}-{b}/{len(data)}", "content-type": "video/mp4"})


def handler(route):
    u = route.request.url.split("?")[0]
    if u.endswith("Data.svc/GetSessions"):
        return route.fulfill(json=SESSIONS)
    if u.endswith("DeliveryInfo.aspx"):
        return route.fulfill(json=DELIVERY)
    if u.endswith("pod.mp4"):
        return ranged(route, POD)
    if u.endswith("locked.mp4"):
        return ranged(route, LOCKED)
    if u.endswith("dv.hls/master.m3u8"):
        return route.fulfill(body=MASTER)
    if u.endswith("screen.hls/master.m3u8"):
        return route.fulfill(body=SCREEN)
    if u.endswith("index.m3u8"):
        return route.fulfill(body=VARIANT)
    if u.endswith("fragmented.mp4"):
        return ranged(route, FRAG)
    if u.endswith(".aspx"):
        return route.fulfill(body="<!doctype html><title>Panopto</title><p>made-up Panopto</p>",
                             headers={"content-type": "text/html"})
    route.fulfill(status=404, body="")


def check(cond, what, failures):
    print(("ok   " if cond else "FAIL ") + what)
    if not cond:
        failures.append(what)


def main():
    failures = []
    tmp = Path(tempfile.mkdtemp(prefix="lrd-e2e-"))
    ext = tmp / "extension"
    shutil.copytree(ROOT / "extension", ext)
    manifest = json.loads((ext / "manifest.json").read_text())
    manifest["host_permissions"] = [HOST + "/*"]
    (ext / "manifest.json").write_text(json.dumps(manifest, indent=2))
    try:
        with sync_playwright() as pw:
            ctx = pw.chromium.launch_persistent_context(
                str(tmp / "profile"), channel="chromium", headless=True, accept_downloads=True,
                args=[f"--disable-extensions-except={ext}", f"--load-extension={ext}"],
                viewport={"width": 400, "height": 600})
            ctx.route(re.compile(r"^https://panopto\.example\.org/.*"), handler)
            sw = ctx.service_workers[0] if ctx.service_workers else ctx.wait_for_event("serviceworker")
            ext_id = sw.url.split("/")[2]

            pano = ctx.new_page()
            pano.goto(f"{HOST}/Panopto/Pages/Sessions/List.aspx#folderID=%22{FOLDER}%22")
            pano.wait_for_timeout(800)
            scripts = sw.evaluate("chrome.scripting.getRegisteredContentScripts().then(x => x.map(s => s.matches))")
            check(scripts == [[HOST + "/*"]], "page script registered for the granted address only", failures)

            pop = ctx.new_page()
            pop.goto(f"chrome-extension://{ext_id}/popup.html")
            pop.wait_for_selector(".row", timeout=10000)
            rows = pop.eval_on_selector_all(".row .title", "e => e.map(x => x.textContent)")
            check(len(rows) == 2, f"two recordings listed ({rows})", failures)
            check(pop.text_content("#courseName") == "CS 301: Operating Systems", "course name shown", failures)
            check("share" in (pop.text_content("#note") or ""), "the don't-share note is shown", failures)

            pop.click(".row:nth-child(1) .head")
            pop.wait_for_selector(".opt", timeout=10000)
            pop.wait_for_timeout(400)
            opts = pop.eval_on_selector_all(".opt", "e => e.map(x => ({k: x.dataset.k, off: x.disabled, t: x.innerText.replace(/\\s+/g, ' ')}))")
            kinds = [o["k"] for o in opts]
            check(kinds == ["lecture", "camera", "screen", "screen"], f"options in order ({kinds})", failures)
            check("800×450" in opts[1]["t"], "camera uses the best variant", failures)
            check("1920×1080" in opts[2]["t"] and "No audio" in opts[2]["t"], "screen without sound", failures)
            check(opts[3]["off"] is True, "encrypted file refused", failures)

            pop.click(".opt:nth-child(1)")
            pop.wait_for_timeout(1200)
            dl = sw.evaluate("chrome.downloads.search({}).then(d => d.map(x => x.url.split('?')[0].split('/').pop()))")
            check("pod.mp4" in dl, "lecture video download started", failures)
            foot = pop.text_content("#foot") or ""
            check("Lab 5 - Semaphores - 10.25 - Lecture.mp4" in foot, f"safe file name ({foot})", failures)

            pop.click("#gear")
            pop.wait_for_timeout(500)
            pop.fill("#hostIn", "not a host")
            pop.click("#addBtn")
            pop.wait_for_timeout(200)
            check("valid" in (pop.text_content("#smsg") or ""), "bad address rejected", failures)
            pop.fill("#hostIn", HOST + "/Panopto/Pages/x")
            pop.click("#addBtn")
            pop.wait_for_timeout(200)
            check("already" in (pop.text_content("#smsg") or ""), "pasted link reduced to its address", failures)
            pop.click("#back")
            pop.wait_for_timeout(400)
            pop.click(".seg button[data-l=tr]")
            pop.wait_for_timeout(300)
            check("paylaşma" in (pop.text_content("#note") or ""), "Turkish texts", failures)
            ctx.close()
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    print(f"\n{len(failures)} failed" if failures else "\nall passed")
    sys.exit(1 if failures else 0)


if __name__ == "__main__":
    main()
