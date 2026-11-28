import sys

sys.stdout.reconfigure(encoding='utf-8')

map_css = '''
/* ==========================================================================
   3.8. INTERACTIVE OMAN MAP (data-component="oman-map")
   خريطة سلطنة عُمان السياحية التفاعلية مع نقاط المعالم للسائح
   ========================================================================== */

.oman-map-section {
  position: relative;
  width: 100%;
  max-width: 1360px;
  margin: 100px auto 40px auto;
  padding: 0 24px;
  box-sizing: border-box;
  z-index: 10;
}

.map-section-header {
  text-align: center;
  max-width: 900px;
  margin: 0 auto 36px auto;
}

.map-badge-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.12);
  border: 1px solid rgba(212, 175, 55, 0.35);
  margin-bottom: 16px;
}

.map-badge-text {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--color-gold-300);
}

.map-main-title {
  font-family: 'Alexandria', 'Cairo', sans-serif;
  font-size: clamp(26px, 3.6vw, 42px);
  font-weight: 800;
  color: #fff;
  line-height: 1.25;
  margin: 0 0 16px 0;
  letter-spacing: -0.01em;
}

.map-main-desc {
  font-size: clamp(14px, 1.4vw, 16px);
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.75;
  margin: 0 0 28px 0;
}

/* Category Filter Pills */
.map-filters-row {
  display: flex;
  justify-content: center;
  margin-bottom: 18px;
}

.map-category-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  max-width: 1000px;
}

.map-cat-pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.8);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
  backdrop-filter: blur(8px);
}

.map-cat-pill:hover {
  background: rgba(212, 175, 55, 0.15);
  border-color: rgba(212, 175, 55, 0.4);
  color: #fff;
  transform: translateY(-2px);
}

.map-cat-pill.active {
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.35) 0%, rgba(184, 93, 25, 0.45) 100%);
  border-color: var(--color-gold-300);
  color: #fff;
  box-shadow: 0 4px 16px rgba(212, 175, 55, 0.25);
  font-weight: 700;
}

.map-cat-pill .pill-count {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 12px;
  background: rgba(0, 0, 0, 0.3);
  color: var(--color-gold-300);
}

/* Region Quick Jump Row */
.map-regions-row {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
  padding: 10px 16px;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 40px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  width: fit-content;
  margin-left: auto;
  margin-right: auto;
}

.map-regions-label {
  font-size: 12px;
  color: var(--color-gold-300);
  font-weight: 600;
  margin-inline-end: 4px;
}

.map-region-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.map-region-chip {
  padding: 5px 14px;
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.09);
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.map-region-chip:hover {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.map-region-chip.active {
  background: rgba(212, 175, 55, 0.25);
  border-color: rgba(212, 175, 55, 0.6);
  color: var(--color-gold-300);
  font-weight: 600;
}

/* Stage Wrapper (Surrounding Map and Toolbar) */
.map-stage-wrapper {
  position: relative;
  background: linear-gradient(180deg, rgba(22, 15, 12, 0.85) 0%, rgba(13, 8, 6, 0.95) 100%);
  border: 1px solid rgba(212, 175, 55, 0.22);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
}

/* Map Action Bar */
.map-action-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 22px;
  background: rgba(18, 11, 8, 0.85);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  flex-wrap: wrap;
  gap: 12px;
  z-index: 5;
}

.map-stat-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #fff;
}

.stat-pulse {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: pulseGlow 2s infinite ease-in-out;
}

#map-points-count {
  font-weight: 800;
  color: var(--color-gold-300);
  font-size: 16px;
}

.map-style-toggles {
  display: flex;
  gap: 6px;
  background: rgba(0, 0, 0, 0.4);
  padding: 4px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.map-layer-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 8px;
  border: none;
  background: transparent;
  color: rgba(255, 255, 255, 0.65);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
}

.map-layer-btn:hover {
  color: #fff;
  background: rgba(255, 255, 255, 0.08);
}

.map-layer-btn.active {
  background: rgba(212, 175, 55, 0.25);
  color: var(--color-gold-300);
  font-weight: 700;
}

.map-reset-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.85);
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.map-reset-btn:hover {
  background: rgba(212, 175, 55, 0.2);
  border-color: rgba(212, 175, 55, 0.5);
  color: #fff;
}

/* Leaflet Canvas */
.oman-map-canvas {
  width: 100%;
  height: 600px;
  background: #0f0a08;
  position: relative;
  z-index: 1;
}

/* Leaflet Controls Custom Dark Theme */
.leaflet-bar a {
  background-color: rgba(18, 11, 8, 0.9) !important;
  color: var(--color-gold-300) !important;
  border-color: rgba(212, 175, 55, 0.3) !important;
  transition: all 0.2s;
}

.leaflet-bar a:hover {
  background-color: rgba(212, 175, 55, 0.3) !important;
  color: #fff !important;
}

.leaflet-control-attribution {
  background: rgba(18, 11, 8, 0.85) !important;
  color: rgba(255, 255, 255, 0.45) !important;
  font-size: 10px !important;
}

.leaflet-control-attribution a {
  color: var(--color-gold-300) !important;
}

/* ==========================================================================
   Custom Tourist Pins (Oman Gold Theme)
   ========================================================================== */
.oman-map-marker {
  background: transparent;
  border: none;
}

.oman-map-pin {
  position: relative;
  width: 38px;
  height: 38px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.oman-map-pin:hover,
.oman-map-pin.active {
  transform: scale(1.25);
  z-index: 9999 !important;
}

.pin-pulse {
  position: absolute;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(212, 175, 55, 0.3);
  animation: pinPulseAnim 2.4s infinite cubic-bezier(0.2, 0.8, 0.2, 1);
  pointer-events: none;
}

@keyframes pinPulseAnim {
  0% { transform: scale(0.6); opacity: 0.9; }
  100% { transform: scale(1.8); opacity: 0; }
}

.pin-disc {
  position: relative;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: linear-gradient(135deg, #FFDF73 0%, #D4AF37 50%, #8C6514 100%);
  border: 2px solid #ffffff;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.6), 0 0 12px rgba(212, 175, 55, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #120B08;
  font-size: 14px;
  font-weight: 800;
  z-index: 2;
}

.oman-map-pin.wadis .pin-disc {
  background: linear-gradient(135deg, #38bdf8 0%, #0284c7 70%, #0369a1 100%);
  color: #fff;
  border-color: #e0f2fe;
}

.oman-map-pin.caves .pin-disc {
  background: linear-gradient(135deg, #c084fc 0%, #7e22ce 70%, #581c87 100%);
  color: #fff;
  border-color: #f3e8ff;
}

.oman-map-pin.mountains .pin-disc {
  background: linear-gradient(135deg, #4ade80 0%, #15803d 70%, #14532d 100%);
  color: #fff;
  border-color: #dcfce7;
}

.oman-map-pin.desert .pin-disc {
  background: linear-gradient(135deg, #fbbf24 0%, #d97706 70%, #b45309 100%);
  color: #fff;
  border-color: #fef3c7;
}

.oman-map-pin.coast .pin-disc {
  background: linear-gradient(135deg, #2dd4bf 0%, #0f766e 70%, #115e59 100%);
  color: #fff;
  border-color: #ccfbf1;
}

.oman-map-pin.heritage .pin-disc,
.oman-map-pin.souqs .pin-disc {
  background: linear-gradient(135deg, #fb923c 0%, #c2410c 70%, #7c2d12 100%);
  color: #fff;
  border-color: #ffedd5;
}

.pin-icon svg {
  width: 16px;
  height: 16px;
  display: block;
}

.pin-label-pill {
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
}

/* ==========================================================================
   Leaflet Custom Popup (Obsidian Gold Glass)
   ========================================================================== */
.leaflet-popup-content-wrapper {
  background: rgba(18, 11, 8, 0.96) !important;
  color: #fff !important;
  border-radius: 18px !important;
  border: 1px solid rgba(212, 175, 55, 0.45) !important;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8), 0 0 25px rgba(212, 175, 55, 0.2) !important;
  padding: 0 !important;
  overflow: hidden !important;
  backdrop-filter: blur(18px) !important;
}

.leaflet-popup-content {
  margin: 0 !important;
  line-height: 1.4 !important;
  width: 300px !important;
}

.leaflet-popup-tip {
  background: rgba(18, 11, 8, 0.96) !important;
  border: 1px solid rgba(212, 175, 55, 0.45) !important;
}

.leaflet-container a.leaflet-popup-close-button {
  top: 10px !important;
  right: 10px !important;
  left: auto !important;
  color: #fff !important;
  background: rgba(0, 0, 0, 0.5) !important;
  border-radius: 50% !important;
  width: 24px !important;
  height: 24px !important;
  font-size: 14px !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  transition: all 0.2s !important;
}

[dir="rtl"] .leaflet-container a.leaflet-popup-close-button {
  right: auto !important;
  left: 10px !important;
}

.leaflet-container a.leaflet-popup-close-button:hover {
  background: rgba(212, 175, 55, 0.6) !important;
  color: #120B08 !important;
}

/* Inside Popup Elements */
.map-popup-card {
  display: flex;
  flex-direction: column;
}

.map-popup-media {
  position: relative;
  width: 100%;
  height: 145px;
  overflow: hidden;
}

.map-popup-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.map-popup-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(18, 11, 8, 0.95) 100%);
}

.map-popup-category-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  padding: 3px 10px;
  border-radius: 12px;
  font-size: 10px;
  font-weight: 700;
  background: rgba(18, 11, 8, 0.8);
  border: 1px solid rgba(212, 175, 55, 0.5);
  color: var(--color-gold-300);
}

[dir="rtl"] .map-popup-category-badge {
  right: auto;
  left: 10px;
}

.map-popup-temp-badge {
  position: absolute;
  bottom: 8px;
  left: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 3px 8px;
  border-radius: 10px;
  background: rgba(0, 0, 0, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
}

[dir="rtl"] .map-popup-temp-badge {
  left: auto;
  right: 12px;
}

.map-popup-body {
  padding: 14px 16px 16px 16px;
}

.map-popup-region {
  font-size: 11px;
  color: var(--color-gold-300);
  margin-bottom: 4px;
  font-weight: 600;
}

.map-popup-title {
  font-size: 17px;
  font-weight: 700;
  color: #fff;
  margin: 0 0 8px 0;
}

.map-popup-desc {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.5;
  margin: 0 0 12px 0;
}

.map-popup-highlights {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 14px;
}

.map-popup-chip {
  font-size: 10px;
  padding: 2px 7px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.map-popup-actions {
  display: flex;
  gap: 8px;
}

.btn-popup-plan {
  flex: 1;
  padding: 8px 12px;
  border-radius: 10px;
  border: none;
  background: linear-gradient(135deg, #D4AF37 0%, #B85D19 100%);
  color: #120B08;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
  text-align: center;
  transition: all 0.2s;
}

.btn-popup-plan:hover {
  filter: brightness(1.15);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.4);
}

.btn-popup-directions {
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  transition: all 0.2s;
}

.btn-popup-directions:hover {
  border-color: rgba(212, 175, 55, 0.5);
  background: rgba(212, 175, 55, 0.15);
  color: var(--color-gold-300);
}

/* ==========================================================================
   Horizontal Tourist Places Strip (Bottom of Map)
   ========================================================================== */
.map-tourist-strip-container {
  padding: 16px 20px 20px 20px;
  background: rgba(14, 9, 7, 0.95);
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.map-strip-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.strip-title-text {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
  color: var(--color-gold-300);
}

.strip-controls {
  display: flex;
  gap: 6px;
}

.strip-nav-btn {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.05);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.2s;
}

.strip-nav-btn:hover {
  background: rgba(212, 175, 55, 0.25);
  border-color: var(--color-gold-300);
  color: var(--color-gold-300);
}

.map-tourist-strip {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 8px;
  scrollbar-width: thin;
  scrollbar-color: rgba(212, 175, 55, 0.3) rgba(0, 0, 0, 0.3);
}

.map-tourist-strip::-webkit-scrollbar {
  height: 5px;
}
.map-tourist-strip::-webkit-scrollbar-track {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 10px;
}
.map-tourist-strip::-webkit-scrollbar-thumb {
  background: rgba(212, 175, 55, 0.3);
  border-radius: 10px;
}
.map-tourist-strip::-webkit-scrollbar-thumb:hover {
  background: rgba(212, 175, 55, 0.6);
}

/* Individual Destination Card in Strip */
.map-tourist-card {
  flex: 0 0 240px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
  display: flex;
  flex-direction: column;
}

.map-tourist-card:hover {
  transform: translateY(-4px);
  border-color: rgba(212, 175, 55, 0.5);
  background: rgba(255, 255, 255, 0.06);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5);
}

.map-tourist-card.active {
  border-color: var(--color-gold-300);
  background: rgba(212, 175, 55, 0.12);
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.25);
}

.card-strip-thumb {
  position: relative;
  width: 100%;
  height: 100px;
  overflow: hidden;
}

.card-strip-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.map-tourist-card:hover .card-strip-img {
  transform: scale(1.06);
}

.card-strip-temp {
  position: absolute;
  bottom: 6px;
  right: 6px;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
  font-size: 10px;
  font-weight: 600;
}

[dir="rtl"] .card-strip-temp {
  right: auto;
  left: 6px;
}

.card-strip-content {
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
}

.card-strip-governorate {
  font-size: 10px;
  color: var(--color-gold-300);
  font-weight: 600;
  margin-bottom: 2px;
}

.card-strip-name {
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
}

.card-strip-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 4px;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.55);
}

.card-strip-fly-btn {
  color: var(--color-gold-300);
  font-weight: 600;
}

/* ==========================================================================
   Responsive Map Rules
   ========================================================================== */
@media screen and (max-width: 900px) {
  .oman-map-section {
    margin: 60px auto 20px auto;
    padding: 0 16px;
  }
  .oman-map-canvas {
    height: 480px;
  }
  .map-action-bar {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
  .map-style-toggles {
    justify-content: center;
  }
  .map-reset-btn {
    justify-content: center;
  }
  .map-tourist-card {
    flex: 0 0 200px;
  }
}

@media screen and (max-width: 600px) {
  .oman-map-canvas {
    height: 420px;
  }
  .leaflet-popup-content {
    width: 250px !important;
  }
  .map-popup-media {
    height: 120px;
  }
  .map-category-pills {
    gap: 6px;
  }
  .map-cat-pill {
    padding: 6px 12px;
    font-size: 12px;
  }
}
'''

with open('css/components.css', 'r', encoding='utf-8') as f:
    css_content = f.read()

if '.oman-map-section' not in css_content:
    with open('css/components.css', 'a', encoding='utf-8') as f:
        f.write('\n' + map_css + '\n')
    print("Successfully added Oman Map styling to css/components.css")
else:
    print("Oman Map styling already exists in css/components.css")
