import os

keywords = ['rouhna', 'ROUHNA', 'رُوحنا', 'روحنا']
found_any = False

for root, dirs, files in os.walk('.'):
    if 'scratch' in root or '.git' in root:
        continue
    for f in files:
        if f.endswith(('.html', '.js', '.css')):
            p = os.path.join(root, f)
            with open(p, 'r', encoding='utf-8', errors='ignore') as fp:
                for line_no, line in enumerate(fp, 1):
                    for k in keywords:
                        if k in line:
                            print(f'Found "{k}" in {p}:{line_no} -> {line.strip()[:80]}')
                            found_any = True

if not found_any:
    print('ALL CLEAN! Zero occurrences of old brand names found.')
