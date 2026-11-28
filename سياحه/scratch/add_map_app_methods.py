import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('js/app.js', 'r', encoding='utf-8') as f:
    app_js = f.read()

# 1. Add `this.initOmanMap();` in `init()`
if 'this.initOmanMap();' not in app_js:
    app_js = app_js.replace(
        'this.initIconicPlaces();',
        'this.initIconicPlaces();\n    this.initOmanMap();'
    )

# 2. Add `this.updateOmanMapLanguage();` in `setLanguage()`
if 'this.updateOmanMapLanguage();' not in app_js:
    app_js = app_js.replace(
        'this.renderIconicPlaces();',
        'this.renderIconicPlaces();\n    this.updateOmanMapLanguage();'
    )

# 3. Add translations for Map into T
map_translations = '''      mapNav: {
        ar: "خريطة عُمان",
        en: "Oman Map",
        fr: "Carte d'Oman",
        de: "Oman-Karte",
        es: "Mapa de Omán",
        ru: "Карта Омана",
        zh: "阿曼地图"
      },
      mapBadge: {
        ar: "خريطة سياحية تفاعلية • ٣٤ معلماً ووجهة استثنائية",
        en: "Interactive Tourism Map • 34 Extraordinary Landmarks",
        fr: "Carte touristique interactive • 34 merveilles d'Oman",
        de: "Interaktive Tourismuskarte • 34 Reiseziele in Oman",
        es: "Mapa turístico interactivo • 34 destinos en Omán",
        ru: "Интерактивная туристическая карта • 34 достопримечательности Омана",
        zh: "互动旅游地图 • 34处阿曼非凡景点"
      },
      mapTitle: {
        ar: "خريطة سلطنة عُمان السياحية التفاعلية",
        en: "Interactive Oman Tourism Map",
        fr: "Carte touristique interactive du Sultanat d'Oman",
        de: "Interaktive Tourismuskarte des Sultanats Oman",
        es: "Mapa turístico interactivo del Sultanato de Omán",
        ru: "Интерактивная туристическая карта Султаната Оман",
        zh: "阿曼苏丹国互动旅游地图"
      },
      mapDesc: {
        ar: "استكشف جغرافية السلطنة العريقة عبر خريطة حيّة توضح أهم المعالم والوجهات السياحية المتاحة للسائح مع درجات الحرارة ومواقعها الدقيقة — انقر على أي نقطة للاستكشاف أو حلّق مباشرة لأي محافظة.",
        en: "Explore Oman’s ancient geography through a live map showcasing prime tourist attractions with live temperatures and pinpoint coordinates — click any pin to explore or fly directly to any governorate.",
        fr: "Explorez la géographie légendaire d'Oman à travers une carte interactive dévoilant les sites touristiques incontournables, températures réelles et coordonnées précises.",
        de: "Erkunden Sie die Geografie Omans auf einer interaktiven Live-Karte mit den wichtigsten Sehenswürdigkeiten, Temperaturen und genauen Standorten.",
        es: "Explora la legendaria geografía de Omán a través de un mapa interactivo con las principales atracciones turísticas, temperaturas en vivo y ubicaciones exactas.",
        ru: "Исследуйте легендарную географию Омана на интерактивной карте с главными достопримечательностями, актуальными температурами и точными локациями.",
        zh: "通过实时地图探索阿曼传奇地理，展现标志性旅游景点、实时气温与精确坐标——点击任意地标即可探索。"
      },
      mapQuickJump: {
        ar: "الانتقال السريع للمحافظة:",
        en: "Quick Jump to Governorate:",
        fr: "Accès rapide aux gouvernorats :",
        de: "Schnellzugriff auf Gouvernements:",
        es: "Salto rápido a la gobernación:",
        ru: "Быстрый переход к мухафазе:",
        zh: "快速跳转至省份："
      },
      mapVisiblePoints: {
        ar: "معلماً سياحياً متاحاً للسائح",
        en: "tourist landmarks available",
        fr: "sites touristiques disponibles",
        de: "Sehenswürdigkeiten verfügbar",
        es: "lugares turísticos disponibles",
        ru: "туристических мест доступно",
        zh: "个旅游地标可用"
      },
      mapLayerDark: {
        ar: "خريطة ليلية فاخرة",
        en: "Luxury Dark Map",
        fr: "Carte sombre de luxe",
        de: "Luxus-Dunkelkarte",
        es: "Mapa oscuro de lujo",
        ru: "Тёмная карта люкс",
        zh: "奢华夜景地图"
      },
      mapLayerSatellite: {
        ar: "أقمار صناعية وتضاريس",
        en: "Satellite & Terrain",
        fr: "Satellite & Relief",
        de: "Satellit & Gelände",
        es: "Satélite y relieve",
        ru: "Спутник и рельеф",
        zh: "卫星与地形"
      },
      mapLayerStreet: {
        ar: "شوارع ومعالم",
        en: "Street & Landmarks",
        fr: "Rues & Repères",
        de: "Straßen & Orte",
        es: "Calles y puntos",
        ru: "Улицы и объекты",
        zh: "街区与地标"
      },
      mapResetView: {
        ar: "إعادة ضبط النطاق",
        en: "Reset Overview",
        fr: "Réinitialiser la vue",
        de: "Ansicht zurücksetzen",
        es: "Restablecer vista",
        ru: "Сброс обзора",
        zh: "重置全景"
      },
      mapStripTitle: {
        ar: "أبرز الوجهات السياحية (اضغط للتحليق المباشر للموقع):",
        en: "Top Tourist Destinations (Click to fly to location):",
        fr: "Destinations phares (Cliquez pour survoler) :",
        de: "Top-Reiseziele (Klicken zum direkten Anfliegen):",
        es: "Destinos principales (Haz clic para volar a la ubicación):",
        ru: "Главные направления (Нажмите для быстрого перемещения):",
        zh: "热门旅游目的地（点击直达位置）："
      },
      mapPlanTrip: {
        ar: "صمم رحلتك لهذا المعلم",
        en: "Plan Trip to this Landmark",
        fr: "Planifier ce site",
        de: "Reise hierher planen",
        es: "Planear viaje aquí",
        ru: "Спланировать сюда",
        zh: "规划前往此景点的行程"
      },
      mapDirections: {
        ar: "الاتجاهات عبر Google Maps",
        en: "Google Maps Directions",
        fr: "Itinéraire Google Maps",
        de: "Google Maps Route",
        es: "Direcciones en Google Maps",
        ru: "Маршрут в Google Maps",
        zh: "Google 地图导航"
      },
'''

