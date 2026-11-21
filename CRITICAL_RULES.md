# 🕉️ VedaTirth Platform — Core Architectural & UX Rules

> **MANDATORY POLICY FOR ALL DEVELOPERS & AI AGENTS**  
> Any change that violates these rules must be rejected immediately during code review and QA.

---

## 1. Zero-Modal Architecture for Core User Flows (पूर्ण पृष्ठ नीति)
- **STRICT PROHIBITION:** **NEVER USE POPUPS OR MODALS FOR BOOKING, CHECKOUT, OR TRACKING.**
- **MANDATORY PATTERN:** Core actions MUST navigate to dedicated full-page routes:
  - **Puja Booking:** Always route to `/puja-booking` or `/puja-booking?puja=[id]&mode=[online|in-person]`. Never mount or trigger `PujaBookingModal`.
  - **Order Tracking:** Always route to `/track-order` or `/track-order?id=[order_id]`. Never mount or trigger `TrackOrderModal`.
  - **Tirth Showcases:** Always route to `/tirthas`.
  - **Prasad Offerings:** Always route to `/prasad`.
- **Reason:** Modals trap scrollbars on mobile devices, break deep linking, disrupt back-button navigation, and fail to provide the expansive spiritual dignity and comprehensive Gotra input experience required for Vedic ceremonies.

---

## 2. Prohibition of Font-Scaling / Zoom Controls (नो फॉन्ट स्केलर)
- **STRICT PROHIBITION:** **DO NOT RENDER `A`, `A+`, `A++` BUTTONS OR ZOOM TOGGLES ANYWHERE.**
- **Reason:** Arbitrary font-size scaling breaks complex responsive Tailwind grids, triggers unwanted word wraps, clips sacred badges, and distorts UI cards across mobile devices.
- **Accessibility Standard:** Rely on native browser responsive pinch-to-zoom and system text scaling (`rem`/fluid typography). Devotee accessibility controls must strictly be dedicated to sacred audio toggles (Temple Bell / Shankh sound).

---

## 3. Mobile Navigation Integrity (मोबाइल नेविगेशन नियम)
- **All mobile menu drawer items must close the menu drawer immediately on tap** and restore `document.body.style.overflow = ""` to prevent scroll-locking.
- **Section anchor links must always be route-qualified** (`/#tirth-kashi`, `/#reviews`, etc.) so they execute reliably whether the devotee is on the homepage or on deep pages (`/prasad`, `/sanctity`, `/support`).

---

## 4. Mobile Hero Video Framing (मोबाइल वीडियो स्केलिंग)
- The Hero background video must be tailored for mobile screen dimensions.
- Landscape 16:9 video must never be crudely stretched across tall vertical viewports. It must utilize mobile-optimized framing, aspect ratio, and positioning so the authentic pandit puja and sanctum aarti remain clearly visible without being obscured by desktop padding.

---

## 5. Clean Mobile Canvas (नो बॉटम स्टिकी बार)
- Sticky bottom bars are forbidden unless explicitly requested. The mobile layout must remain clean, breathable, and allow natural thumb scrolling without floating bars blocking content.

---

## 6. Market Research & Proven Flow Benchmarking (मार्केट रिसर्च व बेंचमार्किंग नीति)
- **MANDATORY POLICY:** All UI, booking steps, and devotee flows must be grounded in in-depth market research of top-performing faith-tech & spiritual platforms (e.g., **Sri Mandir**, **Vama**, **DevDarshan**, **Harivara**, official temple trust portals like Tirupati and Kashi Vishwanath, plus gold-standard consumer UX from Apple & Airbnb).
- Key benchmark patterns required:
  - Transparent 3-tier Sankalp packages (Samuha vs 1-on-1 Dedicated Solo vs Mahasankalp with consecrated relics).
  - Frictionless 1-tap family Gotra selector (zero repetitive typing).
  - Explicit temple sanctum origin tracking & perishable prasad transit assurance.
  - In-person VIP darshan passes with assigned Acharya coordinator & gate guidelines.

---

## 7. Zero "AI Look & Feel" Policy (100% प्रामाणिक मानव-निर्मित वैदिक शिल्प नीति)
- **STRICT PROHIBITION:** **THE UI, COPY, AND EXPERIENCE MUST NOT FEEL LIKE AI-GENERATED EVEN 1%.**
- **Copywriting & Devotional Sanctity:**
  - Never use robotic AI filler, synthetic hype, or generic corporate tropes (e.g., *"Unlock your spiritual journey"*, *"AI-powered divine blessings"*, *"Seamless worship experiences"*).
  - All copy must reflect deep reverence, theological accuracy, and cultural dignity — using authentic devotional vocabulary (*संकल्प*, *यजमान*, *गोत्रोच्चार*, *पावन प्रसाद*, *दक्षिणा*, *गर्भगृह भोग*, *रक्षा सूत्र*, *अभिजीत मुहूर्त*).
  - Include scripturally accurate mantras, real temple traditions, and authentic Shastri authorities.
- **Typography, Palette & Aesthetics:**
  - Rely exclusively on authentic temple palettes: Royal Velvet Maroon (`#3D0A0A` / `#7A1B1B`), Sacred Vedic Gold (`#D4AF37`), Desi Cow Ghee & Sandalwood tones (`#FAF5EB`), and Temple Saffron (`#E65100`).
  - No synthetic neon gradients, no generic AI pastel purples, no generic stock cards.
  - Typography must pair regal classical temple serif (`Marcellus`), dignified Devanagari (`Noto Serif Devanagari`), and modern clean UI sans (`Plus Jakarta Sans`).
- **Physical Realism & Tangible Trust:**
  - Gold-foil blessing certificates, tamper-evident sanctum seals, printable VIP entry passes with QR codes, and realistic video proof overlays with actual order metadata and shlokas. Everything must look and feel like an authentic, century-old temple trust's digital sanctum.

---

## 8. Standard Library Iconography Mandate (नो एआई आइकन्स नीति)
- **STRICT PROHIBITION:** **DO NOT USE AI-GENERATED ICONS, GLOSSY 3D CLIPART, OR WEIRD SYNTHETIC GRAPHICS.**
- **MANDATORY PATTERN:** Exclusively use established, clean production React icon libraries (`lucide-react`, `react-icons`) and pure geometric SVG icons (`VedicIcons.tsx`).
- Icons must have consistent stroke widths (1.5px / 2px), inherit theme colors gracefully (`currentColor`), maintain crisp responsive scalability, and align with enterprise UI design systems.

---

## 9. Flawless Multi-Device Responsiveness (मोबाइल एवं बहु-उपकरण अनुकूलता)
- **MANDATORY REQUIREMENT:** The UI must be 100% responsive, pixel-perfect, and ergonomic across all screen viewports:
  - Mobile Phones (320px, 375px, 390px, 412px, 430px)
  - Tablets & Foldables (768px, 820px, 1024px)
  - Laptops & High-Resolution Desktops (1280px, 1440px, 1920px)
- **Touch Targets:** Minimum 44px tap targets (`min-h-11` / `py-2.5`) for elderly thumb-zone comfort.
- **No Overflow:** Zero horizontal scrollbars (`overflow-x-hidden`), no clipped text, no breaking grids, and seamless text reflow.
- **Mobile Harmony:** In alignment with Rule 5, keep mobile screens clean and breathable with zero obstructive sticky bottom bars.
