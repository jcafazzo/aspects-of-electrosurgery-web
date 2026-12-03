import sys, glob, os, collections, hashlib, re
sys.path.insert(0, os.path.dirname(__file__))
from rifx import Movie
from cast import members
out = sys.argv[2]; os.makedirs(out, exist_ok=True)
uniq = collections.Counter(); first = {}; types = collections.Counter(); words = collections.Counter()
total = 0
for p in sorted(glob.glob(sys.argv[1] + '/*.DIR')):
    name = os.path.basename(p)[:-4]
    m = Movie(p)
    with open(f'{out}/{name}.ls', 'w') as f:
        for mem in members(m):
            types[mem['type']] += 1
            s = mem['script'].replace('\r', '\n').strip()
            if not s: continue
            total += 1
            f.write(f"-- ===== member {mem['num']} [{mem['type']}] name={mem['name']!r} spec={mem['spec'].hex()}\n{s}\n\n")
            norm = re.sub(r'\s+', ' ', s.lower())
            uniq[norm] += 1; first.setdefault(norm, (name, mem['num']))
            for w in re.findall(r'[a-zA-Z_]\w*', re.sub(r'"[^"]*"', '', re.sub(r'--.*', '', s))): words[w.lower()] += 1
print('types', types); print('scripts', total, 'unique', len(uniq))
print('lines', sum(n.count('\n') for n in []))
print(' '.join(f'{w}:{c}' for w, c in words.most_common(400)))
