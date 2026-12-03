import sys, glob, collections, os
sys.path.insert(0, os.path.dirname(__file__))
from rifx import Movie
tot = collections.Counter(); vers = collections.Counter()
for p in sorted(glob.glob(sys.argv[1] + '/*.DIR')):
    m = Movie(p)
    c = collections.Counter(x[0] for x in m.chunks)
    tot.update(c); vers[(m.codec, hex(m.dirver_imap))] += 1
print(vers); print(tot)
