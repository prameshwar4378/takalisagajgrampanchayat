/* ==========================================================================
   SINGLE CONFIGURATION FILE: Gram Panchayat Takali Sagaj (टाकळी सागज)
   --------------------------------------------------------------------------
   To create a website for ANOTHER Gram Panchayat:
   1. Copy the entire `Takali_Sagaj/` folder and rename it (e.g., `Kanak_Sagaj/`).
   2. Edit ONLY this file (`js/village-data.js`) and replace images in `assets/images/`.
   3. Replace every `[अद्ययावत करा / Update]` placeholder with signed records
      from the Gram Sevak and eGramSwaraj (https://egramswaraj.gov.in).

   Data Integrity Note:
   - Administrative codes, Census 2011 figures, area, distance & nearby villages
     are sourced from public Census 2011 / LGD directories.
   - Officer names, phone numbers, budget allocations, works, and notices are
     clearly marked as template entries awaiting official GP verification.
   ========================================================================== */

window.GP_DATA = {
  meta: {
    defaultLang: "mr",
    siteVersion: "1.0.0",
    lastUpdated: "2026-12-29",
    lastUpdatedDisplay: { mr: "२९ डिसेंबर २०२६", en: "29 December 2026" },
    isPrototype: false,
    gpName: { mr: "ग्रामपंचायत टाकळी सागज", en: "Gram Panchayat Takali Sagaj" },
    gpShortName: { mr: "टाकळी सागज", en: "Takali Sagaj" },
    lgdName: "Taklisagaj",
    kicker: {
      mr: "महाराष्ट्र शासन | ग्रामीण विकास व पंचायत राज विभाग अंतर्गत स्थानिक स्वराज्य संस्था",
      en: "Local Self-Government under Rural Development & Panchayat Raj Dept., Govt. of Maharashtra"
    },
    taluka: { mr: "वैजापूर", en: "Vaijapur" },
    talukaCode: "4139",
    district: { mr: "छत्रपती संभाजीनगर", en: "Chhatrapati Sambhajinagar" },
    districtLegacy: { mr: "(पूर्वीचे औरंगाबाद)", en: "(formerly Aurangabad)" },
    districtCode: "515",
    state: { mr: "महाराष्ट्र", en: "Maharashtra" },
    stateCode: "27",
    pinCode: "423701",
    regionalPostOffice: { mr: "परसोडा उप-डाकघर (४२३७०३)", en: "Parsoda S.O. (423703)" },
    villageLgdCode: "549129",
    gpLgdCode: "171063",
    coordinates: { lat: "19.8874", lng: "74.8472" },
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1558.227389302366!2d74.86069523503555!3d19.883644233935932!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1sen!2sin!4v1798592585677!5m2!1sen!2sin",
    mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=19.883644233935932,74.86069523503555",
    distanceVaijapurKm: "17",
    distanceDistrictKm: "65",
    nearestRailway: { mr: "परसोडा रेल्वे स्थानक (PSD) — सुमारे 7.9 कि.मी.", en: "Parsoda Railway Station (PSD) — ~7.9 km" },
    assemblyConstituency: { mr: "वैजापूर विधानसभा मतदारसंघ (क्र. 112)", en: "Vaijapur Assembly Constituency (No. 112)" },
    lokSabhaConstituency: { mr: "औरंगाबाद लोकसभा मतदारसंघ", en: "Aurangabad Lok Sabha Constituency" },
    officeAddress: {
      mr: "ग्रामपंचायत कार्यालय (सचिवालय), टाकळी सागज, ता. वैजापूर, जि. छत्रपती संभाजीनगर, महाराष्ट्र - ४२३७०१",
      en: "Gram Panchayat Office (Sachivalaya), Takali Sagaj, Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar, Maharashtra - 423701"
    },
    officeHours: {
      mr: "सोमवार ते शनिवार: सकाळी १०:०० ते सायं. ५:४५ (शासकीय सुट्ट्या वगळून; दुसरा व चौथा शनिवार शासकीय नियमानुसार)",
      en: "Monday to Saturday: 10:00 AM to 5:45 PM (except public holidays; 2nd & 4th Saturday as per govt. rules)"
    },
    emailPlaceholder: "—",
    phonePlaceholder: { mr: "कार्यालयीन वेळेत प्रत्यक्ष संपर्क साधावा", en: "Contact directly at GP office during working hours" },
    wim: {
      role: { mr: "वेब माहिती व्यवस्थापक (WIM) — ग्रामसेवक / ग्रामपंचायत अधिकारी", en: "Web Information Manager (WIM) — Gram Sevak / GP Officer" },
      name: { mr: "ग्रामसेवक, ग्रामपंचायत टाकळी सागज", en: "Gram Sevak, GP Takali Sagaj" },
      email: "—",
      address: {
        mr: "ग्रामपंचायत कार्यालय, टाकळी सागज, ता. वैजापूर, जि. छत्रपती संभाजीनगर - ४२३७०१",
        en: "Gram Panchayat Office, Takali Sagaj, Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar - 423701"
      }
    }
  },

  /* Verified Census 2011 & Geographic Data */
  census: {
    year: 2011,
    totalPopulation: 945,
    malePopulation: 477,
    femalePopulation: 468,
    households: 179,
    areaHectares: 483,
    areaSqKm: "4.83",
    sexRatio: 981,
    childPopulation: 117,
    childPct: "12.38%",
    childSexRatio: 1250,
    literacyRate: 72.34,
    maleLiteracy: 85.41,
    femaleLiteracy: 58.56,
    scPopulation: 52,
    stPopulation: 55,
    totalWorkers: 558,
    mainWorkersPct: "99.64%",
    cultivators: 455,
    agriLabourers: 92,
    otherWorkers: 11
  },

  nearbyVillages: [
    { name: { mr: "माळी सागज", en: "Mali Sagaj" }, distanceKm: "0.45", dir: { mr: "नैऋत्य", en: "South-West" } },
    { name: { mr: "कनक सागज", en: "Kanak Sagaj" }, distanceKm: "2.43", dir: { mr: "पश्चिम", en: "West" } },
    { name: { mr: "बल्लाळी सागज", en: "Ballali Sagaj" }, distanceKm: "3.69", dir: { mr: "पूर्व", en: "East" } },
    { name: { mr: "गोलवाडी", en: "Golwadi" }, distanceKm: "3.90", dir: { mr: "उत्तर", en: "North" } },
    { name: { mr: "पालखेड", en: "Palkhed" }, distanceKm: "4.71", dir: { mr: "पूर्व", en: "East" } },
    { name: { mr: "भगूर", en: "Bhagur" }, distanceKm: "4.94", dir: { mr: "दक्षिण", en: "South" } },
    { name: { mr: "एकोडी सागज", en: "Ekodi Sagaj" }, distanceKm: "4.97", dir: { mr: "आग्नेय", en: "South-East" } }
  ],

  /* Global UI Labels & Navigation */
  nav: [
    { id: "home", href: "index.html", label: { mr: "मुख्यपृष्ठ", en: "Home" } },
    { id: "about", href: "about.html", label: { mr: "गावाची माहिती", en: "Village Profile" } },
    { id: "governance", href: "governance.html", label: { mr: "प्रशासन व समित्या", en: "Governance" } },
    { id: "services", href: "services.html", label: { mr: "नागरिक सेवा व सनद", en: "Services & Charter" } },
    { id: "schemes", href: "schemes.html", label: { mr: "शासकीय योजना", en: "Schemes" } },
    { id: "finance", href: "finance.html", label: { mr: "अर्थसंकल्प व कामे", en: "Budget & Works" } },
    { id: "notices", href: "notices.html", label: { mr: "सूचना व छायाचित्रे", en: "Notices & Gallery" } },
    { id: "rti", href: "rti.html", label: { mr: "माहितीचा अधिकार", en: "RTI (17 Manuals)" } },
    { id: "contact", href: "contact.html", label: { mr: "संपर्क व तक्रार", en: "Contact" } }
  ],

  ui: {
    skipToMain: { mr: "मुख्य मजकुराकडे जा", en: "Skip to Main Content" },
    screenReaderAccess: { mr: "स्क्रीन रीडर सुविधा", en: "Screen Reader Access" },
    sitemap: { mr: "संकेतस्थळ नकाशा", en: "Sitemap" },
    textSize: { mr: "अक्षर आकार", en: "Text Size" },
    contrast: { mr: "रंगसंगती", en: "Contrast" },
    spacing: { mr: "ओळीतील अंतर", en: "Text Spacing" },
    langToggleLabel: { mr: "English", en: "मराठी" },
    langToggleAria: { mr: "भाषा इंग्रजीमध्ये बदला", en: "Switch language to Marathi" },
    searchBtn: { mr: "शोधा", en: "Search" },
    searchTitle: { mr: "संकेतस्थळावर शोधा", en: "Search Portal" },
    searchPlaceholder: { mr: "उदा. जन्म दाखला, नमुना ८, RTI, आवास योजना, ग्रामसभा...", en: "e.g. Birth certificate, Namuna 8, RTI, PMAY, Gram Sabha..." },
    searchNoResults: { mr: "कोणतेही जुळणारे निकाल आढळले नाहीत. कृपया दुसरा शब्द वापरून पहा.", en: "No matching results found. Please try another keyword." },
    close: { mr: "बंद करा", en: "Close" },
    menu: { mr: "मेनू", en: "Menu" },
    print: { mr: "छापा (Print)", en: "Print" },
    home: { mr: "मुख्यपृष्ठ", en: "Home" },
    villageCode: { mr: "गाव LGD कोड", en: "Village LGD Code" },
    gpCode: { mr: "ग्रामपंचायत कोड", en: "GP LGD Code" },
    pinLabel: { mr: "पिन कोड", en: "PIN Code" },
    latestUpdates: { mr: "ताज्या सूचना", en: "Latest Updates" },
    pause: { mr: "थांबवा", en: "Pause" },
    play: { mr: "सुरू करा", en: "Play" },
    prev: { mr: "मागील", en: "Prev" },
    next: { mr: "पुढील", en: "Next" },
    extLinkWarning: {
      mr: "आपण एका बाह्य शासकीय / अधिकृत संकेतस्थळावर जाणार आहात. नवीन टॅबमध्ये उघडायचे का?",
      en: "You are leaving this Gram Panchayat portal for an external official website. Open in a new tab?"
    },
    extDeveloperWarning: {
      mr: "आपण एका बाह्य संकेतस्थळावर (Ultoxy Technologies) जाणार आहात. नवीन टॅबमध्ये उघडायचे का?",
      en: "You are leaving this Gram Panchayat portal for an external website (Ultoxy Technologies). Open in a new tab?"
    },
    footerCols: {
      quick: { mr: "महत्त्वाचे विभाग", en: "Key Sections" },
      governance: { mr: "शासन व पारदर्शकता", en: "Transparency & Acts" },
      office: { mr: "कार्यालय संपर्क", en: "Office Contact" }
    },
    footerPolicies: [
      { href: "sitemap.html#help", label: { mr: "मदत व प्रश्नोत्तरे", en: "Help & FAQs" } },
      { href: "sitemap.html#screen-reader", label: { mr: "स्क्रीन रीडर", en: "Screen Reader Access" } },
      { href: "sitemap.html#sitemap", label: { mr: "संकेतस्थळ नकाशा", en: "Sitemap" } },
      { href: "contact.html#wim", label: { mr: "वेब माहिती व्यवस्थापक", en: "Web Information Manager" } }
    ],
    footerUpdated: { mr: "शेवटचे अद्यतन:", en: "Last Updated:" },
    footerStandard: { mr: "मानक सुसंगतता:", en: "Standard:" },
    footerStandardVal: { mr: "GIGW 3.0 व WCAG 2.1 AA तत्त्वे", en: "GIGW 3.0 & WCAG 2.1 AA aligned" },
    footerCopyright: {
      mr: "© २०२६ ग्रामपंचायत टाकळी सागज, ता. वैजापूर, जि. छत्रपती संभाजीनगर. सर्व हक्क राखीव.",
      en: "© 2026 Gram Panchayat Takali Sagaj, Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar. All rights reserved."
    },
    footerDeveloperLabel: { mr: "विकसित:", en: "Developed by:" },
    footerDeveloper: {
      name: "Ultoxy Technologies",
      url: "https://ultoxy-tech.github.io/ultoxy/"
    }
  },

  /* Hero & Home Content */
  home: {
    eyebrow: { mr: "ता. वैजापूर • जि. छत्रपती संभाजीनगर • महाराष्ट्र", en: "Tal. Vaijapur • Dist. Chhatrapati Sambhajinagar • Maharashtra" },
    title: { mr: "ग्रामपंचायत टाकळी सागज अधिकृत माहिती पोर्टल", en: "Gram Panchayat Takali Sagaj Official Information Portal" },
    subtitle: {
      mr: "पारदर्शक ग्रामप्रशासन, वेळेवर नागरिक सेवा, माहितीचा अधिकार (RTI कलम ४), ग्रामसभा निर्णय आणि ग्रामीण विकास कामांची एकसंध माहिती.",
      en: "Transparent village governance, time-bound citizen services under Maharashtra RTS Act, RTI Section 4 disclosures, Gram Sabha updates, and development works."
    },
    ctaPrimary: { mr: "नागरिक सेवा व दाखले", en: "Citizen Services & Charter" },
    ctaSecondary: { mr: "माहितीचा अधिकार (१७ मॅन्युअल)", en: "RTI 17 Manuals" },
    slides: [
      {
        src: "assets/images/hero-village.jpg",
        pos: "center 54%",
        alt: { mr: "टाकळी सागज ग्रामीण परिसर, स्वच्छ रस्ता व हिरवीगार शेती", en: "Takali Sagaj rural approach road, shade trees, and green fields" },
        tag: { mr: "टाकळी सागज परिसर", en: "Takali Sagaj Landscape" }
      },
      {
        src: "assets/images/gp-office.jpg",
        pos: "center 42%",
        alt: { mr: "सौर पॅनेल व स्वच्छ प्रांगणासह ग्रामपंचायत सचिवालय इमारत", en: "Clean Gram Panchayat Sachivalaya building with solar panels and courtyard" },
        tag: { mr: "पारदर्शक ग्राम सचिवालय", en: "Transparent Sachivalaya" }
      },
      {
        src: "assets/images/gram-sabha.jpg",
        pos: "center 38%",
        alt: { mr: "ग्रामस्थांच्या सक्रिय सहभागातून सुरू असलेली ग्रामसभा बैठक", en: "Inclusive Gram Sabha meeting with active village participation" },
        tag: { mr: "सक्रिय ग्रामसभा सहभाग", en: "Participatory Gram Sabha" }
      },
      {
        src: "assets/images/rural-development.jpg",
        pos: "center 45%",
        alt: { mr: "सिमेंट रस्ता, बंदिस्त गटारे, सौर पथदिवे व पिण्याच्या पाण्याची टाकी", en: "Concrete village lane with covered drains, solar streetlights, and water tank" },
        tag: { mr: "स्वच्छ व शाश्वत ग्रामविकास", en: "Clean Rural Infrastructure" }
      }
    ],
    messages: [
      {
        role: { mr: "मा. सरपंच संदेश", en: "Sarpanch's Message" },
        name: { mr: "ग्रामपंचायत टाकळी सागज", en: "Gram Panchayat Takali Sagaj" },
        initials: "स",
        text: {
          mr: "टाकळी सागज गावाचा सर्वांगीण, शाश्वत आणि पारदर्शक विकास हाच आमचा संकल्प आहे. शुद्ध पिण्याचे पाणी, स्वच्छता, रस्ते, शिक्षण, आरोग्य आणि शेती विकास योजना प्रत्येक पात्र कुटुंबापर्यंत पोहोचविण्यासाठी ग्रामपंचायत कटिबद्ध आहे. सर्व ग्रामस्थांनी ग्रामसभेस नियमित उपस्थित राहून सहकार्य करावे.",
          en: "Our commitment is the inclusive, sustainable, and transparent development of Takali Sagaj. The Gram Panchayat strives to deliver clean drinking water, sanitation, roads, education, health, and agricultural welfare schemes to every eligible household. All villagers are warmly encouraged to participate actively in Gram Sabha meetings."
        }
      },
      {
        role: { mr: "ग्रामसेवक / ग्रामपंचायत अधिकारी संदेश", en: "Gram Sevak / GP Officer's Message" },
        name: { mr: "ग्रामपंचायत टाकळी सागज", en: "Gram Panchayat Takali Sagaj" },
        initials: "ग्र",
        text: {
          mr: "महाराष्ट्र लोकसेवा हक्क अधिनियम, २०१५ आणि माहितीचा अधिकार अधिनियम, २००५ नुसार नागरिकांना विहित मुदतीत व पारदर्शक सेवा देणे हे आमचे कर्तव्य आहे. जन्म-मृत्यू दाखले, नमुना ८ उतारा, मालमत्ता व पाणीपट्टी भरणा यांसाठी नागरिकांनी अधिकृत कार्यालयीन वेळेत किंवा आपले सरकार पोर्टलद्वारे संपर्क साधावा.",
          en: "Under the Maharashtra Right to Public Services Act, 2015 and the RTI Act, 2005, providing timely and transparent services is our duty. Citizens may access birth/death certificates, Namuna 8 extracts, and tax information during office hours or through the official Aaple Sarkar portal."
        }
      }
    ],
    quickServices: [
      { iconKey: "cert", title: { mr: "जन्म / मृत्यू / विवाह दाखला", en: "Birth / Death / Marriage Cert." }, desc: { mr: "विहित कालमर्यादा, शुल्क व सेवा तपशील", en: "RTS timeframe, fee & service details" }, href: "services.html#rts-table" },
      { iconKey: "home", title: { mr: "नमुना ८ उतारा व कर भरणा", en: "Namuna 8 & Tax Info" }, desc: { mr: "मालमत्ता कर, पाणीपट्टी व ना-देय प्रमाणपत्र", en: "Property tax, water charges & No-Dues certificate" }, href: "services.html#rts-table" },
      { iconKey: "charter", title: { mr: "नागरिकांची सनद (RTS)", en: "Citizen Charter (RTS 2015)" }, desc: { mr: "महाराष्ट्र लोकसेवा हक्क अधिनियम वेळापत्रक व अपील", en: "Notified services, timelines & appellate authorities" }, href: "services.html#rts-table" },
      { iconKey: "scheme", title: { mr: "शासकीय योजना व पात्रता", en: "Government Schemes" }, desc: { mr: "आवास, मनरेगा, स्वच्छ भारत, जल जीवन मिशन व पीएम-किसान", en: "PMAY-G, MGNREGA, SBM-G, JJM, PM-KISAN & more" }, href: "schemes.html" },
      { iconKey: "budget", title: { mr: "अर्थसंकल्प व विकासकामे", en: "Budget & Works (GPDP)" }, desc: { mr: "१५ वा वित्त आयोग, निधी वापर व प्रगती नोंदवही", en: "15th FC grants, utilization & works register" }, href: "finance.html" },
      { iconKey: "rti", title: { mr: "माहितीचा अधिकार (RTI)", en: "RTI Act 17 Manuals" }, desc: { mr: "कलम ४(१)(ब) स्वयंप्रकटीकरण व अर्ज मसुदा", en: "Section 4(1)(b) disclosures & printable Form A" }, href: "rti.html" }
    ],
    welcome: {
      durationMs: 4600,
      eyebrow: {
        mr: "महाराष्ट्र शासन • ता. वैजापूर • जि. छत्रपती संभाजीनगर",
        en: "Maharashtra • Tal. Vaijapur • Dist. Chhatrapati Sambhajinagar"
      },
      line1: {
        mr: "ग्रामपंचायत टाकळी सागज",
        en: "Gram Panchayat Takali Sagaj"
      },
      line2: {
        mr: "मध्ये आपले मनःपूर्वक स्वागत आहे!",
        en: "warmly welcomes you!"
      },
      tagline: {
        mr: "पारदर्शक प्रशासन • डिजिटल ग्रामपंचायत • लोकसहभाग",
        en: "Transparent Governance • Digital Village • Citizen First"
      },
      skip: { mr: "पुढे जा →", en: "Skip Intro →" }
    }
  },

  /* Administrative Hierarchy */
  hierarchy: [
    { level: { mr: "राज्य शासन", en: "State Government" }, body: { mr: "ग्रामविकास व पंचायत राज विभाग, महाराष्ट्र शासन", en: "Rural Development & Panchayat Raj Dept., Govt. of Maharashtra" }, code: "State Code: 27" },
    { level: { mr: "जिल्हा स्तर", en: "District Level" }, body: { mr: "जिल्हा परिषद, छत्रपती संभाजीनगर (मुख्य कार्यकारी अधिकारी)", en: "Zilla Parishad, Chhatrapati Sambhajinagar (CEO)" }, code: "District Code: 515" },
    { level: { mr: "तालुका स्तर", en: "Block / Taluka Level" }, body: { mr: "पंचायत समिती, वैजापूर (गट विकास अधिकारी - BDO)", en: "Panchayat Samiti, Vaijapur (Block Development Officer - BDO)" }, code: "Sub-District Code: 4139" },
    { level: { mr: "ग्राम स्तर", en: "Village Level" }, body: { mr: "ग्रामपंचायत टाकळी सागज (ग्रामसभा, सरपंच व ग्रामसेवक)", en: "Gram Panchayat Takali Sagaj (Gram Sabha, Sarpanch & Gram Sevak)" }, code: "GP LGD: 171063 | Village: 549129", isGp: true }
  ],

  /* Governance: Elected Body & Staff (optional `photo`: relative path to 3:4 passport photo) */
  officials: [
    { initials: "स", photo: "", role: { mr: "सरपंच (लोकनियुक्त)", en: "Sarpanch (Elected Head)" }, name: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, ward: { mr: "संपूर्ण गाव", en: "Entire Village" }, term: { mr: "चालू कार्यकाळ", en: "Current Term" }, phone: "—", duty: { mr: "ग्रामसभा व मासिक सभा अध्यक्षस्थान, विकासकामांचे पर्यवेक्षण", en: "Presides over Gram Sabha & monthly meetings; oversees village works" } },
    { initials: "उ", photo: "", role: { mr: "उपसरपंच", en: "Upasarpanch (Deputy Head)" }, name: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, ward: { mr: "ग्रामपंचायत सदस्य", en: "Elected Member" }, term: { mr: "चालू कार्यकाळ", en: "Current Term" }, phone: "—", duty: { mr: "सरपंचांच्या अनुपस्थितीत अध्यक्षस्थान व प्रशासन सहाय्य", en: "Acts in Sarpanch's absence; supports committee coordination" } },
    { initials: "ग्र", photo: "", role: { mr: "ग्रामसेवक / ग्रामपंचायत अधिकारी (सचिव व PIO)", en: "Gram Sevak / GP Officer (Secretary & PIO)" }, name: { mr: "नियुक्त शासकीय अधिकारी", en: "Appointed Govt. Officer" }, ward: { mr: "प्रशासकीय प्रमुख", en: "Administrative Head" }, term: { mr: "शासकीय नियुक्ती", en: "Govt. Appointment" }, phone: "—", duty: { mr: "दप्तर सांभाळ, अर्थसंकल्प, करवसुली, दाखले, eGramSwaraj व जनमाहिती अधिकारी", en: "Records, budgets, tax recovery, certificates, eGramSwaraj & Public Information Officer" } },
    { initials: "लि", photo: "", role: { mr: "ग्रामपंचायत लिपिक / संगणक परिचालक (VLE)", en: "GP Clerk / Computer Operator (VLE)" }, name: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, ward: { mr: "कार्यालय", en: "GP Office" }, term: { mr: "कार्यरत", en: "Active" }, phone: "—", duty: { mr: "ऑनलाईन दाखले, डेटा एन्ट्री, आपले सरकार व नागरिक सहाय्य", en: "Online certificates, data entry, Aaple Sarkar & citizen helpdesk" } },
    { initials: "रो", photo: "", role: { mr: "ग्राम रोजगार सेवक (MGNREGA)", en: "Gram Rozgar Sevak (MGNREGA)" }, name: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, ward: { mr: "रोजगार हमी कक्ष", en: "Employment Cell" }, term: { mr: "कार्यरत", en: "Active" }, phone: "—", duty: { mr: "जॉब कार्ड नोंदणी, मस्टर रोल व मनरेगा कामांची पाहणी", en: "Job card registration, muster rolls & MGNREGA work tracking" } },
    { initials: "क", photo: "", role: { mr: "पाणीपुरवठा व स्वच्छता कर्मचारी", en: "Water Supply & Sanitation Staff" }, name: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, ward: { mr: "संपूर्ण गाव", en: "Entire Village" }, term: { mr: "कार्यरत", en: "Active" }, phone: "—", duty: { mr: "पिण्याच्या पाण्याचे वितरण, क्लोरिनेशन, कचरा संकलन व पथदिवे देखभाल", en: "Drinking water supply, chlorination, waste collection & streetlight upkeep" } }
  ],

  wards: [
    { ward: { mr: "प्रभाग क्र. १", en: "Ward No. 1" }, seats: { mr: "निवडणूक नोंदीनुसार", en: "As per election roll" }, member: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, area: { mr: "टाकळी सागज", en: "Takali Sagaj" } },
    { ward: { mr: "प्रभाग क्र. २", en: "Ward No. 2" }, seats: { mr: "निवडणूक नोंदीनुसार", en: "As per election roll" }, member: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, area: { mr: "टाकळी सागज", en: "Takali Sagaj" } },
    { ward: { mr: "प्रभाग क्र. ३", en: "Ward No. 3" }, seats: { mr: "निवडणूक नोंदीनुसार", en: "As per election roll" }, member: { mr: "कार्यालयीन नोंदीनुसार", en: "As per GP record" }, area: { mr: "टाकळी सागज", en: "Takali Sagaj" } }
  ],

  committees: [
    { name: { mr: "ग्रामसभा", en: "Gram Sabha" }, head: { mr: "सरपंच (अध्यक्ष) व ग्रामसेवक (सचिव)", en: "Sarpanch (Chair) & Gram Sevak (Secretary)" }, mandate: { mr: "गावातील सर्व मतदारांची सर्वोच्च सभा; विकास आराखडा (GPDP), अर्थसंकल्प, लाभार्थी निवड आणि सामाजिक लेखापरीक्षणास मंजुरी.", en: "Supreme assembly of all registered village voters; approves GPDP, budget, beneficiary lists, and social audits." }, meetingFreq: { mr: "वर्षातून किमान ४ वेळा (महाराष्ट्र ग्रामपंचायत अधिनियम)", en: "At least 4 times a year (Maharashtra Village Panchayats Act)" } },
    { name: { mr: "ग्राम पाणीपुरवठा व स्वच्छता समिती (VWSC)", en: "Village Water & Sanitation Committee (VWSC)" }, head: { mr: "सरपंच व ग्रामसेवक", en: "Sarpanch & Gram Sevak" }, mandate: { mr: "जल जीवन मिशन अंतर्गत नळ पाणीपुरवठा नियोजन, पाणी गुणवत्ता चाचणी, घनकचरा व सांडपाणी व्यवस्थापन, स्वच्छ भारत अभियान.", en: "Plans tap-water supply under Jal Jeevan Mission, water quality testing, solid/liquid waste management & SBM-G." }, meetingFreq: { mr: "मासिक / आवश्यकतेनुसार", en: "Monthly / as required" } },
    { name: { mr: "महात्मा गांधी तंटामुक्त गाव समिती", en: "Mahatma Gandhi Tanta Mukti Gaon Committee" }, head: { mr: "नियुक्त समिती अध्यक्ष", en: "Appointed Chairperson" }, mandate: { mr: "गावातील छोटे वाद सामंजस्याने मिटविणे, सामाजिक सलोखा टिकविणे व कायदा-सुव्यवस्थेत सहकार्य करणे.", en: "Resolves local disputes amicably, promotes social harmony, and coordinates peace initiatives." }, meetingFreq: { mr: "मासिक / तक्रारीनुसार", en: "Monthly / as needed" } },
    { name: { mr: "शालेय व्यवस्थापन समिती (SMC)", en: "School Management Committee (SMC)" }, head: { mr: "निवडलेले पालक अध्यक्ष व मुख्याध्यापक", en: "Elected Parent Chair & Headmaster" }, mandate: { mr: "जि.प. प्राथमिक शाळेची गुणवत्ता, उपस्थिती, मध्यान्ह भोजन व शालेय सुविधांचे निरीक्षण.", en: "Monitors ZP Primary School quality, attendance, mid-day meals & campus infrastructure." }, meetingFreq: { mr: "मासिक", en: "Monthly" } },
    { name: { mr: "ग्राम आरोग्य, पोषण, पाणी व स्वच्छता समिती (VHSNC)", en: "Village Health, Sanitation & Nutrition Committee" }, head: { mr: "आशा कार्यकर्ती / अंगणवाडी सेविका / सदस्य", en: "ASHA Worker / Anganwadi Sevika / GP Member" }, mandate: { mr: "लसीकरण, माता-बाल आरोग्य, अंगणवाडी पोषण व संसर्गजन्य रोग प्रतिबंधक उपाययोजना.", en: "Supports immunization, maternal-child health, Anganwadi nutrition & disease prevention." }, meetingFreq: { mr: "मासिक", en: "Monthly" } },
    { name: { mr: "महिला ग्रामसभा व बचत गट समन्वय", en: "Mahila Gram Sabha & SHG Coordination" }, head: { mr: "महिला सदस्य / उमेद समन्वयक", en: "Women Representatives / UMED Coordinator" }, mandate: { mr: "महिला सक्षमीकरण, उमेद (MSRLM) बचत गट, सुरक्षितता व कुटुंब कल्याण विषयांवर प्राधान्याने चर्चा.", en: "Prioritizes women's empowerment, UMED (MSRLM) self-help groups, safety & family welfare." }, meetingFreq: { mr: "प्रत्येक ग्रामसभेपूर्वी विशेष सभा", en: "Before every general Gram Sabha" } }
  ],

  /* Infrastructure Baseline */
  infrastructure: [
    { iconKey: "water", label: { mr: "पिण्याचे पाणी", en: "Drinking Water" }, desc: { mr: "सार्वजनिक नळ पाणीपुरवठा योजना, वितरण वाहिनी व साठवण टाकीची व्यवस्था.", en: "Public tap water supply scheme, distribution lines, and overhead storage tank." } },
    { iconKey: "school", label: { mr: "शिक्षण सुविधा", en: "Education" }, desc: { mr: "प्राथमिक शाळा व अंगणवाडी केंद्र; उच्च शिक्षणासाठी वैजापूर व नजीकच्या केंद्रांशी जोडणी.", en: "Primary school & Anganwadi center; secondary/higher education connected to Vaijapur." } },
    { iconKey: "health", label: { mr: "आरोग्य सेवा", en: "Healthcare" }, desc: { mr: "आशा कार्यकर्ती व प्राथमिक आरोग्य केंद्र समन्वय; आपत्कालीन 108 रुग्णवाहिका सेवा उपलब्ध.", en: "ASHA & Primary Health Centre coordination with 108 emergency ambulance access." } },
    { iconKey: "road", label: { mr: "रस्ते व दळणवळण", en: "Roads & Connectivity" }, desc: { mr: "वैजापूर तालुका मुख्यालयापासून सुमारे 17 कि.मी. आणि जिल्हा मुख्यालयापासून 65 कि.मी. अंतरावर जोडणी.", en: "Approx. 17 km from Vaijapur taluka HQ and 65 km from Chhatrapati Sambhajinagar." } },
    { iconKey: "power", label: { mr: "वीज व पथदिवे", en: "Electricity & Streetlights" }, desc: { mr: "महावितरण (MSEDCL) द्वारे वीजपुरवठा व सार्वजनिक रस्त्यांवर सौर / एलईडी पथदिवे.", en: "Grid electricity via MSEDCL with LED and solar streetlights along public lanes." } },
    { iconKey: "post", label: { mr: "टपाल व बँकिंग", en: "Postal & Banking" }, desc: { mr: "पिन कोड 423701 (परसोडा उप-डाकघर 423703); बँकिंग व CSC सेवा वैजापूर परिसराशी संलग्न.", en: "PIN 423701 (Parsoda S.O. 423703); banking & CSC services connected via Vaijapur." } }
  ],

  /* Agriculture & Rural Economy */
  agriculture: [
    {
      season: { mr: "खरीप हंगाम (पावसाळी पिके)", en: "Kharif Season (Monsoon Crops)" },
      crops: { mr: "कापूस, तूर, मूग आणि बाजरी ही या परिसरातील प्रमुख खरीप पिके आहेत.", en: "Cotton, pigeon pea (tur), green gram (moong), and pearl millet (bajra) are major regional crops." },
      note: { mr: "पावसावर आधारित शेतीसोबतच स्थानिक जलसंधारण व संरक्षित सिंचनाचा वापर.", en: "Rain-fed farming supported by local groundwater and watershed conservation." }
    },
    {
      season: { mr: "रब्बी हंगाम (हिवाळी पिके)", en: "Rabi Season (Winter Crops)" },
      crops: { mr: "पाण्याच्या उपलब्धतेनुसार हरभरा, कडधान्ये, तृणधान्ये व हंगामी भाजीपाला घेतला जातो.", en: "Gram (chana), pulses, cereals, and seasonal vegetables depending on moisture & irrigation." },
      note: { mr: "जनगणना 2011 नुसार 558 कार्यरत नागरिकांपैकी 455 शेतकरी व 92 शेतमजूर आहेत.", en: "Per Census 2011, 455 cultivators and 92 agricultural labourers comprise the core workforce." }
    }
  ],

  /* Key Distances & Connectivity */
  connectivity: [
    { metric: "17 km", label: { mr: "वैजापूर (तालुका मुख्यालय)", en: "Vaijapur (Taluka HQ)" }, sub: { mr: "रस्ते मार्गाने", en: "By road" } },
    { metric: "65 km", label: { mr: "छत्रपती संभाजीनगर (जिल्हा मुख्यालय)", en: "Chhatrapati Sambhajinagar (District HQ)" }, sub: { mr: "रस्ते मार्गाने", en: "By road" } },
    { metric: "7.9 km", label: { mr: "परसोडा रेल्वे स्थानक (PSD)", en: "Parsoda Railway Station (PSD)" }, sub: { mr: "सर्वात जवळचे स्थानक", en: "Nearest rail access" } },
    { metric: "423701", label: { mr: "पिन कोड (समन्वय: परसोडा)", en: "PIN Code (Hub: Parsoda S.O.)" }, sub: { mr: "उप-डाकघर: 423703", en: "Sub-Post Office: 423703" } }
  ],

  /* Maharashtra RTS Act, 2015 & Citizen Charter */
  rtsServices: [
    {
      id: "birth",
      service: { mr: "जन्म प्रमाणपत्र (नोंदणी / उतारा)", en: "Birth Certificate (Registration / Extract)" },
      timeline: { mr: "१ ते २१ दिवस (विलंबित नोंदीस नियमानुसार अधिक)", en: "1–21 days (delayed entry as per rules)" },
      fee: { mr: "नियमानुसार नाममात्र शासकीय शुल्क", en: "Nominal prescribed govt. fee" },
      doOfficer: { mr: "ग्रामसेवक (निबंधक, जन्म-मृत्यू)", en: "Gram Sevak (Registrar, Birth & Death)" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "Block Development Officer (BDO), PS Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प. छत्रपती संभाजीनगर", en: "Chief Executive Officer (CEO), ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "रुग्णालय डिस्चार्ज कार्ड किंवा जन्म सूचना फॉर्म", en: "Hospital discharge card or birth reporting form" },
        { mr: "आई-वडिलांचे आधार कार्ड / ओळखपत्र", en: "Aadhaar card / ID proof of parents" },
        { mr: "रेशन कार्ड किंवा रहिवासी पुरावा", en: "Ration card or address proof" }
      ]
    },
    {
      id: "death",
      service: { mr: "मृत्यू प्रमाणपत्र (नोंदणी / उतारा)", en: "Death Certificate (Registration / Extract)" },
      timeline: { mr: "१ ते २१ दिवस (विलंबित नोंदीस नियमानुसार)", en: "1–21 days (delayed entry as per rules)" },
      fee: { mr: "नियमानुसार नाममात्र शासकीय शुल्क", en: "Nominal prescribed govt. fee" },
      doOfficer: { mr: "ग्रामसेवक (निबंधक, जन्म-मृत्यू)", en: "Gram Sevak (Registrar, Birth & Death)" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "डॉक्टरांचे मृत्यू प्रमाणपत्र / स्मशानभूमी नोंद", en: "Medical death summary / cremation record" },
        { mr: "मृत व्यक्तीचे आधार कार्ड / ओळखपत्र", en: "Aadhaar / ID proof of deceased person" },
        { mr: "अर्जदाराचे ओळखपत्र व नातेसंबंधाचा पुरावा", en: "Applicant ID proof & relationship detail" }
      ]
    },
    {
      id: "marriage",
      service: { mr: "विवाह नोंदणी प्रमाणपत्र", en: "Marriage Registration Certificate" },
      timeline: { mr: "१५ कार्यदिवस (अर्ज पूर्ण असल्यास)", en: "15 working days (complete application)" },
      fee: { mr: "शासकीय नियमानुसार शुल्क", en: "As per Maharashtra govt. norms" },
      doOfficer: { mr: "ग्रामसेवक (विवाह निबंधक)", en: "Gram Sevak (Marriage Registrar)" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "विवाह पत्रिका किंवा छायाचित्र पुरावा", en: "Wedding invitation card / photograph proof" },
        { mr: "वर-वधूचे आधार कार्ड, वयाचा पुरावा (शाळा सोडल्याचा दाखला)", en: "Bride & groom Aadhaar and age proof (LC/Birth cert.)" },
        { mr: "तीन साक्षीदारांचे ओळखपत्र व स्वाक्षरी", en: "ID proofs and signatures of 3 witnesses" }
      ]
    },
    {
      id: "namuna8",
      service: { mr: "नमुना ८ उतारा (मालमत्ता नोंदणी)", en: "Namuna 8 Extract (Assessment Record)" },
      timeline: { mr: "३ ते ७ कार्यदिवस", en: "3–7 working days" },
      fee: { mr: "नियमानुसार नक्कल शुल्क", en: "Prescribed copy fee" },
      doOfficer: { mr: "ग्रामसेवक", en: "Gram Sevak" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "मिळकत क्रमांक / मालकाचे नाव", en: "Property number / owner's full name" },
        { mr: "अर्जदाराचे आधार कार्ड", en: "Applicant Aadhaar card" },
        { mr: "चालू वर्षाची करपावती (उपलब्ध असल्यास)", en: "Current tax receipt (if available)" }
      ]
    },
    {
      id: "residence",
      service: { mr: "रहिवासी / ना-देय (No Dues) प्रमाणपत्र", en: "Residence / No-Dues Certificate" },
      timeline: { mr: "३ ते ७ कार्यदिवस", en: "3–7 working days" },
      fee: { mr: "नियमानुसार शुल्क (थकबाकी निरंक असणे आवश्यक)", en: "As per norms (zero pending dues required)" },
      doOfficer: { mr: "ग्रामसेवक", en: "Gram Sevak" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "रेशन कार्ड / आधार कार्ड / मतदार ओळखपत्र", en: "Ration card / Aadhaar / Voter ID" },
        { mr: "घरपट्टी व पाणीपट्टी भरल्याची अद्ययावत पावती", en: "Updated property & water tax payment receipt" },
        { mr: "अर्ज नमुना", en: "Filled application form" }
      ]
    },
    {
      id: "bpl",
      service: { mr: "दारिद्र्यरेषेखालील (BPL) दाखला उतारा", en: "BPL Certificate Extract" },
      timeline: { mr: "७ कार्यदिवस", en: "7 working days" },
      fee: { mr: "निःशुल्क / नियमानुसार", en: "Free / as per govt. rules" },
      doOfficer: { mr: "ग्रामसेवक", en: "Gram Sevak" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "BPL यादीतील क्रमांक", en: "BPL survey list serial number" },
        { mr: "आधार कार्ड व रेशन कार्ड प्रत", en: "Aadhaar card & ration card copy" }
      ]
    },
    {
      id: "building",
      service: { mr: "बांधकाम परवाना / व्यवसाय ना-हरकत दाखला (NOC)", en: "Building Permission / Trade NOC" },
      timeline: { mr: "१५ ते ३० कार्यदिवस (ग्रामपंचायत ठरावानुसार)", en: "15–30 working days (subject to GP resolution)" },
      fee: { mr: "ग्रामपंचायत दरपत्रकानुसार", en: "As per approved GP schedule" },
      doOfficer: { mr: "ग्रामसेवक व ग्रामपंचायत मासिक सभा", en: "Gram Sevak & Monthly GP Committee" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://aaplesarkar.mahaonline.gov.in",
      docs: [
        { mr: "७/१२ उतारा किंवा नमुना ८ / मालकी हक्क पुरावा", en: "7/12 extract or Namuna 8 / ownership proof" },
        { mr: "प्रस्तावित बांधकाम नकाशा व चतुःसीमा", en: "Proposed building plan & boundary sketch" },
        { mr: "कर थकबाकी नसल्याची पावती", en: "Zero-dues tax receipt" }
      ]
    },
    {
      id: "water",
      service: { mr: "नवीन घरगुती नळजोडणी व तक्रार निवारण", en: "New Water Tap Connection & Civic Grievance" },
      timeline: { mr: "७ ते १५ कार्यदिवस (गळती/पाणी तक्रार: १-३ दिवस)", en: "7–15 working days (leak/outage: 1–3 days)" },
      fee: { mr: "ग्रामपंचायत मंजूर अनामत व जोडणी दर", en: "Approved GP deposit & connection fee" },
      doOfficer: { mr: "ग्रामसेवक / पाणीपुरवठा समिती", en: "Gram Sevak / VWSC" },
      faa: { mr: "गट विकास अधिकारी (BDO), पं.स. वैजापूर", en: "BDO, Panchayat Samiti Vaijapur" },
      saa: { mr: "मुख्य कार्यकारी अधिकारी (CEO), जि.प.", en: "CEO, ZP Chhatrapati Sambhajinagar" },
      portal: "https://grievances.maharashtra.gov.in",
      docs: [
        { mr: "अर्ज नमुना व आधार कार्ड", en: "Application form & Aadhaar card" },
        { mr: "नमुना ८ उतारा व घरपट्टी पावती", en: "Namuna 8 extract & property tax receipt" }
      ]
    }
  ],

  /* Central & Maharashtra State Rural Schemes */
  schemes: [
    {
      id: "pmay-g",
      category: "housing",
      level: "central",
      title: { mr: "प्रधानमंत्री आवास योजना (ग्रामीण) / रमाई व शबरी आवास", en: "PM Awas Yojana (Gramin) / Ramai & Shabari Awas" },
      summary: { mr: "बेघर व कच्च्या घरात राहणाऱ्या पात्र ग्रामीण कुटुंबांना पक्के घर बांधण्यासाठी आर्थिक सहाय्य.", en: "Financial assistance to eligible homeless or kutcha-house rural families to construct pucca homes." },
      eligibility: { mr: "SECC २०११ / आवास प्लस यादीतील पात्र लाभार्थी किंवा जात प्रवर्गानुसार राज्य आवास योजना पात्र कुटुंबे.", en: "Families listed in SECC 2011 / Awaas+ priority list or eligible under state housing schemes." },
      docs: { mr: "आधार कार्ड, बँक पासबुक, जॉब कार्ड, ७/१२ किंवा मालकी जागा पुरावा, रेशन कार्ड.", en: "Aadhaar, bank passbook, MGNREGA job card, land/site proof, ration card." },
      url: "https://pmayg.nic.in"
    },
    {
      id: "mgnrega",
      category: "employment",
      level: "central",
      title: { mr: "महात्मा गांधी राष्ट्रीय ग्रामीण रोजगार हमी योजना (मनरेगा)", en: "MGNREGA (Rural Employment Guarantee)" },
      summary: { mr: "प्रत्येक ग्रामीण कुटुंबाला आर्थिक वर्षात किमान १०० दिवसांच्या अकुशल रोजगाराची कायदेशीर हमी व गावपातळीवर मालमत्ता निर्मिती.", en: "Legal guarantee of at least 100 days of unskilled wage employment per financial year per rural household." },
      eligibility: { mr: "गावातील १८ वर्षांवरील काम करण्यास इच्छुक प्रौढ सदस्य (जॉब कार्ड आवश्यक).", en: "Adult residents aged 18+ willing to do unskilled manual work (Job Card required)." },
      docs: { mr: "आधार कार्ड, बँक/पोस्ट खाते तपशील, पासपोर्ट आकाराचे छायाचित्र.", en: "Aadhaar, bank/post office passbook, passport-size photo." },
      url: "https://nrega.nic.in"
    },
    {
      id: "jjm",
      category: "water",
      level: "central",
      title: { mr: "जल जीवन मिशन (हर घर जल)", en: "Jal Jeevan Mission (Har Ghar Jal)" },
      summary: { mr: "प्रत्येक ग्रामीण कुटुंबास कार्यात्मक घरगुती नळजोडणीद्वारे नियमित व शुद्ध पिण्याचे पाणी पुरविणे.", en: "Providing regular, safe drinking water to every rural household via functional household tap connections." },
      eligibility: { mr: "गावातील सर्व रहिवासी कुटुंबे.", en: "All resident rural households in the Gram Panchayat." },
      docs: { mr: "घरक्रमांक (नमुना ८) व पाणीपुरवठा समिती नोंदणी.", en: "House assessment number (Namuna 8) & VWSC record." },
      url: "https://jaljeevanmission.gov.in"
    },
    {
      id: "sbm-g",
      category: "water",
      level: "central",
      title: { mr: "स्वच्छ भारत मिशन (ग्रामीण) टप्पा २", en: "Swachh Bharat Mission (Gramin) Phase II" },
      summary: { mr: "वैयक्तिक शौचालय अनुदान, घनकचरा व सांडपाणी व्यवस्थापन, प्लास्टिक कचरा संकलन आणि ODF Plus गाव उपक्रम.", en: "Household toilet incentives, solid & liquid waste management, plastic waste control, and ODF Plus sustainability." },
      eligibility: { mr: "शौचालय नसलेली पात्र कुटुंबे व संपूर्ण ग्राम समुदाय.", en: "Eligible households without toilets and community-level sanitation works." },
      docs: { mr: "आधार कार्ड, बँक खाते तपशील, छायाचित्र व ग्रामपंचायत पडताळणी.", en: "Aadhaar, bank account, verification photograph & GP approval." },
      url: "https://swachhbharatmission.gov.in"
    },
    {
      id: "fc15",
      category: "infra",
      level: "central",
      title: { mr: "१५ वा वित्त आयोग व ग्रामपंचायत विकास आराखडा (GPDP)", en: "15th Finance Commission & GPDP" },
      summary: { mr: "पाणीपुरवठा, स्वच्छता, सिमेंट रस्ते, गटार, अंगणवाडी/शाळा दुरुस्ती व पथदिव्यांसाठी थेट ग्रामपंचायतीस निधी.", en: "Tied and untied grants for water, sanitation, cement roads, drains, school/Anganwadi upkeep & streetlights." },
      eligibility: { mr: "ग्रामसभेच्या मंजुरीने संपूर्ण गावाच्या सार्वजनिक कामांसाठी.", en: "Public village infrastructure & civic works approved by Gram Sabha." },
      docs: { mr: "eGramSwaraj व ग्रामसभेचा ठराव.", en: "eGramSwaraj portal plan & Gram Sabha resolution." },
      url: "https://egramswaraj.gov.in"
    },
    {
      id: "pmkisan",
      category: "agriculture",
      level: "central",
      title: { mr: "पीएम-किसान सन्मान निधी व नमो शेतकरी महासन्मान निधी", en: "PM-KISAN & Namo Shetkari MahaSanman Nidhi" },
      summary: { mr: "पात्र शेतकरी कुटुंबांना थेट बँक खात्यात (DBT) वार्षिक आर्थिक मदत (केंद्र व महाराष्ट्र राज्य संयुक्त लाभ).", en: "Direct Benefit Transfer (DBT) annual income support to eligible farmer families from Central & Maharashtra Govts." },
      eligibility: { mr: "लागवडीयोग्य जमीनधारक पात्र शेतकरी कुटुंबे (e-KYC व भू-अभिलेख पडताळणी आवश्यक).", en: "Eligible landholding farmer families (e-KYC & land-record seeding mandatory)." },
      docs: { mr: "आधार कार्ड, ७/१२ व ८-अ उतारा, आधार संलग्न बँक खाते.", en: "Aadhaar, 7/12 & 8-A land extract, Aadhaar-seeded bank account." },
      url: "https://pmkisan.gov.in"
    },
    {
      id: "ayushman",
      category: "health",
      level: "central",
      title: { mr: "आयुष्मान भारत (PM-JAY) व महात्मा फुले जन आरोग्य योजना", en: "Ayushman Bharat (PM-JAY) & MJPJAY" },
      summary: { mr: "पात्र कुटुंबांना सूचीबद्ध रुग्णालयांमध्ये मोफत वैद्यकीय उपचार संरक्षण.", en: "Cashless secondary and tertiary medical care coverage at empanelled hospitals for eligible families." },
      eligibility: { mr: "महाराष्ट्र राज्य शासनाच्या एकत्रित योजनेतील पात्र रेशन कार्डधारक कुटुंबे.", en: "Eligible ration card holding families under integrated Maharashtra health coverage." },
      docs: { mr: "आधार कार्ड व रेशन कार्ड (पिवळे/केशरी/पांढरे नियमानुसार).", en: "Aadhaar card & ration card (as per active state norms)." },
      url: "https://beneficiary.nha.gov.in"
    },
    {
      id: "ladki-bahin",
      category: "welfare",
      level: "state",
      title: { mr: "मुख्यमंत्री माझी लाडकी बहीण योजना (महाराष्ट्र शासन)", en: "Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)" },
      summary: { mr: "महाराष्ट्रातील पात्र महिलांना आर्थिक स्वावलंबनासाठी मासिक थेट अर्थसहाय्य (अद्ययावत शासन निर्णयाच्या अधीन).", en: "Monthly DBT financial support for eligible women in Maharashtra (subject to active Government Resolutions)." },
      eligibility: { mr: "महाराष्ट्र रहिवासी पात्र महिला (वयोमर्यादा व उत्पन्न मर्यादा अद्ययावत शासन निर्णयानुसार पहा).", en: "Eligible resident women of Maharashtra (verify latest age & income norms on official portal)." },
      docs: { mr: "आधार कार्ड, रहिवासी प्रमाणपत्र/शाळा दाखला, उत्पन्न प्रमाणपत्र किंवा पिवळे/केशरी रेशन कार्ड, बँक खाते.", en: "Aadhaar, domicile/birth proof, income cert. or eligible ration card, Aadhaar-seeded bank account." },
      url: "https://ladakibahin.maharashtra.gov.in"
    },
    {
      id: "eshram",
      category: "employment",
      level: "central",
      title: { mr: "ई-श्रम पोर्टल (असंघटित कामगार नोंदणी)", en: "e-Shram Portal (Unorganized Workers)" },
      summary: { mr: "शेतमजूर, बांधकाम कामगार व असंघटित श्रमिकांसाठी राष्ट्रीय डेटाबेस व सामाजिक सुरक्षा योजनांचा लाभ.", en: "National database registration enabling social security benefits for farm labourers & unorganized workers." },
      eligibility: { mr: "१६ ते ५९ वयोगटातील असंघटित क्षेत्रातील कामगार (EPFO/ESIC सदस्य नसलेले).", en: "Unorganized workers aged 16–59 who are not members of EPFO/ESIC." },
      docs: { mr: "आधार संलग्न मोबाईल क्रमांक व बँक खाते तपशील.", en: "Aadhaar-linked mobile number & bank account details." },
      url: "https://eshram.gov.in"
    },
    {
      id: "majhi-vasundhara",
      category: "infra",
      level: "state",
      title: { mr: "माझी वसुंधरा अभियान (महाराष्ट्र शासन)", en: "Majhi Vasundhara Abhiyan (Govt. of Maharashtra)" },
      summary: { mr: "वृक्षारोपण, जलसंधारण, सौर ऊर्जा वापर, स्वच्छ हवा व पर्यावरणपूरक गाव निर्मिती लोकचळवळ.", en: "State-wide green mission promoting tree plantation, water conservation, solar energy & clean village practices." },
      eligibility: { mr: "ग्रामपंचायत, शाळा, बचत गट व सर्व ग्रामस्थ सहभाग.", en: "Community participation by GP, schools, SHGs & citizens." },
      docs: { mr: "ग्रामसभा सहभाग व स्थानिक स्वयंसेवी उपक्रम.", en: "Gram Sabha initiative & local volunteer participation." },
      url: "https://majhivasundhara.in"
    }
  ],

  /* Budget & Works Transparency */
  finance: {
    financialYear: "2026-27",
    isSampleTemplate: false,
    fundSources: [
      { label: { mr: "१५ वा वित्त आयोग (टायर्ड व अनटायर्ड)", en: "15th Finance Commission Grants" }, amountLakhs: 10, pct: 40, colorClass: "" },
      { label: { mr: "राज्य वित्त आयोग व विशेष अनुदान", en: "State Finance Commission & Grants" }, amountLakhs: 6.5, pct: 26, colorClass: "bar-fill-green" },
      { label: { mr: "स्व-उत्पन्न (घरपट्टी / पाणीपट्टी / इतर)", en: "Own Revenue (Property & Water Tax)" }, amountLakhs: 3.5, pct: 14, colorClass: "bar-fill-saffron" },
      { label: { mr: "मनरेगा / स्वच्छ भारत / जल जीवन समन्वय", en: "MGNREGA / SBM-G / JJM Convergence" }, amountLakhs: 5, pct: 20, colorClass: "" }
    ],
    works: [
      { id: "W-01", year: "2025-26", scheme: "15th FC", category: "roads", title: { mr: "अंतर्गत सिमेंट काँक्रिट रस्ता व बंदिस्त गटार दुरुस्ती", en: "Internal CC Road & Covered Drain Repair" }, estimate: "अभिलेखानुसार", status: "completed", source: "eGramSwaraj" },
      { id: "W-02", year: "2025-26", scheme: "SBM-G", category: "sanitation", title: { mr: "घनकचरा संकलन व कम्पोस्ट खड्डा व्यवस्थापन", en: "Solid Waste Segregation & Compost Pit Management" }, estimate: "अभिलेखानुसार", status: "ongoing", source: "eGramSwaraj" },
      { id: "W-03", year: "2026-27", scheme: "JJM", category: "water", title: { mr: "पाणीपुरवठा वितरण वाहिनी देखभाल व क्लोरिनेशन", en: "Drinking Water Pipeline Upkeep & Chlorination" }, estimate: "अभिलेखानुसार", status: "planned", source: "GPDP" },
      { id: "W-04", year: "2026-27", scheme: "15th FC", category: "energy", title: { mr: "मुख्य चौकात सौर / एलईडी पथदिवे बसविणे", en: "Solar / LED Streetlight Installation at Main Lanes" }, estimate: "अभिलेखानुसार", status: "planned", source: "GPDP" },
      { id: "W-05", year: "2025-26", scheme: "MGNREGA", category: "water", title: { mr: "जलसंधारण व रस्त्याच्या कडेला वृक्षारोपण", en: "Water Conservation & Roadside Tree Plantation" }, estimate: "अभिलेखानुसार", status: "completed", source: "MGNREGA" },
      { id: "W-06", year: "2026-27", scheme: "State Grant", category: "education", title: { mr: "जि.प. प्राथमिक शाळा व अंगणवाडी स्वच्छतागृह दुरुस्ती", en: "ZP Primary School & Anganwadi Sanitation Repair" }, estimate: "अभिलेखानुसार", status: "ongoing", source: "GPDP" }
    ]
  },

  /* Notice Board */
  notices: [
    {
      id: "N-01",
      dateDay: "01",
      dateMonth: { mr: "सूचना", en: "Notice" },
      dateFull: { mr: "कार्यालयीन नोंद", en: "As notified" },
      category: "gram-sabha",
      badge: { mr: "ग्रामसभा", en: "Gram Sabha" },
      format: { mr: "छापण्यायोग्य सूचना", en: "Printable Notice" },
      title: { mr: "आगामी ग्रामसभा व ग्रामपंचायत विकास आराखडा (GPDP) बैठक", en: "Upcoming Gram Sabha & GPDP Review Meeting" },
      refNo: "GP/TS/GS",
      body: {
        mr: "सर्व ग्रामस्थांना कळविण्यात येते की टाकळी सागज ग्रामपंचायतीची आगामी ग्रामसभा ग्रामपंचायत कार्यालय प्रांगणात आयोजित केली जाईल. विषय: मागील सभेचे इतिवृत्त वाचन, ग्रामपंचायत विकास आराखडा (GPDP), पाणीपुरवठा व स्वच्छता आढावा आणि घरपट्टी/पाणीपट्टी वसुली. नेमकी तारीख व वेळ ग्रामपंचायत कार्यालयाच्या सूचना फलकावर प्रसिद्ध केली जाईल.",
        en: "All residents are informed that the upcoming Gram Sabha of Gram Panchayat Takali Sagaj will be held at the GP Office Courtyard. Agenda: Confirmation of previous minutes, GPDP planning, drinking water & sanitation review, and tax collection update. Exact date and time are displayed on the GP office notice board."
      }
    },
    {
      id: "N-02",
      dateDay: "02",
      dateMonth: { mr: "सूचना", en: "Notice" },
      dateFull: { mr: "वार्षिक", en: "Annual" },
      category: "tax",
      badge: { mr: "कर सूचना", en: "Tax Notice" },
      format: { mr: "छापण्यायोग्य सूचना", en: "Printable Notice" },
      title: { mr: "चालू आर्थिक वर्षाची घरपट्टी व पाणीपट्टी भरणा आवाहन", en: "Annual Property Tax & Water Charges Payment Appeal" },
      refNo: "GP/TS/TAX",
      body: {
        mr: "ग्रामपंचायत हद्दीतील सर्व मिळकतधारकांना विनंती करण्यात येते की चालू आर्थिक वर्षाची घरपट्टी व पाणीपट्टी ग्रामपंचायत कार्यालयात जमा करून अधिकृत पावती घ्यावी. गावातील रस्ते, पथदिवे, स्वच्छता व शुद्ध पाणीपुरवठ्यासाठी स्व-उत्पन्न अत्यंत महत्त्वाचे आहे.",
        en: "All property owners within the Gram Panchayat jurisdiction are requested to pay annual property tax and water charges at the GP office and collect an official receipt. Own-source revenue directly supports village roads, streetlights, sanitation, and safe water."
      }
    },
    {
      id: "N-03",
      dateDay: "03",
      dateMonth: { mr: "निविदा", en: "Tender" },
      dateFull: { mr: "अधिकृत पोर्टल", en: "Online Portal" },
      category: "tender",
      badge: { mr: "निविदा / दरपत्रक", en: "Tender / NIQ" },
      format: { mr: "संदर्भ दुवा", en: "Official Link" },
      title: { mr: "विकासकामांसाठी दरपत्रक व ई-निविदा (MahaTenders) माहिती", en: "Quotations & e-Tender (MahaTenders) Information" },
      refNo: "GP/TS/NIQ",
      body: {
        mr: "१५ वा वित्त आयोग, स्वच्छ भारत मिशन व इतर योजनांतर्गत साहित्य खरेदी किंवा बांधकामांच्या अधिकृत निविदा महाटेंडर्स (MahaTenders) पोर्टलवर प्रसिद्ध केल्या जातात.\n\nअधिकृत निविदा संकेतस्थळ: https://mahatenders.gov.in",
        en: "Official quotations and tenders for procurement or works under 15th Finance Commission, SBM-G, and other schemes are published on the MahaTenders portal.\n\nOfficial Tender Portal: https://mahatenders.gov.in"
      }
    },
    {
      id: "N-04",
      dateDay: "04",
      dateMonth: { mr: "आरोग्य", en: "Health" },
      dateFull: { mr: "जनजागृती", en: "Advisory" },
      category: "health",
      badge: { mr: "आरोग्य व स्वच्छता", en: "Health & Water" },
      format: { mr: "मार्गदर्शक", en: "Advisory" },
      title: { mr: "पाणी उकळून पिणे, लसीकरण व कचरा वर्गीकरण जनजागृती सूचना", en: "Safe Drinking Water, Immunization & Waste Segregation Advisory" },
      refNo: "GP/TS/HLT",
      body: {
        mr: "ग्रामस्थांनी ओला कचरा व सुका कचरा स्वतंत्र डब्यात ठेवावा, घराभोवती पाणी साचू देऊ नये (डेंग्यू/मलेरिया प्रतिबंध), आणि लहान मुले व गर्भवती मातांचे नियमित लसीकरण अंगणवाडी/आरोग्य केंद्रात करून घ्यावे. आपत्कालीन परिस्थितीत १०८ (रुग्णवाहिका) किंवा ११२ वर संपर्क साधावा.",
        en: "Citizens are requested to segregate wet and dry household waste, prevent stagnant water near homes (dengue/malaria prevention), and complete routine immunization at the Anganwadi/health center. In emergencies, call 108 (Ambulance) or 112."
      }
    },
    {
      id: "N-05",
      dateDay: "05",
      dateMonth: { mr: "शासन", en: "Govt." },
      dateFull: { mr: "संदर्भ", en: "Reference" },
      category: "circular",
      badge: { mr: "शासन परिपत्रक", en: "Circular / GR" },
      format: { mr: "संदर्भ दुवा", en: "Reference" },
      title: { mr: "महाराष्ट्र शासन निर्णय (GR) व ग्रामीण विकास परिपत्रके", en: "Maharashtra Government Resolutions (GRs) & RDD Circulars" },
      refNo: "RDD/MH/GR",
      body: {
        mr: "ग्रामपंचायत कामकाज, कर आकारणी, ग्रामसभा नियम, लोकसेवा हक्क (RTS) व योजनांचे अद्ययावत शासन निर्णय (GR) खालील अधिकृत शासकीय पोर्टलवरून पाहावेत:\n• ग्रामविकास विभाग: https://rdd.maharashtra.gov.in\n• शासन निर्णय शोध: https://gr.maharashtra.gov.in",
        en: "Latest Government Resolutions (GRs) on Gram Panchayat governance, taxation, Gram Sabha rules, RTS timelines, and welfare schemes can be accessed directly on official portals:\n• Rural Development Dept.: https://rdd.maharashtra.gov.in\n• Official GR Repository: https://gr.maharashtra.gov.in"
      }
    }
  ],

  /* Photo Gallery */
  gallery: [
    {
      src: "assets/images/hero-village.jpg",
      alt: { mr: "मराठवाडा ग्रामीण परिसरातील सकाळच्या शांत वातावरणातील हिरवीगार शेती व स्वच्छ गावाचा रस्ता", en: "Peaceful golden morning view of a rural Marathwada village approach road, trees, and green Deccan fields" },
      caption: { mr: "टाकळी सागज ग्रामीण परिसर व शेती", en: "Takali Sagaj rural landscape & farmland" }
    },
    {
      src: "assets/images/gp-office.jpg",
      alt: { mr: "सौर पॅनेल, स्वच्छ प्रांगण व निंबाच्या झाडासह ग्रामीण महाराष्ट्र ग्रामपंचायत कार्यालय इमारत", en: "Clean rural Maharashtra Gram Panchayat office building with shaded courtyard, neem tree, and rooftop solar panels" },
      caption: { mr: "ग्रामपंचायत सचिवालय इमारत", en: "Gram Panchayat Sachivalaya building" }
    },
    {
      src: "assets/images/gram-sabha.jpg",
      alt: { mr: "झाडाखालील मंडपात महिला व पुरुष ग्रामस्थांची शांततेत सुरू असलेली ग्रामसभा बैठक", en: "Inclusive rural Maharashtra Gram Sabha community meeting under a shaded pavilion" },
      caption: { mr: "ग्रामसभा बैठक व लोकसहभाग", en: "Gram Sabha meeting & citizen participation" }
    },
    {
      src: "assets/images/rural-development.jpg",
      alt: { mr: "बंदिस्त गटार, सौर पथदिवे व पाण्याच्या टाकीसह सिमेंट काँक्रिट ग्रामीण रस्ता", en: "Paved rural concrete lane with covered drains, solar LED streetlights, and elevated drinking water tank" },
      caption: { mr: "रस्ते, सौर पथदिवे व पाणीपुरवठा सुविधा", en: "Village roads, solar streetlights & drinking water supply" }
    }
  ],

  /* Complete RTI Act, 2005 — Section 4(1)(b) 17 Mandatory Manuals */
  rtiManuals: [
    { num: 1, title: { mr: "संस्थेचे स्वरूप, कार्य व कर्तव्ये", en: "Particulars of Organization, Functions & Duties" }, content: { mr: "ग्रामपंचायत टाकळी सागज (LGD कोड: १७१०६३, गाव कोड: ५४९१२९) ही महाराष्ट्र ग्रामपंचायत अधिनियम, १९५९ अंतर्गत कार्यरत स्थानिक स्वराज्य संस्था आहे. मुख्य कार्ये: पिण्याचे पाणी, स्वच्छता, रस्ते, पथदिवे, जन्म-मृत्यू व विवाह नोंदणी, कर आकारणी, ग्रामसभा आयोजन आणि शासकीय योजनांची अंमलबजावणी.", en: "Gram Panchayat Takali Sagaj (GP LGD: 171063, Village LGD: 549129) is a rural local self-government body under the Maharashtra Village Panchayats Act, 1959. Functions include water supply, sanitation, roads, streetlights, civil registrations, local taxes, Gram Sabha meetings, and rural scheme implementation." } },
    { num: 2, title: { mr: "अधिकारी व कर्मचाऱ्यांचे अधिकार व कर्तव्ये", en: "Powers & Duties of Officers and Employees" }, content: { mr: "सरपंच व उपसरपंच लोकनियुक्त प्रतिनिधी म्हणून बैठकीचे अध्यक्षस्थान व धोरणात्मक मार्गदर्शन करतात. ग्रामसेवक हे शासकीय सचिव म्हणून अभिलेख, अर्थसंकल्प, करवसुली, ठराव अंमलबजावणी, निधी वितरण (PFMS) आणि दाखले वितरणाची जबाबदारी पार पाडतात.", en: "Sarpanch and Upasarpanch provide elected leadership and chair meetings. The Gram Sevak serves as Secretary responsible for statutory records, budgets, tax collection, resolution execution, PFMS accounting, and certificate issuance." } },
    { num: 3, title: { mr: "निर्णय प्रक्रियेची कार्यपद्धती व पर्यवेक्षण", en: "Decision-Making Procedure & Channels of Supervision" }, content: { mr: "महत्त्वाचे विकास व आर्थिक निर्णय ग्रामसभा आणि ग्रामपंचायत मासिक सभेच्या ठरावाद्वारे घेतले जातात. प्रशासकीय पर्यवेक्षण गट विकास अधिकारी (पंचायत समिती वैजापूर) व मुख्य कार्यकारी अधिकारी (जिल्हा परिषद छत्रपती संभाजीनगर) यांच्यामार्फत होते.", en: "Major development and financial decisions are taken through Gram Sabha and monthly GP resolutions. Administrative supervision rests with the BDO (Panchayat Samiti Vaijapur) and CEO (ZP Chhatrapati Sambhajinagar)." } },
    { num: 4, title: { mr: "कामकाजासाठी निर्धारित मानके", en: "Norms Set for Discharge of Functions" }, content: { mr: "नागरिक सेवांची कालमर्यादा महाराष्ट्र लोकसेवा हक्क अधिनियम, २०१५ (RTS) आणि नागरिकांच्या सनदेनुसार पाळली जाते. सविस्तर वेळापत्रक 'नागरिक सेवा व सनद' पृष्ठावर उपलब्ध आहे.", en: "Citizen service timelines follow the Maharashtra Right to Public Services Act, 2015 and the Citizen Charter published on the Services & Charter page." } },
    { num: 5, title: { mr: "नियम, अधिनियम, सूचना व अभिलेख", en: "Rules, Regulations, Instructions & Records Held" }, content: { mr: "महाराष्ट्र ग्रामपंचायत अधिनियम १९५९, ग्रामपंचायत लेखासंहिता, महाराष्ट्र लोकसेवा हक्क अधिनियम २०१५, माहितीचा अधिकार अधिनियम २००५, आणि ग्रामविकास विभागाचे शासन निर्णय (GR) कार्यालयात संदर्भ म्हणून जतन केले जातात.", en: "Includes Maharashtra Village Panchayats Act 1959, GP Account Code, Maharashtra RTS Act 2015, RTI Act 2005, and RDD Government Resolutions." } },
    { num: 6, title: { mr: "ग्रामपंचायतीच्या ताब्यातील दस्तऐवजांचे प्रवर्ग", en: "Categories of Documents Held Under Control" }, content: { mr: "ग्रामसभा व मासिक सभा इतिवृत्त वह्या, जन्म-मृत्यू व विवाह नोंदवही, नमुना ८ (मालमत्ता नोंदवही), नमुना ९ व करवसुली पावती पुस्तिका, रोकडवही (Cash Book), मालमत्ता रजिस्टर, मस्टर रोल (मनरेगा), योजना लाभार्थी याद्या व लेखापरीक्षण अहवाल.", en: "Gram Sabha & monthly minutes registers, birth/death/marriage registers, Namuna 8 assessment roll, Namuna 9 & tax receipt books, Cash Book, asset register, MGNREGA muster rolls, beneficiary lists & audit reports." } },
    { num: 7, title: { mr: "धोरण ठरवताना लोकसहभागाची व्यवस्था", en: "Arrangements for Public Consultation / Representation" }, content: { mr: "ग्रामसभा (वर्षातून किमान ४ सभा), महिला ग्रामसभा, प्रभाग सभा, तसेच सामाजिक लेखापरीक्षण बैठकांद्वारे सर्व ग्रामस्थांना विकास कामांवर चर्चा व सूचना मांडण्याचा अधिकार आहे.", en: "Citizens participate directly in policy formulation through Gram Sabhas (min. 4/year), Mahila Gram Sabhas, ward consultations, and social audit meetings." } },
    { num: 8, title: { mr: "मंडळे, समित्या व इतर संस्थांचा तपशील", en: "Boards, Councils, Committees & Other Bodies" }, content: { mr: "ग्राम पाणीपुरवठा व स्वच्छता समिती (VWSC), तंटामुक्त गाव समिती, शालेय व्यवस्थापन समिती (SMC), ग्राम आरोग्य पोषण समिती (VHSNC). सविस्तर माहिती 'प्रशासन व समित्या' पृष्ठावर दिली आहे.", en: "VWSC, Tanta Mukti Committee, School Management Committee (SMC), and VHSNC. Details are listed on the Governance page." } },
    { num: 9, title: { mr: "अधिकारी व कर्मचाऱ्यांची निर्देशिका", en: "Directory of Officers and Employees" }, content: { mr: "सरपंच, उपसरपंच, ग्रामसेवक, लिपिक/संगणक परिचालक, ग्राम रोजगार सेवक व स्वच्छता कर्मचारी यांची पदनिहाय निर्देशिका 'प्रशासन व समित्या' पृष्ठावर उपलब्ध आहे.", en: "Role-wise directory of Sarpanch, Upasarpanch, Gram Sevak, Clerk/VLE, Rozgar Sevak & sanitation staff is published on the Governance page." } },
    { num: 10, title: { mr: "मासिक मानधन व वेतन प्रणाली", en: "Monthly Remuneration & Compensation System" }, content: { mr: "ग्रामसेवक व शासकीय कर्मचाऱ्यांचे वेतन महाराष्ट्र शासनाच्या वेतन श्रेणीप्रमाणे जि.प./शासनामार्फत अदा होते. मानसेवी कर्मचारी व पदाधिकाऱ्यांचे मानधन ग्रामपंचायत मंजूर अर्थसंकल्प व शासन निर्णयानुसार अदा केले जाते.", en: "Gram Sevak salaries follow Maharashtra Govt. pay scales disbursed via ZP/state treasury. Honorarium for office bearers and local staff follows active Government Resolutions and approved GP budgets." } },
    { num: 11, title: { mr: "अर्थसंकल्प, योजना व खर्च अहवाल", en: "Budget Allocated, Proposed Expenditure & Disbursements" }, content: { mr: "१५ वा वित्त आयोग, राज्य वित्त आयोग, स्व-उत्पन्न व इतर अनुदानांचा वार्षिक अर्थसंकल्प आणि खर्च तपशील eGramSwaraj पोर्टलवर व 'अर्थसंकल्प व कामे' पृष्ठावर उपलब्ध आहे.", en: "Annual budgets, 15th/State Finance Commission allocations, own-revenue estimates, and disbursements are available on eGramSwaraj and summarized on the Budget & Works page." } },
    { num: 12, title: { mr: "अनुदान / कल्याणकारी योजना अंमलबजावणी व लाभार्थी यादी", en: "Execution of Subsidy Programs & Beneficiary Details" }, content: { mr: "आवास योजना (PMAY-G), वैयक्तिक शौचालय (SBM-G), मनरेगा व इतर कल्याणकारी योजनांचे लाभार्थी ग्रामसभेमार्फत निवडले जातात आणि संबंधित अधिकृत पोर्टलवर (pmayg.nic.in / nrega.nic.in) प्रसिद्ध केले जातात.", en: "Beneficiaries under housing, SBM-G, MGNREGA & welfare schemes are verified in Gram Sabha and listed on official central/state scheme portals." } },
    { num: 13, title: { mr: "सवलती, परवाने व प्राधिकारपत्रांचे तपशील", en: "Recipients of Concessions, Permits or Authorizations" }, content: { mr: "बांधकाम परवाने, व्यवसाय ना-हरकत दाखले (NOC), व नवीन नळजोडणी परवान्यांची नोंदवही ग्रामपंचायत कार्यालयात तपासणीसाठी उपलब्ध असते (गोपनीय वैयक्तिक माहिती वगळून).", en: "Register of building permissions, trade NOCs, and water connection authorizations is maintained at the GP office for inspection (redacting private personal IDs)." } },
    { num: 14, title: { mr: "इलेक्ट्रॉनिक स्वरूपात उपलब्ध माहिती", en: "Information Available in Electronic Form" }, content: { mr: "विकास आराखडे व लेखे eGramSwaraj (egramswaraj.gov.in), मालमत्ता जिओ-टॅगिंग Gram Manchitra (grammanchitra.gov.in), ऑनलाइन दाखले Aaple Sarkar आणि ७/१२ भूमी अभिलेख Mahabhulekh पोर्टलवर उपलब्ध आहेत.", en: "Plans & accounts on eGramSwaraj, geo-tagged assets on Gram Manchitra, citizen certificates on Aaple Sarkar, and 7/12 land records on Mahabhulekh." } },
    { num: 15, title: { mr: "नागरिकांना माहिती मिळविण्यासाठी सुविधा व वेळ", en: "Facilities Available to Citizens for Obtaining Information" }, content: { mr: "नागरिक कामकाजाच्या दिवशी सकाळी १०:०० ते सायं. ५:४५ या वेळेत ग्रामपंचायत कार्यालयात दस्तऐवज पाहण्यासाठी अर्ज करू शकतात किंवा ऑनलाईन माहितीचा अधिकार पोर्टल वापरू शकतात.", en: "Citizens may inspect records or request copies at the GP office during working hours (10:00 AM–5:45 PM) or via the Maharashtra RTI Online portal." } },
    { num: 16, title: { mr: "जनमाहिती अधिकारी (PIO), APIO व प्रथम अपील अधिकारी", en: "Names & Contacts of PIO, APIO and First Appellate Authority" }, content: { mr: "जनमाहिती अधिकारी (PIO): ग्रामसेवक, ग्रामपंचायत टाकळी सागज, ता. वैजापूर, जि. छत्रपती संभाजीनगर. प्रथम अपील अधिकारी (FAA): गट विकास अधिकारी (BDO), पंचायत समिती वैजापूर, जि. छत्रपती संभाजीनगर.", en: "PIO: Gram Sevak, Gram Panchayat Takali Sagaj, Tal. Vaijapur, Dist. Chhatrapati Sambhajinagar. First Appellate Authority (FAA): Block Development Officer (BDO), Panchayat Samiti Vaijapur, Dist. Chhatrapati Sambhajinagar." } },
    { num: 17, title: { mr: "इतर विहित माहिती (अर्ज शुल्क, मुदत व नियम)", en: "Other Prescribed Information (Fees, Timelines & Rules)" }, content: { mr: "महाराष्ट्र माहिती अधिकार नियमांनुसार अर्ज शुल्क ₹१० (BPL कार्डधारकांना निःशुल्क), उत्तर देण्याची मुदत ३० दिवस (जीविताशी संबंधित माहिती ४८ तास), नक्कल शुल्क प्रति पान ₹२ (A4/A3 नियमानुसार).", en: "Under Maharashtra RTI Rules: Application fee ₹10 (exempt for BPL cardholders), response timeline 30 days (48 hours for life/liberty), copy fee ₹2 per page (standard A4)." } }
  ],

  /* Emergency & Official Helplines */
  helplines: [
    { num: "112", label: { mr: "राष्ट्रीय आपत्कालीन सेवा (पोलीस/सर्व)", en: "National Emergency (Police/All)" } },
    { num: "108", label: { mr: "रुग्णवाहिका सेवा (मोफत)", en: "Ambulance Service (Toll-Free)" } },
    { num: "101", label: { mr: "अग्निशमन दल", en: "Fire Brigade" } },
    { num: "181", label: { mr: "महिला हेल्पलाईन", en: "Women Helpline" } },
    { num: "1098", label: { mr: "चाईल्डलाईन (बाल संरक्षण)", en: "Childline (Child Protection)" } },
    { num: "1077", label: { mr: "जिल्हा आपत्ती व्यवस्थापन नियंत्रण", en: "District Disaster Helpline" } },
    { num: "1800-180-1551", label: { mr: "किसान कॉल सेंटर (कृषी)", en: "Kisan Call Centre (Agri)" } },
    { num: "1912", label: { mr: "वीज तक्रार (MSEDCL)", en: "Electricity Fault (MSEDCL)" } }
  ],

  /* Verified Official Government Portals */
  officialPortals: [
    { logoKey: "aaple", color: "#c25900", domain: "aaplesarkar.mahaonline.gov.in", tag: { mr: "राज्य सेवा", en: "State Govt." }, name: { mr: "आपले सरकार सेवा पोर्टल", en: "Aaple Sarkar Services" }, desc: { mr: "ऑनलाइन दाखले व लोकसेवा हक्क", en: "Online certificates & RTS services" }, url: "https://aaplesarkar.mahaonline.gov.in" },
    { logoKey: "egram", color: "#145a32", domain: "egramswaraj.gov.in", tag: { mr: "केंद्र शासन", en: "Central Govt." }, name: { mr: "ई-ग्रामस्वराज (eGramSwaraj)", en: "eGramSwaraj" }, desc: { mr: "विकास आराखडा, लेखे व PFMS", en: "GPDP, accounting & PFMS" }, url: "https://egramswaraj.gov.in" },
    { logoKey: "manchitra", color: "#0f766e", domain: "grammanchitra.gov.in", tag: { mr: "GIS नकाशा", en: "GIS Map" }, name: { mr: "ग्राम मानचित्र", en: "Gram Manchitra" }, desc: { mr: "मालमत्ता जिओ-टॅगिंग नकाशे", en: "Geo-tagged asset maps" }, url: "https://grammanchitra.gov.in" },
    { logoKey: "bhulekh", color: "#3730a3", domain: "bhulekh.mahabhumi.gov.in", tag: { mr: "भूमी अभिलेख", en: "Land Records" }, name: { mr: "महाभूलेख (7/12 व 8-अ)", en: "Mahabhulekh (7/12)" }, desc: { mr: "जमिनीचे ऑनलाइन उतारे पहा", en: "View Maharashtra land records" }, url: "https://bhulekh.mahabhumi.gov.in" },
    { logoKey: "satbara", color: "#1d4ed8", domain: "digitalsatbara.mahabhumi.gov.in", tag: { mr: "डिजिटल स्वाक्षरी", en: "Digital Copy" }, name: { mr: "डिजिटल स्वाक्षरी 7/12", en: "Digital Satbara" }, desc: { mr: "कायदेशीर डिजिटल स्वाक्षरी उतारा", en: "Signed legal 7/12 extracts" }, url: "https://digitalsatbara.mahabhumi.gov.in" },
    { logoKey: "rti", color: "#9a3412", domain: "rtionline.maharashtra.gov.in", tag: { mr: "RTI पोर्टल", en: "RTI Act" }, name: { mr: "माहितीचा अधिकार ऑनलाइन", en: "Maharashtra RTI Online" }, desc: { mr: "ऑनलाइन RTI अर्ज व स्थिती", en: "File & track RTI requests" }, url: "https://rtionline.maharashtra.gov.in" },
    { logoKey: "grievance", color: "#b45309", domain: "grievances.maharashtra.gov.in", tag: { mr: "तक्रार निवारण", en: "Grievance" }, name: { mr: "आपले सरकार तक्रार निवारण", en: "Aaple Sarkar Grievance" }, desc: { mr: "शासकीय तक्रार नोंदणी व ट्रॅकिंग", en: "Track official complaints" }, url: "https://grievances.maharashtra.gov.in" },
    { logoKey: "rdd", color: "#10375c", domain: "rdd.maharashtra.gov.in", tag: { mr: "विभाग", en: "Department" }, name: { mr: "ग्रामविकास विभाग महाराष्ट्र", en: "RDD Maharashtra" }, desc: { mr: "शासन निर्णय (GR) व धोरणे", en: "Rural Dev. GRs & policies" }, url: "https://rdd.maharashtra.gov.in" },
    { logoKey: "district", color: "#0369a1", domain: "chhatrapatisambhajinagar.gov.in", tag: { mr: "जिल्हा पोर्टल", en: "District" }, name: { mr: "जिल्हा छत्रपती संभाजीनगर", en: "Dist. Chhatrapati Sambhajinagar" }, desc: { mr: "अधिकृत जिल्हा व जि.प. पोर्टल", en: "Official district portal" }, url: "https://chhatrapatisambhajinagar.gov.in" },
    { logoKey: "taluka", color: "#15803d", domain: "psvaijapur.in", tag: { mr: "तालुका समन्वय", en: "Taluka" }, name: { mr: "पंचायत समिती वैजापूर", en: "Panchayat Samiti Vaijapur" }, desc: { mr: "तालुका पंचायत राज कार्यालय", en: "Taluka Panchayat HQ" }, url: "https://psvaijapur.in" }
  ],

  /* Help & FAQs */
  faqs: [
    {
      q: { mr: "जन्म किंवा मृत्यू दाखल्यासाठी कुठे अर्ज करावा?", en: "Where should I apply for a Birth or Death certificate?" },
      a: { mr: "आपण ग्रामपंचायत टाकळी सागज कार्यालयात कार्यालयीन वेळेत किंवा अधिकृत आपले सरकार पोर्टलवर (aaplesarkar.mahaonline.gov.in) अर्ज करू शकता. कालमर्यादा व अपील तपशील 'नागरिक सेवा व सनद' पृष्ठावर आहेत.", en: "Apply at the Gram Panchayat office during working hours or online via Aaple Sarkar (aaplesarkar.mahaonline.gov.in). View timelines and appellate details on the Services & Charter page." }
    },
    {
      q: { mr: "सेवा वेळेत न मिळाल्यास अपील कुठे करावे?", en: "Where can I appeal if a notified service is delayed?" },
      a: { mr: "महाराष्ट्र लोकसेवा हक्क अधिनियम, २०१५ (RTS) अंतर्गत प्रथम अपील गट विकास अधिकारी (BDO), पंचायत समिती वैजापूर यांच्याकडे आणि द्वितीय अपील मुख्य कार्यकारी अधिकारी (CEO), जिल्हा परिषद छत्रपती संभाजीनगर यांच्याकडे करता येते.", en: "Under the Maharashtra RTS Act, 2015, file your First Appeal with the BDO (Panchayat Samiti Vaijapur) and Second Appeal with the CEO (ZP Chhatrapati Sambhajinagar)." }
    },
    {
      q: { mr: "ऑनलाईन तक्रार नोंदणी कुठे करता येते?", en: "Where can I submit a tracked online grievance?" },
      a: { mr: "'संपर्क व तक्रार' पृष्ठावरील फॉर्मद्वारे ग्रामपंचायत कार्यालयात सादर करण्यासाठी स्वच्छ छापण्यायोग्य तक्रार अर्ज तयार करता येतो. अधिकृत ऑनलाइन ट्रॅकिंगसाठी कृपया आपले सरकार तक्रार पोर्टल (grievances.maharashtra.gov.in) वापरावे.", en: "Use the Contact page form to generate a ready-to-print grievance letter for the GP office. For official tracked online filing, use the Aaple Sarkar Grievance Portal (grievances.maharashtra.gov.in)." }
    },
    {
      q: { mr: "घरपट्टी, पाणीपट्टी भरणा व नमुना ८ उतारा कसा मिळवावा?", en: "How do I pay property/water tax and get a Namuna 8 extract?" },
      a: { mr: "कार्यालयीन वेळेत (सकाळी १०:०० ते सायं. ५:४५) ग्रामपंचायत टाकळी सागज कार्यालयात कर जमा करून अधिकृत पावती घ्यावी. चालू करपावती व ओळखपत्रासह नमुना ८ उताऱ्यासाठी अर्ज करता येतो.", en: "Pay property and water taxes at the Gram Panchayat office during working hours (10:00 AM–5:45 PM) and collect an official receipt. Submit your ID proof and tax receipt to obtain a Namuna 8 extract." }
    },
    {
      q: { mr: "ग्रामसभेत कोण सहभागी होऊ शकते?", en: "Who can attend and participate in the Gram Sabha?" },
      a: { mr: "गावाच्या मतदार यादीत नाव असलेला प्रत्येक नागरिक ग्रामसभेत सहभागी होऊ शकतो. विकास आराखडा (GPDP), लाभार्थी निवड आणि गावच्या कामांविषयी सूचना मांडण्याचा प्रत्येक मतदारास अधिकार आहे.", en: "Every citizen registered in the village electoral roll may attend the Gram Sabha, review development plans (GPDP) and beneficiary lists, and place suggestions." }
    }
  ]
};
