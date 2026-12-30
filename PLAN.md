# End-to-End Plan — Gram Panchayat Takali Sagaj Static Website

- **Architecture**: Standalone 10-page HTML5 + CSS3 + vanilla ES6+ static portal inside `Takali_Sagaj/` (zero build tools, zero backend, works on `file://` and HTTPS static hosts).
- **Scalability**: All village-specific facts, bilingual text (`mr`/`en`), committees, RTS timelines, 17 RTI manuals, schemes, works, notices, and contacts live in `js/village-data.js`. See `REPLICATION_GUIDE.md` to spin up future Gram Panchayats.
- **Verified Baseline Data**: Village LGD/Census 2011 code `549129`, GP LGD code `171063`, Vaijapur Taluka (`4139`), Chhatrapati Sambhajinagar District (`515`), Maharashtra (`27`), PIN `423701`, area `483 ha`, population `945` (`477 M / 468 F`), households `179`, literacy `72.34%`, sex ratio `981`, workers `558` (`455` cultivators, `92` agri labourers).
- **Government Compliance Target**:
  - **GIGW 3.0 / WCAG 2.1 AA**: Skip to main content, keyboard navigation, `A- / A / A+` resizer, text spacing toggle, Standard / High-Contrast Yellow-Black / Dark themes, Screen Reader Access page, Sitemap, ARIA landmarks & live regions, pausable notice ticker.
  - **Maharashtra Official Languages Act**: Marathi (default) + English full parity persisted in `localStorage`.
  - **RTI Act, 2005 Sec 4(1)(b)**: All 17 mandatory proactive disclosure manuals, PIO/FAA details, fee rules, printable Form A draft builder (`rti.html`).
  - **Maharashtra RTS Act, 2015 & Citizen Charter**: Notified services, statutory timelines, DO/FAA/SAA table, printable document checklist (`services.html`).
  - **Help & Accessibility**: Screen reader guide, Help/FAQs, Sitemap, and Web Information Manager (`sitemap.html`, `contact.html`).
  - **Emblem & Integrity**: Custom local civic crest (`assets/images/gp-seal.svg`) — does not misuse the State Emblem of India or fabricate officer PII / visitor counts.
