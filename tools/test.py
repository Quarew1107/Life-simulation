"""The one test command (Batch 0 of docs/PLAYTEST_DEC24_PLAN.md). Developer tool; run it from anywhere.

  python tools/test.py                     everything: the whole suite in the browser, the game page, the same suite in Node, the website copy
  python tools/test.py browser [group ...] only the browser part (or only these groups, by name)
  python tools/test.py node [group ...]    only the Node part
  python tools/test.py game [check ...]    only the checks on the real game page (tools/game-checks.js)
  python tools/test.py dist                only the website copy: build it, start a town, save, load, no outside requests

It ends with one line, "ALL GREEN" or "NOT GREEN", and the exit code 0 or 1. A full run writes the counts to docs/TEST_COUNTS.md
(the only place that holds them; other documents point there) and the full text to the system's temporary folder.

How it works: one headless Edge with several windows; every test group gets a fresh page, so no group can lean on what another
one left behind. Set WINDOWS=2 (default 5) on a slow laptop. Node: `node` if it is installed, otherwise the one inside VS Code.
Needs: Microsoft Edge, Python 3.11+ and the 'websockets' package.
"""
import asyncio, http.server, json, os, pathlib, re, shutil, subprocess, sys, tempfile, threading, time, urllib.request
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
import edge
import websockets
ROOT = edge.ROOT
OUT = pathlib.Path(tempfile.gettempdir()) / 'les-test-output' / (f'part-{os.getpid()}' if sys.argv[2:] else ROOT.name.replace(' ', '-')) # (a part run beside a full one keeps its own files)
OUT.mkdir(parents=True, exist_ok=True)
WINDOWS = int(os.environ.get("WINDOWS", 6))
TIMES = OUT / 'times.json'
sys.stdout.reconfigure(encoding='utf-8', line_buffering=True)


class Tab:
    """One browser page, driven over the DevTools connection."""
    def __init__(s, ws): s.ws, s.n, s.errs, s.wait, s.asked = ws, 0, [], {}, []

    async def loop(s):
        try:
            async for m in s.ws:
                r = json.loads(m)
                if r.get('id') in s.wait: s.wait.pop(r['id']).set_result(r)
                elif r.get('method') == 'Runtime.exceptionThrown': s.errs.append(r['params']['exceptionDetails'].get('exception', {}).get('description', '?')[:400])
                elif r.get('method') == 'Network.requestWillBeSent': s.asked.append(r['params']['request']['url'])
        except Exception as e:
            for f in s.wait.values():
                if not f.done(): f.set_exception(RuntimeError(f'the browser went away: {e}'))

    async def call(s, m, p={}):
        s.n += 1
        f = asyncio.get_running_loop().create_future()
        s.wait[s.n] = f
        await s.ws.send(json.dumps({'id': s.n, 'method': m, 'params': p}))
        return await f

    async def ev(s, js, t=1500):
        """Run the body of an async function in the page (a timer keeps the hidden page awake)."""
        try: r = await asyncio.wait_for(s.call('Runtime.evaluate', {'expression': '(async()=>{const __h=setInterval(()=>{},2000);try{' + js + '}finally{clearInterval(__h)}})()', 'awaitPromise': True, 'returnByValue': True}), t)
        except asyncio.TimeoutError: s.errs.append(f'TIMEOUT after {t} s'); return None
        x = r.get('result', {}).get('exceptionDetails')
        if x: s.errs.append(x.get('exception', {}).get('description', '?')[:400])
        return r.get('result', {}).get('result', {}).get('value')


