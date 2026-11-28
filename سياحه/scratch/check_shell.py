import sys
sys.stdout.reconfigure(encoding='utf-8')

with open('index.html', 'r', encoding='utf-8') as f:
    txt = f.read()

found = 'menu-brand-shell' in txt
asset_path = 'assets/shell.png' in txt
print('menu-brand-shell in HTML:', found)
print('assets/shell.png in HTML:', asset_path)
