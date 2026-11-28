import sys

sys.stdout.reconfigure(encoding='utf-8')

# =========================================================================
# 1. Update index.html
# =========================================================================
with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

old_toggles = '''        <div class="map-style-toggles">
          <button class="map-layer-btn active" data-layer="dark" data-cursor="ليلي">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            <span data-i18n="mapLayerDark">خريطة ليلية فاخرة</span>
          </button>
          <button class="map-layer-btn" data-layer="satellite" data-cursor="أقمار">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
            <span data-i18n="mapLayerSatellite">أقمار صناعية وتضاريس</span>
          </button>
          <button class="map-layer-btn" data-layer="street" data-cursor="شوارع">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
            <span data-i18n="mapLayerStreet">شوارع ومعالم</span>
          </button>
        </div>'''

new_toggles = '''        <div class="map-style-toggles">
          <button class="map-layer-btn active" data-layer="street" data-cursor="عادية">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon><line x1="8" y1="2" x2="8" y2="18"></line><line x1="16" y1="6" x2="16" y2="22"></line></svg>
            <span data-i18n="mapLayerStreet">خريطة عادية</span>
          </button>
          <button class="map-layer-btn" data-layer="satellite" data-cursor="أقمار">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
            <span data-i18n="mapLayerSatellite">أقمار صناعية</span>
          </button>
          <button class="map-layer-btn" data-layer="topo" data-cursor="تضاريس">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
            <span data-i18n="mapLayerTopo">تضاريس طبيعية</span>
          </button>
        </div>'''

if old_toggles in html:
    html = html.replace(old_toggles, new_toggles)
else:
    # try windows CRLF
    html = html.replace(old_toggles.replace('\n', '\r\n'), new_toggles.replace('\n', '\r\n'))

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)
print("Updated index.html layer toggles.")

# =========================================================================
# 2. Update js/app.js
# =========================================================================
with open('js/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

# Replace tileLayers with OpenStreetMap standard (street) as default, zero API key!
old_map_init = '''    // Initialize Leaflet Map
    this.map = L.map("oman-map-canvas", {
      center: this.omanCenter,
      zoom: this.omanDefaultZoom,
      minZoom: 5.5,
      maxZoom: 18,
      zoomControl: true,
      scrollWheelZoom: false
    });

    // Tile Layers
    this.tileLayers = {
      dark: L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        attribution: '&copy; <a href="https://carto.com/">CARTO</a> &copy; OpenStreetMap',
        subdomains: "abcd",
        maxZoom: 19
      }),
      satellite: L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
        attribution: '&copy; Esri World Imagery',
        maxZoom: 18
      }),
      street: L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; OpenStreetMap contributors',
        maxZoom: 19
      })
    };

    this.activeTileLayer = "dark";
    this.tileLayers.dark.addTo(this.map);'''

new_map_init = '''    // Initialize Leaflet Map with Normal Street OpenStreetMap by default
    this.omanCenter = [21.5, 57.0];
    this.omanDefaultZoom = window.innerWidth < 768 ? 5.8 : 6.4;

    this.map = L.map("oman-map-canvas", {
      center: this.omanCenter,
      zoom: this.omanDefaultZoom,
      minZoom: 5.2,
      maxZoom: 18,
      zoomControl: true,
      scrollWheelZoom: false
    });

    // Tile Layers - 100% Free, NO API KEY required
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
    };

    // Default to the standard normal map (street)
    this.activeTileLayer = "street";
    this.tileLayers.street.addTo(this.map);'''

if old_map_init in app_js:
    app_js = app_js.replace(old_map_init, new_map_init)
else:
    app_js = app_js.replace(old_map_init.replace('\n', '\r\n'), new_map_init.replace('\n', '\r\n'))

# Also update the reset button behavior to fly back to full Oman bounds
old_reset = '''        this.map.flyTo(this.omanCenter, this.omanDefaultZoom, { duration: 1.2 });'''
new_reset = '''        this.map.flyTo([21.5, 57.0], window.innerWidth < 768 ? 5.8 : 6.4, { duration: 1.2 });'''
if old_reset in app_js:
    app_js = app_js.replace(old_reset, new_reset)
else:
    app_js = app_js.replace(old_reset.replace('\n', '\r\n'), new_reset.replace('\n', '\r\n'))

# Add translation for mapLayerTopo
if 'mapLayerTopo:' not in app_js:
    app_js = app_js.replace(
        'mapLayerStreet: {',
        '''mapLayerTopo: {
        ar: "تضاريس طبيعية",
        en: "Natural Terrain",
        fr: "Relief naturel",
        de: "Natürliches Relief",
        es: "Relieve natural",
        ru: "Природный рельеф",
        zh: "自然地形"
      },
      mapLayerStreet: {'''
    )

with open('js/app.js', 'w', encoding='utf-8') as f:
    f.write(app_js)
print("Updated js/app.js with normal map and topo layers.")

# =========================================================================
# 3. Update css/components.css to fix overlapping pin labels
# =========================================================================
with open('css/components.css', 'r', encoding='utf-8') as f:
    css = f.read()

old_pin_label = '''.pin-label-pill {
  position: absolute;
  bottom: -24px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background: rgba(18, 11, 8, 0.92);
  border: 1px solid rgba(212, 175, 55, 0.45);
  color: #fff;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
  pointer-events: none;
  opacity: 0.9;
  transition: opacity 0.2s, transform 0.2s;
}

.oman-map-pin:hover .pin-label-pill {
  opacity: 1;
  transform: translateX(-50%) translateY(2px);
  border-color: var(--color-gold-300);
}'''

new_pin_label = '''.pin-label-pill {
  position: absolute;
  bottom: -28px;
  left: 50%;
  transform: translateX(-50%) translateY(4px);
  white-space: nowrap;
  background: rgba(18, 11, 8, 0.96);
  border: 1.5px solid var(--color-gold-300);
  color: #fff;
  padding: 3px 10px;
  border-radius: 14px;
  font-size: 11px;
  font-weight: 700;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.75);
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
  z-index: 9999;
}

.oman-map-pin:hover .pin-label-pill,
.oman-map-pin.active .pin-label-pill {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}'''

if old_pin_label in css:
    css = css.replace(old_pin_label, new_pin_label)
else:
    css = css.replace(old_pin_label.replace('\n', '\r\n'), new_pin_label.replace('\n', '\r\n'))

with open('css/components.css', 'w', encoding='utf-8') as f:
    f.write(css)
print("Updated css/components.css to hide labels until pin hover/active.")
