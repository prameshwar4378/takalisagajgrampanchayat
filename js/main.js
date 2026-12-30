/* ==========================================================================
   Gram Panchayat Takali Sagaj — Bilingual Page Renderers & Interactive Tools
   Supports all 11 pages cleanly without frameworks or build tools.
   ========================================================================== */

(function () {
  "use strict";

  var heroTimer = null;
  var heroIndex = 0;
  var heroPaused = false;
  var heroHovered = false;
  var HERO_DURATION = 5500;

  function renderBar(label, valueText, pct, colorClass) {
    var esc = window.GP_I18N.esc;
    var safePct = Math.max(2, Math.min(100, Number(pct) || 0));
    return (
      '<div class="bar-row">' +
        '<div class="bar-label">' + esc(label) + '</div>' +
        '<div class="bar-track" role="progressbar" aria-label="' + esc(label) + '" aria-valuenow="' + safePct + '" aria-valuemin="0" aria-valuemax="100">' +
          '<div class="bar-fill ' + (colorClass || "") + '" style="width:' + safePct + '%"></div>' +
        '</div>' +
        '<div class="bar-value">' + esc(valueText) + '</div>' +
      '</div>'
    );
  }

  function renderNoticeList(container, notices) {
    var t = window.GP_I18N.t;
    var esc = window.GP_I18N.esc;
    if (!notices.length) {
      container.innerHTML = '<p class="muted mb-0">' + (window.GP_I18N.getLang() === "mr" ? "या प्रवर्गात सध्या कोणतीही सूचना नाही." : "No notices match your current filter.") + '</p>';
      return;
    }
    container.innerHTML = '<ul class="notice-list">' + notices.map(function (n, idx) {
      return (
        '<li class="notice-row">' +
          '<div class="notice-date-box" aria-hidden="true"><strong>' + esc(n.dateDay) + '</strong><span>' + esc(t(n.dateMonth)) + '</span></div>' +
          '<div class="notice-body">' +
            '<div class="notice-meta">' +
              '<span class="badge badge-info">' + esc(t(n.badge)) + '</span>' +
              '<span>' + esc(t(n.format)) + '</span>' +
              '<span>' + esc(t(n.dateFull)) + '</span>' +
            '</div>' +
            '<button type="button" class="notice-title-btn" data-notice-idx="' + idx + '">' + esc(t(n.title)) + '</button>' +
          '</div>' +
        '</li>'
      );
    }).join("") + '</ul>';

    container.querySelectorAll("[data-notice-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = parseInt(btn.getAttribute("data-notice-idx"), 10);
        window.GP_LAYOUT.openNoticeModal(notices[i]);
      });
    });
  }

  var UI_SVG = {
    ext: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    chevDown: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    chevLeft: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>',
    chevRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>',
    pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="9" y1="5" x2="9" y2="19"/><line x1="15" y1="5" x2="15" y2="19"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    portal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    grid: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    users: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/></svg>',
    bell: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    camera: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>',
    file: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/></svg>',
    phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.88.35 1.74.68 2.55a2 2 0 0 1-.45 2.11L9 10.6a16 16 0 0 0 4.4 4.4l1.22-1.22a2 2 0 0 1 2.11-.45c.81.33 1.67.56 2.55.68a2 2 0 0 1 1.72 2Z"/></svg>',
    chart: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    sprout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V12"/><path d="M12 12C12 7 16 3 21 3c0 5-4 9-9 9Z"/><path d="M12 14C12 9 8 5 3 5c0 5 4 9 9 9Z"/></svg>',
    shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>'
  };

  function sectionHeading(idAttr, iconSvg, text) {
    return '<div class="section-title-row"><span class="section-icon-badge" aria-hidden="true">' + iconSvg + '</span><h2' + (idAttr ? ' id="' + idAttr + '"' : '') + '>' + text + '</h2></div>';
  }

  /* Bespoke, offline-safe SVG emblem badges for all 10 official portals */
  var PORTAL_LOGOS = {
    aaple: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-aaple" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ea580c"/><stop offset="100%" stop-color="#9a3412"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-aaple)"/><path d="M24 10 12 15v9c0 8 5.2 13.8 12 16 6.8-2.2 12-8 12-16v-9L24 10Z" fill="rgba(255,255,255,0.18)" stroke="#fff" stroke-width="1.8"/><polyline points="18.5 24 22.2 27.8 30 19.5" fill="none" stroke="#fde047" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    egram: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-egram" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#15803d"/><stop offset="100%" stop-color="#0e4a2b"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-egram)"/><circle cx="24" cy="24" r="14" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.5" stroke-dasharray="3 2"/><path d="M13 24 24 14l11 10" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 24v10h14V24" fill="rgba(255,255,255,0.18)" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><rect x="21.5" y="27" width="5" height="7" rx="0.8" fill="#fde047"/></svg>',
    manchitra: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-map" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0d9488"/><stop offset="100%" stop-color="#115e59"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-map)"/><path d="M11 32 19 28l10 4 8-4V15l-8 4-10-4-8 4v13Z" fill="rgba(255,255,255,0.18)" stroke="rgba(255,255,255,0.8)" stroke-width="1.6" stroke-linejoin="round"/><path d="M24 11c-4 0-7 3-7 6.8 0 4.8 7 11.2 7 11.2s7-6.4 7-11.2C31 14 28 11 24 11Z" fill="#fde047" stroke="#0f766e" stroke-width="1.2"/><circle cx="24" cy="17.8" r="2.4" fill="#0f766e"/></svg>',
    bhulekh: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-bhu" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4338ca"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-bhu)"/><rect x="11" y="13" width="26" height="22" rx="3" fill="rgba(255,255,255,0.16)" stroke="#fff" stroke-width="1.7"/><line x1="20" y1="13" x2="20" y2="35" stroke="rgba(255,255,255,0.5)" stroke-width="1.3"/><line x1="11" y1="24" x2="37" y2="24" stroke="rgba(255,255,255,0.5)" stroke-width="1.3"/><text x="24" y="29" text-anchor="middle" font-family="Poppins, sans-serif" font-size="11" font-weight="800" fill="#fde047">7/12</text></svg>',
    satbara: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-sat" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-sat)"/><path d="M14 10h14l7 7v21H14V10Z" fill="rgba(255,255,255,0.18)" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><polyline points="28 10 28 17 35 17" fill="none" stroke="#fff" stroke-width="1.6"/><circle cx="29" cy="30" r="6" fill="#22c55e" stroke="#fff" stroke-width="1.4"/><polyline points="26.2 30 28.2 32 32 28" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><line x1="18" y1="21" x2="27" y2="21" stroke="#fde047" stroke-width="2" stroke-linecap="round"/><line x1="18" y1="26" x2="22" y2="26" stroke="rgba(255,255,255,0.8)" stroke-width="1.8" stroke-linecap="round"/></svg>',
    rti: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-rti" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#b91c1c"/><stop offset="100%" stop-color="#7c2d12"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-rti)"/><line x1="24" y1="11" x2="24" y2="35" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/><line x1="13" y1="17" x2="35" y2="17" stroke="#fde047" stroke-width="2.2" stroke-linecap="round"/><path d="M14 17 10 27h8l-4-10Z" fill="rgba(255,255,255,0.22)" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M34 17 30 27h8l-4-10Z" fill="rgba(255,255,255,0.22)" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><line x1="18" y1="36" x2="30" y2="36" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/></svg>',
    grievance: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-grv" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#d97706"/><stop offset="100%" stop-color="#92400e"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-grv)"/><path d="M12 13h24a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H22l-7 6v-6h-3a2 2 0 0 1-2-2V15a2 2 0 0 1 2-2Z" fill="rgba(255,255,255,0.2)" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><polyline points="19 22 22.8 25.8 30 18.5" fill="none" stroke="#fef08a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    rdd: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-rdd" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10375c"/><stop offset="100%" stop-color="#082038"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-rdd)"/><polygon points="24,11 10,19 38,19" fill="#f59e0b"/><rect x="13" y="21" width="4" height="11" rx="0.8" fill="#fff"/><rect x="22" y="21" width="4" height="11" rx="0.8" fill="#fff"/><rect x="31" y="21" width="4" height="11" rx="0.8" fill="#fff"/><rect x="10" y="33" width="28" height="3.2" rx="1" fill="#34d399"/></svg>',
    district: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-dist" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0284c7"/><stop offset="100%" stop-color="#075985"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-dist)"/><path d="M12 36V20l12-8 12 8v16H12Z" fill="rgba(255,255,255,0.16)" stroke="#fff" stroke-width="1.7" stroke-linejoin="round"/><path d="M20 36v-9a4 4 0 0 1 8 0v9" fill="#fde047"/><circle cx="24" cy="18.5" r="2" fill="#fde047"/></svg>',
    taluka: '<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true"><defs><linearGradient id="pl-tal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#16a34a"/><stop offset="100%" stop-color="#14532d"/></linearGradient></defs><rect width="48" height="48" rx="12" fill="url(#pl-tal)"/><circle cx="24" cy="19" r="8" fill="rgba(255,255,255,0.22)" stroke="#fde047" stroke-width="1.8"/><path d="M24 27v10" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><path d="M16 36h16" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/><circle cx="24" cy="19" r="3" fill="#fff"/></svg>'
  };

  function renderPortalsGrid(target) {
    var D = window.GP_DATA;
    var t = window.GP_I18N.t;
    var esc = window.GP_I18N.esc;
    target.innerHTML = D.officialPortals.map(function (p) {
      var logo = PORTAL_LOGOS[p.logoKey] || UI_SVG.portal;
      var color = p.color || "#10375c";
      return (
        '<a class="portal-card" style="--portal-color:' + esc(color) + ';" href="' + esc(p.url) + '" target="_blank" rel="noopener noreferrer" data-external="true">' +
          '<div class="portal-card-top">' +
            '<div class="portal-logo-wrap">' + logo + '</div>' +
            '<span class="portal-pill-ext" aria-hidden="true">' + UI_SVG.ext + '</span>' +
          '</div>' +
          '<div class="portal-card-body">' +
            '<span class="portal-tag">' + esc(t(p.tag)) + '</span>' +
            '<h3>' + esc(t(p.name)) + '</h3>' +
            '<p>' + esc(t(p.desc)) + '</p>' +
          '</div>' +
          '<div class="portal-card-foot">' +
            '<span class="portal-verified-dot" aria-hidden="true"></span>' +
            '<span class="portal-domain">' + esc(p.domain) + '</span>' +
          '</div>' +
        '</a>'
      );
    }).join("");
  }

  function renderGalleryGrid(target) {
    var D = window.GP_DATA;
    var t = window.GP_I18N.t;
    var esc = window.GP_I18N.esc;
    target.innerHTML = D.gallery.map(function (g, idx) {
      return (
        '<button type="button" class="gallery-item" data-gallery-idx="' + idx + '" aria-label="' + esc(t(g.caption)) + '">' +
          '<img src="' + esc(g.src) + '" alt="' + esc(t(g.alt)) + '" loading="lazy" decoding="async" width="640" height="420">' +
          '<div class="gallery-caption">' + esc(t(g.caption)) + '</div>' +
        '</button>'
      );
    }).join("");
    target.querySelectorAll("[data-gallery-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        window.GP_LAYOUT.openLightbox(parseInt(btn.getAttribute("data-gallery-idx"), 10));
      });
    });
  }

  var SERVICE_ICONS = {
    cert: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="14" y2="17"/></svg>',
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>',
    charter: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><polyline points="8 11 10 13 14 9"/><line x1="8" y1="17" x2="16" y2="17"/></svg>',
    scheme: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V12"/><path d="M12 12C12 7 16 3 21 3c0 5-4 9-9 9Z"/><path d="M12 14C12 9 8 5 3 5c0 5 4 9 9 9Z"/></svg>',
    budget: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    rti: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14h6L5 7Z"/><path d="M19 7l-3 7h6l-3-7Z"/><line x1="8" y1="21" x2="16" y2="21"/></svg>'
  };

  function getServiceIcon(iconKey) {
    return SERVICE_ICONS[iconKey] || SERVICE_ICONS.cert;
  }

  var KPI_ICONS = {
    users: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    home: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    map: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
    book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    balance: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>',
    work: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V12"/><path d="M12 12C12 7 16 3 21 3c0 5-4 9-9 9Z"/><path d="M12 14C12 9 8 5 3 5c0 5 4 9 9 9Z"/></svg>'
  };

  /* ============================ PAGE: HOME ============================ */
  function renderHome(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";
    var c = D.census;

    var slides = (D.home.slides && D.home.slides.length) ? D.home.slides : [{ src: D.gallery[0].src, pos: "center 54%", alt: D.gallery[0].alt, tag: D.home.eyebrow }];
    var slidesHtml = slides.map(function (sl, i) {
      return '<div class="hero-slide' + (i === (heroIndex % slides.length) ? ' is-active' : '') + '" data-slide-idx="' + i + '">' +
        '<img src="' + esc(sl.src) + '" alt="' + esc(t(sl.alt)) + '" class="hero-bg" style="object-position:' + esc(sl.pos || "center center") + ';" decoding="async"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + '>' +
      '</div>';
    }).join("");
    var dotsHtml = slides.map(function (sl, i) {
      var active = i === (heroIndex % slides.length);
      return '<button type="button" class="hero-dot-btn" role="tab" aria-selected="' + active + '" aria-label="' + (mr ? "स्लाईड " : "Slide ") + (i + 1) + ': ' + esc(t(sl.tag)) + '" data-hero-dot="' + i + '"><span class="hero-dot-fill"></span></button>';
    }).join("");

    root.innerHTML =
      '<section class="hero' + (heroPaused ? ' is-paused' : '') + '" id="hero-slider" style="--hero-duration:' + HERO_DURATION + 'ms;" aria-labelledby="hero-heading" aria-roledescription="carousel">' +
        '<div class="hero-slides" aria-live="off">' + slidesHtml + '</div>' +
        '<div class="hero-scrim" aria-hidden="true"></div>' +
        '<div class="container hero-grid">' +
          '<div class="hero-content">' +
            '<span class="hero-eyebrow"><span class="hero-dot" aria-hidden="true"></span>' + esc(t(D.home.eyebrow)) + '</span>' +
            '<h1 id="hero-heading">' + esc(t(D.home.title)) + '</h1>' +
            '<p class="hero-desc">' + esc(t(D.home.subtitle)) + '</p>' +
            '<div class="hero-actions">' +
              '<a href="services.html" class="btn btn-accent">' + esc(t(D.home.ctaPrimary)) + ' →</a>' +
              '<a href="rti.html" class="btn btn-outline-light">' + esc(t(D.home.ctaSecondary)) + '</a>' +
            '</div>' +
            '<div class="hero-slider-bar no-print">' +
              '<div class="hero-slider-controls" role="group" aria-label="' + (mr ? "पार्श्वभूमी स्लाइडर नियंत्रणे" : "Hero slider controls") + '">' +
                '<button type="button" class="hero-ctrl-btn" id="hero-prev" aria-label="' + (mr ? "मागील चित्र" : "Previous slide") + '">' + UI_SVG.chevLeft + '</button>' +
                '<div class="hero-dots" role="tablist" aria-label="' + (mr ? "स्लाइड निवडा" : "Choose slide") + '">' + dotsHtml + '</div>' +
                '<button type="button" class="hero-ctrl-btn" id="hero-next" aria-label="' + (mr ? "पुढील चित्र" : "Next slide") + '">' + UI_SVG.chevRight + '</button>' +
                '<button type="button" class="hero-ctrl-btn" id="hero-pause" aria-pressed="' + heroPaused + '" aria-label="' + (heroPaused ? (mr ? "स्लाइडर सुरू करा" : "Play slideshow") : (mr ? "स्लाइडर थांबवा" : "Pause slideshow")) + '">' + (heroPaused ? UI_SVG.play : UI_SVG.pause) + '</button>' +
              '</div>' +
              '<span class="hero-slide-caption" id="hero-slide-caption">' + esc(t(slides[heroIndex % slides.length].tag)) + '</span>' +
            '</div>' +
          '</div>' +

          '<aside class="hero-hub no-print" aria-label="' + (mr ? "तात्काळ नागरिक सेवा" : "Citizen Quick Hub") + '">' +
            '<div class="hero-hub-head">' +
              '<h2 class="hero-hub-title">' + (mr ? "तात्काळ नागरिक सेवा" : "Citizen Quick Hub") + '</h2>' +
              '<span class="hero-hub-badge">' + (mr ? "RTS 2015" : "RTS 2015") + '</span>' +
            '</div>' +
            '<div class="hero-hub-grid">' +
              '<a href="services.html#rts-table" class="hub-tile"><span class="hub-tile-icon">' + getServiceIcon("cert") + '</span><span>' + (mr ? "जन्म / मृत्यू दाखले" : "Certificates") + '</span></a>' +
              '<a href="services.html#rts-table" class="hub-tile"><span class="hub-tile-icon">' + getServiceIcon("home") + '</span><span>' + (mr ? "नमुना ८ व कर" : "Namuna 8 & Tax") + '</span></a>' +
              '<a href="contact.html" class="hub-tile"><span class="hub-tile-icon">' + getServiceIcon("charter") + '</span><span>' + (mr ? "तक्रार / सूचना मसुदा" : "Grievance Draft") + '</span></a>' +
              '<a href="rti.html#rti-form" class="hub-tile"><span class="hub-tile-icon">' + getServiceIcon("rti") + '</span><span>' + (mr ? "RTI अर्ज मसुदा" : "RTI Form A Draft") + '</span></a>' +
            '</div>' +
            '<button type="button" class="hub-search-btn" id="hero-search-trigger">' +
              '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>' +
              '<span>' + (mr ? "योजना, दाखला किंवा RTI शोधा..." : "Search schemes, services or RTI...") + '</span>' +
            '</button>' +
          '</aside>' +
        '</div>' +
      '</section>' +

      '<div class="container kpi-float-wrap" aria-label="' + (mr ? "जनगणना २०११ मुख्य आकडेवारी" : "Census 2011 Key Indicators") + '">' +
        '<div class="kpi-bento">' +
          '<div class="kpi-cell"><span class="kpi-icon-dot">' + KPI_ICONS.users + '</span><div class="kpi-value">' + I.num(c.totalPopulation) + '</div><div class="kpi-label">' + (mr ? "लोकसंख्या" : "Population") + '</div><div class="kpi-sub">' + (mr ? "पु. 477 • म. 468" : "M 477 • F 468") + '</div></div>' +
          '<div class="kpi-cell"><span class="kpi-icon-dot">' + KPI_ICONS.home + '</span><div class="kpi-value">' + I.num(c.households) + '</div><div class="kpi-label">' + (mr ? "कुटुंबे" : "Households") + '</div><div class="kpi-sub">' + (mr ? "जनगणना 2011" : "Census 2011") + '</div></div>' +
          '<div class="kpi-cell"><span class="kpi-icon-dot">' + KPI_ICONS.map + '</span><div class="kpi-value">' + I.num(c.areaHectares) + ' ' + (mr ? "हे." : "ha") + '</div><div class="kpi-label">' + (mr ? "क्षेत्रफळ" : "Total Area") + '</div><div class="kpi-sub">~' + c.areaSqKm + ' sq. km</div></div>' +
          '<div class="kpi-cell"><span class="kpi-icon-dot">' + KPI_ICONS.book + '</span><div class="kpi-value">' + c.literacyRate + '%</div><div class="kpi-label">' + (mr ? "साक्षरता दर" : "Literacy Rate") + '</div><div class="kpi-sub">' + (mr ? "पु. 85.4% • म. 58.6%" : "M 85.4% • F 58.6%") + '</div></div>' +
          '<div class="kpi-cell"><span class="kpi-icon-dot">' + KPI_ICONS.balance + '</span><div class="kpi-value">' + I.num(c.sexRatio) + '</div><div class="kpi-label">' + (mr ? "लिंग गुणोत्तर" : "Sex Ratio") + '</div><div class="kpi-sub">' + (mr ? "प्रति 1,000 पुरुष" : "per 1,000 males") + '</div></div>' +
          '<div class="kpi-cell"><span class="kpi-icon-dot">' + KPI_ICONS.work + '</span><div class="kpi-value">' + I.num(c.totalWorkers) + '</div><div class="kpi-label">' + (mr ? "कार्यरत नागरिक" : "Total Workers") + '</div><div class="kpi-sub">' + (mr ? "शेतकरी 455 • मजूर 92" : "Cultiv. 455 • Lab. 92") + '</div></div>' +
        '</div>' +
      '</div>' +

      '<section class="ticker-section" aria-label="' + esc(t(D.ui.latestUpdates)) + '">' +
        '<div class="container">' +
          '<div class="ticker-inner">' +
            '<span class="ticker-label">' + esc(t(D.ui.latestUpdates)) + '</span>' +
            '<div class="ticker-viewport" id="ticker-viewport"></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section" aria-labelledby="quick-services-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div><span class="section-kicker">' + (mr ? "नागरिक सेवा केंद्र" : "Citizen-First Portal") + '</span>' +
            sectionHeading("quick-services-heading", UI_SVG.grid, mr ? "आपल्याला कोणती सेवा हवी आहे?" : "How Can We Help You Today?") +
            '<p class="section-subtitle">' + (mr ? "दाखले, योजना, अर्थसंकल्प व माहितीचा अधिकार एका क्लिकवर — सोपी व स्पष्ट मांडणी" : "Simple, uncluttered access to certificates, schemes, budgets, and statutory disclosures") + '</p></div>' +
            '<a href="services.html" class="btn btn-outline btn-sm" style="border-radius:999px;">' + (mr ? "सर्व सेवा पहा →" : "All Services →") + '</a>' +
          '</div>' +
          '<div class="grid grid-3">' +
            D.home.quickServices.map(function (s) {
              return (
                '<a href="' + esc(s.href) + '" class="service-tile">' +
                  '<span class="service-icon" aria-hidden="true">' + getServiceIcon(s.iconKey) + '</span>' +
                  '<h3>' + esc(t(s.title)) + '</h3>' +
                  '<p>' + esc(t(s.desc)) + '</p>' +
                  '<span class="service-cta">' + (mr ? "माहिती पहा →" : "Open Service →") + '</span>' +
                '</a>'
              );
            }).join("") +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section-alt" aria-labelledby="messages-notices-heading">' +
        '<div class="container split-layout">' +
          '<div>' +
            '<div class="section-header">' +
              '<div><span class="section-kicker">' + (mr ? "ग्रामनेतृत्व व प्रशासन" : "Leadership Desk") + '</span>' +
              sectionHeading("messages-notices-heading", UI_SVG.users, mr ? "पदाधिकारी संदेश" : "Messages from Office Bearers") + '</div>' +
              '<a href="governance.html" class="btn btn-outline btn-sm" style="border-radius:999px;">' + (mr ? "सर्व समित्या →" : "Governance →") + '</a>' +
            '</div>' +
            '<article class="card card-accent-top" style="border-radius:var(--radius-lg);">' +
              '<div class="leader-tabs" role="tablist" aria-label="' + (mr ? "संदेश निवडा" : "Select message") + '">' +
                D.home.messages.map(function (m, i) {
                  return '<button type="button" role="tab" class="leader-tab" data-leader-idx="' + i + '" aria-selected="' + (i === 0) + '" aria-controls="leader-panel">' + esc(i === 0 ? (mr ? "सरपंच" : "Sarpanch") : (mr ? "ग्रामसेवक" : "Gram Sevak")) + '</button>';
                }).join("") +
              '</div>' +
              '<div id="leader-panel" role="tabpanel"></div>' +
            '</article>' +
          '</div>' +
          '<div>' +
            '<div class="section-header">' +
              '<div><span class="section-kicker">' + (mr ? "ग्रामसभा व निविदा" : "Official Updates") + '</span>' +
              sectionHeading("", UI_SVG.bell, mr ? "ताज्या सूचना फलक" : "Notice Board") + '</div>' +
              '<a href="notices.html" class="btn btn-outline btn-sm" style="border-radius:999px;">' + (mr ? "सर्व सूचना →" : "All Notices →") + '</a>' +
            '</div>' +
            '<div class="card card-saffron-top" style="border-radius:var(--radius-lg);padding:0.9rem 1rem;" id="home-notice-mount"></div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section" aria-labelledby="highlights-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div><span class="section-kicker">' + (mr ? "विकास व लोकसहभाग" : "Village in Focus") + '</span>' +
            sectionHeading("highlights-heading", UI_SVG.camera, mr ? "टाकळी सागज — विकास व पारदर्शकता" : "Governance & Rural Progress") +
            '<p class="section-subtitle">' + (mr ? "गावाचा सर्वांगीण विकास, ग्रामसभा निर्णय आणि मूलभूत सुविधा" : "Transparent administration, citizen participation, and rural progress") + '</p></div>' +
            '<a href="notices.html#gallery" class="btn btn-outline btn-sm" style="border-radius:999px;">' + (mr ? "छायाचित्र संग्रह →" : "Photo Gallery →") + '</a>' +
          '</div>' +
          '<div class="grid grid-3">' +
            '<a href="governance.html" class="story-card"><img src="assets/images/gp-office.jpg" alt="' + esc(t(D.gallery[1].alt)) + '" loading="lazy" decoding="async" width="600" height="400"><div class="story-card-scrim" aria-hidden="true"></div><div class="story-card-body"><span class="story-pill">' + (mr ? "प्रशासन" : "Administration") + '</span><h3>' + (mr ? "पारदर्शक ग्राम सचिवालय" : "Transparent Sachivalaya") + '</h3><p>' + (mr ? "eGramSwaraj, PFMS आणि वेळेत नागरिक सेवा." : "Accountable governance aligned with eGramSwaraj & Citizen Charter.") + '</p><span class="story-link">' + (mr ? "प्रशासन व समित्या पहा →" : "Explore Governance →") + '</span></div></a>' +
            '<a href="rti.html" class="story-card"><img src="assets/images/gram-sabha.jpg" alt="' + esc(t(D.gallery[2].alt)) + '" loading="lazy" decoding="async" width="600" height="400"><div class="story-card-scrim" aria-hidden="true"></div><div class="story-card-body"><span class="story-pill">' + (mr ? "लोकसहभाग" : "Gram Sabha") + '</span><h3>' + (mr ? "सक्रिय ग्रामसभा निर्णय" : "Participatory Gram Sabha") + '</h3><p>' + (mr ? "विकास आराखडा (GPDP) आणि सामाजिक लेखापरीक्षण." : "Village priorities and social audits shaped by every resident.") + '</p><span class="story-link">' + (mr ? "RTI १७ मॅन्युअल पहा →" : "View RTI 17 Manuals →") + '</span></div></a>' +
            '<a href="finance.html" class="story-card"><img src="assets/images/rural-development.jpg" alt="' + esc(t(D.gallery[3].alt)) + '" loading="lazy" decoding="async" width="600" height="400"><div class="story-card-scrim" aria-hidden="true"></div><div class="story-card-body"><span class="story-pill">' + (mr ? "विकासकामे" : "Infrastructure") + '</span><h3>' + (mr ? "स्वच्छ व शाश्वत गाव" : "Clean & Sustainable Village") + '</h3><p>' + (mr ? "रस्ते, सौर पथदिवे, गटारे व शुद्ध पाणीपुरवठा." : "Concrete lanes, solar lighting, drains & safe drinking water.") + '</p><span class="story-link">' + (mr ? "अर्थसंकल्प व कामे पहा →" : "View Budget & Works →") + '</span></div></a>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="ambient-section" aria-labelledby="steps-heading">' +
        '<div class="container">' +
          '<div class="ambient-head" data-aos="fade-up">' +
            '<span class="ambient-eyebrow">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>' +
              '<span>' + (mr ? "सोपी प्रक्रिया" : "How It Works") + '</span>' +
            '</span>' +
            '<h2 class="ambient-title" id="steps-heading">' +
              (mr ? 'ग्रामपंचायत नागरिक सेवा' : 'Get Citizen Services') +
              '<span class="ambient-title-accent">' + (mr ? 'केवळ ४ सोप्या टप्प्यांत' : 'In 4 Simple Steps') + '</span>' +
            '</h2>' +
            '<p class="ambient-sub">' + (mr ? "दाखले, नमुना ८, कर माहिती आणि RTI सेवांसाठी सुटसुटीत, पारदर्शक आणि वेळबद्ध प्रक्रिया." : "Clean, transparent, and time-bound workflow for certificates, Namuna 8, schemes, and RTI requests.") + '</p>' +
          '</div>' +
          '<div class="steps-tray" data-aos="zoom-in-up">' +
            '<div class="steps-grid">' +
              '<article class="step-card step-orange" data-aos="fade-up" data-aos-delay="40">' +
                '<span class="step-orb" aria-hidden="true"></span><span class="step-num" aria-hidden="true">01</span>' +
                '<span class="step-badge" aria-hidden="true">' + getServiceIcon("charter") + '</span>' +
                '<h3>' + (mr ? "सेवा निवडा" : "Choose Service") + '</h3>' +
                '<p>' + (mr ? "दाखले, नमुना ८, योजना किंवा RTI सेवा पोर्टलवरून निवडा." : "Select certificates, Namuna 8, schemes, or RTI Form A.") + '</p>' +
              '</article>' +
              '<article class="step-card step-blue" data-aos="fade-up" data-aos-delay="120">' +
                '<span class="step-orb" aria-hidden="true"></span><span class="step-num" aria-hidden="true">02</span>' +
                '<span class="step-badge" aria-hidden="true">' + getServiceIcon("cert") + '</span>' +
                '<h3>' + (mr ? "कागदपत्रे तयार ठेवा" : "Ready Documents") + '</h3>' +
                '<p>' + (mr ? "ओळखपत्र, पत्ता व आवश्यक नोंदी तपासून सोबत घ्या." : "Keep ID proof and supporting records ready for submission.") + '</p>' +
              '</article>' +
              '<article class="step-card step-blue" data-aos="fade-up" data-aos-delay="200">' +
                '<span class="step-orb" aria-hidden="true"></span><span class="step-num" aria-hidden="true">03</span>' +
                '<span class="step-badge" aria-hidden="true">' + getServiceIcon("home") + '</span>' +
                '<h3>' + (mr ? "अर्ज दाखल करा" : "Submit Request") + '</h3>' +
                '<p>' + (mr ? "ग्रामपंचायत कार्यालय किंवा अधिकृत आपले सरकार पोर्टलवर अर्ज करा." : "Submit at the GP office or online via Aaple Sarkar.") + '</p>' +
              '</article>' +
              '<article class="step-card step-green" data-aos="fade-up" data-aos-delay="280">' +
                '<span class="step-orb" aria-hidden="true"></span><span class="step-num" aria-hidden="true">04</span>' +
                '<span class="step-badge" aria-hidden="true">' + UI_SVG.shield + '</span>' +
                '<h3>' + (mr ? "वेळेवर दाखला घ्या" : "Receive On Time") + '</h3>' +
                '<p>' + (mr ? "महाराष्ट्र RTS 2015 मुदतीत अधिकृत प्रत प्राप्त करा." : "Get your verified copy within Maharashtra RTS 2015 timelines.") + '</p>' +
              '</article>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="ambient-section" style="padding-top:1.5rem;" aria-labelledby="compare-heading">' +
        '<div class="container">' +
          '<div class="ambient-head" data-aos="fade-up">' +
            '<span class="ambient-eyebrow">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>' +
              '<span>' + (mr ? "नागरिक मार्गदर्शन" : "Citizen Guide") + '</span>' +
            '</span>' +
            '<h2 class="ambient-title" id="compare-heading">' +
              (mr ? 'ग्रामपंचायतीची संपूर्ण माहिती' : 'Essential Village Information') +
              '<span class="ambient-title-accent">' + (mr ? 'आता एकाच स्वच्छ ठिकाणी' : 'Organized In One Clear Place') + '</span>' +
            '</h2>' +
            '<p class="ambient-sub">' + (mr ? "कार्यालयीन भेट देण्यापूर्वी गावाची माहिती, योजना, वेळापत्रक व महत्त्वाचे शासकीय दुवे सहज जाणून घ्या." : "Review village profile, service timelines, schemes, and statutory disclosures before your office visit.") + '</p>' +
          '</div>' +
          '<div class="compare-stage">' +
            '<article class="compare-card compare-card-before" data-aos="fade-right">' +
              '<div class="compare-head">' +
                '<span class="compare-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></span>' +
                '<div><span class="compare-kicker">' + (mr ? "जाणून घ्या" : "Village Reference") + '</span><h3>' + (mr ? "कार्यालयात येण्यापूर्वी माहिती" : "Key Info Before You Visit") + '</h3></div>' +
              '</div>' +
              '<ul class="compare-list">' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg><span>' + (mr ? "गावाचा परिचय, जनगणना व प्रभाग माहिती" : "Village profile, Census 2011 & wards") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg><span>' + (mr ? "पदाधिकारी, कर्मचारी व कार्यालयीन वेळ" : "Office bearers, staff & working hours") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg><span>' + (mr ? "दाखल्यांची मुदत, शुल्क व अपील माहिती" : "Service timelines, fees & appeals") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg><span>' + (mr ? "योजनांची पात्रता व आवश्यक कागदपत्रे" : "Scheme eligibility & required records") + '</span></li>' +
              '</ul>' +
            '</article>' +
            '<div class="compare-arrow-col" data-aos="zoom-in" data-aos-delay="120">' +
              '<span class="compare-arrow-orb" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg></span>' +
              '<span class="compare-arrow-label">' + (mr ? "सोपी<br>सुविधा" : "Quick<br>Access") + '</span>' +
            '</div>' +
            '<article class="compare-card compare-card-after" data-aos="fade-left">' +
              '<div class="compare-head">' +
                '<span class="compare-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg></span>' +
                '<div><span class="compare-kicker">' + (mr ? "माहिती व पारदर्शकता" : "Public Disclosure") + '</span><h3>' + (mr ? "ग्रामपंचायत माहिती केंद्र" : "At Your Fingertips") + '</h3></div>' +
              '</div>' +
              '<ul class="compare-list">' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>' + (mr ? "अधिकृत शासकीय पोर्टलचे थेट दुवे" : "Direct links to verified govt. portals") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>' + (mr ? "१७ RTI मॅन्युअल्स व छापण्यायोग्य फॉर्म" : "17 RTI manuals & printable Form A") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>' + (mr ? "विकासकामे व १५ वा वित्त आयोग सारांश" : "Budget summary & works register") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>' + (mr ? "स्थान नकाशा व आपत्कालीन हेल्पलाईन" : "Office map & emergency helplines") + '</span></li>' +
                '<li class="compare-item"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>' + (mr ? "मराठी व इंग्रजी भाषेत सोपी उपलब्धता" : "Clear Marathi & English access") + '</span></li>' +
              '</ul>' +
            '</article>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section-alt" aria-labelledby="portals-heading">' +
        '<div class="container">' +
          '<div class="section-header">' +
            '<div><span class="section-kicker">' + (mr ? "अधिकृत दुवे" : "Quick Links") + '</span>' +
            sectionHeading("portals-heading", UI_SVG.portal, mr ? "महत्त्वाची शासकीय संकेतस्थळे" : "Official Government Portals") +
            '<p class="section-subtitle">' + (mr ? "सर्व बाह्य दुवे नवीन टॅबमध्ये अधिकृत शासकीय संकेतस्थळांवर उघडतात" : "External links open verified government portals in a new tab") + '</p></div>' +
          '</div>' +
          '<div class="grid grid-5" id="home-portals-mount"></div>' +
        '</div>' +
      '</section>';

    /* Hero search button */
    var heroSearch = document.getElementById("hero-search-trigger");
    if (heroSearch) {
      heroSearch.addEventListener("click", function () {
        window.GP_LAYOUT.openSearchModal();
      });
    }

    /* Interactive Leadership Tabs */
    var leaderPanel = document.getElementById("leader-panel");
    function showLeader(idx) {
      var m = D.home.messages[idx] || D.home.messages[0];
      leaderPanel.innerHTML =
        '<div style="display:flex;align-items:center;gap:0.9rem;">' +
          '<div class="officer-avatar" aria-hidden="true">' + esc(m.initials) + '</div>' +
          '<div><h3 class="mb-0">' + esc(t(m.role)) + '</h3><div class="officer-role">' + esc(t(m.name)) + '</div></div>' +
        '</div>' +
        '<blockquote class="leader-quote">' + esc(t(m.text)) + '</blockquote>' +
        '<a href="governance.html" style="font-weight:600;font-size:0.88rem;text-decoration:none;">' + (mr ? "सर्व पदाधिकारी व प्रभाग रचना पहा →" : "View full elected body & ward directory →") + '</a>';
    }
    showLeader(0);
    root.querySelectorAll(".leader-tab").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var idx = parseInt(tab.getAttribute("data-leader-idx"), 10);
        root.querySelectorAll(".leader-tab").forEach(function (tb) {
          tb.setAttribute("aria-selected", String(tb === tab));
        });
        showLeader(idx);
      });
    });

    renderNoticeList(document.getElementById("home-notice-mount"), D.notices.slice(0, 4));
    renderPortalsGrid(document.getElementById("home-portals-mount"));
    startHeroSlider(slides);
    startTicker();
  }

  function startHeroSlider(slides) {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
    var heroEl = document.getElementById("hero-slider");
    if (!heroEl || !slides || slides.length < 2) return;

    var slideEls = heroEl.querySelectorAll(".hero-slide");
    var dotEls = heroEl.querySelectorAll(".hero-dot-btn");
    var capEl = document.getElementById("hero-slide-caption");
    var btnPrev = document.getElementById("hero-prev");
    var btnNext = document.getElementById("hero-next");
    var btnPause = document.getElementById("hero-pause");
    var I = window.GP_I18N;
    var mr = I.getLang() === "mr";

    function resetProgressAnim(btn) {
      var fill = btn.querySelector(".hero-dot-fill");
      if (!fill) return;
      fill.style.animation = "none";
      void fill.offsetWidth;
      fill.style.animation = "";
    }

    function prefetchSlide(idx) {
      var target = slides[(idx + slides.length) % slides.length];
      if (!target || !target.src) return;
      var imgEl = slideEls[(idx + slides.length) % slides.length];
      var bg = imgEl ? imgEl.querySelector(".hero-bg") : null;
      if (bg && bg.getAttribute("loading") === "lazy") {
        bg.setAttribute("loading", "eager");
      }
      var pre = new Image();
      pre.decoding = "async";
      pre.src = target.src;
    }

    function goTo(idx) {
      heroIndex = (idx + slides.length) % slides.length;
      prefetchSlide(heroIndex + 1);
      slideEls.forEach(function (el, i) {
        var active = i === heroIndex;
        el.classList.toggle("is-active", active);
        if (active) {
          var img = el.querySelector(".hero-bg");
          if (img) {
            img.style.animation = "none";
            void img.offsetWidth;
            img.style.animation = "";
          }
        }
      });
      dotEls.forEach(function (d, i) {
        var active = i === heroIndex;
        d.setAttribute("aria-selected", String(active));
        if (active) resetProgressAnim(d);
      });
      if (capEl) capEl.textContent = I.t(slides[heroIndex].tag);
    }

    function restartTimer() {
      if (heroTimer) {
        window.clearInterval(heroTimer);
        heroTimer = null;
      }
      if (prefersReducedMotion()) return;
      heroTimer = window.setInterval(function () {
        if (!document.getElementById("hero-slider")) {
          window.clearInterval(heroTimer);
          heroTimer = null;
          return;
        }
        if (!heroPaused && !heroHovered) {
          goTo(heroIndex + 1);
        }
      }, HERO_DURATION);
    }

    function syncPausedState() {
      heroEl.classList.toggle("is-paused", heroPaused || heroHovered);
    }

    if (btnPrev) btnPrev.addEventListener("click", function () { goTo(heroIndex - 1); restartTimer(); });
    if (btnNext) btnNext.addEventListener("click", function () { goTo(heroIndex + 1); restartTimer(); });
    dotEls.forEach(function (d) {
      d.addEventListener("click", function () {
        goTo(parseInt(d.getAttribute("data-hero-dot"), 10));
        restartTimer();
      });
    });
    if (btnPause) {
      btnPause.addEventListener("click", function () {
        heroPaused = !heroPaused;
        btnPause.setAttribute("aria-pressed", String(heroPaused));
        btnPause.setAttribute("aria-label", heroPaused ? (mr ? "स्लाइडर सुरू करा" : "Play slideshow") : (mr ? "स्लाइडर थांबवा" : "Pause slideshow"));
        btnPause.innerHTML = heroPaused ? UI_SVG.play : UI_SVG.pause;
        syncPausedState();
      });
    }

    /* Warm-preload the next hero slide after first paint for smooth crossfade */
    window.setTimeout(function () { prefetchSlide(1); }, 900);

    /* Pause gently while hovering hero controls or reading closely */
    var ctrlBar = heroEl.querySelector(".hero-slider-controls");
    if (ctrlBar) {
      ctrlBar.addEventListener("mouseenter", function () { heroHovered = true; syncPausedState(); });
      ctrlBar.addEventListener("mouseleave", function () { heroHovered = false; syncPausedState(); });
      ctrlBar.addEventListener("focusin", function () { heroHovered = true; syncPausedState(); });
      ctrlBar.addEventListener("focusout", function () { heroHovered = false; syncPausedState(); });
    }

    /* Touch swipe support on phones & tablets */
    var touchStartX = null;
    heroEl.addEventListener("touchstart", function (ev) {
      if (ev.touches && ev.touches.length === 1) touchStartX = ev.touches[0].clientX;
    }, { passive: true });
    heroEl.addEventListener("touchend", function (ev) {
      if (touchStartX === null || !ev.changedTouches || !ev.changedTouches.length) return;
      var dx = ev.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 55) {
        goTo(dx < 0 ? heroIndex + 1 : heroIndex - 1);
        restartTimer();
      }
    }, { passive: true });

    syncPausedState();
    restartTimer();
  }

  function startTicker() {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var vp = document.getElementById("ticker-viewport");
    if (!vp || !D.notices.length) return;

    function buildGroup(isClone) {
      var items = D.notices.map(function (n, idx) {
        return '<button type="button" class="marquee-item" data-mq-idx="' + idx + '"' + (isClone ? ' tabindex="-1"' : '') + '>' +
          I.esc(I.t(n.title)) +
        '</button>' +
        '<span class="marquee-sep" aria-hidden="true"></span>';
      }).join("");
      return '<div class="marquee-group"' + (isClone ? ' aria-hidden="true"' : '') + '>' + items + '</div>';
    }

    vp.innerHTML = '<div class="marquee-track">' + buildGroup(false) + buildGroup(true) + '</div>';

    vp.querySelectorAll("[data-mq-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-mq-idx"), 10);
        window.GP_LAYOUT.openNoticeModal(D.notices[idx]);
      });
    });
  }

  var INFRA_ICONS = {
    water: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.7S5 10 5 14.5a7 7 0 0 0 14 0C19 10 12 2.7 12 2.7Z"/></svg>',
    school: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/></svg>',
    health: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6v12M6 12h12"/><rect x="3" y="3" width="18" height="18" rx="4"/></svg>',
    road: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19 8 5h8l4 14"/><line x1="12" y1="7" x2="12" y2="9"/><line x1="12" y1="12" x2="12" y2="14"/><line x1="12" y1="17" x2="12" y2="19"/></svg>',
    power: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',
    post: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><polyline points="3 7 12 13 21 7"/></svg>'
  };

  /* ============================ PAGE: ABOUT ============================ */
  function renderAbout(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";
    var c = D.census;

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "गावाची माहिती व जनगणना प्रोफाईल" : "Village Profile & Census Overview") + '</h1>' +
        '<p>' + (mr ? "टाकळी सागज गावाचा भौगोलिक, प्रशासकीय व जनगणना २०११ नुसार सविस्तर तपशील." : "Geographic, administrative, and verified Census 2011 demographic profile of Takali Sagaj.") + '</p>' +
      '</div></div>' +
      '<section class="section"><div class="container split-layout">' +
        '<div class="card card-accent-top">' +
          '<h2>' + (mr ? "प्रशासकीय ओळखपत्र" : "Administrative Identity") + '</h2>' +
          '<div class="table-wrap"><table class="data-table"><caption>' + (mr ? "ग्रामपंचायत टाकळी सागज अधिकृत संदर्भ माहिती" : "Official Reference Codes & Location") + '</caption>' +
            '<tbody>' +
              '<tr><th scope="row">' + (mr ? "ग्रामपंचायत नाव" : "Gram Panchayat") + '</th><td>' + esc(t(D.meta.gpName)) + ' (LGD: ' + esc(D.meta.lgdName) + ')</td></tr>' +
              '<tr><th scope="row">' + (mr ? "ग्रामपंचायत LGD कोड" : "GP LGD Code") + '</th><td class="tabular-nums">' + esc(D.meta.gpLgdCode) + '</td></tr>' +
              '<tr><th scope="row">' + (mr ? "गाव जनगणना / LGD कोड" : "Village Census / LGD Code") + '</th><td class="tabular-nums">' + esc(D.meta.villageLgdCode) + '</td></tr>' +
              '<tr><th scope="row">' + (mr ? "तालुका (कोड)" : "Taluka (Code)") + '</th><td>' + esc(t(D.meta.taluka)) + ' (' + esc(D.meta.talukaCode) + ')</td></tr>' +
              '<tr><th scope="row">' + (mr ? "जिल्हा (कोड)" : "District (Code)") + '</th><td>' + esc(t(D.meta.district)) + ' ' + esc(t(D.meta.districtLegacy)) + ' (' + esc(D.meta.districtCode) + ')</td></tr>' +
              '<tr><th scope="row">' + (mr ? "राज्य (कोड)" : "State (Code)") + '</th><td>' + esc(t(D.meta.state)) + ' (' + esc(D.meta.stateCode) + ')</td></tr>' +
              '<tr><th scope="row">' + (mr ? "पिन कोड / समन्वय डाकघर" : "PIN Code / Postal Hub") + '</th><td>' + esc(D.meta.pinCode) + ' • ' + esc(t(D.meta.regionalPostOffice)) + '</td></tr>' +
              '<tr><th scope="row">' + (mr ? "विधानसभा मतदारसंघ" : "Assembly Constituency") + '</th><td>' + esc(t(D.meta.assemblyConstituency)) + '</td></tr>' +
              '<tr><th scope="row">' + (mr ? "लोकसभा मतदारसंघ" : "Lok Sabha Constituency") + '</th><td>' + esc(t(D.meta.lokSabhaConstituency)) + '</td></tr>' +
              '<tr><th scope="row">' + (mr ? "तालुका मुख्यालय अंतर" : "Distance to Vaijapur HQ") + '</th><td>~' + esc(D.meta.distanceVaijapurKm) + ' km</td></tr>' +
              '<tr><th scope="row">' + (mr ? "जिल्हा मुख्यालय अंतर" : "Distance to District HQ") + '</th><td>~' + esc(D.meta.distanceDistrictKm) + ' km</td></tr>' +
              '<tr><th scope="row">' + (mr ? "जवळचे रेल्वे स्थानक" : "Nearest Railway Station") + '</th><td>' + esc(t(D.meta.nearestRailway)) + '</td></tr>' +
              '<tr><th scope="row">' + (mr ? "भौगोलिक निर्देशांक (अंदाजे)" : "Approx. Coordinates") + '</th><td class="tabular-nums">' + esc(D.meta.coordinates.lat) + '° N, ' + esc(D.meta.coordinates.lng) + '° E</td></tr>' +
              '<tr><th scope="row">' + (mr ? "भौगोलिक क्षेत्रफळ" : "Geographical Area") + '</th><td class="tabular-nums">' + I.num(c.areaHectares) + ' ' + (mr ? "हेक्टर" : "hectares") + ' (~' + c.areaSqKm + ' sq. km)</td></tr>' +
            '</tbody>' +
          '</table></div>' +
        '</div>' +
        '<div>' +
          '<div class="card card-green-top mb-2">' +
            '<h2>' + (mr ? "त्रिस्तरीय पंचायत राज रचना" : "Three-Tier Panchayati Raj Hierarchy") + '</h2>' +
            '<ol class="hierarchy-list">' +
              D.hierarchy.map(function (h, i) {
                return '<li class="hierarchy-step ' + (h.isGp ? "level-gp" : "") + '">' +
                  '<span class="hierarchy-num">' + (i + 1) + '</span>' +
                  '<div><strong>' + esc(t(h.level)) + '</strong><br><span>' + esc(t(h.body)) + '</span><br><small class="muted">' + esc(h.code) + '</small></div>' +
                '</li>';
              }).join("") +
            '</ol>' +
          '</div>' +
          '<div class="card"><img src="assets/images/gp-office.jpg" alt="' + esc(t(D.gallery[1].alt)) + '" loading="lazy" decoding="async" width="640" height="420" style="border-radius:6px;margin-bottom:0.6rem;width:100%;height:auto;"><p class="muted text-small mb-0">' + esc(t(D.gallery[1].caption)) + '</p></div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="section-header">' + sectionHeading("", UI_SVG.chart, mr ? "जनगणना 2011 — लोकसंख्या व रोजगार विश्लेषण" : "Census 2011 — Demographic & Workforce Analysis") + '</div>' +
        '<div class="split-equal">' +
          '<div class="card">' +
            '<h3>' + (mr ? "लोकसंख्या व साक्षरता दर (%)" : "Population & Literacy Indicators (%)") + '</h3>' +
            '<div class="bar-chart">' +
              renderBar(mr ? "पुरुष लोकसंख्या" : "Male Share", "477 (50.5%)", 50.5, "") +
              renderBar(mr ? "महिला लोकसंख्या" : "Female Share", "468 (49.5%)", 49.5, "bar-fill-green") +
              renderBar(mr ? "एकूण साक्षरता दर" : "Overall Literacy", c.literacyRate + "%", c.literacyRate, "bar-fill-saffron") +
              renderBar(mr ? "पुरुष साक्षरता" : "Male Literacy", c.maleLiteracy + "%", c.maleLiteracy, "") +
              renderBar(mr ? "महिला साक्षरता" : "Female Literacy", c.femaleLiteracy + "%", c.femaleLiteracy, "bar-fill-green") +
            '</div>' +
          '</div>' +
          '<div class="card">' +
            '<h3>' + (mr ? "कार्यरत लोकसंख्या विभागणी (एकूण: ५५८)" : "Workforce Breakdown (Total: 558)") + '</h3>' +
            '<p class="text-small muted">' + (mr ? "मुख्य कामगार प्रमाण: ९९.६४% — टाकळी सागज हे प्रामुख्याने कृषीप्रधान गाव आहे." : "Main workers share: 99.64% — predominantly agrarian rural economy.") + '</p>' +
            '<div class="bar-chart">' +
              renderBar(mr ? "शेतकरी (Cultivators)" : "Cultivators (Main)", "455 (81.5%)", 81.5, "bar-fill-green") +
              renderBar(mr ? "शेतमजूर (Agri Labour)" : "Agricultural Labourers", "92 (16.5%)", 16.5, "bar-fill-saffron") +
              renderBar(mr ? "इतर / किरकोळ कामगार" : "Other / Marginal Workers", "11 (2.0%)", 2.0, "") +
            '</div>' +
            '<div class="callout callout-success mt-2 mb-0">' +
              (mr ? "बाल लोकसंख्या (०–६ वर्षे): ११७ (१२.३८%) • बाल लिंग गुणोत्तर: १,२५० • अनुसूचित जाती (SC): ५२ • अनुसूचित जमाती (ST): ५५" : "Child population (0–6 yrs): 117 (12.38%) • Child Sex Ratio: 1,250 • Scheduled Castes (SC): 52 • Scheduled Tribes (ST): 55") +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section"><div class="container split-equal">' +
        '<div>' +
          '<h2>' + (mr ? "नजीकची गावे (सागज परिसर)" : "Nearby Villages (Sagaj Cluster)") + '</h2>' +
          '<div class="table-wrap"><table class="data-table"><caption>' + (mr ? "टाकळी सागज पासून अंदाजे अंतर व दिशा" : "Approximate distance & direction from Takali Sagaj") + '</caption>' +
            '<thead><tr><th scope="col">' + (mr ? "गावाचे नाव" : "Village Name") + '</th><th scope="col">' + (mr ? "अंतर (कि.मी.)" : "Distance (km)") + '</th><th scope="col">' + (mr ? "दिशा" : "Direction") + '</th></tr></thead>' +
            '<tbody>' + D.nearbyVillages.map(function (v) {
              return '<tr><td>' + esc(t(v.name)) + '</td><td class="tabular-nums">' + esc(v.distanceKm) + '</td><td>' + esc(t(v.dir)) + '</td></tr>';
            }).join("") + '</tbody>' +
          '</table></div>' +
        '</div>' +
        '<div>' +
          '<h2>' + (mr ? "मूलभूत पायाभूत सुविधा" : "Local Infrastructure") + '</h2>' +
          '<div class="grid grid-2">' +
            D.infrastructure.map(function (inf) {
              return '<div class="card"><div style="display:flex;align-items:center;gap:0.65rem;margin-bottom:0.45rem;"><span class="kpi-icon-dot" style="margin:0;width:36px;height:36px;flex-shrink:0;">' + (INFRA_ICONS[inf.iconKey] || "") + '</span><h3 class="mb-0" style="font-size:1rem;">' + esc(t(inf.label)) + '</h3></div><p class="text-small muted mb-0">' + esc(t(inf.desc)) + '</p></div>';
            }).join("") +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="section-header"><div><span class="section-kicker">' + (mr ? "अर्थव्यवस्था व दळणवळण" : "Economy & Connectivity") + '</span>' + sectionHeading("", UI_SVG.sprout, mr ? "कृषी, प्रमुख पिके व प्रादेशिक जोडणी" : "Agriculture, Crops & Regional Connectivity") + '</div></div>' +
        '<div class="grid grid-4 mb-2">' +
          D.connectivity.map(function (cn) {
            return '<div class="card card-accent-top"><div class="kpi-value" style="font-size:1.55rem;">' + esc(cn.metric) + '</div><div class="kpi-label">' + esc(t(cn.label)) + '</div><div class="kpi-sub">' + esc(t(cn.sub)) + '</div></div>';
          }).join("") +
        '</div>' +
        '<div class="grid grid-2">' +
          D.agriculture.map(function (ag, idx) {
            return '<article class="card ' + (idx === 0 ? "card-green-top" : "card-saffron-top") + '"><h3>' + esc(t(ag.season)) + '</h3><p class="mb-1">' + esc(t(ag.crops)) + '</p><p class="text-small muted mb-0">' + esc(t(ag.note)) + '</p></article>';
          }).join("") +
        '</div>' +
      '</div></section>';
  }

  /* ============================ PAGE: GOVERNANCE ============================ */
  function renderGovernance(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "प्रशासन, पदाधिकारी व समित्या" : "Governance, Elected Body & Committees") + '</h1>' +
        '<p>' + (mr ? "लोकनियुक्त प्रतिनिधी, ग्रामपंचायत कर्मचारी, प्रभाग रचना आणि वैधानिक समित्यांची माहिती." : "Elected representatives, GP staff, ward structure, and statutory village committees.") + '</p>' +
      '</div></div>' +
      '<section class="section"><div class="container">' +
        '<div class="section-header">' + sectionHeading("", UI_SVG.users, mr ? "पदाधिकारी व कर्मचारी निर्देशिका" : "Office Bearers & Staff Directory") + '</div>' +
        '<div class="grid official-id-grid">' +
          D.officials.map(function (o, i) {
            var themeCls = i % 3 === 0 ? "id-theme-navy" : i % 3 === 1 ? "id-theme-green" : "id-theme-saffron";
            var photoSrc = o.photo ? o.photo : "assets/images/official-placeholder.svg";
            var phoneClean = (o.phone || "").replace(/[^0-9+]/g, "");
            var phoneHtml = phoneClean.length >= 6
              ? '<a href="tel:' + esc(phoneClean) + '">' + esc(o.phone) + '</a>'
              : '<span>' + esc(o.phone) + '</span>';
            var pinIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>';
            var contactIcon = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
            return (
              '<article class="official-id-card ' + themeCls + '">' +
                '<div class="official-id-backdrop" aria-hidden="true"></div>' +
                '<div class="official-id-dots" aria-hidden="true"></div>' +
                '<svg class="official-id-swoosh" viewBox="0 0 180 68" preserveAspectRatio="none" aria-hidden="true">' +
                  '<path d="M0 68 Q96 54 180 0 L180 12 Q108 58 28 68 Z" fill="var(--id-gold)"/>' +
                  '<path d="M32 68 Q112 56 180 12 L180 68 Z" fill="var(--id-primary)"/>' +
                '</svg>' +
                '<div class="official-id-left">' +
                  '<svg class="official-id-arc" viewBox="0 0 42 220" preserveAspectRatio="none" aria-hidden="true">' +
                    '<path d="M0 0 C34 48 40 132 6 220 L0 220 Z" fill="var(--id-deep)"/>' +
                    '<path d="M0 0 C34 48 40 132 6 220" fill="none" stroke="var(--id-gold)" stroke-width="5.5"/>' +
                  '</svg>' +
                  '<div class="official-photo-frame">' +
                    '<img src="' + esc(photoSrc) + '" alt="' + esc(t(o.role)) + ' — ' + esc(t(o.name)) + '" class="official-photo-img" width="102" height="132" loading="lazy" decoding="async">' +
                    '<span class="official-seal-badge" aria-hidden="true">' + esc(o.initials) + '</span>' +
                  '</div>' +
                '</div>' +
                '<div class="official-id-body">' +
                  '<div class="official-id-head">' +
                    '<span class="official-id-role">' + esc(t(o.role)) + '</span>' +
                    '<span class="official-id-term">' + esc(t(o.term)) + '</span>' +
                  '</div>' +
                  '<h3 class="official-id-name">' + esc(t(o.name)) + '</h3>' +
                  '<div class="official-id-divider" aria-hidden="true"><span></span></div>' +
                  '<p class="official-id-duty">' + esc(t(o.duty)) + '</p>' +
                  '<div class="official-id-meta">' +
                    '<span class="official-meta-item">' + pinIcon + '<strong>' + (mr ? "कार्यक्षेत्र:" : "Jurisdiction:") + '</strong> <span>' + esc(t(o.ward)) + '</span></span>' +
                    '<span class="official-meta-sep" aria-hidden="true"></span>' +
                    '<span class="official-meta-item">' + contactIcon + '<strong>' + (mr ? "संपर्क:" : "Contact:") + '</strong> ' + phoneHtml + '</span>' +
                  '</div>' +
                '</div>' +
              '</article>'
            );
          }).join("") +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="section-header"><h2>' + (mr ? "प्रभागनिहाय सदस्य तक्ता" : "Ward-wise Representation") + '</h2></div>' +
        '<div class="table-wrap"><table class="data-table"><caption>' + (mr ? "प्रभागनिहाय सदस्य व क्षेत्र तपशील" : "Ward numbers, seats, reservations, and member details") + '</caption>' +
          '<thead><tr><th scope="col">' + (mr ? "प्रभाग" : "Ward") + '</th><th scope="col">' + (mr ? "एकूण जागा" : "Seats") + '</th><th scope="col">' + (mr ? "सदस्य नाव व आरक्षण" : "Member Name & Reservation") + '</th><th scope="col">' + (mr ? "क्षेत्र / वस्ती" : "Area / Hamlet") + '</th></tr></thead>' +
          '<tbody>' + D.wards.map(function (w) {
            return '<tr><th scope="row">' + esc(t(w.ward)) + '</th><td>' + esc(t(w.seats)) + '</td><td>' + esc(t(w.member)) + '</td><td>' + esc(t(w.area)) + '</td></tr>';
          }).join("") + '</tbody>' +
        '</table></div>' +
      '</div></section>' +

      '<section class="section"><div class="container">' +
        '<div class="section-header"><h2>' + (mr ? "वैधानिक व स्थायी समित्या" : "Statutory & Standing Committees") + '</h2></div>' +
        '<div class="grid grid-2">' +
          D.committees.map(function (cm) {
            return (
              '<article class="card card-green-top">' +
                '<h3>' + esc(t(cm.name)) + '</h3>' +
                '<p class="text-small mb-1"><strong>' + (mr ? "अध्यक्ष / समन्वयक:" : "Chairperson / Lead:") + '</strong> ' + esc(t(cm.head)) + '</p>' +
                '<p class="mb-1">' + esc(t(cm.mandate)) + '</p>' +
                '<p class="text-small muted mb-0"><strong>' + (mr ? "बैठक वारंवारता:" : "Meeting Frequency:") + '</strong> ' + esc(t(cm.meetingFreq)) + '</p>' +
              '</article>'
            );
          }).join("") +
        '</div>' +
      '</div></section>';
  }

  /* ============================ PAGE: SERVICES ============================ */
  function renderServices(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "नागरिक सेवा व नागरिकांची सनद (RTS अधिनियम २०१५)" : "Citizen Services & Charter (Maharashtra RTS Act 2015)") + '</h1>' +
        '<p>' + (mr ? "अधिसूचित सेवा, विहित कालमर्यादा, नामनिर्देशित अधिकारी आणि अपील प्राधिकारी यांचे वेळापत्रक." : "Notified Gram Panchayat services, statutory timeframes, designated officers, and appellate authorities.") + '</p>' +
      '</div></div>' +

      '<section class="section" id="rts-table"><div class="container">' +
        '<div class="callout callout-info">' +
          (mr ? "<strong>नागरिकांचा हक्क:</strong> महाराष्ट्र लोकसेवा हक्क अधिनियम, २०१५ अंतर्गत विहित मुदतीत सेवा न मिळाल्यास नागरिक प्रथम अपील (गट विकास अधिकारी, पंचायत समिती वैजापूर) व द्वितीय अपील (मुख्य कार्यकारी अधिकारी, जिल्हा परिषद छत्रपती संभाजीनगर) दाखल करू शकतात." : "<strong>Citizen's Right:</strong> Under the Maharashtra Right to Public Services Act, 2015, citizens may file a First Appeal (BDO, PS Vaijapur) and Second Appeal (CEO, ZP Chhatrapati Sambhajinagar) if a notified service is delayed beyond the statutory period.") +
        '</div>' +
        '<div class="table-wrap"><table class="data-table"><caption>' + (mr ? "नागरिकांची सनद व RTS सेवा वेळापत्रक" : "Citizen Charter & RTS Service Schedule") + '</caption>' +
          '<thead><tr>' +
            '<th scope="col">' + (mr ? "सेवेचे नाव" : "Notified Service") + '</th>' +
            '<th scope="col">' + (mr ? "कालमर्यादा" : "Timeframe") + '</th>' +
            '<th scope="col">' + (mr ? "शुल्क" : "Fee") + '</th>' +
            '<th scope="col">' + (mr ? "नामनिर्देशित अधिकारी (DO)" : "Designated Officer (DO)") + '</th>' +
            '<th scope="col">' + (mr ? "अपील प्राधिकारी (FAA / SAA)" : "Appellate Authorities") + '</th>' +
            '<th scope="col">' + (mr ? "पोर्टल" : "Online Link") + '</th>' +
          '</tr></thead>' +
          '<tbody>' + D.rtsServices.map(function (s) {
            return '<tr>' +
              '<th scope="row">' + esc(t(s.service)) + '</th>' +
              '<td>' + esc(t(s.timeline)) + '</td>' +
              '<td>' + esc(t(s.fee)) + '</td>' +
              '<td>' + esc(t(s.doOfficer)) + '</td>' +
              '<td class="text-small"><strong>1st:</strong> ' + esc(t(s.faa)) + '<br><strong>2nd:</strong> ' + esc(t(s.saa)) + '</td>' +
              '<td style="white-space:nowrap;"><a href="' + esc(s.portal) + '" target="_blank" rel="noopener noreferrer" data-external="true">' + (mr ? "उघडा" : "Open") + ' <span class="ext-icon" aria-hidden="true">↗</span></a></td>' +
            '</tr>';
          }).join("") + '</tbody>' +
        '</table></div>' +
      '</div></section>';
  }

  /* ============================ PAGE: SCHEMES ============================ */
  function renderSchemes(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    var categories = [
      { id: "all", label: { mr: "सर्व योजना", en: "All" } },
      { id: "housing", label: { mr: "आवास", en: "Housing" } },
      { id: "employment", label: { mr: "रोजगार", en: "Employment" } },
      { id: "water", label: { mr: "पाणी व स्वच्छता", en: "Water & Sanitation" } },
      { id: "infra", label: { mr: "पायाभूत / पर्यावरण", en: "Infra & Green" } },
      { id: "agriculture", label: { mr: "कृषी", en: "Agriculture" } },
      { id: "health", label: { mr: "आरोग्य", en: "Health" } },
      { id: "welfare", label: { mr: "महिला कल्याण", en: "Welfare" } }
    ];

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "केंद्र व महाराष्ट्र शासन ग्रामीण योजना" : "Central & State Government Rural Schemes") + '</h1>' +
        '<p>' + (mr ? "पात्रता, आवश्यक कागदपत्रे आणि अधिकृत शासकीय अर्ज संकेतस्थळे (अद्ययावत शासन निर्णयांच्या अधीन)." : "Eligibility, required documents, and official portals — always confirm active guidelines on official scheme sites.") + '</p>' +
      '</div></div>' +
      '<section class="section"><div class="container">' +
        '<div class="filter-bar">' +
          '<div class="field"><label for="scheme-search">' + (mr ? "योजना शोधा" : "Search Schemes") + '</label><input type="search" id="scheme-search" placeholder="' + (mr ? "उदा. आवास, मनरेगा, किसान..." : "e.g. Housing, MGNREGA, Water...") + '"></div>' +
          '<div class="field field-sm"><label for="scheme-level">' + (mr ? "स्तर" : "Government Level") + '</label><select id="scheme-level"><option value="all">' + (mr ? "केंद्र व राज्य दोन्ही" : "All Levels") + '</option><option value="central">' + (mr ? "केंद्र शासन" : "Central Govt.") + '</option><option value="state">' + (mr ? "महाराष्ट्र शासन" : "State Govt.") + '</option></select></div>' +
        '</div>' +
        '<div class="chip-bar" role="group" aria-label="' + (mr ? "योजना प्रवर्ग" : "Scheme Categories") + '" id="scheme-chips">' +
          categories.map(function (cat, i) {
            return '<button type="button" class="chip-btn" data-cat="' + cat.id + '" aria-pressed="' + (i === 0) + '">' + esc(t(cat.label)) + '</button>';
          }).join("") +
        '</div>' +
        '<p class="muted text-small" id="scheme-count" aria-live="polite"></p>' +
        '<div class="grid grid-2" id="schemes-grid"></div>' +
      '</div></section>';

    var activeCat = "all";
    var searchEl = document.getElementById("scheme-search");
    var levelEl = document.getElementById("scheme-level");
    var grid = document.getElementById("schemes-grid");
    var countEl = document.getElementById("scheme-count");

    function update() {
      var q = searchEl.value.trim().toLowerCase();
      var lvl = levelEl.value;
      var filtered = D.schemes.filter(function (s) {
        if (activeCat !== "all" && s.category !== activeCat) return false;
        if (lvl !== "all" && s.level !== lvl) return false;
        if (q) {
          var hay = (s.title.mr + " " + s.title.en + " " + s.summary.mr + " " + s.summary.en + " " + s.docs.en).toLowerCase();
          return hay.indexOf(q) !== -1;
        }
        return true;
      });
      countEl.textContent = filtered.length + (mr ? " योजना दर्शवल्या आहेत" : " scheme(s) shown");
      grid.innerHTML = filtered.length ? filtered.map(function (s) {
        return (
          '<article class="card card-accent-top">' +
            '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.45rem;">' +
              '<span class="badge ' + (s.level === "central" ? "badge-info" : "badge-success") + '">' + (s.level === "central" ? (mr ? "केंद्र शासन" : "Central Govt.") : (mr ? "महाराष्ट्र शासन" : "Maharashtra Govt.")) + '</span>' +
            '</div>' +
            '<h3>' + esc(t(s.title)) + '</h3>' +
            '<p>' + esc(t(s.summary)) + '</p>' +
            '<p class="text-small mb-1"><strong>' + (mr ? "पात्रता:" : "Eligibility:") + '</strong> ' + esc(t(s.eligibility)) + '</p>' +
            '<p class="text-small muted mb-1"><strong>' + (mr ? "आवश्यक कागदपत्रे:" : "Documents:") + '</strong> ' + esc(t(s.docs)) + '</p>' +
            '<a class="btn btn-outline btn-sm" href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer" data-external="true">' + (mr ? "अधिकृत पोर्टल पहा" : "Official Portal") + ' <span class="ext-icon" aria-hidden="true">↗</span></a>' +
          '</article>'
        );
      }).join("") : '<div class="card"><p class="mb-0">' + (mr ? "जुळणारी योजना आढळली नाही." : "No matching schemes found.") + '</p></div>';
      if (isInitialSchemeRender) {
        isInitialSchemeRender = false;
      } else {
        grid.querySelectorAll(":scope > *").forEach(function (el) {
          el.style.opacity = "1";
          el.style.transform = "none";
          el.classList.add("aos-animate");
        });
      }
    }

    var isInitialSchemeRender = true;
    document.getElementById("scheme-chips").querySelectorAll(".chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-cat");
        document.getElementById("scheme-chips").querySelectorAll(".chip-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        update();
      });
    });
    searchEl.addEventListener("input", update);
    levelEl.addEventListener("change", update);
    update();
  }

  /* ============================ PAGE: FINANCE ============================ */
  function renderFinance(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";
    var f = D.finance;

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "अर्थसंकल्प, निधी वापर व विकासकामे (GPDP)" : "Budget, Grants & Development Works (GPDP)") + '</h1>' +
        '<p>' + (mr ? "आर्थिक पारदर्शकता, १५ वा वित्त आयोग, मनरेगा, स्वच्छ भारत व जल जीवन मिशन कामांची नोंदवही." : "Financial transparency summary, fund sources, and filterable village works register.") + '</p>' +
      '</div></div>' +
      '<section class="section"><div class="container">' +
        '<div class="split-layout">' +
          '<div class="card card-accent-top">' +
            '<h2>' + (mr ? "निधी स्त्रोत विभागणी (%)" : "Fund Sources Breakdown (%)") + '</h2>' +
            '<div class="bar-chart mt-1">' +
              f.fundSources.map(function (src) {
                return renderBar(t(src.label), src.pct + "%", src.pct, src.colorClass);
              }).join("") +
            '</div>' +
          '</div>' +
          '<div class="card card-green-top">' +
            '<h2>' + (mr ? "अधिकृत आर्थिक पडताळणी पोर्टल्स" : "Official Audit & Transparency Portals") + '</h2>' +
            '<p class="text-small muted">' + (mr ? "ग्रामपंचायत टाकळी सागज (LGD कोड: १७१०६३) चे प्रत्यक्ष लेखे, उपयोगिता प्रमाणपत्रे व नकाशे खालील शासकीय पोर्टलवर पहा:" : "Verify real-time accounting, PFMS disbursements, audits & geo-tagged works for GP Taklisagaj (LGD: 171063):") + '</p>' +
            '<div style="display:grid;gap:0.65rem;">' +
              '<a class="portal-pill" href="https://egramswaraj.gov.in" target="_blank" rel="noopener noreferrer" data-external="true"><span class="portal-pill-main"><span class="portal-pill-icon" aria-hidden="true">' + UI_SVG.chart + '</span><span>eGramSwaraj<small>' + (mr ? "विकास आराखडा व लेखे" : "Plans, Accounting & PFMS") + '</small></span></span><span class="portal-pill-ext" aria-hidden="true">' + UI_SVG.ext + '</span></a>' +
              '<a class="portal-pill" href="https://grammanchitra.gov.in" target="_blank" rel="noopener noreferrer" data-external="true"><span class="portal-pill-main"><span class="portal-pill-icon" aria-hidden="true">' + UI_SVG.portal + '</span><span>Gram Manchitra<small>' + (mr ? "कामांचे जिओ-टॅग नकाशे" : "Geo-Tagged Asset Maps") + '</small></span></span><span class="portal-pill-ext" aria-hidden="true">' + UI_SVG.ext + '</span></a>' +
              '<a class="portal-pill" href="https://auditonline.gov.in" target="_blank" rel="noopener noreferrer" data-external="true"><span class="portal-pill-main"><span class="portal-pill-icon" aria-hidden="true">' + UI_SVG.file + '</span><span>AuditOnline<small>' + (mr ? "पंचायत लेखापरीक्षण अहवाल" : "GP Audit Reports") + '</small></span></span><span class="portal-pill-ext" aria-hidden="true">' + UI_SVG.ext + '</span></a>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt"><div class="container">' +
        '<div class="section-header"><h2>' + (mr ? "विकासकामे नोंदवही" : "Development Works Register") + '</h2></div>' +
        '<div class="filter-bar">' +
          '<div class="field"><label for="work-search">' + (mr ? "काम / योजना शोधा" : "Search Work / Scheme") + '</label><input type="search" id="work-search" placeholder="' + (mr ? "उदा. रस्ता, पाणी, पथदिवे..." : "e.g. road, water, solar...") + '"></div>' +
          '<div class="field field-sm"><label for="work-year">' + (mr ? "आर्थिक वर्ष" : "Financial Year") + '</label><select id="work-year"><option value="all">' + (mr ? "सर्व वर्षे" : "All Years") + '</option><option value="2025-26">2025-26</option><option value="2026-27">2026-27</option></select></div>' +
          '<div class="field field-sm"><label for="work-status">' + (mr ? "स्थिती" : "Status") + '</label><select id="work-status"><option value="all">' + (mr ? "सर्व स्थिती" : "All Statuses") + '</option><option value="completed">' + (mr ? "पूर्ण" : "Completed") + '</option><option value="ongoing">' + (mr ? "प्रगतीपथावर" : "Ongoing") + '</option><option value="planned">' + (mr ? "नियोजित" : "Planned") + '</option></select></div>' +
        '</div>' +
        '<p class="muted text-small" id="works-count" aria-live="polite"></p>' +
        '<div class="table-wrap"><table class="data-table"><caption>' + (mr ? "ग्रामपंचायत विकासकामांचा तपशील" : "Summary of Gram Panchayat development works") + '</caption>' +
          '<thead><tr><th scope="col">ID</th><th scope="col">' + (mr ? "वर्ष" : "FY") + '</th><th scope="col">' + (mr ? "योजना" : "Scheme") + '</th><th scope="col">' + (mr ? "कामाचा तपशील" : "Work Description") + '</th><th scope="col">' + (mr ? "अंदाजित रक्कम" : "Estimate") + '</th><th scope="col">' + (mr ? "स्थिती" : "Status") + '</th></tr></thead>' +
          '<tbody id="works-tbody"></tbody>' +
        '</table></div>' +
      '</div></section>';

    var searchEl = document.getElementById("work-search");
    var yearEl = document.getElementById("work-year");
    var statusEl = document.getElementById("work-status");
    var tbody = document.getElementById("works-tbody");
    var countEl = document.getElementById("works-count");

    var statusLabels = {
      completed: { cls: "badge-success", label: { mr: "पूर्ण", en: "Completed" } },
      ongoing: { cls: "badge-warning", label: { mr: "प्रगतीपथावर", en: "Ongoing" } },
      planned: { cls: "badge-info", label: { mr: "नियोजित", en: "Planned" } }
    };

    function updateWorks() {
      var q = searchEl.value.trim().toLowerCase();
      var yr = yearEl.value;
      var st = statusEl.value;
      var list = f.works.filter(function (w) {
        if (yr !== "all" && w.year !== yr) return false;
        if (st !== "all" && w.status !== st) return false;
        if (q) {
          var hay = (w.id + " " + w.scheme + " " + w.title.mr + " " + w.title.en).toLowerCase();
          return hay.indexOf(q) !== -1;
        }
        return true;
      });
      countEl.textContent = list.length + (mr ? " नोंद(ी) आढळल्या" : " work entry(ies) shown");
      tbody.innerHTML = list.length ? list.map(function (w) {
        var meta = statusLabels[w.status] || statusLabels.planned;
        return '<tr><td><code>' + esc(w.id) + '</code></td><td class="tabular-nums">' + esc(w.year) + '</td><td>' + esc(w.scheme) + '</td><td>' + esc(t(w.title)) + '</td><td>' + esc(w.estimate) + '</td><td><span class="badge ' + meta.cls + '">' + esc(t(meta.label)) + '</span></td></tr>';
      }).join("") : '<tr><td colspan="6">' + (mr ? "कोणत्याही नोंदी जुळल्या नाहीत." : "No matching work entries.") + '</td></tr>';
    }
    searchEl.addEventListener("input", updateWorks);
    yearEl.addEventListener("change", updateWorks);
    statusEl.addEventListener("change", updateWorks);
    updateWorks();
  }

  /* ============================ PAGE: NOTICES ============================ */
  function renderNotices(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    var cats = [
      { id: "all", label: { mr: "सर्व", en: "All" } },
      { id: "gram-sabha", label: { mr: "ग्रामसभा", en: "Gram Sabha" } },
      { id: "tax", label: { mr: "कर सूचना", en: "Tax Notices" } },
      { id: "tender", label: { mr: "निविदा / NIQ", en: "Tenders / NIQ" } },
      { id: "health", label: { mr: "आरोग्य व पाणी", en: "Health & Water" } },
      { id: "circular", label: { mr: "शासन परिपत्रक", en: "Circulars / GR" } }
    ];

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "सूचना फलक, निविदा व छायाचित्र संग्रह" : "Notice Board, Tenders & Photo Gallery") + '</h1>' +
        '<p>' + (mr ? "ग्रामसभा सूचना, कर भरणा आवाहन, निविदा, आरोग्य जनजागृती आणि गावातील उपक्रमांची छायाचित्रे." : "Gram Sabha announcements, tax appeals, NIQ tenders, advisories, and representative gallery visuals.") + '</p>' +
      '</div></div>' +
      '<section class="section"><div class="container">' +
        '<div class="filter-bar">' +
          '<div class="field"><label for="notice-search">' + (mr ? "सूचना शोधा" : "Search Notices") + '</label><input type="search" id="notice-search" placeholder="' + (mr ? "उदा. ग्रामसभा, घरपट्टी, निविदा..." : "e.g. Gram Sabha, tax, tender...") + '"></div>' +
        '</div>' +
        '<div class="chip-bar" role="group" id="notice-chips">' +
          cats.map(function (c, i) {
            return '<button type="button" class="chip-btn" data-ncat="' + c.id + '" aria-pressed="' + (i === 0) + '">' + esc(t(c.label)) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="card card-saffron-top" id="notices-list-mount"></div>' +
      '</div></section>' +
      '<section class="section section-alt" id="gallery"><div class="container">' +
        '<div class="section-header"><div><h2>' + (mr ? "छायाचित्र संग्रह" : "Photo Gallery") + '</h2>' +
        '<p class="section-subtitle">' + (mr ? "मोठे पाहण्यासाठी कोणत्याही छायाचित्रावर क्लिक करा." : "Click any photo to view full size.") + '</p></div></div>' +
        '<div class="gallery-grid" id="gallery-grid-mount"></div>' +
      '</div></section>';

    var activeCat = "all";
    var searchEl = document.getElementById("notice-search");
    var mount = document.getElementById("notices-list-mount");

    function updateNotices() {
      var q = searchEl.value.trim().toLowerCase();
      var list = D.notices.filter(function (n) {
        if (activeCat !== "all" && n.category !== activeCat) return false;
        if (q) {
          var hay = (n.title.mr + " " + n.title.en + " " + n.body.mr + " " + n.body.en).toLowerCase();
          return hay.indexOf(q) !== -1;
        }
        return true;
      });
      renderNoticeList(mount, list);
      if (isInitialNoticeRender) {
        isInitialNoticeRender = false;
      } else {
        mount.querySelectorAll(".notice-row").forEach(function (el) {
          el.style.opacity = "1";
          el.style.transform = "none";
          el.classList.add("aos-animate");
        });
      }
    }

    var isInitialNoticeRender = true;
    document.getElementById("notice-chips").querySelectorAll(".chip-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-ncat");
        document.getElementById("notice-chips").querySelectorAll(".chip-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        updateNotices();
      });
    });
    searchEl.addEventListener("input", updateNotices);
    updateNotices();
    renderGalleryGrid(document.getElementById("gallery-grid-mount"));
  }

  /* ============================ PAGE: RTI ============================ */
  function renderRti(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "माहितीचा अधिकार अधिनियम, २००५ — कलम ४(१)(ब)" : "Right to Information (RTI) Act, 2005 — Section 4(1)(b)") + '</h1>' +
        '<p>' + (mr ? "सर्व १७ अनिवार्य स्वयंप्रकटीकरण मॅन्युअल्स, जनमाहिती अधिकारी तपशील आणि छापण्यायोग्य RTI अर्ज मसुदा तयार करणारे साधन." : "All 17 mandatory proactive disclosure manuals, PIO/FAA contacts, fee rules, and printable Form A draft builder.") + '</p>' +
      '</div></div>' +

      '<section class="section"><div class="container">' +
        '<div class="grid grid-3 mb-2">' +
          '<div class="card card-accent-top"><h3>' + (mr ? "जनमाहिती अधिकारी (PIO)" : "Public Information Officer (PIO)") + '</h3><p class="mb-0">' + (mr ? "ग्रामसेवक, ग्रामपंचायत टाकळी सागज<br><small class=\"muted\">ता. वैजापूर, जि. छत्रपती संभाजीनगर</small>" : "Gram Sevak, GP Takali Sagaj<br><small class=\"muted\">Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar</small>") + '</p></div>' +
          '<div class="card card-green-top"><h3>' + (mr ? "प्रथम अपील अधिकारी (FAA)" : "First Appellate Authority (FAA)") + '</h3><p class="mb-0">' + (mr ? "गट विकास अधिकारी (BDO)<br>पंचायत समिती वैजापूर, जि. छत्रपती संभाजीनगर" : "Block Development Officer (BDO)<br>Panchayat Samiti Vaijapur, Chhatrapati Sambhajinagar") + '</p></div>' +
          '<div class="card card-saffron-top"><h3>' + (mr ? "शुल्क व मुदत (महाराष्ट्र RTI नियम)" : "Fees & Statutory Timeline") + '</h3><p class="text-small mb-0">' + (mr ? "अर्ज शुल्क: <strong>₹१०</strong> (BPL: मोफत) • मुदत: <strong>३० दिवस</strong> (जीवित/स्वातंत्र्य: ४८ तास) • नक्कल शुल्क: <strong>₹२/पान</strong><br><a href=\"https://rtionline.maharashtra.gov.in\" target=\"_blank\" rel=\"noopener noreferrer\" data-external=\"true\">ऑनलाईन RTI पोर्टल ↗</a>" : "Fee: <strong>₹10</strong> (BPL: Exempt) • Timeline: <strong>30 days</strong> (life/liberty: 48 hrs) • Copy fee: <strong>₹2/page</strong><br><a href=\"https://rtionline.maharashtra.gov.in\" target=\"_blank\" rel=\"noopener noreferrer\" data-external=\"true\">Maharashtra RTI Online ↗</a>") + '</p></div>' +
        '</div>' +

        '<div class="section-header">' + sectionHeading("", UI_SVG.file, mr ? "अनिवार्य 17 मॅन्युअल्स (स्वयंप्रकटीकरण)" : "Mandatory 17 Proactive Disclosure Manuals") +
          '<div style="display:flex;gap:0.5rem;">' +
            '<button type="button" class="btn btn-outline btn-sm" id="rti-expand-all">' + (mr ? "सर्व उघडा" : "Expand All") + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="rti-collapse-all">' + (mr ? "सर्व बंद करा" : "Collapse All") + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="accordion" id="rti-accordion">' +
          D.rtiManuals.map(function (m, i) {
            var expanded = i === 0;
            return (
              '<div class="acc-item" id="manual-' + m.num + '">' +
                '<button type="button" class="acc-trigger" aria-expanded="' + expanded + '" aria-controls="rti-panel-' + m.num + '">' +
                  '<span>' + (mr ? "मॅन्युअल " : "Manual ") + m.num + ': ' + esc(t(m.title)) + '</span>' +
                  '<span class="acc-chevron" aria-hidden="true">' + UI_SVG.chevDown + '</span>' +
                '</button>' +
                '<div class="acc-panel" id="rti-panel-' + m.num + '"' + (expanded ? "" : " hidden") + '>' +
                  '<p class="mb-0">' + esc(t(m.content)) + '</p>' +
                '</div>' +
              '</div>'
            );
          }).join("") +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt" id="rti-form"><div class="container split-equal rti-builder-grid">' +
        '<div class="card card-accent-top no-print" id="rti-draft-card">' +
          '<h2>' + (mr ? "RTI अर्ज मसुदा तयार करा (ऑफलाईन / छापण्यायोग्य)" : "Printable RTI Application Draft Builder") + '</h2>' +
          '<p class="text-small muted">' + (mr ? "माहिती भरताच उजवीकडे अधिकृत नमुना 'अ' (Form A) तयार होतो. ही माहिती कुठेही पाठवली जात नाही." : "Updates live as a formal RTI Form A sheet on the right. Processed 100% locally — nothing is uploaded.") + '</p>' +
          '<form id="rti-draft-form" novalidate>' +
            '<div class="field mb-1"><label for="rti-name">' + (mr ? "अर्जदाराचे पूर्ण नाव *" : "Applicant Full Name *") + '</label><input type="text" id="rti-name" placeholder="' + (mr ? "उदा. राजेश पाटील" : "e.g. Rajesh Patil") + '" required></div>' +
            '<div class="field mb-1"><label for="rti-address">' + (mr ? "पत्ता व मोबाईल क्रमांक *" : "Postal Address & Mobile *") + '</label><textarea id="rti-address" rows="2" placeholder="' + (mr ? "मु. पो. टाकळी सागज, ता. वैजापूर, मो. 98XXXXXXXX" : "At Post Takali Sagaj, Tal. Vaijapur, Mob. 98XXXXXXXX") + '" required></textarea></div>' +
            '<div class="field mb-1"><label for="rti-bpl">' + (mr ? "दारिद्र्यरेषेखालील (BPL) प्रवर्ग?" : "Are you a BPL cardholder?") + '</label><select id="rti-bpl"><option value="no">' + (mr ? "नाही (₹१० शुल्क लागू)" : "No (₹10 fee applicable)") + '</option><option value="yes">' + (mr ? "होय (शुल्कातून सवलत — प्रत जोडावी)" : "Yes (fee exempt — attach copy)") + '</option></select></div>' +
            '<div class="field mb-1"><label for="rti-mode">' + (mr ? "माहिती हवी असलेले स्वरूप" : "Preferred Format of Information") + '</label><select id="rti-mode"><option value="copy">' + (mr ? "प्रमाणित छायांकित प्रत (₹२ प्रति पान)" : "Certified photocopy (₹2/page)") + '</option><option value="inspect">' + (mr ? "कार्यालयीन दप्तर प्रत्यक्ष पाहणी" : "Inspection of office records") + '</option><option value="both">' + (mr ? "पाहणी व प्रमाणित प्रत दोन्ही" : "Both inspection & certified copy") + '</option></select></div>' +
            '<div class="field mb-1"><label for="rti-query">' + (mr ? "मागितलेल्या माहितीचा नेमका तपशील व कालावधी *" : "Exact Information Requested & Period *") + '</label><textarea id="rti-query" rows="4" required placeholder="' + (mr ? "उदा. सन २०२५-२६ मधील १५ वा वित्त आयोग कामांची मंजूर यादी..." : "e.g. Approved works list under 15th Finance Commission for FY 2025-26...") + '"></textarea></div>' +
            '<div id="rti-error" class="field-error mb-1" role="alert"></div>' +
            '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;">' +
              '<button type="submit" class="btn btn-primary btn-sm">' + (mr ? "मसुदा अद्ययावत करा" : "Update Draft") + '</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" id="btn-rti-print">' +
                '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>' +
                '<span>' + (mr ? "छापा / PDF जतन करा" : "Print / Save PDF") + '</span>' +
              '</button>' +
              '<button type="button" class="btn btn-outline btn-sm" id="btn-rti-clear">' + (mr ? "रिकामा करा" : "Clear") + '</button>' +
            '</div>' +
          '</form>' +
        '</div>' +
        '<div class="card print-box" id="rti-print-box">' +
          '<div class="rti-preview-toolbar no-print">' +
            '<h2 class="mb-0">' + (mr ? "अधिकृत अर्ज पूर्वावलोकन (A4)" : "Official A4 Form A Preview") + '</h2>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-rti-copy">' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>' +
              '<span>' + (mr ? "कॉपी करा" : "Copy Text") + '</span>' +
            '</button>' +
          '</div>' +
          '<article class="rti-sheet" id="rti-preview-box" aria-label="' + (mr ? "RTI अर्ज नमुना अ" : "RTI Form A printable sheet") + '"></article>' +
        '</div>' +
      '</div></section>';

    /* Accordion wiring */
    var acc = document.getElementById("rti-accordion");
    acc.querySelectorAll(".acc-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!expanded));
        var panel = document.getElementById(btn.getAttribute("aria-controls"));
        if (panel) panel.hidden = expanded;
      });
    });
    document.getElementById("rti-expand-all").addEventListener("click", function () {
      acc.querySelectorAll(".acc-trigger").forEach(function (btn) {
        btn.setAttribute("aria-expanded", "true");
        document.getElementById(btn.getAttribute("aria-controls")).hidden = false;
      });
    });
    document.getElementById("rti-collapse-all").addEventListener("click", function () {
      acc.querySelectorAll(".acc-trigger").forEach(function (btn) {
        btn.setAttribute("aria-expanded", "false");
        document.getElementById(btn.getAttribute("aria-controls")).hidden = true;
      });
    });

    /* Form A official A4 live builder & isolated print engine */
    var form = document.getElementById("rti-draft-form");
    var nameEl = document.getElementById("rti-name");
    var addrEl = document.getElementById("rti-address");
    var bplEl = document.getElementById("rti-bpl");
    var modeEl = document.getElementById("rti-mode");
    var queryEl = document.getElementById("rti-query");
    var preview = document.getElementById("rti-preview-box");
    var errEl = document.getElementById("rti-error");
    var refNo = "RTI-TS-" + String(new Date().getFullYear()).slice(-2) + "-" + Date.now().toString().slice(-4);

    function getFormValues() {
      var modeMap = {
        copy: mr ? "प्रमाणित छायांकित प्रत (₹२ प्रति पान)" : "Certified photocopy (₹2/page)",
        inspect: mr ? "कार्यालयीन दप्तर प्रत्यक्ष पाहणी" : "Inspection of office records",
        both: mr ? "पाहणी व प्रमाणित प्रत दोन्ही" : "Both inspection & certified copy"
      };
      return {
        name: nameEl.value.trim(),
        addr: addrEl.value.trim(),
        bpl: bplEl.value === "yes",
        mode: modeMap[modeEl.value] || modeMap.copy,
        query: queryEl.value.trim(),
        today: new Date().toLocaleDateString(mr ? "mr-IN" : "en-IN", { day: "2-digit", month: "2-digit", year: "numeric" })
      };
    }

    function buildPlainDraft(v) {
      var feeTxt = v.bpl
        ? (mr ? "दारिद्र्यरेषेखालील (BPL) प्रवर्गामुळे शुल्क माफ (प्रमाणपत्र प्रत संलग्न)." : "Exempt (BPL card copy attached).")
        : (mr ? "₹१० कोर्ट फी स्टॅम्प / रोख पावती / पोस्टल ऑर्डर संलग्न." : "₹10 Court Fee Stamp / Cash Receipt / Postal Order attached.");
      return mr
        ? "माहितीचा अधिकार अधिनियम, २००५ — नमुना 'अ' (कलम ६(१))\nसंदर्भ क्र.: " + refNo + " | दिनांक: " + v.today + "\n\nप्रति,\nजनमाहिती अधिकारी (ग्रामसेवक),\nग्रामपंचायत टाकळी सागज, ता. वैजापूर, जि. छत्रपती संभाजीनगर - ४२३७०१.\n\nविषय: माहितीचा अधिकार अधिनियम, २००५ (कलम ६(१)) अंतर्गत माहिती मिळण्याबाबत अर्ज.\n\n१. अर्जदाराचे पूर्ण नाव: " + (v.name || "—") + "\n२. पत्ता व मोबाईल: " + (v.addr || "—") + "\n३. मागितलेल्या माहितीचा तपशील:\n" + (v.query || "—") + "\n४. माहितीचे स्वरूप: " + v.mode + "\n५. अर्ज शुल्क तपशील: " + feeTxt + "\n\nआपला/आपली नम्र,\nस्वाक्षरी: ____________________\n(" + (v.name || "अर्जदाराचे नाव") + ")"
        : "RTI Act, 2005 — Form A (Section 6(1))\nRef No.: " + refNo + " | Date: " + v.today + "\n\nTo,\nThe Public Information Officer (Gram Sevak),\nGram Panchayat Takali Sagaj, Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar - 423701.\n\nSubject: Application for information under Section 6(1) of the RTI Act, 2005.\n\n1. Applicant Full Name: " + (v.name || "—") + "\n2. Address & Mobile: " + (v.addr || "—") + "\n3. Particulars of Information Requested:\n" + (v.query || "—") + "\n4. Preferred Format: " + v.mode + "\n5. Fee Status: " + feeTxt + "\n\nYours faithfully,\nSignature: ____________________\n(" + (v.name || "Applicant Name") + ")";
    }

    function renderRtiSheet() {
      var v = getFormValues();
      if (errEl.textContent && v.name && v.addr && v.query) {
        errEl.textContent = "";
      }
      var nameHtml = v.name ? esc(v.name) : '<span class="rti-blank">' + (mr ? "(अर्जदाराचे पूर्ण नाव येथे दिसेल)" : "(Applicant name will appear here)") + '</span>';
      var addrHtml = v.addr ? esc(v.addr).replace(/\n/g, "<br>") : '<span class="rti-blank">' + (mr ? "(पत्ता व मोबाईल क्रमांक)" : "(Postal address & mobile number)") + '</span>';
      var queryHtml = v.query ? esc(v.query).replace(/\n/g, "<br>") : '<span class="rti-blank">' + (mr ? "(मागितलेल्या माहितीचा नेमका तपशील व कालावधी)" : "(Exact particulars of information requested & period)") + '</span>';
      var feeText = v.bpl
        ? (mr ? "होय — BPL प्रवर्गामुळे ₹१० शुल्क माफ (प्रमाणपत्राची छायांकित प्रत संलग्न)." : "Yes — Fee exempt under BPL category (copy of BPL card attached).")
        : (mr ? "नाही — ₹१० अर्ज शुल्क (कोर्ट फी स्टॅम्प / रोख पावती / IPO) संलग्न." : "No — ₹10 application fee (Court Fee Stamp / Cash Receipt / IPO) attached.");
      var declText = mr
        ? "मी याद्वारे घोषित करतो/करते की, माहितीचा अधिकार अधिनियम, २००५ च्या कलम ६(१) नुसार मागितलेली माहिती जनहितासाठी व वैयक्तिक वापरासाठी आहे. महाराष्ट्र RTI नियमांनुसार अतिरिक्त नक्कल शुल्क (लागू असल्यास) भरण्यास मी तयार आहे."
        : "I hereby request the above information under Section 6(1) of the RTI Act, 2005, and confirm readiness to pay applicable additional copying charges as prescribed under Maharashtra RTI Rules.";

      preview.innerHTML =
        '<header class="rti-sheet-head">' +
          '<img src="assets/images/gp-seal.svg" alt="" class="rti-sheet-seal" width="46" height="46" decoding="async" aria-hidden="true">' +
          '<div>' +
            '<div class="rti-sheet-eyebrow">' + (mr ? "माहितीचा अधिकार अधिनियम, २००५ • नमुना 'अ' (कलम ६(१))" : "Right to Information Act, 2005 • Form A (Section 6(1))") + '</div>' +
            '<div class="rti-sheet-title">' + esc(t(D.meta.gpName)) + '</div>' +
            '<div class="rti-sheet-sub">' + (mr ? "ता. वैजापूर, जि. छत्रपती संभाजीनगर, महाराष्ट्र - ४२३७०१" : "Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar, Maharashtra - 423701") + '</div>' +
          '</div>' +
        '</header>' +

        '<div class="rti-sheet-meta">' +
          '<span><strong>' + (mr ? "संदर्भ क्र.:" : "Ref No.:") + '</strong> ' + esc(refNo) + '</span>' +
          '<span><strong>' + (mr ? "दिनांक:" : "Date:") + '</strong> ' + esc(v.today) + '</span>' +
        '</div>' +

        '<div class="rti-sheet-to">' +
          '<strong>' + (mr ? "प्रति," : "To,") + '</strong><br>' +
          (mr ? "जनमाहिती अधिकारी (ग्रामसेवक / ग्रामपंचायत अधिकारी),<br>ग्रामपंचायत टाकळी सागज, ता. वैजापूर, जि. छत्रपती संभाजीनगर - ४२३७०१." : "The Public Information Officer (Gram Sevak / GP Officer),<br>Gram Panchayat Takali Sagaj, Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar - 423701.") +
        '</div>' +

        '<div class="rti-sheet-subject">' +
          '<strong>' + (mr ? "विषय:" : "Subject:") + '</strong> ' +
          (mr ? "माहितीचा अधिकार अधिनियम, २००५ च्या कलम ६(१) अंतर्गत माहिती मिळण्याबाबत अर्ज." : "Application for information under Section 6(1) of the RTI Act, 2005.") +
        '</div>' +

        '<table class="rti-sheet-table">' +
          '<tbody>' +
            '<tr><th scope="row">' + (mr ? "१. अर्जदाराचे पूर्ण नाव" : "1. Applicant Name") + '</th><td>' + nameHtml + '</td></tr>' +
            '<tr><th scope="row">' + (mr ? "२. पत्ता व मोबाईल" : "2. Address & Mobile") + '</th><td>' + addrHtml + '</td></tr>' +
            '<tr><th scope="row">' + (mr ? "३. मागितलेली माहिती व कालावधी" : "3. Information Requested") + '</th><td class="rti-query-cell">' + queryHtml + '</td></tr>' +
            '<tr><th scope="row">' + (mr ? "४. माहितीचे स्वरूप" : "4. Preferred Format") + '</th><td>' + esc(v.mode) + '</td></tr>' +
            '<tr><th scope="row">' + (mr ? "५. अर्ज शुल्क व BPL स्थिती" : "5. Fee / BPL Status") + '</th><td>' + esc(feeText) + '</td></tr>' +
          '</tbody>' +
        '</table>' +

        '<p class="rti-sheet-decl">' + esc(declText) + '</p>' +

        '<div class="rti-sheet-sign">' +
          '<div>' +
            '<div><strong>' + (mr ? "ठिकाण:" : "Place:") + '</strong> ' + (mr ? "टाकळी सागज" : "Takali Sagaj") + '</div>' +
            '<div><strong>' + (mr ? "दिनांक:" : "Date:") + '</strong> ' + esc(v.today) + '</div>' +
          '</div>' +
          '<div class="rti-sign-block">' +
            '<div class="rti-sign-line"></div>' +
            '<div><strong>' + (mr ? "अर्जदाराची स्वाक्षरी" : "Signature of Applicant") + '</strong></div>' +
            '<div>(' + (v.name ? esc(v.name) : (mr ? "अर्जदाराचे नाव" : "Applicant Name")) + ')</div>' +
          '</div>' +
        '</div>' +

        '<div class="rti-ack-slip">' +
          '<div class="rti-ack-title">' + (mr ? "पोचपावती (अर्जदारास स्वाक्षरी व शिक्क्यानिशी परत द्यावयाची प्रत)" : "Acknowledgement Slip (To be stamped & returned to Applicant)") + '</div>' +
          '<div class="rti-ack-grid">' +
            '<span><strong>' + (mr ? "संदर्भ क्र.:" : "Ref:") + '</strong> ' + esc(refNo) + '</span>' +
            '<span><strong>' + (mr ? "स्वीकृती दि.:" : "Received Date:") + '</strong> ____________</span>' +
            '<span><strong>' + (mr ? "अर्जदार:" : "Applicant:") + '</strong> ' + (v.name ? esc(v.name) : "__________________") + '</span>' +
            '<span><strong>' + (mr ? "कार्यालयीन शिक्का / स्वाक्षरी:" : "PIO Seal / Sign:") + '</strong> ____________</span>' +
          '</div>' +
        '</div>';
    }

    function validateRtiForm(focusFirst) {
      var v = getFormValues();
      if (!v.name) {
        errEl.textContent = mr ? "कृपया छापण्यापूर्वी अर्जदाराचे पूर्ण नाव भरा." : "Please enter Applicant Full Name before printing.";
        if (focusFirst) nameEl.focus();
        return false;
      }
      if (!v.addr) {
        errEl.textContent = mr ? "कृपया पत्ता व मोबाईल क्रमांक भरा." : "Please enter Postal Address & Mobile number.";
        if (focusFirst) addrEl.focus();
        return false;
      }
      if (!v.query) {
        errEl.textContent = mr ? "कृपया मागितलेल्या माहितीचा नेमका तपशील भरा." : "Please enter the exact information requested.";
        if (focusFirst) queryEl.focus();
        return false;
      }
      errEl.textContent = "";
      return true;
    }

    function printRtiOnly() {
      renderRtiSheet();
      if (!validateRtiForm(true)) return;

      document.body.classList.add("printing-rti");
      var cleanupDone = false;
      var cleanup = function () {
        if (cleanupDone) return;
        cleanupDone = true;
        document.body.classList.remove("printing-rti");
        window.removeEventListener("afterprint", cleanup);
      };
      window.addEventListener("afterprint", cleanup);
      window.setTimeout(function () {
        window.print();
        window.setTimeout(cleanup, 1200);
      }, 60);
    }

    [nameEl, addrEl, bplEl, modeEl, queryEl].forEach(function (el) {
      el.addEventListener("input", renderRtiSheet);
      el.addEventListener("change", renderRtiSheet);
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      renderRtiSheet();
      if (!validateRtiForm(true)) return;
      I.announce(mr ? "RTI अर्ज मसुदा तयार झाला आहे. आता 'छापा / PDF जतन करा' दाबा." : "RTI Form A draft updated. Click Print / Save PDF.");
    });

    document.getElementById("btn-rti-print").addEventListener("click", printRtiOnly);

    document.getElementById("btn-rti-clear").addEventListener("click", function () {
      form.reset();
      errEl.textContent = "";
      renderRtiSheet();
      nameEl.focus();
    });

    document.getElementById("btn-rti-copy").addEventListener("click", function () {
      if (!validateRtiForm(true)) return;
      var text = buildPlainDraft(getFormValues());
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          I.announce(mr ? "RTI अर्ज मजकूर क्लिपबोर्डवर कॉपी झाला." : "RTI draft text copied to clipboard.");
          var btn = document.getElementById("btn-rti-copy").querySelector("span");
          if (btn) {
            var old = btn.textContent;
            btn.textContent = mr ? "कॉपी झाले ✓" : "Copied ✓";
            window.setTimeout(function () { btn.textContent = old; }, 1800);
          }
        });
      }
    });

    renderRtiSheet();
  }

  /* ============================ PAGE: CONTACT ============================ */
  function renderContact(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "संपर्क, आपत्कालीन क्रमांक व तक्रार मसुदा" : "Contact Us, Helplines & Grievance Draft") + '</h1>' +
        '<p>' + (mr ? "ग्रामपंचायत कार्यालय वेळ, वेब माहिती व्यवस्थापक (WIM), तालुका/जिल्हा समन्वय व तक्रार निवारण मार्गदर्शन." : "GP office timings, Web Information Manager (WIM), taluka/district offices, emergency helplines, and feedback.") + '</p>' +
      '</div></div>' +

      '<section class="section"><div class="container split-equal">' +
        '<div class="card card-accent-top" id="wim">' +
          '<h2>' + (mr ? "ग्रामपंचायत कार्यालय व WIM" : "GP Office & Web Information Manager") + '</h2>' +
          '<p><strong>' + (mr ? "पत्ता:" : "Address:") + '</strong><br>' + esc(t(D.meta.officeAddress)) + '</p>' +
          '<p><strong>' + (mr ? "कार्यालयीन वेळ:" : "Office Hours:") + '</strong><br>' + esc(t(D.meta.officeHours)) + '</p>' +
          '<p><strong>' + (mr ? "दूरध्वनी:" : "Phone:") + '</strong> ' + esc(t(D.meta.phonePlaceholder)) + '</p>' +
          '<p><strong>' + esc(t(D.meta.wim.role)) + ':</strong> ' + esc(t(D.meta.wim.name)) + '</p>' +
          '<p><strong>' + (mr ? "ईमेल:" : "Email:") + '</strong> ' + esc(D.meta.wim.email) + '</p>' +
          '<p class="mb-1"><strong>' + (mr ? "भौगोलिक निर्देशांक:" : "Coordinates:") + '</strong> ' + esc(D.meta.coordinates.lat) + '° N, ' + esc(D.meta.coordinates.lng) + '° E</p>' +
          '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;">' +
            '<a class="btn btn-outline btn-sm" href="https://www.openstreetmap.org/?mlat=' + encodeURIComponent(D.meta.coordinates.lat) + '&mlon=' + encodeURIComponent(D.meta.coordinates.lng) + '#map=14/' + encodeURIComponent(D.meta.coordinates.lat) + '/' + encodeURIComponent(D.meta.coordinates.lng) + '" target="_blank" rel="noopener noreferrer" data-external="true">' + (mr ? "OpenStreetMap वर स्थान पहा" : "View on OpenStreetMap") + ' ↗</a>' +
            (D.meta.mapDirectionsUrl ? '<a class="btn btn-primary btn-sm" href="' + esc(D.meta.mapDirectionsUrl) + '" target="_blank" rel="noopener noreferrer" data-external="true">' + (mr ? "Google Maps वर दिशा" : "Open in Google Maps") + ' ↗</a>' : '') +
            '<a class="btn btn-secondary btn-sm" href="https://psvaijapur.in" target="_blank" rel="noopener noreferrer" data-external="true">' + (mr ? "पंचायत समिती वैजापूर" : "PS Vaijapur") + ' ↗</a>' +
          '</div>' +
        '</div>' +

        '<div class="card card-green-top">' +
          '<h2>' + (mr ? "नागरिक तक्रार / अभिप्राय मसुदा फॉर्म" : "Citizen Grievance / Feedback Draft Form") + '</h2>' +
          '<div class="callout callout-info text-small">' +
            (mr ? "ऑनलाइन ट्रॅकिंगसाठी <a href=\"https://grievances.maharashtra.gov.in\" target=\"_blank\" rel=\"noopener noreferrer\" data-external=\"true\">आपले सरकार तक्रार पोर्टल ↗</a> वापरा, किंवा ग्रामपंचायत कार्यालयासाठी खालील फॉर्मद्वारे छापील तक्रार अर्ज तयार करा." : "For online tracked complaints, use the <a href=\"https://grievances.maharashtra.gov.in\" target=\"_blank\" rel=\"noopener noreferrer\" data-external=\"true\">Aaple Sarkar Grievance Portal ↗</a>, or generate a printable complaint draft for the GP office below.") +
          '</div>' +
          '<form id="grievance-form" novalidate>' +
            '<div id="grievance-summary" class="callout callout-danger" role="alert" hidden></div>' +
            '<div class="form-grid">' +
              '<div class="field"><label for="g-name">' + (mr ? "पूर्ण नाव *" : "Full Name *") + '</label><input type="text" id="g-name" required></div>' +
              '<div class="field"><label for="g-phone">' + (mr ? "मोबाईल क्रमांक (१० अंकी) *" : "Mobile Number (10-digit) *") + '</label><input type="tel" id="g-phone" pattern="[0-9]{10}" placeholder="98XXXXXXXX" required></div>' +
            '</div>' +
            '<div class="form-grid">' +
              '<div class="field"><label for="g-cat">' + (mr ? "तक्रार / सूचना विषय" : "Category") + '</label><select id="g-cat"><option value="Water">' + (mr ? "पिण्याचे पाणीपुरवठा" : "Drinking Water") + '</option><option value="Sanitation">' + (mr ? "स्वच्छता व गटारे" : "Sanitation & Drainage") + '</option><option value="Roads">' + (mr ? "रस्ते व पथदिवे" : "Roads & Streetlights") + '</option><option value="Certificate">' + (mr ? "दाखले / नागरिक सेवा" : "Certificates / RTS") + '</option><option value="Other">' + (mr ? "इतर सूचना / अभिप्राय" : "Other Feedback") + '</option></select></div>' +
              '<div class="field"><label for="g-ward">' + (mr ? "प्रभाग / ठिकाण" : "Ward / Location") + '</label><input type="text" id="g-ward" placeholder="' + (mr ? "उदा. प्रभाग क्र. १" : "e.g. Ward No. 1") + '"></div>' +
            '</div>' +
            '<div class="field mb-1"><label for="g-msg">' + (mr ? "तक्रारीचा / सूचनेचा सविस्तर मजकूर *" : "Details of Grievance / Suggestion *") + '</label><textarea id="g-msg" required></textarea></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">' + (mr ? "तक्रार संदर्भ मसुदा तयार करा" : "Create Reference Draft") + '</button>' +
          '</form>' +
          '<div id="grievance-output" class="mt-2" hidden></div>' +
        '</div>' +
      '</div></section>' +

      (D.meta.mapEmbedUrl
        ? '<section class="section section-alt" id="location-map" aria-labelledby="map-heading"><div class="container">' +
            '<div class="section-header">' +
              sectionHeading("map-heading", KPI_ICONS.map, mr ? "ग्रामपंचायत स्थान नकाशा (Google Maps)" : "Gram Panchayat Location Map") +
              '<p class="section-subtitle">' + esc(t(D.meta.officeAddress)) + '</p>' +
            '</div>' +
            '<div class="map-embed-card" data-aos="fade-up">' +
              '<div class="map-embed-head">' +
                '<span class="map-embed-badge">' + (mr ? "उपग्रह दृश्य (Satellite View)" : "Interactive Satellite Map") + '</span>' +
                (D.meta.mapDirectionsUrl
                  ? '<a class="btn btn-outline btn-sm" href="' + esc(D.meta.mapDirectionsUrl) + '" target="_blank" rel="noopener noreferrer" data-external="true">' + (mr ? "मोठ्या नकाशावर उघडा" : "Open Larger Map") + ' ↗</a>'
                  : '') +
              '</div>' +
              '<div class="map-embed-wrap">' +
                '<iframe class="map-embed-frame" src="' + esc(D.meta.mapEmbedUrl) + '" title="' + esc(t(D.meta.gpName)) + ' — ' + (mr ? "Google Maps स्थान नकाशा" : "Google Maps Location") + '" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>' +
              '</div>' +
            '</div>' +
          '</div></section>'
        : '') +

      '<section class="section" id="helplines"><div class="container">' +
        '<div class="section-header">' + sectionHeading("", UI_SVG.phone, mr ? "आपत्कालीन व महत्त्वाचे टोल-फ्री क्रमांक" : "Emergency & Important Helplines") + '</div>' +
        '<div class="helpline-grid">' +
          D.helplines.map(function (h) {
            return '<div class="helpline-card"><a class="helpline-num" href="tel:' + esc(h.num.replace(/[^0-9+]/g, "")) + '">' + esc(h.num) + '</a><span class="helpline-name">' + esc(t(h.label)) + '</span></div>';
          }).join("") +
        '</div>' +
      '</div></section>';

    var form = document.getElementById("grievance-form");
    var summary = document.getElementById("grievance-summary");
    var out = document.getElementById("grievance-output");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = document.getElementById("g-name").value.trim();
      var phone = document.getElementById("g-phone").value.replace(/\D/g, "");
      var catEl = document.getElementById("g-cat");
      var catText = catEl.options[catEl.selectedIndex].text;
      var ward = document.getElementById("g-ward").value.trim() || "-";
      var msg = document.getElementById("g-msg").value.trim();

      var errs = [];
      if (!name) errs.push(mr ? "पूर्ण नाव आवश्यक आहे." : "Full name is required.");
      if (phone.length !== 10) errs.push(mr ? "कृपया १० अंकी वैध मोबाईल क्रमांक टाका." : "Please enter a valid 10-digit mobile number.");
      if (msg.length < 10) errs.push(mr ? "तक्रार / सूचनेचा तपशील किमान १० अक्षरांचा असावा." : "Please provide at least 10 characters of detail.");

      if (errs.length) {
        summary.hidden = false;
        summary.innerHTML = '<strong>' + (mr ? "कृपया खालील त्रुटी दुरुस्त करा:" : "Please fix the following:") + '</strong><ul class="mb-0 mt-1">' + errs.map(function (e) { return '<li>' + esc(e) + '</li>'; }).join("") + '</ul>';
        out.hidden = true;
        return;
      }

      summary.hidden = true;
      var ref = "TS-" + Date.now().toString().slice(-6);
      var draft = (mr
        ? "अर्ज संदर्भ क्र.: " + ref + "\nप्रति: ग्रामसेवक / सरपंच, ग्रामपंचायत टाकळी सागज\nनाव: " + name + "\nमोबाईल: " + phone + "\nविषय: " + catText + "\nप्रभाग/ठिकाण: " + ward + "\n\nतपशील:\n" + msg
        : "Application Ref: " + ref + "\nTo: Gram Sevak / Sarpanch, GP Takali Sagaj\nName: " + name + "\nMobile: " + phone + "\nCategory: " + catText + "\nWard/Location: " + ward + "\n\nDetails:\n" + msg);

      out.hidden = false;
      out.innerHTML =
        '<div class="callout callout-success">' + (mr ? "मसुदा तयार झाला! खालील मसुदा छापा, कॉपी करा किंवा अधिकृत पोर्टलवर सबमिट करा." : "Draft ready locally! Print, copy, or submit on the official portal.") + '</div>' +
        '<div class="draft-preview" id="g-draft-text">' + esc(draft) + '</div>' +
        '<div class="mt-1 no-print" style="display:flex;gap:0.5rem;flex-wrap:wrap;">' +
          '<button type="button" class="btn btn-primary btn-sm" id="btn-copy-g">' + (mr ? "कॉपी करा" : "Copy Draft") + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-print-g">' + esc(t(D.ui.print)) + '</button>' +
          '<a class="btn btn-secondary btn-sm" href="https://grievances.maharashtra.gov.in" target="_blank" rel="noopener noreferrer" data-external="true">Aaple Sarkar Grievance ↗</a>' +
        '</div>';

      document.getElementById("btn-print-g").addEventListener("click", function () { window.print(); });
      document.getElementById("btn-copy-g").addEventListener("click", function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(draft).then(function () {
            I.announce(mr ? "मसुदा क्लिपबोर्डवर कॉपी झाला." : "Draft copied to clipboard.");
          });
        }
      });
    });
  }

  /* ============================ PAGE: SITEMAP ============================ */
  function renderSitemap(root) {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var mr = I.getLang() === "mr";

    root.innerHTML =
      '<div class="page-banner"><div class="container">' +
        '<h1>' + (mr ? "संकेतस्थळ नकाशा, स्क्रीन रीडर व मदत" : "Sitemap, Screen Reader Access & Help") + '</h1>' +
        '<p>' + (mr ? "संपूर्ण पोर्टलची सुसूत्र रचना, सहाय्यक तंत्रज्ञान सुसंगतता (WCAG 2.1 AA) आणि वारंवार विचारले जाणारे प्रश्न." : "Complete page hierarchy, assistive technology guide, keyboard navigation, and FAQs.") + '</p>' +
      '</div></div>' +

      '<section class="section" id="sitemap"><div class="container split-equal">' +
        '<div class="card card-accent-top">' +
          '<h2>' + (mr ? "सर्व मुख्य पृष्ठे" : "Primary Pages") + '</h2>' +
          '<ul>' + D.nav.map(function (n) {
            return '<li><a href="' + esc(n.href) + '"><strong>' + esc(t(n.label)) + '</strong></a></li>';
          }).join("") + '</ul>' +
        '</div>' +
        '<div class="card card-green-top">' +
          '<h2>' + (mr ? "सुलभता व उपयुक्त दुवे" : "Accessibility & Utility Links") + '</h2>' +
          '<ul>' + D.ui.footerPolicies.map(function (p) {
            return '<li><a href="' + esc(p.href) + '">' + esc(t(p.label)) + '</a></li>';
          }).join("") + '</ul>' +
        '</div>' +
      '</div></section>' +

      '<section class="section section-alt" id="screen-reader"><div class="container">' +
        '<div class="section-header"><h2>' + (mr ? "स्क्रीन रीडर सुविधा (Screen Reader Access)" : "Screen Reader Access") + '</h2></div>' +
        '<p>' + (mr ? "हे संकेतस्थळ GIGW 3.0 व WCAG 2.1 Level AA मानकांनुसार तयार केले असल्याने लोकप्रिय स्क्रीन रीडर सॉफ्टवेअरसह सहज वापरता येते." : "This portal is built in alignment with GIGW 3.0 and WCAG 2.1 Level AA standards for compatibility with common assistive screen readers.") + '</p>' +
        '<div class="table-wrap"><table class="data-table"><caption>' + (mr ? "समर्थित स्क्रीन रीडर सॉफ्टवेअर" : "Compatible Screen Readers") + '</caption>' +
          '<thead><tr><th scope="col">' + (mr ? "स्क्रीन रीडर" : "Screen Reader") + '</th><th scope="col">' + (mr ? "प्लॅटफॉर्म" : "Platform") + '</th><th scope="col">' + (mr ? "परवाना" : "License") + '</th></tr></thead>' +
          '<tbody>' +
            '<tr><th scope="row">NVDA (NonVisual Desktop Access)</th><td>Windows</td><td>' + (mr ? "मोफत व मुक्त स्रोत" : "Free & Open Source") + '</td></tr>' +
            '<tr><th scope="row">JAWS</th><td>Windows</td><td>' + (mr ? "व्यावसायिक" : "Commercial") + '</td></tr>' +
            '<tr><th scope="row">Windows Narrator</th><td>Windows 10/11</td><td>' + (mr ? "अंतर्निर्मित (Built-in)" : "Built-in") + '</td></tr>' +
            '<tr><th scope="row">TalkBack</th><td>Android</td><td>' + (mr ? "अंतर्निर्मित (Built-in)" : "Built-in") + '</td></tr>' +
            '<tr><th scope="row">VoiceOver</th><td>iOS / macOS</td><td>' + (mr ? "अंतर्निर्मित (Built-in)" : "Built-in") + '</td></tr>' +
            '<tr><th scope="row">Orca</th><td>Linux (GNOME)</td><td>' + (mr ? "मोफत व मुक्त स्रोत" : "Free & Open Source") + '</td></tr>' +
          '</tbody>' +
        '</table></div>' +
        '<div class="card mt-2">' +
          '<h3>' + (mr ? "कीबोर्ड शॉर्टकट्स" : "Keyboard Navigation Shortcuts") + '</h3>' +
          '<p class="mb-0"><kbd>Tab</kbd> ' + (mr ? "पुढील दुवा/बटण" : "Next focusable control") + ' &nbsp;|&nbsp; <kbd>Shift</kbd>+<kbd>Tab</kbd> ' + (mr ? "मागील घटक" : "Previous control") + ' &nbsp;|&nbsp; <kbd>Enter</kbd>/<kbd>Space</kbd> ' + (mr ? "सुरू करा" : "Activate button/accordion") + ' &nbsp;|&nbsp; <kbd>Esc</kbd> ' + (mr ? "मॉडल/लाईटबॉक्स बंद करा" : "Close modal/lightbox") + ' &nbsp;|&nbsp; <kbd>←</kbd>/<kbd>→</kbd> ' + (mr ? "छायाचित्र बदला" : "Navigate gallery photos") + '</p>' +
        '</div>' +
      '</div></section>' +

      '<section class="section" id="help"><div class="container">' +
        '<div class="section-header"><h2>' + (mr ? "मदत व वारंवार विचारले जाणारे प्रश्न (FAQs)" : "Help & Frequently Asked Questions") + '</h2></div>' +
        '<div class="accordion" id="faq-acc">' +
          D.faqs.map(function (f, i) {
            return '<div class="acc-item">' +
              '<button type="button" class="acc-trigger" aria-expanded="' + (i === 0) + '" aria-controls="faq-p-' + i + '"><span>' + esc(t(f.q)) + '</span><span class="acc-chevron" aria-hidden="true">' + UI_SVG.chevDown + '</span></button>' +
              '<div class="acc-panel" id="faq-p-' + i + '"' + (i === 0 ? "" : " hidden") + '><p class="mb-0">' + esc(t(f.a)) + '</p></div>' +
            '</div>';
          }).join("") +
        '</div>' +
      '</div></section>';

    document.getElementById("faq-acc").querySelectorAll(".acc-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var exp = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!exp));
        document.getElementById(btn.getAttribute("aria-controls")).hidden = exp;
      });
    });
  }

  function renderCurrentPage() {
    var root = document.getElementById("page-content");
    if (!root) return;
    var page = document.body.getAttribute("data-page") || "home";
    var D = window.GP_DATA;
    var mr = window.GP_I18N.getLang() === "mr";
    var titles = {
      home: mr ? D.meta.gpName.mr + " | मुख्यपृष्ठ" : D.meta.gpName.en + " | Home",
      about: mr ? "गावाची माहिती | " + D.meta.gpName.mr : "Village Profile | " + D.meta.gpName.en,
      governance: mr ? "प्रशासन व समित्या | " + D.meta.gpName.mr : "Governance | " + D.meta.gpName.en,
      services: mr ? "नागरिक सेवा व सनद | " + D.meta.gpName.mr : "Citizen Services & Charter | " + D.meta.gpName.en,
      schemes: mr ? "शासकीय योजना | " + D.meta.gpName.mr : "Government Schemes | " + D.meta.gpName.en,
      finance: mr ? "अर्थसंकल्प व कामे | " + D.meta.gpName.mr : "Budget & Works | " + D.meta.gpName.en,
      notices: mr ? "सूचना व छायाचित्रे | " + D.meta.gpName.mr : "Notices & Gallery | " + D.meta.gpName.en,
      rti: mr ? "माहितीचा अधिकार (१७ मॅन्युअल) | " + D.meta.gpName.mr : "RTI 17 Manuals | " + D.meta.gpName.en,
      contact: mr ? "संपर्क व तक्रार | " + D.meta.gpName.mr : "Contact & Grievance | " + D.meta.gpName.en,
      sitemap: mr ? "संकेतस्थळ नकाशा व मदत | " + D.meta.gpName.mr : "Sitemap & Help | " + D.meta.gpName.en
    };
    document.title = titles[page] || titles.home;

    var map = {
      home: renderHome,
      about: renderAbout,
      governance: renderGovernance,
      services: renderServices,
      schemes: renderSchemes,
      finance: renderFinance,
      notices: renderNotices,
      rti: renderRti,
      contact: renderContact,
      sitemap: renderSitemap
    };
    (map[page] || renderHome)(root);
  }

  function esc(s) { return window.GP_I18N.esc(s); }

  /* ==========================================================================
     Scroll Progress Hairline, IntersectionObserver Reveals & KPI Count-Up
     Progressive enhancement: always readable if JS/observer/motion unavailable
     ========================================================================== */
  var activeRevealObserver = null;
  var activeCheckVisible = null;
  var scrollProgressBound = false;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function initScrollProgress() {
    var bar = document.getElementById("gp-scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "gp-scroll-progress";
      bar.className = "scroll-progress-bar no-print";
      bar.setAttribute("aria-hidden", "true");
      document.body.appendChild(bar);
    }
    if (scrollProgressBound) return;
    scrollProgressBound = true;

    var ticking = false;
    function updateBar() {
      var doc = document.documentElement;
      var maxScroll = doc.scrollHeight - window.innerHeight;
      var ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateBar);
      }
    }, { passive: true });
    window.addEventListener("resize", updateBar, { passive: true });
    updateBar();
  }

  function animateKpiCounter(el) {
    if (!el || el.getAttribute("data-counted") === "true") return;
    el.setAttribute("data-counted", "true");
    var original = el.textContent.trim();
    var match = original.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    var numStr = match[1].replace(/,/g, "");
    var target = parseFloat(numStr);
    var suffix = match[2] || "";
    if (!Number.isFinite(target) || target === 0) return;

    var decimals = (numStr.split(".")[1] || "").length;
    var hasComma = match[1].indexOf(",") !== -1;
    var startVal = target * 0.65;
    var duration = 560;
    var startTime = performance.now();

    function step(now) {
      var p = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      var val = startVal + (target - startVal) * eased;
      var formatted = decimals > 0
        ? val.toFixed(decimals)
        : (hasComma ? Math.round(val).toLocaleString("en-IN") : String(Math.round(val)));
      el.textContent = formatted + suffix;
      if (p < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = original;
      }
    }
    window.requestAnimationFrame(step);
  }

  function revealElement(el) {
    el.classList.add("is-visible");
    if (el.classList.contains("kpi-bento")) {
      el.querySelectorAll(".kpi-value").forEach(animateKpiCounter);
    }
  }

  var aosInitialized = false;

  function setAos(el, type, delayMs, durationMs) {
    if (!el || el.hasAttribute("data-aos")) return;
    el.setAttribute("data-aos", type);
    if (delayMs > 0) el.setAttribute("data-aos-delay", String(Math.min(400, delayMs)));
    if (durationMs) el.setAttribute("data-aos-duration", String(durationMs));
  }

  function tagAosElements(root) {
    root.querySelectorAll(".kpi-bento").forEach(function (el) {
      setAos(el, "zoom-in-up", 50, 750);
    });
    root.querySelectorAll(".ticker-inner").forEach(function (el) {
      setAos(el, "fade-up", 120, 650);
    });
    root.querySelectorAll(".section-header").forEach(function (el) {
      setAos(el, "fade-right", 0, 700);
    });
    root.querySelectorAll(".trust-banner").forEach(function (el) {
      setAos(el, "zoom-in-up", 0, 800);
      el.querySelectorAll(".trust-tile").forEach(function (tile, idx) {
        setAos(tile, "zoom-in", 120 + idx * 90, 650);
      });
    });
    root.querySelectorAll(".table-wrap").forEach(function (el) {
      setAos(el, "fade-up", 60, 750);
    });
    root.querySelectorAll(".filter-bar").forEach(function (el) {
      setAos(el, "fade-up", 40, 650);
    });
    root.querySelectorAll(".chip-group").forEach(function (el) {
      setAos(el, "fade-up", 80, 650);
    });
    root.querySelectorAll(".callout").forEach(function (el) {
      setAos(el, "fade-up", 50, 680);
    });
    root.querySelectorAll("#notices-list-mount").forEach(function (el) {
      setAos(el, "fade-up", 60, 720);
      el.querySelectorAll(".notice-row").forEach(function (row, idx) {
        setAos(row, "fade-up", Math.min(idx, 5) * 65, 650);
      });
    });

    /* Directional split panels (Leadership / Notice Board, Profile / Hierarchy, Forms) */
    var isWide = window.innerWidth >= 860;
    root.querySelectorAll(".split-layout, .split-equal").forEach(function (wrap) {
      var kids = Array.prototype.slice.call(wrap.children);
      if (kids[0]) setAos(kids[0], isWide ? "fade-right" : "fade-up", 0, 800);
      if (kids[1]) setAos(kids[1], isWide ? "fade-left" : "fade-up", 120, 800);
    });

    /* Clearly visible staggered cards across all grids (including schemes) */
    root.querySelectorAll(".grid, .helpline-grid, .gallery-grid, .hierarchy-list").forEach(function (grid) {
      Array.prototype.slice.call(grid.children).forEach(function (child, idx) {
        var anim = child.classList.contains("story-card") ? "zoom-in-up" : "fade-up";
        var step = child.classList.contains("story-card") ? 130 : 80;
        var cols = grid.id === "schemes-grid" ? (window.innerWidth >= 600 ? 2 : 1) : 5;
        setAos(child, anim, (idx % cols) * step, 720);
      });
    });

    /* Accordions (RTI 17 Manuals & FAQs) */
    root.querySelectorAll(".acc-item").forEach(function (item, idx) {
      setAos(item, "fade-up", Math.min(idx, 4) * 60, 650);
    });

    /* Footer columns */
    document.querySelectorAll(".site-footer .footer-col").forEach(function (col, idx) {
      setAos(col, "fade-up", idx * 90, 700);
    });
  }

  function initScrollAnimations() {
    initScrollProgress();
    if (activeRevealObserver) {
      activeRevealObserver.disconnect();
      activeRevealObserver = null;
    }
    if (activeCheckVisible) {
      window.removeEventListener("scroll", activeCheckVisible);
      window.removeEventListener("hashchange", activeCheckVisible);
      activeCheckVisible = null;
    }

    var root = document.getElementById("page-content");
    if (!root) return;

    if (prefersReducedMotion()) {
      document.documentElement.classList.remove("anim-ready");
      return;
    }

    /* Count-up KPI numbers smoothly once visible */
    var kpiBento = root.querySelector(".kpi-bento");
    if (kpiBento && "IntersectionObserver" in window) {
      var kpiObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            kpiBento.querySelectorAll(".kpi-value").forEach(animateKpiCounter);
            kpiObs.unobserve(kpiBento);
          }
        });
      }, { threshold: 0.1 });
      kpiObs.observe(kpiBento);
    }

    /* Primary Engine: AOS (Animate On Scroll) CDN */
    if (window.AOS && typeof window.AOS.init === "function") {
      document.documentElement.classList.remove("anim-ready");
      tagAosElements(root);
      var opts = {
        duration: 750,
        easing: "ease-out-cubic",
        offset: 65,
        once: false,
        mirror: false,
        anchorPlacement: "top-bottom",
        disable: prefersReducedMotion
      };
      if (!aosInitialized) {
        window.AOS.init(opts);
        aosInitialized = true;
      } else if (typeof window.AOS.refreshHard === "function") {
        window.AOS.refreshHard();
      } else {
        window.AOS.refresh();
      }
      /* Ensure animations trigger cleanly once fonts/images settle */
      window.setTimeout(function () {
        if (window.AOS && typeof window.AOS.refresh === "function") window.AOS.refresh();
      }, 250);
      return;
    }

    /* Graceful Offline Fallback (when AOS CDN is unreachable) */
    if (!("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("anim-ready");
      return;
    }
    document.documentElement.classList.add("anim-ready");

    var targets = [];
    function mark(el, extraClass, delayMs) {
      if (!el || el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      if (extraClass) el.classList.add(extraClass);
      if (delayMs > 0) {
        el.style.setProperty("--reveal-delay", Math.min(360, delayMs) + "ms");
      }
      targets.push(el);
    }

    root.querySelectorAll(".kpi-bento").forEach(function (el) { mark(el, "reveal-scale", 40); });
    root.querySelectorAll(".ticker-inner").forEach(function (el) { mark(el, "", 100); });
    root.querySelectorAll(".section-header").forEach(function (el) { mark(el, "reveal-left", 0); });
    root.querySelectorAll(".trust-banner").forEach(function (el) { mark(el, "reveal-scale", 0); });
    root.querySelectorAll(".table-wrap").forEach(function (el) { mark(el, "", 60); });
    root.querySelectorAll(".filter-bar").forEach(function (el) { mark(el, "", 40); });

    var isWideFallback = window.innerWidth >= 860;
    root.querySelectorAll(".split-layout, .split-equal").forEach(function (wrap) {
      var kids = Array.prototype.slice.call(wrap.children);
      if (kids[0]) mark(kids[0], isWideFallback ? "reveal-left" : "", 0);
      if (kids[1]) mark(kids[1], isWideFallback ? "reveal-right" : "", 110);
    });

    root.querySelectorAll(".grid, .helpline-grid, .gallery-grid, .hierarchy-list").forEach(function (grid) {
      Array.prototype.slice.call(grid.children).forEach(function (child, idx) {
        mark(child, "", (idx % 5) * 75);
      });
    });

    root.querySelectorAll(".acc-item").forEach(function (item, idx) {
      mark(item, "", Math.min(idx, 5) * 55);
    });

    document.querySelectorAll(".site-footer .footer-col").forEach(function (col, idx) {
      mark(col, "", idx * 80);
    });

    function checkVisibleNow() {
      var vh = window.innerHeight || 900;
      targets.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        var rect = el.getBoundingClientRect();
        if (rect.top < vh - 20 && rect.bottom > -60) {
          revealElement(el);
        } else if (rect.bottom <= 0) {
          revealElement(el);
        }
      });
    }

    activeRevealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          revealElement(entry.target);
          activeRevealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: "0px 0px -30px 0px"
    });

    targets.forEach(function (el) { activeRevealObserver.observe(el); });
    activeCheckVisible = checkVisibleNow;
    window.requestAnimationFrame(checkVisibleNow);
    window.addEventListener("scroll", activeCheckVisible, { passive: true });
    window.addEventListener("hashchange", activeCheckVisible);
  }

  var tableHintBound = false;
  function updateTableScrollHints() {
    var mr = window.GP_I18N.getLang() === "mr";
    var label = mr ? "← पूर्ण तक्ता पाहण्यासाठी आडवे स्क्रोल करा →" : "← Scroll horizontally to view full table →";
    document.querySelectorAll(".table-wrap").forEach(function (wrap) {
      var prev = wrap.previousElementSibling;
      var hint = prev && prev.classList.contains("table-scroll-hint") ? prev : null;
      if (!hint) {
        hint = document.createElement("div");
        hint.className = "table-scroll-hint no-print";
        hint.setAttribute("aria-hidden", "true");
        wrap.parentNode.insertBefore(hint, wrap);
      }
      hint.textContent = label;
      var overflows = wrap.scrollWidth > wrap.clientWidth + 4;
      hint.classList.toggle("is-visible", overflows);
      wrap.classList.toggle("has-scroll-hint", overflows);
      if (overflows) {
        wrap.setAttribute("tabindex", "0");
      } else {
        wrap.removeAttribute("tabindex");
      }
    });
  }

  function initTableScrollHints() {
    updateTableScrollHints();
    window.setTimeout(updateTableScrollHints, 120);
    if (!tableHintBound) {
      tableHintBound = true;
      var rt;
      window.addEventListener("resize", function () {
        window.clearTimeout(rt);
        rt = window.setTimeout(updateTableScrollHints, 120);
      }, { passive: true });
    }
  }

  /* Smooth Civic Page Loader Dismissal (min 220ms paint, max 1200ms safety cap) */
  var loaderStart = Date.now();
  var loaderHidden = false;
  function hidePageLoader() {
    if (loaderHidden) return;
    loaderHidden = true;
    var el = document.getElementById("gp-page-loader");
    if (!el) return;
    if (prefersReducedMotion()) {
      el.remove();
      return;
    }
    var wait = Math.max(0, 220 - (Date.now() - loaderStart));
    window.setTimeout(function () {
      el.classList.add("is-done");
      el.setAttribute("aria-hidden", "true");
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 420);
    }, wait);
  }

  /* Smart Hover/Focus Prefetch for Faster Multi-Page Navigation (http/https only) */
  var prefetchedUrls = {};
  var prefetchBound = false;
  function initLinkPrefetch() {
    if (prefetchBound) return;
    prefetchBound = true;
    if (location.protocol !== "http:" && location.protocol !== "https:") return;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && (conn.saveData || (conn.effectiveType && /2g/i.test(conn.effectiveType)))) return;

    function queuePrefetch(ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
      if (!a || a.getAttribute("data-external") === "true" || a.getAttribute("target") === "_blank") return;
      var raw = a.getAttribute("href") || "";
      if (!raw || raw.charAt(0) === "#" || raw.indexOf("mailto:") === 0 || raw.indexOf("tel:") === 0) return;
      var clean = raw.split("#")[0];
      if (!clean || !/\.html$/i.test(clean) || prefetchedUrls[clean]) return;
      prefetchedUrls[clean] = true;
      var link = document.createElement("link");
      link.rel = "prefetch";
      link.href = clean;
      document.head.appendChild(link);
    }
    document.addEventListener("pointerenter", queuePrefetch, true);
    document.addEventListener("focusin", queuePrefetch, true);
  }

  /* Lightweight Back-to-Top Floating Button */
  function initBackToTop() {
    var btn = document.getElementById("btn-back-top");
    var mr = window.GP_I18N.getLang() === "mr";
    if (!btn) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.id = "btn-back-top";
      btn.className = "back-to-top no-print";
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
      document.body.appendChild(btn);
      btn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
      var onScrollTop = function () {
        btn.classList.toggle("is-visible", window.scrollY > 420);
      };
      window.addEventListener("scroll", onScrollTop, { passive: true });
      onScrollTop();
    }
    btn.setAttribute("aria-label", mr ? "वर जा" : "Back to top");
    btn.setAttribute("title", mr ? "वर जा" : "Back to top");
  }

  /* First-Visit Creative Welcome Splash (4.6s once per session, skipped on return visits) */
  var welcomeInitDone = false;
  function initWelcomeSplash() {
    if (welcomeInitDone) return;
    welcomeInitDone = true;
    var splash = document.getElementById("gp-welcome-splash");
    if (!splash) return;

    var seen = false;
    try { seen = sessionStorage.getItem("gp_ts_welcome_seen") === "1"; } catch (_) { seen = true; }
    if (seen || document.documentElement.classList.contains("skip-welcome") || prefersReducedMotion()) {
      document.documentElement.classList.remove("show-welcome");
      document.documentElement.classList.add("skip-welcome");
      if (splash.parentNode) splash.parentNode.removeChild(splash);
      return;
    }

    /* Mark seen immediately so navigating away and returning home never replays it */
    try { sessionStorage.setItem("gp_ts_welcome_seen", "1"); } catch (_) {}

    var W = (window.GP_DATA.home && window.GP_DATA.home.welcome) || {};
    var I = window.GP_I18N;
    var t = I.t;
    var duration = typeof W.durationMs === "number" ? W.durationMs : 4600;
    splash.style.setProperty("--welcome-duration", duration + "ms");

    var eye = document.getElementById("welcome-eyebrow");
    var l1 = document.getElementById("welcome-line-1");
    var l2 = document.getElementById("welcome-line-2");
    var tag = document.getElementById("welcome-tagline");
    var skipBtn = document.getElementById("btn-welcome-skip");
    if (eye && W.eyebrow) eye.textContent = t(W.eyebrow);
    if (l1 && W.line1) l1.textContent = t(W.line1);
    if (l2 && W.line2) l2.textContent = t(W.line2);
    if (tag && W.tagline) tag.textContent = t(W.tagline);
    if (skipBtn && W.skip) skipBtn.textContent = t(W.skip);

    var dismissed = false;
    var timerId = null;
    function dismissWelcome() {
      if (dismissed) return;
      dismissed = true;
      if (timerId) window.clearTimeout(timerId);
      window.removeEventListener("keydown", onKey);
      splash.classList.add("is-exiting");
      splash.setAttribute("aria-hidden", "true");
      document.documentElement.classList.remove("show-welcome");
      window.setTimeout(function () {
        document.documentElement.classList.add("skip-welcome");
        if (splash.parentNode) splash.parentNode.removeChild(splash);
        if (window.AOS && typeof window.AOS.refresh === "function") window.AOS.refresh();
      }, 760);
    }

    function onKey(ev) {
      if (ev.key === "Escape") dismissWelcome();
    }

    if (skipBtn) skipBtn.addEventListener("click", dismissWelcome);
    window.addEventListener("keydown", onKey);
    timerId = window.setTimeout(dismissWelcome, duration);
  }

  /* Ensure bfcache back-navigation never shows the splash again */
  window.addEventListener("pageshow", function (ev) {
    if (ev.persisted) {
      var splash = document.getElementById("gp-welcome-splash");
      document.documentElement.classList.remove("show-welcome");
      document.documentElement.classList.add("skip-welcome");
      if (splash && splash.parentNode) splash.parentNode.removeChild(splash);
    }
  });

  window.GP_RENDER_ALL = function () {
    initWelcomeSplash();
    var loader = document.getElementById("gp-page-loader");
    if (loader && window.GP_I18N.getLang() === "en") {
      var lt = loader.querySelector(".gp-loader-title");
      var ls = loader.querySelector(".gp-loader-sub");
      if (lt) lt.textContent = window.GP_DATA.meta.gpName.en;
      if (ls) ls.textContent = "Tal. Vaijapur • Dist. Chhatrapati Sambhajinagar";
    }
    window.GP_LAYOUT.renderChrome();
    renderCurrentPage();
    initTableScrollHints();
    initScrollAnimations();
    initBackToTop();
    initLinkPrefetch();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.GP_RENDER_ALL);
  } else {
    window.GP_RENDER_ALL();
  }

  if (document.readyState === "complete") {
    hidePageLoader();
  } else {
    window.addEventListener("load", hidePageLoader, { once: true });
    window.setTimeout(hidePageLoader, 1200);
  }
})();