async def windows(work, n):
    port = 9500 + os.getpid() % 300
    prof = tempfile.mkdtemp(prefix='les-test-')
    pr = subprocess.Popen([edge.EDGE, '--headless=new', f'--remote-debugging-port={port}', f'--user-data-dir={prof}', '--no-first-run', '--allow-file-access-from-files',
                           '--hide-scrollbars', '--window-size=1700,1200', '--disable-background-timer-throttling', '--disable-renderer-backgrounding',
                           '--disable-backgrounding-occluded-windows', '--disable-features=IntensiveWakeUpThrottling,CalculateNativeWinOcclusion', 'about:blank'],
                          stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        u = None
        for _ in range(100):
            try: u = json.load(urllib.request.urlopen(f'http://127.0.0.1:{port}/json/version'))['webSocketDebuggerUrl']; break
            except Exception: time.sleep(.2)
        if not u: raise SystemExit('Edge did not start')
        async with websockets.connect(u, max_size=None) as bw:
            b = Tab(bw)
            asyncio.create_task(b.loop())

            async def one(k):
                c = (await b.call('Target.createBrowserContext'))['result']['browserContextId']
                t = (await b.call('Target.createTarget', {'url': 'about:blank', 'newWindow': True, 'browserContextId': c, 'width': 1700, 'height': 1200}))['result']['targetId']
                async with websockets.connect(f'ws://127.0.0.1:{port}/devtools/page/{t}', max_size=None) as ws:
                    tab = Tab(ws)
                    asyncio.create_task(tab.loop())
                    for m, p in (('Page.enable', {}), ('Runtime.enable', {}), ('Network.enable', {}), ('Page.setWebLifecycleState', {'state': 'active'}), ('Emulation.setFocusEmulationEnabled', {'enabled': True})):
                        await tab.call(m, p)
                    await work(tab)
            await asyncio.gather(*[one(k) for k in range(n)])
            await b.ws.send(json.dumps({'id': 999999, 'method': 'Browser.close'}))
            await asyncio.sleep(.5)
    finally:
        try: pr.wait(8)
        except Exception: pr.kill()
        shutil.rmtree(prof, ignore_errors=True)


def all_groups():
    """The groups of runAll() in js/tests/tests.js, with their arguments, in order."""
    s = (ROOT / 'js/tests/tests.js').read_text(encoding='utf-8')
    s = s[s.index('async function runAll'):]
    g = re.findall(r'await grp\((\w+)((?:,[^;]*)?)\);', s)
    assert g and len(g) == s.count('await grp('), 'runAll() has a line this script cannot read'
    return [(n, a.strip(', ')) for n, a in g]


def pick(only):
    gs = all_groups()
    missing = set(only) - {g for g, _ in gs}
    if missing: raise SystemExit(f'No such group: {", ".join(sorted(missing))}')
    return [g for g in gs if not only or g[0] in only]


def times(): return json.loads(TIMES.read_text()) if TIMES.exists() else {}


def browser(only=()):
    gs, tm, res, t0 = pick(only), times(), {}, time.time()
    todo = sorted(gs, key=lambda g: -tm.get(g[0], 60))
    url = (ROOT / 'tests.html').as_uri()

    async def work(tab):
        while todo:
            g, a = todo.pop(0)
            t1 = time.time()
            tab.errs.clear()
            await tab.call('Page.navigate', {'url': f'{url}?g={g}'})
            for _ in range(600):
                if await tab.ev(f"return location.search==='?g={g}'&&document.readyState==='complete'&&!!window.LES_TESTS"): break
                await asyncio.sleep(.1)
            o = await tab.ev(f'const o=document.getElementById("out");o.textContent="";try{{await LES_TESTS.{g}({a});}}catch(e){{o.append("\\nCRASH "+(e.stack||e)+"\\n");}}return o.textContent;')
            res[g] = (o or '') + ''.join(f'\nCRASH page: {e}' for e in tab.errs if e.startswith('TIMEOUT') or not o)
            tm[g] = round(time.time() - t1, 1)
    asyncio.run(windows(work, min(WINDOWS, len(gs))))
    TIMES.write_text(json.dumps(tm))
    (OUT / 'browser.txt').write_text('\n'.join(f'== {g}\n{res.get(g)}' for g, _ in gs), encoding='utf-8')
    ok = n = 0
    bad = []
    for g, _ in gs:
        r = res.get(g) or ''
        p, f = len(re.findall(r'^PASS', r, re.M)), re.findall(r'^(?:FAIL|CRASH).*', r, re.M)
        ok += p
        n += 1 if p and not f else 0
        bad += [f'{g}: {x[:600]}' for x in f] or ([] if p else [f'{g}: no checks ran'])
    print(f'Browser: {ok} checks passed, {len(bad)} failed, {n} of {len(gs)} groups green, {time.time() - t0:.0f} s')
    for x in bad: print('  FAILED', x)
    return not bad, dict(checks=ok, groups=len(gs), failed=len(bad))


def game(only=()):
    src = (ROOT / 'tools/game-checks.js').read_text(encoding='utf-8')
    names, t0, res = re.findall(r'^  C\.(\w+) = (?:async|keepCheck)', src, re.M), time.time(), {}
    if set(only) - set(names): raise SystemExit(f'No such check: {", ".join(sorted(set(only) - set(names)))}')
    names = [n for n in names if not only or n in only]
    todo = list(names)

    async def work(tab):
        await tab.call('Emulation.setDeviceMetricsOverride', {'width': 1280, 'height': 800, 'deviceScaleFactor': 1, 'mobile': False})
        await tab.call('Page.addScriptToEvaluateOnNewDocument', {'source': "try{if(!sessionStorage.kept){localStorage.clear();indexedDB.deleteDatabase('les-saves');localStorage.setItem('les-tour','1');}}catch(e){}"})
        while todo:
            n = todo.pop(0)
            tab.errs.clear()
            await tab.call('Page.navigate', {'url': (ROOT / 'index.html').as_uri() + f'?c={n}'})
            for _ in range(300):
                if await tab.ev(f"return location.search==='?c={n}'&&document.readyState==='complete'&&!!window.LES_APP&&!!LES_APP.world"): break
                await asyncio.sleep(.1)
            await tab.ev(src)
            res[n] = await tab.ev(f"return LES_GAME.run('{n}')", 300) or [[n + ' gave no answer', False, ' '.join(tab.errs)[:400]]]
            if tab.errs: res[n].append(['No error on the page', False, ' '.join(tab.errs)[:400]])
    asyncio.run(windows(work, min(WINDOWS, len(names))))
    (OUT / 'game.txt').write_text('\n'.join(f"{'PASS' if c else 'FAIL'}  {n}: {t}{' -> ' + d if d else ''}" for n in names for t, c, d in res[n]), encoding='utf-8')
    ok = sum(1 for n in names for r in res[n] if r[1])
    bad = [f'{n}: {t} -> {d[:500]}' for n in names for t, c, d in res[n] if not c]
    print(f'Game page: {ok} checks passed, {len(bad)} failed, {len(names)} groups, {time.time() - t0:.0f} s')
    for x in bad: print('  FAILED', x)
    return not bad, dict(checks=ok, groups=len(names), failed=len(bad))


def find_node():
    p = shutil.which('node')
    if p: return p, {}
    for c in (pathlib.Path(os.environ.get('LOCALAPPDATA', '')) / 'Programs/Microsoft VS Code/Code.exe', pathlib.Path(os.environ.get('ProgramFiles', '')) / 'Microsoft VS Code/Code.exe'):
        if c.exists(): return str(c), {'ELECTRON_RUN_AS_NODE': '1'}
    return None, {}


def node(only=()):
    exe, env = find_node()
    if not exe:
        print('Node: NOT RUN (neither node nor VS Code was found)')
        return False, None
    gs, tm, t0 = pick(only), times(), time.time()
    share = [[0, []] for _ in range(min(WINDOWS, len(gs)))]
    for g, a in sorted(gs, key=lambda g: -tm.get(g[0], 60)):  # the longest first, each to the least busy process
        s = min(share, key=lambda x: x[0])
        s[0] += tm.get(g, 60)
        s[1].append(':'.join([g] + [x.strip() for x in a.split(',') if x.strip()]))
    ps = []
    for i, (_, g) in enumerate(share):
        f = open(OUT / f'node-{i + 1}.txt', 'w', encoding='utf-8')
        ps.append((subprocess.Popen([exe, str(ROOT / 'tools/headless.js'), 'tests', 'only=' + ','.join(g)], cwd=ROOT, stdout=f, stderr=subprocess.STDOUT, env={**os.environ, **env}), f))
    ok = 0
    bad, page = [], []
    for i, (p, f) in enumerate(ps):
        code = p.wait()
        f.close()
        t = (OUT / f'node-{i + 1}.txt').read_text(encoding='utf-8', errors='replace')
        m = re.search(r'^SUMMARY (\{.*\})$', t, re.M)
        if not m:
            bad.append(f'process {i + 1} ended without a summary (exit {code}): {t[-300:]}')
            continue
        r = json.loads(m.group(1))
        ok += r['passed']
        bad += r['fails'] + r['crashed'] + [f'{g}: made no check here and is not on the browser-only list (tools/headless.js)' for g in r['surprise']]
        page += r['page']
    print(f'Node: {ok} checks passed, {len(bad)} failed, {len(gs) - len(page)} of {len(gs)} groups run whole ({len(page)} need the drawn page and are covered by the browser), {time.time() - t0:.0f} s')
    for x in bad: print('  FAILED', x[:600])
    return not bad, dict(checks=ok, groups=len(gs), page=sorted(page), failed=len(bad))


DIST_JS = r"""
const wait = ms => new Promise(r => setTimeout(r, ms)), out = {}, A = LES_APP;
for (let i = 0; i < 100 && !(A.world && document.querySelector('#set-quick')); i++) await wait(100);
document.querySelector('#set-quick').click();
for (let i = 0; i < 100 && !document.getElementById('modal').classList.contains('hidden'); i++) await wait(100);
out.started = document.getElementById('modal').classList.contains('hidden') && A.world.living.length;
A.paused = true;
for (let d = 0; d < 40; d++) A.world.step();
LES.UI.update(true);
const text = LES.Save.toJSON(A.world), hash = A.world.hash();
// a town of a type whose map is not in the page, so the files that load later are tried too
out.later = await new Promise(r => { A.startWorld(Object.assign({}, LES.DEFAULTS, { founders: 60, seed: 'dist', town1Type: 'farming' }), () => r(A.world.town.map)); setTimeout(() => r('no answer'), 15000);
  setTimeout(() => { const b = document.querySelector('#ask [data-a=go]'); if (b) b.click(); }, 500); }); // (40 days unsaved: the game asks first)
out.loaded = await A.loadWorld(new File([text], 'smoke.json'), true);
out.same = A.world.hash() === hash;
out.lang = await new Promise(r => { LES.I18n.set('ja', () => r(LES.I18n.lang())); setTimeout(() => r(LES.I18n.lang()), 8000); });
out.banner = document.getElementById('error-banner').classList.contains('hidden') ? '' : document.getElementById('error-banner').textContent;
return out;
"""


def dist():
    t0 = time.time()
    b = subprocess.run([sys.executable, str(ROOT / 'tools/build-site.py'), '--no-music'], cwd=ROOT, capture_output=True, text=True, encoding='utf-8')
    if b.returncode:
        print(f'Website copy: FAILED to build: {(b.stdout + b.stderr)[-500:]}')
        return False, None

    class Quiet(http.server.SimpleHTTPRequestHandler):
        def __init__(s, *a, **k): super().__init__(*a, directory=str(ROOT / 'dist'), **k)
        def log_message(s, *a): pass
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), Quiet)  # as a website would send it, on this computer only
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base, got = f'http://127.0.0.1:{srv.server_port}/', {}

    async def work(tab):
        await tab.call('Page.navigate', {'url': base})
        for _ in range(300):
            if await tab.ev("return document.readyState==='complete'&&!!window.LES_APP"): break
            await asyncio.sleep(.1)
        got['r'] = await tab.ev(DIST_JS, 180)
        got['errs'] = list(tab.errs)
        got['out'] = sorted({u for u in tab.asked if not u.startswith((base, 'data:', 'blob:', 'about:'))})
    asyncio.run(windows(work, 1))
    srv.shutdown()
    r = got.get('r') or {}
    bad = [f'page error: {e}' for e in got['errs']] + [f'asked another site: {u}' for u in got['out']]
    for k, want in (('started', None), ('later', 'farming'), ('loaded', None), ('same', None), ('lang', 'ja')):
        v = r.get(k)
        if not v or (want and want not in str(v)): bad.append(f'{k}: {v}')
    if r.get('banner'): bad.append(f'error banner: {r["banner"]}')
    print(f'Website copy: {"works" if not bad else "FAILED"} (built, town started with {r.get("started")} people, map loaded later: {r.get("later")}, saved and loaded, nothing asked from outside), {time.time() - t0:.0f} s')
    for x in bad: print('  FAILED', x)
    return not bad, {}


