/* ==========================================================================
   Bilingual (Marathi / English) & GIGW 3.0 Accessibility Preference Engine
   Persists ONLY local UI preferences in browser localStorage (zero tracking)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    lang: "gp_ts_lang",
    fontScale: "gp_ts_font_scale",
    theme: "gp_ts_theme",
    spacing: "gp_ts_spacing"
  };

  function safeGet(key, fallback) {
    try {
      return window.localStorage.getItem(key) || fallback;
    } catch (_err) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      window.localStorage.setItem(key, val);
    } catch (_err) {
      /* Storage unavailable (private mode); silently continue */
    }
  }

  function getLang() {
    const saved = safeGet(STORAGE_KEYS.lang, window.GP_DATA ? window.GP_DATA.meta.defaultLang : "mr");
    return saved === "en" ? "en" : "mr";
  }

  function t(obj) {
    if (obj === null || obj === undefined) return "";
    if (typeof obj === "string" || typeof obj === "number") return String(obj);
    const lang = getLang();
    return obj[lang] !== undefined ? obj[lang] : (obj.mr || obj.en || "");
  }

  function applyPreferences() {
    const lang = getLang();
    const scale = parseFloat(safeGet(STORAGE_KEYS.fontScale, "1"));
    const clampedScale = Number.isFinite(scale) ? Math.min(1.3, Math.max(0.85, scale)) : 1;
    const theme = safeGet(STORAGE_KEYS.theme, "default");
    const spacing = safeGet(STORAGE_KEYS.spacing, "normal");

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.style.setProperty("--font-size-scale", String(clampedScale));

    if (theme === "contrast-yellow" || theme === "dark") {
      document.documentElement.setAttribute("data-theme", theme);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    if (spacing === "wide") {
      document.documentElement.setAttribute("data-spacing", "wide");
    } else {
      document.documentElement.removeAttribute("data-spacing");
    }
  }

  function announce(msg) {
    let region = document.getElementById("gp-live-region");
    if (!region) {
      region = document.createElement("div");
      region.id = "gp-live-region";
      region.className = "sr-only";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "true");
      document.body.appendChild(region);
    }
    region.textContent = "";
    window.setTimeout(function () {
      region.textContent = msg;
    }, 30);
  }

  function setLang(lang) {
    const next = lang === "en" ? "en" : "mr";
    safeSet(STORAGE_KEYS.lang, next);
    applyPreferences();
    if (typeof window.GP_RENDER_ALL === "function") {
      window.GP_RENDER_ALL();
    }
    announce(next === "en" ? "Language switched to English" : "भाषा मराठीमध्ये बदलली आहे");
  }

  function setFontScale(deltaOrReset) {
    let current = parseFloat(safeGet(STORAGE_KEYS.fontScale, "1"));
    if (!Number.isFinite(current)) current = 1;
    const next = deltaOrReset === 0 ? 1 : Math.min(1.3, Math.max(0.85, Math.round((current + deltaOrReset) * 100) / 100));
    safeSet(STORAGE_KEYS.fontScale, String(next));
    applyPreferences();
    announce((getLang() === "mr" ? "अक्षर आकार: " : "Text size: ") + Math.round(next * 100) + "%");
  }

  function setTheme(theme) {
    safeSet(STORAGE_KEYS.theme, theme);
    applyPreferences();
    if (typeof window.GP_SYNC_TOOLBAR === "function") {
      window.GP_SYNC_TOOLBAR();
    }
    const labels = {
      default: { mr: "सामान्य रंगसंगती सुरू", en: "Standard theme enabled" },
      "contrast-yellow": { mr: "पिवळा-काळा उच्च कॉन्ट्रास्ट सुरू", en: "Yellow-black high contrast enabled" },
      dark: { mr: "डार्क मोड सुरू", en: "Dark theme enabled" }
    };
    announce(t(labels[theme] || labels.default));
  }

  function toggleSpacing() {
    const current = safeGet(STORAGE_KEYS.spacing, "normal");
    const next = current === "wide" ? "normal" : "wide";
    safeSet(STORAGE_KEYS.spacing, next);
    applyPreferences();
    if (typeof window.GP_SYNC_TOOLBAR === "function") {
      window.GP_SYNC_TOOLBAR();
    }
    announce(next === "wide"
      ? (getLang() === "mr" ? "ओळीतील अंतर वाढवले" : "Increased text spacing enabled")
      : (getLang() === "mr" ? "सामान्य ओळीतील अंतर" : "Normal text spacing enabled"));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatNumber(n) {
    try {
      return Number(n).toLocaleString("en-IN");
    } catch (_err) {
      return String(n);
    }
  }

  /* Apply immediately before paint to minimize flash */
  applyPreferences();

  window.GP_I18N = {
    getLang: getLang,
    setLang: setLang,
    setFontScale: setFontScale,
    setTheme: setTheme,
    toggleSpacing: toggleSpacing,
    getTheme: function () { return safeGet(STORAGE_KEYS.theme, "default"); },
    getSpacing: function () { return safeGet(STORAGE_KEYS.spacing, "normal"); },
    t: t,
    esc: escapeHtml,
    num: formatNumber,
    announce: announce
  };
})();
