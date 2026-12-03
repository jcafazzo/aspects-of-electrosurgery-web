"""Extract every movie into web/data/<NAME>.json + deduped assets in web/assets."""
import sys, os, glob, json, struct, hashlib, io, wave, collections
sys.path.insert(0, os.path.dirname(__file__))
from rifx import Movie
from cast import members, pstr
from bitmap import bitmap_info, decode, mac_palette, gray_palette
from score import frames, parse_labels
from PIL import Image

SRC, OUT = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]
os.makedirs(OUT + '/data', exist_ok=True); os.makedirs(OUT + '/assets', exist_ok=True)
MAC = mac_palette(); GRAY = gray_palette()
stats = collections.Counter()

def save_asset(data, ext):
    h = hashlib.sha1(data).hexdigest()[:16]
    p = f'{OUT}/assets/{h}.{ext}'
    if not os.path.exists(p):
        with open(p, 'wb') as f: f.write(data)
    return f'{h}.{ext}'

def png_bytes(im):
    b = io.BytesIO(); im.save(b, 'PNG', optimize=False); return b.getvalue()

def do_bitmap(m, mem):
    i = bitmap_info(mem['spec'])
    r = dict(w=i['w'], h=i['h'], regx=i['regx'], regy=i['regy'], bpp=i['bpp'])
    sec = mem['owned'].get('BITD')
    if sec is None: return r
    pal = GRAY if i['clut'] == -2 else MAC
    if i['clut'] not in (0,): stats[('clut', i['clut'], i['bpp'])] += 1
    try:
        im = decode(i, m.data(sec), pal)
    except Exception as e:
        stats['bitmap_fail'] += 1; return r
    if im is not None: r['img'] = save_asset(png_bytes(im), 'png')
    return r

def do_rte2(d, fore):
    if len(d) < 6: return None
    w, h, bpp = struct.unpack_from('>HHH', d, 0)
    if bpp != 4 or w == 0 or h == 0: stats[('rte2bpp', bpp)] += 1; return None
    px = bytearray(w*h*4); p = 6; x = y = 0; col = fore; n = len(d)
    def put(a, cnt):
        nonlocal x
        for _ in range(cnt):
            if x < w and y < h:
                o = (y*w+x)*4; px[o], px[o+1], px[o+2], px[o+3] = col[0], col[1], col[2], a*17
            x += 1
    while p < n and y < h:
        c = d[p]; p += 1
        if c == 0:
            k = d[p]; p += 1
            if k == 0: y += 1; x = 0
            else: x += k
        elif c == 0x0f:
            k = d[p]; p += 1; put(15, k)
        elif c < 0x0f: put(c, 1)
        elif c == 0x1f:
            col = (d[p], d[p+1], d[p+2]); p += 3
        else:
            stats[('rte2op', c)] += 1; break
    if y < h - 1 and p >= n: stats['rte2_short'] += 1
    return dict(w=w, h=h, img=save_asset(png_bytes(Image.frombytes('RGBA', (w, h), bytes(px))), 'png'))

def do_stxt(d):
    hl, tl, fl = struct.unpack_from('>III', d, 0)
    text = d[hl:hl+tl].decode('mac_roman', 'replace')
    f = d[hl+tl:hl+tl+fl]; runs = []
    if len(f) >= 2:
        n = struct.unpack_from('>H', f, 0)[0]
        for k in range(n):
            if 2+20*k+20 > len(f): break
            st, hgt, asc, font, style, _, size, r, g, b = struct.unpack_from('>IHHHBBHHHH', f, 2+20*k)
            runs.append(dict(start=st, font=font, style=style, size=size, color=[r>>8, g>>8, b>>8], lh=hgt))
    return text, runs

