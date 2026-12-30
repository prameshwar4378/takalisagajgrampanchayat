# Replication Guide: Launch a New Gram Panchayat Website

Follow these steps to create a completely independent static portal for another Gram Panchayat from `Takali_Sagaj/`.

## Step 1: Duplicate the Folder
Copy the entire `Takali_Sagaj/` directory and rename it with letters/underscores (no spaces), for example:
```text
Grampanchayat Websites/Kanak_Sagaj/
```
All CSS, JS, and images use **relative paths**, so nothing breaks regardless of folder name or deployment subpath.

## Step 2: Update `js/village-data.js` (Single Source of Truth)
Open `js/village-data.js` in the new folder and replace:
1. **`meta`**: `gpName`, `gpShortName`, `lgdName`, `taluka`, `talukaCode`, `district`, `districtCode`, `pinCode`, `regionalPostOffice`, `villageLgdCode`, `gpLgdCode`, `coordinates`, `mapEmbedUrl`, `mapDirectionsUrl`, `distanceVaijapurKm`, `officeAddress`, `officeHours`, `emailPlaceholder`, `phonePlaceholder`, `wim`, `lastUpdated`, `lastUpdatedDisplay`.
2. **`census`**: Update Census 2011 values (total/male/female population, households, area, sex ratio, literacy, SC/ST, workers, cultivators, agri labourers) from the official Census / LGD directory.
3. **`nearbyVillages`**: Update neighboring village names, distances, and directions.
4. **`officials`, `wards`, `committees`**: Fill verified names, terms, seat categories, and office contact numbers. Set `officials[].photo` to a relative `3:4` passport-size photo path (e.g., `"assets/images/sarpanch.jpg"`); leaving it empty displays `assets/images/official-placeholder.svg`.
5. **`finance` & `notices`**: Replace sample template budgets, works, and notices with signed GPDP / eGramSwaraj records.
6. **`home.messages` & `rtiManuals` (#1, #16)**: Update Sarpanch/Gram Sevak messages and PIO/FAA contacts.
7. **`isPrototype`**: Once every `[Update / नोंदवा]` placeholder is replaced and verified by the Gram Sevak, change `isPrototype: false` to hide the top prototype notice banner across all 10 pages.

> Also update the `STORAGE_KEYS` prefix inside `js/i18n.js` (e.g. `gp_ts_` → `gp_ks_`) if you preview multiple Gram Panchayats on the same localhost origin so language/theme preferences stay isolated per village.

## Step 3: Replace Images in `assets/images/`
- Keep `gp-seal.svg` (or customize the crest text/colors for the new village). **Do not** insert the State Emblem of India (Lion Capital) unless officially authorized on a `.gov.in` portal.
- Replace `hero-village.jpg`, `gp-office.jpg`, `gram-sabha.jpg`, and `rural-development.jpg` with real, consented village photographs. Update captions and descriptive `alt` text inside `GP_DATA.gallery` in `js/village-data.js`.

## Step 4: Update Static HTML Metadata & SEO
Search and replace across `*.html` (for `<title>`, `<meta name="description">`, and `<noscript>` fallback text):
- `टाकळी सागज` → New Marathi village name
- `Takali Sagaj` → New English village name
- `171063` / `549129` → New GP & Village LGD codes

Update `sitemap.xml` and `robots.txt` with the live HTTPS domain once deployed.

## Step 5: Security & GIGW 3.0 Go-Live Requirements
1. Serve strictly over **HTTPS (TLS 1.2+)**.
2. Configure HTTP security headers on your static host (`_headers` / Nginx / Apache):
   - `Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://unpkg.com; font-src 'self' https://fonts.gstatic.com; script-src 'self' https://unpkg.com; frame-src https://www.google.com; base-uri 'self'; frame-ancestors 'none'`
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   - `X-Content-Type-Options: nosniff`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: geolocation=(), microphone=(), camera=()`
3. Check every external PDF you upload is **searchable & tagged (PDF/UA)** with file format/size labels (e.g., `[PDF, 450 KB]`).
4. Complete **CERT-In / STQC audit** and `.gov.in` subdomain onboarding via District NIC before claiming official GIGW certification.
