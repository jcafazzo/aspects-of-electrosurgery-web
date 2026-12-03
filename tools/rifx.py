"""Minimal Director RIFX (MV93) container reader."""
import struct

class Movie:
    def __init__(self, path):
        self.path = path
        self.d = open(path, 'rb').read()
        magic = self.d[:4]
        self.le = magic == b'XFIR'
        assert magic in (b'XFIR', b'RIFX'), magic
        self.e = '<' if self.le else '>'
        self.codec = self.tag(8)
        self.chunks = []  # index -> (fourcc, length, offset)
        self._mmap()
        self._keys()

    def tag(self, off):
        t = self.d[off:off+4]
        return (t[::-1] if self.le else t).decode('latin1')

    def u32(self, off): return struct.unpack_from(self.e+'I', self.d, off)[0]
    def u16(self, off): return struct.unpack_from(self.e+'H', self.d, off)[0]

    def _mmap(self):
        assert self.tag(12) == 'imap'
        mmap_off = self.u32(12+8+4)
        self.dirver_imap = self.u32(12+8+8)
        assert self.tag(mmap_off) == 'mmap', self.tag(mmap_off)
        p = mmap_off + 8
        hlen, elen = self.u16(p), self.u16(p+2)
        used = self.u32(p+8)
        q = p + hlen
        for i in range(used):
            o = q + i*elen
            self.chunks.append((self.tag(o), self.u32(o+4), self.u32(o+8)))

    def data(self, idx):
        cc, ln, off = self.chunks[idx]
        return self.d[off+8:off+8+ln]

    def find(self, cc):
        return [i for i, c in enumerate(self.chunks) if c[0] == cc]

    def _keys(self):
        self.keys = {}   # (ownerId, fourcc) -> sectionId
        self.owned = {}  # ownerId -> {fourcc: sectionId}
        ks = self.find('KEY*')
        if not ks: return
        k = self.data(ks[0])
        e = self.e
        es, es2, mx, used = struct.unpack_from(e+'HHII', k, 0)
        for i in range(used):
            sec, owner = struct.unpack_from(e+'II', k, 12+i*12)
            t = k[12+i*12+8:12+i*12+12]
            cc = (t[::-1] if self.le else t).decode('latin1')
            self.keys[(owner, cc)] = sec
            self.owned.setdefault(owner, {})[cc] = sec
