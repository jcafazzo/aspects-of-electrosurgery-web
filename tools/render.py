"""Debug: render a score frame to PNG. usage: render.py web MOVIE frame out.png"""
import sys, json
from PIL import Image, ImageDraw
sys.path.insert(0, 'tools')
from bitmap import mac_palette
PAL = mac_palette()
def render(web, movie, fno):
    d = json.load(open(f'{web}/data/{movie}.json'))
    st = Image.new('RGBA', (d['stage']['w'], d['stage']['h']), PAL[d['stage']['color']] + (255,))
    fr = d['score'][fno-1]
    for ch in sorted(map(int, fr['s'])):
        mem, ink, x, y, w, h, smem, fc, bc, flg, blend, thick, typ = fr['s'][str(ch)]
        m = d['members'].get(str(mem))
        if not m: print('missing member', mem, 'ch', ch); continue
        inkn = ink & 0x3f
        if m['type'] in ('bitmap', 'richtext') and m.get('img'):
            im = Image.open(f"{web}/assets/{m['img']}").convert('RGBA')
            if m['type'] == 'bitmap':
                if m['bpp'] == 1:
                    px = im.load(); f, b = PAL[fc], PAL[bc]
                    for yy in range(im.height):
                        for xx in range(im.width):
                            v = px[xx, yy][0]
                            px[xx, yy] = (f + (255,)) if v < 128 else ((b + (255,)) if inkn == 0 else (0, 0, 0, 0))
                elif inkn in (36, 8):
                    bg = PAL[bc]; px = im.load()
                    for yy in range(im.height):
                        for xx in range(im.width):
                            if px[xx, yy][:3] == bg: px[xx, yy] = (0, 0, 0, 0)
                if (im.width, im.height) != (w, h) and w > 0 and h > 0: im = im.resize((w, h))
                st.alpha_composite(im, (max(0, x - m['regx']), max(0, y - m['regy']))) if x - m['regx'] >= 0 and y - m['regy'] >= 0 else st.paste(im, (x - m['regx'], y - m['regy']), im)
            else:
                st.paste(im, (x, y), im)
        else:
            dr = ImageDraw.Draw(st); dr.rectangle([x, y, x+w, y+h], outline=(255, 0, 255, 255)); dr.text((x+2, y+2), f"{m['type']}:{m.get('name','')}:{(m.get('text') or '')[:30]}", fill=(255, 0, 255, 255))
        print(ch, mem, m['type'], m.get('name'), 'ink', inkn, hex(ink), x, y, w, h, 'script', smem)
    print('main', fr['m'])
    return st
if __name__ == '__main__':
    render(sys.argv[1], sys.argv[2], int(sys.argv[3])).convert('RGB').save(sys.argv[4])