def write_counts(b, g, n):
    git = lambda *a: subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True, encoding='utf-8').stdout.strip()
    (ROOT / 'docs/TEST_COUNTS.md').write_text(f"""# Test counts

Written by `python tools/test.py` after a full green run; do not edit. Other documents point here instead of repeating numbers.

| Part | Checks passed | Failed | Groups |
| --- | --- | --- | --- |
| Browser (headless Edge, a fresh page for each group) | {b['checks']:,} | {b['failed']} | {b['groups']} |
| Game page (`index.html`, `tools/game-checks.js`) | {g['checks']:,} | {g['failed']} | {g['groups']} |
| Node (the same groups; {len(n['page'])} need the drawn page and run in the browser only) | {n['checks']:,} | {n['failed']} | {n['groups'] - len(n['page'])} |
| Website copy (`dist/`): build, start, save, load, no outside requests | works | 0 | |

Last full run: {time.strftime('%Y-%m-%d')}, on top of commit {git('rev-parse', '--short', 'HEAD')}{' with changes not yet committed' if git('status', '--porcelain', '--untracked-files=no') else ''}.

Groups that need the drawn page: {', '.join(n['page'])}.
""", encoding='utf-8', newline='\n')


if __name__ == '__main__':
    what, only = (sys.argv[1] if len(sys.argv) > 1 else 'all'), sys.argv[2:]
    if what not in ('all', 'browser', 'game', 'node', 'dist'): raise SystemExit(__doc__)
    b = browser(only) if what in ('all', 'browser') else None
    g = game(only) if what in ('all', 'game') else None
    n = node(only) if what in ('all', 'node') else None
    d = dist() if what in ('all', 'dist') else None
    good = all(x[0] for x in (b, g, n, d) if x)
    if what == 'all' and good: write_counts(b[1], g[1], n[1])
    print('ALL GREEN' if good else 'NOT GREEN', f'(full text: {OUT})')
    sys.exit(0 if good else 1)