def do_snd(d):
    if len(d) < 20: return None
    try:
        fmt = struct.unpack_from('>H', d, 0)[0]; p = 2
        if fmt == 1:
            ns = struct.unpack_from('>H', d, p)[0]; p += 2 + 6*ns
        else: p += 2
        nc = struct.unpack_from('>H', d, p)[0]; p += 2
        hdr = None
        for k in range(nc):
            cmd, p1, p2 = struct.unpack_from('>HHI', d, p + 8*k)
            if cmd & 0x7fff in (0x50, 0x51): hdr = p2
        if hdr is None: hdr = p + 8*nc
        ptr, length, rate, ls, le, enc, bf = struct.unpack_from('>IIIIIBB', d, hdr)
        rate = rate / 65536.0; ch = 1; bits = 8
        if enc == 0xff:
            ch = length
            nfr = struct.unpack_from('>I', d, hdr+22)[0]
            bits = struct.unpack_from('>H', d, hdr+48)[0]
            data = d[hdr+64:hdr+64+nfr*ch*(bits//8)]
        elif enc == 0:
            data = d[hdr+22:hdr+22+length]
        else:
            stats[('snd_enc', enc)] += 1; return None
        if bits == 16:
            data = bytes(b for i in range(0, len(data)-1, 2) for b in (data[i+1], data[i]))
        b = io.BytesIO()
        with wave.open(b, 'wb') as w:
            w.setnchannels(ch); w.setsampwidth(bits//8); w.setframerate(int(round(rate))); w.writeframes(data)
        return dict(snd=save_asset(b.getvalue(), 'wav'), loop=bool(le > ls and le > 0 and ls > 0), dur=round(len(data)/(ch*(bits//8))/rate, 3))
    except Exception as e:
        stats['snd_fail'] += 1; print('sndfail', e, d[:80].hex(), len(d)); return None

def do_score(d):
    info, fr = frames(d); rs = info['recsize']; out = []
    for f in fr:
        a = struct.unpack_from('>HHHHHHHH', f, 0)
        main = {}
        if a[1]: main['script'] = a[1]
        if a[3]: main['snd1'] = a[3]
        if a[5]: main['snd2'] = a[5]
        if a[7]: main['trans'] = a[7]
        if f[21]: main['tempo'] = f[21]
        # legacy inline transition fields (bytes 16..20 of 2nd record unused in D5)
        sp = {}
        for ch in range(2, info['nch']):
            r = f[ch*rs:(ch+1)*rs]
            if not any(r): continue
            typ, ink, lib, mem, slib, smem, fc, bc, y, x, h, w, flg, blend, thick, u = struct.unpack_from('>BBhHHHBBhhhhBBBB', r, 0)
            if typ == 0 and mem == 0: continue
            if lib not in (0, 1): stats[('castlib', lib, mem, typ)] += 1
            stats[('stype', typ)] += 1; stats[('ink', ink & 0x3f)] += 1
            sp[ch-1] = [mem, ink, x, y, w, h, smem, fc, bc, flg, blend, thick, typ]
        out.append(dict(m=main, s=sp))
    return out

def do_fmap(d):
    # best-effort: find pascal-ish font names: u32 len + name
    names = {}
    try:
        mapLen, namesLen = struct.unpack_from('>II', d, 0)
        # header: 8 bytes, then map section: ... entries (u32 nameOffset, u16 platform, u16 id)
        p = 8; _a, _b, cnt, cnt2, esz, _c = struct.unpack_from('>IIIIHH', d, p)  # guess
    except Exception: pass
    return names

def extract(path):
    name = os.path.basename(path)[:-4].upper()
    m = Movie(path)
    cf = m.data(m.find('VWCF')[0])
    top, left, bottom, right, minm, maxm = struct.unpack_from('>hhhhHH', cf, 4)
    out = dict(name=name, stage=dict(w=right-left, h=bottom-top, color=struct.unpack_from('>H', cf, 26)[0]), members={}, labels=[], score=[])
    lb = m.find('VWLB')
    if lb: out['labels'] = parse_labels(m.data(lb[0]))
    sc = m.find('VWSC')
    if sc: out['score'] = do_score(m.data(sc[0]))
    fm = m.find('Fmap')
    if fm: out['fmap_raw'] = m.data(fm[0]).hex()
    for mem in members(m, minm):
        t = mem['type']; stats[('type', t)] += 1
        r = dict(type=t)
        if mem['name']: r['name'] = mem['name']
        s = mem['script'].replace('\r', '\n').rstrip()
        if s.strip(): r['script'] = s
        spec = mem['spec']
        if t == 'bitmap': r.update(do_bitmap(m, mem))
        elif t == 'script':
            r['stype'] = {1: 'score', 3: 'movie', 7: 'parent'}.get(struct.unpack_from('>H', spec, 0)[0], 'score') if len(spec) >= 2 else 'score'
        elif t in ('field', 'button'):
            b = spec
            border, gutter, shadow, ttype, align, br, bg, bb, scroll, rt, rl, rb, rr, maxh, tshadow, flags, theight = struct.unpack_from('>BBBBhHHHHhhhhHBBH', b, 0)
            r.update(border=border, margin=gutter, shadow=shadow, ttype=ttype, align=align, bg=[br>>8, bg>>8, bb>>8], w=rr-rl, h=rb-rt, flags=flags, tshadow=tshadow)
            if t == 'button' and len(b) >= 30: r['btype'] = struct.unpack_from('>H', b, 28)[0]
            sec = mem['owned'].get('STXT')
            if sec is not None: r['text'], r['runs'] = do_stxt(m.data(sec))
        elif t == 'richtext':
            rt, rl, rb, rr = struct.unpack_from('>hhhh', spec, 0)
            fore = tuple(spec[25:28]); bg = [spec[28], spec[30], spec[32]]
            r.update(w=rr-rl, h=rb-rt, fore=list(fore), bg=bg, spec=spec.hex())
            if 'RTE1' in mem['owned']: r['text'] = m.data(mem['owned']['RTE1']).decode('mac_roman', 'replace')
            if 'RTE2' in mem['owned']:
                x = do_rte2(m.data(mem['owned']['RTE2']), fore)
                if x: r.update(img=x['img'], w=x['w'], h=x['h'])
        elif t == 'shape':
            st, t_, l_, b_, r_, pat, fg, bgc, fill, line, ldir = struct.unpack_from('>HhhhhHBBBBB', spec, 0)
            r.update(shape=st, w=r_-l_, h=b_-t_, pattern=pat, fg=fg, bgc=bgc, fill=fill, line=line, ldir=ldir)
        elif t == 'sound':
            sec = mem['owned'].get('snd ')
            if sec is not None:
                x = do_snd(m.data(sec))
                if x: r.update(x); r['loop'] = not (mem['hdr'].get('flags', 0) & 0x10)
        elif t == 'digitalvideo':
            rt, rl, rb, rr, vflags = struct.unpack_from('>hhhhI', spec, 0)
            r.update(w=rr-rl, h=rb-rt, vflags=vflags, file=pstr(mem['items'][3]) if len(mem['items']) > 3 else '', dir=pstr(mem['items'][2]) if len(mem['items']) > 2 else '')
        elif t == 'transition':
            r.update(spec=spec.hex())
        elif t == 'filmloop':
            sec = mem['owned'].get('SCVW')
            rt, rl, rb, rr = struct.unpack_from('>hhhh', spec, 0)
            r.update(w=rr-rl, h=rb-rt, spec=spec.hex())
            if sec is not None: r['score'] = do_score(m.data(sec))
        else:
            r['spec'] = spec.hex(); stats[('othertype', t)] += 1
        out['members'][mem['num']] = r
    with open(f'{OUT}/data/{name}.json', 'w') as f: json.dump(out, f, separators=(',', ':'))
    return name

paths = sorted(glob.glob(SRC + '/*.DIR'))
if ONLY: paths = [p for p in paths if os.path.basename(p)[:-4] in ONLY]
for p in paths:
    try: extract(p)
    except Exception as e:
        import traceback; print('FAIL', p, e); traceback.print_exc()
for k, v in sorted(stats.items(), key=str): print(k, v)
