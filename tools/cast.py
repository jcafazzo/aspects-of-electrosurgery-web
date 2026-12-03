"""Parse CAS*/CASt for Director 6 files."""
import struct, sys, os
sys.path.insert(0, os.path.dirname(__file__))
from rifx import Movie

TYPES = {1:'bitmap',2:'filmloop',3:'field',4:'palette',5:'picture',6:'sound',7:'button',8:'shape',9:'movie',10:'digitalvideo',11:'script',12:'richtext',13:'ole',14:'transition',15:'xtra'}

def parse_info(info):
    """returns (header dict, list of raw items)"""
    if len(info) < 20: return {}, []
    off, u1, u2, flags, scriptid = struct.unpack_from('>IIIII', info, 0)
    hdr = dict(flags=flags, scriptId=scriptid)
    p = off
    if p + 2 > len(info): return hdr, []
    n = struct.unpack_from('>H', info, p)[0]; p += 2
    offs = list(struct.unpack_from('>%dI' % n, info, p)); p += 4*n
    total = struct.unpack_from('>I', info, p)[0]; p += 4
    offs.append(total)
    items = [info[p+offs[i]:p+offs[i+1]] for i in range(n)]
    return hdr, items

def pstr(b):
    if not b: return ''
    return b[1:1+b[0]].decode('mac_roman', 'replace')

def members(m, min_member=1):
    cas = m.find('CAS*')[0]
    d = m.data(cas)
    ids = struct.unpack('>%dI' % (len(d)//4), d)
    out = []
    for i, sec in enumerate(ids):
        if not sec: continue
        c = m.data(sec)
        typ, ilen, slen = struct.unpack_from('>III', c, 0)
        info = c[12:12+ilen]; spec = c[12+ilen:12+ilen+slen]
        hdr, items = parse_info(info)
        mem = dict(num=i+min_member, sec=sec, type=TYPES.get(typ, typ), hdr=hdr, items=items, spec=spec,
                   script=items[0].decode('mac_roman', 'replace') if items and items[0] else '',
                   name=pstr(items[1]) if len(items) > 1 else '',
                   owned=m.owned.get(sec, {}))
        out.append(mem)
    return out

if __name__ == '__main__':
    m = Movie(sys.argv[1])
    for mem in members(m):
        print(mem['num'], mem['type'], repr(mem['name']), 'spec=%d' % len(mem['spec']), mem['spec'][:32].hex(), mem['owned'], [len(x) for x in mem['items']])
        if mem['script']:
            print('   | ' + mem['script'].replace('\r', '\n   | '))
