/**
 * Interactive Oman Custom Trip Designer & Planner
 * (صمم رحلتك الخاصة في سلطنة عُمان — اختيار المناطق، ترتيب المسار، الجدول اليومي، والخريطة)
 */

class OmanTripPlanner {
  constructor() {
    this.storageKey = "jom_custom_trip_v1";
    this.modal = null;
    this.currentLanguage = "ar";

    // Modal state
    this.modalMode = "custom"; // "custom" | "presets"
    this.currentDuration = 7;

    // Custom trip state
    this.selectedIds = [];
    this.tripName = "";
    this.customDays = null; // null = auto
    this.pace = "balanced"; // "relaxed" (2) | "balanced" (3) | "packed" (4)

    // Picker filter state
    this.activeGov = "all";
    this.activeCat = "all";
    this.searchQuery = "";
    this.showSelectedOnly = false;
    this.builderView = "stops"; // "stops" | "schedule"

    // Route visualization flag
    this.isRouteShownOnMap = false;
    this.toastTimer = null;

    // Companies modal state
    this.companiesModal = null;
    this.companiesFilter = "matched"; // "matched" | "full" | "all"
    this.companiesSourceMode = "custom";
    this.requestedCompanyIds = new Set();

    // Canonical mapping from iconicPlaces IDs to mapPoints IDs
    this.iconicToMapId = {
      "place-wadi-darbat": "map-darbat",
      "place-wadi-shab": "map-wadi-shab",
      "place-wadi-bani-khalid": "map-bani-khalid",
      "place-wadi-dayqah": "map-dayqah",
      "place-snake-gorge": "map-snake-gorge",
      "place-wadi-al-hawqayn": "map-wadi-hawqayn",
      "place-al-hoota-cave": "map-al-hoota",
      "place-majlis-al-jinn": "map-majlis-al-jinn",
      "place-marnif-cave": "map-mughsail",
      "place-teeq-cave": "map-tawi-atair",
      "place-muqal-cave": "map-bani-khalid",
      "place-jebel-shams-caves": "map-jebel-shams",
      "place-mutrah-souq": "map-mutrah",
      "place-nizwa-souq": "map-nizwa",
      "place-haffa-souq": "map-haffa-souq",
      "place-bahla-souq": "map-bahla",
      "place-rustaq-souq": "map-rustaq-fort",
      "place-mall-of-oman": "map-grand-mosque",
      "place-jebel-akhdar-terraces": "map-jebel-akhdar",
      "place-misfat-al-abriyeen": "map-misfat",
      "place-salalah-tropical-farms": "map-salalah-farms",
      "place-falaj-daris-oasis": "map-nizwa",
      "place-wakan-village": "map-wakan-village",
      "place-bahla-green-oasis": "map-bahla"
    };

    // Quick inspiration starters
    this.starters = [
      {
        id: "north-peaks",
        title: { ar: "جولة الشمال والقمم", en: "Northern Peaks & Heritage" },
        ids: ["map-grand-mosque", "map-mutrah", "map-nizwa", "map-jebel-akhdar", "map-jebel-shams", "map-misfat"]
      },
      {
        id: "wusta-adventure",
        title: { ar: "مغامرة الوسطى والدقم والجازر", en: "Al Wusta, Duqm & Pink Lagoons" },
        ids: ["map-duqm-rock-garden", "map-duqm-beach", "map-ras-duqm", "map-bar-al-hikman", "map-al-kahluf", "map-al-kahil-lagoon", "map-ras-markaz", "map-oryx-sanctuary"]
      },
      {
        id: "central-oman-gems",
        title: { ar: "كنوز وسط عُمان التاريخية", en: "Central Oman Heritage Trail" },
        ids: ["map-fanja-wadi", "map-samail-fort", "map-izki-yemen", "map-nizwa", "map-manah-bilad", "map-tanuf-ruins", "map-al-hamra", "map-wadi-ghul"]
      },
      {
        id: "dhofar-khareef",
        title: { ar: "سحر خريف ظفار", en: "Dhofar Khareef Escape" },
        ids: ["map-darbat", "map-mughsail", "map-fazayah", "map-khor-rori", "map-wadi-dawkah", "map-haffa-souq"]
      },
      {
        id: "wadis-desert",
        title: { ar: "الأودية والصحراء والبحر", en: "Wadis, Dunes & Coast" },
        ids: ["map-bimmah", "map-wadi-shab", "map-bani-khalid", "map-wahiba-sands", "map-ras-al-jinz", "map-sur"]
      },
      {
        id: "grand-oman",
        title: { ar: "رحلة عُمان الشاملة", en: "Grand Oman Discovery" },
        ids: ["map-grand-mosque", "map-nizwa", "map-jebel-akhdar", "map-wadi-shab", "map-wahiba-sands", "map-bar-al-hikman", "map-duqm-rock-garden", "map-darbat"]
      }
    ];

    // Preset duration -> suggested mapPoints for "Customize this preset"
    this.presetDurationMapIds = {
      3: ["map-grand-mosque", "map-mutrah", "map-al-alam", "map-nizwa", "map-jebel-akhdar"],
      7: ["map-grand-mosque", "map-mutrah", "map-nizwa", "map-jebel-akhdar", "map-jebel-shams", "map-wadi-shab", "map-wahiba-sands", "map-ras-al-jinz"],
      10: ["map-grand-mosque", "map-nizwa", "map-bahla", "map-jebel-akhdar", "map-jebel-shams", "map-wadi-shab", "map-wahiba-sands", "map-khasab", "map-darbat", "map-mughsail"]
    };
  }

  init(currentLang = "ar") {
    this.currentLanguage = currentLang;
    this.modal = document.getElementById("planner-modal");
    this.companiesModal = document.getElementById("companies-modal");
    this.loadState();
    this.bindEvents();
    this.updateLabels();
    this.renderAll();
  }

  /* --------------------------------------------------------------------------
     STATE PERSISTENCE & DATA ACCESS
     -------------------------------------------------------------------------- */
  getAllPlaces() {
    return (typeof omanCycleData !== "undefined" && Array.isArray(omanCycleData.mapPoints))
      ? omanCycleData.mapPoints
      : [];
  }

  getPlaceById(id) {
    return this.getAllPlaces().find(p => p.id === id) || null;
  }

  getSelectedPlaces() {
    const mapById = new Map(this.getAllPlaces().map(p => [p.id, p]));
    return this.selectedIds.map(id => mapById.get(id)).filter(Boolean);
  }

  hasPlace(mapId) {
    return this.selectedIds.includes(mapId);
  }

  resolveToMapId(placeIdOrName) {
    if (!placeIdOrName) return null;
    const places = this.getAllPlaces();
    // Exact map ID match
    if (places.some(p => p.id === placeIdOrName)) return placeIdOrName;
    // Iconic place ID map
    if (this.iconicToMapId[placeIdOrName]) return this.iconicToMapId[placeIdOrName];
    // Clean ID fuzzy match
    const cleaned = String(placeIdOrName).replace(/^place-/, "").toLowerCase();
    const byId = places.find(p => p.id.replace(/^map-/, "").includes(cleaned) || cleaned.includes(p.id.replace(/^map-/, "")));
    if (byId) return byId.id;
    // Name match
    const q = String(placeIdOrName).trim().toLowerCase();
    const byName = places.find(p =>
      (p.name?.ar || "").toLowerCase().includes(q) ||
      (p.name?.en || "").toLowerCase().includes(q) ||
      q.includes((p.name?.ar || "").toLowerCase()) ||
      q.includes((p.name?.en || "").toLowerCase())
    );
    return byName ? byName.id : null;
  }

  hasPlaceByIconicId(iconicId) {
    const mapId = this.resolveToMapId(iconicId);
    return mapId ? this.hasPlace(mapId) : false;
  }

