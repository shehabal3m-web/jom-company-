import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('index.html', 'r', encoding='utf-8') as f:
    html = f.read()

# 1. Add Leaflet CSS
leaflet_css = '''  <!-- Leaflet CSS for Oman Interactive Map -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
'''
if 'leaflet.css' not in html:
    html = html.replace('  <!-- Stylesheets -->', leaflet_css + '\n  <!-- Stylesheets -->')

# 2. Add menu link
menu_link = '          <li><a href="#oman-map" class="menu-nav-link" data-i18n="mapNav">خريطة عُمان</a></li>'
if 'href="#oman-map"' not in html:
    target_menu = '          <li><a href="#iconic-places" class="menu-nav-link" data-i18n="iconicPlacesNav">أشهر المعالم</a></li>'
    html = html.replace(target_menu, target_menu + '\n' + menu_link)

# 3. Add footer link
footer_link = '        <li><a href="#oman-map" data-i18n="mapNav">خريطة عُمان</a></li>'
if footer_link not in html:
    target_footer = '        <li><a href="#iconic-places" data-i18n="iconicPlacesNav">أشهر المعالم</a></li>'
    html = html.replace(target_footer, target_footer + '\n' + footer_link)

# 4. Add Leaflet JS
leaflet_js = '  <!-- Leaflet Interactive Map Engine -->\n  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>'
if 'leaflet.js' not in html:
    html = html.replace('  <script src="js/data.js"></script>', leaflet_js + '\n  <script src="js/data.js"></script>')

# 5. Add Map Section
map_section = '''
  <!-- ======================================================================
       3.8. INTERACTIVE OMAN MAP SECTION (data-component="oman-map")
       خريطة سلطنة عُمان التفاعلية مع نقاط المعالم السياحية المتوفرة للسائح
       ====================================================================== -->
  <section id="oman-map" class="oman-map-section" data-component="oman-map">
    <div class="map-section-header">
      
      <div class="map-badge-wrapper">
        <span class="live-pulse-dot"></span>
        <span class="map-badge-text" data-i18n="mapBadge">خريطة سياحية تفاعلية • ٣٤ معلماً ووجهة استثنائية</span>
      </div>

      <h2 class="map-main-title" data-i18n="mapTitle">خريطة سلطنة عُمان السياحية التفاعلية</h2>
      <p class="map-main-desc" data-i18n="mapDesc">
        استكشف جغرافية السلطنة العريقة عبر خريطة حيّة توضح أهم المعالم والوجهات السياحية المتاحة للسائح مع درجات الحرارة ومواقعها الدقيقة — انقر على أي نقطة للاستكشاف أو حلّق مباشرة لأي محافظة.
      </p>

      <!-- Category Filter Tabs -->
      <div class="map-filters-row">
        <div class="map-category-pills" id="map-category-pills">
          <!-- Populated dynamically by app.js -->
        </div>
      </div>

      <!-- Quick Governorates Jump Row -->
      <div class="map-regions-row">
        <span class="map-regions-label" data-i18n="mapQuickJump">الانتقال السريع للمحافظة:</span>
        <div class="map-region-chips" id="map-region-chips">
          <button class="map-region-chip active" data-region="all" data-cursor="السلطنة">كل عُمان</button>
          <button class="map-region-chip" data-region="muscat" data-cursor="مسقط">محافظة مسقط</button>
          <button class="map-region-chip" data-region="dhofar" data-cursor="ظفار">محافظة ظفار (صلالة)</button>
          <button class="map-region-chip" data-region="dakhiliyah" data-cursor="الداخلية">محافظة الداخلية (نزوى)</button>
          <button class="map-region-chip" data-region="sharqiyah" data-cursor="الشرقية">محافظة الشرقية (وهيبة)</button>
          <button class="map-region-chip" data-region="musandam" data-cursor="مسندم">محافظة مسندم (خصب)</button>
          <button class="map-region-chip" data-region="batinah" data-cursor="الباطنة">محافظة الباطنة</button>
          <button class="map-region-chip" data-region="dhahirah" data-cursor="الظاهرة">محافظة الظاهرة</button>
        </div>
      </div>

    </div>

    <!-- Map Stage & Controls -->
    <div class="map-stage-wrapper">
      
      <!-- Top Action Bar -->
      <div class="map-action-bar">
        <div class="map-stat-badge">
          <span class="stat-pulse"></span>
          <span id="map-points-count">34</span>
          <span id="map-stat-caption" data-i18n="mapVisiblePoints">معلماً سياحياً متاحاً للسائح</span>
        </div>

        <div class="map-style-toggles">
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
        </div>

        <button class="map-reset-btn" id="map-reset-btn" data-cursor="إعادة ضبط">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></svg>
          <span data-i18n="mapResetView">إعادة ضبط النطاق</span>
        </button>
      </div>

      <!-- Main Leaflet Map -->
      <div id="oman-map-canvas" class="oman-map-canvas" aria-label="خريطة سلطنة عُمان السياحية التفاعلية"></div>

      <!-- Quick Interactive Drawer / Carousel for Touristic Points -->
      <div class="map-tourist-strip-container">
        <div class="map-strip-title-row">
          <div class="strip-title-text">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            <span data-i18n="mapStripTitle">أبرز الوجهات السياحية (اضغط للتحليق المباشر للموقع):</span>
          </div>
          <div class="strip-controls">
            <button id="map-strip-scroll-prev" class="strip-nav-btn" aria-label="السابق">&#10094;</button>
            <button id="map-strip-scroll-next" class="strip-nav-btn" aria-label="التالي">&#10095;</button>
          </div>
        </div>
        
        <div class="map-tourist-strip" id="map-tourist-strip">
          <!-- Rendered dynamically by app.js -->
        </div>
      </div>

    </div>
  </section>
'''

if 'id="oman-map"' not in html:
    # Insert right after iconic-places section
    target_section_end = '</section>\n\n  <!-- ======================================================================\n       4. PRE-FOOTER'
    if target_section_end in html:
        html = html.replace(target_section_end, '</section>\n' + map_section + '\n  <!-- ======================================================================\n       4. PRE-FOOTER')
    else:
        # Try windows line endings
        target_section_end_win = '</section>\r\n\r\n  <!-- ======================================================================\r\n       4. PRE-FOOTER'
        html = html.replace(target_section_end_win, '</section>\r\n' + map_section + '\r\n  <!-- ======================================================================\r\n       4. PRE-FOOTER')

with open('index.html', 'w', encoding='utf-8') as f:
    f.write(html)

print("Updated index.html with Leaflet and Oman Map section.")
