import re
import os

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

links = re.findall(r'href=[\'"](css/[^\'"]+)[\'"]', html)
scripts = re.findall(r'src=[\'"](js/[^\'"]+)[\'"]', html)

print('CSS files:')
for l in links:
    print(f'  {l}: exists={os.path.isfile(l)}')

print('JS files:')
for s in scripts:
    print(f'  {s}: exists={os.path.isfile(s)}')