  loadState() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const validIds = new Set(this.getAllPlaces().map(p => p.id));
      if (Array.isArray(parsed.selectedIds)) {
        this.selectedIds = parsed.selectedIds.filter(id => validIds.has(id));
      }
      if (typeof parsed.tripName === "string") {
        this.tripName = parsed.tripName;
      }
      if (parsed.customDays === null || (Number.isInteger(parsed.customDays) && parsed.customDays >= 1 && parsed.customDays <= 14)) {
        this.customDays = parsed.customDays;
      }
      if (["relaxed", "balanced", "packed"].includes(parsed.pace)) {
        this.pace = parsed.pace;
      }
    } catch (e) {
      // Ignore storage errors
    }
  }

  saveState() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify({
        selectedIds: this.selectedIds,
        tripName: this.tripName,
        customDays: this.customDays,
        pace: this.pace
      }));
    } catch (e) {
      // Ignore storage errors
    }
  }

  getText(obj, fallback = "") {
    if (!obj) return fallback;
    if (typeof obj === "string") return obj;
    const lang = this.currentLanguage;
    if (obj[lang]) return obj[lang];
    return lang === "ar" ? (obj.ar || obj.en || fallback) : (obj.en || obj.ar || fallback);
  }

  isAr() {
    return this.currentLanguage === "ar";
  }

  escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  setLanguage(lang) {
    this.currentLanguage = lang;
    this.updateLabels();
    this.renderAll();
    if (this.companiesModal && this.companiesModal.classList.contains("active")) {
      this.renderCompaniesModal();
    }
  }

  /* --------------------------------------------------------------------------
     CORE ACTIONS (ADD / REMOVE / REORDER / OPTIMIZE / PRESET LOAD)
     -------------------------------------------------------------------------- */
  togglePlace(idOrName, opts = {}) {
    const mapId = this.resolveToMapId(idOrName);
    if (!mapId) return false;

    const place = this.getPlaceById(mapId);
    if (!place) return false;

    const idx = this.selectedIds.indexOf(mapId);
    let added = false;
    if (idx === -1) {
      this.selectedIds.push(mapId);
      added = true;
    } else {
      this.selectedIds.splice(idx, 1);
      added = false;
    }

    this.saveState();
    this.renderAll();
    this.syncExternalUI();

    if (opts.showToast !== false) {
      const name = this.getText(place.name);
      const msg = added
        ? (this.isAr() ? `تمت إضافة «${name}» إلى رحلتك الخاصة` : `Added "${name}" to your custom trip`)
        : (this.isAr() ? `تمت إزالة «${name}» من رحلتك الخاصة` : `Removed "${name}" from your custom trip`);
      this.showToast(msg, added);
    }

    return added;
  }

  addPlaces(ids, { replace = false, toastMessage = "" } = {}) {
    const validIds = new Set(this.getAllPlaces().map(p => p.id));
    const filtered = ids.filter(id => validIds.has(id));
    if (replace) {
      this.selectedIds = [...new Set(filtered)];
      this.customDays = null;
    } else {
      filtered.forEach(id => {
        if (!this.selectedIds.includes(id)) this.selectedIds.push(id);
      });
    }
    this.saveState();
    this.renderAll();
    this.syncExternalUI();
    if (toastMessage) this.showToast(toastMessage, true);
  }

  movePlace(index, delta) {
    const target = index + delta;
    if (target < 0 || target >= this.selectedIds.length) return;
    const temp = this.selectedIds[index];
    this.selectedIds[index] = this.selectedIds[target];
    this.selectedIds[target] = temp;
    this.saveState();
    this.renderAll();
    this.syncExternalUI();
  }

  removePlaceByIndex(index) {
    if (index < 0 || index >= this.selectedIds.length) return;
    this.selectedIds.splice(index, 1);
    this.saveState();
    this.renderAll();
    this.syncExternalUI();
  }

  clearAll() {
    if (this.selectedIds.length === 0) return;
    this.selectedIds = [];
    this.customDays = null;
    this.isRouteShownOnMap = false;
    if (window.omanApp && typeof window.omanApp.clearCustomTripRoute === "function") {
      window.omanApp.clearCustomTripRoute();
    }
    this.saveState();
    this.renderAll();
    this.syncExternalUI();
    this.showToast(this.isAr() ? "تم مسح جميع المناطق من رحلتك" : "Cleared all selected destinations", false);
  }

  /* --------------------------------------------------------------------------
     GEOGRAPHY, DISTANCE & SMART ROUTE OPTIMIZATION
     -------------------------------------------------------------------------- */
  haversineKm(a, b) {
    if (!a || !b) return 0;
    const toRad = d => (d * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(b.lat - a.lat);
    const dLng = toRad(b.lng - a.lng);
    const lat1 = toRad(a.lat);
    const lat2 = toRad(b.lat);
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.min(1, Math.sqrt(h)));
  }

  calculateRouteDistanceKm(places) {
    if (!places || places.length < 2) return 0;
    let total = 0;
    for (let i = 0; i < places.length - 1; i++) {
      // Multiply straight-line distance by 1.25 to approximate real highway routing
      total += this.haversineKm(places[i], places[i + 1]) * 1.25;
    }
    return Math.round(total);
  }

  optimizeRoute() {
    const places = this.getSelectedPlaces();
    if (places.length < 3) {
      this.showToast(
        this.isAr() ? "اختر ٣ مناطق على الأقل للترتيب الذكي للمسار" : "Select at least 3 places to optimize route",
        false
      );
      return;
    }

    const beforeKm = this.calculateRouteDistanceKm(places);

    // Nearest-neighbor starting from first selected place
    const remaining = places.slice(1);
    const ordered = [places[0]];
    while (remaining.length > 0) {
      const last = ordered[ordered.length - 1];
      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < remaining.length; i++) {
        const d = this.haversineKm(last, remaining[i]);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      ordered.push(remaining.splice(bestIdx, 1)[0]);
    }

    // 2-opt refinement pass (keeps first point fixed)
    let improved = true;
    let guard = 0;
    while (improved && guard < 40) {
      improved = false;
      guard++;
      for (let i = 1; i < ordered.length - 1; i++) {
        for (let k = i + 1; k < ordered.length; k++) {
          const prevA = ordered[i - 1];
          const currA = ordered[i];
          const currB = ordered[k];
          const nextB = ordered[k + 1] || null;

          const currentDist = this.haversineKm(prevA, currA) + (nextB ? this.haversineKm(currB, nextB) : 0);
          const swappedDist = this.haversineKm(prevA, currB) + (nextB ? this.haversineKm(currA, nextB) : 0);
          if (swappedDist + 0.5 < currentDist) {
            const segment = ordered.slice(i, k + 1).reverse();
            ordered.splice(i, k - i + 1, ...segment);
            improved = true;
          }
        }
      }
    }

    const afterKm = this.calculateRouteDistanceKm(ordered);
    const savedKm = Math.max(0, beforeKm - afterKm);

    this.selectedIds = ordered.map(p => p.id);
    this.saveState();
    this.renderAll();
    this.syncExternalUI();

    if (savedKm > 5) {
      this.showToast(
        this.isAr()
          ? `تم ترتيب مسارك جغرافياً وتوفير حوالي ${savedKm} كم!`
          : `Route optimized! Saved approx. ${savedKm} km`,
        true
      );
    } else {
      this.showToast(
        this.isAr()
          ? "مسارك مرتّب بالفعل بأقصر مسافة ممكنة!"
          : "Your route is already optimally ordered!",
        true
      );
    }
  }

  /* --------------------------------------------------------------------------
     SMART DAY-BY-DAY SCHEDULE GENERATOR
     -------------------------------------------------------------------------- */
  getPaceLimit() {
    if (this.pace === "relaxed") return 2;
    if (this.pace === "packed") return 4;
    return 3;
  }

  buildCustomSchedule() {
    const places = this.getSelectedPlaces();
    if (places.length === 0) return [];

    const maxPerDay = this.getPaceLimit();

    // Auto day calculation respecting governorates & large distance jumps
    if (this.customDays === null) {
      const days = [];
      let currentStops = [];

      for (let i = 0; i < places.length; i++) {
        const stop = places[i];
        if (currentStops.length === 0) {
          currentStops.push(stop);
          continue;
        }
        const prev = currentStops[currentStops.length - 1];
        const distJump = this.haversineKm(prev, stop) * 1.25;
        const govChanged = prev.governorate?.key !== stop.governorate?.key;

        const shouldStartNewDay =
          currentStops.length >= maxPerDay ||
          distJump > 210 ||
          (govChanged && currentStops.length >= Math.max(2, maxPerDay - 1));

        if (shouldStartNewDay) {
          days.push({ day: days.length + 1, stops: currentStops });
          currentStops = [stop];
        } else {
          currentStops.push(stop);
        }
      }

      if (currentStops.length > 0) {
        days.push({ day: days.length + 1, stops: currentStops });
      }
      return days;
    }

    // Manual day count selected by user
    const targetDays = Math.max(1, Math.min(14, this.customDays));
    const activeDayCount = Math.min(targetDays, places.length);
    const days = [];
    let cursor = 0;

    for (let d = 0; d < activeDayCount; d++) {
      const remainingStops = places.length - cursor;
      const remainingDays = activeDayCount - d;
      const countForDay = Math.ceil(remainingStops / remainingDays);
      days.push({
        day: d + 1,
        stops: places.slice(cursor, cursor + countForDay)
      });
      cursor += countForDay;
    }

    // If user chose more days than stops, append leisure/flex days
    for (let d = activeDayCount; d < targetDays; d++) {
      days.push({
        day: d + 1,
        stops: [],
        isLeisure: true
      });
    }

    return days;
  }

  getGoogleMapsRouteUrl(places) {
    if (!places || places.length === 0) return "#";
    if (places.length === 1) {
      return `https://www.google.com/maps/search/?api=1&query=${places[0].lat},${places[0].lng}`;
    }
    const origin = `${places[0].lat},${places[0].lng}`;
    const destination = `${places[places.length - 1].lat},${places[places.length - 1].lng}`;
    const waypoints = places.slice(1, -1).slice(0, 8).map(p => `${p.lat},${p.lng}`).join("|");
    let url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;
    if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
    return url;
  }

  /* --------------------------------------------------------------------------
     UI LABELS & TRANSLATIONS
     -------------------------------------------------------------------------- */
  updateLabels() {
    const isAr = this.isAr();
    const lang = this.currentLanguage;
    const t = (key, arFb, enFb) => {
      if (window.jomI18n && window.jomI18n.ui[lang] && window.jomI18n.ui[lang][key] !== undefined) {
        return window.jomI18n.ui[lang][key];
      }
      return isAr ? arFb : enFb;
    };

    // Builder section static labels (all 24 languages!)
    const setText = (id, key, ar, en) => {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key, ar, en);
    };

    setText("trip-starters-label", "startersLabel", "بدايات سريعة مقترحة:", "Quick Inspiration Starters:");
    setText("trip-filter-selected-label", this.showSelectedOnly ? "showAllAreas" : "selectedOnly", this.showSelectedOnly ? "عرض جميع المناطق" : "عرض المختارة فقط", this.showSelectedOnly ? "Show All Areas" : "Selected Only");
    setText("trip-name-label", "tripNameLabel", "اسم رحلتك الخاصة", "Your Custom Trip Name");
    setText("trip-clear-all-label", "clearAll", "مسح الكل", "Clear All");
    setText("metric-stops-lbl", "selectedAreasLbl", "منطقة مختارة", "Selected Areas");
    setText("metric-govs-lbl", "governoratesLbl", "محافظة", "Governorates");
    setText("metric-days-lbl", "tripDaysLbl", "أيام الرحلة", "Trip Days");
    setText("metric-dist-lbl", "estKmLbl", "كم تقريباً", "Est. km");
    setText("trip-days-ctrl-label", "durationCtrl", "مدة الرحلة:", "Duration:");
    setText("trip-pace-ctrl-label", "paceCtrl", "وتيرة الرحلة:", "Pace:");
    setText("trip-days-auto-btn", "auto", "تلقائي", "Auto");
    setText("tab-view-stops", "tabStops", "المناطق المختارة", "Selected Areas");
    setText("tab-view-schedule", "tabSchedule", "الجدول اليومي", "Daily Schedule");
    setText("trip-optimize-label", "smartRoute", "ترتيب ذكي", "Smart Route");
    setText("trip-show-map-label", "showOnMap", "عرض على الخريطة", "Show on Map");
    setText("custom-whatsapp-label", "shareWhatsApp", "مشاركة واتساب", "Share WhatsApp");
    setText("custom-companies-label", "tourCompanies", "شركات تستقبل رحلتك", "Tour Companies");
    setText("modal-companies-label", "tourCompanies", "شركات تستقبل رحلتك", "Tour Companies");
    setText("companies-modal-title", "companiesTitle", "الشركات السياحية القادرة على استقبال رحلتك", "Tour Operators Ready to Host Your Trip");
    setText("co-filter-matched", "coFilterMatched", "تغطي مسار رحلتك", "Matches Your Route");
    setText("co-filter-full", "coFilterFull", "تغطية كاملة 100%", "100% Full Coverage");
    setText("co-filter-all", "coFilterAll", "جميع الشركات", "All Companies");
    setText("companies-disclaimer-note", "coDisclaimer", "* أسماء وعروض شركات افتراضية للعرض والتجربة", "* Sample virtual tour companies for showcase");
    setText("custom-copy-btn", "copyTrip", "نسخ المسار", "Copy Trip");
    setText("custom-print-btn", "printPdf", "طباعة / PDF", "Print / PDF");
    setText("trip-select-filtered-btn", "addVisible", "+ تحديد الظاهر", "+ Add Visible");
    setText("map-route-edit-btn", "editAreas", "تعديل المناطق", "Edit Areas");
    setText("map-route-clear-btn", "hideRoute", "إخفاء المسار", "Hide Route");

    // Pace pill labels
    const paceMap = {
      relaxed: t("relaxed", "مسترخية", "Relaxed"),
      balanced: t("balanced", "متوازنة", "Balanced"),
      packed: t("packed", "مكثفة", "Packed")
    };
    document.querySelectorAll(".trip-pace-pill").forEach(btn => {
      const p = btn.getAttribute("data-pace");
      if (paceMap[p]) btn.textContent = paceMap[p];
    });

    // Inputs placeholders
    const searchInput = document.getElementById("trip-place-search");
    if (searchInput) {
      searchInput.placeholder = t(
        "searchAreasPlaceholder",
        "ابحث عن منطقة أو معلم... (مثال: نزوى، صلالة، الدقم، وادي شاب)",
        "Search areas or landmarks... (e.g. Nizwa, Salalah, Duqm, Wadi Shab)"
      );
    }

    const nameInput = document.getElementById("custom-trip-name");
    if (nameInput) {
      nameInput.placeholder = t("tripNamePlaceholder", "مثال: رحلتي الخاصة في سلطنة عُمان", "e.g. My Private Oman Roadtrip");
      if (nameInput.value !== this.tripName) nameInput.value = this.tripName;
    }

    // Modal labels
    if (this.modal) {
      setText("planner-mode-custom-label", "myCustomTrip", "رحلتي الخاصة", "My Custom Trip");
      setText("planner-mode-presets-label", "suggestedPresets", "مسارات جاهزة مقترحة", "Suggested Presets");

      const durLabels = {
        "3": isAr ? "٣ أيام (عطلة نهاية أسبوع)" : "3 Days (Weekend)",
        "7": isAr ? "٧ أيام (المسار الكلاسيكي)" : "7 Days (Classic Cycle)",
        "10": isAr ? "١٠ أيام (الدورة الشاملة)" : "10 Days (Grand Tour)"
      };
      this.modal.querySelectorAll("[data-duration]").forEach(btn => {
        const dur = btn.getAttribute("data-duration");
        const labelSpan = btn.querySelector("span:last-child");
        if (labelSpan && durLabels[dur]) labelSpan.textContent = durLabels[dur];
      });

      const waLabel = this.modal.querySelector("#whatsapp-itinerary-btn span");
      if (waLabel) waLabel.textContent = t("shareWhatsApp", "مشاركة عبر واتساب", "Share on WhatsApp");

      const copyBtn = this.modal.querySelector("#copy-itinerary-btn");
      if (copyBtn) copyBtn.textContent = t("copyTrip", "نسخ المسار", "Copy Itinerary");

      const printLabel = this.modal.querySelector("#print-itinerary-btn .label-text");
      if (printLabel) printLabel.textContent = t("printPdf", "طباعة أو حفظ PDF", "Print / Save PDF");
    }
  }

  /* --------------------------------------------------------------------------
     EVENT BINDINGS
     -------------------------------------------------------------------------- */
  bindEvents() {
    // Global click delegation
    document.addEventListener("click", (e) => {
      // 1. Toggle place from anywhere on the site (Iconic Places cards, Map Popups, Map Strip)
      const toggleBtn = e.target.closest("[data-action='toggle-trip-place']");
      if (toggleBtn) {
        e.preventDefault();
        e.stopPropagation();
        const targetId = toggleBtn.getAttribute("data-map-id") || toggleBtn.getAttribute("data-place-id") || toggleBtn.getAttribute("data-place-name");
        this.togglePlace(targetId, { showToast: true });
        return;
      }

      // 2. Open planner modal
      const openBtn = e.target.closest("[data-action='open-planner']");
      if (openBtn) {
        e.preventDefault();
        const mode = this.selectedIds.length > 0 ? "custom" : (openBtn.getAttribute("data-mode") || "custom");
        this.open(mode);
        return;
      }

      // 3. Scroll smoothly to custom trip studio
      const jumpTripBtn = e.target.closest("[data-action='scroll-custom-trip']");
      if (jumpTripBtn) {
        e.preventDefault();
        this.close();
        this.scrollToDesigner();
      }
    });

    // Top navbar quick trip button
    const menuTripBtn = document.getElementById("menu-trip-btn");
    if (menuTripBtn) {
      menuTripBtn.addEventListener("click", () => this.scrollToDesigner());
    }

    // Search input in custom trip picker
    const searchInput = document.getElementById("trip-place-search");
    const searchClear = document.getElementById("trip-search-clear");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.trim().toLowerCase();
        if (searchClear) searchClear.classList.toggle("visible", this.searchQuery.length > 0);
        this.renderPlacesGrid();
      });
    }
    if (searchClear && searchInput) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        this.searchQuery = "";
        searchClear.classList.remove("visible");
        this.renderPlacesGrid();
      });
    }

    // Filter selected only toggle
    const filterSelBtn = document.getElementById("trip-filter-selected-btn");
    if (filterSelBtn) {
      filterSelBtn.addEventListener("click", () => {
        this.showSelectedOnly = !this.showSelectedOnly;
        filterSelBtn.classList.toggle("active", this.showSelectedOnly);
        this.updateLabels();
        this.renderPlacesGrid();
      });
    }

    // Select all currently visible filtered places
    const selectFilteredBtn = document.getElementById("trip-select-filtered-btn");
    if (selectFilteredBtn) {
      selectFilteredBtn.addEventListener("click", () => {
        const visible = this.getFilteredPickerPlaces();
        const idsToAdd = visible.map(p => p.id).filter(id => !this.selectedIds.includes(id));
        if (idsToAdd.length === 0) {
          this.showToast(this.isAr() ? "جميع المناطق الظاهرة مضافة بالفعل لرحلتك" : "All visible areas are already in your trip", false);
          return;
        }
        this.addPlaces(idsToAdd, {
          toastMessage: this.isAr()
            ? `تمت إضافة ${idsToAdd.length} مناطق جديدة إلى رحلتك الخاصة`
            : `Added ${idsToAdd.length} new destinations to your trip`
        });
      });
    }

    // Trip custom name input
    const nameInput = document.getElementById("custom-trip-name");
    if (nameInput) {
      nameInput.addEventListener("input", (e) => {
        this.tripName = e.target.value;
        this.saveState();
      });
    }

    // Clear all button
    const clearAllBtn = document.getElementById("trip-clear-all-btn");
    if (clearAllBtn) {
      clearAllBtn.addEventListener("click", () => this.clearAll());
    }

    // Days stepper & Auto button
    const decBtn = document.getElementById("trip-days-dec");
    const incBtn = document.getElementById("trip-days-inc");
    const autoBtn = document.getElementById("trip-days-auto-btn");

    if (decBtn) {
      decBtn.addEventListener("click", () => {
        const current = this.customDays !== null ? this.customDays : Math.max(1, this.buildCustomSchedule().length);
        this.customDays = Math.max(1, current - 1);
        this.saveState();
        this.renderBuilderPanel();
        this.renderModalItinerary();
      });
    }
    if (incBtn) {
      incBtn.addEventListener("click", () => {
        const current = this.customDays !== null ? this.customDays : Math.max(1, this.buildCustomSchedule().length);
        this.customDays = Math.min(14, current + 1);
        this.saveState();
        this.renderBuilderPanel();
        this.renderModalItinerary();
      });
    }
    if (autoBtn) {
      autoBtn.addEventListener("click", () => {
        this.customDays = null;
        this.saveState();
        this.renderBuilderPanel();
        this.renderModalItinerary();
      });
    }

    // Pace selector
    document.querySelectorAll(".trip-pace-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        this.pace = btn.getAttribute("data-pace") || "balanced";
        this.customDays = null; // Re-enable smart day count when changing pace
        this.saveState();
        this.renderBuilderPanel();
        this.renderModalItinerary();
      });
    });

    // Builder view tabs (Selected Stops vs Daily Schedule)
    document.querySelectorAll(".trip-view-tab").forEach(tab => {
      tab.addEventListener("click", () => {
        this.builderView = tab.getAttribute("data-view") || "stops";
        document.querySelectorAll(".trip-view-tab").forEach(t => t.classList.toggle("active", t === tab));
        this.renderBuilderContent();
      });
    });

    // Smart route optimizer
    const optimizeBtn = document.getElementById("trip-optimize-btn");
    if (optimizeBtn) {
      optimizeBtn.addEventListener("click", () => this.optimizeRoute());
    }

    // Show route on Oman Map
    const showMapBtn = document.getElementById("trip-show-map-btn");
    if (showMapBtn) {
      showMapBtn.addEventListener("click", () => this.visualizeRouteOnMap(true));
    }

    // Hide route banner button on map
    const clearRouteBtn = document.getElementById("map-route-clear-btn");
    if (clearRouteBtn) {
      clearRouteBtn.addEventListener("click", () => {
        this.isRouteShownOnMap = false;
        if (window.omanApp && typeof window.omanApp.clearCustomTripRoute === "function") {
          window.omanApp.clearCustomTripRoute();
        }
      });
    }

    // On-page builder Export buttons
    const customWaBtn = document.getElementById("custom-whatsapp-btn");
    if (customWaBtn) customWaBtn.addEventListener("click", () => this.shareWhatsApp("custom"));

    const customCompaniesBtn = document.getElementById("custom-companies-btn");
    if (customCompaniesBtn) customCompaniesBtn.addEventListener("click", () => this.openCompaniesModal("custom"));

    const customCopyBtn = document.getElementById("custom-copy-btn");
    if (customCopyBtn) customCopyBtn.addEventListener("click", () => this.copyToClipboard("custom", customCopyBtn));

    const customPrintBtn = document.getElementById("custom-print-btn");
    if (customPrintBtn) customPrintBtn.addEventListener("click", () => this.printItinerary("custom"));

    // Tour Companies Modal events
    if (this.companiesModal) {
      const coCloseBtn = document.getElementById("companies-close-btn");
      if (coCloseBtn) coCloseBtn.addEventListener("click", () => this.closeCompaniesModal());

      this.companiesModal.addEventListener("click", (e) => {
        if (e.target === this.companiesModal) this.closeCompaniesModal();
      });

      this.companiesModal.querySelectorAll("[data-co-filter]").forEach(btn => {
        btn.addEventListener("click", () => {
          this.companiesFilter = btn.getAttribute("data-co-filter") || "matched";
          this.companiesModal.querySelectorAll("[data-co-filter]").forEach(b => b.classList.toggle("active", b === btn));
          this.renderCompaniesModal();
        });
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && this.companiesModal && this.companiesModal.classList.contains("active")) {
        this.closeCompaniesModal();
      }
    });

    // Modal controls
    if (this.modal) {
      const closeBtn = this.modal.querySelector("#modal-close-btn") || this.modal.querySelector(".drawer-close-btn");
      if (closeBtn) closeBtn.addEventListener("click", () => this.close());

      this.modal.addEventListener("click", (e) => {
        if (e.target === this.modal) this.close();
      });

      // Modal Mode tabs (Custom vs Presets)
      this.modal.querySelectorAll("[data-planner-mode]").forEach(btn => {
        btn.addEventListener("click", () => {
          this.modalMode = btn.getAttribute("data-planner-mode") || "custom";
          this.renderModalItinerary();
        });
      });

      // Duration tabs (Presets)
      this.modal.querySelectorAll("[data-duration]").forEach(btn => {
        btn.addEventListener("click", () => {
          this.modal.querySelectorAll("[data-duration]").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          this.currentDuration = parseInt(btn.getAttribute("data-duration"), 10);
          this.renderModalItinerary();
        });
      });

      const modalWaBtn = this.modal.querySelector("#whatsapp-itinerary-btn");
      if (modalWaBtn) modalWaBtn.addEventListener("click", () => this.shareWhatsApp(this.modalMode));

      const modalCompaniesBtn = this.modal.querySelector("#modal-companies-btn");
      if (modalCompaniesBtn) modalCompaniesBtn.addEventListener("click", () => this.openCompaniesModal(this.modalMode));

      const modalCopyBtn = this.modal.querySelector("#copy-itinerary-btn");
      if (modalCopyBtn) modalCopyBtn.addEventListener("click", () => this.copyToClipboard(this.modalMode, modalCopyBtn));

      const modalPrintBtn = this.modal.querySelector("#print-itinerary-btn");
      if (modalPrintBtn) modalPrintBtn.addEventListener("click", () => this.printItinerary(this.modalMode));
    }
  }

  /* --------------------------------------------------------------------------
     RENDERING — FULL STUDIO + MODAL + COUNTERS
     -------------------------------------------------------------------------- */
  renderAll() {
    this.updateCounters();
    this.renderStarters();
    this.renderGovChips();
    this.renderCatChips();
    this.renderPlacesGrid();
    this.renderBuilderPanel();
    this.renderModalItinerary();
  }

  updateCounters() {
    const count = this.selectedIds.length;
    ["nav-trip-count", "menu-trip-badge"].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.textContent = count;
      el.hidden = count === 0;
    });
    const modalBadge = document.getElementById("modal-custom-count");
    if (modalBadge) modalBadge.textContent = count;
  }

  syncExternalUI() {
    if (window.omanApp && typeof window.omanApp.syncTripButtons === "function") {
      window.omanApp.syncTripButtons();
    }
    if (this.isRouteShownOnMap && window.omanApp && typeof window.omanApp.drawCustomTripRoute === "function") {
      const selected = this.getSelectedPlaces();
      if (selected.length > 0) {
        window.omanApp.drawCustomTripRoute(selected, false);
      } else {
        this.isRouteShownOnMap = false;
        window.omanApp.clearCustomTripRoute();
      }
    }
  }

  renderStarters() {
    const container = document.getElementById("trip-starters-list");
    if (!container) return;
    container.innerHTML = this.starters.map(st => `
      <button type="button" class="trip-starter-pill" data-starter-id="${st.id}">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
        <span>${this.getText(st.title)}</span>
        <span class="starter-count">${st.ids.length}</span>
      </button>
    `).join("");

    container.querySelectorAll(".trip-starter-pill").forEach(btn => {
      btn.addEventListener("click", () => {
        const st = this.starters.find(s => s.id === btn.getAttribute("data-starter-id"));
        if (!st) return;
        this.tripName = this.getText(st.title);
        const nameInput = document.getElementById("custom-trip-name");
        if (nameInput) nameInput.value = this.tripName;
        this.addPlaces(st.ids, {
          replace: true,
          toastMessage: this.isAr()
            ? `تم تحميل مسار «${this.getText(st.title)}» — يمكنك الآن إضافة أو إزالة أي منطقة`
            : `Loaded "${this.getText(st.title)}" — customize areas freely`
        });
      });
    });
  }

  renderGovChips() {
    const container = document.getElementById("trip-gov-chips");
    if (!container) return;

    const places = this.getAllPlaces();
    const isAr = this.isAr();
    const govs = [
      { key: "all", label: isAr ? "كل المحافظات" : "All Governorates" },
      { key: "muscat", label: isAr ? "مسقط" : "Muscat" },
      { key: "dhofar", label: isAr ? "ظفار (صلالة)" : "Dhofar" },
      { key: "wusta", label: isAr ? "الوسطى (الدقم)" : "Al Wusta" },
      { key: "dakhiliyah", label: isAr ? "الداخلية (نزوى)" : "Ad Dakhiliyah" },
      { key: "sharqiyah", label: isAr ? "الشرقية (وهيبة)" : "Sharqiyah" },
      { key: "musandam", label: isAr ? "مسندم (خصب)" : "Musandam" },
      { key: "batinah", label: isAr ? "الباطنة" : "Al Batinah" },
      { key: "dhahirah", label: isAr ? "الظاهرة" : "Al Dhahirah" },
      { key: "buraimi", label: isAr ? "البريمي" : "Al Buraimi" }
    ];

    container.innerHTML = govs.map(g => {
      const count = g.key === "all"
        ? places.length
        : places.filter(p => p.governorate?.key === g.key).length;
      return `
        <button type="button" class="trip-filter-chip ${this.activeGov === g.key ? "active" : ""}" data-gov="${g.key}">
          <span>${g.label}</span>
          <span class="chip-count">${count}</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll(".trip-filter-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        this.activeGov = btn.getAttribute("data-gov") || "all";
        this.renderGovChips();
        this.renderPlacesGrid();
      });
    });
  }

  renderCatChips() {
    const container = document.getElementById("trip-cat-chips");
    if (!container) return;

    const isAr = this.isAr();
    const cats = [
      { id: "all", label: isAr ? "كل الأنواع" : "All Types" },
      { id: "wadis", label: isAr ? "أودية وشلالات" : "Wadis" },
      { id: "mountains", label: isAr ? "قمم وجبال" : "Mountains" },
      { id: "heritage", label: isAr ? "تراث وقلاع" : "Heritage" },
      { id: "desert", label: isAr ? "صحراء وفلك" : "Desert" },
      { id: "coast", label: isAr ? "شواطئ ومضايق" : "Coast & Fjords" },
      { id: "caves", label: isAr ? "كهوف" : "Caves" },
      { id: "souqs", label: isAr ? "أسواق" : "Souqs" },
      { id: "agriculture", label: isAr ? "واحات ومزارع" : "Oases & Farms" }
    ];

    container.innerHTML = cats.map(c => `
      <button type="button" class="trip-cat-chip ${this.activeCat === c.id ? "active" : ""}" data-cat="${c.id}">
        ${c.label}
      </button>
    `).join("");

    container.querySelectorAll(".trip-cat-chip").forEach(btn => {
      btn.addEventListener("click", () => {
        this.activeCat = btn.getAttribute("data-cat") || "all";
        this.renderCatChips();
        this.renderPlacesGrid();
      });
    });
  }

  getFilteredPickerPlaces() {
    const q = this.searchQuery;
    return this.getAllPlaces().filter(p => {
      if (this.showSelectedOnly && !this.hasPlace(p.id)) return false;
      if (this.activeGov !== "all" && p.governorate?.key !== this.activeGov) return false;
      if (this.activeCat !== "all" && p.category !== this.activeCat) return false;
      if (q) {
        const hay = [
          p.name?.ar, p.name?.en,
          p.governorate?.ar, p.governorate?.en,
          p.categoryName?.ar, p.categoryName?.en,
          p.badge?.ar, p.badge?.en,
          p.description?.ar, p.description?.en
        ].filter(Boolean).join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  renderPlacesGrid() {
    const grid = document.getElementById("trip-places-grid");
    const countEl = document.getElementById("trip-picker-count");
    if (!grid) return;

    const isAr = this.isAr();
    const filtered = this.getFilteredPickerPlaces();

    if (countEl) {
      countEl.textContent = isAr
        ? `${filtered.length} منطقة متاحة للاختيار • المختارة: ${this.selectedIds.length}`
        : `${filtered.length} areas available • Selected: ${this.selectedIds.length}`;
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="trip-empty-picker">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <p>${this.showSelectedOnly
            ? (isAr ? "لم تختر أي منطقة بعد. اضغط على أي منطقة لإضافتها لرحلتك." : "No areas selected yet. Click any area to add it to your trip.")
            : (isAr ? "لا توجد مناطق مطابقة لخيارات البحث الحالية." : "No areas match your current filters.")}</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(p => {
      const orderIdx = this.selectedIds.indexOf(p.id);
      const isSelected = orderIdx !== -1;
      const name = this.getText(p.name);
      const gov = this.getText(p.governorate);
      const cat = this.getText(p.categoryName);
      const badge = this.getText(p.badge);

      return `
        <div class="trip-area-card ${isSelected ? "selected" : ""}" data-area-id="${p.id}" role="button" tabindex="0" aria-pressed="${isSelected}">
          <div class="trip-area-media">
            <img src="${p.image}" alt="${name}" loading="lazy" decoding="async">
            <div class="trip-area-vignette"></div>
            <span class="trip-area-temp">${p.temp}</span>
            ${isSelected
              ? `<span class="trip-area-order-badge" title="${isAr ? "ترتيب المحطة في رحلتك" : "Stop Order"}">#${orderIdx + 1}</span>`
              : `<span class="trip-area-cat-pill">${cat}</span>`}
          </div>
          <div class="trip-area-info">
            <span class="trip-area-gov">${gov}</span>
            <h4 class="trip-area-name" title="${name}">${name}</h4>
            <p class="trip-area-badge-sub">${badge}</p>
            <div class="trip-area-footer">
              <span class="trip-area-toggle-label ${isSelected ? "is-added" : ""}">
                ${isSelected
                  ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><polyline points="20 6 9 17 4 12"></polyline></svg> ${isAr ? "في رحلتك" : "Added"}`
                  : `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> ${isAr ? "أضف للرحلة" : "Add Area"}`}
              </span>
            </div>
          </div>
        </div>
      `;
    }).join("");

    grid.querySelectorAll(".trip-area-card").forEach(card => {
      const handleSelect = () => {
        const id = card.getAttribute("data-area-id");
        this.togglePlace(id, { showToast: false });
      };
      card.addEventListener("click", handleSelect);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleSelect();
        }
      });
    });
  }

  renderBuilderPanel() {
    const selected = this.getSelectedPlaces();
    const schedule = this.buildCustomSchedule();
    const uniqueGovs = new Set(selected.map(p => p.governorate?.key).filter(Boolean));
    const estKm = this.calculateRouteDistanceKm(selected);

    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };

    setVal("metric-stops-val", selected.length);
    setVal("metric-govs-val", uniqueGovs.size);
    setVal("metric-days-val", schedule.length);
    setVal("metric-dist-val", estKm);

    // Update days display & active states
    const daysDisplay = document.getElementById("trip-days-display");
    const autoBtn = document.getElementById("trip-days-auto-btn");
    if (daysDisplay) {
      if (this.customDays === null) {
        daysDisplay.textContent = schedule.length > 0
          ? (this.isAr() ? `${schedule.length} ${schedule.length === 1 ? "يوم" : schedule.length === 2 ? "يومان" : "أيام"}` : `${schedule.length} ${schedule.length === 1 ? "Day" : "Days"}`)
          : (this.isAr() ? "تلقائي" : "Auto");
      } else {
        daysDisplay.textContent = this.isAr()
          ? `${this.customDays} ${this.customDays === 1 ? "يوم" : this.customDays === 2 ? "يومان" : "أيام"}`
          : `${this.customDays} ${this.customDays === 1 ? "Day" : "Days"}`;
      }
    }
    if (autoBtn) autoBtn.classList.toggle("active", this.customDays === null);

    // Pace active class
    document.querySelectorAll(".trip-pace-pill").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-pace") === this.pace);
    });

    // Enable/disable action buttons when empty (companies button stays clickable to browse or match)
    const isEmpty = selected.length === 0;
    ["trip-clear-all-btn", "trip-optimize-btn", "trip-show-map-btn", "custom-whatsapp-btn", "custom-copy-btn", "custom-print-btn"].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.disabled = isEmpty;
    });

    this.renderBuilderContent();
  }

  renderBuilderContent() {
    const container = document.getElementById("trip-builder-content");
    if (!container) return;

    const isAr = this.isAr();
    const selected = this.getSelectedPlaces();

    if (selected.length === 0) {
      container.innerHTML = `
        <div class="trip-builder-empty">
          <div class="trip-empty-icon">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
          <h4>${isAr ? "ابدأ بتصميم رحلتك الخاصة" : "Start Designing Your Private Trip"}</h4>
          <p>${isAr
            ? "اختر المناطق التي تريد زيارتها من القائمة المجاورة، أو انقر على إحدى البدايات السريعة المقترحة بالأعلى، وسيتم إنشاء جدول رحلتك ومسارك تلقائياً."
            : "Pick the destinations you wish to visit from the catalog, or choose a quick starter above to generate your personalized route and daily schedule."}</p>
        </div>
      `;
      return;
    }

    if (this.builderView === "stops") {
      const gmapsUrl = this.getGoogleMapsRouteUrl(selected);
      container.innerHTML = `
        <div class="trip-selected-list">
          ${selected.map((p, idx) => {
            const name = this.getText(p.name);
            const gov = this.getText(p.governorate);
            const legKm = idx > 0 ? Math.round(this.haversineKm(selected[idx - 1], p) * 1.25) : 0;
            return `
              ${idx > 0 ? `
                <div class="trip-leg-connector">
                  <span class="trip-leg-line"></span>
                  <span class="trip-leg-km">${isAr ? `≈ ${legKm} كم` : `≈ ${legKm} km`}</span>
                </div>
              ` : ""}
              <div class="trip-stop-row" data-stop-idx="${idx}">
                <div class="trip-stop-num">${idx + 1}</div>
                <img src="${p.image}" alt="${name}" class="trip-stop-thumb" loading="lazy">
                <div class="trip-stop-meta">
                  <span class="trip-stop-name">${name}</span>
                  <span class="trip-stop-sub">${gov} • ${p.temp}</span>
                </div>
                <div class="trip-stop-controls">
                  <button type="button" class="stop-ctrl-btn" data-move="-1" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} title="${isAr ? "تحريك للأعلى" : "Move Up"}">▲</button>
                  <button type="button" class="stop-ctrl-btn" data-move="1" data-idx="${idx}" ${idx === selected.length - 1 ? "disabled" : ""} title="${isAr ? "تحريك للأسفل" : "Move Down"}">▼</button>
                  <button type="button" class="stop-ctrl-btn map-btn" data-fly-id="${p.id}" title="${isAr ? "عرض على الخريطة" : "View on Map"}">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </button>
                  <button type="button" class="stop-ctrl-btn remove-btn" data-remove-idx="${idx}" title="${isAr ? "إزالة" : "Remove"}">&#10005;</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
        <div class="trip-gmaps-bar">
          <a href="${gmapsUrl}" target="_blank" rel="noopener noreferrer" class="trip-gmaps-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
            <span>${isAr ? "فتح مسار الرحلة الكامل في خرائط جوجل" : "Open Full Route in Google Maps"}</span>
          </a>
        </div>
      `;

      container.querySelectorAll("[data-move]").forEach(btn => {
        btn.addEventListener("click", () => {
          this.movePlace(parseInt(btn.getAttribute("data-idx"), 10), parseInt(btn.getAttribute("data-move"), 10));
        });
      });

      container.querySelectorAll("[data-remove-idx]").forEach(btn => {
        btn.addEventListener("click", () => {
          this.removePlaceByIndex(parseInt(btn.getAttribute("data-remove-idx"), 10));
        });
      });

      container.querySelectorAll("[data-fly-id]").forEach(btn => {
        btn.addEventListener("click", () => {
          const mapId = btn.getAttribute("data-fly-id");
          const mapSection = document.getElementById("oman-map");
          if (mapSection) mapSection.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => {
            if (window.omanApp && typeof window.omanApp.flyToMapPlace === "function") {
              window.omanApp.flyToMapPlace(mapId);
            }
          }, 550);
        });
      });
    } else {
      // Day-by-Day Generated Schedule View
      const schedule = this.buildCustomSchedule();
      container.innerHTML = this.renderScheduleCardsHtml(schedule);
    }
  }

  renderScheduleCardsHtml(schedule) {
    const isAr = this.isAr();
    return `
      <div class="custom-schedule-list">
        ${schedule.map(dayObj => {
          if (dayObj.isLeisure) {
            return `
              <div class="custom-day-card leisure">
                <div class="custom-day-header">
                  <div class="day-number-badge">
                    <span class="day-label">${isAr ? "اليوم" : "Day"}</span>
                    <span class="day-val">${dayObj.day}</span>
                  </div>
                  <div class="custom-day-title-wrap">
                    <h5>${isAr ? "يوم حر للاستجمام والاستكشاف" : "Free Day for Leisure & Exploration"}</h5>
                    <span>${isAr ? "وقت مفتوح للتسوق، تذوق المأكولات العُمانية، أو الاسترخاء" : "Open time for local dining, relaxation, or spontaneous visits"}</span>
                  </div>
                </div>
              </div>
            `;
          }

          const govNames = [...new Set(dayObj.stops.map(s => this.getText(s.governorate)))].join(isAr ? " • " : " • ");
          const dayDist = this.calculateRouteDistanceKm(dayObj.stops);

          return `
            <div class="custom-day-card">
              <div class="custom-day-header">
                <div class="day-number-badge">
                  <span class="day-label">${isAr ? "اليوم" : "Day"}</span>
                  <span class="day-val">${dayObj.day}</span>
                </div>
                <div class="custom-day-title-wrap">
                  <h5>${govNames}</h5>
                  <span>${dayObj.stops.length} ${isAr ? (dayObj.stops.length === 1 ? "محطة" : "محطات") : (dayObj.stops.length === 1 ? "stop" : "stops")}${dayDist > 0 ? (isAr ? ` • ≈ ${dayDist} كم` : ` • ≈ ${dayDist} km`) : ""}</span>
                </div>
              </div>
              <div class="custom-day-stops">
                ${dayObj.stops.map(stop => {
                  const name = this.getText(stop.name);
                  const highlights = (stop.highlights || []).slice(0, 2).map(h => this.getText(h)).join(" • ");
                  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${stop.lat},${stop.lng}`;
                  return `
                    <div class="custom-day-stop-item">
                      <img src="${stop.image}" alt="${name}" loading="lazy">
                      <div class="custom-day-stop-body">
                        <div class="custom-day-stop-top">
                          <strong>${name}</strong>
                          <span class="stop-temp-tag">${stop.temp}</span>
                        </div>
                        <p>${highlights || this.getText(stop.badge)}</p>
                      </div>
                      <a href="${mapsLink}" target="_blank" rel="noopener noreferrer" class="stop-mini-map-link" title="${isAr ? "خرائط جوجل" : "Google Maps"}">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>
                      </a>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
  }

  /* --------------------------------------------------------------------------
     MODAL INTEGRATION (CUSTOM TRIP + CLASSIC PRESETS)
     -------------------------------------------------------------------------- */
  open(preferredMode = null) {
    if (!this.modal) return;
    if (window.omanApp && typeof window.omanApp.closeDrawer === "function") {
      window.omanApp.closeDrawer();
    }
    if (preferredMode) {
      this.modalMode = preferredMode;
    }
    this.modal.classList.add("active");
    document.body.style.overflow = "hidden";
    this.updateLabels();
    this.renderModalItinerary();
  }

  close() {
    if (!this.modal) return;
    this.modal.classList.remove("active");
    document.body.style.overflow = "";
  }

  scrollToDesigner() {
    const section = document.getElementById("custom-trip");
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  visualizeRouteOnMap(scrollToMap = true) {
    const selected = this.getSelectedPlaces();
    if (selected.length === 0) {
      this.showToast(this.isAr() ? "اختر منطقة واحدة على الأقل لعرضها على الخريطة" : "Select at least one area to show on the map", false);
      return;
    }
    this.isRouteShownOnMap = true;
    if (scrollToMap) {
      const mapSection = document.getElementById("oman-map");
      if (mapSection) mapSection.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      if (window.omanApp && typeof window.omanApp.drawCustomTripRoute === "function") {
        window.omanApp.drawCustomTripRoute(selected, true);
      }
    }, scrollToMap ? 500 : 50);
  }

  renderModalItinerary() {
    if (!this.modal) return;
    const listContainer = this.modal.querySelector(".itinerary-timeline");
    const durationTabs = document.getElementById("modal-duration-tabs");
    if (!listContainer) return;

    const isAr = this.isAr();

    // Update mode switcher active styling
    this.modal.querySelectorAll("[data-planner-mode]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-planner-mode") === this.modalMode);
    });

    if (durationTabs) {
      durationTabs.style.display = this.modalMode === "presets" ? "flex" : "none";
    }

    if (this.modalMode === "custom") {
      const selected = this.getSelectedPlaces();
      if (selected.length === 0) {
        listContainer.innerHTML = `
          <div class="modal-custom-empty">
            <h4>${isAr ? "لم تصمم رحلتك الخاصة بعد!" : "You haven't built your custom trip yet!"}</h4>
            <p>${isAr
              ? "اختر المناطق والمعالم التي تحبها من بين ٧٥ وجهة في جميع محافظات سلطنة عُمان لإنشاء جدولك اليومي الخاص."
              : "Choose your favorite areas from 75 destinations across every governorate of Oman to build your custom daily itinerary."}</p>
            <button type="button" class="btn-discover" data-component="button" data-action="scroll-custom-trip" style="margin-top: 12px;">
              <span class="label-text">${isAr ? "ابدأ اختيار المناطق الآن" : "Start Choosing Areas Now"}</span>
            </button>
          </div>
        `;
        return;
      }

      const schedule = this.buildCustomSchedule();
      const estKm = this.calculateRouteDistanceKm(selected);
      const title = this.escapeHtml(this.tripName.trim() || (isAr ? "رحلتي الخاصة في سلطنة عُمان" : "My Private Oman Journey"));

      listContainer.innerHTML = `
        <div class="modal-custom-summary-bar">
          <div>
            <strong class="modal-custom-trip-title">${title}</strong>
            <span class="modal-custom-trip-stats">${selected.length} ${isAr ? "منطقة" : "areas"} • ${schedule.length} ${isAr ? "أيام" : "days"} • ≈ ${estKm} ${isAr ? "كم" : "km"}</span>
          </div>
          <div class="modal-custom-bar-btns">
            <button type="button" class="trip-tool-btn gold" id="modal-show-route-btn">${isAr ? "عرض على الخريطة" : "Show on Map"}</button>
            <button type="button" class="trip-tool-btn" data-action="scroll-custom-trip">${isAr ? "تعديل المناطق" : "Edit Areas"}</button>
          </div>
        </div>
        ${this.renderScheduleCardsHtml(schedule)}
      `;

      const routeBtn = document.getElementById("modal-show-route-btn");
      if (routeBtn) {
        routeBtn.addEventListener("click", () => {
          this.close();
          this.visualizeRouteOnMap(true);
        });
      }
      return;
    }

    // Presets mode (3 / 7 / 10 days)
    const matched = omanCycleData.itineraries.find(it => it.duration === this.currentDuration) || omanCycleData.itineraries[1];
    listContainer.innerHTML = `
      <div class="modal-preset-customize-bar">
        <span>${this.getText(matched.subtitle)}</span>
        <button type="button" class="trip-tool-btn gold" id="modal-customize-preset-btn">
          ${isAr ? "تخصيص هذا المسار وإضافة مناطقك" : "Customize This Route"}
        </button>
      </div>
      ${matched.days.map((d, index) => `
        <div class="timeline-day-card" style="animation-delay: ${index * 0.06}s">
          <div class="day-number-badge">
            <span class="day-label">${isAr ? "اليوم" : "Day"}</span>
            <span class="day-val">${d.day}</span>
          </div>
          <div class="day-content">
            <h4 class="day-title">${this.getText(d.title)}</h4>
            <p class="day-details">${this.getText(d.details)}</p>
          </div>
        </div>
      `).join("")}
    `;

    const customizeBtn = document.getElementById("modal-customize-preset-btn");
    if (customizeBtn) {
      customizeBtn.addEventListener("click", () => {
        const ids = this.presetDurationMapIds[this.currentDuration] || this.presetDurationMapIds[7];
        this.tripName = this.getText(matched.name);
        const nameInput = document.getElementById("custom-trip-name");
        if (nameInput) nameInput.value = this.tripName;
        this.customDays = this.currentDuration;
        this.addPlaces(ids, {
          replace: true,
          toastMessage: this.isAr()
            ? `تم نسخ «${this.getText(matched.name)}» إلى رحلتك الخاصة — يمكنك تعديل المناطق الآن`
            : `Loaded "${this.getText(matched.name)}" into Custom Trip — edit areas freely`
        });
        this.close();
        this.scrollToDesigner();
      });
    }
  }

  /* --------------------------------------------------------------------------
     EXPORT: WHATSAPP, CLIPBOARD & CLEAN PRINT / PDF
     -------------------------------------------------------------------------- */
  buildExportText(mode = "custom", forWhatsApp = false) {
    const isAr = this.isAr();
    const bold = (s) => forWhatsApp ? `*${s}*` : s;

    if (mode === "custom") {
      const selected = this.getSelectedPlaces();
      if (selected.length === 0) return "";
      const schedule = this.buildCustomSchedule();
      const estKm = this.calculateRouteDistanceKm(selected);
      const title = this.tripName.trim() || (isAr ? "رحلتي الخاصة في سلطنة عُمان" : "My Private Oman Journey");

      let text = `${bold(`JOM — ${title}`)}\n`;
      text += isAr
        ? `${selected.length} مناطق مختارة • ${schedule.length} أيام • المسافة التقريبية: ${estKm} كم\n\n`
        : `${selected.length} Selected Areas • ${schedule.length} Days • Est. Distance: ${estKm} km\n\n`;

      schedule.forEach(dayObj => {
        if (dayObj.isLeisure) {
          text += `${bold(`${isAr ? "اليوم" : "Day"} ${dayObj.day}: ${isAr ? "يوم حر للاستجمام" : "Free Leisure Day"}`)}\n\n`;
          return;
        }
        const govs = [...new Set(dayObj.stops.map(s => this.getText(s.governorate)))].join(" • ");
        text += `${bold(`${isAr ? "اليوم" : "Day"} ${dayObj.day} — ${govs}`)}\n`;
        dayObj.stops.forEach((s, i) => {
          text += `  ${i + 1}. ${this.getText(s.name)} (${s.temp}) — ${this.getText(s.badge)}\n`;
        });
        text += `\n`;
      });

      text += isAr
        ? `— تم التصميم عبر مشروع جُمْ السياحي (JOM)`
        : `— Designed via JOM Tourism Project`;
      return text;
    }

    // Preset export
    const matched = omanCycleData.itineraries.find(it => it.duration === this.currentDuration) || omanCycleData.itineraries[1];
    let text = `${bold(`JOM — ${this.getText(matched.name)}`)}\n`;
    text += `${this.getText(matched.subtitle)}\n\n`;
    matched.days.forEach(d => {
      text += `${bold(`${isAr ? "اليوم" : "Day"} ${d.day}: ${this.getText(d.title)}`)}\n${this.getText(d.details)}\n\n`;
    });
    text += isAr ? `— تم التصميم عبر مشروع جُمْ السياحي (JOM)` : `— Designed via JOM Tourism Project`;
    return text;
  }

  shareWhatsApp(mode = "custom") {
    const text = this.buildExportText(mode, true);
    if (!text) {
      this.showToast(this.isAr() ? "اختر مناطق لرحلتك أولاً للمشاركة" : "Select areas first to share", false);
      return;
    }
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  }

  copyToClipboard(mode = "custom", triggerBtn = null) {
    const text = this.buildExportText(mode, false);
    if (!text) {
      this.showToast(this.isAr() ? "اختر مناطق لرحلتك أولاً للنسخ" : "Select areas first to copy", false);
      return;
    }

    const isAr = this.isAr();
    const onSuccess = () => {
      if (triggerBtn) {
        const original = triggerBtn.textContent;
        triggerBtn.textContent = isAr ? "✓ تم النسخ" : "✓ Copied";
        setTimeout(() => {
          triggerBtn.textContent = original;
        }, 2200);
      }
      this.showToast(isAr ? "تم نسخ جدول رحلتك بنجاح" : "Trip itinerary copied to clipboard", true);
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(onSuccess).catch(() => this.fallbackCopy(text, onSuccess));
    } else {
      this.fallbackCopy(text, onSuccess);
    }
  }

  fallbackCopy(text, onSuccess) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      onSuccess();
    } catch (e) {
      // Ignore
    }
  }

  printItinerary(mode = "custom") {
    const isAr = this.isAr();
    if (mode !== "custom") {
      window.print();
      return;
    }
    const selected = this.getSelectedPlaces();
    if (selected.length === 0) {
      this.showToast(isAr ? "اختر مناطق لرحلتك أولاً للطباعة" : "Select areas first to print", false);
      return;
    }

    const schedule = this.buildCustomSchedule();
    const estKm = this.calculateRouteDistanceKm(selected);
    const title = this.escapeHtml(this.tripName.trim() || (isAr ? "رحلتي الخاصة في سلطنة عُمان" : "My Private Oman Journey"));

    const printWin = window.open("", "_blank", "width=900,height=750");
    if (!printWin) {
      window.print();
      return;
    }

    const daysHtml = schedule.map(d => {
      if (d.isLeisure) {
        return `
          <div class="day">
            <h3>${isAr ? `اليوم ${d.day}: يوم حر للاستجمام` : `Day ${d.day}: Free Leisure Day`}</h3>
          </div>
        `;
      }
      const govs = [...new Set(d.stops.map(s => this.getText(s.governorate)))].join(" • ");
      return `
        <div class="day">
          <h3>${isAr ? `اليوم ${d.day}` : `Day ${d.day}`} — ${govs}</h3>
          <ul>
            ${d.stops.map(s => `
              <li>
                <strong>${this.getText(s.name)}</strong> (${s.temp}) — <span>${this.getText(s.badge)}</span>
                <div class="desc">${this.getText(s.description)}</div>
              </li>
            `).join("")}
          </ul>
        </div>
      `;
    }).join("");

    printWin.document.write(`
      <!DOCTYPE html>
      <html lang="${this.currentLanguage}" dir="${isAr ? "rtl" : "ltr"}">
      <head>
        <meta charset="UTF-8">
        <title>${title} | JOM</title>
        <style>
          body { font-family: 'Alexandria', 'Cairo', system-ui, sans-serif; color: #1b120d; padding: 32px; line-height: 1.65; max-width: 820px; margin: 0 auto; }
          .head { border-bottom: 2px solid #D4AF37; padding-bottom: 16px; margin-bottom: 24px; }
          .brand { font-size: 12px; letter-spacing: 0.14em; color: #9c7a1d; font-weight: 700; text-transform: uppercase; }
          h1 { margin: 6px 0 8px; font-size: 26px; }
          .meta { font-size: 14px; color: #5a463a; }
          .day { border: 1px solid #e5d8c8; border-radius: 14px; padding: 16px 20px; margin-bottom: 16px; page-break-inside: avoid; }
          .day h3 { margin: 0 0 10px; color: #7a5612; font-size: 17px; }
          ul { margin: 0; padding-inline-start: 20px; }
          li { margin-bottom: 10px; }
          .desc { font-size: 13px; color: #55443a; margin-top: 2px; }
          .foot { margin-top: 28px; font-size: 12px; color: #7c675a; text-align: center; border-top: 1px solid #eee; padding-top: 14px; }
        </style>
      </head>
      <body>
        <div class="head">
          <div class="brand">JOM • OMAN CUSTOM JOURNEY</div>
          <h1>${title}</h1>
          <div class="meta">${selected.length} ${isAr ? "منطقة مختارة" : "Selected Areas"} • ${schedule.length} ${isAr ? "أيام" : "Days"} • ≈ ${estKm} ${isAr ? "كم" : "km"}</div>
        </div>
        ${daysHtml}
        <div class="foot">${isAr ? "تم تصميم هذه الرحلة عبر مشروع جُمْ السياحي — سلطنة عُمان" : "Designed via JOM Tourism Project — Sultanate of Oman"}</div>
      </body>
      </html>
    `);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => {
      try { printWin.print(); } catch (e) { /* ignore */ }
    }, 250);
  }

  /* --------------------------------------------------------------------------
     HOSTING TOUR COMPANIES MODAL (الشركات السياحية القادرة على استقبال رحلتك)
     -------------------------------------------------------------------------- */
  getGovLabel(key) {
    const isAr = this.isAr();
    const map = {
      muscat: isAr ? "مسقط" : "Muscat",
      dhofar: isAr ? "ظفار" : "Dhofar",
      wusta: isAr ? "الوسطى" : "Al Wusta",
      dakhiliyah: isAr ? "الداخلية" : "Ad Dakhiliyah",
      sharqiyah: isAr ? "الشرقية" : "Sharqiyah",
      musandam: isAr ? "مسندم" : "Musandam",
      batinah: isAr ? "الباطنة" : "Al Batinah",
      dhahirah: isAr ? "الظاهرة" : "Al Dhahirah",
      buraimi: isAr ? "البريمي" : "Al Buraimi"
    };
    return map[key] || key;
  }

  getActiveTripContext(sourceMode = "custom") {
    const isAr = this.isAr();
    if (sourceMode === "presets") {
      const ids = this.presetDurationMapIds[this.currentDuration] || this.presetDurationMapIds[7];
      const mapById = new Map(this.getAllPlaces().map(p => [p.id, p]));
      const places = ids.map(id => mapById.get(id)).filter(Boolean);
      const matched = omanCycleData.itineraries.find(it => it.duration === this.currentDuration) || omanCycleData.itineraries[1];
      return {
        title: this.getText(matched.name),
        places,
        daysCount: this.currentDuration,
        govKeys: [...new Set(places.map(p => p.governorate?.key).filter(Boolean))],
        exportText: this.buildExportText("presets", true)
      };
    }

    const places = this.getSelectedPlaces();
    const schedule = this.buildCustomSchedule();
    return {
      title: this.tripName.trim() || (isAr ? "رحلتي الخاصة في سلطنة عُمان" : "My Private Oman Journey"),
      places,
      daysCount: Math.max(1, schedule.length),
      govKeys: [...new Set(places.map(p => p.governorate?.key).filter(Boolean))],
      exportText: this.buildExportText("custom", true)
    };
  }

  openCompaniesModal(sourceMode = "custom") {
    if (!this.companiesModal) return;
    this.companiesSourceMode = sourceMode;
    this.companiesFilter = "matched";
    this.companiesModal.querySelectorAll("[data-co-filter]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-co-filter") === "matched");
    });

    this.updateLabels();
    this.renderCompaniesModal();
    this.companiesModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  closeCompaniesModal() {
    if (!this.companiesModal) return;
    this.companiesModal.classList.remove("active");
    if (!this.modal || !this.modal.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  }

  renderCompaniesModal() {
    const summaryEl = document.getElementById("companies-trip-summary");
    const listEl = document.getElementById("companies-cards-list");
    if (!summaryEl || !listEl) return;

    const isAr = this.isAr();
    const companies = (typeof omanCycleData !== "undefined" && Array.isArray(omanCycleData.tourCompanies))
      ? omanCycleData.tourCompanies
      : [];

    const ctx = this.getActiveTripContext(this.companiesSourceMode);
    const hasSelectedPlaces = ctx.places.length > 0;
    const estKm = this.calculateRouteDistanceKm(ctx.places);

    // Render trip context summary banner
    if (hasSelectedPlaces) {
      const govPills = ctx.govKeys.map(k => `<span class="co-summary-gov-chip">${this.getGovLabel(k)}</span>`).join("");
      summaryEl.innerHTML = `
        <div class="co-summary-top">
          <div>
            <span class="co-summary-kicker">${isAr ? "الرحلة التي تم تحليلها:" : "Analyzed Trip:"}</span>
            <h4>${this.escapeHtml(ctx.title)}</h4>
          </div>
          <div class="co-summary-stats">
            <span>${ctx.places.length} ${isAr ? "منطقة" : "areas"}</span>
            <span>•</span>
            <span>${ctx.daysCount} ${isAr ? "أيام" : "days"}</span>
            <span>•</span>
            <span>≈ ${estKm} ${isAr ? "كم" : "km"}</span>
          </div>
        </div>
        <div class="co-summary-govs">
          <span class="co-summary-govs-lbl">${isAr ? "المحافظات في رحلتك:" : "Governorates in your trip:"}</span>
          ${govPills}
        </div>
      `;
    } else {
      summaryEl.innerHTML = `
        <div class="co-summary-empty">
          <span>${isAr
            ? "لم تختر مناطق بعد — يتم عرض جميع الشركات السياحية الافتراضية في السلطنة. اختر مناطقك من مصمم الرحلات لنرشّح لك الأنسب لمسارك!"
            : "No areas selected yet — showing all sample Oman tour operators. Pick destinations in the trip designer for tailored route matching!"}</span>
        </div>
      `;
    }

    // Compute match score for each company
    const scored = companies.map(co => {
      const coGovs = new Set(co.governorates || []);
      const matchedGovs = ctx.govKeys.filter(k => coGovs.has(k));
      const matchPercent = hasSelectedPlaces && ctx.govKeys.length > 0
        ? Math.round((matchedGovs.length / ctx.govKeys.length) * 100)
        : 100;
      const estimatedPrice = Math.max(co.basePerDayOmr, co.basePerDayOmr * ctx.daysCount);
      return { co, matchedGovs, matchPercent, estimatedPrice };
    });

    // Sort: highest match % -> All-Oman -> highest rating
    scored.sort((a, b) => {
      if (b.matchPercent !== a.matchPercent) return b.matchPercent - a.matchPercent;
      if (b.co.rating !== a.co.rating) return b.co.rating - a.co.rating;
      return b.co.reviewsCount - a.co.reviewsCount;
    });

    // Filter based on active tab
    const visible = scored.filter(item => {
      if (!hasSelectedPlaces || this.companiesFilter === "all") return true;
      if (this.companiesFilter === "full") return item.matchPercent === 100;
      return item.matchPercent > 0;
    });

    if (visible.length === 0) {
      listEl.innerHTML = `
        <div class="modal-custom-empty">
          <h4>${isAr ? "لا توجد شركات مطابقة لهذا الفلتر" : "No matching companies for this filter"}</h4>
          <p>${isAr ? "جرّب عرض «جميع الشركات» للاطلاع على كافة الشركات المتاحة في السلطنة." : "Try switching to 'All Companies' to view every available operator."}</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = visible.map(({ co, matchedGovs, matchPercent, estimatedPrice }) => {
      const name = this.getText(co.name);
      const tagline = this.getText(co.tagline);
      const tier = this.getText(co.tier);
      const isFullMatch = hasSelectedPlaces && matchPercent === 100;
      const isRequested = this.requestedCompanyIds.has(co.id);
      const initials = isAr ? name.replace(/^شركة\s+/, "").trim().slice(0, 2) : name.slice(0, 2).toUpperCase();

      const matchBadgeHtml = hasSelectedPlaces
        ? `<span class="co-match-badge ${isFullMatch ? "full" : "partial"}">
            ${isFullMatch
              ? (isAr ? "✓ تغطي رحلتك بالكامل 100%" : "✓ 100% Full Route Match")
              : (isAr ? `تغطي ${matchPercent}% من محافظاتك (${matchedGovs.length}/${ctx.govKeys.length})` : `Covers ${matchPercent}% (${matchedGovs.length}/${ctx.govKeys.length} regions)`)}
          </span>`
        : `<span class="co-match-badge full">${co.isAllOman ? (isAr ? "تغطية شاملة لكل عُمان" : "All-Oman Coverage") : tier}</span>`;

      const govChipsHtml = co.governorates.map(gKey => {
        const inTrip = ctx.govKeys.includes(gKey);
        return `<span class="co-gov-tag ${inTrip ? "in-trip" : ""}">${this.getGovLabel(gKey)}</span>`;
      }).join("");

      const servicesHtml = (co.services || []).map(s => `<span class="co-service-chip">✓ ${this.getText(s)}</span>`).join("");

      return `
        <article class="company-card ${isFullMatch ? "full-match" : ""}">
          <div class="company-card-head">
            <div class="company-brand-row">
              <div class="company-avatar">${initials}</div>
              <div class="company-title-col">
                <div class="company-badges-line">
                  ${matchBadgeHtml}
                  <span class="co-tier-badge">${tier}</span>
                </div>
                <h4 class="company-name">${name}</h4>
                <p class="company-tagline">${tagline}</p>
              </div>
            </div>
            <div class="company-rating-price">
              <div class="company-rating">
                <span class="star">★</span>
                <strong>${co.rating.toFixed(1)}</strong>
                <span class="reviews">(${co.reviewsCount})</span>
              </div>
              <div class="company-price-box">
                <span class="price-label">${isAr ? "تقدير الباقة" : "Est. Package"}</span>
                <strong class="price-val">${isAr ? `من ${estimatedPrice} ر.ع` : `From ${estimatedPrice} OMR`}</strong>
              </div>
            </div>
          </div>

          <div class="company-coverage-block">
            <span class="company-sub-lbl">${isAr ? "المحافظات التي تغطيها الشركة:" : "Covered Governorates:"}</span>
            <div class="company-gov-tags">${govChipsHtml}</div>
          </div>

          <div class="company-services-row">
            ${servicesHtml}
          </div>

          <div class="company-card-actions">
            <button type="button" class="co-btn-request ${isRequested ? "requested" : ""}" data-request-co="${co.id}">
              ${isRequested
                ? (isAr ? "✓ تم إرسال طلب استقبال رحلتك" : "✓ Trip Inquiry Sent")
                : (isAr ? "إرسال تفاصيل رحلتي للشركة" : "Send My Trip to Company")}
            </button>
            <button type="button" class="co-btn-whatsapp" data-wa-co="${co.id}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.668-.699c.969.54 1.838.82 2.791.82 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.586-5.766-5.767-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.745 0-3.383-.454-4.819-1.246l-5.181 1.358 1.385-5.062c-.896-1.498-1.385-3.228-1.385-5.05 0-5.514 4.486-10 10-10s10 4.486 10 10z"/>
              </svg>
              <span>${isAr ? "تواصل واتساب" : "WhatsApp"}</span>
            </button>
          </div>
          ${isRequested ? `
            <div class="co-request-confirm">
              ${isAr
                ? `تم تسجيل طلبك الافتراضي بنجاح لدى ${name} — رقم المرجع: <strong>#JOM-${co.phone.slice(-4)}</strong> (سيتم التواصل معك بعرض السعر التفصيلي لـ ${ctx.places.length || ctx.daysCount} محطات).`
                : `Sample booking inquiry logged with ${name} — Ref: <strong>#JOM-${co.phone.slice(-4)}</strong>.`}
            </div>
          ` : ""}
        </article>
      `;
    }).join("");

    // Bind company card action buttons
    listEl.querySelectorAll("[data-request-co]").forEach(btn => {
      btn.addEventListener("click", () => {
        const coId = btn.getAttribute("data-request-co");
        const co = companies.find(c => c.id === coId);
        if (!co) return;
        this.requestedCompanyIds.add(coId);
        this.renderCompaniesModal();
        this.showToast(
          isAr
            ? `تم إرسال تفاصيل رحلتك إلى «${this.getText(co.name)}» بنجاح`
            : `Trip details sent to "${this.getText(co.name)}"`,
          false
        );
      });
    });

    listEl.querySelectorAll("[data-wa-co]").forEach(btn => {
      btn.addEventListener("click", () => {
        const coId = btn.getAttribute("data-wa-co");
        const co = companies.find(c => c.id === coId);
        if (!co) return;
        const header = isAr
          ? `مرحباً *${this.getText(co.name)}*، أرغب في الاستفسار عن استقبال وتنظيم هذه الرحلة في سلطنة عُمان:\n\n`
          : `Hello *${this.getText(co.name)}*, I would like a quote to host this Oman trip:\n\n`;
        const body = ctx.exportText || (isAr ? "رحلة سياحية مخصصة في سلطنة عُمان" : "Custom Oman Tour Inquiry");
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(header + body)}`;
        window.open(url, "_blank");
      });
    });
  }

  /* --------------------------------------------------------------------------
     TOAST NOTIFICATION
     -------------------------------------------------------------------------- */
  showToast(message, showAction = true) {
    const toast = document.getElementById("trip-toast");
    if (!toast) return;
    const isAr = this.isAr();
    toast.innerHTML = `
      <span class="trip-toast-msg">${message}</span>
      ${showAction ? `<button type="button" class="trip-toast-btn" data-action="scroll-custom-trip">${isAr ? "عرض رحلتي" : "View Trip"} (${this.selectedIds.length})</button>` : ""}
    `;
    toast.classList.add("visible");
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 3600);
  }
}

window.omanPlanner = new OmanTripPlanner();
