import os, re
root = os.path.dirname(os.path.abspath(__file__))
skip = {'node_modules', '.git'}
pats = {
    'shopify(ci)': re.compile(r'shopify', re.I),
    'nike-makknzjs': re.compile(r'nike-makknzjs', re.I),
    'products/': re.compile(r'products/'),
    'cart': re.compile(r'cart', re.I),
    'checkout': re.compile(r'checkout', re.I),
    'wa.me': re.compile(r'wa\.me'),
}
for name, pat in pats.items():
    print(f'### PATTERN {name}')
    total = 0
    for dirpath, dirnames, filenames in os.walk(root):
        dirnames[:] = [d for d in dirnames if d not in skip]
        for fn in filenames:
            p = os.path.join(dirpath, fn)
            try:
                with open(p, 'r', encoding='utf-8', errors='ignore') as f:
                    data = f.read()
            except Exception:
                continue
            hits = pat.findall(data)
            if hits:
                rel = os.path.relpath(p, root).replace('\\', '/')
                total += len(hits)
                print(f'  {rel} : {len(hits)}')
    print(f'  TOTAL: {total}')
    print()
