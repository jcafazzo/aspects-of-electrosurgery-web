import struct
from PIL import Image

def mac_palette():
    v = [0xFF,0xCC,0x99,0x66,0x33,0x00]; pal = []
    for r in v:
        for g in v:
            for b in v: pal.append((r,g,b))
    pal = pal[:215]
    ramp = [0xEE,0xDD,0xBB,0xAA,0x88,0x77,0x55,0x44,0x22,0x11]
    pal += [(x,0,0) for x in ramp] + [(0,x,0) for x in ramp] + [(0,0,x) for x in ramp] + [(x,x,x) for x in ramp]
    pal.append((0,0,0)); return pal

def gray_palette(): return [(255-i,)*3 for i in range(256)]

def bitmap_info(spec):
    pitch = struct.unpack_from('>H', spec, 0)[0] & 0x7fff
    t,l,b,r = struct.unpack_from('>4h', spec, 2)
    regy, regx = struct.unpack_from('>2h', spec, 18)
    bpp, clutlib, clut = 1, -1, 0
    if len(spec) >= 28:
        bpp = spec[23]; clutlib, clut = struct.unpack_from('>2h', spec, 24)
    return dict(pitch=pitch, top=t, left=l, bottom=b, right=r, w=r-l, h=b-t, regx=regx-l, regy=regy-t, bpp=bpp, clut=clut, clutlib=clutlib, extra=spec[10:18].hex())

def unpackbits(d, want):
    out = bytearray(); i = 0; n = len(d)
    while i < n and len(out) < want:
        c = d[i]; i += 1
        if c < 128:
            out += d[i:i+c+1]; i += c+1
        elif c > 128:
            out += bytes([d[i]]) * (257-c); i += 1
    return bytes(out)

def decode(info, data, pal):
    w, h, pitch, bpp = info['w'], info['h'], info['pitch'], info['bpp']
    if w <= 0 or h <= 0: return None
    if bpp == 32: pitch = w*4
    elif bpp == 16: pitch = w*2
    want = pitch*h
    comp = len(data) != want
    raw = unpackbits(data, want) if comp else data
    if len(raw) < want: raw = raw + bytes(want-len(raw))
    if bpp == 1:
        im = Image.frombytes('1', (w, h), raw, 'raw', '1;I', pitch)
        return im.convert('L')
    if bpp in (2, 4, 8):
        if bpp == 8:
            im = Image.frombytes('P', (w, h), raw, 'raw', 'P', pitch)
        else:
            px = bytearray(w*h); per = 8//bpp; mask = (1<<bpp)-1
            for y in range(h):
                row = raw[y*pitch:(y+1)*pitch]
                for x in range(w):
                    px[y*w+x] = (row[x//per] >> (8-bpp-(x%per)*bpp)) & mask
            im = Image.frombytes('P', (w, h), bytes(px))
        flat = [c for rgb in pal for c in rgb]
        im.putpalette(flat + [0]*(768-len(flat)))
        return im
    if bpp == 16:
        px = bytearray(w*h*3)
        for y in range(h):
            row = raw[y*pitch:(y+1)*pitch]
            for x in range(w):
                v = (row[x]<<8 | row[w+x]) if comp else (row[2*x]<<8 | row[2*x+1])
                o = (y*w+x)*3
                px[o] = ((v>>10)&31)*255//31; px[o+1] = ((v>>5)&31)*255//31; px[o+2] = (v&31)*255//31
        return Image.frombytes('RGB', (w, h), bytes(px))
    if bpp == 32:
        px = bytearray(w*h*3)
        for y in range(h):
            row = raw[y*pitch:(y+1)*pitch]
            for x in range(w):
                o = (y*w+x)*3
                if comp: px[o], px[o+1], px[o+2] = row[w+x], row[2*w+x], row[3*w+x]
                else: px[o], px[o+1], px[o+2] = row[4*x+1], row[4*x+2], row[4*x+3]
        return Image.frombytes('RGB', (w, h), bytes(px))
    return None
