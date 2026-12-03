"""Director 6 VWSC score + VWLB labels."""
import struct

def parse_labels(d):
    if not d: return []
    n = struct.unpack_from('>H', d, 0)[0]
    ents = [struct.unpack_from('>HH', d, 2+4*i) for i in range(n+1)]
    base = 2 + 4*(n+1)
    out = []
    for i in range(n):
        out.append((ents[i][0], d[base+ents[i][1]:base+ents[i+1][1]].decode('mac_roman', 'replace').strip('\r')))
    return out

def split_entries(d):
    total, hdr, offs_off, count, nb, esum = struct.unpack_from('>IiIIII', d, 0)
    offs = struct.unpack_from('>%dI' % (count+1), d, 12 + 12)
    base = 12 + 12 + 4*(count+1)
    # offsets are relative to offs_off start (12)? try: relative to start of offsets table
    return [d[12+offs_off-12+0:][0:0] for _ in ()], offs, base, (total, hdr, offs_off, count, nb, esum)

def parse(d):
    total, hdr, offs_off, count, nb, esum = struct.unpack_from('>IiIIII', d, 0)
    tbl = offs_off  # offset table position
    offs = struct.unpack_from('>%dI' % (count+1), d, tbl)
    base = tbl + 4*(count+1)
    ents = [d[base+offs[i]:base+offs[i+1]] for i in range(count)]
    return ents

def frames(e0):
    size, f1off, nframes, ver, recsize, nch, nchdisp = struct.unpack_from('>IIIHHHH', e0, 0)
    buf = bytearray(recsize*nch)
    p = f1off; out = []
    while p + 2 <= size:
        fsz = struct.unpack_from('>H', e0, p)[0]
        if fsz == 0: break
        q = p + 2; end = p + fsz
        while q < end:
            csz, coff = struct.unpack_from('>HH', e0, q); q += 4
            buf[coff:coff+csz] = e0[q:q+csz]; q += csz
        out.append(bytes(buf)); p = end
    return dict(nframes=nframes, ver=ver, recsize=recsize, nch=nch), out

if __name__ == '__main__':
    import sys, os
    sys.path.insert(0, os.path.dirname(__file__))
    from rifx import Movie
    m = Movie(sys.argv[1])
    d = m.data(m.find('VWSC')[0])
    print(struct.unpack_from('>IiIIII', d, 0), d[:64].hex())
    info, fr = frames(d); print(info, len(fr))
    rs = info['recsize']
    for fi in (0, 1, 2, len(fr)//2):
        f = fr[fi]; print('frame', fi+1)
        for ch in range(info['nch']):
            r = f[ch*rs:(ch+1)*rs]
            if any(r): print('  ', ch, r.hex())
    lb = m.find('VWLB'); print(parse_labels(m.data(lb[0])) if lb else None)
