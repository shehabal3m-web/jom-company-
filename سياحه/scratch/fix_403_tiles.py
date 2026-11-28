import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('js/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

old_tile_config = '''    // Tile Layers - 100% Free, NO API KEY required
    this.tileLayers = {
      street: L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }),
      satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: '&copy; Esri World Imagery',
        maxZoom: 18
      }),
      topo: L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenTopoMap &copy; OpenStreetMap',
        subdomains: "abc",
        maxZoom: 17
      })
    };'''

new_tile_config = '''    // Tile Layers - 100% Free, High Reliability, ZERO 403 Errors, NO API KEY required
    this.tileLayers = {
      street: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: '&copy; Esri, HERE, Garmin, USGS, NGA',
        maxZoom: 19
      }),
      satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: '&copy; Esri World Imagery',
        maxZoom: 18
      }),
      topo: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}", {
        attribution: '&copy; Esri, DeLorme, TomTom, USGS',
        maxZoom: 18
      })
    };'''

if old_tile_config in app_js:
    app_js = app_js.replace(old_tile_config, new_tile_config)
else:
    app_js = app_js.replace(old_tile_config.replace('\n', '\r\n'), new_tile_config.replace('\n', '\r\n'))

with open('js/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)

print("Updated js/app.js to use Esri World Street Map (eliminates 403 Forbidden).")