if 'mapNav:' not in app_js:
    app_js = app_js.replace(
        '      plannerTitle: {',
        map_translations + '      plannerTitle: {'
    )

# 4. Append Map Implementation methods to OmanCycleApp class
# Find the end of OmanCycleApp class before document.addEventListener
map_methods = '''
  /* ==========================================================================
     INTERACTIVE OMAN MAP SYSTEM (Leaflet & 34 Tourist Destinations)
     ========================================================================== */

  initOmanMap() {
    const mapCanvas = document.getElementById("oman-map-canvas");
    if (!mapCanvas || typeof L === "undefined") return;

    this.activeMapCategory = "all";
    this.activeMapRegion = "all";
    this.mapMarkers = [];
    this.mapMarkerById = {};

    this.omanCenter = [21.8, 57.2];
    this.omanDefaultZoom = window.innerWidth < 768 ? 6.2 : 7.0;

    // Initialize Leaflet Map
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
    this.tileLayers.dark.addTo(this.map);

    // Style switchers
    document.querySelectorAll(".map-layer-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const layer = btn.getAttribute("data-layer");
        if (layer === this.activeTileLayer) return;

        document.querySelectorAll(".map-layer-btn").forEach(b => b.classList.toggle("active", b === btn));
        this.map.removeLayer(this.tileLayers[this.activeTileLayer]);
        this.tileLayers[layer].addTo(this.map);
        this.activeTileLayer = layer;
      });
    });

    // Reset view
    const resetBtn = document.getElementById("map-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        this.activeMapRegion = "all";
        this.activeMapCategory = "all";
        document.querySelectorAll(".map-region-chip").forEach(c => c.classList.toggle("active", c.getAttribute("data-region") === "all"));
        document.querySelectorAll(".map-cat-pill").forEach(p => p.classList.toggle("active", p.getAttribute("data-cat") === "all"));
        this.map.flyTo(this.omanCenter, this.omanDefaultZoom, { duration: 1.2 });
        this.renderMapMarkers();
        this.renderMapTouristStrip();
      });
    }

    // Region Jumps
    const regionCoords = {
      all: { center: [21.8, 57.2], zoom: this.omanDefaultZoom },
      muscat: { center: [23.59, 58.48], zoom: 11.2 },
      dhofar: { center: [17.15, 54.22], zoom: 9.8 },
      dakhiliyah: { center: [23.05, 57.42], zoom: 10.0 },
      sharqiyah: { center: [22.65, 59.20], zoom: 9.6 },
      musandam: { center: [26.15, 56.28], zoom: 11.0 },
      batinah: { center: [23.45, 57.55], zoom: 10.2 },
      dhahirah: { center: [23.23, 56.52], zoom: 10.5 }
    };

    document.querySelectorAll(".map-region-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        const region = chip.getAttribute("data-region");
        this.activeMapRegion = region;
        document.querySelectorAll(".map-region-chip").forEach(c => c.classList.toggle("active", c === chip));

        if (regionCoords[region]) {
          this.map.flyTo(regionCoords[region].center, regionCoords[region].zoom, { duration: 1.4 });
        }
        this.renderMapMarkers();
        this.renderMapTouristStrip();
      });
    });

    // Strip scroll buttons
    const strip = document.getElementById("map-tourist-strip");
    const prevBtn = document.getElementById("map-strip-scroll-prev");
    const nextBtn = document.getElementById("map-strip-scroll-next");
    if (strip && prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => {
        const delta = this.currentLanguage === "ar" ? 280 : -280;
        strip.scrollBy({ left: delta, behavior: "smooth" });
      });
      nextBtn.addEventListener("click", () => {
        const delta = this.currentLanguage === "ar" ? -280 : 280;
        strip.scrollBy({ left: delta, behavior: "smooth" });
      });
    }

    this.renderMapCategoryPills();
    this.renderMapMarkers();
    this.renderMapTouristStrip();

    window.addEventListener("resize", () => {
      if (this.map) this.map.invalidateSize();
    });

    setTimeout(() => {
      if (this.map) this.map.invalidateSize();
    }, 400);
  }

  getMapPinSvg(category) {
    switch (category) {
      case "wadis":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`;
      case "caves":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
      case "mountains":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`;
      case "desert":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`;
      case "coast":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12h20M2 18h20M2 6h20"/></svg>`;
      case "agriculture":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`;
      case "souqs":
      case "heritage":
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
    }
  }

  renderMapCategoryPills() {
    const container = document.getElementById("map-category-pills");
    if (!container || !omanCycleData.mapPoints) return;

    const isAr = this.currentLanguage === "ar";
    const categories = [
      { id: "all", label: { ar: "جميع المعالم", en: "All Places", fr: "Tous les sites", de: "Alle Orte", es: "Todos los lugares", ru: "Все места", zh: "全部景点" } },
      { id: "wadis", label: { ar: "أودية وشلالات", en: "Wadis & Falls", fr: "Wadis et cascades", de: "Wadis & Fälle", es: "Uadis y cascadas", ru: "Вади и водопады", zh: "山谷与瀑布" } },
      { id: "mountains", label: { ar: "قمم وجبال", en: "Peaks & Mountains", fr: "Sommets & Montagnes", de: "Gipfel & Berge", es: "Cumbres y montañas", ru: "Вершины и горы", zh: "山峰与高山" } },
      { id: "caves", label: { ar: "كهوف ومغامرات", en: "Caves & Wonders", fr: "Grottes & Mystères", de: "Höhlen & Wunder", es: "Cuevas y misterios", ru: "Пещеры и чудеса", zh: "洞穴与奇观" } },
      { id: "heritage", label: { ar: "قلاع وتراث", en: "Citadels & Heritage", fr: "Forts & Patrimoine", de: "Festungen & Erbe", es: "Fortalezas y patrimonio", ru: "Крепости и наследие", zh: "城堡与古迹" } },
      { id: "souqs", label: { ar: "أسواق شعبية", en: "Traditional Souqs", fr: "Souks traditionnels", de: "Traditionelle Souks", es: "Zocos tradicionales", ru: "Традиционные рынки", zh: "传统集市" } },
      { id: "agriculture", label: { ar: "واحات ومزارع", en: "Oases & Orchards", fr: "Oasis & Vergers", de: "Oasen & Gärten", es: "Oasis y huertos", ru: "Оазисы и сады", zh: "绿洲与果园" } },
      { id: "desert", label: { ar: "صحراء ورمال", en: "Desert & Dunes", fr: "Désert & Dunes", de: "Wüste & Dünen", es: "Desierto y dunas", ru: "Пустыня и дюны", zh: "沙漠与星空" } },
      { id: "coast", label: { ar: "شواطئ ومضايق", en: "Coast & Fjords", fr: "Côtes & Fjords", de: "Küsten & Fjorde", es: "Costas y fiordos", ru: "Побережье и фьорды", zh: "海湾与峡湾" } }
    ];

    const counts = {};
    omanCycleData.mapPoints.forEach(p => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    counts["all"] = omanCycleData.mapPoints.length;

    container.innerHTML = categories.map(cat => {
      const label = cat.label[this.currentLanguage] || cat.label["ar"];
      const count = counts[cat.id] || 0;
      const activeClass = cat.id === this.activeMapCategory ? "active" : "";
      return `<button class="map-cat-pill ${activeClass}" data-cat="${cat.id}">
        <span>${label}</span>
        <span class="pill-count">${count}</span>
      </button>`;
    }).join("");

    container.querySelectorAll(".map-cat-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        const cat = btn.getAttribute("data-cat");
        this.activeMapCategory = cat;
        container.querySelectorAll(".map-cat-pill").forEach(b => b.classList.toggle("active", b === btn));
        this.renderMapMarkers();
        this.renderMapTouristStrip();
      });
    });
  }

  getFilteredMapPoints() {
    if (!omanCycleData.mapPoints) return [];
    return omanCycleData.mapPoints.filter(p => {
      const matchCat = this.activeMapCategory === "all" || p.category === this.activeMapCategory;
      const matchRegion = this.activeMapRegion === "all" || p.governorate.key === this.activeMapRegion;
      return matchCat && matchRegion;
    });
  }

  renderMapMarkers() {
    if (!this.map || !omanCycleData.mapPoints) return;

    // Clear existing markers
    this.mapMarkers.forEach(m => this.map.removeLayer(m));
    this.mapMarkers = [];
    this.mapMarkerById = {};

    const filtered = this.getFilteredMapPoints();

    // Update count indicator
    const countEl = document.getElementById("map-points-count");
    if (countEl) countEl.textContent = filtered.length;

    const lang = this.currentLanguage;
    const isAr = lang === "ar";

    filtered.forEach(p => {
      const name = p.name[lang] || p.name["ar"];
      const reg = p.governorate[lang] || p.governorate["ar"];
      const desc = p.description[lang] || p.description["ar"];
      const badge = p.badge[lang] || p.badge["ar"];
      const catName = p.categoryName[lang] || p.categoryName["ar"];
      const tempDisplay = p.tempDesc ? (p.tempDesc[lang] || p.tempDesc["ar"]) : p.temp;
      const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${p.lat},${p.lng}`;

      const iconHtml = `
        <div class="oman-map-pin ${p.category}" id="pin-${p.id}" title="${name}">
          <div class="pin-pulse"></div>
          <div class="pin-disc">
            <span class="pin-icon">${this.getMapPinSvg(p.category)}</span>
          </div>
          <div class="pin-label-pill">${name}</div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: "oman-map-marker",
        html: iconHtml,
        iconSize: [38, 38],
        iconAnchor: [19, 19],
        popupAnchor: [0, -22]
      });

      const highlightsHtml = (p.highlights || []).map(h => {
        const hText = h[lang] || h["ar"];
        return `<span class="map-popup-chip">${hText}</span>`;
      }).join("");

      const popupHtml = `
        <div class="map-popup-card">
          <div class="map-popup-media">
            <img src="${p.image}" alt="${name}" class="map-popup-img" loading="lazy">
            <div class="map-popup-overlay"></div>
            <span class="map-popup-category-badge">${catName}</span>
            <div class="map-popup-temp-badge">
              <span class="live-pulse-dot" style="width: 5px; height: 5px;"></span>
              <span>${tempDisplay}</span>
            </div>
          </div>
          <div class="map-popup-body">
            <div class="map-popup-region">${reg}</div>
            <h3 class="map-popup-title">${name}</h3>
            <p class="map-popup-desc">${desc}</p>
            <div class="map-popup-highlights">${highlightsHtml}</div>
            <div class="map-popup-actions">
              <button class="btn-popup-plan" data-action="open-planner" data-place-name="${name}">
                ${isAr ? "صمم رحلتك لهذا المعلم" : "Plan Trip Here"}
              </button>
              <a href="${directionsUrl}" target="_blank" rel="noopener noreferrer" class="btn-popup-directions" title="${isAr ? 'فتح في خرائط جوجل' : 'Google Maps'}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                <span>${isAr ? "الاتجاهات" : "Route"}</span>
              </a>
            </div>
          </div>
        </div>
      `;

      const marker = L.marker([p.lat, p.lng], { icon: customIcon });
      marker.bindPopup(popupHtml, { maxWidth: 320 });

      marker.on("click", () => {
        this.highlightActiveCardInStrip(p.id);
      });

      marker.addTo(this.map);
      this.mapMarkers.push(marker);
      this.mapMarkerById[p.id] = { marker, data: p };
    });
  }

  renderMapTouristStrip() {
    const strip = document.getElementById("map-tourist-strip");
    if (!strip) return;

    const filtered = this.getFilteredMapPoints();
    const lang = this.currentLanguage;
    const isAr = lang === "ar";

    if (filtered.length === 0) {
      strip.innerHTML = `<div style="padding: 20px; color: rgba(255,255,255,0.6); font-size: 13px;">${isAr ? "لا توجد معالم مطابقة لهذا التصنيف" : "No landmarks match this filter"}</div>`;
      return;
    }

    strip.innerHTML = filtered.map(p => {
      const name = p.name[lang] || p.name["ar"];
      const reg = p.governorate[lang] || p.governorate["ar"];
      const tempDisplay = p.tempDesc ? (p.tempDesc[lang] || p.tempDesc["ar"]) : p.temp;

      return `
        <div class="map-tourist-card" data-place-id="${p.id}" id="strip-card-${p.id}">
          <div class="card-strip-thumb">
            <img src="${p.image}" alt="${name}" class="card-strip-img" loading="lazy">
            <div class="card-strip-temp">${p.temp}</div>
          </div>
          <div class="card-strip-content">
            <span class="card-strip-governorate">${reg}</span>
            <span class="card-strip-name" title="${name}">${name}</span>
            <div class="card-strip-footer">
              <span>${p.categoryName[lang] || p.categoryName["ar"]}</span>
              <span class="card-strip-fly-btn">${isAr ? "حلّق للموقع &#8592;" : "Fly to &#8594;"}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");

    strip.querySelectorAll(".map-tourist-card").forEach(card => {
      card.addEventListener("click", () => {
        const id = card.getAttribute("data-place-id");
        this.flyToMapPlace(id);
      });
    });
  }

  flyToMapPlace(placeId) {
    const entry = this.mapMarkerById[placeId];
    if (!entry || !this.map) return;

    const p = entry.data;
    const marker = entry.marker;

    this.highlightActiveCardInStrip(placeId);

    // Smooth fly animation to the pin
    this.map.flyTo([p.lat, p.lng], 13.5, {
      duration: 1.4,
      easeLinearity: 0.25
    });

    setTimeout(() => {
      marker.openPopup();
    }, 1200);
  }

  highlightActiveCardInStrip(placeId) {
    const strip = document.getElementById("map-tourist-strip");
    if (!strip) return;

    strip.querySelectorAll(".map-tourist-card").forEach(c => {
      const match = c.getAttribute("data-place-id") === placeId;
      c.classList.toggle("active", match);
      if (match) {
        c.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
  }

  updateOmanMapLanguage() {
    this.renderMapCategoryPills();
    this.renderMapMarkers();
    this.renderMapTouristStrip();
  }
'''

# Find the end of OmanCycleApp class
# It ends right before document.addEventListener("DOMContentLoaded", () => {
target_app_end = 'document.addEventListener("DOMContentLoaded", () => {'
if target_app_end in app_js:
    # Find last closing brace before target_app_end
    last_brace_idx = app_js.rfind('}', 0, app_js.find(target_app_end))
    if last_brace_idx != -1:
        app_js = app_js[:last_brace_idx] + map_methods + '\n}\n\n' + app_js[app_js.find(target_app_end):]
        with open('js/app.js', 'w', encoding='utf-8') as f:
            f.write(app_js)
        print("Successfully integrated Oman Map methods into OmanCycleApp class in js/app.js")
    else:
        print("Could not find class closing brace")
else:
    print("Could not find DOMContentLoaded in js/app.js")
