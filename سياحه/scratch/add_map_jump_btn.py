import sys

sys.stdout.reconfigure(encoding='utf-8')

with open('js/app.js', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Add jump to map button in iconic places card footer
target_btn = '''              <button class="btn-place-plan" data-action="open-planner" data-place-name="${name}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                <span>${isAr ? "أضف للمسار" : "Add to Plan"}</span>
              </button>'''

replacement_btn = '''              <button class="btn-place-plan" data-action="open-planner" data-place-name="${name}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                <span>${isAr ? "أضف للمسار" : "Add to Plan"}</span>
              </button>

              <button class="btn-place-map-jump" data-action="jump-to-map" data-place-id="${place.id}" title="${isAr ? 'عرض على خريطة عُمان' : 'View on Oman Map'}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
                  <line x1="8" y1="2" x2="8" y2="18"></line>
                  <line x1="16" y1="6" x2="16" y2="22"></line>
                </svg>
                <span>${isAr ? "الخريطة" : "Map"}</span>
              </button>'''

if target_btn in code:
    code = code.replace(target_btn, replacement_btn)

# 2. Add handler in global click listener
jump_handler = '''      // Jump to map pin from card
      const mapJumpBtn = e.target.closest("[data-action='jump-to-map']");
      if (mapJumpBtn) {
        const placeId = mapJumpBtn.getAttribute("data-place-id");
        const mapSection = document.getElementById("oman-map");
        if (mapSection) {
          mapSection.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => {
            if (this.mapMarkerById) {
              const cleanId = placeId.replace("place-", "");
              const matchKey = Object.keys(this.mapMarkerById).find(k => k.includes(cleanId) || cleanId.includes(k.replace("map-", "")));
              if (matchKey) {
                this.flyToMapPlace(matchKey);
              }
            }
          }, 600);
        }
      }
'''

if 'const mapJumpBtn = e.target.closest' not in code:
    # insert inside bindCardAudioEvents or general click listener
    code = code.replace('bindCardAudioEvents() {\n    document.addEventListener("click", (e) => {', 'bindCardAudioEvents() {\n    document.addEventListener("click", (e) => {\n' + jump_handler)

with open('js/app.js', 'w', encoding='utf-8') as f:
    f.write(code)

print("Added map jump button and handler to js/app.js")
