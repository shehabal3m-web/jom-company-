/**
 * Loads admin-added places from the JOM backend (/api/places) and merges them
 * into omanCycleData (map points + landmark cards) before the app renders.
 * Without a backend it resolves immediately and the built-in data is used.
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

  function toMapPoint(p) {
    const gov = GOVERNORATES[p.governorate];
    const temp = esc(p.temp);
    return {
      id: "map-" + p.id,
      custom: true,
      name: bi(p.name),
      category: p.category,
      categoryName: CATEGORY_NAMES[p.category] || { ar: "", en: "" },
      governorate: { ar: gov.ar, en: gov.en, key: p.governorate },
      lat: Number(p.lat),
      lng: Number(p.lng),
      temp: temp,
      tempDesc: { ar: temp, en: temp },
      image: p.image ? esc(p.image) : DEFAULT_IMAGE,
      badge: bi(p.badge),
      description: bi(p.description),
      highlights: (p.highlights || []).map(bi)
    };
  }

  function toLandmark(p) {
    const gov = GOVERNORATES[p.governorate];
    const temp = esc(p.temp);
    return {
      id: "place-" + p.id,
      custom: true,
      category: p.category,
      name: bi(p.name),
      region: { ar: gov.ar, en: gov.en },
      temperature: { val: temp, display: { ar: temp || "—", en: temp || "—" } },
      elevation: bi(p.elevation),
      badge: bi(p.badge),
      image: p.image ? esc(p.image) : DEFAULT_IMAGE,
      description: bi(p.description),
      highlights: (p.highlights || []).map(bi),
      bestTime: bi(p.bestTime)
    };
  }

  function merge(items) {
    // data.js declares a top-level const, which is not a window property
    const data = typeof omanCycleData !== "undefined" ? omanCycleData : null;
    if (!data || !Array.isArray(items) || items.length === 0) return 0;
    let added = 0;
    items.forEach(p => {
      if (!p || !p.id || !GOVERNORATES[p.governorate] || !CATEGORY_NAMES[p.category]) return;
      if (!Number.isFinite(Number(p.lat)) || !Number.isFinite(Number(p.lng))) return;
      data.mapPoints.push(toMapPoint(p));
      if (p.showInLandmarks && LANDMARK_CATEGORIES.has(p.category)) data.iconicPlaces.push(toLandmark(p));
      added++;
    });

    // Keep the landmark tab counters accurate
    if (Array.isArray(data.placesCategories)) {
      data.placesCategories.forEach(cat => {
        cat.count = cat.id === "all"
          ? data.iconicPlaces.length
          : data.iconicPlaces.filter(pl => pl.category === cat.id).length;
      });
    }

    // The trip planner restored saved trips before these places existed; reload it
    if (global.omanPlanner && typeof global.omanPlanner.loadState === "function") {
      global.omanPlanner.loadState();
    }
    return added;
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
      return merge(data && data.items);
    } catch (e) {
      return 0;
    }
  }

  global.jomPlacesReady = load();
})(window);
