/**
 * Loads places from the JOM backend (/api/places) before the app renders.
 *
 * With the backend, the database is the source of truth: it replaces the
 * hard-coded map points and landmark cards in js/data.js (the built-in ones
 * are imported into the database once, keeping their original ids).
 * Without a backend (file://, static hosting) the built-in data is used as is.
 */
(function (global) {
  "use strict";

  const GOVERNORATES = {
    muscat: { ar: "محافظة مسقط", en: "Muscat Governorate" },
    dhofar: { ar: "محافظة ظفار", en: "Dhofar Governorate" },
    wusta: { ar: "محافظة الوسطى", en: "Al Wusta Governorate" },
    dakhiliyah: { ar: "محافظة الداخلية", en: "Ad Dakhiliyah Governorate" },
    sharqiyah: { ar: "محافظة الشرقية", en: "Ash Sharqiyah Governorate" },
    batinah: { ar: "محافظة الباطنة", en: "Al Batinah Governorate" },
    dhahirah: { ar: "محافظة الظاهرة", en: "Ad Dhahirah Governorate" },
    buraimi: { ar: "محافظة البريمي", en: "Al Buraimi Governorate" },
    musandam: { ar: "محافظة مسندم", en: "Musandam Governorate" }
  };

  const CATEGORY_NAMES = {
    wadis: { ar: "أودية وشلالات", en: "Wadis & Waterfalls" },
    mountains: { ar: "قمم وجبال", en: "Peaks & Mountains" },
    caves: { ar: "كهوف ومغامرات", en: "Caves & Wonders" },
    heritage: { ar: "قلاع وتراث", en: "Citadels & Heritage" },
    souqs: { ar: "أسواق شعبية", en: "Traditional Souqs" },
    agriculture: { ar: "واحات ومزارع", en: "Oases & Orchards" },
    desert: { ar: "صحراء ورمال", en: "Desert & Dunes" },
    coast: { ar: "شواطئ ومضايق", en: "Coast & Fjords" }
  };

  // Landmark cards only have these tabs
  const LANDMARK_CATEGORIES = new Set(["wadis", "caves", "souqs", "agriculture"]);
  const DEFAULT_IMAGE = "assets/shell.png";

  // The site renders these strings with innerHTML, so escape everything from the server
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function bi(o) {
    const ar = esc(o && o.ar);
    const en = esc(o && o.en);
    return { ar: ar || en, en: en || ar };
  }
  function hasText(o) {
    return Boolean(o && (o.ar || o.en));
  }
  function safeImage(url) {
    return /^https:\/\//i.test(String(url || "")) ? esc(url) : DEFAULT_IMAGE;
  }

  function toMapPoint(p) {
    const gov = GOVERNORATES[p.governorate];
    const temp = esc(p.temp);
    return {
      id: p.mapId,
      custom: !p.builtIn,
      name: bi(p.name),
      category: p.category,
      categoryName: CATEGORY_NAMES[p.category],
      governorate: { ar: gov.ar, en: gov.en, key: p.governorate },
      lat: Number(p.lat),
      lng: Number(p.lng),
      temp: temp,
      tempDesc: hasText(p.tempDesc) ? bi(p.tempDesc) : { ar: temp, en: temp },
      image: safeImage(p.image),
      badge: bi(p.badge),
      description: bi(p.description),
      highlights: (p.highlights || []).map(bi)
    };
  }

  function toLandmark(p) {
    const gov = GOVERNORATES[p.governorate];
    const temp = esc(p.temp);
    const display = hasText(p.tempDesc) ? bi(p.tempDesc) : { ar: temp || "—", en: temp || "—" };
    return {
      id: p.landmarkId,
      custom: !p.builtIn,
      category: p.category,
      name: bi(p.name),
      // Region filter chips match on the Arabic governorate name, so make sure it is included
      region: hasText(p.region) && (p.builtIn || String(p.region.ar || "").includes(gov.ar.replace("محافظة ", "")))
        ? bi(p.region)
        : hasText(p.region) ? { ar: esc(gov.ar + " — " + (p.region.ar || p.region.en)), en: esc(gov.en + " — " + (p.region.en || p.region.ar)) }
        : { ar: gov.ar, en: gov.en },
      temperature: { val: temp, display: display },
      elevation: bi(p.elevation),
      badge: bi(p.badge),
      image: safeImage(p.image),
      description: bi(p.description),
      highlights: (p.highlights || []).map(bi),
      bestTime: bi(p.bestTime)
    };
  }

  function isValid(p) {
    return p && p.id && GOVERNORATES[p.governorate] && CATEGORY_NAMES[p.category] &&
      Number.isFinite(Number(p.lat)) && Number.isFinite(Number(p.lng));
  }

  function apply(items) {
    // data.js declares a top-level const, which is not a window property
    const data = typeof omanCycleData !== "undefined" ? omanCycleData : null;
    if (!data || !Array.isArray(items)) return 0;

    const valid = items.filter(isValid);
    const mapPoints = valid.filter(p => p.showOnMap && p.mapId).map(toMapPoint);
    const landmarks = valid
      .filter(p => p.showInLandmarks && p.landmarkId && LANDMARK_CATEGORIES.has(p.category))
      .map(toLandmark);

    data.mapPoints = mapPoints;
    data.iconicPlaces = landmarks;

    // Landmark tab counters
    if (Array.isArray(data.placesCategories)) {
      data.placesCategories.forEach(cat => {
        cat.count = cat.id === "all" ? landmarks.length : landmarks.filter(pl => pl.category === cat.id).length;
      });
    }

    // Trip planner: link landmark cards to their map pins, then restore saved trips now that places exist
    const planner = global.omanPlanner;
    if (planner) {
      if (planner.iconicToMapId) {
        valid.forEach(p => {
          if (!p.landmarkId) return;
          const target = p.linkedMapId || p.mapId;
          if (target) planner.iconicToMapId[p.landmarkId] = target;
        });
      }
      if (typeof planner.loadState === "function") planner.loadState();
    }
    return valid.length;
  }

  async function load() {
    const proto = global.location ? global.location.protocol : "";
    if (proto !== "http:" && proto !== "https:") return 0;
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const res = await fetch("/api/places", { signal: ctrl.signal });
      clearTimeout(timer);
      if (!res.ok) return 0;
      const data = await res.json();
      if (!data || data.source !== "db") return 0;
      return apply(data.items);
    } catch (e) {
      return 0;
    }
  }

  global.jomPlacesReady = load();
})(window);
