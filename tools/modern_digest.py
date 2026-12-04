#!/usr/bin/env python3
"""Author digest of original 1998 movies, for writing 2026 content modules.

usage: python3 tools/modern_digest.py MOVIE [MOVIE ...] [--all-bitmaps] [--no-score]
       python3 tools/modern_digest.py --topic hall.circuit.ohms     (all movies of a catalog item)

For each movie prints: where it sits in the catalog, labels, sounds (member,
name, hash, dur), videos (file, web/video mp4, original duration), every text
member (id, text), bitmap members (id, name, w x h, hash; UI chrome folded),
a compact per-frame score summary (sprite channels as member runs over frame
ranges, frame scripts, tempo/wait markers, sound channels, transitions), the
scripts referenced by the score, and the path of the decompiled Lingo dump
(modern/lingo/<MOVIE>.ls). Run from anywhere; paths are resolved from the repo.
"""
import json, os, re, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
WEB = os.path.join(ROOT, 'web')
LINGO = os.path.join(ROOT, 'modern', 'lingo')
CATALOG = os.path.join(WEB, 'modern', 'content', 'catalog.js')

# Bitmap names of the 1998 navigation chrome (arrows, MAIN, frames, cursors).
CHROME = re.compile(r'^(But(lt|rg)fl1?|Main(up|down)|pointer( mask)?|Down\d*|Panel\d*|arrow.*|back.*|next.*|left.*|right.*|frame.*|border.*)$', re.I)


def load(movie):
    p = os.path.join(WEB, 'data', f'{movie.upper()}.json')
    if not os.path.exists(p):
        sys.exit(f'no such movie: {movie} ({p})')
    return json.load(open(p))


def catalog_items():
    """[(id, title, route, [movies], [unused])] parsed from catalog.js (no JS runtime needed)."""
    src = open(CATALOG, encoding='utf-8').read()
    out = []
    for m in re.finditer(r"\{ id: '([\w.]+)'[^\n]*?title: (['\"])(.*?)\2[^\n]*?movies: \[([^\]]*)\]([^\n]*)", src):
        route = re.search(r"route: '([^']+)'", m.group(0))
        unused = re.search(r"unused: \[([^\]]*)\]", m.group(5))
        mv = re.findall(r"'(\w+)'", m.group(4))
        out.append((m.group(1), m.group(3), route.group(1) if route else '', mv, re.findall(r"'(\w+)'", unused.group(1)) if unused else []))
    return out


def tempo_desc(t):
    if t <= 120: return f'{t} fps'
    if t == 128: return 'WAIT for click'
    if t == 135: return 'WAIT for sound 1'
    if t == 134: return 'WAIT for sound 2'
    if t >= 196: return f'DELAY {256 - t} s'
    if t > 135: return f'WAIT for video ch {t - 135}'
    return f'WAIT for video ch {t - 120}'


def runs(values):
    """[(value, first, last)] for consecutive equal non-None values (frames 1-based)."""
    out, cur, start = [], None, 0
    for i, v in enumerate(values + [None], 1):
        if v != cur:
            if cur is not None: out.append((cur, start, i - 1))
            cur, start = v, i
    return out


def frng(a, b): return f'f{a}' if a == b else f'f{a}-{b}'


def oneline(s, n=110):
    s = re.sub(r'\s+', ' ', str(s).replace('\r', ' / ')).strip()
    return s if len(s) <= n else s[:n - 1] + '…'


