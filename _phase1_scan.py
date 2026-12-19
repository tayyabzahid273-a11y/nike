import os, re
root = os.path.dirname(os.path.abspath(__file__))
skip = {'node_modules', '.git'}
pat = re.compile(r'.{0,60}myshopify\.com.{0,60}', re.S)
counts = {}
for dirpath, dirnames, filenames in os.walk(root):
    dirnames[:] = [d for d in dirnames if d not in skip]
    for fn in filenames:
        p = os.path.join(dirpath, fn)
        try:
            with open(p, 'r', encoding='utf-8', errors='ignore') as f:
                data = f.read()
        except Exception:
            continue
        hits = list(pat.finditer(data))
        if hits:
            rel = os.path.relpath(p, root).replace('\\', '/')
            counts[rel] = len(hits)
            print(f'== {rel} : {len(hits)} hits')
            for m in hits[:25]:
                print('    ', repr(m.group(0)))
            if len(hits) > 25:
                print(f'    ... {len(hits)-25} more')
print()
print('TOTAL FILES:', len(counts), 'TOTAL HITS:', sum(counts.values()))
