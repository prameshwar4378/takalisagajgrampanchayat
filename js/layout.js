/* ==========================================================================
   Shared Accessible Header, GIGW 3.0 Utility Bar, Navigation, Breadcrumbs,
   Mandatory Footer, Search Modal, Notice Modal & Gallery Lightbox
   Zero backend dependencies — works identically over file:// and https://
   ========================================================================== */

(function () {
  "use strict";

  var lastFocusedEl = null;

  var NAV_ICONS = {
    home: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    about: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8.2" r="0.6" fill="currentColor"/></svg>',
    governance: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 3 8 21 8"/><line x1="6" y1="8" x2="6" y2="18"/><line x1="12" y1="8" x2="12" y2="18"/><line x1="18" y1="8" x2="18" y2="18"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    services: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><polyline points="8 11 10.5 13.5 16 8.5"/><line x1="8" y1="17" x2="16" y2="17"/></svg>',
    schemes: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22V12"/><path d="M12 12C12 7 16 3 21 3c0 5-4 9-9 9Z"/><path d="M12 14C12 9 8 5 3 5c0 5 4 9 9 9Z"/></svg>',
    finance: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="3" y1="20" x2="21" y2="20"/></svg>',
    notices: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    rti: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7 2 14h6L5 7Z"/><path d="M19 7l-3 7h6l-3-7Z"/></svg>',
    contact: '<svg class="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.09 5.18 2 2 0 0 1 5.07 3h3a2 2 0 0 1 2 1.72c.12.88.35 1.74.68 2.55a2 2 0 0 1-.45 2.11L9 10.6a16 16 0 0 0 4.4 4.4l1.22-1.22a2 2 0 0 1 2.11-.45c.81.33 1.67.56 2.55.68a2 2 0 0 1 1.72 2Z"/></svg>'
  };

  var UI_ICONS = {
    speaker: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>',
    sitemap: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-2h12v2"/></svg>',
    pin: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    globe: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    spacing: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="11" y1="6" x2="21" y2="6"/><line x1="11" y1="12" x2="21" y2="12"/><line x1="11" y1="18" x2="21" y2="18"/><polyline points="3 8 6 5 9 8"/><polyline points="3 16 6 19 9 16"/></svg>',
    shield: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2 4 5v6c0 5.5 3.4 9.9 8 11 4.6-1.1 8-5.5 8-11V5l-8-3Z"/><polyline points="9 12 11 14 15 10"/></svg>',
    search: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/></svg>',
    menu: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    info: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="12" y1="16" x2="12" y2="12"/><circle cx="12" cy="8.2" r="0.6" fill="currentColor"/></svg>',
    leaf: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 20A7 7 0 0 1 4 13C4 6 12 3 20 3c0 8-3 17-9 17Z"/><path d="M4 20c3-3 6-6 9-9"/></svg>',
    digital: '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><line x1="8" y1="20" x2="16" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/></svg>'
  };

  function renderHeaderAndFooter() {
    var D = window.GP_DATA;
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var lang = I.getLang();
    var activePage = document.body.getAttribute("data-page") || "home";
    /* Once any inner page is visited in this session, skip the first-visit welcome splash when returning home */
    if (activePage !== "home") {
      try { sessionStorage.setItem("gp_ts_welcome_seen", "1"); } catch (_) {}
    }
    var headerMount = document.getElementById("gp-header-mount");
    var footerMount = document.getElementById("gp-footer-mount");
    var breadcrumbMount = document.getElementById("gp-breadcrumb-mount");

    var theme = I.getTheme();
    var spacingWide = I.getSpacing() === "wide";

    if (headerMount) {
      var navItemsHtml = D.nav.map(function (item) {
        var isCurrent = item.id === activePage;
        return (
          '<li><a href="' + esc(item.href) + '"' +
          (isCurrent ? ' aria-current="page"' : "") +
          ">" + (NAV_ICONS[item.id] || "") + "<span>" + esc(t(item.label)) + "</span></a></li>"
        );
      }).join("");

      headerMount.innerHTML =
        '<a href="#main-content" class="skip-link">' + esc(t(D.ui.skipToMain)) + '</a>' +
        '<div class="tricolor-bar" aria-hidden="true"></div>' +
        '<div class="utility-bar no-print" role="region" aria-label="' + (lang === "mr" ? "सुलभता साधने" : "Accessibility Controls") + '">' +
          '<div class="container utility-bar-inner">' +
            '<div class="utility-left">' +
              '<a href="sitemap.html#screen-reader" class="utility-link">' + UI_ICONS.speaker + '<span>' + esc(t(D.ui.screenReaderAccess)) + '</span></a>' +
              '<span class="utility-divider" aria-hidden="true">|</span>' +
              '<a href="sitemap.html#sitemap" class="utility-link">' + UI_ICONS.sitemap + '<span>' + esc(t(D.ui.sitemap)) + '</span></a>' +
              '<span class="utility-divider" aria-hidden="true">|</span>' +
              '<span class="utility-loc">' + UI_ICONS.pin + '<span>' + esc(t(D.meta.taluka)) + ', ' + esc(t(D.meta.district)) + '</span></span>' +
            '</div>' +
            '<div class="utility-right">' +
              '<div class="utility-group" role="group" aria-label="' + esc(t(D.ui.textSize)) + '">' +
                '<button type="button" class="u-btn" id="btn-font-dec" aria-label="' + (lang === "mr" ? "अक्षर आकार लहान करा" : "Decrease text size") + '">A-</button>' +
                '<button type="button" class="u-btn" id="btn-font-reset" aria-label="' + (lang === "mr" ? "अक्षर आकार सामान्य करा" : "Reset text size") + '">A</button>' +
                '<button type="button" class="u-btn" id="btn-font-inc" aria-label="' + (lang === "mr" ? "अक्षर आकार मोठा करा" : "Increase text size") + '">A+</button>' +
              '</div>' +
              '<button type="button" class="u-btn u-btn-solo" id="btn-spacing" aria-pressed="' + spacingWide + '" title="' + esc(t(D.ui.spacing)) + '">' + UI_ICONS.spacing + '<span>' + (lang === "mr" ? "अंतर" : "Spacing") + '</span></button>' +
              '<div class="utility-group" role="group" aria-label="' + esc(t(D.ui.contrast)) + '">' +
                '<button type="button" class="u-btn u-btn-swatch-std" id="btn-theme-std" aria-pressed="' + (theme === "default") + '" aria-label="' + (lang === "mr" ? "सामान्य रंगसंगती" : "Standard contrast") + '">A</button>' +
                '<button type="button" class="u-btn u-btn-swatch-hc" id="btn-theme-hc" aria-pressed="' + (theme === "contrast-yellow") + '" aria-label="' + (lang === "mr" ? "पिवळा-काळा उच्च कॉन्ट्रास्ट" : "High contrast yellow on black") + '">A</button>' +
                '<button type="button" class="u-btn u-btn-swatch-dark" id="btn-theme-dark" aria-pressed="' + (theme === "dark") + '" aria-label="' + (lang === "mr" ? "डार्क मोड" : "Dark mode") + '">D</button>' +
              '</div>' +
              '<button type="button" class="u-btn lang-toggle" id="btn-lang-toggle" aria-label="' + esc(t(D.ui.langToggleAria)) + '">' + UI_ICONS.globe + '<span>' + esc(t(D.ui.langToggleLabel)) + '</span></button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<header class="brand-header">' +
          '<div class="container brand-inner">' +
            '<a href="index.html" class="brand-identity">' +
              '<div class="brand-seal-ring">' +
                '<img src="assets/images/gp-seal.svg" alt="' + esc(t(D.meta.gpName)) + ' — ' + (lang === "mr" ? "स्थानिक बोधचिन्ह" : "Civic Seal") + '" class="brand-seal" width="76" height="76" decoding="async">' +
              '</div>' +
              '<span class="brand-divider-v" aria-hidden="true"></span>' +
              '<div class="brand-titles">' +
                '<span class="brand-kicker">' + UI_ICONS.shield + '<span>' + esc(t(D.meta.kicker)) + '</span></span>' +
                '<span class="brand-name">' + esc(t(D.meta.gpName)) + '</span>' +
                '<span class="brand-sub">' + UI_ICONS.pin + '<span>' + (lang === "mr" ? "ता. " : "Tal. ") + esc(t(D.meta.taluka)) + ', ' + (lang === "mr" ? "जि. " : "Dist. ") + esc(t(D.meta.district)) + ' ' + esc(t(D.meta.districtLegacy)) + ' — ' + esc(D.meta.pinCode) + '</span></span>' +
              '</div>' +
            '</a>' +
            '<div class="brand-meta-right no-print">' +
              '<div class="gov-badge-strip" role="region" aria-label="' + (lang === "mr" ? "ग्रामपंचायत ओळख क्रमांक व ई-शासन" : "Gram Panchayat Civic Identity") + '">' +
                '<img src="assets/images/gov-pillar.svg" alt="' + (lang === "mr" ? "स्थानिक स्वराज्य शासन चिन्ह" : "Civic Governance Emblem") + '" class="gov-crest-img" width="46" height="46" decoding="async">' +
                '<div class="gov-badge-meta">' +
                  '<span class="gov-badge-title">' + (lang === "mr" ? "शासन पोर्टल ओळख" : "Local Govt. Identity") + '</span>' +
                  '<span class="gov-badge-codes">' + esc(t(D.ui.gpCode)) + ': <strong>' + esc(D.meta.gpLgdCode) + '</strong></span>' +
                  '<span class="gov-badge-codes">' + esc(t(D.ui.villageCode)) + ': <strong>' + esc(D.meta.villageLgdCode) + '</strong></span>' +
                '</div>' +
                '<div class="gov-pillars-mini" aria-hidden="true">' +
                  '<span class="gov-mini-pill gov-mini-digital">' + UI_ICONS.digital + '<span>e-Gram</span></span>' +
                  '<span class="gov-mini-pill gov-mini-clean">' + UI_ICONS.leaf + '<span>Swachh</span></span>' +
                '</div>' +
              '</div>' +
              '<button type="button" class="search-trigger-btn" id="btn-open-search" aria-haspopup="dialog" aria-controls="search-modal">' +
                UI_ICONS.search + '<span>' + esc(t(D.ui.searchBtn)) + '</span><span class="search-kbd" aria-hidden="true">Ctrl+K</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</header>' +
        '<nav class="main-nav-wrap no-print" aria-label="' + (lang === "mr" ? "मुख्य मेनू" : "Primary Navigation") + '">' +
          '<div class="container nav-bar-inner">' +
            '<button type="button" class="mobile-menu-btn" id="btn-mobile-menu" aria-expanded="false" aria-controls="primary-nav-list">' +
              UI_ICONS.menu + '<span>' + esc(t(D.ui.menu)) + '</span>' +
            '</button>' +
            '<ul class="main-nav" id="primary-nav-list">' + navItemsHtml + '</ul>' +
          '</div>' +
        '</nav>';

      bindHeaderEvents();
    }

    if (breadcrumbMount && activePage !== "home") {
      var pageTitleMap = {
        about: { mr: "गावाची माहिती", en: "Village Profile" },
        governance: { mr: "प्रशासन व समित्या", en: "Governance & Committees" },
        services: { mr: "नागरिक सेवा व नागरिकांची सनद", en: "Citizen Services & Charter" },
        schemes: { mr: "शासकीय योजना", en: "Government Schemes" },
        finance: { mr: "अर्थसंकल्प व विकासकामे", en: "Budget & Works" },
        notices: { mr: "सूचना फलक व छायाचित्रे", en: "Notices & Gallery" },
        rti: { mr: "माहितीचा अधिकार (१७ मॅन्युअल)", en: "RTI Act (17 Manuals)" },
        contact: { mr: "संपर्क व तक्रार निवारण", en: "Contact & Grievance" },
        sitemap: { mr: "संकेतस्थळ नकाशा व मदत", en: "Sitemap, Screen Reader & Help" }
      };
      var crumbLabel = t(pageTitleMap[activePage] || { mr: activePage, en: activePage });
      breadcrumbMount.innerHTML =
        '<nav class="breadcrumb-bar no-print" aria-label="' + (lang === "mr" ? "ब्रेडक्रंब" : "Breadcrumb") + '">' +
          '<div class="container">' +
            '<ol class="breadcrumb-list">' +
              '<li><a href="index.html">' + esc(t(D.ui.home)) + '</a></li>' +
              '<li aria-current="page">' + esc(crumbLabel) + '</li>' +
            '</ol>' +
          '</div>' +
        '</nav>';
    } else if (breadcrumbMount) {
      breadcrumbMount.innerHTML = "";
    }

    var extSvg = '<svg class="ext-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';

    if (footerMount) {
      var policyLinksHtml = D.ui.footerPolicies.map(function (p) {
        return '<a href="' + esc(p.href) + '">' + esc(t(p.label)) + '</a>';
      }).join('<span aria-hidden="true" style="opacity:0.45;">•</span>');

      var devCreditHtml = "";
      if (D.ui.footerDeveloper && D.ui.footerDeveloper.name && D.ui.footerDeveloper.url) {
        devCreditHtml =
          '<div class="container footer-developer">' +
            '<span>' + esc(t(D.ui.footerDeveloperLabel)) + '</span> ' +
            '<a href="' + esc(D.ui.footerDeveloper.url) + '" target="_blank" rel="noopener noreferrer" data-external="true" data-external-kind="developer">' +
              esc(D.ui.footerDeveloper.name) + ' ' + extSvg +
            '</a>' +
          '</div>';
      }

      footerMount.innerHTML =
        '<footer class="site-footer no-print">' +
          '<div class="container footer-top">' +
            '<div class="footer-col">' +
              '<h2>' + esc(t(D.meta.gpName)) + '</h2>' +
              '<p style="color:var(--footer-muted);margin-bottom:0.65rem;">' + esc(t(D.meta.officeAddress)) + '</p>' +
              '<p style="margin-bottom:0.35rem;"><strong>' + esc(t(D.ui.villageCode)) + ':</strong> ' + esc(D.meta.villageLgdCode) + ' &nbsp;|&nbsp; <strong>' + esc(t(D.ui.gpCode)) + ':</strong> ' + esc(D.meta.gpLgdCode) + '</p>' +
              '<p style="margin-bottom:0;"><strong>' + esc(t(D.ui.pinLabel)) + ':</strong> ' + esc(D.meta.pinCode) + '</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h2>' + esc(t(D.ui.footerCols.quick)) + '</h2>' +
              '<ul>' +
                '<li><a href="about.html">' + (lang === "mr" ? "गावाची माहिती व जनगणना" : "Village Profile & Census") + '</a></li>' +
                '<li><a href="governance.html">' + (lang === "mr" ? "पदाधिकारी व समित्या" : "Officials & Committees") + '</a></li>' +
                '<li><a href="services.html">' + (lang === "mr" ? "नागरिक सेवा व RTS सनद" : "Services & RTS Charter") + '</a></li>' +
                '<li><a href="schemes.html">' + (lang === "mr" ? "शासकीय योजना" : "Government Schemes") + '</a></li>' +
                '<li><a href="notices.html">' + (lang === "mr" ? "सूचना फलक व छायाचित्रे" : "Notices & Gallery") + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h2>' + esc(t(D.ui.footerCols.governance)) + '</h2>' +
              '<ul>' +
                '<li><a href="rti.html">' + (lang === "mr" ? "माहितीचा अधिकार (१७ मॅन्युअल)" : "RTI Act (17 Manuals)") + '</a></li>' +
                '<li><a href="finance.html">' + (lang === "mr" ? "अर्थसंकल्प व विकासकामे" : "Budget & Works (GPDP)") + '</a></li>' +
                '<li><a href="https://egramswaraj.gov.in" target="_blank" rel="noopener noreferrer" data-external="true">eGramSwaraj ' + extSvg + '</a></li>' +
                '<li><a href="https://aaplesarkar.mahaonline.gov.in" target="_blank" rel="noopener noreferrer" data-external="true">Aaple Sarkar ' + extSvg + '</a></li>' +
                '<li><a href="https://rdd.maharashtra.gov.in" target="_blank" rel="noopener noreferrer" data-external="true">RDD Maharashtra ' + extSvg + '</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h2>' + esc(t(D.ui.footerCols.office)) + '</h2>' +
              '<ul>' +
                '<li>' + esc(t(D.meta.wim.role)) + '</li>' +
                '<li>' + esc(t(D.meta.phonePlaceholder)) + '</li>' +
                '<li><a href="contact.html">' + (lang === "mr" ? "संपर्क पृष्ठ व तक्रार मसुदा" : "Contact & Grievance Draft") + '</a></li>' +
                '<li><a href="contact.html#helplines">' + (lang === "mr" ? "आपत्कालीन हेल्पलाईन (११२ / १०८)" : "Emergency Helplines (112 / 108)") + '</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="container">' +
            '<div class="footer-policy-bar" aria-label="' + (lang === "mr" ? "सुलभता व उपयुक्त दुवे" : "Accessibility & Utility Links") + '">' + policyLinksHtml + '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<div class="container footer-bottom-inner">' +
              '<div>' + esc(t(D.ui.footerCopyright)) + '</div>' +
              '<div>' +
                '<strong>' + esc(t(D.ui.footerUpdated)) + '</strong> ' + esc(t(D.meta.lastUpdatedDisplay)) +
                ' &nbsp;|&nbsp; ' +
                '<strong>' + esc(t(D.ui.footerStandard)) + '</strong> ' + esc(t(D.ui.footerStandardVal)) +
              '</div>' +
            '</div>' +
            devCreditHtml +
          '</div>' +
        '</footer>';
    }

    ensureModals();
  }

  function syncToolbarState() {
    var I = window.GP_I18N;
    var theme = I.getTheme();
    var map = {
      "btn-theme-std": theme === "default",
      "btn-theme-hc": theme === "contrast-yellow",
      "btn-theme-dark": theme === "dark",
      "btn-spacing": I.getSpacing() === "wide"
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.setAttribute("aria-pressed", String(map[id]));
    });
  }

  function bindHeaderEvents() {
    var I = window.GP_I18N;
    var byId = function (id) { return document.getElementById(id); };

    if (byId("btn-font-dec")) byId("btn-font-dec").addEventListener("click", function () { I.setFontScale(-0.1); });
    if (byId("btn-font-reset")) byId("btn-font-reset").addEventListener("click", function () { I.setFontScale(0); });
    if (byId("btn-font-inc")) byId("btn-font-inc").addEventListener("click", function () { I.setFontScale(0.1); });
    if (byId("btn-spacing")) byId("btn-spacing").addEventListener("click", function () { I.toggleSpacing(); });
    if (byId("btn-theme-std")) byId("btn-theme-std").addEventListener("click", function () { I.setTheme("default"); });
    if (byId("btn-theme-hc")) byId("btn-theme-hc").addEventListener("click", function () { I.setTheme("contrast-yellow"); });
    if (byId("btn-theme-dark")) byId("btn-theme-dark").addEventListener("click", function () { I.setTheme("dark"); });
    if (byId("btn-lang-toggle")) {
      byId("btn-lang-toggle").addEventListener("click", function () {
        I.setLang(I.getLang() === "mr" ? "en" : "mr");
      });
    }

    var menuBtn = byId("btn-mobile-menu");
    var navList = byId("primary-nav-list");
    if (menuBtn && navList) {
      menuBtn.addEventListener("click", function () {
        var open = navList.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    var searchBtn = byId("btn-open-search");
    if (searchBtn) {
      searchBtn.addEventListener("click", openSearchModal);
    }
  }

  function ensureModals() {
    var existing = document.getElementById("gp-modals-root");
    if (!existing) {
      existing = document.createElement("div");
      existing.id = "gp-modals-root";
      document.body.appendChild(existing);
    }
    var D = window.GP_DATA;
    var t = window.GP_I18N.t;
    var esc = window.GP_I18N.esc;

    existing.innerHTML =
      '<div class="modal-backdrop no-print" id="search-modal" role="dialog" aria-modal="true" aria-labelledby="search-modal-title" hidden>' +
        '<div class="modal-dialog">' +
          '<div class="modal-header">' +
            '<h2 id="search-modal-title">' + esc(t(D.ui.searchTitle)) + '</h2>' +
            '<button type="button" class="modal-close" data-close-modal="search-modal" aria-label="' + esc(t(D.ui.close)) + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
          '</div>' +
          '<div class="modal-body">' +
            '<div class="field">' +
              '<label for="global-search-input">' + esc(t(D.ui.searchTitle)) + '</label>' +
              '<input type="search" id="global-search-input" placeholder="' + esc(t(D.ui.searchPlaceholder)) + '" autocomplete="off">' +
            '</div>' +
            '<div id="global-search-status" class="muted text-small mt-1" aria-live="polite"></div>' +
            '<ul class="search-results-list" id="global-search-results"></ul>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="modal-backdrop" id="notice-modal" role="dialog" aria-modal="true" aria-labelledby="notice-modal-title" hidden>' +
        '<div class="modal-dialog">' +
          '<div class="modal-header">' +
            '<h2 id="notice-modal-title">' + (window.GP_I18N.getLang() === "mr" ? "सूचना तपशील" : "Notice Details") + '</h2>' +
            '<button type="button" class="modal-close no-print" data-close-modal="notice-modal" aria-label="' + esc(t(D.ui.close)) + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
          '</div>' +
          '<div class="modal-body" id="notice-modal-body"></div>' +
        '</div>' +
      '</div>' +
      '<div class="modal-backdrop no-print" id="lightbox-modal" role="dialog" aria-modal="true" aria-labelledby="lightbox-modal-title" hidden>' +
        '<div class="modal-dialog" style="max-width:860px;">' +
          '<div class="modal-header">' +
            '<h2 id="lightbox-modal-title">' + (window.GP_I18N.getLang() === "mr" ? "छायाचित्र दृश्य" : "Photo View") + '</h2>' +
            '<button type="button" class="modal-close" data-close-modal="lightbox-modal" aria-label="' + esc(t(D.ui.close)) + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
          '</div>' +
          '<div class="modal-body" id="lightbox-modal-body"></div>' +
        '</div>' +
      '</div>' +
      '<div class="modal-backdrop ext-modal-backdrop no-print" id="ext-link-modal" role="dialog" aria-modal="true" aria-labelledby="ext-modal-title" aria-describedby="ext-modal-desc" hidden>' +
        '<div class="modal-dialog ext-modal-dialog">' +
          '<div class="ext-modal-stripe" aria-hidden="true"></div>' +
          '<div class="ext-modal-header">' +
            '<div class="ext-modal-head-left">' +
              '<span class="ext-modal-icon" id="ext-modal-icon" aria-hidden="true"></span>' +
              '<div>' +
                '<h2 id="ext-modal-title">' + (window.GP_I18N.getLang() === "mr" ? "बाह्य संकेतस्थळावर प्रवेश" : "Leaving This Portal") + '</h2>' +
                '<div class="ext-modal-subtitle" id="ext-modal-subtitle"></div>' +
              '</div>' +
            '</div>' +
            '<button type="button" class="modal-close ext-modal-close" data-close-modal="ext-link-modal" aria-label="' + esc(t(D.ui.close)) + '"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>' +
          '</div>' +
          '<div class="ext-modal-body">' +
            '<p class="ext-modal-desc" id="ext-modal-desc"></p>' +
            '<div class="ext-dest-card" id="ext-dest-card">' +
              '<div class="ext-dest-top">' +
                '<span class="ext-dest-badge" id="ext-dest-badge"></span>' +
                '<span class="ext-dest-secure" id="ext-dest-secure"></span>' +
              '</div>' +
              '<div class="ext-dest-domain" id="ext-dest-domain"></div>' +
              '<div class="ext-dest-url" id="ext-dest-url"></div>' +
            '</div>' +
            '<div class="ext-modal-note" id="ext-modal-note"></div>' +
          '</div>' +
          '<div class="ext-modal-footer">' +
            '<button type="button" class="btn btn-outline btn-sm ext-modal-cancel" data-close-modal="ext-link-modal">' + (window.GP_I18N.getLang() === "mr" ? "रद्द करा" : "Cancel") + '</button>' +
            '<a class="btn btn-sm ext-modal-go" id="ext-modal-confirm" href="#" target="_blank" rel="noopener noreferrer">' +
              '<span>' + (window.GP_I18N.getLang() === "mr" ? "नवीन टॅबमध्ये उघडा" : "Open in New Tab") + '</span> ' +
              '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    var extConfirm = document.getElementById("ext-modal-confirm");
    if (extConfirm) {
      extConfirm.addEventListener("click", function () {
        window.setTimeout(function () { closeModal("ext-link-modal"); }, 60);
      });
    }

    existing.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(btn.getAttribute("data-close-modal"));
      });
    });

    existing.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
      backdrop.addEventListener("click", function (ev) {
        if (ev.target === backdrop) closeModal(backdrop.id);
      });
    });

    var searchInput = document.getElementById("global-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        runGlobalSearch(searchInput.value);
      });
    }
  }

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.removeAttribute("hidden");
    var focusTarget = modal.querySelector("input, button, [href]");
    if (focusTarget) focusTarget.focus();
  }

  function closeModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.setAttribute("hidden", "");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openSearchModal() {
    openModal("search-modal");
    var input = document.getElementById("global-search-input");
    if (input) {
      input.value = "";
      runGlobalSearch("");
      input.focus();
    }
  }

  function buildSearchIndex() {
    var D = window.GP_DATA;
    var items = [];
    D.nav.forEach(function (n) {
      items.push({ type: "Page", title: n.label, text: n.label.mr + " " + n.label.en, href: n.href });
    });
    D.rtsServices.forEach(function (s) {
      items.push({ type: "Service / RTS", title: s.service, text: s.service.mr + " " + s.service.en + " " + s.timeline.en + " " + s.timeline.mr, href: "services.html#rts-table" });
    });
    D.schemes.forEach(function (sc) {
      items.push({ type: "Scheme", title: sc.title, text: sc.title.mr + " " + sc.title.en + " " + sc.summary.mr + " " + sc.summary.en, href: "schemes.html" });
    });
    D.rtiManuals.forEach(function (m) {
      items.push({ type: "RTI Manual #" + m.num, title: m.title, text: m.title.mr + " " + m.title.en + " " + m.content.mr + " " + m.content.en, href: "rti.html#manual-" + m.num });
    });
    D.notices.forEach(function (n) {
      items.push({ type: "Notice", title: n.title, text: n.title.mr + " " + n.title.en + " " + n.body.mr + " " + n.body.en, href: "notices.html" });
    });
    D.faqs.forEach(function (f) {
      items.push({ type: "FAQ", title: f.q, text: f.q.mr + " " + f.q.en + " " + f.a.mr + " " + f.a.en, href: "sitemap.html#help" });
    });
    D.officialPortals.forEach(function (p) {
      items.push({ type: "Official Portal", title: p.name, text: p.name.mr + " " + p.name.en + " " + p.desc.mr + " " + p.desc.en, href: p.url, external: true });
    });
    return items;
  }

  function runGlobalSearch(rawQuery) {
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var list = document.getElementById("global-search-results");
    var status = document.getElementById("global-search-status");
    if (!list || !status) return;

    var q = String(rawQuery || "").trim().toLowerCase();
    var all = buildSearchIndex();
    var matches = q
      ? all.filter(function (item) { return item.text.toLowerCase().indexOf(q) !== -1; })
      : all.slice(0, 8);

    status.textContent = q
      ? matches.length + (I.getLang() === "mr" ? " निकाल आढळले" : " result(s) found")
      : (I.getLang() === "mr" ? "लोकप्रिय विभाग (शोधासाठी वरील चौकटीत टाइप करा)" : "Quick links (type above to search across Marathi & English content)");

    if (!matches.length) {
      list.innerHTML = '<li>' + esc(t(window.GP_DATA.ui.searchNoResults)) + '</li>';
      return;
    }

    list.innerHTML = matches.slice(0, 18).map(function (m) {
      var extAttrs = m.external ? ' target="_blank" rel="noopener noreferrer" data-external="true"' : "";
      var extMark = m.external ? ' <span class="ext-icon" aria-hidden="true">↗</span>' : "";
      return (
        '<li>' +
          '<span class="badge badge-info" style="margin-bottom:0.2rem;">' + esc(m.type) + '</span><br>' +
          '<a href="' + esc(m.href) + '"' + extAttrs + '><strong>' + esc(t(m.title)) + '</strong>' + extMark + '</a>' +
        '</li>'
      );
    }).join("");
  }

  function openNoticeModal(notice) {
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var body = document.getElementById("notice-modal-body");
    var titleEl = document.getElementById("notice-modal-title");
    if (!body || !titleEl) return;
    titleEl.textContent = t(notice.title);
    body.innerHTML =
      '<div class="print-only" style="margin-bottom:0.75rem;border-bottom:2px solid #000;padding-bottom:0.5rem;"><strong>' + esc(t(window.GP_DATA.meta.gpName)) + '</strong></div>' +
      '<p class="muted text-small"><strong>' + (I.getLang() === "mr" ? "प्रवर्ग:" : "Category:") + '</strong> ' + esc(t(notice.badge)) +
      ' &nbsp;|&nbsp; <strong>' + (I.getLang() === "mr" ? "संदर्भ क्र.:" : "Ref No.:") + '</strong> ' + esc(notice.refNo) +
      ' &nbsp;|&nbsp; <strong>' + (I.getLang() === "mr" ? "दिनांक:" : "Date:") + '</strong> ' + esc(t(notice.dateFull)) + '</p>' +
      '<div class="draft-preview">' + esc(t(notice.body)) + '</div>' +
      '<div class="mt-2 no-print" style="display:flex;gap:0.65rem;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-print-notice">' + esc(t(window.GP_DATA.ui.print)) + '</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-close-notice="true">' + esc(t(window.GP_DATA.ui.close)) + '</button>' +
      '</div>';
    var printBtn = document.getElementById("btn-print-notice");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });
    var closeBtn = body.querySelector("[data-close-notice]");
    if (closeBtn) closeBtn.addEventListener("click", function () { closeModal("notice-modal"); });
    openModal("notice-modal");
  }

  var currentLightboxIndex = 0;

  function openLightbox(idx) {
    var gallery = window.GP_DATA.gallery;
    currentLightboxIndex = (idx + gallery.length) % gallery.length;
    renderLightboxContent();
    openModal("lightbox-modal");
  }

  function renderLightboxContent() {
    var I = window.GP_I18N;
    var t = I.t;
    var esc = I.esc;
    var gallery = window.GP_DATA.gallery;
    var item = gallery[currentLightboxIndex];
    var body = document.getElementById("lightbox-modal-body");
    var titleEl = document.getElementById("lightbox-modal-title");
    if (!body || !titleEl || !item) return;

    titleEl.textContent = (I.getLang() === "mr" ? "छायाचित्र " : "Photo ") + (currentLightboxIndex + 1) + " / " + gallery.length;
    body.innerHTML =
      '<img src="' + esc(item.src) + '" alt="' + esc(t(item.alt)) + '" decoding="async" style="width:100%;max-height:58vh;object-fit:contain;border-radius:6px;background:#0b1a2a;">' +
      '<p class="mt-1 mb-1"><strong>' + esc(t(item.caption)) + '</strong></p>' +
      '<div style="display:flex;gap:0.6rem;justify-content:space-between;flex-wrap:wrap;">' +
        '<button type="button" class="btn btn-outline btn-sm" id="lb-prev">← ' + esc(t(window.GP_DATA.ui.prev)) + '</button>' +
        '<button type="button" class="btn btn-outline btn-sm" id="lb-next">' + esc(t(window.GP_DATA.ui.next)) + ' →</button>' +
      '</div>';

    document.getElementById("lb-prev").addEventListener("click", function () {
      currentLightboxIndex = (currentLightboxIndex - 1 + gallery.length) % gallery.length;
      renderLightboxContent();
    });
    document.getElementById("lb-next").addEventListener("click", function () {
      currentLightboxIndex = (currentLightboxIndex + 1) % gallery.length;
      renderLightboxContent();
    });
  }

  /* Global keyboard handlers (Ctrl+K opens search; Escape closes modals; arrows navigate lightbox) */
  document.addEventListener("keydown", function (ev) {
    if ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === "k") {
      ev.preventDefault();
      openSearchModal();
      return;
    }
    if (ev.key === "Escape") {
      ["search-modal", "notice-modal", "lightbox-modal", "ext-link-modal"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el && !el.hasAttribute("hidden")) closeModal(id);
      });
    }
    var lb = document.getElementById("lightbox-modal");
    if (lb && !lb.hasAttribute("hidden")) {
      if (ev.key === "ArrowLeft") {
        var p = document.getElementById("lb-prev");
        if (p) p.click();
      } else if (ev.key === "ArrowRight") {
        var n = document.getElementById("lb-next");
        if (n) n.click();
      }
    }
  });

  /* Professional Bootstrap-style External Link Confirmation Modal */
  function openExternalLinkModal(url, isDev) {
    ensureModalsIfMissing();
    var modal = document.getElementById("ext-link-modal");
    if (!modal) return false;
    var mr = window.GP_I18N.getLang() === "mr";
    var D = window.GP_DATA;

    var host = url;
    var isHttps = /^https:\/\//i.test(url);
    try {
      var parsed = new URL(url, window.location.href);
      host = parsed.hostname || url;
      isHttps = parsed.protocol === "https:";
    } catch (_) {}

    var dialog = modal.querySelector(".ext-modal-dialog");
    if (dialog) dialog.classList.toggle("is-external-other", !!isDev);

    var iconEl = document.getElementById("ext-modal-icon");
    if (iconEl) {
      iconEl.innerHTML = isDev
        ? '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>'
        : '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>';
    }

    document.getElementById("ext-modal-title").textContent = isDev
      ? (mr ? "बाह्य संकेतस्थळ सूचना" : "External Website Notice")
      : (mr ? "अधिकृत शासकीय पोर्टल" : "Official External Portal");
    document.getElementById("ext-modal-subtitle").textContent = isDev
      ? (mr ? "ग्रामपंचायत पोर्टलबाहेरील दुवा" : "Link outside this Gram Panchayat portal")
      : (mr ? "शासकीय / अधिकृत बाह्य दुवा" : "Verified government / official destination");
    document.getElementById("ext-modal-desc").textContent = isDev && D.ui.extDeveloperWarning
      ? window.GP_I18N.t(D.ui.extDeveloperWarning)
      : window.GP_I18N.t(D.ui.extLinkWarning);
    document.getElementById("ext-dest-badge").textContent = isDev
      ? (mr ? "बाह्य संकेतस्थळ" : "External Site")
      : (mr ? "अधिकृत पोर्टल" : "Official Portal");
    document.getElementById("ext-dest-secure").innerHTML = isHttps
      ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> HTTPS'
      : 'HTTP';
    document.getElementById("ext-dest-domain").textContent = host;
    document.getElementById("ext-dest-url").textContent = url.length > 74 ? url.slice(0, 71) + "…" : url;
    document.getElementById("ext-modal-note").textContent = mr
      ? "हे संकेतस्थळ नवीन ब्राउझर टॅबमध्ये उघडेल. या पोर्टलवरील आपले पान तसेच उघडे राहील."
      : "This link will open safely in a new browser tab. Your current page stays open.";

    var confirmEl = document.getElementById("ext-modal-confirm");
    confirmEl.setAttribute("href", url);

    lastFocusedEl = document.activeElement;
    modal.removeAttribute("hidden");
    window.setTimeout(function () { confirmEl.focus(); }, 20);
    return true;
  }

  function ensureModalsIfMissing() {
    if (!document.getElementById("ext-link-modal")) ensureModals();
  }

  /* GIGW Hyperlinking Policy: Confirm external links via professional modal */
  document.addEventListener("click", function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest("a[data-external='true']") : null;
    if (!link) return;
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
    var url = link.getAttribute("href");
    if (!url) return;
    var isDev = link.getAttribute("data-external-kind") === "developer";
    if (openExternalLinkModal(url, isDev)) {
      ev.preventDefault();
    }
  });

  window.GP_LAYOUT = {
    renderChrome: renderHeaderAndFooter,
    openNoticeModal: openNoticeModal,
    openLightbox: openLightbox,
    openSearchModal: openSearchModal
  };
  window.GP_SYNC_TOOLBAR = syncToolbarState;
})();
