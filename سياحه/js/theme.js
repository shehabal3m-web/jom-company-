/**
 * JOM Light / Dark Theme Controller (CSP-Safe & Zero-Flash)
 * Default: "light" (#FDF3ED warm blush-cream)
 * Toggleable to: "dark" (#0D0705 warm espresso & gold)
 */
(function (global) {
  "use strict";

  const STORAGE_KEY = "jom_theme_mode_v1";

  function readTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (e) {}
    return "light";
  }

  function applyTheme(mode) {
    const next = mode === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);

    const lightSheet = document.getElementById("theme-light-stylesheet");
    if (lightSheet) {
      lightSheet.disabled = next === "dark";
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "dark" ? "#0D0705" : "#FDF3ED");
    }

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}

    return next;
  }

  // Apply immediately on parse to avoid flash of wrong theme
  applyTheme(readTheme());

  global.JomTheme = Object.freeze({
    get() {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    },
    set(mode) {
      return applyTheme(mode);
    },
    toggle() {
      const current = this.get();
      return applyTheme(current === "dark" ? "light" : "dark");
    }
  });
})(window);
