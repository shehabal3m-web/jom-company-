import re

with open('js/data.js', 'r', encoding='utf-8') as f:
    txt = f.read()

# Check Wadi Shab
for m in re.finditer(r'id:\s*"([^"]+)"[\s\S]{1,300}?image:\s*"([^"]+)"', txt):
    pid = m.group(1)
    url = m.group(2)
    if any(k in pid for k in ['shab', 'darbat', 'nizwa', 'jebel', 'wahiba', 'musandam']):
        print(f'{pid}: {url}')
