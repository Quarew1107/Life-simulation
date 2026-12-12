"""Screenshots of the app in headless Microsoft Edge (developer tool, Dec 2026; no Node needed).

  python tools/shot.py OUT_DIR WIDTH HEIGHT STEPS.js

STEPS.js is a JavaScript file that evaluates to an array of steps: [{ name: 'main-en', js: '...async code...' }, ...].
Each step's code runs in the page (awaited), then the whole window is saved as OUT_DIR/<name>.png. Used to check the
interface at a given size and in every language (docs/playtest/scripts/ui-shots.js).
Needs: Microsoft Edge and the Python 'websockets' package (as tools/edge.py). One headless browser at a time.
"""
import asyncio, base64, json, os, pathlib, subprocess, sys, tempfile, time, urllib.request

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import edge  # noqa: E402  (EDGE path and ROOT)


async def main(out, width, height, steps_file):
    import websockets
    out = pathlib.Path(out); out.mkdir(parents=True, exist_ok=True)
    port = 9800 + os.getpid() % 150
    prof = tempfile.mkdtemp(prefix="les-shot-")
    url = (edge.ROOT / "index.html").as_uri()
    proc = subprocess.Popen([edge.EDGE, "--headless=new", f"--remote-debugging-port={port}", f"--user-data-dir={prof}", "--no-first-run",
                             "--allow-file-access-from-files", f"--window-size={width},{height}", "--hide-scrollbars", "about:blank"],
                            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        ws_url = None
        for _ in range(100):
            try:
                tabs = json.load(urllib.request.urlopen(f"http://127.0.0.1:{port}/json"))
                ws_url = next((t["webSocketDebuggerUrl"] for t in tabs if t.get("type") == "page"), None)
                if ws_url:
                    break
            except Exception:
                pass
            time.sleep(0.2)
        async with websockets.connect(ws_url, max_size=None) as ws:
            n = 0

            async def call(method, params):
                nonlocal n
                n += 1
                my = n
                await ws.send(json.dumps({"id": my, "method": method, "params": params}))
                while True:
                    msg = json.loads(await ws.recv())
                    if msg.get("id") == my:
                        return msg
                    if msg.get("method") == "Page.javascriptDialogOpening":
                        n += 1
                        await ws.send(json.dumps({"id": n, "method": "Page.handleJavaScriptDialog", "params": {"accept": True}}))
                    elif msg.get("method") == "Runtime.exceptionThrown":
                        ex = msg["params"]["exceptionDetails"]
                        print("page error:", (ex.get("exception", {}).get("description") or ex.get("text", ""))[:300])

            await call("Page.enable", {})
            await call("Runtime.enable", {})
            await call("Emulation.setDeviceMetricsOverride", {"width": int(width), "height": int(height), "deviceScaleFactor": 1, "mobile": int(width) < 700})
            await call("Page.navigate", {"url": url})
            for _ in range(150):
                r = await call("Runtime.evaluate", {"expression": "document.readyState", "returnByValue": True})
                if r.get("result", {}).get("result", {}).get("value") == "complete":
                    break
                await asyncio.sleep(0.2)
            await asyncio.sleep(1.0)
            steps_js = pathlib.Path(steps_file).read_text(encoding="utf-8")
            r = await call("Runtime.evaluate", {"expression": f"(window.__STEPS = ({steps_js})).length", "returnByValue": True})
            count = r.get("result", {}).get("result", {}).get("value") or 0
            for i in range(count):
                r = await call("Runtime.evaluate", {"expression": f"(async () => {{ const s = window.__STEPS[{i}]; await (new Function('return (async () => {{' + s.js + '}})()'))(); await new Promise(r => setTimeout(r, 400)); return s.name; }})()",
                                                    "awaitPromise": True, "returnByValue": True})
                res = r.get("result", {})
                if "exceptionDetails" in res:
                    print("step", i, "failed:", res["exceptionDetails"].get("exception", {}).get("description", "")[:300])
                    continue
                name = res.get("result", {}).get("value") or f"step{i}"
                shot = await call("Page.captureScreenshot", {"format": "png"})
                (out / f"{name}.png").write_bytes(base64.b64decode(shot["result"]["data"]))
                print("saved", name)
            # A script may leave a report in window.__out (docs/playtest/scripts/ui-fit.js does): print it.
            r = await call("Runtime.evaluate", {"expression": "window.__out ? JSON.stringify(window.__out) : ''", "returnByValue": True})
            rep = r.get("result", {}).get("result", {}).get("value")
            if rep:
                sys.stdout.buffer.write(("REPORT " + rep + "\n").encode("utf-8"))
    finally:
        proc.kill()


if __name__ == "__main__":
    if len(sys.argv) != 5:
        raise SystemExit(__doc__)
    asyncio.run(main(*sys.argv[1:]))
