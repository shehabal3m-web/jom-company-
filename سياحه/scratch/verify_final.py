with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

print('Checking index.html elements:')
print('  #oman-map exists:', 'id="oman-map"' in html)
print('  #oman-map-canvas exists:', 'id="oman-map-canvas"' in html)
print('  leaflet.css exists:', 'leaflet.css' in html)
print('  leaflet.js exists:', 'leaflet.js' in html)
print('  menu link exists:', 'href="#oman-map"' in html)
print('  Carto dark removed:', 'cartocdn.com' not in html)