def digest(movie, all_bitmaps=False, show_score=True, cat=None):
    d = load(movie)
    M = {int(k): v for k, v in d['members'].items() if v}
    name = d['name']
    score = d['score']
    print('=' * 100)
    print(f"{name}   {len(score)} frames   stage {d['stage']['w']}x{d['stage']['h']}")
    hit = [c for c in (cat or []) if name in c[3] or name in c[4]]
    for cid, title, route, mv, unused in hit:
        where = f"#{mv.index(name) + 1} of {len(mv)}" if name in mv else 'UNUSED (not in the 1998 NEXT chain)'
        print(f"  catalog: {cid}  \"{title}\"  {route}  ({where}: {' '.join(mv)})")
    if not hit: print('  catalog: (not a topic movie; see web/modern/content/SOURCES.md)')
    print(f"  data:  web/data/{name}.json")
    lp = os.path.join(LINGO, f'{name}.ls')
    print(f"  lingo: {os.path.relpath(lp, ROOT) if os.path.exists(lp) else '(missing)'}")
    print(f"  1998:  http://localhost:8767/?m={name}&mute    render: python3 tools/render.py web {name} <frame> out.png")
    if d.get('labels'): print('  labels: ' + '  '.join(f'{lab}@f{f}' for f, lab in d['labels']))

    snds = [(k, v) for k, v in M.items() if v['type'] == 'sound']
    if snds:
        print('\nSOUNDS (member, name, hash, dur s)')
        for k, v in sorted(snds):
            tag = '  (ui click)' if float(v.get('dur') or 0) < 0.5 else ''
            print(f"  #{k:<4} {v.get('name',''):<22} {v.get('snd',''):<24} {float(v.get('dur') or 0):7.3f}{tag}")
    vids = [(k, v) for k, v in M.items() if v['type'] == 'digitalvideo']
    if vids:
        try: ticks = json.load(open(os.path.join(WEB, 'video', 'durations.json')))
        except Exception: ticks = {}
        print('\nVIDEOS (member, file, web/video, original duration)')
        for k, v in sorted(vids):
            base = re.sub(r'\.\w+$', '', v.get('file', '')).upper()
            mp4 = f'{base}.mp4'
            ok = os.path.exists(os.path.join(WEB, 'video', mp4))
            dur = ticks.get(base)
            print(f"  #{k:<4} {v.get('file',''):<14} {mp4 if ok else mp4 + ' (MISSING)':<16} {v.get('w')}x{v.get('h')}  {f'{dur / 60:.3f} s' if dur else '?'}")
    texts = [(k, v) for k, v in M.items() if v['type'] in ('richtext', 'field', 'button') and str(v.get('text', '')).strip()]
    if texts:
        print('\nTEXT (member, type/name: text)   \\r shown as " / "')
        for k, v in sorted(texts):
            nm = f"{v['type']}{('/' + v['name']) if v.get('name') else ''}"
            print(f"  #{k:<4} {nm:<22} {oneline(v['text'], 400)}")
    bms = [(k, v) for k, v in M.items() if v['type'] == 'bitmap']
    if bms:
        shown = [(k, v) for k, v in bms if all_bitmaps or not CHROME.match(v.get('name') or '')]
        print(f"\nBITMAPS (member, name, w x h, hash)  {len(bms) - len(shown)} chrome bitmaps folded (--all-bitmaps)")
        for k, v in sorted(shown):
            print(f"  #{k:<4} {(v.get('name') or ''):<16} {v.get('w')}x{v.get('h'):<5} {v.get('img','')}")
    loops = [(k, v) for k, v in M.items() if v['type'] == 'filmloop']
    for k, v in loops:
        print(f"\nFILMLOOP #{k} {v.get('name','')}: {len(v.get('score') or [])} frames")

    if show_score:
        print('\nSCORE (sprite channel: member runs; m=member, (s)=sprite script)')
        chans = sorted({int(c) for fr in score for c in fr['s']})
        for c in chans:
            vals = []
            for fr in score:
                cell = fr['s'].get(str(c))
                vals.append((cell[0], cell[6]) if cell else None)
            parts = []
            for (mem, scr), a, b in runs(vals):
                mm = M.get(mem, {})
                label = mm.get('name') or (oneline(mm.get('text', ''), 24) if mm.get('text') else mm.get('type', '?'))
                parts.append(f"m{mem}{'(s' + str(scr) + ')' if scr else ''}[{label}] {frng(a, b)}")
            print(f"  ch{c:<3} " + '; '.join(parts))
        for key, title in (('script', 'frame scripts'), ('tempo', 'tempo/wait'), ('snd1', 'sound 1'), ('snd2', 'sound 2'), ('trans', 'transitions')):
            vals = [fr['m'].get(key) for fr in score]
            r = runs(vals)
            if not r: continue
            if key == 'tempo': parts = [f"{frng(a, b)} {tempo_desc(v)}" for v, a, b in r]
            elif key in ('snd1', 'snd2'): parts = [f"{frng(a, b)} m{v} {M.get(v, {}).get('name', '')} ({M.get(v, {}).get('dur', '?')} s)" for v, a, b in r]
            else: parts = [f"{frng(a, b)} m{v}" for v, a, b in r]
            print(f"  {title}: " + '; '.join(parts))
        used = sorted({fr['m']['script'] for fr in score if fr['m'].get('script')} | {cell[6] for fr in score for cell in fr['s'].values() if cell[6]})
        if used:
            print('\nSCRIPTS used by the score (member: text)')
            for k in used:
                s = M.get(k, {}).get('script', '')
                print(f"  #{k}: {oneline(s, 300)}")
        ms = [(k, v) for k, v in M.items() if v['type'] == 'script' and v.get('stype') == 'movie']
        for k, v in ms:
            print(f"  movie script #{k}: {oneline(v.get('script', ''), 300)}")
    print()


def main(argv):
    all_bm = '--all-bitmaps' in argv
    no_score = '--no-score' in argv
    args = [a for a in argv if not a.startswith('--')]
    cat = catalog_items()
    if '--topic' in argv:
        ids = args
        args = []
        for i in ids:
            c = next((c for c in cat if c[0] == i or c[2].endswith('/' + i)), None)
            if not c: sys.exit(f'no catalog item {i}')
            print(f"# {c[0]} \"{c[1]}\" {c[2]}: {' '.join(c[3])}" + (f"   unused: {' '.join(c[4])}" if c[4] else ''))
            args += c[3]
    if not args:
        print(__doc__); sys.exit(2)
    for m in args: digest(m, all_bm, not no_score, cat)


if __name__ == '__main__':
    main(sys.argv[1:])
